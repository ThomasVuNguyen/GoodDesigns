// Local stand-ins for the server calls sanity.market makes, so the capture runs with no requests off this host.
//
// - Cart: adding and removing lines works as it does live, but the cart lives in this browser's localStorage. The answers
//   use React Router's single-fetch wire format, because the site's own runtime reads them.
// - Newsletter: nothing is sent. The answer is a plain failure, so the form never claims a sign-up that did not happen.
// - Consent, analytics and other hosts: calls answer {}, beacons are dropped and scripts never load.
// - Links to routes this capture lacks (products, collections, about, policies) open on the live site.
(function () {
  var LIVE = 'https://sanity.market', KEY = 'sanity-market-cart';
  var base = new URL('.', document.currentScript.src).pathname;
  window.__basename = base === '/' ? '/' : base.replace(/\/$/, '');
  if (/\/index\.html$/.test(location.pathname)) history.replaceState(history.state, '', base + location.search + location.hash);

  // Called right before the app hydrates. React 18 needs <head> exactly as the server sent it, and React Router needs the
  // forms' actions under the folder the capture is served from.
  window.__beforeHydrate = function () {
    document.head.querySelectorAll('script').forEach(function (s) { s.remove(); });
    if (base !== '/') document.querySelectorAll('form[action^="/"]').forEach(function (f) { f.setAttribute('action', window.__basename + f.getAttribute('action')); });
  };

  // ---- cart ----
  var lines = [];
  try { lines = JSON.parse(localStorage.getItem(KEY)) || []; } catch (e) {}
  var usd = function (n) { return { currencyCode: 'USD', amount: n.toFixed(2).replace(/0$/, '') }; };
  var total = function () { return lines.reduce(function (n, l) { return n + l.quantity * l.merchandise.price.amount; }, 0); };
  var count = function () { return lines.reduce(function (n, l) { return n + l.quantity; }, 0); };

  function apply(form) {
    var input = JSON.parse(form.get('cartFormInput')), args = input.inputs;
    if (input.action === 'LinesAdd') args.lines.forEach(function (add) {
      var held = lines.find(function (l) { return l.merchandise.id === add.merchandiseId; });
      if (held) { held.quantity += add.quantity; return; }
      var v = add.selectedVariant;
      lines.unshift({
        id: 'gid://shopify/CartLine/' + add.merchandiseId.split('/').pop(), quantity: add.quantity, attributes: add.attributes,
        merchandise: { id: v.id, availableForSale: true, compareAtPrice: null, price: v.price, requiresShipping: true, title: v.title,
          image: v.image, product: { handle: v.product.handle, title: v.product.title, id: v.product.handle, vendor: 'Sanity' }, selectedOptions: v.selectedOptions },
      });
    });
    if (input.action === 'LinesRemove') lines = lines.filter(function (l) { return !args.lineIds.includes(l.id); });
    try { localStorage.setItem(KEY, JSON.stringify(lines)); } catch (e) {}
  }

  function cart() {
    return {
      id: 'gid://shopify/Cart/local', updatedAt: new Date().toISOString(), appliedGiftCards: [], totalQuantity: count(),
      // A Shopify cart permalink: checkout opens the live store with the same items.
      checkoutUrl: lines.length ? 'https://squigglemart.myshopify.com/cart/' + lines.map(function (l) { return l.merchandise.id.split('/').pop() + ':' + l.quantity; }).join(',') : LIVE + '/',
      buyerIdentity: { countryCode: 'US', customer: null, email: null, phone: null }, note: '', attributes: [], discountCodes: [],
      lines: { nodes: lines.map(function (l) {
        return Object.assign({}, l, { cost: { totalAmount: usd(l.quantity * l.merchandise.price.amount), amountPerQuantity: l.merchandise.price, compareAtAmountPerQuantity: null } });
      }) },
      cost: { subtotalAmount: usd(total()), totalAmount: usd(total()), totalDutyAmount: null, totalTaxAmount: null },
    };
  }

  // turbo-stream's flat encoding: every value gets an index, objects are {"_<key index>": <value index>}, null is -5.
  function encode(value, offset) {
    var out = [], seen = new Map();
    (function put(v) {
      if (v === null || v === undefined) return -5;
      var prim = typeof v !== 'object';
      if (prim && seen.has(v)) return seen.get(v);
      var at = out.push(null) - 1;
      if (prim) { seen.set(v, offset + at); out[at] = v; }
      else if (Array.isArray(v)) out[at] = v.map(put);
      else { out[at] = {}; Object.keys(v).forEach(function (k) { out[at]['_' + put(k)] = put(v[k]); }); }
      return offset + at;
    })(value);
    return JSON.stringify(out);
  }
  var stream = function (body) { return new Response(body, { status: 200, headers: { 'content-type': 'text/x-script', 'x-remix-response': 'yes' } }); };
  var json = function (body) { return new Response(JSON.stringify(body), { status: 200, headers: { 'content-type': 'application/json' } }); };

  // ---- fetch ----
  var fetch0 = window.fetch;
  window.fetch = function (input, init) {
    var req = input instanceof Request ? input : null;
    var url = new URL(req ? req.url : String(input), location.href);
    if (!/^https?:$/.test(url.protocol)) return fetch0.apply(this, arguments);
    if (url.origin !== location.origin) return Promise.resolve(json({}));
    var path = url.pathname;
    if (/\/cart\.data$/.test(path)) {
      return Promise.resolve(req && !init ? req.formData() : new Response(init.body).formData()).then(function (form) {
        apply(form);
        var c = cart();
        return stream(encode({ data: { cart: { id: c.id, totalQuantity: c.totalQuantity, checkoutUrl: c.checkoutUrl }, errors: null, warnings: [], analytics: { cartId: c.id } } }, 0) + '\n');
      });
    }
    if (/\/_root\.data$/.test(path)) {
      return import(base + 'data/root.js').then(function (root) {
        return stream(root.stream + 'P' + root.cartId + ':' + encode(cart(), root.size) + '\n');
      });
    }
    if (/\/newsletter$/.test(path)) return Promise.resolve(json({ success: false }));
    if (/\/(__manifest|api\/)/.test(path)) return Promise.resolve(json({}));
    return fetch0.apply(this, arguments);
  };
  if (navigator.sendBeacon) navigator.sendBeacon = function () { return true; };

  var srcDesc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
  Object.defineProperty(HTMLScriptElement.prototype, 'src', {
    configurable: true, enumerable: true, get: srcDesc.get,
    // The gallery's own page counter is the one outside script allowed through.
    set: function (v) {
      var host = new URL(v, location.href).host;
      if (host !== location.host && host !== 'rybbit.beenex.org') this.type = 'javascript/blocked';
      srcDesc.set.call(this, v);
    },
  });

  // A returning visitor's cart: the page always arrives with an empty one, so reload the root data once the app is up.
  if (lines.length) addEventListener('load', function () {
    var tries = 0, t = setInterval(function () {
      var router = window.__reactRouterDataRouter;
      if (router && router.state.initialized) router.revalidate();
      if (router || ++tries > 100) clearInterval(t);
    }, 100);
  });

  // ---- links ----
  // The live site refuses to be framed, so inside the gallery viewer it opens in a new tab.
  window.__openLive = function (path) {
    if (window.top !== window) window.open(LIVE + path, '_blank', 'noopener'); else location.href = LIVE + path;
  };
  function outbound(e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var url = new URL(a.href);
    if (url.origin === location.origin) {
      var path = url.pathname.indexOf(base) === 0 ? url.pathname.slice(base.length - 1) : url.pathname;
      if (path === '/') return;
      a.href = LIVE + path + url.search;
    }
    if (window.top !== window) a.target = '_blank';
    if (e.type === 'click') e.stopImmediatePropagation();
  }
  ['pointerover', 'focusin', 'click', 'auxclick'].forEach(function (type) { addEventListener(type, outbound, true); });
})();
