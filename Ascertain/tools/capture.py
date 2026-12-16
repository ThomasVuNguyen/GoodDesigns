#!/usr/bin/env python3
"""Rebuild Ascertain/dist from https://www.ascertain.com/solution.

The page is a Webflow export whose HTML already holds the whole visible page, so this saves that markup and
keeps the original runtime: Webflow's bundle (IX2 interactions such as the FAQ accordion), jQuery, GSAP and
its plugins, Lenis, Swiper, Flickity and the inline page scripts (logo loader, step timeline, depth tiles,
flick cards, count-up, underline hovers). Every image, video, font, stylesheet and script is saved under
dist/assets/ and referenced by a relative path. Inter comes from Google Fonts as local woff2 files.

Removed: Google Analytics, Umami, the HubSpot tracking loader and Finsweet Attributes (it only tags the FAQ
list and would import its modules from jsDelivr at runtime).
Links to other ascertain.com routes keep their public destination.

Run from anywhere: python3 Ascertain/tools/capture.py
"""
import os, re, json, shutil, urllib.request, urllib.error, urllib.parse

PAGE = 'https://www.ascertain.com/solution'
ORIGIN = 'https://www.ascertain.com'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) '
                    'Chrome/131.0 Safari/537.36'}
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'dist')
SITE = '6ad64c9eb665e2d2750750af'
manifest = {}

# Webflow keeps upload names, parentheses included ("dollar-sign (1).svg"), so balanced parens are allowed.
SEG = r'[^"\'`\s()<>,\\]+'
# CMS uploads live under the collection's own id (…0750a2), so any Webflow site/collection id is accepted.
WF = r'https://cdn\.prod\.website-files\.com/(?:[0-9a-f]{24}(?:/|%%2F)|gsap/)%s(?:\(%s\)(?:%s)?)*' % (SEG, SEG, SEG)
CF = r'https://d3e54v103j8qbb\.cloudfront\.net/[^"\'`\s)<>,\\]+'
LIB = r'https://(?:cdn\.jsdelivr\.net/npm/(?!@finsweet)|unpkg\.com/)[^"\'`\s)<>,\\]+'
BUNNY = r'https://ascertain\.b-cdn\.net/[^"\'`<>\\]+?\.mp4'
ASSET = re.compile('|'.join((WF, CF, LIB, BUNNY)))


def local(url):
    """dist-relative path for a remote asset URL."""
    u = urllib.parse.unquote(url.split('?')[0])
    if 'cloudfront.net' in u:
        return 'assets/vendor/' + u.rsplit('/', 1)[1]
    if 'website-files.com/gsap/' in u:
        return 'assets/vendor/gsap-wf/' + u.rsplit('/', 1)[1]
    if 'jsdelivr.net/npm/' in u or 'unpkg.com/' in u:
        pkg = u.split('/npm/', 1)[1] if '/npm/' in u else u.split('unpkg.com/', 1)[1]
        name = pkg.split('/', 1)[0]
        return 'assets/vendor/%s/%s' % (name.replace('@', '-'), pkg.rsplit('/', 1)[1])
    if 'b-cdn.net' in u:
        return 'assets/media/' + re.sub(r'[^\w.-]+', '-', u.rsplit('/', 1)[1]).strip('-')
    # Upload names carry spaces, quotes, parentheses and double-encoded %2520s; local names keep [\w.-] only.
    name = re.sub(r'-+', '-', re.sub(r'[^\w.-]+', '-', urllib.parse.unquote(u.rsplit('/', 1)[1])))
    # Webflow's bundle finds its chunks next to itself, so the js/ folder keeps its layout.
    return 'assets/wf/js/' + name if '/%s/js/' % SITE in u else 'assets/wf/' + name


