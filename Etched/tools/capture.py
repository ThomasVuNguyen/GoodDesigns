#!/usr/bin/env python3
"""Rebuild Etched/dist/ from https://www.etched.com/.

etched.com is a Next.js App Router site built with Turbopack, with its copy and images in Sanity. The server HTML is the
whole page and the React app hydrates it, so the capture keeps:

- the server HTML with its flight data, the original stylesheets and the Söhne / Söhne Mono fonts
- the Turbopack runtime and every chunk the page loads (found by scanning the HTML and each chunk)
- the Sanity images, one local WebP per image, and the bundled media (rack renders, PCB drawing, icons)

What it changes:
- Every cdn.sanity.io image URL points at its local copy in /media/. The srcset widths all name that one file.
- next/image is switched to unoptimized, so bundled images load from their files instead of /_next/image.
- Vercel Analytics and Speed Insights never load (their injectors return before adding the script tag).
- Kasada's bot protection is switched off, so its SDK never loads.
- shim.js answers the early-access form locally (nothing is sent) and blocks every other host.
- Links to other routes (/join, /progress, the legal pages) open on the live site, so the router does not prefetch
  routes the capture lacks. The logo links to "#main" (the top of this page).

Run from anywhere: python3 Etched/tools/capture.py   (CAPTURE_CACHE=<dir> reuses downloads between runs)
"""
import hashlib, json, os, re, shutil, time, urllib.parse, urllib.request

BASE = 'https://www.etched.com'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'dist')
CACHE = os.environ.get('CAPTURE_CACHE')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36'}
manifest = {}


def get(url):
    f = CACHE and os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest())
    if f and os.path.exists(f):
        return open(f, 'rb').read()
    for attempt in range(4):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120).read()
            break
        except urllib.error.HTTPError:
            raise
        except Exception:
            if attempt == 3:
                raise
            time.sleep(3)
    if f:
        os.makedirs(CACHE, exist_ok=True)
        open(f, 'wb').write(data)
    return data


def save(path, data, source):
    p = os.path.join(OUT, path.lstrip('/'))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'wb').write(data)
    manifest[path] = source


ASSET = r'(?:css|js|woff2?|otf|ttf|png|jpe?g|webp|svg|avif|gif|ico|mp4|webm|json|webmanifest|lottie|riv|glb|wasm)'
PATHS = re.compile(r'''(?:["'`(=,]|\s)(/(?!/)(?!_vercel/)[A-Za-z0-9_./%@-]+?\.ASSET)(?=[?"'`\s\\),#])'''.replace('ASSET', ASSET))
seen = set()
# Only the 404 page plays the footer video; the Kasada SDK lives under a uuid path.
SKIP = ('/media/', '/videos/', '/149e9513-')

# Other routes open on the live site; assets (anything with a file extension) and in-page anchors stay local.
ROUTE = r'/(?!_next/)(?![^"\\?#]*\.[a-z0-9]{2,12}(?:[?#"\\]|$))[^"\\]+'

# A Sanity image: the id, its intrinsic size and extension, then any query string (raw, &amp;- or \u0026-escaped).
SANITY = re.compile(r'https://cdn\.sanity\.io/images/rwbees58/production/([0-9a-f]+)-(\d+)x(\d+)\.(png|jpe?g|webp|svg)'
                    r'(?:\?(?:[A-Za-z0-9_=%.,-]|&amp;|\\u0026|&)*)?')


def localize_sanity(text):
    def repl(m):
        id_, w, h, ext = m.groups()
        if ext == 'svg':
            local = '/media/%s.svg' % id_
            src = m.group(0).split('?')[0]
        else:
            local = '/media/%s.webp' % id_
            # One file per image, at the largest width the page asks for (4096 for the hero), never upscaled.
            src = m.group(0).split('?')[0] + '?fm=webp&q=90&fit=max&w=%d' % min(int(w), 2560)
        if local not in manifest:
            save(local, get(src), src)
        return local
    return SANITY.sub(repl, text)


def absolutize_links(text):
    text = re.sub(r'(<a\b[^>]*?\bhref=")(' + ROUTE + ')"', lambda m: m.group(1) + BASE + m.group(2) + '"', text)
    text = re.sub(r'(\\"href\\":\\")(' + ROUTE + r')\\"', lambda m: m.group(1) + BASE + m.group(2) + '\\"', text)
    return text


