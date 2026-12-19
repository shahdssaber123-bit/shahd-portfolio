/* ==========================================================
   GigZ v3 — الرئيسية الجديدة، المحادثات، الامتحانات، متابعة ولي الأمر
   ========================================================== */

const okDate = (v) => (v && !Number.isNaN(new Date(v).getTime()) ? v : null);
const ROLE_AR = { student: 'طالب', teacher: 'مدرس', parent: 'ولي أمر', admin: 'إدارة' };

/* ---------------- أدوات نصية: جمع عربي سليم + عزل المعادلات ---------------- */
function arCount(n, forms) {
  const v = Math.abs(Number(n) || 0) % 100;
  if (v === 1) return forms[0];
  if (v === 2) return forms[1];
  if (v >= 3 && v <= 10) return forms[2];
  return forms[3];
}
const CNT = {
  q: ['سؤال واحد', 'سؤالان', 'أسئلة', 'سؤالًا'],
  pts: ['درجة واحدة', 'درجتان', 'درجات', 'درجة'],
  min: ['دقيقة واحدة', 'دقيقتان', 'دقائق', 'دقيقة'],
  stu: ['طالب واحد', 'طالبان', 'طلاب', 'طالبًا'],
};
function nQ(n) { const v = Math.abs(Number(n) || 0) % 100; return (v === 1 || v === 2) ? arCount(n, CNT.q) : `${n} ${arCount(n, CNT.q)}`; }
function nPts(n) { const v = Math.abs(Number(n) || 0) % 100; return (v === 1 || v === 2) ? arCount(n, CNT.pts) : `${n} ${arCount(n, CNT.pts)}`; }
function nMin(n) { const v = Math.abs(Number(n) || 0) % 100; return (v === 1 || v === 2) ? arCount(n, CNT.min) : `${n} ${arCount(n, CNT.min)}`; }
function nStu(n) { const v = Math.abs(Number(n) || 0) % 100; return (v === 1 || v === 2) ? arCount(n, CNT.stu) : `${n} ${arCount(n, CNT.stu)}`; }

/* كل معادلة أو رمز لاتيني بيتعزل عن اتجاه الصفحة، فمستحيل يتقلب ترتيبه */
const MATH_CH = /[A-Za-z0-9+\-*/=^().,<>≤≥√×÷·:%²³⁴⁰¹⁵⁶⁷⁸⁹_]/;
const MATH_CORE = /[A-Za-z0-9²³⁴⁰¹⁵⁶⁷⁸⁹]/;
function mt(text) {
  const s = String(text == null ? '' : text);
  let out = '', buf = '';
  const flush = () => {
    if (!buf) return;
    const core = buf.trim();
    const lead = buf.slice(0, buf.length - buf.trimStart().length);
    const trail = buf.slice(buf.trimEnd().length);
    if (core && MATH_CORE.test(core)) out += esc(lead) + `<span class="ltr-run" dir="ltr">${esc(core)}</span>` + esc(trail);
    else out += esc(buf);
    buf = '';
  };
  for (const ch of s) {
    if (MATH_CH.test(ch) || (ch === ' ' && buf)) buf += ch;
    else { flush(); out += esc(ch); }
  }
  flush();
  return out;
}

/* ---------------- الرئيسية (طالب) ---------------- */
async function viewHome3() {
  const [d, ex, ann, cat] = await Promise.all([
    api('/api/dashboard/student'),
    api('/api/exams').catch(() => ({ exams: [], stats: { total: 0, open: 0, soon: 0, done: 0, avg: 0 } })),
    api('/api/announcements').catch(() => ({ announcements: [] })),
    api('/api/courses').catch(() => ({ courses: [] })),
  ]);
  const latestAnn = (ann.announcements || [])[0];
  const u = state.user;
  const first = (u.name || '').split(' ')[0];
  const next = (d.upcoming && d.upcoming[0]) || null;
  const openExam = ex.exams.find((e) => e.state === 'open') || ex.exams.find((e) => e.state === 'soon');
  const enrolled = d.enrolled || [];
  const today = new Date();
  const bySubject = new Map();
  for (const c of (cat.courses || [])) {
    const k = c.subject || 'كورسات متنوعة';
    if (!bySubject.has(k)) bySubject.set(k, []);
    bySubject.get(k).push(c);
  }
  const shelfList = [...bySubject.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 6);
  const shelvesHtml = shelfList.map(([name, list], i) => `
  <div class="sec">
    <div class="sec-head">
      <h2 class="shelf-title"><span class="shelf-dot"></span>${esc(name)}</h2>
      <div class="shelf-actions">
        <button class="shelf-arrow" type="button" aria-label="السابق" data-shelf-scroll="-240" data-shelf-target="shelfRow${i}">${icon('arrowLeft')}</button>
        <button class="shelf-arrow" type="button" aria-label="التالي" data-shelf-scroll="240" data-shelf-target="shelfRow${i}">${icon('chevronLeft')}</button>
        <a href="#/courses">الكل</a>
      </div>
    </div>
    <div class="shelf-row" id="shelfRow${i}">${list.slice(0, 12).map(courseMini).join('')}</div>
  </div>`).join('');
  const datePill = today.toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });

  return `
  <div class="home-head">
    <div>
      <h1>أهلًا ${esc(first)}</h1>
      <p>${next ? `حصتك القادمة: ${esc(next.title || next.courseTitle || '')} • ${esc(fmtDateTime(next.startsAt))}` : 'مفيش حصص قريبة — وقت مناسب للمراجعة'}</p>
    </div>
    <div class="home-date">${esc(datePill)}</div>
  </div>

  ${latestAnn ? `<div class="card" style="padding:12px 16px;display:flex;gap:10px;align-items:center;border-inline-start:4px solid var(--gold)">
    <span style="color:var(--gold-2)">${icon('bell')}</span>
    <div style="flex:1;min-width:0"><b style="font-size:12.5px">${esc(latestAnn.title)}</b>
      <div style="font-size:11.5px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(latestAnn.body || '')}</div>
    </div>
  </div>` : ''}

  <section class="hero3">
    <div class="hero3-copy">
      <span class="pill">خطوة صغيرة كل يوم</span>
      <h2>مستواك الحالي <em>${d.level.overall}%</em><br>والباقي خطوات بسيطة</h2>
      <p>${enrolled.length ? `عندك ${enrolled.length} كورس مفتوح، و${(d.counts ? d.counts.assignmentsDue : 0)} واجب مستحق. ابدأ بأقرب خطوة.` : 'ابدأ أول كورس ليك النهاردة، وكل حاجة هتبقى واضحة خطوة بخطوة.'}</p>
      <div class="hero3-actions">
        <a class="btn" href="#/courses">${icon('play')} اكمل التعلّم</a>
        <a class="btn ghost" href="#/planner">خطة اليوم</a>
      </div>
      <div class="hero3-meta">
        <div><b>${d.attendance ? d.attendance.rate : 100}%</b><span>نسبة الحضور</span></div>
        <div><b>${d.streak || 0}</b><span>يوم متواصل</span></div>
        <div><b>${ex.stats.done}</b><span>امتحان خلصته</span></div>
      </div>
    </div>
    <div class="hero3-art"><img src="img/hero-app.png" alt=""></div>
  </section>

  <div class="statrow">
    <div class="stat3"><b>${d.level.overall}%</b><span>المستوى العام · ${esc(d.level.label)}</span></div>
    <div class="stat3"><b>${(d.counts ? d.counts.assignmentsDue : 0)}</b><span>واجبات مستحقة</span></div>
    <div class="stat3"><b>${ex.stats.soon}</b><span>امتحانات قادمة</span></div>
    <div class="stat3"><b>${d.quizzes ? d.quizzes.accuracy : 0}%</b><span>دقة الاختبارات</span></div>
  </div>

  <div class="home-grid">
    <div class="card learn-card">
      <div class="sec-head" style="margin:0"><h2>كمّل من حيث ما وقفت</h2><a href="#/courses">الكل</a></div>
      ${enrolled.length ? enrolled.slice(0, 3).map((c) => `
        <a class="learn-row" href="#/course/${c.id}">
          <span class="learn-cover" style="background:${hasImg(c) ? coverStyle(c) : coverBg(c.coverColor)}"></span>
          <span class="learn-body" style="flex:1;min-width:0;direction:rtl;text-align:right">
            <b style="display:block;font-size:13.5px;font-weight:700;white-space:normal;overflow:visible;line-height:1.5">${esc(c.title)}</b>
            <small style="display:block;color:var(--muted);font-size:11.5px">${esc(c.subject || '')} • ${esc(c.teacher || '')}</small>
            <span class="bar3" style="display:block;margin-top:8px"><i style="display:block;width:${c.progress}%;height:100%;background:var(--blue);border-radius:99px"></i></span>
          </span>
          <span class="learn-pct">${c.progress}%</span>
        </a>`).join('') : `<div class="empty">${icon('book')} لسه مشتركتش في كورس — <a href="#/courses" style="color:var(--blue);font-weight:700">اختار كورس</a></div>`}
    </div>

    <div class="card today">
      <h3>النهاردة عندك</h3>
      ${next ? `<div class="today-item"><span class="today-dot"></span><div><b>${esc(next.title || next.courseTitle || 'حصة مباشرة')}</b><small>${esc(fmtTime(next.startsAt))} • ${esc(next.teacher || '')}</small></div></div>` : ''}
      ${openExam ? `<div class="today-item"><span class="today-dot" style="background:var(--orange)"></span><div><b>${esc(openExam.title)}</b><small>${openExam.state === 'open' ? 'متاح الآن' : 'يفتح ' + esc(fmtDateTime(openExam.startsAt))} • ${nQ(openExam.questions)}</small></div></div>` : ''}
      ${(d.planner || []).slice(0, 3).map((t) => `<div class="today-item"><span class="today-dot" style="background:${t.done ? 'var(--green)' : 'var(--line)'}"></span><div><b style="${t.done ? 'text-decoration:line-through;opacity:.6' : ''}">${esc(t.title)}</b><small>${esc(t.subject || '')} • ${nMin(t.minutes)}</small></div></div>`).join('')}
      ${!next && !openExam && !(d.planner || []).length ? `<div class="empty">${icon('check')} يومك فاضي — حدد مهمة من الخطة</div>` : ''}
    </div>

    <div class="tiles">
      <a class="tile3" href="#/exams"><span class="ic">${icon('clipboard')}</span><b>امتحاناتي</b><small>${ex.stats.soon} قادم · ${ex.stats.done} خلصته</small></a>
      <a class="tile3" href="#/messages"><span class="ic">${icon('mail')}</span><b>المحادثات</b><small>كلّم المدرس أو ولي أمرك</small></a>
      <a class="tile3" href="#/quiz"><span class="ic">${icon('flame')}</span><b>اختبر نفسك</b><small>أسئلة سريعة على موادك</small></a>
      <a class="tile3" href="#/link"><span class="ic">${icon('users')}</span><b>ربط ولي الأمر</b><small>كود بسيط للمتابعة</small></a>
    </div>
  </div>

  ${shelvesHtml}`;
}

