/* ==========================================================
   GigZ v9 — الرئيسية الجديدة (نسخة ٢٠٢٦)
   ========================================================== */
(function () {
  const V = (n) => Number(n || 0);
  let BY_ID = new Map();
  const full = (c) => BY_ID.get(String(c.id)) || c;
  const firstWord = (s) => String(s || '').trim().split(/\s+/)[0] || '';

  function cardHTML(c0, opts = {}) {
    const c = full(c0);
    const prog = opts.progress == null ? null : V(opts.progress);
    return `<a class="v9-card" href="#/course/${c.id}">
      <div class="v9-card__cover">
        <img src="${photoFor(c)}" alt="" loading="lazy">
        ${c.badge ? `<span class="v9-card__badge">${esc(c.badge)}</span>` : ''}
      </div>
      <div class="v9-card__title">${esc(c.title)}</div>
      <div class="v9-card__meta">${esc(c.teacher || c.subject || '')}${c.rating ? ' · ★ ' + c.rating : ''}</div>
      ${prog == null ? '' : `<div class="v9-card__bar"><i style="width:${prog}%"></i></div>`}
    </a>`;
  }

  async function viewHome9() {
    const [d, ex, ann, cat] = await Promise.all([
      api('/api/dashboard/student'),
      api('/api/exams').catch(() => ({ exams: [], stats: {} })),
      api('/api/announcements').catch(() => ({ announcements: [] })),
      api('/api/courses').catch(() => ({ courses: [] })),
    ]);
    const u = state.user;
    const first = firstWord(u.name);
    const enrolled = d.enrolled || [];
    const next = (d.upcoming && d.upcoming[0]) || null;
    const openExam = (ex.exams || []).find((e) => e.state === 'open') || (ex.exams || []).find((e) => e.state === 'soon');
    const due = d.counts ? V(d.counts.assignmentsDue) : 0;
    const all = cat.courses || [];
    BY_ID = new Map(all.map((c) => [String(c.id), c]));

    /* هيرو: كمّل آخر كورس، أو ابدأ أول كورس */
    const resume = enrolled[0] ? full(enrolled[0]) : null;
    const heroCourse = resume || all[0] || null;
    const heroTitle = resume ? resume.title : (heroCourse ? heroCourse.title : 'ابدأ أول كورس ليك');
    const heroKicker = resume ? 'كمّل من حيث ما وقفت' : 'ابدأ النهاردة';
    const heroSub = resume
      ? `${esc(resume.teacher || '')}${resume.subject ? ' · ' + esc(resume.subject) : ''} · خلّصت ${V(enrolled[0].progress)}%`
      : (next ? `حصتك القادمة ${esc(next.title || next.courseTitle || '')}` : 'اختار كورس من المكتبة وابدأ بأول درس، دقيقتين بس.');
    const heroProg = resume ? V(resume.progress) : 0;

    const today = [];
    if (next) today.push({ t: next.startsAt, title: next.title || next.courseTitle || 'حصة مباشرة', meta: (next.teacher ? next.teacher + ' · ' : '') + 'حصة مباشرة', color: 'var(--brand)' });
    if (openExam) today.push({ t: openExam.startsAt, title: openExam.title, meta: openExam.state === 'open' ? 'متاح دلوقتي · ' + V(openExam.questions) + ' سؤال' : 'يفتح قريب · ' + V(openExam.questions) + ' سؤال', color: 'var(--amber)' });
    (d.planner || []).slice(0, 3).forEach((p) => today.push({ t: null, title: p.title, meta: (p.subject ? p.subject + ' · ' : '') + V(p.minutes) + ' دقيقة' + (p.done ? ' · خلصتها' : ''), color: p.done ? 'var(--green)' : 'var(--line)' }));

    const todayHTML = today.length ? today.map((it) => `
      <div class="v9-item">
        <span class="v9-item__time">${it.t ? esc(fmtTime(it.t)) : '—'}</span>
        <span class="v9-item__dot" style="background:${it.color}"></span>
        <span class="v9-item__body"><b>${esc(it.title)}</b><small>${esc(it.meta)}</small></span>
      </div>`).join('') : `<div class="v9-empty">يومك فاضي — أحسن وقت تبدأ فيه حاجة جديدة.</div>`;

    /* رفوف حسب المادة */
    const bySubject = new Map();
    all.forEach((c) => {
      const k = c.subject || 'كورسات متنوعة';
      if (!bySubject.has(k)) bySubject.set(k, []);
      bySubject.get(k).push(c);
    });
    const shelves = [...bySubject.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 3);
    const shelvesHTML = shelves.map(([name, list]) => `
      <section class="v9-sec">
        <div class="v9-sec__head"><h2>${esc(name)}</h2><a href="#/courses">كل ${esc(name)}</a></div>
        <div class="v9-row">${list.slice(0, 10).map((c) => cardHTML(c)).join('')}</div>
      </section>`).join('');

    const LANG = (localStorage.getItem('gz-lang') || 'ar');
    const EN = LANG === 'en';
    const datePill = new Date().toLocaleDateString(EN ? 'en-GB' : 'ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
    /* العربي بالمطابقة الصح: واجب / واجبين / واجبات / واجب */
    const dueAr = due === 1 ? '\u0639\u0646\u062f\u0643 \u0648\u0627\u062c\u0628 \u0645\u0633\u062a\u062d\u0642'
      : due === 2 ? '\u0639\u0646\u062f\u0643 \u0648\u0627\u062c\u0628\u064a\u0646 \u0645\u0633\u062a\u062d\u0642\u064a\u0646'
      : due <= 10 ? '\u0639\u0646\u062f\u0643 ' + due + ' \u0648\u0627\u062c\u0628\u0627\u062a \u0645\u0633\u062a\u062d\u0642\u0629'
      : '\u0639\u0646\u062f\u0643 ' + due + ' \u0648\u0627\u062c\u0628 \u0645\u0633\u062a\u062d\u0642';
    const dueTxt = due ? (EN ? ' \u00b7 ' + due + (due === 1 ? ' assignment due' : ' assignments due') : ' \u00b7 ' + dueAr) : '';
    const latestAnn = (ann.announcements || [])[0];

    return `<div class="v9">
      <header class="v9-head">
        <div>
          <h1>أهلًا ${esc(first)}</h1>
          <div class="sub"><span>${esc(datePill)}</span>${dueTxt}</div>
        </div>
        ${d.streak ? `<span class="v9-chip"><i>●</i> ${V(d.streak)} يوم متواصل</span>` : ''}
      </header>

      <a class="v9-hero" href="${heroCourse ? '#/course/' + heroCourse.id : '#/courses'}">
        <img class="v9-hero__img" src="${heroCourse ? photoFor(heroCourse) : 'img/c/classroom.jpg'}" alt="">
        <span class="v9-hero__scrim"></span>
        <div class="v9-hero__in">
          <span class="v9-kicker">${heroKicker}</span>
          <h2>${esc(heroTitle)}</h2>
          <p>${heroSub}</p>
          ${resume ? `<div class="v9-bar"><i style="width:${heroProg}%"></i></div>` : ''}
          <div class="v9-cta">
            <span class="v9-btn on-photo">${resume ? 'كمّل الدرس' : 'اختار كورس'}</span>
            ${resume ? `<span class="v9-btn ghost-on-photo">خطة اليوم</span>` : ''}
          </div>
        </div>
      </a>

      <div class="v9-stats">
        <div><b>${V(d.level && d.level.overall)}%</b><span>المستوى العام</span></div>
        <div><b>${due}</b><span>واجبات مستحقة</span></div>
        <div><b>${V(ex.stats && ex.stats.soon)}</b><span>امتحانات قادمة</span></div>
        <div><b>${V(d.quizzes && d.quizzes.accuracy)}%</b><span>دقة الاختبارات</span></div>
      </div>

      ${latestAnn ? `<section class="v9-sec">
        <div class="v9-item" style="border:0;padding:0">
          <span class="v9-item__dot" style="background:var(--amber)"></span>
          <span class="v9-item__body"><b>${esc(latestAnn.title)}</b><small>${esc(latestAnn.body || '')}</small></span>
        </div>
      </section>` : ''}

      ${enrolled.length ? `<section class="v9-sec">
        <div class="v9-sec__head"><h2>كمّل تعلّمك</h2><a href="#/courses">كل كورساتي</a></div>
        <div class="v9-row">${enrolled.slice(0, 8).map((c) => cardHTML(c, { progress: c.progress })).join('')}</div>
      </section>` : ''}

      <section class="v9-sec">
        <div class="v9-sec__head"><h2>النهاردة</h2><a href="#/planner">خطة اليوم</a></div>
        <div class="v9-list">${todayHTML}</div>
      </section>

      <section class="v9-sec">
        <div class="v9-sec__head"><h2>اختصر الطريق</h2></div>
        <div class="v9-tiles">
          <a class="v9-tile" href="#/exams"><span class="ic">${icon('clipboard')}</span><span><b>امتحاناتي</b><small>${V(ex.stats && ex.stats.soon)} قادم</small></span></a>
          <a class="v9-tile" href="#/quiz"><span class="ic">${icon('flame')}</span><span><b>اختبر نفسك</b><small>أسئلة سريعة</small></span></a>
          <a class="v9-tile" href="#/messages"><span class="ic">${icon('mail')}</span><span><b>المحادثات</b><small>كلّم مدرسك</small></span></a>
          <a class="v9-tile" href="#/link"><span class="ic">${icon('users')}</span><span><b>ربط ولي الأمر</b><small>كود بسيط</small></span></a>
        </div>
      </section>

      ${shelvesHTML}
    </div>`;
  }

  VIEWS['/'] = viewHome9;
})();
