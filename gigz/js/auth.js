/* صفحة الدخول / إنشاء الحساب */
(() => {
  const form = document.getElementById('authForm');
  const title = document.getElementById('authTitle');
  const sub = document.getElementById('authSub');
  const btn = document.getElementById('authBtn');
  const errBox = document.getElementById('authError');
  const nameField = document.getElementById('nameField');
  const roleField = document.getElementById('roleField');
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
      sub.textContent = reg ? 'اعمل حسابك في دقيقة وابدأ التعلم' : 'أهلًا بيك تاني في GigZ';
      btn.textContent = reg ? 'إنشاء الحساب' : 'دخول';
      nameField.style.display = reg ? 'flex' : 'none';
      roleField.style.display = reg ? 'flex' : 'none';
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
    const payload = {
      email: form.email.value.trim(),
      password: form.password.value,
    };
    if (mode === 'register') {
      payload.name = form.name.value.trim();
      payload.role = form.role.value;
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