/* ---------------- المحادثات ---------------- */
async function viewMessages(_arg, params) {
  const d = await api('/api/messages');
  const sel = Number(params.get('u') || 0) || (d.threads[0] ? d.threads[0].userId : 0);
  const thread = sel ? await api('/api/messages/' + sel).catch(() => null) : null;
  const people = new Map();
  d.contacts.forEach((c) => people.set(c.id, c));
  d.threads.forEach((t) => { if (!people.has(t.userId)) people.set(t.userId, { id: t.userId, name: t.name, role: t.role }); });

  return `
  <div class="sec">
    <div class="sec-head"><h2>المحادثات</h2><span style="font-size:11.5px;color:var(--muted)">كلامك مع المدرسين وأولياء الأمور في مكان واحد</span></div>
    <div class="inbox">
      <div class="thread-list">
        <header>المحادثات (${d.threads.length})</header>
        ${d.threads.length ? d.threads.map((t) => `
          <a class="thread-item ${t.userId === sel ? 'active' : ''}" href="#/messages?u=${t.userId}">
            <span class="av">${esc(initials(t.name))}</span>
            <span style="min-width:0;flex:1">
              <b>${esc(t.name)}</b>
              <small>${t.mine ? 'أنت: ' : ''}${esc(t.last)}</small>
            </span>
            ${t.unread ? '<span class="unread"></span>' : ''}
          </a>`).join('') : '<div class="empty" style="padding:20px">لسه مفيش محادثات</div>'}
        <header style="border-top:1px solid var(--line)">ابدأ محادثة</header>
        ${[...people.values()].filter((p) => !d.threads.some((t) => t.userId === p.id)).slice(0, 8).map((p) => `
          <a class="thread-item" href="#/messages?u=${p.id}">
            <span class="av" style="background:var(--sage);color:var(--blue)">${esc(initials(p.name))}</span>
            <span style="min-width:0;flex:1"><b>${esc(p.name)}</b><small>${esc(ROLE_AR[p.role] || '')}${p.note ? ' · ' + esc(p.note) : ''}</small></span>
          </a>`).join('')}
      </div>

      <div class="chat-panel">
        ${thread ? `
        <div class="chat-head">
          <span class="av" style="width:38px;height:38px;border-radius:50%;background:var(--blue);color:#fff;display:grid;place-items:center;font-weight:800;font-size:12px">${esc(initials(thread.other ? thread.other.name : ''))}</span>
          <div><b>${esc(thread.other ? thread.other.name : '')}</b><br><small>${esc(ROLE_AR[thread.other ? thread.other.role : ''] || '')}</small></div>
        </div>
        <div class="chat-body" id="chatBody">
          ${thread.messages.map((m) => `<div class="bubble ${m.mine ? 'out' : 'in'}">${esc(m.body)}<time>${esc(fmtTime(m.at))}</time></div>`).join('')}
          ${thread.messages.length ? '' : '<div class="empty">ابدأ المحادثة بأول رسالة</div>'}
        </div>
        <form class="chat-form" data-form="chat" data-to="${sel}">
          <input name="body" placeholder="اكتب رسالتك…" autocomplete="off" required>
          <button type="submit" aria-label="إرسال">${icon('send')}</button>
        </form>` : `<div class="empty" style="margin:auto">${icon('mail')} اختار محادثة من القائمة</div>`}
      </div>
    </div>
  </div>`;
}

/* ---------------- الامتحانات (طالب) ---------------- */
function examStatePill(e) {
  if (e.state === 'done') return `<span class="exam-state done">تم التسليم · ${e.score}/${e.total}</span>`;
  if (e.state === 'open') return '<span class="exam-state open">متاح الآن</span>';
  if (e.state === 'soon') return '<span class="exam-state soon">قادم</span>';
  return '<span class="exam-state done">انتهى</span>';
}

