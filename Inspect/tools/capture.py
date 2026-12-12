#!/usr/bin/env python3
"""Rebuild Inspect/dist/ from https://inspect.com/.

inspect.com is Ramp's landing page for Inspect, a Next.js App Router page built with Turbopack. The server HTML holds
the page shell; the React app draws the rest: the painted letters in the headline with their selection handles, the
workspace scene of cursors and @Inspect requests around it, the intro animation, and the early-access form with its
details step and completion cartridge. The script keeps:

- the server HTML with its flight data, the original stylesheets and fonts
- the Turbopack runtime and every chunk the page can load (found by scanning the HTML and each chunk)
- every image in the scene's asset table (the eleven paintings, the illustrations, the cursor nametag, the game art)

What it changes:
- Trackers never load. shim.js blocks scripts from other hosts and Vercel Speed Insights, answers /api/track locally
  and drops beacons. That covers Google Tag Manager (and the ad and analytics tags it loads), Segment, Datadog RUM,
  HubSpot and Chili Piper. Cloudflare's challenge script and the AdSense and Chili Piper preloads are removed.
- The scene's images load from dist/media/ instead of cdn.air.inc, with their real file extensions.
- The Ramp fonts (Lausanne, IBM Plex Mono) load from dist/fonts/ instead of assets.ramp.com.
- The form sends nothing. Off inspect.com the page already uses its own preview backend for the waitlist and the
  details step. The one other call, Ramp's createContact server action, is replaced with a no-op.
- The completion cartridge's Play button opens a local copy of the game (https://inspect.com/game) at /game/.
- An inline script that sends every other hostname to https://inspect.com/ is switched off.

Run from anywhere: python3 Inspect/tools/capture.py   (CAPTURE_CACHE=<dir> reuses downloads between runs)
"""
import hashlib, json, os, re, shutil, time, urllib.parse, urllib.request

BASE = 'https://inspect.com'
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'dist')
CACHE = os.environ.get('CAPTURE_CACHE')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36'}
manifest = {}


def fetch(url):
    """Returns (bytes, final url)."""
    f = CACHE and os.path.join(CACHE, hashlib.sha1(url.encode()).hexdigest())
    if f and os.path.exists(f) and os.path.exists(f + '.url'):
        return open(f, 'rb').read(), open(f + '.url').read()
    for attempt in range(4):
        try:
            r = urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=120)
            data, final = r.read(), r.geturl()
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
        open(f + '.url', 'w').write(final)
    return data, final


def save(path, data, source):
    p = os.path.join(OUT, path.lstrip('/'))
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'wb').write(data)
    manifest[path] = source


# --- cdn.air.inc images -------------------------------------------------------------------------------------------
UUID = r'[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}'
air = {}  # uuid -> local path


def air_image(uuid, role):
    if uuid not in air:
        data, final = fetch('https://cdn.air.inc/' + uuid)
        ext = os.path.splitext(urllib.parse.urlparse(final).path)[1] or '.bin'
        air[uuid] = '/media/%s%s' % (role, ext)
        save(air[uuid], data, 'https://cdn.air.inc/' + uuid)
    return air[uuid]


def patch_scene_table(text):
    """The scene's asset table: painting01:t("<uuid>",w,h) ... with t() building https://cdn.air.inc/${uuid}."""
    if 'src:`https://cdn.air.inc/${e}`' not in text:
        return text
    for role, uuid in re.findall(r'(\w+):t\("(' + UUID + r')",\d+,\d+\)', text):
        name = re.sub(r'(?<!^)(?=[A-Z])', '-', role).lower()  # cursorNametag -> cursor-nametag
        text = text.replace('t("%s",' % uuid, 't("%s",' % air_image(uuid, name)[len('/media/'):])
    text = text.replace('src:`https://cdn.air.inc/${e}`', 'src:`/media/${e}`')
    print('scene asset table localised:', len(air), 'images')
    return text


