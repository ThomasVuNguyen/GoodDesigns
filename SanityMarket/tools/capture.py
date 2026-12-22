#!/usr/bin/env python3
"""Rebuild SanityMarket/dist/ from https://sanity.market/.

sanity.market is a Shopify Hydrogen (React Router 7, React 18) store with its page layout in Sanity. The server HTML is
the whole page and the React app hydrates it, so the capture keeps the HTML, its streamed loader data, the stylesheets,
the fonts and every client chunk the page loads.

What it changes:
- Everything from cdn.shopify.com and cdn.sanity.io points at a local copy. Each product photo is saved at 800px and
  1600px, and Hydrogen's image loader is patched to pick between the two.
- The cart route is added to the page's route manifest, so route discovery never needs the server.
- shim.js holds the cart in this browser and answers the cart, newsletter and consent calls (see that file).
- Sanity's visual-editing client never loads. It would otherwise start inside the gallery's iframe.
- The country picker opens the chosen storefront on the live site.
- The footer year is fixed at the captured one, so hydration still matches the server HTML in later years.

Run from anywhere: python3 SanityMarket/tools/capture.py   (CAPTURE_CACHE=<dir> reuses downloads between runs)
"""
import hashlib, html as H, json, os, re, shutil, time, urllib.error, urllib.parse, urllib.request

BASE = 'https://sanity.market'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'dist')
CACHE = os.environ.get('CAPTURE_CACHE')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36'}
SIZES = (800, 1600)
manifest = {}


def get(url, accept='*/*'):
    f = CACHE and os.path.join(CACHE, hashlib.sha1((accept + url).encode()).hexdigest())
    if f and os.path.exists(f):
        return open(f, 'rb').read()
    for attempt in range(4):
        try:
            data = urllib.request.urlopen(urllib.request.Request(url, headers={**UA, 'Accept': accept}), timeout=120).read()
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
    open(p, 'wb').write(data if isinstance(data, bytes) else data.encode())
    manifest[path] = source


def sub(text, old, new, count=1):
    assert text.count(old) >= 1, f'patch target missing: {old[:80]}'
    return text.replace(old, new) if count is None else text.replace(old, new, count)


shutil.rmtree(OUT, ignore_errors=True)
page = get(BASE + '/').decode()
data = get(BASE + '/_root.data').decode()
CDN = re.search(r'https://cdn\.shopify\.com/oxygen-v2/[\d/]+/', page).group(0)

# ---- images -------------------------------------------------------------------------------------------------------
# Matches a product photo URL in HTML attributes (&amp;), JSON and JSON-in-a-JS-string (a literal \u0026 or &).
PHOTO = re.compile(r'https://cdn\.shopify\.com/s/files/[^\s"\'\\?&]+/([^\s"\'\\?&/]+)\.(?:png|jpe?g|webp|avif)(?:\?v=(\d+))?((?:&amp;|&)width=(\d+)(?:&amp;|&)height=\d+(?:&amp;|&)crop=center)?')
photos = {}


def photo(m):
    name = re.sub(r'[^A-Za-z0-9_-]', '-', m.group(1))
    url = m.group(0)[:len(m.group(0)) - len(m.group(3) or '')]
    assert photos.setdefault(name, url) == url, f'two photos named {name}'
    if m.group(4):
        return f'/media/{name}-{SIZES[0] if int(m.group(4)) <= SIZES[0] else SIZES[1]}.webp'
    return f'/media/{name}.webp'  # Hydrogen's loader (patched below) adds the size.


page, data = PHOTO.sub(photo, page), PHOTO.sub(photo, data)
for name, url in photos.items():
    for w in SIZES:
        src = f'{url}{"&" if "?" in url else "?"}width={w}&height={w}&crop=center&format=webp'
        save(f'/media/{name}-{w}.webp', get(src, 'image/webp'), src)

og = re.search(r'https://cdn\.sanity\.io/images/[^"\\]+\.png', page).group(0)
save('/images/og.png', get(og), og)
page, data = page.replace(og, '/images/og.png'), data.replace(og, '/images/og.png')