async function viewExams() {
  const d = await api('/api/exams');
  return `
  <div class="home-head">
    <div><h1>${state.user.role === 'admin' ? 'امتحانات المنصة' : 'امتحاناتي'}</h1><p>${state.user.role === 'admin' ? 'كل الامتحانات اللي المدرسين نزّلوها على المنصة' : 'امتحانات بيحددها المدرس بنفسه — وتصحح فورًا'}</p></div>
    <div class="home-date">${state.user.role === 'admin' ? `إجمالي ${d.stats.total}` : `متوسط نتايجك: ${d.stats.avg}%`}</div>
  </div>
  <div class="statrow">
    <div class="stat3"><b>${d.stats.total}</b><span>إجمالي الامتحانات</span></div>
    <div class="stat3"><b>${d.stats.open}</b><span>متاح الآن</span></div>
    <div class="stat3"><b>${d.stats.soon}</b><span>قادم</span></div>
    ${state.user.role === 'admin'
      ? `<div class="stat3"><b>${d.stats.ended || 0}</b><span>انتهى</span></div>`
      : `<div class="stat3"><b>${d.stats.done}</b><span>تم تسليمه</span></div>`}
  </div>
  <div class="home-grid two">
    ${d.exams.map((e) => `
      <div class="exam-card">
        <div class="ec-head">
          <div class="ec-title">
            <h3>${mt(e.title)}</h3>
            <div class="ec-sub"><span>${esc(e.subject || '')}</span>${e.teacher ? ' · ' + esc(e.teacher) : ''}</div>
          </div>
          ${examStatePill(e)}
        </div>
        <div class="ec-chips">
          <span>${icon('clipboard')} ${nQ(e.questions)}</span>
          <span>${icon('target')} ${nPts(e.totalPoints)}</span>
          <span>${icon('clock')} ${nMin(e.durationMin)}</span>
        </div>
        <div class="ec-foot">
          <span class="ec-date">${icon('calendar')} ${esc(okDate(e.startsAt) ? fmtDateTime(e.startsAt) : 'لم يحدد')}</span>
          <a class="btn" href="#/exam/${e.id}">${e.state === 'done' ? 'شوف النتيجة' : e.state === 'open' ? 'ابدأ الامتحان' : 'تفاصيل'}</a>
        </div>
      </div>`).join('') || `<div class="card empty">${icon('clipboard')} مفيش امتحانات متاحة لحسابك دلوقتي</div>`}
  </div>`;
}

async function viewExam(id) {
  const d = await api('/api/exams/' + id);
  const e = d.exam;
  const done = !!d.attempt;
  return `
  <div class="sec">
    <div class="sec-head"><h2>${mt(e.title)}</h2><a href="#/exams">رجوع للامتحانات</a></div>
    <div class="card" style="padding:18px;display:flex;gap:16px;flex-wrap:wrap;align-items:center">
      <div style="flex:1;min-width:220px">
        <div class="exam-meta" style="margin-bottom:8px">
          ${e.subject ? `<span>${esc(e.subject)}</span>` : ''}${e.teacher ? `<span>${esc(e.teacher)}</span>` : ''}
          <span>${nQ(e.questions)}</span><span>${nMin(e.durationMin)}</span><span>${nPts(e.totalPoints)}</span>
        </div>
        <p style="font-size:12.5px;color:var(--muted);line-height:1.8">${mt(e.instructions || '')}</p>
      </div>
      ${done ? `<div style="text-align:center"><b style="font-size:26px;color:var(--blue)">${d.attempt.score}/${d.attempt.total}</b><div style="font-size:11px;color:var(--muted)">نتيجتك</div></div>` : examStatePill(e)}
    </div>
    <form data-form="exam-submit" data-exam="${e.id}">
      ${d.questions.map((q) => `
        <div class="q-block">
          <div class="q-head">
            <span class="q-n">${q.n}.</span>
            <p class="q-text">${mt(q.question)}</p>
            <span class="q-pts">${nPts(q.points)}</span>
          </div>
          ${q.choices.map((c, i) => {
            let cls = '';
            if (done) {
              if (i === q.answerIndex) cls = 'correct';
              else if (i === q.mine) cls = 'wrong';
            }
            return `<label class="q-choice ${cls}" style="direction:rtl;display:block;position:relative;padding:11px 46px 11px 16px;border:1px solid #e6e4db;border-radius:12px;margin:0 0 8px;font-size:12.5px;line-height:1.6;cursor:pointer">
              <input type="radio" name="q${q.n}" value="${i}" ${done ? 'disabled' : ''} ${q.mine === i ? 'checked' : ''} style="position:absolute;top:50%;right:16px;transform:translateY(-50%);width:16px;height:16px;margin:0;accent-color:#16765a">
              ${mt(c)}
            </label>`;
          }).join('')}
        </div>`).join('')}
      ${done ? `<div class="card empty">${icon('check')} سلّمت الامتحان ده — الإجابات الصح متعلمة بالأخضر.</div>`
        : `<button class="btn" type="submit" ${e.state !== 'open' ? 'disabled style="opacity:.5"' : ''}>${icon('send')} سلّم الامتحان</button>
           ${e.state !== 'open' ? '<span style="font-size:11.5px;color:var(--muted);margin-inline-start:10px">الامتحان مش مفتوح دلوقتي</span>' : ''}`}
    </form>
  </div>`;
}

/* ---------------- الامتحانات (مدرس) ---------------- */
async function viewTeacherExams() {
  const d = await api('/api/teacher/exams');
  return `
  <div class="home-head">
    <div><h1>امتحاناتي</h1><p>أنت اللي بتحدد الأسئلة والطلاب والموعد</p></div>
    <button class="btn" id="newExamBtn" style="padding:10px 20px">${icon('plus')} امتحان جديد</button>
  </div>
  <div class="home-grid two">
    ${d.exams.map((e) => `
      <div class="exam-card">
        <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
          <div>
            <h3>${mt(e.title)}</h3>
            <div class="exam-meta">
              ${e.subject ? `<span>${esc(e.subject)}</span>` : ''}<span>${esc(e.grade || 'كل الصفوف')}</span>
              <span>${nQ(e.questions)}</span><span>${nMin(e.durationMin)}</span>
            </div>
          </div>
          <span class="exam-state open">${nStu(e.targets)}</span>
        </div>
        <div style="display:flex;gap:18px;font-size:12px;color:var(--muted)">
          <span>سلّموا: <b class="num">${e.attempts}</b></span>
          <span>متوسط: <b class="num">${e.avg}%</b></span>
          <span>${esc(okDate(e.startsAt) ? fmtDateTime(e.startsAt) : 'لم يحدد')}</span>
        </div>
      </div>`).join('') || `<div class="card empty">${icon('clipboard')} لسه معملتش امتحان — اضغط «امتحان جديد»</div>`}
  </div>`;
}

function newExamModal(d) {
  const wrap = openModal(`
    <div class="modal-card" style="max-width:720px">
      <h3>امتحان جديد</h3>
      <form data-form="exam-new">
        <div class="field"><label>عنوان الامتحان</label><input name="title" required placeholder="مثال: امتحان التفاضل — قواعد الاشتقاق"></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="field"><label>الصف الدراسي</label><select name="grade">${d.grades.map((g) => `<option>${esc(g)}</option>`).join('')}</select></div>
          <div class="field"><label>الكورس (اختياري)</label><select name="courseId"><option value="0">بدون</option>${d.courses.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('')}</select></div>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
          <div class="field"><label>المدة (دقيقة)</label><input name="durationMin" type="number" value="30" min="5" max="180"></div>
          <div class="field"><label>يفتح بعد (ساعات)</label><input name="startInHours" type="number" value="24" min="0"></div>
        </div>
        <div class="field"><label>تعليمات للطلاب</label><input name="instructions" placeholder="مثال: راجع قاعدة القوة قبل البدء"></div>
        <div id="qWrap"></div>
        <button type="button" class="btn ghost" id="addQ" style="margin-bottom:10px">${icon('plus')} ضيف سؤال</button>
        <div class="modal-actions"><button class="btn" type="submit">${icon('check')} نشر الامتحان</button></div>
      </form>
    </div>`);

  const qWrap = wrap.querySelector('#qWrap');
  const addQ = (n) => {
    const block = document.createElement('div');
    block.className = 'q-block';
    block.innerHTML = `
      <div class="field"><label>السؤال ${n}</label><input data-q="question" placeholder="اكتب السؤال" required></div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
        ${[0, 1, 2, 3].map((i) => `<input data-q="c${i}" placeholder="اختيار ${i + 1}" style="border:1px solid var(--line);border-radius:10px;padding:8px 10px;font-size:12px">`).join('')}
      </div>
      <div class="field" style="margin-top:8px"><label>الإجابة الصح</label>
        <select data-q="answer">${[0, 1, 2, 3].map((i) => `<option value="${i}">اختيار ${i + 1}</option>`).join('')}</select>
      </div>`;
    qWrap.appendChild(block);
  };
  addQ(1);
  wrap.querySelector('#addQ').addEventListener('click', () => addQ(qWrap.children.length + 1));

  wrap.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    const questions = Array.from(qWrap.children).map((b) => ({
      question: b.querySelector('[data-q="question"]').value,
      choices: [0, 1, 2, 3].map((i) => b.querySelector(`[data-q="c${i}"]`).value),
      answerIndex: Number(b.querySelector('[data-q="answer"]').value),
    })).filter((q) => q.question.trim());
    if (!questions.length) return toast('ضيف سؤال واحد على الأقل', 'err');
    try {
      const r = await api('/api/teacher/exams', {
        method: 'POST',
        body: {
          title: f.title.value,
          grade: f.grade.value,
          courseId: Number(f.courseId.value) || 0,
          durationMin: Number(f.durationMin.value) || 30,
          startInHours: Number(f.startInHours.value) || 0,
          instructions: f.instructions.value,
          questions,
        },
      });
      closeModal();
      toast(`تم نشر الامتحان لـ ${nStu(r.targets)}`, 'ok');
      render();
    } catch (err) { toast(err.message, 'err'); }
  });
}

