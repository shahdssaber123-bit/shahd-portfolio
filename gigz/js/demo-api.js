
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

  /* ---------- حسابات النسخة التجريبية ----------
     النسخة دي استاتيكية ومفيش سيرفر، فالحساب اللي بيتعمل من الفورم بيتحفظ
     هنا في المتصفح نفسه، ويفضل موجود بعد أي refresh. */
  var ACC_KEY = 'gz_demo_accounts';
  var ACCT_KEY = 'gz_demo_account';
  var BUILTIN = {
    'student@gigz.app': { pass: 'Gigz#2026', role: 'student' },
    'teacher@gigz.app': { pass: 'Gigz#2026', role: 'teacher' },
    'parent@gigz.app': { pass: 'Gigz#2026', role: 'parent' },
    'admin@gigz.app': { pass: 'Gigz@1234', role: 'admin' }
  };
  var ROLE_PHOTO = { student: 'img/pp/f01.jpg', teacher: 'img/pp/m03.jpg', parent: 'img/pp/m23.jpg', admin: 'img/pp/f02.jpg' };
  function accounts() { try { return JSON.parse(localStorage.getItem(ACC_KEY) || '{}') || {}; } catch (e) { return {}; } }
  function saveAccounts(a) { try { localStorage.setItem(ACC_KEY, JSON.stringify(a)); } catch (e) {} }
  function currentAccount() { try { return JSON.parse(localStorage.getItem(ACCT_KEY) || 'null'); } catch (e) { return null; } }
  function setSession(acc) {
    try {
      if (acc) { localStorage.setItem(ACCT_KEY, JSON.stringify(acc)); localStorage.setItem(ROLE_KEY, acc.role || 'student'); }
      else { localStorage.removeItem(ACCT_KEY); localStorage.removeItem(ROLE_KEY); }
    } catch (e) {}
  }
  function userOf(acc) {
    return {
      id: acc.id || 1, name: acc.name || 'مستخدم GigZ', email: acc.email,
      role: acc.role || 'student', stage: 'الثانوية العامة', grade: 'الصف الثالث الثانوي',
      color: '#2f6bff', photo: ROLE_PHOTO[acc.role] || ROLE_PHOTO.student, settings: {}
    };
  }
  function reply(status, body) {
    return new Response(JSON.stringify(body), { status: status, headers: { 'Content-Type': 'application/json' } });
  }
  function demoUserFor(role) {
    var rec = snapshot && snapshot[role] && snapshot[role]['GET /api/me'];
    return rec && rec.body && rec.body.user ? rec.body.user : userOf({ role: role, name: 'مستخدم GigZ' });
  }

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
      var p = path.split('?')[0];
      var payload = {};
      try { if (init && init.body) payload = JSON.parse(init.body) || {}; } catch (e) {}

      if (p === '/api/auth/register' && method === 'POST') {
        var remail = String(payload.email || '').trim().toLowerCase();
        var rpass = String(payload.password || '');
        if (!remail || !rpass) return reply(400, { error: 'اكتب البريد وكلمة المرور' });
        var rrole = payload.role === 'teacher' || payload.role === 'parent' ? payload.role : 'student';
        var all = accounts();
        var acc = { id: Date.now(), name: String(payload.name || '').trim() || remail.split('@')[0], email: remail, pass: rpass, role: rrole };
        all[remail] = acc; saveAccounts(all); setSession(acc);
        return reply(200, { user: userOf(acc), demo: true });
      }
      if (p === '/api/auth/login' && method === 'POST') {
        var lemail = String(payload.email || '').trim().toLowerCase();
        var lpass = String(payload.password || '');
        var savedAcc = accounts()[lemail];
        if (savedAcc && savedAcc.pass === lpass) { setSession(savedAcc); return reply(200, { user: userOf(savedAcc), demo: true }); }
        var bi = BUILTIN[lemail];
        if (bi && bi.pass === lpass) {
          setSession({ email: lemail, name: demoUserFor(bi.role).name, role: bi.role });
          return reply(200, { user: demoUserFor(bi.role), demo: true });
        }
        return reply(401, { error: 'البريد أو كلمة المرور غلط' });
      }
      if (p === '/api/auth/logout') { setSession(null); return reply(200, { ok: true }); }
      if (p === '/api/me' && method === 'GET') {
        if (!window.gzDemoRole()) return reply(401, { error: 'demo: no role selected' });
        var cur = currentAccount();
        if (cur) return reply(200, { user: userOf(cur) });
      }
      var rec = find(key);
      if (!rec) {
        /* any action the demo cannot perform returns a soft success */
        rec = { status: 200, body: { ok: true, demo: true } };
      }
      /* لو الحساب معمول من الفورم، اسمه يظهر في كل شاشة جوه اللوحة */
      var who = currentAccount();
      if (who && rec && rec.body && rec.body.user && typeof rec.body.user === 'object') {
        rec = JSON.parse(JSON.stringify(rec));
        rec.body.user = Object.assign({}, rec.body.user, {
          name: who.name || rec.body.user.name,
          email: who.email || rec.body.user.email
        });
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