def get(url):
    req = urllib.request.Request(url.replace(' ', '%20'), headers={**UA, 'Referer': ORIGIN + '/'})
    try:
        return urllib.request.urlopen(req, timeout=300).read()
    except urllib.error.HTTPError as e:
        e.msg = '%s (%s)' % (e.msg, url)
        raise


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
    if path.endswith(('.css', '.js')):
        text = data.decode('utf8')
        # Only Webflow's own files reference further assets; library sources merely mention CDN URLs in comments.
        if 'website-files.com' in url:
            for m in set(ASSET.findall(text)):
                fetch(m, required=False)
        if path.endswith('.css'):
            for ref in set(re.findall(r'url\(\s*["\']?([^"\')]+)["\']?\s*\)', text)):
                if not ref.startswith(('data:', '#', 'http')):
                    fetch(urllib.parse.urljoin(url, ref))
        if path.endswith('.js'):
            # Webflow's bundle names its lazy chunks in a hash map: "<site>.achunk."+({0:"…",…})[e]+".js"
            m = re.search(r'"([\w-]+\.achunk\.)"\+\(\{([^}]*)\}\)', text)
            if m:
                for h in re.findall(r':"([0-9a-f]+)"', m.group(2)):
                    fetch(urllib.parse.urljoin(url, m.group(1) + h + '.js'))
            # Source-map comments would point at files that are not saved.
            text = re.sub(r'\n//# sourceMappingURL=\S+\s*$', '\n', text)
        data = rewrite(text, path if path.endswith('.css') else 'index.html').encode()
    save(path, data, url)


def fetch_inter():
    """Inter 300–600 from Google Fonts, as the page's WebFont.load call asks for, saved as local woff2."""
    css_url = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&display=swap'
    css = get(css_url).decode()

    def grab(m):
        src = m.group(1)
        name = 'inter-' + src.rsplit('/', 1)[1]
        save('assets/fonts/' + name, get(src), src)
        return 'url(%s)' % name

    css = re.sub(r'url\((https://fonts\.gstatic\.com/[^)]+)\)', grab, css)
    save('assets/fonts/inter.css', css.encode(), css_url)


shutil.rmtree(OUT, ignore_errors=True)
os.makedirs(OUT)
html = get(PAGE).decode()

# Analytics and tracking.
html = must_sub(r'<script[^>]*googletagmanager[^>]*></script>\s*<script>\s*window\.dataLayer.*?</script>', '',
                html, flags=re.S)
html = must_sub(r'<script[^>]*cloud\.umami\.is[^>]*></script>', '', html)
html = must_sub(r'<script[^>]*hs-script-loader[^>]*></script>', '', html)
html = must_sub(r'<script\s+async\s+type="module"\s+src="https://cdn\.jsdelivr\.net/npm/@finsweet[^>]*></script>',
                '', html)
# Google's WebFont loader becomes a local stylesheet with the same families and weights.
html = must_sub(r'<script src="https://ajax\.googleapis\.com/ajax/libs/webfont/[^"]*"[^>]*></script>'
                r'<script type="text/javascript">WebFont\.load\(.*?\);</script>',
                '<link href="assets/fonts/inter.css" rel="stylesheet" type="text/css"/>', html, flags=re.S)
html = re.sub(r'<link[^>]*rel="(?:preconnect|dns-prefetch)"[^>]*/?>', '', html)
# The saved files are byte-identical but served locally; SRI and CORS mode would only get in the way.
html = re.sub(r'\s(?:integrity|crossorigin)(?:="[^"]*")?(?=[\s>/])', '', html)

for url in sorted(set(ASSET.findall(html))):
    fetch(url)
fetch_inter()
html = rewrite(html, 'index.html')

# Internal routes are not captured: this page links to itself locally and to every other route on the site.
html = re.sub(r'href="(?:%s)?/solution/?"' % re.escape(ORIGIN), 'href="./"', html)
html = re.sub(r'href="/(?!/)', 'href="%s/' % ORIGIN, html)
save('index.html', html.encode(), PAGE)

left = sorted(set(re.findall(r'https://(?:cdn\.prod\.website-files\.com|d3e54v103j8qbb|cdn\.jsdelivr|unpkg|'
                             r'ascertain\.b-cdn|ajax\.googleapis|fonts\.g)[^"\'\s)]*', html)))
if left:
    print('remote references left in index.html:', left)
with open(os.path.join(ROOT, 'assets-manifest.json'), 'w') as f:
    json.dump(manifest, f, indent=1, sort_keys=True)
total = sum(os.path.getsize(os.path.join(OUT, p)) for p in manifest)
print(len(manifest), 'files,', round(total / 1e6, 1), 'MB saved to', OUT)