/* ---------------- متابعة ولي الأمر ---------------- */
async function viewMonitor(_arg, params) {
  const d = await api('/api/parent/children');
  const kids = d.children || [];
  const sel = Number(params.get('c') || 0) || (kids[0] ? kids[0].id : 0);
  const mon = sel ? await api('/api/parent/monitor/' + sel).catch(() => null) : null;
  const kindIc = { lesson: 'play', grade: 'chart', attendance: 'check', exam: 'clipboard', plan: 'calendar', message: 'mail', link: 'users' };

  return `
  <div class="home-head">
    <div><h1>متابعة الأبناء</h1><p>كل حركة بتظهر هنا أول بأول</p></div>
    <button class="btn ghost" id="linkChildBtn" style="padding:10px 18px">${icon('plus')} ربط طالب بكود</button>
  </div>

  <div class="home-grid two">
    <div class="sec">
      ${kids.map((k) => `
        <a class="child-card" href="#/monitor?c=${k.id}" style="${k.id === sel ? 'border-color:rgba(22,118,90,.45)' : ''}">
          <span class="av">${esc(initials(k.name))}</span>
          <div style="flex:1;min-width:0">
            <b>${esc(k.name)}</b>
            <small>${esc(k.grade || '')} · ${esc(k.relation || 'ولي أمر')}</small>
            <div class="exam-meta" style="margin-top:6px">
              <span>حضور ${k.attendance}%</span><span>واجبات مستحقة ${k.dueAssignments}</span><span>${k.examsDone} امتحان</span>
            </div>
          </div>
          <div class="child-score"><b>${k.overall}%</b><span>المستوى</span></div>
        </a>`).join('') || `<div class="card empty">${icon('users')} لسه مربوطش بأي طالب — اضغط «ربط طالب بكود»</div>`}

      ${mon ? `
      <div class="card" style="padding:18px">
        <div class="sec-head" style="margin-bottom:10px"><h2>درجات ${esc(mon.child.name.split(' ')[0])}</h2></div>
        ${mon.grades.slice(0, 6).map((g) => `
          <div style="display:flex;align-items:center;gap:10px;padding:7px 0;border-bottom:1px dashed var(--line)">
            <span style="width:9px;height:9px;border-radius:50%;background:${esc(g.color || '#16765a')}"></span>
            <b style="font-size:12.5px;flex:1">${esc(g.subject)}</b>
            <span style="font-size:12px;color:var(--muted)">${Math.round(g.score)}/${g.max_score}</span>
            <b style="font-size:12px;color:${g.delta >= 0 ? 'var(--green)' : 'var(--red)'}">${g.delta >= 0 ? '+' : ''}${g.delta}</b>
          </div>`).join('')}
      </div>` : ''}
    </div>

    ${mon ? `
    <div class="sec">
      <div class="card" style="padding:18px">
        <div class="sec-head" style="margin-bottom:12px"><h2>آخر النشاط</h2><span style="font-size:11px;color:var(--muted)">${mon.activity.length} حدث</span></div>
        <div class="timeline">
          ${mon.activity.slice(0, 12).map((a) => `
            <div class="tl-item ${a.kind === 'attendance' && /غاب|تأخر/.test(a.title) ? 'warn' : ''}">
              <b>${icon(kindIc[a.kind] || 'info')} ${esc((window.gzIsEn && window.gzIsEn() && a.title_en) ? a.title_en : a.title)}</b>
              <small>${esc((window.gzIsEn && window.gzIsEn() && a.detail_en) ? a.detail_en : (a.detail || ''))} · ${esc(okDate(a.created_at) ? fmtDateTime(a.created_at) : '')}</small>
            </div>`).join('')}
        </div>
      </div>
      <div class="card" style="padding:18px">
        <div class="sec-head" style="margin-bottom:10px"><h2>امتحانات قريبة ونتايج</h2></div>
        ${mon.exams.slice(0, 5).map((e) => `
          <div style="display:flex;justify-content:space-between;gap:8px;padding:7px 0;border-bottom:1px dashed var(--line);font-size:12px">
            <span>${esc(e.title)}</span>
            <b style="color:${e.score != null ? 'var(--blue)' : 'var(--muted)'}">${e.score != null ? `${e.score}/${e.total}` : esc(fmtDay(e.starts_at))}</b>
          </div>`).join('') || '<div class="empty">مفيش امتحانات</div>'}
      </div>
    </div>` : ''}
  </div>`;
}

/* ---------------- ربط ولي الأمر (طالب) ---------------- */
async function viewLink() {
  const d = await api('/api/link/status');
  return `
  <div class="home-head"><div><h1>ربط ولي الأمر</h1><p>كود بسيط يخلي ولي أمرك يتابع مستواك</p></div></div>
  <div class="home-grid two">
    <div class="card" style="padding:22px">
      <h2 style="font-size:15px;margin-bottom:8px">الكود بتاعك</h2>
      <p style="font-size:12.5px;color:var(--muted);line-height:1.8">ابعت الكود ده لولي أمرك، وهو يدخله من صفحة «متابعة الأبناء» عنده، وبكده يشوف حضورك ودرجاتك وواجباتك.</p>
      <div style="display:flex;align-items:center;gap:12px;margin-top:14px">
        <b id="linkCode" style="font-size:22px;letter-spacing:2px;background:var(--sage);color:var(--blue);padding:10px 18px;border-radius:14px">${esc(d.code || '—')}</b>
        <button class="btn ghost" id="newCodeBtn" style="padding:9px 16px">كود جديد</button>
      </div>
    </div>
    <div class="card" style="padding:22px">
      <h2 style="font-size:15px;margin-bottom:10px">المتابعين الحاليين</h2>
      ${(d.parents || []).map((p) => `<div class="mini-row" style="display:flex;align-items:center;gap:10px;padding:8px 0"><span class="av" style="width:34px;height:34px;border-radius:50%;background:var(--sage);color:var(--blue);display:grid;place-items:center;font-weight:800;font-size:11px">${esc(initials(p.name))}</span><div><b style="font-size:12.5px">${esc(p.name)}</b><br><small style="color:var(--muted);font-size:11px">${esc(p.relation || 'ولي أمر')}</small></div></div>`).join('') || `<div class="empty">${icon('users')} مفيش حد مربوط لسه</div>`}
    </div>
  </div>`;
}

