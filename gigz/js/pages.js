/* =====================================================================
   GigZ — الصفحات الناقصة (كانت بترجع للرئيسية) + تحسينات
   يُحمَّل بعد app.js و v3.js
   ===================================================================== */
(function () {
  'use strict';

  const nz = (v, fb = '—') => (v === null || v === undefined || v === '' ? fb : v);
  const pctOf = (a, b) => (b ? Math.round((a / b) * 100) : 0);

  function emptyState(ic, title, text, href, cta) {
    return `<div class="empty-state">
      <div class="empty-ic">${icon(ic)}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(text)}</p>
      ${href ? `<a class="btn" href="${href}">${esc(cta || 'يلا نبدأ')}</a>` : ''}
    </div>`;
  }

  function pageHead(title, sub, actions = '') {
    return `<div class="page-head"><div><h2>${esc(title)}</h2>${sub ? `<p>${esc(sub)}</p>` : ''}</div>${actions ? `<div class="head-actions">${actions}</div>` : ''}</div>`;
  }

  function duePill(iso) {
    if (!iso) return '<span class="pill gray">بدون موعد</span>';
    const t = new Date(iso).getTime();
    const left = t - Date.now();
    if (left < 0) return '<span class="pill red">فات الموعد</span>';
    const days = Math.ceil(left / 86400000);
    if (days <= 1) return '<span class="pill amber">باقي أقل من يوم</span>';
    if (days <= 3) return `<span class="pill amber">باقي ${days} يوم</span>`;
    return `<span class="pill gray">باقي ${days} يوم</span>`;
  }

  /* ===================== درجاتي ===================== */
  async function viewGrades() {
    const r = await api('/api/grades');
    const rows = r.grades || [];
    if (!rows.length) {
      const who0 = r.child ? (r.child.name || '').split(' ')[0] : '';
      return pageHead(r.child ? `درجات ${who0}` : 'درجاتي', r.child ? `نتايج ${who0} في كل مادة` : 'نتايجك في كل مادة') +
        emptyState('chart', 'لسه مفيش درجات', 'أول ما تخلص امتحان أو واجب وتتصحح، الدرجة هتظهر هنا على طول.', '#/courses', 'اتفرج على الكورسات');
    }
    const who = r.child ? (r.child.name || '').split(' ')[0] : '';
    const title = r.child ? `درجات ${who}` : 'درجاتي';
    const subs = (n) => (n === 1 ? 'مادة واحدة' : n === 2 ? 'مادتين' : n <= 10 ? `${n} مواد` : `${n} مادة`);
    const lvl = r.overall >= 85 ? 'عالي جدًا' : r.overall >= 70 ? 'كويس' : 'محتاج تركيز شوية';
    const heroLine = r.child ? `مستوى ${who} ${lvl}` : `مستواك ${lvl}`;
    const heroNote = r.child
      ? `${subs(rows.length)} مسجلة. أضعف مادة هي اللي محتاجة شغل الأول.`
      : `${subs(rows.length)} مسجلة. ركّز على أضعف مادة الأول وهتلاقي فرق كبير.`;
    return pageHead(title, `${subs(rows.length)} • المعدل ${r.overall}%`) + `
      <div class="grade-hero">
        <div class="grade-ring">${donutSvg(r.overall, 128)}<div class="grade-ring-txt"><b>${r.overall}%</b><small>المعدل</small></div></div>
        <div class="grade-hero-txt">
          <h3>${heroLine}</h3>
          <p>${heroNote}</p>
        </div>
      </div>
      <div class="stack">
        ${rows.slice().sort((a, b) => pctOf(a.score, a.max) - pctOf(b.score, b.max)).map((g) => {
          const p = pctOf(g.score, g.max);
          return `<div class="card subject-row">
            <div class="subject-row-top">
              <div class="subject-name"><span class="dot-sub" style="background:var(--blue)"></span><b>${esc(g.subject)}</b></div>
              <div class="subject-score"><b>${g.score}</b><small>/${g.max}</small></div>
            </div>
            <div class="progress"><i style="width:${p}%;background:var(--blue)"></i></div>
            <div class="subject-row-foot">
              <span class="muted-sm">${esc(nz(g.term, 'الترم الحالي'))}</span>
              <span class="pill ${p >= 85 ? 'green' : p >= 60 ? 'blue' : 'red'}">${p}%</span>
            </div>
          </div>`;
        }).join('')}
      </div>`;
  }

  /* ===================== الحصص المباشرة ===================== */
  async function viewSessions() {
    const r = await api('/api/sessions?scope=all');
    const all = r.sessions || [];
    const upcoming = all.filter((s) => s.status !== 'ended');
    const past = all.filter((s) => s.status === 'ended');
    const card = (s) => `
      <div class="card session-row">
        <div class="session-date">
          <b>${esc(new Date(s.startsAt).toLocaleDateString('ar-EG-u-nu-latn', { day: '2-digit' }))}</b>
          <small>${esc(new Date(s.startsAt).toLocaleDateString('ar-EG-u-nu-latn', { month: 'short' }))}</small>
        </div>
        <div class="session-info">
          <b>${esc(s.title)}</b>
          <small>${esc(nz(s.teacher, 'المدرس'))} • ${esc(fmtTime(s.startsAt))} • ${s.durationMin} دقيقة</small>
          <div class="session-tags">
            <span class="pill ${s.status === 'live' ? 'red' : s.status === 'ended' ? 'gray' : 'blue'}">${s.status === 'live' ? 'شغالة دلوقتي' : s.status === 'ended' ? 'خلصت' : 'قادمة'}</span>
            ${s.course ? `<span class="pill gray">${esc(s.course)}</span>` : ''}
          </div>
        </div>
        ${s.status !== 'ended' ? `<button class="btn small" data-action="join" data-id="${s.id}">${icon('play')} ادخل</button>` : `<button class="btn small ghost" data-action="join" data-id="${s.id}">التفاصيل</button>`}
      </div>`;

    return pageHead('الحصص المباشرة', 'كل حصة قادمة أو شغالة دلوقتي') +
      (all.length ? `<div class="stack">
        <div class="sec-head"><h3>${icon('video')} جاية</h3><span class="pill blue">${upcoming.length}</span></div>
        ${upcoming.length ? upcoming.map(card).join('') : '<div class="card muted-box">مفيش حصص قادمة دلوقتي.</div>'}
        ${past.length ? `<div class="sec-head" style="margin-top:8px"><h3>خلصت</h3><span class="pill gray">${past.length}</span></div>${past.slice(0, 10).map(card).join('')}` : ''}
      </div>` : emptyState('video', 'مفيش حصص لسه', 'أول ما مدرس يفتح حصة مباشرة هتلاقيها هنا وتبقى تقدر تدخلها بضغطة.', '#/courses', 'شوف الكورسات'));
  }

  /* ===================== الواجبات ===================== */
  async function viewAssignments() {
    const r = await api('/api/assignments');
    const list = r.assignments || [];
    const isTeacher = state.user.role === 'teacher' || state.user.role === 'admin';

    if (!list.length) {
      return pageHead('الواجبات', isTeacher ? 'واجبات كورساتك' : 'كل واجب عليك') +
        emptyState('clipboard', isTeacher ? 'مفيش واجبات على كورساتك' : 'مفيش واجبات عليك دلوقتي', isTeacher ? 'أضف واجب من صفحة كورساتي.' : 'أول ما مدرس ينزّل واجب في كورس مسجل فيه، هتلاقيه هنا.', isTeacher ? '#/manage' : '#/courses', isTeacher ? 'روح لكورساتي' : 'شوف الكورسات');
    }

    const card = (a) => {
      const sub = a.submission;
      const graded = sub && sub.status === 'graded';
      return `<div class="card assign-row">
        <div class="assign-top">
          <div><b>${esc(a.title)}</b><small>${esc(nz(a.course, ''))}</small></div>
          ${isTeacher ? `<span class="pill gray">${a.submissions || 0} تسليم</span>` : (graded ? `<span class="pill green">${sub.score}/${a.points}</span>` : sub ? '<span class="pill blue">اتسلّم</span>' : duePill(a.dueAt))}
        </div>
        ${a.description ? `<p class="muted-sm">${esc(a.description)}</p>` : ''}
        <div class="assign-foot">
          <span class="muted-sm">${esc(fmtDateTime(a.dueAt))} • ${a.points} درجة</span>
          ${isTeacher ? '' : graded
            ? (sub.feedback ? `<span class="pill green">${icon('check')} ${esc(sub.feedback)}</span>` : '')
            : `<button class="btn small" data-action="submit-assignment" data-id="${a.id}" data-title="${esc(a.title)}" data-points="${a.points}">${sub ? 'عدّل الحل' : 'سلّم الحل'}</button>`}
        </div>
      </div>`;
    };

    return pageHead('الواجبات', `${list.length} واجب`) + `<div class="stack">${list.map(card).join('')}</div>`;
  }

  /* ===================== المدرسين ===================== */
  async function viewTeachers() {
    const r = await api('/api/teachers');
    const ts = r.teachers || [];
    if (!ts.length) return pageHead('المدرسين', '') + emptyState('users', 'مفيش مدرسين', 'لسه مفيش مدرسين على المنصة.', '#/', 'الرئيسية');
    return pageHead('المدرسين', `${ts.length} مدرس على المنصة`) + `
      <div class="teacher-grid">
        ${ts.map((t) => `<div class="card teacher-card">
          <div class="teacher-top">
            <div class="avatar" style="width:46px;height:46px;font-size:15px">${esc(initials(t.name))}</div>
            <div style="flex:1;min-width:0">
              <b>${esc(t.name)}</b>
              <small>${esc(nz(t.subject, 'مدرس'))}</small>
            </div>
            <span class="stars">${icon('star')} ${nz(t.rating, '—')}</span>
          </div>
          ${t.headline ? `<p class="muted-sm">${esc(t.headline)}</p>` : ''}
          <div class="t-stats">
            <span><b>${fmtNum(t.students || 0)}</b><small>طالب</small></span>
            <span><b>${t.courses || 0}</b><small>كورس</small></span>
            <span><b>${t.years || 0}</b><small>سنة خبرة</small></span>
          </div>
          <div class="t-rel">
            <div class="t-rel-head"><span>${icon('shield')} الالتزام بالحصص</span><b>${t.reliability}%</b></div>
            <span class="t-rel-bar"><i style="width:${t.reliability}%"></i></span>
            <div class="t-rel-foot">بيرد خلال ${t.respondsIn} ساعات · ${t.sessionsDone || 0}/${t.sessionsTotal || 0} حصة اتعملت</div>
          </div>
          <div class="teacher-foot">
            <span class="muted-sm">${icon('clock')} بيرد خلال ${t.respondsIn} ساعات</span>
            <a class="btn small ghost" href="#/courses?q=${encodeURIComponent(t.name)}">كورساته</a>
          </div>
        </div>`).join('')}
      </div>`;
  }

  /* ===================== الاشتراك ===================== */
  async function viewPlans() {
    const r = await api('/api/plans');
    const plans = r.plans || [];
    return pageHead('الاشتراك', 'اختار الخطة اللي تناسبك') + `
      <div class="plan-stack">
        ${plans.map((p) => `<div class="card plan-card ${p.featured ? 'featured' : ''}">
          ${p.featured ? '<span class="plan-flag">الأكثر اختيارًا</span>' : ''}
          <h3>${esc(p.name)}</h3>
          <div class="plan-price"><b>${p.price ? p.price.toLocaleString('en-US') : 'مجاني'}</b><small>${p.price ? 'ج.م / ' + esc(p.period) : ''}</small></div>
          <ul class="plan-feats">${(p.features || []).map((f) => `<li>${icon('check')} ${esc(f)}</li>`).join('')}</ul>
          <button class="btn ${p.featured ? '' : 'ghost'} full" data-action="subscribe-plan" data-id="${p.id}" data-name="${esc(p.name)}">اشترك</button>
        </div>`).join('')}
      </div>`;
  }

  /* ===================== ملفي ===================== */
  async function viewProfile() {
    const r = await api('/api/me');
    const u = r.user || state.user || {};
    let cards = [];
    try { cards = (await api('/api/me/stats')).cards || []; } catch (e) {}
    return pageHead('ملفي الشخصي', 'بياناتك وحسابك') + `
      <div class="card profile-card">
        <img src="${avatarFor(u.id, u.role, u.name, u.photo)}" alt="" style="width:64px;height:64px;border-radius:18px">
        <div><b>${esc(u.name || '')}</b><small>${esc(u.email || '')}</small></div>
        <span class="pill blue">${esc(ROLE_AR[u.role] || u.role || '')}</span>
      </div>
      ${cards.length ? `<div class="statrow${cards.length === 3 ? ' three' : ''}">${cards.map((c) => `<a class="stat3" href="#${esc(c.href || '/')}" style="text-decoration:none"><b dir="ltr" style="unicode-bidi:isolate">${esc(String(c.value))}${esc(c.suffix || '')}</b><span>${esc((window.gzIsEn && window.gzIsEn() && c.labelEn) ? c.labelEn : c.label)}</span></a>`).join('')}</div>` : ''}
      <form class="card form-stack" data-form="profile">
        <div class="field"><label>الاسم</label><input name="name" value="${esc(u.name || '')}" required></div>
        <div class="field"><label>البريد الإلكتروني</label><input value="${esc(u.email || '')}" disabled></div>
        <div class="field"><label>رقم الموبايل</label><input name="phone" value="${esc(u.phone || '')}" placeholder="01xxxxxxxxx" dir="ltr" style="text-align:right"></div>
        <button class="btn full" type="submit">${icon('check')} حفظ التعديلات</button>
      </form>
      <form class="card form-stack" data-form="password">
        <h3 class="form-title">${icon('settings')} تغيير كلمة السر</h3>
        <div class="field"><label>كلمة السر الحالية</label><input name="current" type="password" required></div>
        <div class="field"><label>كلمة السر الجديدة</label><input name="next" type="password" required minlength="6"></div>
        <button class="btn ghost full" type="submit">تغيير</button>
      </form>`;
  }

  /* ===================== الإعدادات ===================== */
  async function viewSettings() {
    const u = state.user || {};
    const on = (k, def = true) => (localStorage.getItem('gz_' + k) ?? String(def)) === 'true';
    const sw = (k, label, sub, def = true) => `
      <label class="switch-row">
        <div><b>${esc(label)}</b><small>${esc(sub)}</small></div>
        <input type="checkbox" data-pref="${k}" ${on(k, def) ? 'checked' : ''}>
        <span class="switch"></span>
      </label>`;
    return pageHead('الإعدادات', 'تحكم في حسابك وتجربتك') + `
      <div class="card settings-group">
        <h3 class="form-title">${icon('bell')} الإشعارات</h3>
        ${sw('notif_assign', 'واجبات جديدة', 'تنبيه أول ما ينزل واجب')}
        ${sw('notif_exam', 'امتحانات', 'تنبيه قبل الامتحان')}
        ${sw('notif_session', 'حصص مباشرة', 'تنبيه قبل الحصة')}
        ${sw('notif_news', 'أخبار المنصة', 'كورسات جديدة وعروض')}
      </div>
      <div class="card settings-group">
        <h3 class="form-title">${icon('user')} الحساب</h3>
        <div class="kv-row"><span>الاسم</span><b>${esc(u.name || '')}</b></div>
        <div class="kv-row"><span>البريد</span><b>${esc(u.email || '')}</b></div>
        <div class="kv-row"><span>نوع الحساب</span><b>${esc(ROLE_AR[u.role] || '')}</b></div>
        <a class="btn ghost full" href="#/profile">${icon('user')} تعديل البيانات</a>
      </div>
      <div class="card settings-group">
        <h3 class="form-title">${icon('info')} عن المنصة</h3>
        <div class="kv-row"><span>الإصدار</span><b>v5</b></div>
        <div class="kv-row"><span>الدعم</span><b>support@gigz.app</b></div>
      </div>
      <button class="btn danger full" data-action="logout">${icon('x')} خروج من الحساب</button>`;
  }

  /* ===================== كورساتي (مدرس) ===================== */
  async function viewManage() {
    const r = await api('/api/manage/courses');
    const cs = r.courses || [];
    return pageHead('كورساتي', `${cs.length} كورس`, `<button class="btn" data-action="new-course">${icon('plus')} كورس جديد</button>`) +
      (cs.length ? `<div class="stack">
        ${cs.map((c) => `<div class="card manage-row">
          <div class="manage-cover" style="background:${esc(coverBg(c.coverColor))}">${icon(c.coverIcon || 'book')}</div>
          <div class="manage-info">
            <b>${esc(c.title)}</b>
            <small>${esc(nz(c.subject, ''))} • ${c.students || 0} طالب • ${fmtMoney(c.price)}</small>
            <div class="session-tags">
              <span class="pill ${c.published ? 'green' : 'amber'}">${c.published ? 'منشور' : 'مسودة'}</span>
              <span class="pill gray">${esc(nz(c.level, 'عام'))}</span>
            </div>
          </div>
          <button class="btn danger small" data-action="delete-course" data-id="${c.id}" data-title="${esc(c.title)}">${icon('trash')}</button>
        </div>`).join('')}
      </div>` : emptyState('grid', 'مفيش كورسات ليك', 'اعمل أول كورس وابدأ تستقبل طلاب.', null));
  }

  Object.assign(VIEWS, {
    '/grades': viewGrades,
    '/sessions': viewSessions,
    '/assignments': viewAssignments,
    '/teachers': viewTeachers,
    '/plans': viewPlans,
    '/profile': viewProfile,
    '/settings': viewSettings,
    '/manage': viewManage,
  });

  /* ===================== Actions ===================== */
  Object.assign(ACTIONS, {
    async 'submit-assignment'(el) {
      const id = el.dataset.id;
      const r = await api('/api/assignments');
      const a = (r.assignments || []).find((x) => String(x.id) === String(id));
      const prev = a && a.submission ? a.submission.content : '';
      openModal(`<div class="modal">
        <h3>${esc(el.dataset.title)}</h3>
        <p class="muted-sm">اكتب الحل هنا، أو الصق اللينك بتاعه.</p>
        <form data-form="assignment" data-id="${esc(id)}" class="form-stack">
          <textarea name="content" rows="8" required placeholder="الحل بتاعك…">${esc(prev || '')}</textarea>
          <div class="modal-actions">
            <button class="btn" type="submit">${icon('check')} تسليم</button>
            <button class="btn ghost" type="button" data-close="1">إلغاء</button>
          </div>
        </form>
      </div>`);
    },
    async 'subscribe-plan'(el) {
      const d = await api(`/api/plans/${el.dataset.id}/subscribe`, { method: 'POST' });
      toast(`تم تفعيل خطة «${d.plan}»`, 'ok');
      render();
    },
    async logout() {
      await api('/api/auth/logout', { method: 'POST' });
      location.replace('index.html');
    },
  });

  /* ===================== Forms ===================== */
  document.addEventListener('submit', async (e) => {
    const f = e.target;

    if (f.dataset.form === 'assignment') {
      e.preventDefault();
      try {
        await api(`/api/assignments/${f.dataset.id}/submit`, { method: 'POST', body: { content: f.content.value.trim() } });
        closeModal();
        toast('تم تسليم الواجب', 'ok');
        render();
      } catch (err) { toast(err.message, 'err'); }
      return;
    }

    if (f.dataset.form === 'profile') {
      e.preventDefault();
      try {
        await api('/api/me', { method: 'PATCH', body: { name: f.name.value.trim(), phone: f.phone.value.trim() } });
        const me = await api('/api/me');
        state.user = me.user;
        paintUser();
        toast('تم الحفظ', 'ok');
      } catch (err) { toast(err.message, 'err'); }
      return;
    }

    if (f.dataset.form === 'password') {
      e.preventDefault();
      try {
        await api('/api/me/password', { method: 'POST', body: { current: f.current.value, next: f.next.value } });
        f.reset();
        toast('تم تغيير كلمة السر', 'ok');
      } catch (err) { toast(err.message, 'err'); }
      return;
    }
  });

  /* ===================== تفضيلات ===================== */
  document.addEventListener('change', (e) => {
    const p = e.target.closest('[data-pref]');
    if (p) {
      localStorage.setItem('gz_' + p.dataset.pref, String(p.checked));
      toast(p.checked ? 'اتفعّل' : 'اتقفل', 'ok');
    }
  });

  /* ===================== 404 بدل ما يرجّع للرئيسية ===================== */
  const _renderPages = render;
  render = async function () {
    const { path } = parseHash();
    const known = VIEWS[path] || path.startsWith('/course/') || path.startsWith('/exam/');
    if (!known) {
      const view = document.querySelector('#view');
      if (view) {
        view.innerHTML = emptyState('info', 'الصفحة مش موجودة', 'الرابط ده مش متاح في حسابك.', '#/', 'ارجع للرئيسية');
      }
      paintMobileNav();
      return;
    }
    await _renderPages();
  };
})();