# --- fonts on assets.ramp.com --------------------------------------------------------------------------------------
def localise_ramp_fonts(text):
    def repl(m):
        url = m.group(0)
        local = '/fonts/' + url.split('/fonts/', 1)[1]
        if local not in manifest:
            save(local, fetch(url)[0], url)
        return local
    return re.sub(r'https://assets\.ramp\.com/fonts/[A-Za-z0-9_./-]+\.woff2?', repl, text)


# --- crawl ---------------------------------------------------------------------------------------------------------
ASSET = r'(?:css|js|woff2?|otf|ttf|png|jpe?g|webp|svg|avif|gif|ico|mp4|webm|json|lottie|riv|glb|wasm)'
PATHS = re.compile(r'''(?:["'`(=,]|\s)(/(?!/)(?!_vercel/)[A-Za-z0-9_./%@-]+?\.ASSET)(?=[?"'`\s\\),#])'''.replace('ASSET', ASSET))
seen = set()


def crawl(p):
    p = urllib.parse.unquote(p.split('?')[0].split('#')[0])
    if p in seen or p.startswith('//') or not p.startswith('/') or p.startswith(('/media/', '/fonts/')):
        return
    seen.add(p)
    try:
        data = fetch(BASE + urllib.parse.quote(p))[0]
    except Exception as e:
        print('skip', p, e)
        return
    if p.endswith(('.js', '.css')):
        text = data.decode('utf8', 'ignore')
        if p.endswith('.css'):
            for m in set(re.findall(r'url\((?:"|\')?(\.\./[^)"\'?#]+)', text)):
                crawl(os.path.normpath(os.path.join(os.path.dirname(p), m)))
            text = localise_ramp_fonts(text)
        for m in set(PATHS.findall(text)):
            crawl(m)
        for m in set(re.findall(r'''["'`](static/immutable/[^"'`\s\\)?]+\.(?:js|css|woff2?|png|jpe?g|svg|webp|mp4))''', text)):
            crawl('/_next/' + m)
        if p.endswith('.js'):
            text = patch_scene_table(localise_ramp_fonts(text))
            # The Chili Piper chat widget's next/script element renders nothing instead.
            text, n = re.subn(r'\(0,\w+\.jsx\)\(\w+\.default,\{type:"module",crossOrigin:"anonymous",src:"https://ramp-com\.chilipiper\.com/chat/embed/assets/index\.js"\}\)', 'null', text)
            if n:
                print('chili piper widget removed in', p)
            # After a sign-up the page also calls Ramp's submitEmailForm server action to create a marketing contact.
            # A static host has no server actions, and nothing should be sent: the call becomes a no-op.
            text, n = re.subn(r'\(0,\w+\.f\)\(\{type:"createContact"', '(async()=>{})({type:"createContact"', text)
            if n:
                print('createContact server action removed in', p)
            # The completion cartridge's Play button opens the game. It opens the local copy at /game/ instead.
            text, n = re.subn(r'new URL\("https://inspect\.com/game"\)', 'new URL("/game/",location.href)', text)
            if n:
                print('game link made local in', p)
        data = text.encode()
    save(p, data, BASE + p)


