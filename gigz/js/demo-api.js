
/* GigZ static demo: serves the recorded API snapshot instead of a live backend.
   Everything the product does in this build is read-only demo data. */
(function () {
  var BASE = document.currentScript && document.currentScript.src
    ? document.currentScript.src.replace(/js\/demo-api\.js.*$/, '') : './';
  var snapshot = null, ready = null;
  var ROLE_KEY = 'gz_demo_role';
  var ROLE_ME = { student: 'student', teacher: 'teacher', parent: 'parent', admin: 'admin' };

  function load() {
    if (ready) return ready;
    ready = fetch(BASE + 'demo-snapshot.json').then(function (r) { return r.json(); }).then(function (d) {
      snapshot = d; return d;
    }).catch(function () { snapshot = {}; return {}; });
    return ready;
  }

  try { localStorage.setItem('gz_theme', 'light'); } catch (e) {}
  /* English is not shipped: reset a language choice left over from an older build
     before i18n.js reads the key, so nobody lands in half-translated English. */
  try { localStorage.setItem('gz-lang', 'ar'); } catch (e) {}
  window.gzDemoRole = function () { return localStorage.getItem(ROLE_KEY) || ''; };
  window.gzDemoSetRole = function (role) { localStorage.setItem(ROLE_KEY, role); };
  window.gzDemoSignOut = function () { localStorage.removeItem(ROLE_KEY); location.href = 'index.html'; };

  function find(key) {
    var role = window.gzDemoRole();
    var order = [role, 'student', 'teacher', 'parent', 'admin'].filter(Boolean);
    for (var i = 0; i < order.length; i++) {
      var bag = snapshot[order[i]];
      if (bag && bag[key]) return bag[key];
    }
    /* same path without a query string */
    var bare = key.split('?')[0];
    for (var j = 0; j < order.length; j++) {
      var b2 = snapshot[order[j]] || {};
      var hit = Object.keys(b2).filter(function (k) { return k.split('?')[0] === bare; })[0];
      if (hit) return b2[hit];
    }
    return null;
  }

  var origFetch = window.fetch;
  window.fetch = function (input, init) {
    var url = typeof input === 'string' ? input : (input && input.url) || '';
    if (url.indexOf('/api/') === -1) return origFetch.apply(this, arguments);
    var method = ((init && init.method) || (input && input.method) || 'GET').toUpperCase();
    var path = url.replace(location.origin, '');
    return load().then(function () {
      var key = method + ' ' + path;
      if (path.split('?')[0] === '/api/me' && !window.gzDemoRole()) {
        return new Response(JSON.stringify({ error: 'demo: no role selected' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
      }
      var rec = find(key);
      if (!rec) {
        /* any action the demo cannot perform returns a soft success */
        rec = { status: 200, body: { ok: true, demo: true } };
      }
      var body = JSON.stringify(rec.body === undefined ? {} : rec.body);
      return new Response(body, { status: rec.status || 200, headers: { 'Content-Type': 'application/json' } });
    });
  };

  /* keep every root-absolute asset path inside the subfolder */
  function fix(el) {
    ['src', 'href', 'poster'].forEach(function (a) {
      var v = el.getAttribute && el.getAttribute(a);
      if (v && v.charAt(0) === '/' && v.indexOf('//') !== 0) el.setAttribute(a, v.slice(1));
    });
    if (el.getAttribute && el.getAttribute('style')) {
      var st = el.getAttribute('style');
      if (st.indexOf('url(/') >= 0) el.setAttribute('style', st.replace(/url\(\//g, 'url('));
    }
  }
  function fixAll(root) {
    (root.querySelectorAll ? root.querySelectorAll('[src],[href],[style]') : []).forEach(fix);
    if (root.querySelectorAll) root.querySelectorAll('[style*="url(/"]').forEach(fix);
  }
  document.addEventListener('DOMContentLoaded', function () {
    fixAll(document);
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        Array.prototype.forEach.call(m.addedNodes || [], function (n) {
          if (n.nodeType === 1) { fix(n); fixAll(n); }
        });
      });
    }).observe(document.documentElement, { childList: true, subtree: true });
    /* the demo has no server session: tell the shell who we are */
    if (location.pathname.indexOf('app') >= 0 && !window.gzDemoRole()) {
      location.href = 'index.html';
    }
  });
})();