/* ---------------- ربط الأحداث ---------------- */
document.addEventListener('click', async (e) => {
  if (e.target.closest('#newExamBtn')) {
    const d = await api('/api/teacher/exams');
    newExamModal(d);
  }
  if (e.target.closest('#linkChildBtn')) {
    const wrap = openModal(`
      <div class="modal-card" style="max-width:420px">
        <h3>ربط طالب بكود</h3>
        <form data-form="link-child">
          <div class="field"><label>كود الطالب</label><input name="code" placeholder="GIGZ-1234" required></div>
          <div class="modal-actions"><button class="btn" type="submit">${icon('check')} ربط</button></div>
        </form>
        <p style="font-size:11.5px;color:var(--muted);margin-top:10px">الكود بيظهر للطالب في صفحة «ربط ولي الأمر».</p>
      </div>`);
    wrap.querySelector('form').addEventListener('submit', async (ev) => {
      ev.preventDefault();
      try {
        const r = await api('/api/link/redeem', { method: 'POST', body: { code: ev.target.code.value } });
        closeModal();
        toast(`تم ربط ${r.student.name}`, 'ok');
        render();
      } catch (err) { toast(err.message, 'err'); }
    });
  }
  if (e.target.closest('#newCodeBtn')) {
    const r = await api('/api/link/code', { method: 'POST', body: {} });
    const el = $('#linkCode');
    if (el) el.textContent = r.code;
    toast('كود جديد جاهز', 'ok');
  }
});

document.addEventListener('submit', async (e) => {
  const chat = e.target.closest('[data-form="chat"]');
  if (chat) {
    e.preventDefault();
    const input = chat.querySelector('input[name="body"]');
    if (!input) return; // فورم شعلة مش فورم محادثة
    const body = input.value.trim();
    if (!body) return;
    input.value = '';
    try {
      await api('/api/messages', { method: 'POST', body: { to: Number(chat.dataset.to), body } });
      const t = await api('/api/messages/' + chat.dataset.to);
      const box = $('#chatBody');
      if (box) {
        box.insertAdjacentHTML('beforeend', `<div class="bubble out">${esc(body)}<time>${esc(fmtTime(new Date().toISOString()))}</time></div>`);
        box.scrollTop = box.scrollHeight;
      }
    } catch (err) { toast(err.message, 'err'); }
  }

  const sub = e.target.closest('[data-form="exam-submit"]');
  if (sub) {
    e.preventDefault();
    const id = sub.dataset.exam;
    const answers = Array.from(sub.querySelectorAll('.q-block')).map((b) => {
      const picked = b.querySelector('input[type="radio"]:checked');
      return picked ? Number(picked.value) : -1;
    });
    try {
      const r = await api(`/api/exams/${id}/submit`, { method: 'POST', body: { answers } });
      toast(`نتيجتك ${r.score} من ${r.total}`, 'ok');
      render();
    } catch (err) { toast(err.message, 'err'); }
  }
});

/* ---------------- التنقل ---------------- */
VIEWS['/'] = viewHome3;
VIEWS['/messages'] = viewMessages;
VIEWS['/exams'] = viewExams;
VIEWS['/teacher-exams'] = viewTeacherExams;
VIEWS['/monitor'] = viewMonitor;
VIEWS['/link'] = viewLink;
VIEWS['/exam/:id'] = null;