def clean_html(html):
    # Cloudflare's bot-challenge loader, injected at the end of the body.
    html, n = re.subn(r'<script>\(function\(\)\{function c\(\)\{var b=a\.contentDocument.*?</script>', '', html, flags=re.S)
    print('cloudflare challenge removed:', n)
    # An inline script sends any other hostname to https://inspect.com/. Off, in the HTML and in the flight data.
    html, n = re.subn(r'(redirectToInspect\\*"):true', r'\1:false', html)
    print('inspect.com redirect disabled:', n)
    # AdSense's next/script element and the .ico link in the flight data, so React neither preloads nor re-adds them.
    html, n = re.subn(r'\[\\"\$\\",\\"\$L\w+\\",null,\{\\"async\\":true,\\"src\\":\\"https://pagead2\.googlesyndication\.com/[^}]*\}\]', 'null', html)
    print('adsense script element removed:', n)
    html, n = re.subn(r'\[\\"\$\\",\\"link\\",\\"\d+\\",\{\\"rel\\":\\"icon\\",\\"href\\":\\"/favicon\.ico[^}]*\}\]', 'null', html)
    print('flight .ico link removed:', n)
    # Preloads for AdSense and the Chili Piper chat, which never load here.
    html = re.sub(r'<link rel="preload" href="https://(?:pagead2\.googlesyndication\.com|ramp-com\.chilipiper\.com)[^>]*>', '', html)
    # The .ico link answers 404 live too; browsers fall back to the webp icon after it.
    html = re.sub(r'<link rel="icon" href="/favicon\.ico[^"]*"[^>]*/>', '', html)
    # Sentry's per-request trace metadata.
    html = re.sub(r'<meta name="(?:sentry-trace|baggage)" content="[^"]*"/>', '', html)
    # Scene images the server already names (preload hints, the icon, the share image).
    for uuid in set(re.findall(r'https://cdn\.air\.inc/(' + UUID + ')', html)):
        if uuid in air:
            html = html.replace('https://cdn.air.inc/' + uuid, air[uuid])
    return localise_ramp_fonts(html)


# --- the game ------------------------------------------------------------------------------------------------------
def capture_game():
    """inspect.com/game, the platformer the completion cartridge opens: a Vite build that draws itself on a canvas."""
    html = fetch(BASE + '/game')[0].decode()
    paths = set(re.findall(r'(?:src|href)="(/game/[^"]+)"', html))
    while paths:
        p = paths.pop()
        if p in manifest:
            continue
        data = fetch(BASE + p)[0]
        if p.endswith(('.js', '.css')):
            text = data.decode('utf8')
            found = set(re.findall(r'(/game/assets/[A-Za-z0-9_.-]+)', text))
            found |= {'/game/' + m for m in re.findall(r'"(assets/[A-Za-z0-9_.-]+\.(?:js|css))"', text)}
            paths |= found - set(manifest)
            data = text.encode()
        save(p, data, BASE + p)
    # Ramp's shared font stylesheet, with its files saved next to the homepage's.
    css = fetch('https://assets.ramp.com/fonts/fonts.css')[0].decode()
    save('/fonts/fonts.css', localise_ramp_fonts(css).encode(), 'https://assets.ramp.com/fonts/fonts.css')
    html = html.replace('https://assets.ramp.com/fonts/fonts.css', '/fonts/fonts.css')
    html = re.sub(r'\s*<link rel="preconnect" href="https://assets\.ramp\.com" crossorigin />', '', html)
    html, n = re.subn(r'<script>\(function\(\)\{function c\(\)\{var b=a\.contentDocument.*?</script>', '', html, flags=re.S)
    print('game: cloudflare challenge removed:', n)
    html = html.replace('<head>', '<head>\n    <script src="/shim.js"></script>', 1)
    save('/game/index.html', html.encode(), BASE + '/game')


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    html = fetch(BASE + '/')[0].decode()
    for m in set(PATHS.findall(html)):
        crawl(m)
    for m in set(re.findall(r'(/_next/static/immutable/[A-Za-z0-9_./-]+\.(?:js|css))', html)):
        crawl(m)
    html = clean_html(html)
    capture_game()
    save('/shim.js', open(os.path.join(ROOT, 'tools', 'shim.js'), 'rb').read(), 'local: tools/shim.js')
    html = html.replace('<head>', '<head><script src="/shim.js"></script>', 1)
    save('/index.html', html.encode(), BASE + '/')
    with open(os.path.join(ROOT, 'assets-manifest.json'), 'w') as f:
        json.dump(dict(sorted(manifest.items())), f, indent=1)
    print(len(manifest), 'files saved to', OUT)


if __name__ == '__main__':
    main()
