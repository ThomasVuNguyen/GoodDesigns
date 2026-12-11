#!/usr/bin/env python3
"""Rebuild FalMCP/dist from https://fal.ai/mcp.

fal.ai/mcp is a Webflow page. Its HTML already holds the whole visible page, so this saves that markup and
keeps the original runtime: Webflow's bundle and its lazy chunks, jQuery, GSAP + ScrollTrigger, the inline
page scripts (hero video stacks and drag, procedural dust, client picker, examples player, FAQ) and fal's
module runtime from fal-ai.github.io with every chunk it can import. Every image, video, font, stylesheet
and script is saved under dist/assets/ and referenced by a relative path.

Removed: the DataGrail consent manager and the marketing-analytics loader it gates (PostHog).
Links to other fal.ai routes keep their public destination.

Run from anywhere: python3 FalMCP/tools/capture.py
"""
import os, re, json, shutil, urllib.request, urllib.error, urllib.parse

PAGE = 'https://fal.ai/mcp'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 Chrome/130.0 Safari/537.36'}
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'dist')
SITE = '6a72ef21c470312422dea9b3'
manifest = {}

# Hosts whose files the page needs. Each maps a URL to its local path under dist/.
WF = re.compile(r'https://(?:cdn\.prod\.website-files\.com|s3\.amazonaws\.com/webflow-prod-assets)/'
                r'(?:%s(?:/|%%2F)|gsap/)[^"\'`\s)<>,\\]+' % SITE)
GH = re.compile(r'https://fal-ai\.github\.io/fal\.ai/[^"\'`\s)<>,\\]+')
JQ = 'https://d3e54v103j8qbb.cloudfront.net/js/jquery-3.5.1.min.dc5e7f18c8.js?site=' + SITE
ASSET = re.compile('%s|%s|%s' % (WF.pattern, GH.pattern, re.escape(JQ)))


def local(url):
    """dist-relative path for a remote asset URL."""
    u = urllib.parse.unquote(url.split('?')[0])
    if 'cloudfront.net' in u:
        return 'assets/vendor/jquery-3.5.1.min.js'
    if '/gsap/' in u:
        return 'assets/vendor/gsap/' + u.rsplit('/', 1)[1]
    if 'github.io' in u:
        return 'assets/fal-js/' + u.split('/fal.ai/', 1)[1]
    name = u.rsplit('/', 1)[1]
    # Webflow's bundle finds its chunks next to itself, so the js/ folder keeps its layout.
    return 'assets/wf/js/' + name if '/%s/js/' % SITE in u else 'assets/wf/' + name


def get(url):
    return urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=180).read()


def save(path, data, source):
    p = os.path.join(OUT, path)
    os.makedirs(os.path.dirname(p), exist_ok=True)
    with open(p, 'wb') as f:
        f.write(data)
    manifest[path] = source


def must_sub(pattern, repl, text, count=0, flags=0):
    out, n = re.subn(pattern, repl, text, count=count, flags=flags)
    if not n:
        raise SystemExit(f'pattern not found: {pattern}')
    return out


def rel(target, frm):
    """Path to dist-relative `target` from the file at dist-relative `frm`."""
    return os.path.relpath(target, os.path.dirname(frm) or '.')


def rewrite(text, frm):
    return ASSET.sub(lambda m: rel(local(m.group(0)), frm), text)


seen = set()


def fetch(url, required=True):
    url = url.replace('&amp;', '&')
    path = local(url)
    if path in seen:
        return
    seen.add(path)
    try:
        data = get(url)
    except urllib.error.HTTPError as e:
        if required:
            raise
        print('skip', url, e.code)
        return
    if path.endswith(('.css', '.js', '.svg')):
        text = data.decode('utf8')
        for m in set(ASSET.findall(text)):
            fetch(m, required=False)
        if path.endswith('.css'):
            for ref in set(re.findall(r'url\(\s*["\']?([^"\')]+)["\']?\s*\)', text)):
                if not ref.startswith(('data:', '#', 'http')):
                    fetch(urllib.parse.urljoin(url, ref))
        if path.endswith('.svg'):
            # The animated client posters are SVGs that draw CDN images with <image href>. The page fetches
            # them and inlines the markup, so their paths resolve against the page, not the SVG file.
            data = rewrite(text, 'index.html').encode()
            save(path, data, url)
            return
        if path.endswith('.js'):
            # fal's ES modules import their chunks by relative path.
            for ref in set(re.findall(r'''["'`](\.\.?/[\w./-]+\.js)["'`]''', text)):
                fetch(urllib.parse.urljoin(url, ref), required=False)
            # Webflow's bundle names its lazy chunks in a hash map: r.u=e=>"fal-staging.achunk."+({0:"…",…})[e]+".js"
            m = re.search(r'"([\w-]+\.achunk\.)"\+\(\{([^}]*)\}\)', text)
            if m:
                for h in re.findall(r':"([0-9a-f]+)"', m.group(2)):
                    fetch(urllib.parse.urljoin(url, m.group(1) + h + '.js'))
        # CSS url() resolves against the stylesheet. Script URLs (script src, fetch, img) resolve against the
        # page; the modules' own relative imports never contain a CDN URL, so they are left as they are.
        data = rewrite(text, path if path.endswith('.css') else 'index.html').encode()
    save(path, data, url)


shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
html = get(PAGE).decode()

# Consent manager and the analytics it loads (marketing-analytics.js starts PostHog through /relay-fal).
html = must_sub(r'<script[^>]*src="https://api\.consentjs\.datagrail\.io/[^"]*"[^>]*></script>', '', html)
html = must_sub(r'<script[^>]*>\s*window\.dgEvent = window\.dgEvent \|\| \[\];.*?</script>', '', html, flags=re.S)
html = re.sub(r'<link[^>]*rel="(?:preconnect|dns-prefetch)"[^>]*>', '', html)
# Without DataGrail the footer's "Your Privacy Choices" would wait for a banner that never loads; it opens
# fal's privacy policy instead.
html = must_sub(r'href="#your-privacy-choices" data-dg-privacy-open=""',
                'href="https://fal.ai/legal/privacy-policy"', html)
# The saved scripts are byte-identical but served locally; SRI and CORS mode would only get in the way.
html = re.sub(r'\s(?:integrity|crossorigin)(?:="[^"]*")?(?=[\s>/])', '', html)

for url in sorted(set(ASSET.findall(html))):
    fetch(url)
html = rewrite(html, 'index.html')

# Internal routes are not captured: this page links to itself locally and to every other route on fal.ai.
html = re.sub(r'href="(?:https://fal\.ai)?/mcp/?"', 'href="./"', html)
html = re.sub(r'href="/(?!/)', 'href="https://fal.ai/', html)
html = re.sub(r'<link rel="canonical" href="\./"', '<link rel="canonical" href="%s"' % PAGE, html)
save('index.html', html.encode(), PAGE)

left = sorted(set(re.findall(r'https://(?:cdn\.prod\.website-files\.com|s3\.amazonaws\.com|fal-ai\.github\.io|'
                             r'd3e54v103j8qbb|api\.consentjs)[^"\'\s)]*', html)))
if left:
    print('remote references left in index.html:', left)
with open(os.path.join(ROOT, 'assets-manifest.json'), 'w') as f:
    json.dump(manifest, f, indent=1, sort_keys=True)
total = sum(os.path.getsize(os.path.join(OUT, p)) for p in manifest)
print(len(manifest), 'files,', round(total / 1e6, 1), 'MB saved to', OUT)