def unwrap_next_image(text):
    """/_next/image?url=<enc>&w=..&q=.. -> the original file."""
    return re.sub(r'/_next/image\?url=([^&"\'\s\\]+)(?:(?:&amp;|&|\\u0026)(?:w|q)=\d+)+',
                  lambda m: urllib.parse.unquote(m.group(1)), text)


def patch_js(path, text):
    # No image optimizer on a static host.
    text = re.sub(r'(path:"/_next/image",loader:"default",dangerouslyAllowSVG:!\d,unoptimized:)!1', r'\1!0', text)
    # Vercel Web Analytics and Speed Insights add their script tags from injectors; return before that.
    text = text.replace('let n=e.scriptSrc?e.scriptSrc:s()?"https://va.vercel-scripts.com',
                        'return;let n=e.scriptSrc?e.scriptSrc:s()?"https://va.vercel-scripts.com')
    # Kasada (bot protection) wraps fetch and loads its SDK before the form's POST; nothing is protected here.
    text, n = re.subn(r'\(\{protect:\[\{path:"/api/contact-submit".*?\]\}\)', '({protect:[]})', text)
    if n:
        print('Kasada protect list emptied in', path)
    # The Sanity link component renders internal routes (/join, /progress, legal pages) as Next links, which
    # prefetch their RSC payloads. Those routes open on the live site as plain links instead.
    text, n = re.subn(r'(t=/\^\\/careers\(\?=\$\|\[/\?#\]\)/\.test\(f\)\?f\.replace\(/\^\\/careers/,"/join"\):f;)',
                      r'\1t=/^\/[^/]/.test(t)?"%s"+t:t;' % BASE, text)
    if n:
        print('route links absolutized in', path)
    # The logo links home, which is this page; in the gallery "/" would be the gallery itself.
    text = text.replace('url:"/",prefetch:!0,"aria-label":"Go to Homepage"', 'url:"#main",prefetch:!1,"aria-label":"Go to Homepage"')
    text = re.sub(r'(\bhref:(?:\w+=)?")(' + ROUTE + ')"', lambda m: m.group(1) + BASE + m.group(2) + '"', text)
    return localize_sanity(text)


def crawl(p):
    p = urllib.parse.unquote(p.split('?')[0].split('#')[0])
    if p in seen or p.startswith('//') or not p.startswith('/') or p.startswith(SKIP):
        return
    seen.add(p)
    try:
        data = get(BASE + urllib.parse.quote(p))
    except Exception as e:
        print('skip', p, e)
        return
    if p.endswith(('.js', '.css')):
        text = data.decode('utf8', 'ignore')
        if p.endswith('.css'):
            for m in set(re.findall(r'url\((?:"|\')?(\.\./[^)"\'?#]+)', text)):
                crawl(os.path.normpath(os.path.join(os.path.dirname(p), m)))
        for m in set(PATHS.findall(text)):
            crawl(m)
        for m in set(re.findall(r'''["'`](static/immutable/[^"'`\s\\)?]+\.(?:js|css|woff2?|png|jpe?g|svg|webp|mp4))''', text)):
            crawl('/_next/' + m)
        if p.endswith('.js'):
            text = patch_js(p, text)
        data = text.encode()
    save(p, data, BASE + p)


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    html = get(BASE + '/').decode()
    html = localize_sanity(absolutize_links(unwrap_next_image(html)))
    html = html.replace('aria-label="Go to Homepage" href="/"', 'aria-label="Go to Homepage" href="#main"')
    for m in set(PATHS.findall(html)):
        crawl(m)
    save('/shim.js', open(os.path.join(ROOT, 'tools', 'shim.js'), 'rb').read(), 'local: tools/shim.js')
    html = html.replace('<head>', '<head><script src="/shim.js"></script>', 1)
    save('/index.html', html.encode(), BASE + '/')
    with open(os.path.join(ROOT, 'assets-manifest.json'), 'w') as f:
        json.dump(dict(sorted(manifest.items())), f, indent=1)
    print(len(manifest), 'files saved to', OUT)


if __name__ == '__main__':
    main()