/* =====================================================================
   لوحة الإدارة + المستخدمون — تصميم نظيف بدل الجداول
   ===================================================================== */
(function () {
  const nz = (v, fb = '—') => (v === null || v === undefined || v === '' ? fb : v);
  const ROLE = { student: 'طالب', teacher: 'مدرس', parent: 'ولي أمر', admin: 'أدمن' };

  function tile(ic, label, value, sub) {
    return `<div class="kpi">
      <div class="kpi-top"><span class="kpi-ic">${icon(ic)}</span><span class="kpi-label">${esc(label)}</span></div>
      <div class="kpi-val">${esc(String(value))}</div>
      ${sub ? `<div class="kpi-sub">${esc(sub)}</div>` : ''}
    </div>`;
  }

  function barRow(label, n, total, tone) {
    const p = total ? Math.round((n / total) * 100) : 0;
    return `<div class="dist-row">
      <div class="dist-top"><span>${esc(label)}</span></div>
      <div class="progress"><i style="width:${p}%;background:${tone || 'var(--blue)'}"></i><b class="dist-num" style="inset-inline-start:calc(${p}% + 8px)">${n}</b></div>
    </div>`;
  }

  document.addEventListener('click', async (e) => {
    const b = e.target.closest && e.target.closest('#rev-btn');
    if (!b) return;
    const v = document.getElementById('rev-val');
    if (v.dataset.on === '1') { v.textContent = '****'; v.dataset.on = ''; b.textContent = 'إظهار بالباسورد'; return; }
    const pw = window.prompt('اكتب كلمة المرور لإظهار الإيرادات');
    if (!pw) return;
    try {
      const r = await api('/api/admin/reveal-revenue', { method: 'POST', body: { password: pw } });
      v.textContent = Number(r.revenue).toLocaleString('en-US') + ' ج.م';
      v.dataset.on = '1'; b.textContent = 'إخفاء';
    } catch (err) { toast(err.message, 'error'); }
  });

  async function viewAdmin5() {
    const d = await api('/api/dashboard/admin');
    const k = d.kpis;
    const users = d.recentUsers || [];
    const courses = d.topCourses || [];
    const roles = d.roleSplit || [];
    const total = k.users || 1;

    return `<div class="page-head"><div><h2>لوحة الإدارة</h2><p>نظرة كاملة على المنصة</p></div>
      <div class="head-actions"><a class="btn ghost small" href="#/users">${icon('users')} المستخدمون</a></div></div>

      <div class="kpi-grid">
        ${tile('users', 'المستخدمون', k.users, `${k.students} طالب • ${k.teachers} مدرس`)}
        ${tile('book', 'الكورسات', k.courses, `${k.enrollments} تسجيل`)}
        ${tile('video', 'الحصص', k.sessions, `${k.submissions} تسليم`)}
        <div class="kpi" id="rev-tile">
          <div class="kpi-top"><span class="kpi-ic">${icon('wallet')}</span><span class="kpi-label">الإيرادات</span></div>
          <div class="kpi-val" id="rev-val">****</div>
          <div class="kpi-sub"><button type="button" class="btn ghost small" id="rev-btn">إظهار بالباسورد</button></div>
        </div>
      </div>

      <div class="card">
        <div class="card-head"><h3>${icon('users')} توزيع الأدوار</h3></div>
        <div class="dist-stack">
          ${roles.map((r) => barRow(ROLE[r.role] || r.role, r.n, total, r.role === 'student' ? 'var(--blue)' : r.role === 'teacher' ? 'var(--purple)' : r.role === 'parent' ? 'var(--gold)' : 'var(--ink-2)')).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-head"><h3>${icon('user')} أحدث المستخدمين</h3><a class="link" href="#/users">الكل</a></div>
        <div class="rec-list">
          ${users.slice(0, 6).map((u) => `<a class="record" href="#/users">
            <img class="rec-av-img" src="${avatarFor(u.id, u.role, u.name, u.photo)}" alt="">
            <span class="record__main">
              <span class="record__name">${esc(u.name)}</span>
              <span class="record__meta">${esc(u.email)}</span>
            </span>
            <span class="record__end"><span class="pill ${u.role === 'teacher' ? 'blue' : u.role === 'admin' ? 'red' : u.role === 'parent' ? 'amber' : 'gray'}">${esc(ROLE[u.role] || u.role)}</span></span>
          </a>`).join('')}
        </div>
      </div>

      <div class="card">
        <div class="card-head"><h3>${icon('flame')} أعلى الكورسات</h3></div>
        <div class="rec-list">
          ${courses.slice(0, 5).map((c, i) => `<div class="record">
            <span class="rank">${i + 1}</span>
            <span class="record__main">
              <span class="record__name">${esc(c.title)}</span>
              <span class="record__meta">${esc(nz(c.subject, ''))} • ${c.students} طالب</span>
            </span>
            <span class="record__end"><span class="stars">${icon('star')} ${c.rating}</span></span>
          </div>`).join('')}
        </div>
      </div>`;
  }

  async function viewUsers5(_id, params) {
    const q = (params && params.get('q')) || '';
    const role = (params && params.get('role')) || '';
    const d = await api(`/api/admin/users?q=${encodeURIComponent(q)}&role=${encodeURIComponent(role)}`);
    const chip = (v, label) => `<button class="chip-btn ${role === v ? 'active' : ''}" data-user-role="${v}">${label}</button>`;

    return `<div class="page-head"><div><h2>المستخدمون</h2><p>${d.users.length} مستخدم</p></div></div>
      <div class="search-row">
        <label class="search-box">${icon('search')}<input id="userSearch" placeholder="ابحث بالاسم أو الإيميل" value="${esc(q)}"></label>
      </div>
      <div class="filters" id="userChips">${chip('', 'الكل')}${chip('student', 'طلاب')}${chip('teacher', 'مدرسين')}${chip('parent', 'أولياء أمور')}${chip('admin', 'أدمن')}</div>
      <div class="rec-list card">
        ${d.users.map((u) => `<div class="record user-record">
          <img class="rec-av-img" src="${avatarFor(u.id, u.role, u.name, u.photo)}" alt="">
          <span class="record__main">
            <span class="record__name">${esc(u.name)}</span>
            <span class="record__meta">${esc(u.email)}</span>
            <span class="user-actions">
              <select class="role-select" data-action="set-role" data-id="${u.id}">
                ${[['student', 'طالب'], ['teacher', 'مدرس'], ['parent', 'ولي أمر'], ['admin', 'أدمن']].map(([v, l]) => `<option value="${v}" ${u.role === v ? 'selected' : ''}>${l}</option>`).join('')}
              </select>
              <button class="btn small ${u.status === 'active' ? 'ghost' : ''}" data-action="toggle-user" data-id="${u.id}" data-status="${u.status}">${u.status === 'active' ? 'إيقاف' : 'تنشيط'}</button>
            </span>
          </span>
          <span class="record__end"><span class="pill ${u.status === 'active' ? 'green' : 'red'}">${u.status === 'active' ? 'نشط' : 'موقوف'}</span></span>
        </div>`).join('')}
      </div>`;
  }

  VIEWS['/admin'] = viewAdmin5;
  VIEWS['/users'] = viewUsers5;
})();

