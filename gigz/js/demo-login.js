
/* Demo sign-in: one-tap demo accounts, a working login check and a local signup.
   In the static demo there is no server, so an account created here lives in this browser. */
(function () {
  var DEMO = {
    'student@gigz.app': { pass: 'Gigz#2026', role: 'student' },
    'teacher@gigz.app': { pass: 'Gigz#2026', role: 'teacher' },
    'parent@gigz.app': { pass: 'Gigz#2026', role: 'parent' },
    'admin@gigz.app': { pass: 'Gigz@1234', role: 'admin' }
  };
  /* لما يبقى فيه سيرفر حقيقي (التطبيق الحقيقي) بنعمل تسجيل دخول فعلي بالـ API.
     في النسخة الاستاتيكية مفيش سيرفر، فبنرجع للطريقة المحلية. */
  function realLogin(email, pass, done) {
    try {
      fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify({ email: email, password: pass })
      }).then(function (r) { return r.ok ? r.json() : null; })
        .then(function (d) { done(!!(d && d.user)); })
        .catch(function () { done(false); });
    } catch (e) { done(false); }
  }
  var EMAIL_OF = { student: 'student@gigz.app', teacher: 'teacher@gigz.app', parent: 'parent@gigz.app', admin: 'admin@gigz.app' };
  function go(role) {
    try { localStorage.setItem('gz_demo_role', role); } catch (e) {}
    var email = EMAIL_OF[role];
    var pass = email && DEMO[email] ? DEMO[email].pass : '';
    realLogin(email, pass, function (ok) {
      location.href = ok ? 'app' : 'app.html';
    });
  }
  function boot() {
    var burger = document.getElementById('lpBurger');
    var drawer = document.getElementById('lpDrawer');
    if (burger && drawer) {
      var closeBtn = document.getElementById('lpDrawerClose');
      function setOpen(open) {
        burger.setAttribute('aria-expanded', open ? 'true' : 'false');
        drawer.hidden = !open;
        document.body.classList.toggle('lp-locked', open);
        if (open && closeBtn) closeBtn.focus();
      }
      burger.addEventListener('click', function () {
        setOpen(burger.getAttribute('aria-expanded') !== 'true');
      });
      if (closeBtn) closeBtn.addEventListener('click', function () { setOpen(false); });
      drawer.addEventListener('click', function (e) {
        if (e.target.closest('a')) setOpen(false);
      });
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
      });
    }
    document.querySelectorAll('[data-demo]').forEach(function (b) {
      b.addEventListener('click', function () { go(b.getAttribute('data-demo')); });
    });
    var form = document.querySelector('.lp-auth form');
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        var email = (form.querySelector('#email') || {}).value || '';
        var pass = (form.querySelector('#password') || {}).value || '';
        var name = (form.querySelector('#name') || {}).value || '';
        var mode = form.dataset.mode || 'login';
        if (mode === 'register') {
          if (!name.trim() || !email.trim() || pass.length < 8) {
            alert('اكتب الاسم والبريد وكلمة مرور ٨ حروف على الأقل');
            return;
          }
          try {
            localStorage.setItem('gz_demo_account', JSON.stringify({ name: name, email: email }));
            localStorage.setItem('gz_demo_role', 'student');
          } catch (err) {}
          location.href = 'app.html';
          return;
        }
        var acc = DEMO[email.trim().toLowerCase()];
        if (acc && acc.pass === pass) { go(acc.role); return; }
        var went = false;
        realLogin(email.trim(), pass, function (ok) {
          if (ok) { went = true; location.href = 'app'; }
        });
        setTimeout(function () {
          if (went) return;
          var saved2 = null;
          try { saved2 = JSON.parse(localStorage.getItem('gz_demo_account') || 'null'); } catch (err) {}
          if (saved2 && saved2.email === email.trim()) { go('student'); }
        }, 900);
        return;
        var saved = null;
        try { saved = JSON.parse(localStorage.getItem('gz_demo_account') || 'null'); } catch (err) {}
        if (saved && saved.email === email.trim()) { go('student'); return; }
        alert('الحساب ده مش موجود في النسخة التجريبية. استخدم واحد من الحسابات التجريبية فوق.');
      });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