# ---- scripts, styles, fonts ---------------------------------------------------------------------------------------
routes = json.loads(get(BASE + '/__manifest?paths=%2Fcart&version=' + re.search(r'"version": "(\w+)"', page).group(1)))
cart = next(r for r in routes.values() if r['id'].endswith('.cart'))
queue = re.findall(re.escape(CDN) + r'assets/[^"]+\.(?:js|css)', page) + [cart['module']] + cart['imports']
files, seen = {}, set()
while queue:
    url = queue.pop()
    name = url.rsplit('/', 1)[1]
    if name in seen or name.startswith('manifest-'):
        continue
    seen.add(name)
    text = files[name] = get(url).decode()
    if name.endswith('.js'):
        queue += [CDN + 'assets/' + n for n in re.findall(r'(?:from|import)\s*"\./([^"]+\.js)"', text)]


def chunk(prefix):
    return next(n for n in files if n.startswith(prefix))


root = chunk('root-')
t = files[root]
t = sub(t, '{rel:"preconnect",href:"https://cdn.shopify.com"},{rel:"preconnect",href:"https://shop.app"},', '')
t = sub(t, 'new Date().getFullYear()', re.search(r'Sanity © <!-- -->(\d{4})', page).group(1))
t = sub(t, 'window.location.href=j', 'window.__openLive(j)')
t, n = re.subn(r'(\w+)=V\(\)\?Q:', r'\1=!0?Q:', t)
assert n == 1, 'visual editing patch'
files[root] = t
page = re.sub(r'<link rel="preconnect"[^>]*/>', '', page)

images = next(n for n, t in files.items() if 'placeholder.shopify.com' in t)
files[images], n = re.subn(
    r'(function b\(\{src:n,width:e,height:i,crop:t\}\)\{if\(!n\)return"";)',
    r'\1if(n.includes("/media/"))return n.replace(/\.webp$/,(e<=%d?"-%d":"-%d")+".webp");' % (SIZES[0], *SIZES), files[images])
assert n == 1, 'image loader patch'

route = chunk('(_locale)._index-')
files[route] = sub(files[route], og, '/images/og.png')

for name, text in files.items():
    for path in set(re.findall(re.escape(CDN) + r'((?:fonts|images)/[^)"\']+)', text)):
        save('/' + path, get(CDN + path), CDN + path)
    save('/assets/' + name, text.replace(CDN, '/'), CDN + 'assets/' + name)

for path in set(re.findall(r'["(](/images/[\w.-]+)', page + files[root])):
    if path != '/images/og.png':
        save(path, get(BASE + path), BASE + path)

# ---- page ---------------------------------------------------------------------------------------------------------
page = page.replace(CDN, '/')
page = re.sub(r'import "/assets/manifest-[^"]+";', '', page)
cart_json = json.dumps(cart).replace(CDN, '/')
page = sub(page, 'window.__reactRouterRouteModules', f'window.__reactRouterManifest.routes[{json.dumps(cart["id"])}] = {cart_json};\n  window.__reactRouterRouteModules')
page = sub(page, '{"basename":"/"', '{"basename":window.__basename')
# React 18 hydrates the whole document, so nothing extra may be left in <head> when the app starts.
page, n = re.subn(r'(import\("/assets/entry\.client)', r'window.__beforeHydrate();\1', page)
assert n == 1, 'entry patch'
page = sub(page, '<head>', '<head><script src="/shim.js"></script>')
save('/index.html', page, BASE + '/')

# The root loader's response, minus the cart (P8), which shim.js appends.
lines = [l for l in data.strip().split('\n')]
key = re.search(r'"cart",\["P",(\d+)\]', lines[0]).group(1)
assert f'P{key}:-5' in lines, 'expected an empty cart'
lines.remove(f'P{key}:-5')
size = sum(len(json.loads(l if i == 0 else l.split(':', 1)[1])) for i, l in enumerate(lines))
save('/data/root.js', f'export const cartId = {key}, size = {size};\nexport const stream = {json.dumps(chr(10).join(lines) + chr(10), ensure_ascii=False)};\n', BASE + '/_root.data')

shutil.copy(os.path.join(ROOT, 'tools/shim.js'), os.path.join(OUT, 'shim.js'))
json.dump(dict(sorted(manifest.items())), open(os.path.join(ROOT, 'assets-manifest.json'), 'w'), indent=1)

for name in ['index.html'] + ['assets/' + n for n in files]:
    left = set(re.findall(r'https://cdn\.(?:shopify\.com|sanity\.io)/[^\s"\'`\\)]{8,}', open(os.path.join(OUT, name)).read()))
    if left:
        print('still remote in', name, left)
print(len(manifest), 'files', sum(os.path.getsize(os.path.join(OUT, p.lstrip('/'))) for p in manifest) // 1024, 'KB')