/* مسار تفاصيل الامتحان */
const _render = render;
render = async function () {
  const { path } = parseHash();
  if (path.startsWith('/exam/')) {
    const view = $('#view');
    view.innerHTML = '<div class="card"><div class="skeleton" style="height:120px"></div></div>';
    try { view.innerHTML = await viewExam(path.split('/')[2]); } catch (err) { view.innerHTML = `<div class="card empty">${esc(err.message)}</div>`; }
    $$('.side-nav a, .topnav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === '/exams'));
    return;
  }
  return _render();
};

/* روابط إضافية حسب الدور */
const _paintUser = paintUser;
paintUser = function () {
  _paintUser();
  const nav = $('#sideNav');
  const add = (href, ic, label, first) => {
    if (nav.querySelector(`a[data-nav="${href}"]`)) return;
    const a = document.createElement('a');
    a.href = '#' + href;
    a.dataset.nav = href;
    a.innerHTML = `<span>${icon(ic)}</span><span>${label}</span>`;
    nav.insertBefore(a, first ? nav.children[1] || null : null);
  };
  const r = state.user.role;
  if (r === 'student') {
    add('/link', 'users', 'ربط ولي الأمر', true);
    add('/messages', 'mail', 'المحادثات', true);
    add('/exams', 'clipboard', 'امتحاناتي', true);
  } else if (r === 'teacher') {
    add('/messages', 'mail', 'المحادثات', true);
    add('/teacher-exams', 'clipboard', 'امتحاناتي', true);
    add('/admin-tools', 'grid', 'إدارة المحتوى', true);
  } else if (r === 'parent') {
    const dup = nav.querySelector('a[data-nav="/parent"]');
    if (dup) dup.remove();
    add('/messages', 'mail', 'المحادثات', true);
    add('/monitor', 'users', 'متابعة الأبناء', true);
  } else {
    add('/messages', 'mail', 'المحادثات', true);
    add('/admin-tools', 'grid', 'إدارة المحتوى', true);
  }
};

/* ==========================================================
   v4 — السوق التعليمي (كورسات + فلاتر)، صفحة كورس، تنقل الموبايل
   ========================================================== */

const CATS = ['الثانوية العامة', 'جامعي', 'لغات', 'برمجة', 'إعدادي'];

function pcard(c) {
  const price = c.isFree ? 'مجاني' : `${c.price.toLocaleString('en-US')} ج.م`;
  return `<a class="pcard" href="#/course/${c.id}">
    <div class="pc-cover" style="background:${hasImg(c) ? coverStyle(c) : coverBg(c.coverColor)}">
      ${hasImg(c) ? '' : icon(c.coverIcon || 'book', 'glyph')}
      ${c.badge ? `<span class="pc-badge">${esc(c.badge)}</span>` : ''}
      <span class="pc-cat">${esc(c.category || c.subject || 'كورس')}</span>
    </div>
    <div class="pc-body">
      <h4>${esc(c.title)}</h4>
      <div class="pc-teacher"><span class="dot">${esc(initials(c.teacher))}</span>${esc(c.teacher)}</div>
      <div class="pc-meta">
        <span class="stars">${icon('star')} ${c.rating}</span>
        <span>${fmtNum(c.students)} طالب</span>
        <span>${c.lessons} درس</span>
      </div>
      <div class="pc-foot">
        <span class="pc-price ${c.isFree ? 'free' : ''}">${c.oldPrice ? `<small>${c.oldPrice.toLocaleString('en-US')}</small>` : ''}${price}</span>
        <span class="pc-buy">${c.enrolled ? 'متابعة' : 'اشترك'}</span>
      </div>
    </div>
  </a>`;
}

async function viewCourses4(_a, params) {
  const cat = params.get('cat') || '';
  const q = params.get('q') || '';
  const sort = params.get('sort') || 'popular';
  const subject = params.get('subject') || '';
  const free = params.get('free') || '';

  const qs = new URLSearchParams();
  if (cat) qs.set('category', cat);
  if (q) qs.set('q', q);
  if (sort) qs.set('sort', sort);
  if (subject) qs.set('subject', subject);
  if (free) qs.set('free', free);

  const [data, subj] = await Promise.all([
    api('/api/courses?' + qs.toString()),
    state.subjects.length ? { subjects: state.subjects } : api('/api/subjects'),
  ]);
  state.subjects = subj.subjects || [];

  return `
  <div class="home-head">
    <div><h1>السوق التعليمي</h1><p>كورسات من مدرسين معتمدين — اختار تصنيف أو دوّر على اللي محتاجه</p></div>
    <div class="home-date">${data.courses.length} كورس متاح</div>
  </div>

  <div class="cat-strip">
    <a href="#/courses" class="${!cat ? 'on' : ''}">الكل</a>
    ${CATS.map((c) => `<a href="#/courses?cat=${encodeURIComponent(c)}" class="${cat === c ? 'on' : ''}">${esc(c)}</a>`).join('')}
  </div>

  <form class="mkt-toolbar" data-form="course-filter">
    <label class="search">${icon('search')}<input name="q" value="${esc(q)}" placeholder="فلترة النتائج بالاسم…"></label>
    <select name="subject">
      <option value="">كل المواد</option>
      ${state.subjects.map((s) => `<option value="${esc(s.slug)}" ${subject === s.slug ? 'selected' : ''}>${esc(s.name)}</option>`).join('')}
    </select>
    <select name="sort">
      <option value="popular" ${sort === 'popular' ? 'selected' : ''}>الأكثر شعبية</option>
      <option value="rating" ${sort === 'rating' ? 'selected' : ''}>الأعلى تقييمًا</option>
      <option value="price" ${sort === 'price' ? 'selected' : ''}>الأرخص أولًا</option>
      <option value="price_desc" ${sort === 'price_desc' ? 'selected' : ''}>الأغلى أولًا</option>
      <option value="new" ${sort === 'new' ? 'selected' : ''}>الأحدث</option>
    </select>
    <select name="free">
      <option value="">كل الأسعار</option>
      <option value="0" ${free === '0' ? 'selected' : ''}>مدفوع</option>
      <option value="1" ${free === '1' ? 'selected' : ''}>مجاني</option>
    </select>
    ${(cat || q || subject || free || sort !== 'popular') ? `<a class="clear" href="#/courses">${icon('x')} مسح الفلاتر</a>` : ''}
    <span class="count">${data.courses.length} نتيجة</span>
  </form>

  <div class="pgrid">
    ${data.courses.map(pcard).join('') || `<div class="card empty" style="grid-column:1/-1">${icon('search')} مفيش كورس مطابق — جرّب كلمة تانية</div>`}
  </div>`;
}

async function viewCourse4(id) {
  const d = await api('/api/courses/' + id);
  const c = d.course;
  const t = d.teacher;
  const lessons = c.lessonsList || [];
  const bullets = [
    `شرح كامل لمنهج «${c.subject || 'المادة'}» خطوة بخطوة`,
    `${c.lessons} درس فيديو + تمارين بعد كل درس`,
    'امتحانات قصيرة وتصحيح فوري',
    'محادثة مباشرة مع المدرس',
    'ملخصات ومراجعات قبل الامتحان',
    'متابعة تقدمك لولي أمرك',
  ];
  return `
  <div class="crumb">
    <a href="#/courses">السوق التعليمي</a> ${icon('chevronLeft')}
    <a href="#/courses?cat=${encodeURIComponent(c.category || '')}">${esc(c.category || 'كورسات')}</a> ${icon('chevronLeft')}
    <span>${esc(c.title)}</span>
  </div>

  <section class="course-hero">
    <div>
      <div class="exam-meta" style="margin-bottom:10px">
        <span style="background:rgba(255,255,255,.12);color:#ffd88a">${esc(c.category || '')}</span>
        <span style="background:rgba(255,255,255,.12);color:#fff">${esc(c.level || '')}</span>
      </div>
      <h1>${esc(c.title)}</h1>
      <p class="ch-sub">${esc(c.description || '')}</p>
      <div class="ch-meta">
        <span>${icon('star')} <b>${c.rating}</b> تقييم</span>
        <span><b>${fmtNum(c.students)}</b> طالب</span>
        <span><b>${c.lessons}</b> درس</span>
        <span><b>${c.hours}</b> ساعة</span>
        <span>المدرس: <b>${esc(c.teacher)}</b></span>
      </div>
    </div>
    <div class="buybox">
      <div><span class="bb-price">${c.isFree ? 'مجاني' : c.price.toLocaleString('en-US') + ' ج.م'}</span>${c.oldPrice ? `<span class="bb-old">${c.oldPrice.toLocaleString('en-US')}</span>` : ''}</div>
      <ul>
        <li>${icon('check')} وصول كامل لكل الدروس</li>
        <li>${icon('check')} امتحانات وتصحيح فوري</li>
        <li>${icon('check')} محادثة مع المدرس</li>
        <li>${icon('check')} شهادة إتمام</li>
      </ul>
      <button class="btn" id="enrollBtn" data-course="${c.id}" ${c.enrolled ? 'disabled style="opacity:.65"' : ''}>
        ${c.enrolled ? `${icon('check')} مشترك — متابعة (${d.progress}%)` : `${icon('play')} اشترك الآن`}
      </button>
      <p style="font-size:10.5px;color:var(--muted);text-align:center;margin-top:8px">الاشتراك بيتسجل على حسابك فورًا</p>
    </div>
  </section>

  <div class="course-body">
    <div class="sec">
      <div class="panel">
        <h2>ماذا ستتعلم</h2>
        <ul class="learn-list">${bullets.map((b) => `<li>${esc(b)}</li>`).join('')}</ul>
      </div>
      <div class="panel">
        <h2>المنهج (${lessons.length} درس)</h2>
        ${lessons.map((l, i) => `
          <div class="lesson-row">
            <span class="ln">${i + 1}</span>
            <span class="lt">${esc(l.title)}</span>
            <span class="ld">${l.duration_min} دقيقة${l.is_free_preview ? ' · مجاني' : ''}</span>
            ${(c.enrolled || l.is_free_preview)
              ? `<button class="btn ghost small lesson-play" data-action="lesson" data-title="${esc(l.title)}">${icon('play')} مشاهدة</button>`
              : `<span class="lesson-lock">${icon('lock')}</span>`}
          </div>`).join('') || '<div class="empty">الدروس هتتضاف قريب</div>'}
      </div>
      <div class="panel">
        <h2>تقييمات الطلاب (${d.reviews.length})</h2>
        ${d.reviews.map((r) => `<div class="review"><div class="rv-head">${esc(r.name)} <span style="color:var(--gold-2)">${'★'.repeat(r.rating)}</span></div><p>${esc(r.comment || '')}</p></div>`).join('') || '<div class="empty">مفيش تقييمات لسه</div>'}
      </div>
    </div>
    <div class="sec">
      <div class="panel">
        <h2>المدرس</h2>
        <div class="teacher-box">
          <span class="tb-av">${esc(initials(c.teacher))}</span>
          <div>
            <b style="font-size:13.5px">${esc(c.teacher)}</b>
            <div style="font-size:11.5px;color:var(--muted)">${esc(t ? t.headline : '')}</div>
            <div style="font-size:11.5px;color:var(--muted);margin-top:4px">${icon('star')} ${t ? t.rating : c.rating} · ${fmtNum(t ? t.students : c.students)} طالب</div>
          </div>
        </div>
        <p style="font-size:12px;color:#46536f;line-height:1.8;margin-top:10px">${esc(t ? t.bio : '')}</p>
        <a class="btn ghost" href="#/messages?u=${t ? t.userId : ''}" style="width:100%;margin-top:10px">${icon('mail')} كلّم المدرس</a>
      </div>
      <div class="panel">
        <h2>كورسات مشابهة</h2>
        <div class="pgrid" style="grid-template-columns:1fr">${(d.related || []).slice(0, 3).map(pcard).join('') || '<div class="empty">مفيش</div>'}</div>
      </div>
    </div>
  </div>`;
}

/* الاشتراك في كورس */
document.addEventListener('click', async (e) => {
  const btn = e.target.closest('#enrollBtn');
  if (!btn) return;
  btn.disabled = true;
  try {
    await api(`/api/courses/${btn.dataset.course}/enroll`, { method: 'POST', body: {} });
    toast('تم تسجيلك في الكورس', 'ok');
    render();
  } catch (err) { btn.disabled = false; toast(err.message, 'err'); }
});

/* فلتر الكورسات */
document.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-form="course-filter"]');
  if (!f) return;
  e.preventDefault();
  const p = new URLSearchParams();
  const cur = parseHash().params;
  const cat = cur.get('cat');
  if (cat) p.set('cat', cat);
  if (f.q.value.trim()) p.set('q', f.q.value.trim());
  if (f.subject.value) p.set('subject', f.subject.value);
  if (f.sort.value) p.set('sort', f.sort.value);
  if (f.free.value) p.set('free', f.free.value);
  location.hash = '#/courses?' + p.toString();
});

