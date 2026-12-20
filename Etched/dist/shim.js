// Local stand-ins for the network calls etched.com makes after load, so the capture runs with no requests off this host.
//
// - The early-access dialog posts to /api/contact-submit, which a static capture does not have. Nothing is sent: the
//   call answers 503 and the dialog shows its own error state. /api/client-error (the error reporter) answers 204.
// - Vercel Analytics and Speed Insights load from /<16 hex>/script.js on the live host; those script tags are blocked.
// - Any call to another host answers {} and beacons are dropped. Scripts from other hosts never load.
(function () {
  var answer = function (url) {
    try { var u = new URL(url, location.href); } catch (e) { return null; }
    if (!/^https?:$/.test(u.protocol)) return null;
    if (u.origin === location.origin) {
      if (/\/api\/contact-submit$/.test(u.pathname)) return { body: '{"error":"not available in this capture"}', status: 503 };
      if (/\/api\/client-error$/.test(u.pathname)) return { body: '{}', status: 200 };
      if (/\/[0-9a-f]{16}\/(script\.js|view|event|session|vitals)/.test(u.pathname)) return { body: '{}', block: true };
      return null;
    }
    return { body: '{}', block: true };
  };
  var json = function (hit) { return new Response(hit.body, { status: hit.status || 200, headers: { 'content-type': 'application/json' } }); };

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
      Object.defineProperty(xhr, k, { configurable: true, value: [4, hit.status || 200, body, body][i] });
    });
    setTimeout(function () {
      xhr.dispatchEvent(new Event('readystatechange'));
      xhr.dispatchEvent(new Event('load'));
      xhr.dispatchEvent(new Event('loadend'));
    });
  };

  if (navigator.sendBeacon) navigator.sendBeacon = function () { return true; };

  var foreign = function (url) { var hit = answer(url); return hit && hit.block; };
  var srcDesc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
  Object.defineProperty(HTMLScriptElement.prototype, 'src', {
    configurable: true,
    get: srcDesc.get,
    set: function (v) { if (foreign(v)) { this.type = 'javascript/blocked'; } return srcDesc.set.call(this, v); },
  });
  var setAttr0 = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (this instanceof HTMLScriptElement && name === 'src' && foreign(value)) this.type = 'javascript/blocked';
    return setAttr0.apply(this, arguments);
  };
})();
