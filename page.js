// Klipo device test — destination page. Shows what the browser received; sends nothing.
// Hosted on a static site (GitHub Pages); qa/device/README.md "Destination page".
(function () {
  var q = new URLSearchParams(location.search);
  var set = function (id, text) { document.getElementById(id).textContent = text; };
  if (q.get('cell')) set('cell', q.get('cell'));
  set('href', location.href);
  var utm = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content']
    .filter(function (k) { return q.has(k); })
    .map(function (k) { return k + '=' + q.get(k); });
  if (utm.length) set('utm', utm.join('  '));
  if (location.hash) set('hash', location.hash);
  var d = new Date();
  var pad = function (n, w) { return String(n).padStart(w || 2, '0'); };
  set('time', pad(d.getHours()) + ':' + pad(d.getMinutes()) + ':' + pad(d.getSeconds()) + '.' + pad(d.getMilliseconds(), 3));
  set('ua', navigator.userAgent);
  if (q.get('cell')) document.title = q.get('cell') + ' — ' + document.title;
})();