/* ==========================================================
   تنقل الموبايل + صفحة المزيد
   ========================================================== */
const MOBILE_NAV = {
  student: [['/', 'home', 'الرئيسية'], ['/courses', 'book', 'كورسات'], ['/assignments', 'clipboard', 'واجباتي'], ['/messages', 'mail', 'محادثات'], ['/more', 'menu', 'المزيد']],
  teacher: [['/teacher', 'home', 'لوحتي'], ['/manage', 'book', 'كورساتي'], ['/teacher-exams', 'clipboard', 'امتحاناتي'], ['/messages', 'mail', 'محادثات'], ['/more', 'menu', 'المزيد']],
  parent: [['/monitor', 'users', 'متابعة'], ['/messages', 'mail', 'محادثات'], ['/grades', 'chart', 'تقارير'], ['/plans', 'crown', 'الاشتراك'], ['/more', 'menu', 'المزيد']],
  admin: [['/admin', 'home', 'لوحة'], ['/users', 'users', 'المستخدمون'], ['/manage', 'book', 'الكورسات'], ['/messages', 'mail', 'محادثات'], ['/more', 'menu', 'المزيد']],
};

function paintMobileNav() {
  const nav = $('#mobileNav');
  if (!nav || !state.user) return;
  const items = MOBILE_NAV[state.user.role] || MOBILE_NAV.student;
  const path = parseHash().path;
  nav.innerHTML = items.map(([href, ic, label]) => {
    const on = path === href || (href === '/' && path === '/');
    return `<a href="#${href}" class="${on ? 'active' : ''}">${icon(ic)}<span class="lbl">${esc(label)}</span></a>`;
  }).join('');
}

async function viewMore() {
  const role = state.user.role;
  const links = {
    student: [['/courses', 'book', 'السوق التعليمي', 'كل الكورسات'], ['/sessions', 'video', 'الحصص المباشرة', 'الجاية والفاتت'], ['/assignments', 'clipboard', 'الواجبات', 'المطلوب وتسليمك'], ['/exams', 'clipboard', 'امتحاناتي', 'المواعيد والنتايج'], ['/messages', 'mail', 'المحادثات', 'كلامك مع المدرسين'], ['/planner', 'calendar', 'خطة المذاكرة', 'مهامك اليومية'], ['/quiz', 'flame', 'اختبر نفسك', 'أسئلة سريعة'], ['/attendance', 'check', 'سجل الحضور', 'حضورك في الحصص'], ['/grades', 'chart', 'درجاتي', 'نتايجك بكل مادة'], ['/teachers', 'users', 'المدرسين', 'اختار مدرسك'], ['/link', 'users', 'ربط ولي الأمر', 'كود لولي أمرك'], ['/plans', 'crown', 'الاشتراك', 'الخطط والأسعار'], ['/billing', 'wallet', 'الفواتير', 'مدفوعاتك'], ['/profile', 'user', 'ملفي', 'بياناتك وحسابك'], ['/settings', 'settings', 'الإعدادات', 'التنبيهات وكلمة السر']],
    teacher: [['/teacher', 'home', 'لوحتي', 'ملخص يومك'], ['/manage', 'book', 'كورساتي', 'اللي بتنزلها'], ['/teacher-exams', 'clipboard', 'امتحاناتي', 'اللي نزّلتها'], ['/assignments', 'clipboard', 'الواجبات', 'تسليم الطلبة'], ['/admin-tools', 'grid', 'إدارة المحتوى', 'إضافة المحتوى'], ['/messages', 'mail', 'المحادثات', 'كلامك مع الطلبة'], ['/courses', 'book', 'السوق', 'كل الكورسات'], ['/profile', 'user', 'ملفي', 'بياناتك وحسابك'], ['/settings', 'settings', 'الإعدادات', 'التنبيهات وكلمة السر']],
    parent: [['/monitor', 'users', 'متابعة الأبناء', 'حضور ودرجات'], ['/messages', 'mail', 'المحادثات', 'كلامك مع المدرسين'], ['/courses', 'book', 'السوق التعليمي', 'كورسات تناسب ابنك'], ['/plans', 'crown', 'الاشتراك', 'الخطط والأسعار'], ['/grades', 'chart', 'التقارير', 'درجات ابنك'], ['/profile', 'user', 'ملفي', 'بياناتك وحسابك'], ['/settings', 'settings', 'الإعدادات', 'التنبيهات وكلمة السر']],
    admin: [['/admin', 'home', 'لوحة الإدارة', 'أرقام المنصة'], ['/users', 'users', 'المستخدمون', 'الحسابات والأدوار'], ['/manage', 'book', 'الكورسات', 'إدارة الكورسات'], ['/admin-tools', 'grid', 'إدارة المحتوى', 'إضافة وتعديل'], ['/messages', 'mail', 'المحادثات', 'كل المحادثات'], ['/exams', 'clipboard', 'الامتحانات', 'امتحانات المنصة'], ['/courses', 'book', 'السوق', 'واجهة السوق'], ['/profile', 'user', 'ملفي', 'بياناتك وحسابك'], ['/settings', 'settings', 'الإعدادات', 'التنبيهات وكلمة السر']],
  }[role] || [];
  return `
  <div class="home-head"><div><h1>كل الصفحات</h1><p>وصول سريع لكل حاجة في حسابك</p></div></div>
  <div class="pgrid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">
    ${links.map(([href, ic, label, sub]) => `<a class="tile3" href="#${href}" style="flex-direction:row;align-items:center;gap:12px"><span class="ic">${icon(ic)}</span><span style="display:flex;flex-direction:column;gap:2px;min-width:0"><b>${esc(label)}</b><small style="font-size:10.5px;color:var(--muted);line-height:1.4">${esc(sub || '')}</small></span></a>`).join('')}
  </div>`;
}

VIEWS['/courses'] = viewCourses4;
VIEWS['/more'] = viewMore;

/* مسار تفاصيل الكورس + تحديث نافبار الموبايل */
const _render3 = render;
render = async function () {
  const { path } = parseHash();
  if (path.startsWith('/course/')) {
    const view = $('#view');
    view.innerHTML = '<div class="card"><div class="skeleton" style="height:140px"></div></div>';
    try { view.innerHTML = await viewCourse4(path.split('/')[2]); }
    catch (err) { view.innerHTML = `<div class="card empty">${esc(err.message)}</div>`; }
    $$('.side-nav a, .topnav a').forEach((a) => a.classList.toggle('active', a.dataset.nav === '/courses'));
    paintMobileNav();
    window.scrollTo({ top: 0 });
    return;
  }
  await _render3();
  paintMobileNav();
  window.scrollTo({ top: 0 });
};

const _paintUser4 = paintUser;
paintUser = function () {
  _paintUser4();
  paintMobileNav();
};

/* ==========================================================
   شعلة: عرض الإجابات الغنية
   ========================================================== */
