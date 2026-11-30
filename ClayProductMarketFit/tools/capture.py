"""Capture makes.clay.com/product-market-fit (and the playbook it unlocks) into ../dist.

Run from anywhere:  python3 -I ClayProductMarketFit/tools/capture.py
Downloads go to a cache folder (first argument, default <tmp>/clay-pmf-capture) so reruns are offline.

The pages are Astro server renders with one React island each (client:load). The capture keeps the
rendered HTML and the original island bundles, and changes only what cannot run here:
  - analytics, consent manager, attribution and experiment scripts are removed;
  - every cdn.ploy.ai / website-files.com asset is saved under dist/assets and the URLs are rewritten;
  - the three backend calls are short-circuited (see PATCHES).
Paths stay root-absolute ("/_ploy_static/...", "/product-market-fit/playbook"), exactly as on the live
site; the gallery build prefixes them with /sites/<slug> because those folders exist in dist/.
"""
import json
import os
import re
import sys
import tempfile
import urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
DIST = os.path.join(HERE, '..', 'dist')
CACHE = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(tempfile.gettempdir(), 'clay-pmf-capture'))
ORIGIN = 'https://makes.clay.com'
UA = {'User-Agent': 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130 Safari/537.36'}
PAGES = {'/product-market-fit': 'product-market-fit/index.html',
         '/product-market-fit/playbook': 'product-market-fit/playbook/index.html'}
PLOY = 'https://cdn.ploy.ai/b0c71644-d0ba-4359-a1e9-813c698be86d/user/'
WEBFLOW = 'https://cdn.prod.website-files.com/61477f2c24a826836f969afe/'

manifest = []


def fetch(url):
    key = re.sub(r'[^A-Za-z0-9._-]', '_', url)[-180:]
    path = os.path.join(CACHE, key)
    if not os.path.exists(path):
        os.makedirs(CACHE, exist_ok=True)
        with urllib.request.urlopen(urllib.request.Request(url, headers=UA)) as r:
            data = r.read()
        with open(path, 'wb') as f:
            f.write(data)
    with open(path, 'rb') as f:
        return f.read()


def save(rel, data):
    path = os.path.join(DIST, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, 'wb') as f:
        f.write(data if isinstance(data, bytes) else data.encode('utf-8'))


def asset(url, rel, role):
    save(rel, fetch(url))
    manifest.append({'file': rel, 'role': role, 'source': url})
    return '/' + rel


# ---- Remote assets -------------------------------------------------------
def local_name(url):
    name = url.split('/')[-1]
    name = re.sub(r'^[0-9a-f]{8}-', '', name)          # ploy upload prefix
    name = re.sub(r'^[0-9a-f]{24}_', '', name)          # webflow asset id
    return urllib.request.unquote(name).replace(' ', '-').lower()


def rewrite_remote(text, role):
    def ploy(m):
        url = m.group(0)
        return asset(url, 'assets/ploy/' + local_name(url), role)

    def webflow(m):
        url = m.group(0)
        sub = 'fonts' if url.endswith('.woff2') else 'img'
        return asset(url, f'assets/{sub}/' + local_name(url), role)

    # episode-theme builds its art URLs as `${g}name` from `const g="<PLOY>"`: inline them first.
    base = re.search(r'const (\w+)="' + re.escape(PLOY) + '"', text)
    if base:
        text = text.replace('${' + base.group(1) + '}', PLOY)
        text = text.replace(base.group(0), f'const {base.group(1)}="/assets/ploy/"')
    text = re.sub(re.escape(PLOY) + r'[A-Za-z0-9._%-]+', ploy, text)
    text = re.sub(re.escape(WEBFLOW) + r'[A-Za-z0-9._%-]+', webflow, text)
    return text


# ---- Scripts that are removed from both pages ---------------------------
DROP = [
    r'<script data-cfasync="false" src="https://transcend-cdn\.com/[^"]*"></script>',   # consent manager
    r'<script type="module" src="/_ploy_static/_astro/Layout\.astro[^"]*"></script>',      # attribution cookies
    r'<script>\s*/\* eslint-disable \*/\s*!function\(\)\{var i="analytics".*?</script>',     # Segment
    r'<script>\s*/\* eslint-disable \*/\s*\(function\(w,r\)\{w\._rwq.*?</script>',          # Rewardful
    r'<script async src="https://r\.wdfl\.co/rw\.js"[^>]*></script>',
    r'<script data-claydar-loader>.*?</script>',
    r'<script data-ploy-experiments="1"[^>]*>.*?</script>',
    r'<script data-ploy-selections="1"[^>]*>.*?</script>',
    r'<script data-ploy-experiment-bridge="1"[^>]*>.*?</script>',
    r'<script data-ploy-analytics="1"[^>]*>.*?</script>',
]

# ---- Backend calls --------------------------------------------------------
# (file, original, replacement). Each original must occur exactly once.
PATCHES = [
    # Lead form (/_ploy/form-submit): accept locally, send nothing.
    ('submit-form.Cfk18Orq.js',
     'async function a(t,e){const r={...e,...s()},o=await fetch("/_ploy/form-submit",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({formName:t,pageUrl:window.location.href,data:r}),keepalive:!0});if(!o.ok)throw new Error(`Form submission failed (${o.status})`);return{ok:!0}}',
     'async function a(t,e){return{ok:!0}}'),
    # Gate and tool forms (/api/playbooks/submit): accept locally, send nothing. The email then
    # unlocks the playbook exactly as on the live site (localStorage clay_playbook_unlock_town_v1).
    ('episode-theme.wp6fFbry.js',
     'async function te(t,o,a,s={}){const r=await fetch("/api/playbooks/submit",',
     'async function te(t,o,a,s={}){return{ok:!0,forwarded:!1,result:null};const r=await fetch("/api/playbooks/submit",'),
    # ICP research (/api/playbooks/first-users) needs Clay's backend: fail at once, so the tool
    # shows its own "We couldn't finish the research this time." state.
    ('full-page.BzGvw4Rp.js',
     'async function xt(t){const s=await fetch(ke,',
     'async function xt(t){throw new Error("offline");const s=await fetch(ke,'),
]


def main():
    # Pages
    modules = set()
    for route, rel in PAGES.items():
        html = fetch(ORIGIN + route).decode('utf-8')
        for pat in DROP:
            html, n = re.subn(pat, '', html, flags=re.S)
            if n != 1:
                raise SystemExit(f'{route}: expected one match for {pat[:50]}, got {n}')
        if re.search(r'transcend|claydar|wdfl|cdp\.clay|_ploy/ingest|_p/v1', html):
            raise SystemExit(f'{route}: tracking left behind')
        modules |= set(re.findall(r'/_ploy_static/_astro/([A-Za-z0-9_.-]+\.(?:js|css))', html))
        for fav in set(re.findall(r'/_ploy_static/(favicon-[0-9a-f]+\.png)', html)):
            save('_ploy_static/' + fav, fetch(f'{ORIGIN}/_ploy_static/{fav}'))
            manifest.append({'file': '_ploy_static/' + fav, 'role': 'favicon', 'source': f'{ORIGIN}/_ploy_static/{fav}'})
        html = rewrite_remote(html, f'image in {route} markup or island props')
        save(rel, html)

    # Island modules, followed through their relative imports
    queue, seen = sorted(modules), set()
    patched = {p[0] for p in PATCHES}
    while queue:
        name = queue.pop()
        if name in seen:
            continue
        seen.add(name)
        text = fetch(f'{ORIGIN}/_ploy_static/_astro/{name}').decode('utf-8')
        queue += re.findall(r'["\'`]\./([A-Za-z0-9_.-]+\.js)["\'`]', text)
        for file, old, new in PATCHES:
            if file == name:
                if text.count(old) != 1:
                    raise SystemExit(f'{file}: patch target changed')
                text = text.replace(old, new)
                patched.discard(file)
        text = rewrite_remote(text, f'referenced from {name}')
        save('_ploy_static/_astro/' + name, text)
    if patched:
        raise SystemExit(f'patch files not found: {patched}')

    # Root entry: the live site has nothing at "/", so send visitors to the landing page.
    save('index.html', '<!doctype html><meta charset="utf-8"><title>How to find product-market fit | Clay</title>'
                       '<meta http-equiv="refresh" content="0; url=product-market-fit/">'
                       '<a href="product-market-fit/">How to find product-market fit</a>\n')

    unique = {m['file']: m for m in manifest}
    save('assets/manifest.json', json.dumps(sorted(unique.values(), key=lambda m: m['file']), indent=2) + '\n')
    print(f'{len(seen)} modules, {len(unique)} assets')


main()
