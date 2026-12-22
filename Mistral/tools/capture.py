#!/usr/bin/env python3
"""Rebuild Mistral/dist/ from https://mistral.ai/ and https://mistral.ai/news/mistral-5/.

mistral.ai is an Astro site on Netlify. The server HTML is the whole page, and small custom elements (`mistral-*`,
`global-*`) hydrate it with GSAP and matter.js. The capture keeps the HTML, stylesheets, fonts and every module.

What it changes:
- `?dpl=` deploy ids are dropped, and file names with spaces, "=" or brackets are cleaned up.
- Google Tag Manager (which also brings the Axeptio cookie banner) and Netlify RUM are removed.
- The two pages link to each other with relative URLs. Every other route opens on mistral.ai, from links, search results
  and the language switcher.
- Vite's preload helper resolves chunks from its own URL, so the site also runs under a path prefix.
- The four YouTube embeds become local poster pages (tools/embed.html). YouTube loads only after a click on play.

Run from anywhere: python3 Mistral/tools/capture.py   (CAPTURE_CACHE=<dir> reuses downloads between runs)
"""
import hashlib, html as H, json, os, re, shutil, time, urllib.error, urllib.parse, urllib.request

BASE = 'https://mistral.ai'
PAGES = {'/': './', '/news/mistral-5/': '../../'}  # route -> relative path back to the site root
ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
OUT = os.path.join(ROOT, 'dist')
CACHE = os.environ.get('CAPTURE_CACHE')
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0 Safari/537.36'}
manifest, seen = {}, set()

DIRS = r'(?:_astro|fonts|images|cms-media)'
ASSET = re.compile(r'/' + DIRS + r'/(?:[^"\'`\s\\<>,()?&;]|\(\d+\))+\.[a-z0-9]{2,5}(?:\?dpl=[0-9a-f]+)?')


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


def replace(text, old, new):
    assert old in text, 'patch target missing: ' + old[:80]
    return text.replace(old, new)


def local(path):
    """A clean local path for a site asset."""
    path = urllib.parse.unquote(H.unescape(path).split('?')[0])
    return re.sub(r'-+', '-', re.sub(r'[^\w./@-]', '-', path))


def crawl(raw):
    src = H.unescape(raw).split('?')[0]
    out = local(raw)
    if out in seen:
        return out
    seen.add(out)
    try:
        data = get(BASE + src)
    except urllib.error.HTTPError as e:
        print('skip', src, e)
        return out
    if out.endswith('.js'):
        data = patch_js(out, data.decode()).encode()
    elif out.endswith('.css'):
        data = localize(data.decode()).encode()
    save(out, data, BASE + src)
    return out


def localize(text):
    return ASSET.sub(lambda m: crawl(m.group(0)), text)


def patch_js(path, text):
    text = re.sub(r'\?dpl=[0-9a-f]+', '', text)
    here = os.path.dirname(path)
    for m in set(re.findall(r'''["'`](\./[\w.@~-]+\.(?:js|css))["'`]''', text)):
        crawl(here + m[1:])
    for m in set(re.findall(r'''["'`](_astro/[\w.@~-]+\.(?:js|css))["'`]''', text)):
        crawl('/' + m)
    text = localize(text)
    name = os.path.basename(path)
    if name.startswith('preload-helper'):
        text = replace(text, 't=function(e){return`/`+e}', 't=function(e){return new URL(`../`+e,import.meta.url).pathname}')
    if name.startswith('layout.astro'):
        # Search results: this article is local, every other route opens on the live site.
        text = replace(text, 'r.href=e.href,r.setAttribute(`role`,`listitem`)',
                       'r.href=/^\\/news\\/mistral-5\\/?$/.test(e.href)?new URL(`../news/mistral-5/`,import.meta.url).href:'
                       'new URL(e.href,`%s`).href,r.setAttribute(`role`,`listitem`)' % BASE)
        # The index is JSON, which the gallery build leaves alone, so its icon paths resolve from this module instead.
        text = replace(text, 'n.src=e.icon', 'n.src=new URL(`..`+e.icon,import.meta.url).href')
        # Language switcher: English is this page, the other languages open on the live site.
        text = replace(text, 'window.location.href=this.buildPath(e)',
                       'e===(this.dataset.defaultLocale??`en`)?this.close():window.location.href=`%s`+this.buildPath(e)' % BASE)
        text = replace(text, 'r=window.location.pathname,i=r;',
                       'r=new URL(document.querySelector(`link[rel=canonical]`).href).pathname,i=r;')
    return text