renderAssistantExtra = function (d) {
  if (d.kind === 'quiz' && d.quiz) {
    return `<div style="margin-top:8px">${d.quiz.choices.map((c, i) => `<button class="quiz-choice" data-i="${i}">${esc(c)}</button>`).join('')}</div>
      <div class="quiz-exp" style="display:none;margin-top:8px;font-size:11.5px;color:#0d7a48"></div>`;
  }
  if (Array.isArray(d.items) && d.items.length) {
    return `<div style="display:flex;flex-direction:column;gap:6px;margin-top:10px">
      ${d.items.map((i) => `<a href="${esc(i.href || '#')}" style="display:block;background:#f5f7fd;border:1px solid #e6e9f2;border-radius:11px;padding:8px 10px">
        <b style="font-size:12px">${esc(i.title)}</b>
        ${i.sub ? `<div style="font-size:10.5px;color:#5a6684">${esc(i.sub)}</div>` : ''}
        ${i.meta ? `<div style="font-size:10.5px;color:#2b4bff;font-weight:700">${esc(i.meta)}</div>` : ''}
      </a>`).join('')}
    </div>`;
  }
  return '';
};

/* ==========================================================
   إدارة المحتوى (أدمن/مدرس)
   ========================================================== */
async function viewAdminTools() {
  const u = state.user;
  const [ann, asg, subs] = await Promise.all([
    api('/api/announcements'),
    api('/api/manage/assignments'),
    api('/api/subjects'),
  ]);
  const isAdmin = u.role === 'admin';
  return `
  <div class="home-head">
    <div><h1>إدارة المحتوى</h1><p>كل حاجة تضيفها هنا بتتحفظ في الداتابيز وتظهر فورًا لكل المستخدمين</p></div>
  </div>

  <div class="home-grid two">
    <div class="sec">
      <div class="panel">
        <h2>${icon('clipboard')} واجب جديد</h2>
        <form data-form="asg-new">
          <div class="field"><label>الكورس</label>
            <select name="courseId" required>${asg.courses.map((c) => `<option value="${c.id}">${esc(c.title)}</option>`).join('') || '<option value="0">مفيش كورسات</option>'}</select>
          </div>
          <div class="field"><label>عنوان الواجب</label><input name="title" required placeholder="مثال: حل مسائل التفاضل"></div>
          <div class="field"><label>الوصف</label><input name="description" placeholder="تفاصيل مختصرة"></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="field"><label>الدرجة</label><input name="points" type="number" value="20" min="1" max="100"></div>
            <div class="field"><label>التسليم بعد (يوم)</label><input name="dueInDays" type="number" value="3" min="0" max="60"></div>
          </div>
          <button class="btn" type="submit">${icon('plus')} نشر الواجب</button>
        </form>
      </div>

      <div class="panel">
        <h2>${icon('mail')} إعلان جديد</h2>
        <form data-form="ann-new">
          <div class="field"><label>عنوان الإعلان</label><input name="title" required placeholder="مثال: مراجعة ليلة الامتحان السبت"></div>
          <div class="field"><label>نص الإعلان</label><input name="body" placeholder="تفاصيل الإعلان"></div>
          <button class="btn" type="submit">${icon('plus')} نشر الإعلان</button>
        </form>
        <div style="margin-top:14px">
          ${ann.announcements.map((a) => `<div class="lesson-row"><span class="ln">${icon('bell')}</span><span class="lt"><b>${esc(a.title)}</b><div class="ld">${esc(a.body || '')} · ${esc(a.author || '')}</div></span>${isAdmin ? `<button class="btn ghost small" data-del-ann="${a.id}">${icon('trash')}</button>` : ''}</div>`).join('') || '<div class="empty">مفيش إعلانات</div>'}
        </div>
      </div>
    </div>

    <div class="sec">
      <div class="panel">
        <h2>${icon('clipboard')} آخر الواجبات</h2>
        ${asg.assignments.slice(0, 8).map((a) => `<div class="lesson-row"><span class="ln">${icon('clipboard')}</span><span class="lt"><b>${esc(a.title)}</b><div class="ld">${esc(a.course)} · تسليم ${esc(fmtDay(a.due_at))} · ${a.subs} تسليم</div></span></div>`).join('') || '<div class="empty">مفيش واجبات</div>'}
      </div>

      ${isAdmin ? `
      <div class="panel">
        <h2>${icon('users')} مدرس جديد</h2>
        <form data-form="teacher-new">
          <div class="field"><label>الاسم</label><input name="name" required></div>
          <div class="field"><label>البريد</label><input name="email" type="email" required></div>
          <div class="field"><label>كلمة المرور (٨ حروف+)</label><input name="password" type="password" required></div>
          <div class="field"><label>المادة</label><select name="subjectId">${subs.subjects.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></div>
          <div class="field"><label>نبذة</label><input name="headline" placeholder="مدرس أول رياضيات — ثالثة ثانوي"></div>
          <button class="btn" type="submit">${icon('plus')} إضافة المدرس</button>
        </form>
      </div>

      <div class="panel">
        <h2>${icon('user')} مستخدم جديد</h2>
        <form data-form="user-new">
          <div class="field"><label>الاسم</label><input name="name" required></div>
          <div class="field"><label>البريد</label><input name="email" type="email" required></div>
          <div class="field"><label>كلمة المرور (8 حروف+)</label><input name="password" type="password" required></div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div class="field"><label>الدور</label><select name="role"><option value="student">طالب</option><option value="teacher">مدرس</option><option value="parent">ولي أمر</option><option value="admin">إدارة</option></select></div>
            <div class="field"><label>الصف</label><input name="grade" placeholder="الصف الثالث الثانوي"></div>
          </div>
          <button class="btn" type="submit">${icon('plus')} إنشاء المستخدم</button>
        </form>
      </div>` : ''}
    </div>
  </div>`;
}

document.addEventListener('submit', async (e) => {
  const f = e.target.closest('form[data-form]');
  if (!f) return;
  const kind = f.dataset.form;
  if (!['asg-new', 'ann-new', 'teacher-new', 'user-new'].includes(kind)) return;
  e.preventDefault();
  try {
    if (kind === 'asg-new') {
      const r = await api('/api/manage/assignments', { method: 'POST', body: {
        courseId: Number(f.courseId.value), title: f.title.value, description: f.description.value,
        points: Number(f.points.value), dueInDays: Number(f.dueInDays.value) } });
      toast(`تم نشر الواجب لـ ${r.students} طالب`, 'ok');
    }
    if (kind === 'ann-new') {
      await api('/api/announcements', { method: 'POST', body: { title: f.title.value, body: f.body.value } });
      toast('تم نشر الإعلان', 'ok');
    }
    if (kind === 'teacher-new') {
      const r = await api('/api/admin/teachers', { method: 'POST', body: {
        name: f.name.value, email: f.email.value, password: f.password.value,
        subjectId: Number(f.subjectId.value), headline: f.headline.value } });
      toast(`تمت إضافة ${r.name}`, 'ok');
    }
    if (kind === 'user-new') {
      const r = await api('/api/admin/users', { method: 'POST', body: {
        name: f.name.value, email: f.email.value, password: f.password.value,
        role: f.role.value, grade: f.grade.value } });
      toast(`تم إنشاء حساب ${r.name}`, 'ok');
    }
    render();
  } catch (err) { toast(err.message, 'err'); }
});

document.addEventListener('click', async (e) => {
  const del = e.target.closest('[data-del-ann]');
  if (del) {
    await api(`/api/announcements/${del.dataset.delAnn}`, { method: 'DELETE' });
    toast('تم حذف الإعلان', 'ok');
    render();
  }
});

VIEWS['/admin-tools'] = viewAdminTools;

/* زر شعلة العائم */
document.addEventListener('click', (e) => {
  if (e.target.closest('#shuflaFab')) {
    if (typeof openAssistant === 'function') openAssistant();
  }
});