/* ===================== إرسال رسالة في المحادثات ===================== */
(function () {
  document.addEventListener('submit', async (e) => {
    const f = e.target.closest('[data-form="chat"]');
    if (!f || !f.dataset.to) return;
    e.preventDefault();
    const input = f.querySelector('input[name="body"], textarea[name="body"]');
    const body = (input && input.value ? input.value : '').trim();
    if (!body) return;
    const btn = f.querySelector('button[type="submit"]');
    if (btn) btn.disabled = true;
    try {
      await api('/api/messages', { method: 'POST', body: { to: Number(f.dataset.to), body } });
      if (input) input.value = '';
      await render();
    } catch (err) {
      toast(err.message, 'err');
    } finally {
      if (btn) btn.disabled = false;
    }
  });
})();

/* ===================== أفاتار حسب نوع الحساب ===================== */
(function () {
  const _paint = paintUser;
  paintUser = function () {
    _paint();
    const av = document.querySelector('#topAvatar');
    const role = state.user && state.user.role;
    if (!av || !role) return;
    av.innerHTML = '<img src="img/av-' + role + '.svg" alt="" style="width:100%;height:100%;object-fit:cover;border-radius:inherit">';
    av.style.background = 'transparent';
    av.style.overflow = 'hidden';
  };
})();

