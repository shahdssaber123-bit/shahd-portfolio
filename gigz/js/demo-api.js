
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
      var mSubmit = path.match(/\/api\/exams\/(\d+)\/submit/);
      if (method === 'POST' && mSubmit) {
        return fetch(BASE + 'answer-key.json').then(function (r) { return r.json(); }).then(function (keys) {
          var k = keys[mSubmit[1]];
          var body = {};
          try { body = JSON.parse((init && init.body) || '{}'); } catch (e) {}
          var answers = body.answers || [];
          var correct = 0, score = 0, total = 0;
          (k ? k.answers : []).forEach(function (right, i) {
            var pts = k.points[i] || 2;
            total += pts;
            if (Number(answers[i]) === Number(right)) { correct++; score += pts; }
          });
          try {
            localStorage.setItem('gz_attempt_' + mSubmit[1], JSON.stringify({ answers: answers, score: score, total: total, at: new Date().toISOString() }));
          } catch (e) {}
          return new Response(JSON.stringify({ score: score, total: total, correct: correct, questions: (k ? k.answers.length : 0), demo: true }),
            { status: 200, headers: { 'Content-Type': 'application/json' } });
        });
      }
      /* الطالب اللي سلّم: الإجابة بتتحفظ في المتصفح، وصفحة الامتحان بترجع «مُسلَّم» */
      var mExam = path.split('?')[0].match(/^\/api\/exams\/(\d+)$/);
      var mList = path.split('?')[0] === '/api/exams';
      if (method === 'GET' && (mExam || mList)) {
        var rec0 = find(key);
        if (rec0) {
          var body0 = JSON.parse(JSON.stringify(rec0.body === undefined ? {} : rec0.body));
          var getA = function (id) {
            try { return JSON.parse(localStorage.getItem('gz_attempt_' + id) || 'null'); } catch (e) { return null; }
          };
          if (mExam) {
            var at = getA(mExam[1]);
            if (at) {
              body0.attempt = { score: at.score, total: at.total, submittedAt: at.at };
              (body0.questions || []).forEach(function (q, i) { q.mine = at.answers[i]; });
              if (body0.exam) body0.exam.state = 'done';
            }
          } else {
            (body0.exams || []).forEach(function (e) {
              var a2 = getA(e.id);
              if (a2) { e.state = 'done'; e.score = a2.score; e.total = a2.total; }
            });
          }
          return new Response(JSON.stringify(body0), { status: rec0.status || 200, headers: { 'Content-Type': 'application/json' } });
        }
      }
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
