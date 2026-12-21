/* صفحة الدخول / إنشاء الحساب */
(() => {
  const form = document.getElementById('authForm');
  const title = document.getElementById('authTitle');
  const sub = document.getElementById('authSub');
  const btn = document.getElementById('authBtn');
  const errBox = document.getElementById('authError');
  const nameField = document.getElementById('nameField');
  const roleField = document.getElementById('roleField');
  const emailField = document.getElementById('emailField');
  const passwordField = document.getElementById('passwordField');
  const demoNote = document.getElementById('demoProfileNote');
  let mode = 'login';

  // لو داخل بالفعل → الداشبورد
  fetch('/api/me', { credentials: 'same-origin' })
    .then((r) => r.json())
    .then((d) => { if (d.user) location.replace('app.html'); })
    .catch(() => {});

  document.querySelectorAll('.auth-tabs button').forEach((b) => {
    b.addEventListener('click', () => {
      mode = b.dataset.mode;
      document.querySelectorAll('.auth-tabs button').forEach((x) => x.classList.toggle('active', x === b));
      const reg = mode === 'register';
      title.textContent = reg ? 'حساب جديد' : 'تسجيل الدخول';
      sub.textContent = reg ? 'اكتب اسمك واختار دورك وهتدخل على طول' : 'أهلًا بيك تاني في GigZ';
      btn.textContent = reg ? 'إنشاء الحساب' : 'دخول';
      nameField.style.display = reg ? 'flex' : 'none';
      roleField.style.display = reg ? 'flex' : 'none';
      if (emailField) emailField.style.display = reg ? 'none' : 'flex';
      if (passwordField) passwordField.style.display = reg ? 'none' : 'flex';
      if (demoNote) demoNote.style.display = reg ? 'block' : 'none';
      errBox.style.display = 'none';
    });
  });

  function showError(msg) {
    errBox.textContent = msg;
    errBox.style.display = 'block';
  }

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.style.display = 'none';
    const payload = {};
    if (mode === 'register') {
      /* حساب النسخة التجريبية: اسم ودور بس، مفيش كلمة مرور ولا بريد */
      payload.name = form.name.value.trim();
      payload.role = form.role.value;
      if (!payload.name) {
        showError('اكتب اسمك الأول');
        return;
      }
    } else {
      payload.email = form.email.value.trim();
      payload.password = form.password.value;
    }
    btn.disabled = true;
    btn.textContent = 'لحظة…';
    try {
      const res = await fetch(mode === 'register' ? '/api/auth/register' : '/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'same-origin',
        body: JSON.stringify(payload),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'حصل خطأ، جرّب تاني');
      if (data.user && data.user.role) {
        try { localStorage.setItem('gz_demo_role', data.user.role); } catch (e) {}
      }
      location.replace('app.html');
    } catch (err) {
      showError(err.message);
      btn.disabled = false;
      btn.textContent = mode === 'register' ? 'إنشاء الحساب' : 'دخول';
    }
  });

})();
