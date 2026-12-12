// Local stand-ins for the network calls inspect.com and its game make after load, so the capture runs with no requests off this host.
//
// - /api/track (Ramp's first-party event endpoint) answers {} and sends nothing.
// - Vercel Speed Insights (/_vercel/...) never loads.
// - The game's play events (/site-api/game/events) answer {} and send nothing. So would any other /site-api/ call,
//   though the waitlist form never makes one off inspect.com.
// - Any call to another host answers {} and beacons are dropped. Scripts from other hosts never load: that stops
//   Google Tag Manager and every tag it loads, Segment, Datadog RUM, HubSpot and Chili Piper.
// - The early-access form needs no stand-in. Off inspect.com the page uses its own preview backend, which accepts
//   any address and sends nothing.
(function () {
  var answer = function (url) {
    try { var u = new URL(url, location.href); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    if (u.origin === location.origin) {
      if (/\/api\/track$/.test(u.pathname) || /\/_vercel\//.test(u.pathname) || /\/site-api\//.test(u.pathname)) return { body: '{}', block: true };
      return null;
    }
    return { body: '{}', block: true };
  };
  var json = function (hit) { return new Response(hit.body, { status: 200, headers: { 'content-type': 'application/json' } }); };

  var fetch0 = window.fetch;
  window.fetch = function (input) {
    var url = typeof input === 'string' || input instanceof URL ? String(input) : input.url;
    var hit = answer(url);
    if (hit) return Promise.resolve(json(hit));
    return fetch0.apply(this, arguments);
  };

  var open0 = XMLHttpRequest.prototype.open, send0 = XMLHttpRequest.prototype.send;
  XMLHttpRequest.prototype.open = function (method, url) {
    this.__local = answer(url);
    return open0.apply(this, arguments);
  };
  XMLHttpRequest.prototype.send = function () {
    var hit = this.__local;
    if (!hit) return send0.apply(this, arguments);
    var xhr = this, body = hit.body;
    ['readyState', 'status', 'responseText', 'response'].forEach(function (k, i) {
      Object.defineProperty(xhr, k, { configurable: true, value: [4, 200, body, body][i] });
    });
    setTimeout(function () {
      xhr.dispatchEvent(new Event('readystatechange'));
      xhr.dispatchEvent(new Event('load'));
      xhr.dispatchEvent(new Event('loadend'));
    });
  };

  if (navigator.sendBeacon) navigator.sendBeacon = function () { return true; };

  var blocked = function (url) { var hit = answer(url); return hit && hit.block; };
  var srcDesc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
  Object.defineProperty(HTMLScriptElement.prototype, 'src', {
    configurable: true,
    get: srcDesc.get,
    set: function (v) { if (blocked(v)) { this.type = 'javascript/blocked'; } return srcDesc.set.call(this, v); },
  });
  var setAttr0 = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (this instanceof HTMLScriptElement && name === 'src' && blocked(value)) this.type = 'javascript/blocked';
    return setAttr0.apply(this, arguments);
  };
})();