def embed(m):
    """A YouTube iframe -> a local poster page that opens the real player on click."""
    vid = m.group(1)
    title = json.loads(get('https://www.youtube.com/oembed?format=json&url=https://www.youtube.com/watch?v=' + vid))['title']
    poster = 'https://i.ytimg.com/vi_webp/%s/maxresdefault.webp' % vid
    save('/embeds/%s.webp' % vid, get(poster), poster)
    page = open(os.path.join(ROOT, 'tools', 'embed.html')).read().replace('{{id}}', vid).replace('{{title}}', H.escape(title))
    save('/embeds/%s.html' % vid, page.encode(), 'local: tools/embed.html')
    return 'src="/embeds/%s.html"' % vid


def page(route, up):
    text = get(BASE + route).decode()
    scripts = lambda m: '' if re.search(r"gtm\.js|GTM/Axeptio inject|netlify-rum-container", m.group(0)) else m.group(0)
    text = re.sub(r'<script\b[^>]*>.*?</script>', scripts, text, flags=re.S)
    text = re.sub(r'<noscript>\s*<iframe[^>]*googletagmanager.*?</noscript>', '', text, flags=re.S)
    text = re.sub(r'<!-- (?:End )?Google Tag Manager[^>]*-->', '', text)
    text = re.sub(r'<link rel="preconnect" href="https://www\.googletagmanager[^>]*>', '', text)
    text = re.sub(r'<link rel="sitemap"[^>]*>', '', text)
    # The live site relies on the browser's default /favicon.ico request, which would miss it under a path prefix.
    text = replace(text, '<meta charset="UTF-8">', '<meta charset="UTF-8"><link rel="icon" href="/favicon.ico">')
    text = re.sub(r'src="https://www\.youtube\.com/embed/([\w-]+)[^"]*"', embed, text)
    # Those permissions default to the iframe's own origin, which is now this page: grant them to YouTube by name.
    text = replace(text, 'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"',
                   'allow="%s"' % '; '.join(f + ' https://www.youtube.com' for f in (
                       'accelerometer', 'autoplay', 'clipboard-write', 'encrypted-media', 'gyroscope', 'picture-in-picture',
                       'web-share'))) if '/embeds/' in text else text

    def link(m):
        href = m.group(2)
        full = href[len(BASE):] if href.startswith(BASE + '/') else href
        if not full.startswith('/') or full.startswith('//'):
            return m.group(0)
        path, tail = re.match(r'([^?#]*)(.*)', full).groups()
        key = path.rstrip('/') + '/'
        if key == '/':
            return m.group(1) + up + tail + '"'
        if key in PAGES:
            return m.group(1) + up + key[1:] + tail + '"'
        return m.group(1) + BASE + full + '"'
    # Only <a> tags: canonical and social tags keep naming the original page.
    text = re.sub(r'(<a\b[^>]*?\shref=")([^"]*)"', link, text)
    # Absolute media URLs stay as they are in <meta>; root-absolute ones become local files.
    text = re.sub(r'(?<!mistral\.ai)' + ASSET.pattern, lambda m: crawl(m.group(0)), text)
    save(route + 'index.html', text.encode(), BASE + route)


def main():
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    for route, up in PAGES.items():
        page(route, up)
    save('/search-index/en.json', localize(get(BASE + '/search-index/en.json').decode()).encode(), BASE + '/search-index/en.json')
    save('/favicon.ico', get(BASE + '/favicon.ico'), BASE + '/favicon.ico')
    for name, src in {
        'roboto.woff2': 'https://fonts.gstatic.com/s/roboto/v48/KFO7CnqEu92Fr1ME7kSn66aGLdTylUAMa3yUBHMdazQ.woff2',
        'channel.jpg': 'https://yt3.ggpht.com/Tlufud2IL3X1u_gNBONAUNhkA8SjOli1saaSpMTklunp_z3dDvJNVWNG8A87SBpd-CT4Q0E1ImM=s68-c-k-c0x00ffffff-no-rj',
    }.items():
        save('/embeds/' + name, get(src), src)
    with open(os.path.join(ROOT, 'assets-manifest.json'), 'w') as f:
        json.dump(dict(sorted(manifest.items())), f, indent=1)
    print(len(manifest), 'files saved to', OUT)


if __name__ == '__main__':
    main()