/* إخفاء شارة الإشعارات لما تكون صفر */
(function () {
  const fix = () => {
    const d = document.querySelector('#bellDot');
    if (!d) return;
    const n = (d.textContent || '').trim();
    d.hidden = !n || n === '0';
  };
  const _r = render;
  render = async function () { await _r(); fix(); };
  setInterval(fix, 1500);
})();

/* ===================== الوضع الليلي / النهاري ===================== */
(function () {
  const KEY = 'gz_theme';
  const sun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.2 5.2l1.4 1.4M17.4 17.4l1.4 1.4M18.8 5.2l-1.4 1.4M6.6 17.4l-1.4 1.4"/></svg>';
  const moon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z"/></svg>';

  const apply = (mode) => {
    document.documentElement.setAttribute('data-theme', mode);
    try { localStorage.setItem(KEY, mode); } catch {}
    const b = document.querySelector('#themeBtn');
    if (b) b.innerHTML = mode === 'dark' ? sun : moon;
  };

  const init = () => {
    const bar = document.querySelector('.topbar');
    if (!bar || document.querySelector('#themeBtn')) return;
    const btn = document.createElement('button');
    btn.id = 'themeBtn';
    btn.className = 'icon-btn';
    btn.setAttribute('aria-label', 'الوضع الليلي');
    btn.addEventListener('click', () => {
      const cur = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      apply(cur === 'dark' ? 'light' : 'dark');
    });
    const bell = bar.querySelector('.bell');
    if (bell && bell.parentNode) bell.parentNode.insertBefore(btn, bell); else bar.appendChild(btn);
    apply(document.documentElement.getAttribute('data-theme') || 'light');
  };

  let saved = 'light';
  try { saved = localStorage.getItem(KEY) || 'light'; } catch {}
  document.documentElement.setAttribute('data-theme', saved);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
  setInterval(init, 1200);
})();
