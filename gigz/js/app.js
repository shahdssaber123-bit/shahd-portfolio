/* ==========================================================
   GigZ — تطبيق الواجهة (SPA بسيط بدون أي مكتبات)
   ========================================================== */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const icon = window.icon;
const state = { user: null, subjects: [], catalog: [] };

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------------------------- API ---------------------------- */
async function api(path, { method = 'GET', body } = {}) {
  const res = await fetch(path, {
    method,
    credentials: 'same-origin',
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (res.status === 401) { location.replace('index.html'); throw new Error('انتهت الجلسة'); }
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'حصل خطأ غير متوقع');
  return data;
}

/* --------------------------- أدوات UI --------------------------- */
/* صور شخصية حقيقية (بدل الأفاتار المرسوم) — الاسم لازم يطابق الصورة:
   الرجالة من مجموعة رجالة والبنات من مجموعة بنات، والاسامي المعروفة ليها صورة محددة */
const FEMALE_FIRST = new Set(['سارة','مريم','نور','سلمى','حبيبة','جنى','ملك','رهف','ليلى','هنا','دعاء','أمنية','شهد','روان','إسراء','بسملة','فرح','مي','جميلة','لمار','سجى','حلا','غادة','ندى','هند','منى','هبة','نهى','ياسمين','دينا','فاطمة','عائشة','مروة','أمل','إيمان']);
/* الصور بتيجي من السيرفر في user.photo، ودي احتياطي لو الكائن مش فيه صورة. */
const FEMALE_POOL = [1,2,3,5,6,7,8,9,10,11,12,13,14,15,16,17].map((n) => 'img/pp/f' + String(n).padStart(2, '0') + '.jpg');
const MALE_POOL = ['m01','m02','m03','m05','m12','m13','m14','m15','m18','m19','m20','m21','m22','m24','m25','m26'].map((t) => 'img/pp/' + t + '.jpg');
const PORTRAIT_BY_NAME = {
  'سارة سامي فتحي': 'img/pp/f01.jpg',
  'شهد صابر': 'img/pp/f02.jpg',
  'سامي فتحي': 'img/pp/m23.jpg',
  'محمد صلاح عبد الحميد': 'img/pp/m03.jpg',
};
const ROLE_PORTRAIT = { student: 'img/pp/f01.jpg', teacher: 'img/pp/m03.jpg', admin: 'img/pp/f02.jpg', parent: 'img/pp/m23.jpg' };
function hashStr(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; }
  return h;
}
window.avatarFor = function (id, role, name, photo) {
  if (photo) return photo;
  const nm = String(name || '').trim();
  if (nm && PORTRAIT_BY_NAME[nm]) return PORTRAIT_BY_NAME[nm];
  const first = nm.split(/\s+/)[0];
  if (first) {
    const pool = FEMALE_FIRST.has(first) ? FEMALE_POOL : MALE_POOL;
    return pool[hashStr(nm + '|' + (id == null ? '' : id)) % pool.length];
  }
  if (id == null && role && ROLE_PORTRAIT[role]) return ROLE_PORTRAIT[role];
  const pool = role === 'parent' || role === 'teacher' || role === 'admin' ? MALE_POOL : FEMALE_POOL;
  return pool[hashStr(String(id)) % pool.length];
};

const TOAST_EMOJI = /[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B00}-\u{2BFF}\u{FE0F}\u{1F3FB}-\u{1F3FF}\u{2049}\u{203C}]/gu;
function toast(msg, type = '') {
  /* خط Cairo مفيهوش glyph للإيموجي، فبيطلع مربع فاضي — بنشيله ونحط أيقونة SVG */
  msg = String(msg == null ? '' : msg).replace(TOAST_EMOJI, '').replace(/\s{2,}/g, ' ').trim();
  if (window.sfx) {
    let s = 'ok';
    if (type === 'err' || type === 'error' || /خطأ|فشل|مش متاح|ممنوع/.test(msg)) s = 'err';
    else if (/حذف|مسح|إلغاء|شيل/.test(msg)) s = 'del';
    else if (/إضافة|اضافة|إنشاء|انشاء|أضيف|جديد|تم تسجيلك|تم تفعيل/.test(msg)) s = 'add';
    window.sfx(s);
  }
  const wrap = $('#toasts');
  const el = document.createElement('div');
  el.className = 'toast ' + type;
  el.innerHTML = `${icon(type === 'err' || type === 'error' ? 'x' : 'check')}<span>${esc(msg)}</span>`;
  wrap.appendChild(el);
  setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; }, 2600);
  setTimeout(() => el.remove(), 3000);
}

function openModal(html) {
  const root = $('#modalRoot');
  root.innerHTML = `<div class="modal-back" data-close="1">${html}</div>`;
  root.querySelector('.modal-back').addEventListener('click', (e) => {
    if (e.target.dataset.close) closeModal();
  });
  return root.firstElementChild;
}
function closeModal() { $('#modalRoot').innerHTML = ''; }

/* --------------------------- تنسيقات --------------------------- */
const COVER = {
  green: 'linear-gradient(150deg,#3ee0c9,#0fa998)',
  blue: 'linear-gradient(150deg,#5b8dff,#0B5440)',
  navy: 'linear-gradient(150deg,#2a4a8c,#0b1c42)',
  teal: 'linear-gradient(150deg,#2fd6c0,#0b8f86)',
  orange: 'linear-gradient(150deg,#ffc078,#f59e0b)',
  purple: 'linear-gradient(150deg,#12795A,#0F6B4F)',
};
const SUBJECT_IMGS = {
  'الرياضيات': ['img/c/math.jpg', 'img/c/study.jpg'],
  'الفيزياء': ['img/c/physics.jpg', 'img/c/science.jpg'],
  'الكيمياء': ['img/c/chem-lab.jpg', 'img/c/science.jpg'],
  'الأحياء': ['img/c/science.jpg', 'img/c/chem-lab.jpg'],
  'اللغة الإنجليزية': ['img/c/study.jpg', 'img/c/library.jpg'],
  'اللغة العربية': ['img/c/arabic.jpg', 'img/c/classroom.jpg'],
  'الدراسات الاجتماعية': ['img/c/classroom.jpg', 'img/c/grad2.jpg'],
  'اللغة الفرنسية': ['img/c/library.jpg', 'img/c/study.jpg'],
  'الحاسب الآلي': ['img/c/laptop.jpg', 'img/c/coding.jpg'],
};
const SUBJECT_IMG = Object.fromEntries(Object.entries(SUBJECT_IMGS).map(([k, v]) => [k, v[0]]));
const PHOTOS = ['img/c/study.jpg', 'img/c/classroom.jpg', 'img/c/teaching.jpg', 'img/c/writing.jpg', 'img/c/library.jpg', 'img/c/laptop.jpg', 'img/c/laptops.jpg', 'img/c/grad.jpg', 'img/c/grad2.jpg', 'img/c/math.jpg'];
const photoHash = (v) => { const s = String(v == null ? '' : v); let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h; };
const subjectKey = (sub) => {
  const t = String(sub || '').trim();
  if (!t) return null;
  const keys = Object.keys(SUBJECT_IMGS);
  return keys.find((k) => k === t) || keys.find((k) => t.includes(k) || k.includes(t)) || null;
};
const photoFor = (c) => {
  const key = subjectKey(c.subject);
  const arr = key ? SUBJECT_IMGS[key] : null;
  const k = photoHash((c.id || '') + '|' + (c.title || ''));
  return arr ? arr[k % arr.length] : PHOTOS[k % PHOTOS.length];
};
const coverBg = (c) => COVER[c] || COVER.blue;
const coverStyle = (c) => `url('${photoFor(c)}') center/cover no-repeat`;
const hasImg = () => true;

const fmtNum = (n) => (n >= 1000 ? `${(n / 1000).toFixed(n % 1000 === 0 ? 0 : 1)}K` : String(n));
const fmtMoney = (n) => (n ? `${n.toLocaleString('en-US')} ج.م` : 'مجاني');
const fmtDay = (iso) => new Date(iso).toLocaleDateString('ar-EG-u-nu-latn', { weekday: 'long', day: 'numeric', month: 'long' });
const fmtTime = (iso) => new Date(iso).toLocaleTimeString('ar-EG-u-nu-latn', { hour: '2-digit', minute: '2-digit' });
const fmtDateTime = (iso) => `${fmtDay(iso)} • ${fmtTime(iso)}`;
const initials = (name) => (name || '؟').trim().split(/\s+/).slice(0, 2).map((w) => w[0]).join('');

/* --------------------------- مكونات --------------------------- */
function donutSvg(pct, size = 132) {
  const r = 52, c = 2 * Math.PI * r;
  const off = c * (1 - Math.min(100, Math.max(0, pct)) / 100);
  return `<svg viewBox="0 0 132 132" width="${size}" height="${size}" aria-hidden="true">
    <defs>
      <linearGradient id="dg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#3ee0c9"/><stop offset="1" stop-color="#0f9e5e"/>
      </linearGradient>
    </defs>
    <circle cx="66" cy="66" r="52" fill="none" stroke="#eef2fb" stroke-width="13"/>
    <circle cx="66" cy="66" r="52" fill="none" stroke="#ffffff" stroke-width="13" stroke-dasharray="2 6" opacity=".9"/>
    <circle cx="66" cy="66" r="52" fill="none" stroke="url(#dg)" stroke-width="13" stroke-linecap="round"
      stroke-dasharray="${c}" stroke-dashoffset="${off}" transform="rotate(-90 66 66)"/>
  </svg>`;
}

function sparkSvg(series) {
  const w = 260, h = 64, max = Math.max(...series), min = Math.min(...series);
  const pts = series.map((v, i) => {
    const x = (i / (series.length - 1)) * w;
    const y = h - 6 - ((v - min) / Math.max(1, max - min)) * (h - 16);
    return [x, y];
  });
  const line = pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' ');
  const area = `${line} L${w} ${h} L0 ${h} Z`;
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      <linearGradient id="sg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#0F6B4F" stop-opacity=".25"/><stop offset="1" stop-color="#0F6B4F" stop-opacity="0"/>
      </linearGradient>
    </defs>
    <path d="${area}" fill="url(#sg)"/>
    <path d="${line}" fill="none" stroke="#0F6B4F" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
    ${pts.filter((_, i) => i % 3 === 0).map((p) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="2.6" fill="#0F6B4F"/>`).join('')}
  </svg>`;
}

function courseMini(c) {
  const badge = c.isFree ? '<span class="badge green">مجاني</span>'
    : c.badge === 'الأكثر مشاهدة' ? `<span class="badge gold">${esc(c.badge)}</span>`
    : c.badge ? `<span class="badge blue">${esc(c.badge)}</span>` : '';
  return `<a class="course-card" href="#/course/${c.id}">
    <div class="course-cover" style="background:${coverStyle(c)}">
      <div class="pattern" style="${hasImg(c) ? 'opacity:.08' : ''}"></div>
      ${badge}
      <span class="play">${icon('play')}</span>
      ${hasImg(c) ? '' : icon(c.coverIcon || 'book', 'glyph')}
    </div>
    <div class="course-body">
      <h4>${esc(c.title)}</h4>
      <div class="course-foot">
        <span class="stars">${icon('star')} ${c.rating}</span>
        <span>${fmtNum(c.students)} طالب</span>
      </div>
      <div class="course-foot" style="margin-top:4px">
        <span class="course-price ${c.isFree ? 'free' : ''}">${fmtMoney(c.price)}</span>
        <span>${c.lessons} درس</span>
      </div>
    </div>
  </a>`;
}

function courseBig(c) {
  return `<div class="big-course">
    <div class="cover" style="background:${coverStyle(c)}">
      <div class="pattern" style="${hasImg(c) ? 'opacity:.08' : ''}"></div>
      ${hasImg(c) ? '' : icon(c.coverIcon || 'book', 'glyph')}
      ${c.badge ? `<span class="pill ${c.isFree ? 'green' : 'amber'}" style="position:absolute;top:10px;right:10px">${esc(c.badge)}</span>` : ''}
    </div>
    <div class="body">
      <h4>${esc(c.title)}</h4>
      <div class="sub">${esc(c.subject)} • ${esc(c.teacher)} • ${esc(c.level || '')}</div>
      <div class="foot" style="font-size:11px;color:#6f7f9c">
        <span class="stars">${icon('star')} ${c.rating}</span>
        <span>${fmtNum(c.students)} طالب • ${c.lessons} درس</span>
      </div>
      <div class="foot">
        <b style="font-size:13px;color:${c.isFree ? '#12a05c' : '#0B5440'}">${fmtMoney(c.price)}</b>
        <a class="btn small" href="#/course/${c.id}">${c.enrolled ? 'متابعة' : 'التفاصيل'}</a>
      </div>
    </div>
  </div>`;
}

/* ==========================================================
   الصفحات
   ========================================================== */

/* ------------------------- الرئيسية ------------------------- */
async function viewDashboard() {
  const d = await api('/api/dashboard');
  const u = d.user;
  const first = u.name.split(' ')[0];
  const s0 = d.upcoming[0];

  /* رفوف المواد — أسلوب المنصات الكبيرة */
  let shelvesHtml = '';
  try {
    const cat = await api('/api/courses');
    const groups = new Map();
    for (const c of cat.courses) {
      const key = c.subject || 'كورسات متنوعة';
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(c);
    }
    const ordered = [...groups.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, 6);
    shelvesHtml = ordered.map(([name, list], i) => `<section class="shelf">
      <div class="shelf-head">
        <div class="shelf-title">
          <span class="shelf-dot"></span>
          <h3>${esc(name)}</h3>
          <span class="shelf-count">${list.length} كورس</span>
        </div>
        <div class="shelf-actions">
          <button class="shelf-arrow" type="button" aria-label="السابق" data-shelf-scroll="-260" data-shelf-target="shelfRow${i}">${icon('arrowLeft')}</button>
          <button class="shelf-arrow" type="button" aria-label="التالي" data-shelf-scroll="260" data-shelf-target="shelfRow${i}">${icon('chevronLeft')}</button>
          <a class="link" href="#/courses">عرض الكل ${icon('chevronLeft')}</a>
        </div>
      </div>
      <div class="shelf-row" id="shelfRow${i}">${list.slice(0, 12).map(courseMini).join('')}</div>
    </section>`).join('');
  } catch { shelvesHtml = ''; }

  const tile = (cls, ic, label, href) => `<a class="qtile" href="${href}">
      <span class="qi ${cls}">${icon(ic)}</span><b>${label}</b></a>`;

  const hero = `<section class="hero">
    <div class="hero-copy">
      <span class="hero-badge">Gig Z</span>
      <h1>منظومة التعليم الذكي في <em>مصر</em></h1>
      <p>منصة واحدة .. لكل احتياجاتك التعليمية</p>
      <div class="hero-chips">
        <span>${icon('play')} تعلم أونلاين</span>
        <span>${icon('calendar')} احجز درس</span>
        <span>${icon('chart')} تابع تقدمك</span>
      </div>
      <a class="hero-cta" href="#/courses">ابدأ الآن ${icon('arrowLeft')}</a>
    </div>
    <div class="hero-visual">
      <img class="scene" src="img/hero-app.png" alt="لوحة الطالب داخل GigZ">
      <div class="hero-brush">مستقبلك<br><u>يبدأ من هنا</u></div>
    </div>
  </section>`;

  const quick = `<div class="quick">
    ${tile('purple', 'headset', 'الدعم الفني', '#/settings')}
    ${tile('teal', 'chart', 'تقارير الأداء', '#/grades')}
    ${tile('orange', 'users', 'أولياء الأمور', '#/plans')}
    ${tile('blue', 'user', 'المدرسين', '#/teachers')}
    ${tile('violet', 'book', 'الكورسات', '#/courses')}
    ${tile('green', 'clipboard', 'الامتحانات', '#/assignments')}
    <a class="qtile wide" href="#/sessions">
      <div class="txt"><b>حجز درس جديد</b><small>مع أفضل المدرسين</small></div>
      <span class="go">${icon('arrowLeft')}</span>
      <img class="deco" src="img/parent.svg" alt="">
    </a>
  </div>`;

  const assistant = `<div class="card assistant">
    <img class="bot" src="img/bot.svg" alt="">
    <h3>مساعدك الذكي</h3>
    <div class="hello">مرحبا ${esc(first)} كيف أساعدك اليوم؟</div>
    <ul>
      <li><button data-action="assistant" data-msg="اشرحلي درس صعب">${icon('bulb')} شرح درس صعب</button></li>
      <li><button data-action="assistant" data-msg="اعمللي اختبار في الفيزياء">${icon('clipboard')} إنشاء اختبار</button></li>
      <li><button data-action="assistant" data-msg="اعمللي خطة مذاكرة">${icon('calendar')} خطة مذاكرة مخصصة</button></li>
    </ul>
    <form class="ask" data-form="assistant">
      <input name="message" placeholder="ابحث المعادلة…" aria-label="اسأل شعلة">
      <button type="submit" aria-label="إرسال">${icon('send')}</button>
    </form>
  </div>`;

  const upcoming = `<div class="card">
    <div class="card-head">
      <h3>${icon('calendar')} حصصك القادمة</h3>
      <a class="link" href="#/sessions">عرض الكل ${icon('chevronLeft')}</a>
    </div>
    ${s0 ? `<div class="session-card">
      <div class="session-media" style="background:${coverBg(s0.coverColor)}">
        <div class="pattern"></div>
        ${icon(s0.coverIcon || 'video', 'glyph')}
        <span class="live-tag"><i></i> ${s0.status === 'live' ? 'مباشر' : 'مجدولة'}</span>
        <span class="play">${icon('play')}</span>
      </div>
      <h4>${esc(s0.title)}</h4>
      <div class="session-meta">
        <span class="mini" style="background:#0F6B4F">${esc(initials(s0.teacher || 'GigZ'))}</span>
        ${esc(s0.teacher || 'GigZ')}
      </div>
      <div class="session-when">${icon('clock')} ${esc(fmtDateTime(s0.startsAt))}</div>
      <button class="btn-purple" data-action="join" data-id="${s0.id}">${icon('play')} الانضمام للحصة</button>
    </div>` : `<div class="empty">${icon('video')} مفيش حصص قادمة دلوقتي</div>`}
  </div>`;

  const level = `<div class="card">
    <div class="card-head"><h3>${icon('star')} مستواك الدراسي</h3></div>
    <div class="level-body">
      <div class="donut">${donutSvg(d.level.overall)}<div class="val">${d.level.overall}%<small>${esc(d.level.label)}</small></div></div>
      <div class="level-list">
        ${d.level.subjects.map((s) => `<div class="row">
          <span>${esc(s.name)}</span>
          <span class="delta ${s.delta >= 0 ? 'up' : 'down'}">${s.delta >= 0 ? '+' : ''}${s.delta}%</span>
        </div>`).join('') || '<div class="row"><span>لسه مفيش درجات</span></div>'}
      </div>
    </div>
    <div class="level-banner">${icon('sparkles')} أداء رائع يا بطل!</div>
  </div>`;

  const parent = `<div class="card parent-card">
    <div class="art"><img src="img/parent.svg" alt="" style="width:100%;height:100%;object-fit:cover"></div>
    <div class="body">
      <h4>تابع تقدم ابنك بسهولة</h4>
      <p>مع تقارير مفصلة وتنبيهات ذكية</p>
      <a class="link" href="#/plans">اكتشف المزيد ${icon('chevronLeft')}</a>
    </div>
  </div>`;

  const suggested = `<div class="card">
    <div class="card-head">
      <h3>${icon('bulb')} كورسات مقترحة لك</h3>
      <a class="link" href="#/courses">عرض الكل ${icon('chevronLeft')}</a>
    </div>
    <div class="course-row">${d.suggested.map(courseMini).join('')}</div>
  </div>`;

  const qs = d.quickStats;
  const stats = `<div class="card">
    <div class="card-head"><h3>${icon('chart')} إحصائيات سريعة</h3></div>
    <div class="stat-row">
      <div class="stat"><div class="si" style="background:linear-gradient(150deg,#12795A,#0F6B4F)">${icon('users')}</div>
        <b>${fmtNum(qs.students)}</b><small>طالب نشط</small></div>
      <div class="stat"><div class="si" style="background:linear-gradient(150deg,#3ee0c9,#0fa998)">${icon('user')}</div>
        <b>${fmtNum(qs.teachers)}</b><small>مدرس معتمد</small></div>
      <div class="stat"><div class="si" style="background:linear-gradient(150deg,#ffc078,#f59e0b)">${icon('book')}</div>
        <b>${fmtNum(qs.courses)}</b><small>كورس متاح</small></div>
    </div>
    ${sparkSvg(qs.series)}
  </div>`;

  const plans = `<div class="card plans-card">
    ${icon('crown', 'crown')}
    <h3>خطط اشتراك مميزة</h3>
    <p>مزايا أكثر .. تجربة أفضل</p>
    <a class="btn-yellow" href="#/plans">تعرف على الخطط ${icon('arrowLeft')}</a>
  </div>`;

  return `<div style="display:flex;flex-direction:column;gap:14px">
    ${hero}${quick}${shelvesHtml}
    <div class="grid-a">${assistant}${upcoming}${level}${parent}</div>
    <div class="grid-b">${suggested}${stats}${plans}</div>
  </div>`;
}

/* ------------------------- الكورسات ------------------------- */
async function viewCourses(_id, params) {
  const q = (params && params.get('q')) || '';
  const subject = (params && params.get('subject')) || '';
  const data = await api('/api/courses');
  state.catalog = data.courses;
  if (!state.subjects.length) state.subjects = (await api('/api/subjects')).subjects;

  const chips = `<button class="chip-btn ${!subject ? 'active' : ''}" data-filter-subject="">كل المواد</button>` +
    state.subjects.map((s) => `<button class="chip-btn ${subject === s.slug ? 'active' : ''}" data-filter-subject="${s.slug}">${esc(s.name)}</button>`).join('');

  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head">
      <div><h2>الكورسات</h2><p>كل الكورسات المتاحة على GigZ — اختار مادتك وابدأ.</p></div>
      <label class="search" style="max-width:320px">${icon('search')}
        <input id="courseSearch" placeholder="ابحث بالاسم أو المدرس…" value="${esc(q)}">
      </label>
    </div>
    <div class="filters" id="subjectChips">${chips}</div>
    <div class="cards-grid" id="courseGrid">${data.courses.map(courseBig).join('')}</div>
  </div>`;
}

function renderCourseGrid() {
  const grid = $('#courseGrid');
  if (!grid) return;
  const q = ($('#courseSearch')?.value || '').trim().toLowerCase();
  const active = $('#subjectChips .chip-btn.active')?.dataset.filterSubject || '';
  const list = state.catalog.filter((c) => {
    const okSubject = !active || (c.subject || '') === (state.subjects.find((s) => s.slug === active)?.name || '');
    const okQ = !q || [c.title, c.teacher, c.subject].join(' ').toLowerCase().includes(q);
    return okSubject && okQ;
  });
  grid.innerHTML = list.length ? list.map(courseBig).join('')
    : `<div class="empty" style="grid-column:1/-1">${icon('search')} مفيش كورس مطابق للبحث</div>`;
}

/* ------------------------- تفاصيل كورس ------------------------- */
async function viewCourse(id) {
  const d = await api(`/api/courses/${id}`);
  const c = d.course;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <a class="link" href="#/courses" style="font-size:12px;color:#6f7f9c">${icon('chevronLeft')} رجوع للكورسات</a>
    <div class="card" style="padding:0;overflow:hidden">
      <div class="cover" style="background:${coverStyle(c)};height:190px;display:grid;place-items:center;position:relative">
        <div class="pattern" style="${hasImg(c) ? 'opacity:.08' : ''}"></div>
        ${hasImg(c) ? '' : icon(c.coverIcon || 'book', 'glyph')}
        <span style="position:absolute;top:14px;right:16px" class="pill ${c.isFree ? 'green' : 'amber'}">${c.isFree ? 'مجاني' : fmtMoney(c.price)}</span>
      </div>
      <div style="padding:16px 18px">
        <div style="display:flex;justify-content:space-between;gap:14px;flex-wrap:wrap;align-items:flex-start">
          <div style="flex:1;min-width:240px">
            <h2 style="font-size:21px;font-weight:800;margin-bottom:4px">${esc(c.title)}</h2>
            <div style="font-size:12px;color:#6f7f9c">${esc(c.subject)} • ${esc(c.level)} • ${c.lessons} درس • ${c.hours} ساعة</div>
            <p style="font-size:13px;color:#3d4d6d;margin-top:10px;line-height:1.8">${esc(c.description)}</p>
            <div style="display:flex;gap:14px;margin-top:12px;font-size:12px;color:#6f7f9c">
              <span class="stars">${icon('star')} ${c.rating}</span>
              <span>${fmtNum(c.students)} طالب</span>
              <span>${esc(d.teacher?.name || '')}</span>
            </div>
          </div>
          <div style="min-width:200px;display:flex;flex-direction:column;gap:8px">
            ${c.enrolled
              ? `<div class="pill green" style="text-align:center;padding:6px">مسجل بالفعل • ${d.progress}%</div>
                 <div class="progress"><i style="width:${d.progress}%"></i></div>
                 <a class="btn" href="#/sessions">${icon('video')} الحصص القادمة</a>`
              : `<button class="btn" data-action="enroll" data-id="${c.id}">${icon('plus')} سجّل في الكورس</button>`}
            <a class="btn ghost" href="#/teachers">${icon('users')} تعرف على المدرس</a>
          </div>
        </div>
      </div>
    </div>

    <div class="card">
      <div class="card-head"><h3>${icon('book')} محتوى الكورس</h3><span class="link">${c.lessonsList.length} درس</span></div>
      <div style="display:flex;flex-direction:column">
        ${c.lessonsList.map((l, i) => `<div style="display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid #F6F6F3">
          <span style="width:26px;height:26px;border-radius:8px;background:#EEF4F1;color:#0F6B4F;display:grid;place-items:center;font-size:11px;font-weight:800">${i + 1}</span>
          <div style="flex:1"><div style="font-size:12.5px;font-weight:700">${esc(l.title)}</div>
            <div style="font-size:10.5px;color:#6f7f9c">${l.duration_min} دقيقة ${l.is_free_preview ? '• معاينة مجانية' : ''}</div></div>
          <button class="btn ghost small" data-action="lesson" data-title="${esc(l.title)}">${icon('play')} مشاهدة</button>
        </div>`).join('')}
      </div>
    </div>

    ${d.teacher ? `<div class="card">
      <div class="card-head"><h3>${icon('user')} المدرس</h3></div>
      <div style="display:flex;gap:12px;align-items:center">
        <div class="avatar" style="background:${coverBg(d.teacher.color)}">${esc(initials(d.teacher.name))}</div>
        <div style="flex:1">
          <div style="font-size:14px;font-weight:800">${esc(d.teacher.name)}</div>
          <div style="font-size:11.5px;color:#6f7f9c">${esc(d.teacher.headline)}</div>
          <div style="font-size:11.5px;color:#6f7f9c;margin-top:4px">${esc(d.teacher.bio)}</div>
        </div>
        <div style="text-align:center"><b style="font-size:16px">${d.teacher.rating}</b><div style="font-size:10px;color:#6f7f9c">تقييم</div></div>
      </div>
    </div>` : ''}
  </div>`;
}

/* ------------------------- الحصص ------------------------- */
async function viewSessions() {
  const d = await api('/api/sessions?scope=all');
  const rows = d.sessions.map((s) => `<div class="session-item">
    <div class="thumb" style="background:${coverBg(s.coverColor)}">${icon(s.coverIcon || 'video')}</div>
    <div class="info">
      <h4>${esc(s.title)}</h4>
      <small>${esc(s.course || '')} • ${esc(s.teacher || '')} • ${esc(fmtDateTime(s.startsAt))} • ${s.durationMin} دقيقة</small>
    </div>
    <span class="pill ${s.status === 'live' ? 'red' : s.status === 'ended' ? 'gray' : 'blue'}">${s.status === 'live' ? 'مباشر الآن' : s.status === 'ended' ? 'انتهت' : 'قادمة'}</span>
    ${s.status !== 'ended' ? `<button class="btn small" data-action="join" data-id="${s.id}">${icon('play')} انضم</button>` : ''}
  </div>`).join('');
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>الحصص المباشرة</h2><p>حصصك القادمة والسابقة مع المدرسين.</p></div></div>
    <div class="session-list">${rows || `<div class="empty">${icon('video')} مفيش حصص</div>`}</div>
  </div>`;
}

/* ------------------------- الواجبات ------------------------- */
async function viewAssignments() {
  const d = await api('/api/assignments');
  const teacherView = state.user.role !== 'student';
  const rows = d.assignments.map((a) => {
    const overdue = new Date(a.dueAt) < new Date() && !a.submission;
    const pill = a.submission
      ? (a.submission.status === 'graded' ? `<span class="pill green">مصحح • ${a.submission.score}/${a.points}</span>` : '<span class="pill amber">تم التسليم</span>')
      : (overdue ? '<span class="pill red">متأخر</span>' : '<span class="pill blue">لم يُسلّم</span>');
    return `<div class="card" style="display:flex;flex-direction:column;gap:6px">
      <div style="display:flex;justify-content:space-between;gap:10px;align-items:flex-start">
        <div>
          <h4 style="font-size:14px;font-weight:800">${esc(a.title)}</h4>
          <small style="font-size:11px;color:#6f7f9c">${esc(a.course)} • التسليم ${esc(fmtDay(a.dueAt))} • ${a.points} درجة</small>
        </div>
        ${pill}
      </div>
      ${a.description ? `<p style="font-size:12px;color:#3d4d6d">${esc(a.description)}</p>` : ''}
      ${a.submission?.feedback ? `<div class="pill gray" style="padding:6px 8px">ملاحظة المدرس: ${esc(a.submission.feedback)}</div>` : ''}
      <div style="display:flex;gap:8px;margin-top:4px">
        ${teacherView
          ? `<span class="pill gray">${a.submissions ?? 0} تسليم</span>`
          : `<button class="btn small ${a.submission ? 'ghost' : ''}" data-action="submit-assignment" data-id="${a.id}" data-title="${esc(a.title)}">${a.submission ? 'تعديل الحل' : 'تسليم الواجب'}</button>`}
      </div>
    </div>`;
  }).join('');
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>${teacherView ? 'واجبات الكورسات' : 'واجباتي'}</h2><p>${teacherView ? 'الواجبات وتسليمات الطلاب.' : 'كل الواجبات المطلوبة منك ومواعيد تسليمها.'}</p></div></div>
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:12px">${rows || `<div class="empty">${icon('clipboard')} مفيش واجبات</div>`}</div>
  </div>`;
}

/* ------------------------- الدرجات ------------------------- */
async function viewGrades() {
  const d = await api('/api/grades');
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>${d.child ? 'درجات ' + esc((d.child.name || '').split(' ')[0]) : 'درجاتي'}</h2><p>${d.child ? 'نتائج ' + esc((d.child.name || '').split(' ')[0]) + ' في كل مادة.' : 'نتائجك ومستواك في كل مادة.'}</p></div></div>
    <div style="display:grid;grid-template-columns:280px minmax(0,1fr);gap:14px">
      <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:6px;justify-content:center">
        <div class="donut">${donutSvg(d.overall)}<div class="val">${d.overall}%<small>المتوسط العام</small></div></div>
        <div class="level-banner" style="margin-top:6px">${icon('trophy')} استمر على نفس المستوى</div>
      </div>
      <div class="card">
        <div class="card-head"><h3>${icon('chart')} التفاصيل</h3></div>
        <table class="table">
          <thead><tr><th>المادة</th><th>الترم</th><th>الدرجة</th><th>التغير</th></tr></thead>
          <tbody>${d.grades.map((g) => `<tr>
            <td><span style="display:inline-flex;align-items:center;gap:6px"><i style="width:8px;height:8px;border-radius:50%;background:${g.color};display:inline-block"></i>${esc(g.subject)}</span></td>
            <td>${esc(g.term)}</td>
            <td><b>${g.score}</b> / ${g.max}</td>
            <td><span class="delta ${g.delta >= 0 ? 'up' : 'down'}">${g.delta >= 0 ? '+' : ''}${g.delta}%</span></td>
          </tr>`).join('') || '<tr><td colspan="4" class="empty">مفيش درجات مسجلة</td></tr>'}</tbody>
        </table>
      </div>
    </div>
  </div>`;
}

/* ------------------------- المدرسين ------------------------- */
async function viewTeachers() {
  const d = await api('/api/teachers');
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>المدرسين</h2><p>نخبة من مدرسي مصر في كل المواد.</p></div></div>
    <div class="cards-grid">
      ${d.teachers.map((t) => `<div class="card" style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;gap:10px;align-items:center">
          <div class="avatar" style="background:${coverBg(t.color)}">${esc(initials(t.name))}</div>
          <div style="flex:1;min-width:0">
            <div style="font-size:13.5px;font-weight:800">${esc(t.name)}</div>
            <div style="font-size:10.5px;color:#6f7f9c">${esc(t.subject || '')}</div>
          </div>
          <span class="stars" style="font-size:11px">${icon('star')} ${t.rating}</span>
        </div>
        <p style="font-size:11.5px;color:#4a5a7a;line-height:1.7">${esc(t.headline)}</p>
        <div style="display:flex;gap:10px;font-size:10.5px;color:#6f7f9c">
          <span>${icon('users')} ${fmtNum(t.students)} طالب</span>
          <span>${icon('video')} ${t.sessions} حصة</span>
        </div>
      </div>`).join('')}
    </div>
  </div>`;
}

/* ------------------------- الخطط ------------------------- */
async function viewPlans() {
  const d = await api('/api/plans');
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>خطط الاشتراك</h2><p>اختار الخطة اللي تناسبك — تقدر تلغي في أي وقت.</p></div></div>
    <div class="plan-grid">
      ${d.plans.map((p) => `<div class="plan ${p.featured ? 'featured' : ''}">
        ${p.featured ? '<span class="tagtop">الأكثر اختيارًا</span>' : ''}
        <h3 style="font-size:16px;font-weight:800">${esc(p.name)}</h3>
        <div class="price">${p.price.toLocaleString('en-US')} <small>ج.م / ${esc(p.period)}</small></div>
        <ul>${p.features.map((f) => `<li>${icon('check')} ${esc(f)}</li>`).join('')}</ul>
        <button class="btn ${p.featured ? '' : 'ghost'}" data-action="subscribe" data-id="${p.id}" data-name="${esc(p.name)}" data-price="${p.price}">اشترك الآن</button>
      </div>`).join('')}
    </div>
    <div class="card" style="font-size:11.5px;color:#6f7f9c">${icon('info')} الاشتراك بيتفعّل على حسابك فورًا.</div>
  </div>`;
}

/* ------------------------- الملف الشخصي ------------------------- */
async function viewProfile() {
  const u = state.user;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>ملفي الشخصي</h2><p>بياناتك الأساسية.</p></div></div>
    <div class="card" style="display:flex;gap:16px;align-items:center;flex-wrap:wrap">
      <div class="avatar" style="width:64px;height:64px;font-size:22px;background:${coverBg('blue')}">${esc(initials(u.name))}</div>
      <div style="flex:1;min-width:200px">
        <div style="font-size:18px;font-weight:800">${esc(u.name)}</div>
        <div style="font-size:12px;color:#6f7f9c">${esc(u.email)} • ${u.role === 'student' ? 'طالب' : u.role === 'teacher' ? 'مدرس' : u.role === 'parent' ? 'ولي أمر' : 'أدمن'}</div>
      </div>
      <a class="btn ghost" href="#/settings">${icon('settings')} الإعدادات</a>
    </div>
    <div class="card">
      <div class="card-head"><h3>${icon('edit')} تعديل البيانات</h3></div>
      <form data-form="profile" class="form-grid">
        <div class="field"><label>الاسم</label><input name="name" value="${esc(u.name)}" required></div>
        <div class="field"><label>رقم الموبايل</label><input name="phone" value="${esc(u.phone || '')}" placeholder="+20…"></div>
        <div class="field"><label>المرحلة</label><input name="stage" value="${esc(u.stage || '')}" placeholder="الثانوية العامة"></div>
        <div class="field"><label>الصف</label><input name="grade" value="${esc(u.grade || '')}" placeholder="الثالث الثانوي"></div>
        <div style="grid-column:1/-1"><button class="btn" type="submit">${icon('check')} حفظ التعديلات</button></div>
      </form>
    </div>
  </div>`;
}

/* ------------------------- الإعدادات ------------------------- */
async function viewSettings() {
  const u = state.user;
  const s = u.settings || {};
  const sw = (key, label, desc) => `<div class="switch">
      <div><div style="font-weight:700">${label}</div><div style="font-size:11px;color:#6f7f9c">${desc}</div></div>
      <button class="toggle ${s[key] ? 'on' : ''}" data-action="toggle-setting" data-key="${key}" aria-label="${label}"></button>
    </div>`;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>الإعدادات</h2><p>تحكم في حسابك وتنبيهاتك.</p></div></div>
    <div class="card">
      <div class="card-head"><h3>${icon('bell')} التنبيهات</h3></div>
      ${sw('notifAssignments', 'تنبيهات الواجبات', 'إشعار عند إضافة واجب جديد')}
      ${sw('notifSessions', 'تنبيهات الحصص', 'تنبيه قبل بدء الحصة بساعة')}
      ${sw('notifParent', 'تقرير ولي الأمر', 'إرسال تقرير أسبوعي لولي الأمر')}
    </div>
    <div class="card">
      <div class="card-head"><h3>${icon('lock')} كلمة المرور</h3></div>
      <form data-form="password" class="form-grid">
        <div class="field"><label>كلمة المرور الحالية</label><input type="password" name="current" required></div>
        <div class="field"><label>كلمة المرور الجديدة</label><input type="password" name="next" required minlength="8"></div>
        <div style="grid-column:1/-1"><button class="btn" type="submit">${icon('lock')} تحديث كلمة المرور</button></div>
      </form>
    </div>
    <div class="card" style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap">
      <div><div style="font-weight:800">تسجيل الخروج</div><div style="font-size:11.5px;color:#6f7f9c">هترجع لصفحة الدخول.</div></div>
      <button class="btn danger" data-action="logout">${icon('logout')} خروج</button>
    </div>
  </div>`;
}

/* ------------------------- إدارة (مدرس/أدمن) ------------------------- */
async function viewManage() {
  const [stats, courses, subjects] = await Promise.all([
    api('/api/manage/stats'), api('/api/manage/courses'), state.subjects.length ? { subjects: state.subjects } : api('/api/subjects'),
  ]);
  state.subjects = subjects.subjects;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head">
      <div><h2>لوحة الإدارة</h2><p>إدارة الكورسات ومتابعة أرقام المنصة.</p></div>
      <button class="btn" data-action="new-course">${icon('plus')} كورس جديد</button>
    </div>
    <div class="quick" style="grid-template-columns:repeat(4,minmax(0,1fr))">
      ${[['users', 'المستخدمون', stats.users, '#EEF4F1'], ['user', 'الطلاب', stats.students, '#e6f8ee'], ['book', 'الكورسات', stats.courses, '#fff6e0'], ['wallet', 'الإيرادات', stats.revenue + ' ج.م', '#f3ecff']]
        .map(([ic, label, val, bg]) => `<div class="qtile" style="align-items:flex-start;text-align:right">
          <span class="qi" style="background:${bg};color:#0F6B4F">${icon(ic)}</span>
          <div><b style="font-size:18px">${val}</b><div style="font-size:10.5px;color:#6f7f9c">${label}</div></div>
        </div>`).join('')}
    </div>
    <div class="card">
      <div class="card-head"><h3>${icon('book')} الكورسات</h3><span class="link">${courses.courses.length} كورس</span></div>
      <table class="table">
        <thead><tr><th>الكورس</th><th>المادة</th><th>السعر</th><th>الطلاب</th><th>الحالة</th><th></th></tr></thead>
        <tbody>${courses.courses.map((c) => `<tr>
          <td><b>${esc(c.title)}</b><div style="font-size:10.5px;color:#6f7f9c">${esc(c.teacher || '')}</div></td>
          <td>${esc(c.subject)}</td>
          <td>${fmtMoney(c.price)}</td>
          <td>${fmtNum(c.students)}</td>
          <td><span class="pill green">منشور</span></td>
          <td style="text-align:left"><button class="btn danger small" data-action="delete-course" data-id="${c.id}" data-title="${esc(c.title)}">${icon('trash')}</button></td>
        </tr>`).join('')}</tbody>
      </table>
    </div>
  </div>`;
}

/* ==========================================================
   شعلة (نافذة محادثة)
   ========================================================== */
function openAssistant(seed) {
  const wrap = openModal(`<div class="modal" style="width:min(560px,100%)">
    <div style="display:flex;align-items:center;gap:10px;margin-bottom:12px">
      <img src="img/bot.svg" alt="" style="width:38px">
      <div><h3 style="margin:0">شعلة</h3><p style="margin:0">اسألني عن كورس، مدرس، سعر، امتحان، درجة، أو موعد</p></div>
    </div>
    <div class="chat" id="chatBox"></div>
    <form class="chat-input" data-form="chat">
      <input name="message" placeholder="اكتب سؤالك…" autocomplete="off" required>
      <button class="btn" type="submit">${icon('send')} إرسال</button>
    </form>
  </div>`);

  const box = $('#chatBox', wrap);
  const add = (role, html) => {
    const el = document.createElement('div');
    el.className = 'bubble ' + role;
    el.innerHTML = html;
    box.appendChild(el);
    box.scrollTop = box.scrollHeight;
    return el;
  };

  add('bot', 'أنا شعلة اسألني: «كورسات رياضيات بكام؟» أو «امتحاناتي الجاية إيه؟» أو «درجاتي».');

  async function send(text) {
    if (!text.trim()) return;
    add('user', esc(text));
    const el = add('bot', 'بفكر…');
    try {
      const d = await api('/api/assistant', { method: 'POST', body: { message: text } });
      el.innerHTML = esc(d.reply) + renderAssistantExtra(d);
      if (d.kind === 'quiz') bindQuiz(el, d.quiz);
      box.scrollTop = box.scrollHeight;
    } catch (err) {
      el.textContent = err.message;
    }
  }

  wrap.querySelector('[data-form="chat"]').addEventListener('submit', (e) => {
    e.preventDefault();
    const input = e.target.message;
    const v = input.value;
    input.value = '';
    if (window.sfx) window.sfx('msg');
    send(v);
  });

  if (seed) send(seed);
}

function renderAssistantExtra(d) {
  if (d.kind === 'quiz' && d.quiz) {
    return `<div style="margin-top:8px">${d.quiz.choices.map((c, i) => `<button class="quiz-choice" data-i="${i}">${esc(c)}</button>`).join('')}</div>
      <div class="quiz-exp" style="display:none;margin-top:8px;font-size:11.5px;color:#128a4a"></div>`;
  }
  if (Array.isArray(d.items) && d.items.length) {
    return `<ul>${d.items.map((i) => `<li><b>${esc(i.title)}</b>${i.meta ? ` — ${esc(i.meta)}` : ''}${i.day ? ` — ${esc(i.day)}` : ''}</li>`).join('')}</ul>`;
  }
  return '';
}

function bindQuiz(root, quiz) {
  $$('.quiz-choice', root).forEach((b) => {
    b.addEventListener('click', () => {
      const i = Number(b.dataset.i);
      $$('.quiz-choice', root).forEach((x) => x.classList.remove('ok', 'no'));
      if (i === quiz.answerIndex) b.classList.add('ok'); else b.classList.add('no');
      if (window.sfx) window.sfx(i === quiz.answerIndex ? 'ok' : 'err');
      const exp = $('.quiz-exp', root);
      exp.style.display = 'block';
      exp.textContent = (i === quiz.answerIndex ? 'إجابة صحيحة ' : 'الإجابة الصح: ' + quiz.choices[quiz.answerIndex] + ' — ') + quiz.explanation;
    });
  });
}

/* ==========================================================
   الأحداث
   ========================================================== */
const ACTIONS = {
  async join(el) {
    const d = await api(`/api/sessions/${el.dataset.id}/join`, { method: 'POST' });
    openModal(`<div class="modal">
      <h3>${esc(d.title)}</h3>
      <p>${esc(fmtDateTime(d.startsAt))}</p>
      <div class="pill blue" style="padding:8px 10px;word-break:break-all">${esc(d.joinUrl)}</div>
      <div class="modal-actions">
        <a class="btn" href="${esc(d.joinUrl)}" target="_blank" rel="noopener">${icon('video')} افتح الحصة</a>
        <button class="btn ghost" data-close="1" onclick="document.getElementById('modalRoot').innerHTML=''">إغلاق</button>
      </div>
      <p style="margin-top:10px;font-size:11px">اربطه بزووم أو Google Meet من إعدادات المدرس.</p>
    </div>`);
  },

  async enroll(el) {
    await api(`/api/courses/${el.dataset.id}/enroll`, { method: 'POST' });
    toast('تم تسجيلك في الكورس', 'ok');
    render();
  },

  async 'submit-assignment'(el) {
    const id = el.dataset.id;
    const wrap = openModal(`<div class="modal">
      <h3>${esc(el.dataset.title)}</h3>
      <p>اكتب حلّك أو الصق رابط الملف.</p>
      <form data-form="submission" data-id="${id}">
        <div class="field"><textarea name="content" placeholder="حلّك هنا…" required></textarea></div>
        <div class="modal-actions">
          <button class="btn" type="submit">${icon('upload')} تسليم</button>
          <button class="btn ghost" type="button" data-close="1" onclick="document.getElementById('modalRoot').innerHTML=''">إلغاء</button>
        </div>
      </form>
    </div>`);
    wrap.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      await api(`/api/assignments/${id}/submit`, { method: 'POST', body: { content: e.target.content.value } });
      closeModal();
      toast('تم تسليم الواجب', 'ok');
      render();
    });
  },

  async subscribe(el) {
    const price = Number(el.dataset.price);
    const wrap = openModal(`<div class="modal">
      <h3>اشتراك «${esc(el.dataset.name)}»</h3>
      <p>الإجمالي: ${price.toLocaleString('en-US')} ج.م.</p>
      <div class="modal-actions">
        <button class="btn" id="confirmSub">${icon('check')} تأكيد الاشتراك</button>
        <button class="btn ghost" data-close="1" onclick="document.getElementById('modalRoot').innerHTML=''">إلغاء</button>
      </div>
    </div>`);
    wrap.querySelector('#confirmSub').addEventListener('click', async () => {
      await api(`/api/plans/${el.dataset.id}/subscribe`, { method: 'POST' });
      closeModal();
      toast('تم تفعيل الاشتراك', 'ok');
    });
  },

  assistant(el) { openAssistant(el.dataset.msg || ''); },

  async 'toggle-setting'(el) {
    const key = el.dataset.key;
    const settings = { ...(state.user.settings || {}) };
    settings[key] = !settings[key];
    const d = await api('/api/me', { method: 'PATCH', body: { settings } });
    state.user = d.user;
    el.classList.toggle('on', !!settings[key]);
  },

  async 'read-all'() {
    await api('/api/notifications/read-all', { method: 'POST' });
    refreshBell();
  },

  async logout() {
    await api('/api/auth/logout', { method: 'POST' });
    location.replace('index.html');
  },

  lesson(el) {
    const title = el.dataset.title || 'الدرس';
    const key = 'gz_pos_' + title;
    let pos = 0;
    try { pos = Number(localStorage.getItem(key) || 0); } catch {}
    openModal(`<div class="modal lesson-modal">
      <div class="lm-head">
        <h3>${esc(title)}</h3>
        <button class="icon-btn" data-close="1" aria-label="إغلاق">${icon('x')}</button>
      </div>
      <div class="lm-stage">
        <video id="lessonVideo" controls playsinline preload="metadata"
          src="media/sample.mp4"></video>
      </div>
      <div class="lm-bar">
        <span class="lm-lbl">${icon('play')} سرعة التشغيل</span>
        <div class="lm-chips">
          ${[0.75, 1, 1.25, 1.5, 2].map((sp) => `<button class="lm-chip${sp === 1 ? ' on' : ''}" data-speed="${sp}">${sp}×</button>`).join('')}
        </div>
        <span class="lm-resume" id="lmResume">${pos > 5 ? 'هنكمل من ' + Math.floor(pos / 60) + ':' + String(pos % 60).padStart(2, '0') : ''}</span>
      </div>
    </div>`);
    const v = document.getElementById('lessonVideo');
    if (!v) return;
    v.addEventListener('loadedmetadata', () => { if (pos > 5 && pos < v.duration - 5) v.currentTime = pos; });
    let t = null;
    v.addEventListener('timeupdate', () => {
      if (t) return;
      t = setTimeout(() => { t = null; try { localStorage.setItem(key, String(Math.floor(v.currentTime))); } catch {} }, 2000);
    });
    document.querySelectorAll('.lm-chip').forEach((b) => b.addEventListener('click', () => {
      v.playbackRate = Number(b.dataset.speed);
      document.querySelectorAll('.lm-chip').forEach((x) => x.classList.toggle('on', x === b));
    }));
  },

  async 'new-course'() {
    if (!state.subjects || !state.subjects.length) state.subjects = (await api('/api/subjects')).subjects;
    const subs = state.subjects.map((s) => `<option value="${s.id}">${esc(s.name)}</option>`).join('');
    const wrap = openModal(`<div class="modal">
      <h3>كورس جديد</h3>
      <form data-form="course" class="form-grid">
        <div class="field" style="grid-column:1/-1"><label>عنوان الكورس</label><input name="title" required></div>
        <div class="field"><label>المادة</label><select name="subjectId">${subs}</select></div>
        <div class="field"><label>السعر (ج.م)</label><input name="price" type="number" min="0" value="0"></div>
        <div class="field"><label>الصف / المستوى</label><input name="level" placeholder="الثانوية العامة"></div>
        <div class="field"><label>عدد الدروس</label><input name="lessons" type="number" min="0" value="10"></div>
        <div class="field" style="grid-column:1/-1"><label>الوصف</label><textarea name="description"></textarea></div>
        <div style="grid-column:1/-1" class="modal-actions">
          <button class="btn" type="submit">${icon('plus')} إنشاء</button>
          <button class="btn ghost" type="button" data-close="1" onclick="document.getElementById('modalRoot').innerHTML=''">إلغاء</button>
        </div>
      </form>
    </div>`);
    wrap.querySelector('form').addEventListener('submit', async (e) => {
      e.preventDefault();
      const f = e.target;
      await api('/api/manage/courses', { method: 'POST', body: {
        title: f.title.value, subjectId: Number(f.subjectId.value), price: Number(f.price.value),
        level: f.level.value, lessons: Number(f.lessons.value), description: f.description.value,
      } });
      closeModal();
      toast('تم إنشاء الكورس', 'ok');
      render();
    });
  },

  async 'delete-course'(el) {
    if (!confirm(`حذف «${el.dataset.title}»؟`)) return;
    await api(`/api/manage/courses/${el.dataset.id}`, { method: 'DELETE' });
    toast('تم حذف الكورس', 'ok');
    render();
  },
};

document.addEventListener('click', async (e) => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const fn = ACTIONS[el.dataset.action];
  if (!fn) return;
  e.preventDefault();
  try { await fn(el); } catch (err) { toast(err.message, 'err'); }
});

document.addEventListener('submit', async (e) => {
  const form = e.target.closest('[data-form]');
  if (!form) return;
  const kind = form.dataset.form;
  if (kind === 'assistant') {
    e.preventDefault();
    const v = form.message.value.trim();
    if (v) { form.message.value = ''; openAssistant(v); }
    return;
  }
  if (kind === 'profile') {
    e.preventDefault();
    const d = await api('/api/me', { method: 'PATCH', body: {
      name: form.name.value, phone: form.phone.value, stage: form.stage.value, grade: form.grade.value,
    } }).catch((err) => { toast(err.message, 'err'); return null; });
    if (d) { state.user = d.user; paintUser(); toast('تم حفظ البيانات', 'ok'); }
    return;
  }
  if (kind === 'password') {
    e.preventDefault();
    try {
      await api('/api/me/password', { method: 'POST', body: { current: form.current.value, next: form.next.value } });
      form.reset();
      toast('تم تحديث كلمة المرور', 'ok');
    } catch (err) { toast(err.message, 'err'); }
  }
});

/* بحث الكورسات */
document.addEventListener('input', (e) => {
  if (e.target.id === 'courseSearch') renderCourseGrid();
});

document.addEventListener('click', (e) => {
  const chip = e.target.closest('[data-filter-subject]');
  if (chip) {
    $$('#subjectChips .chip-btn').forEach((b) => b.classList.toggle('active', b === chip));
    renderCourseGrid();
  }
});

/* البحث العام */
$('#globalSearch')?.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    const box = document.getElementById('gsResults');
    if (box) box.remove();
    location.hash = `#/courses?q=${encodeURIComponent(e.target.value.trim())}`;
  }
});

/* بحث فوري من الهيدر */
(function () {
  const input = $('#globalSearch');
  if (!input) return;
  let box = null, timer = null, seq = 0;
  const close = () => { if (box) { box.remove(); box = null; } };
  const esc2 = (t) => String(t == null ? '' : t).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const render = (d, q) => {
    close();
    const rows = [];
    (d.courses || []).forEach((c) => rows.push(
      `<a class="gs-row" href="#/course/${c.id}"><span class="gs-ic">${icon('book')}</span><span class="gs-txt"><b>${esc2(c.title)}</b><small>${esc2(c.subject || '')}${c.teacher ? ' · ' + esc2(c.teacher) : ''}</small></span><span class="gs-tag">كورس</span></a>`));
    (d.teachers || []).forEach((t) => rows.push(
      `<a class="gs-row" href="#/teachers"><span class="gs-ic">${icon('user')}</span><span class="gs-txt"><b>${esc2(t.name)}</b><small>${esc2(t.headline || '')}</small></span><span class="gs-tag">مدرس</span></a>`));
    if (!rows.length) return;
    box = document.createElement('div');
    box.id = 'gsResults';
    box.className = 'gs-results';
    box.innerHTML = rows.join('');
    const wrap = input.closest('.search') || input.parentNode;
    wrap.style.position = 'relative';
    wrap.appendChild(box);
    box.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => { input.value = ''; close(); }));
  };
  input.setAttribute('autocomplete', 'off');
  input.addEventListener('input', () => {
    const q = input.value.trim();
    clearTimeout(timer);
    if (q.length < 2) { close(); return; }
    timer = setTimeout(async () => {
      const mine = ++seq;
      try {
        const d = await api('/api/search?q=' + encodeURIComponent(q));
        if (mine === seq) render(d, q);
      } catch { close(); }
    }, 220);
  });
  document.addEventListener('click', (e) => { if (box && !box.contains(e.target) && e.target !== input) close(); });

/* أسهم الرفوف */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-shelf-scroll]');
  if (!b) return;
  const row = document.getElementById(b.dataset.shelfTarget);
  if (row) row.scrollBy({ left: Number(b.dataset.shelfScroll || 260), behavior: 'smooth' });
});
})();

/* الإشعارات */
$('#bellBtn')?.addEventListener('click', async () => {
  const d = await api('/api/notifications');
  openModal(`<div class="modal">
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px">
      <h3 style="margin:0">الإشعارات</h3>
      <button class="btn ghost small" data-action="read-all">${icon('check')} تعليم الكل كمقروء</button>
    </div>
    ${d.notifications.map((n) => `<div style="display:flex;gap:8px;padding:9px 0;border-bottom:1px solid #F6F6F3">
      <span style="width:7px;height:7px;border-radius:50%;margin-top:7px;background:${n.is_read ? '#dbe3f1' : '#0F6B4F'}"></span>
      <div><div style="font-size:12.5px;font-weight:700">${esc((window.gzIsEn && window.gzIsEn() && n.title_en) ? n.title_en : n.title)}</div>
      <div style="font-size:11px;color:#6f7f9c">${esc((window.gzIsEn && window.gzIsEn() && n.body_en) ? n.body_en : n.body)}</div></div>
    </div>`).join('') || '<div class="empty">مفيش إشعارات</div>'}
  </div>`);
  await api('/api/notifications/read-all', { method: 'POST' }).catch(() => {});
  refreshBell();
});

async function refreshBell() {
  try {
    const d = await api('/api/dashboard');
    const dot = $('#bellDot');
    if (!dot) return;
    dot.hidden = !d.notifications.unread;
    dot.textContent = d.notifications.unread;
  } catch { /* تجاهل */ }
}

/* ==========================================================
   التوجيه
   ========================================================== */
function parseHash() {
  const raw = location.hash.replace(/^#/, '') || '/';
  const [path, qs] = raw.split('?');
  return { path: path || '/', params: new URLSearchParams(qs || '') };
}

const VIEWS = {
  '/': viewDashboard,
  '/courses': viewCourses,
  '/sessions': viewSessions,
  '/assignments': viewAssignments,
  '/grades': viewGrades,
  '/teachers': viewTeachers,
  '/plans': viewPlans,
  '/profile': viewProfile,
  '/settings': viewSettings,
  '/manage': viewManage,
};

async function render() {
  const { path, params } = parseHash();
  const view = $('#view');
  let fn = VIEWS[path];
  let arg;
  if (path.startsWith('/course/')) { fn = viewCourse; arg = path.split('/')[2]; }
  if (!fn) fn = VIEWS['/'];

  // التوجيه حسب الدور
  const HOME_MAP = { student: '/', teacher: '/teacher', parent: '/parent', admin: '/admin' };
  if ((path === '/' || path === '') && state.user.role !== 'student') {
    const home = HOME_MAP[state.user.role] || '/';
    if (home !== path) { location.hash = '#' + home; return; }
  }

  $$('.side-nav a, .topnav a').forEach((a) => {
    const nav = a.dataset.nav;
    a.classList.toggle('active', nav === path || (nav === '/' && path === '/'));
  });

  view.innerHTML = `<div class="card"><div class="skeleton" style="height:120px"></div></div>`;
  try {
    view.innerHTML = await fn(arg, params);
  } catch (err) {
    const HOME_MAP2 = { student: '/', teacher: '/teacher', parent: '/parent', admin: '/admin' };
    const back = HOME_MAP2[state.user && state.user.role] || '/';
    const denied = err && /صلاحية/.test(err.message || '');
    view.innerHTML = `<div class="empty-state-lg">
      <div class="es-ic">${icon(denied ? 'lock' : 'info')}</div>
      <h3>${denied ? 'الصفحة دي مش لحسابك' : 'حصلت مشكلة'}</h3>
      <p>${esc(err.message || '')}</p>
      <a class="btn" href="#${back}">${icon('home')} ارجع للرئيسية</a>
    </div>`;
  }
}

function paintUser() {
  const u = state.user;
  $('#topName').textContent = `مرحبا يا ${u.name.split(' ')[0]}`;
  $('#topRole').textContent = u.role === 'student' ? 'طالب' : u.role === 'teacher' ? 'مدرس' : u.role === 'parent' ? 'ولي أمر' : 'أدمن';
  const av = $('#topAvatar');
  av.textContent = initials(u.name);
  av.style.background = coverBg('blue');

  // القائمة الجانبية: مصدر واحد لكل دور (بدون تكرار)
  paintSideNav(u);
}

const SIDE_NAV = {
  student: [
    ['/', 'home', 'الرئيسية'],
    ['/courses', 'book', 'السوق التعليمي'],
    ['/sessions', 'video', 'حصص مباشرة'],
    ['/assignments', 'clipboard', 'واجباتي'],
    ['/exams', 'clipboard', 'الامتحانات'],
    ['/grades', 'chart', 'درجاتي'],
    ['sep'],
    ['/planner', 'calendar', 'خطة المذاكرة'],
    ['/quiz', 'flame', 'اختبر نفسك'],
    ['/attendance', 'check', 'سجل الحضور'],
    ['/messages', 'mail', 'المحادثات'],
    ['sep'],
    ['/plans', 'crown', 'الاشتراك'],
    ['/billing', 'wallet', 'الفواتير'],
    ['/profile', 'user', 'ملفي الشخصي'],
    ['/settings', 'settings', 'الإعدادات'],
  ],
  teacher: [
    ['/teacher', 'home', 'لوحتي'],
    ['/manage', 'book', 'كورساتي'],
    ['/teacher-exams', 'clipboard', 'امتحاناتي'],
    ['/assignments', 'clipboard', 'الواجبات'],
    ['/admin-tools', 'grid', 'إدارة المحتوى'],
    ['sep'],
    ['/messages', 'mail', 'المحادثات'],
    ['/courses', 'book', 'السوق التعليمي'],
    ['sep'],
    ['/profile', 'user', 'ملفي الشخصي'],
    ['/settings', 'settings', 'الإعدادات'],
  ],
  parent: [
    ['/parent', 'home', 'متابعة الأبناء'],
    ['/grades', 'chart', 'التقارير'],
    ['/messages', 'mail', 'المحادثات'],
    ['sep'],
    ['/courses', 'book', 'السوق التعليمي'],
    ['/plans', 'crown', 'الاشتراك'],
    ['sep'],
    ['/profile', 'user', 'ملفي الشخصي'],
    ['/settings', 'settings', 'الإعدادات'],
  ],
  admin: [
    ['/admin', 'home', 'لوحة الإدارة'],
    ['/users', 'users', 'المستخدمون'],
    ['/manage', 'book', 'الكورسات'],
    ['/admin-tools', 'grid', 'إدارة المحتوى'],
    ['sep'],
    ['/messages', 'mail', 'المحادثات'],
    ['/exams', 'clipboard', 'الامتحانات'],
    ['/courses', 'book', 'السوق التعليمي'],
    ['sep'],
    ['/profile', 'user', 'ملفي الشخصي'],
    ['/settings', 'settings', 'الإعدادات'],
  ],
};

function paintSideNav(u) {
  const nav = $('#sideNav');
  if (!nav) return;
  const items = SIDE_NAV[u.role] || SIDE_NAV.student;
  nav.innerHTML = items.map((it) => {
    if (it[0] === 'sep') return '<div class="nav-sep"></div>';
    const [href, ic, label] = it;
    return `<a href="#${href}" data-nav="${href}"><span>${icon(ic)}</span><span>${label}</span></a>`;
  }).join('');
  // علامة الصفحة الحالية
  const path = (location.hash.replace(/^#/, '') || '/').split('?')[0];
  nav.querySelectorAll('a').forEach((a) => {
    const n = a.dataset.nav;
    const on = n === path || (n === '/' && path === '/') || (n !== '/' && path.startsWith(n + '/'));
    a.classList.toggle('active', on);
  });
}

async function init() {
  // الأيقونات الثابتة في الهيكل
  $$('[data-i]').forEach((el) => { el.innerHTML = icon(el.dataset.i); });

  try {
    const me = await api('/api/me');
    if (!me.user) { location.replace('index.html'); return; }
    state.user = me.user;
  } catch { location.replace('index.html'); return; }

  paintUser();
  refreshBell();
  await render();
  window.addEventListener('hashchange', render);
}

init();

/* ==========================================================
   النسخة الثانية — لوحات الأدوار والميزات الجديدة
   ========================================================== */

function kpi(ic, label, value, tone = 'blue', sub = '') {
  return `<div class="kpi kpi-${tone}">
    <div class="kpi-ic">${icon(ic)}</div>
    <div class="kpi-body"><b>${value}</b><span>${label}</span>${sub ? `<small>${sub}</small>` : ''}</div>
  </div>`;
}

function bars(series, color = '#0F6B4F') {
  if (!series.length) return '';
  const max = Math.max(...series.map((s) => s.value), 1);
  return `<div class="bars">${series.map((s) => `<div class="bar">
      <i style="height:${Math.max(6, (s.value / max) * 100)}%;background:linear-gradient(180deg,${color},${color}99)"></i>
      <small>${esc((s.month || '').slice(5))}</small></div>`).join('')}</div>`;
}

/* ------------------------- لوحة المدرس ------------------------- */
async function viewTeacher() {
  const d = await api('/api/dashboard/teacher');
  const s = d.stats;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head">
      <div><h2>أهلًا ${esc(d.user.name.split(' ')[0])}</h2><p>${esc(d.teacher.headline)}</p></div>
      <div style="display:flex;gap:8px"><a class="btn ghost" href="#/manage">${icon('grid')} إدارة كورساتي</a><a class="btn" href="#/sessions">${icon('video')} حصصي</a></div>
    </div>
    <div class="kpi-grid">
      ${kpi('users', 'طالب مسجل', s.students, 'blue')}
      ${kpi('book', 'كورسات نشطة', s.courses, 'violet')}
      ${kpi('clipboard', 'بانتظار التصحيح', s.pending, 'amber')}
      ${kpi('wallet', 'إيرادات الشهر', s.revenue.toLocaleString('en-US') + ' ج.م', 'green')}
    </div>
    <div class="grid-b" style="grid-template-columns:minmax(0,1.5fr) minmax(0,1fr)">
      <div class="card">
        <div class="card-head"><h3>${icon('book')} كورساتي</h3><span class="link">${d.courses.length} كورس</span></div>
        <div class="t-list">${d.courses.map((c) => `<div class="t-course-row">
          <div class="tcr-main"><b>${esc(c.title)}</b><small>${esc(c.subject || '')} • ${c.lessons} درس</small></div>
          <div class="tcr-stats">
            <span><b>${c.students}</b><small>طالب</small></span>
            <span><b>${c.rating}</b><small>تقييم</small></span>
            <span><b>${fmtMoney(c.price)}</b><small>السعر</small></span>
          </div>
        </div>`).join('')}</div>
      </div>
      <div class="card">
        <div class="card-head"><h3>${icon('calendar')} حصصك القادمة</h3></div>
        ${d.upcoming.length ? d.upcoming.map((x) => `<div class="mini-row">
          <div class="mini-dot"></div>
          <div style="flex:1"><b>${esc(x.title)}</b><small>${esc(fmtDateTime(x.startsAt))}</small></div>
          <button class="btn small ghost" data-action="join" data-id="${x.id}">${icon('play')}</button>
        </div>`).join('') : `<div class="empty">مفيش حصص قادمة</div>`}
        <div class="card-head" style="margin-top:14px"><h3>${icon('chart')} تسجيلات آخر شهور</h3></div>
        ${bars(d.monthly.map((m) => ({ month: m.m, value: m.n })), '#0F6B4F')}
      </div>
    </div>
    <div class="card">
      <div class="card-head"><h3>${icon('clipboard')} تسليمات بانتظار التصحيح</h3><span class="link">${d.pending.length} تسليم</span></div>
      ${d.pending.length ? `<div class="t-list">${d.pending.map((p) => `<div class="t-grade-row">
        <div class="tgr-main"><b>${esc(p.student)}</b><small>${esc(p.assignment)} • ${esc(p.course)}</small></div>
        <div class="tgr-end">
          <small>${esc(fmtDay(p.submittedAt))}</small>
          <button class="btn small" data-action="grade-sub" data-id="${p.id}" data-points="${p.points}" data-student="${esc(p.student)}">تصحيح</button>
        </div>
      </div>`).join('')}</div>` : `<div class="empty">${icon('check')} كل التسليمات مصححة — تمام!</div>`}
    </div>
  </div>`;
}

/* ------------------------- لوحة ولي الأمر ------------------------- */
async function viewParent() {
  const d = await api('/api/dashboard/parent');
  const a = d.attendance;
  const pending = d.assignments.filter((x) => x.status === 'pending').length;
  const hours = Math.round(d.weekly.minutes / 60);

  const hero = `<section class="parent-hero">
    <div class="ph-main">
      <span class="ph-avatar">${esc(initials(d.child.name))}</span>
      <div class="ph-info">
        <span class="ph-pill">${icon('users')} ${esc(d.child.grade || d.child.stage || 'طالب')}</span>
        <h1>${esc(d.child.name)}</h1>
        <p>${d.courses.length} كورس مشترك · ${d.upcoming.length} حصة جاية · متابعة لحظية</p>
      </div>
    </div>
    <div class="ph-actions">
      <a class="btn ghost" href="#/messages">${icon('mail')} كلّم المدرس</a>
      <a class="btn" href="#/plans">${icon('crown')} إدارة الاشتراك</a>
    </div>
  </section>`;

  const strip = `<div class="statrow">
    <div class="stat3"><b>${d.level.overall}%</b><span>المستوى · ${esc(d.level.label)}</span></div>
    <div class="stat3"><b>${a.rate}%</b><span>نسبة الحضور</span></div>
    <div class="stat3"><b>${hours}</b><span>ساعة مذاكرة</span></div>
    <div class="stat3"><b>${pending}</b><span>واجب لسه</span></div>
  </div>`;

  const level = `<div class="card">
    <div class="card-head"><h3>${icon('star')} المستوى الدراسي</h3><a class="link" href="#/grades">التفاصيل ${icon('chevronLeft')}</a></div>
    <div class="level-body">
      <div class="donut">${donutSvg(d.level.overall)}<div class="val">${d.level.overall}%<small>${esc(d.level.label)}</small></div></div>
      <div class="level-list">${d.level.subjects.map((s) => `<div class="row"><span>${esc(s.name)}</span>
        <span class="delta ${s.delta >= 0 ? 'up' : 'down'}">${s.delta >= 0 ? '+' : ''}${s.delta}%</span></div>`).join('') || '<div class="row"><span>لسه مفيش درجات</span></div>'}</div>
    </div>
  </div>`;

  const attendance = `<div class="card">
    <div class="card-head"><h3>${icon('check')} الحضور</h3></div>
    <div style="display:flex;align-items:center;gap:14px">
      <div class="donut" style="width:104px;height:104px">${donutSvg(a.rate, 104)}<div class="val" style="font-size:20px">${a.rate}%</div></div>
      <div style="flex:1;display:grid;gap:6px;font-size:12px">
        <div style="display:flex;justify-content:space-between"><span>حضر</span><b style="color:#12a05c">${a.present}</b></div>
        <div style="display:flex;justify-content:space-between"><span>تأخر</span><b style="color:#c98a00">${a.late}</b></div>
        <div style="display:flex;justify-content:space-between"><span>غاب</span><b style="color:#c0392b">${a.absent}</b></div>
      </div>
    </div>
  </div>`;

  const weekly = `<div class="card">
    <div class="card-head"><h3>${icon('clock')} مذاكرة الأسبوع</h3></div>
    <div style="text-align:center;padding:6px 0">
      <div style="font-size:30px;font-weight:800">${hours}<small style="font-size:13px;color:#6f7f9c"> ساعة</small></div>
      <div style="font-size:11.5px;color:#6f7f9c">${d.weekly.done} من ${d.weekly.tasks} مهمة مكتملة</div>
      <div class="progress" style="margin-top:10px"><i style="width:${d.weekly.tasks ? Math.round((d.weekly.done / d.weekly.tasks) * 100) : 0}%"></i></div>
    </div>
  </div>`;

  const upcoming = `<div class="card">
    <div class="card-head"><h3>${icon('calendar')} الحصص الجاية</h3><a class="link" href="#/sessions">الكل ${icon('chevronLeft')}</a></div>
    ${d.upcoming.length ? d.upcoming.map((s) => `<div class="mini-row">
      <div class="thumb-sm" style="background:linear-gradient(135deg,#12795A,#0F6B4F)">${icon('video')}</div>
      <div style="flex:1;min-width:0"><b>${esc(s.title)}</b><small>${esc(s.course || '')} • ${esc(fmtDateTime(s.startsAt))}</small></div>
    </div>`).join('') : `<div class="empty">${icon('video')} مفيش حصص قادمة</div>`}
  </div>`;

  const courses = `<div class="card">
    <div class="card-head"><h3>${icon('book')} الكورسات والتقدم</h3><span class="link">${d.courses.length} كورس</span></div>
    ${d.courses.map((c) => `<div class="mini-row">
      <div class="thumb-sm" style="background:${coverBg(c.coverColor)}">${icon(c.coverIcon || 'book')}</div>
      <div style="flex:1;min-width:0"><b>${esc(c.title)}</b><small>${esc(c.teacher || '')} • ${c.progress}%</small>
        <div class="progress" style="margin-top:5px"><i style="width:${c.progress}%"></i></div></div>
    </div>`).join('') || '<div class="empty">مفيش كورسات</div>'}
  </div>`;

  const assignments = `<div class="card">
    <div class="card-head"><h3>${icon('clipboard')} الواجبات</h3></div>
    ${d.assignments.slice(0, 6).map((x) => `<div class="mini-row">
      <span class="pill ${x.status === 'graded' ? 'green' : x.status === 'submitted' ? 'blue' : 'amber'}">${x.status === 'graded' ? x.score + '/' + x.points : x.status === 'submitted' ? 'مُسلّم' : 'لم يُسلّم'}</span>
      <div style="flex:1"><b>${esc(x.title)}</b><small>${esc(x.course)} • ${esc(fmtDay(x.dueAt))}</small></div>
    </div>`).join('') || '<div class="empty">مفيش واجبات</div>'}
  </div>`;

  return `<div style="display:flex;flex-direction:column;gap:14px">
    ${hero}${strip}
    <div class="grid-b" style="grid-template-columns:minmax(0,1.15fr) minmax(0,1fr) minmax(0,.9fr)">${level}${attendance}${weekly}</div>
    <div class="grid-b" style="grid-template-columns:minmax(0,1.25fr) minmax(0,1fr)">
      ${courses}
      <div style="display:flex;flex-direction:column;gap:14px">${upcoming}${assignments}</div>
    </div>
  </div>`;
}

/* ------------------------- لوحة الأدمن ------------------------- */
async function viewAdmin() {
  const d = await api('/api/dashboard/admin');
  const k = d.kpis;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>لوحة إدارة GigZ</h2><p>نظرة كاملة على المنصة: المستخدمين، الكورسات، الإيرادات.</p></div>
      <div style="display:flex;gap:8px"><button class="btn ghost" data-action="new-course">${icon('plus')} كورس</button><a class="btn" href="#/users">${icon('users')} المستخدمين</a></div></div>

    <div class="kpi-grid">
      ${kpi('users', 'إجمالي المستخدمين', k.users, 'blue', `${k.students} طالب • ${k.teachers} مدرس`)}
      ${kpi('book', 'الكورسات', k.courses, 'violet', `${k.enrollments} تسجيل`)}
      ${kpi('video', 'الحصص', k.sessions, 'teal', `${k.submissions} تسليم`)}
      ${kpi('wallet', 'إيرادات الاشتراكات', k.revenue.toLocaleString('en-US') + ' ج.م', 'green', `${k.activeSubs} اشتراك نشط`)}
    </div>

    <div class="grid-b" style="grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)">
      <div class="card">
        <div class="card-head"><h3>${icon('chart')} نمو التسجيلات</h3></div>
        ${bars(d.growth, '#0F6B4F')}
      </div>
      <div class="card">
        <div class="card-head"><h3>${icon('users')} توزيع الأدوار</h3></div>
        ${d.roleSplit.map((r) => `<div class="mini-row"><div style="flex:1"><b>${r.role === 'student' ? 'طلاب' : r.role === 'teacher' ? 'مدرسين' : r.role === 'parent' ? 'أولياء أمور' : 'أدمن'}</b>
          <div class="progress" style="margin-top:5px"><i style="width:${Math.round((r.n / k.users) * 100)}%"></i></div></div><span class="pill gray">${r.n}</span></div>`).join('')}
      </div>
    </div>

    <div class="grid-b" style="grid-template-columns:minmax(0,1.35fr) minmax(0,1fr)">
      <div class="card">
        <div class="card-head"><h3>${icon('flame')} أعلى الكورسات</h3></div>
        <table class="table"><thead><tr><th>الكورس</th><th>المدرس</th><th>طلاب</th><th>تقييم</th></tr></thead>
        <tbody>${d.topCourses.map((c) => `<tr><td><b>${esc(c.title)}</b><div style="font-size:10.5px;color:#6f7f9c">${esc(c.subject)}</div></td>
          <td>${esc(c.teacher || '')}</td><td>${c.students}</td><td><span class="stars">${icon('star')} ${c.rating}</span></td></tr>`).join('')}</tbody></table>
      </div>
      <div class="card">
        <div class="card-head"><h3>${icon('user')} أحدث المستخدمين</h3><a class="link" href="#/users">الكل ${icon('chevronLeft')}</a></div>
        ${d.recentUsers.slice(0, 6).map((u) => `<div class="mini-row"><div class="avatar" style="width:30px;height:30px;font-size:11px">${esc(initials(u.name))}</div>
          <div style="flex:1;min-width:0"><b>${esc(u.name)}</b><small>${esc(u.email)}</small></div>
          <span class="pill ${u.role === 'teacher' ? 'blue' : u.role === 'admin' ? 'red' : u.role === 'parent' ? 'amber' : 'gray'}">${u.role === 'student' ? 'طالب' : u.role === 'teacher' ? 'مدرس' : u.role === 'parent' ? 'ولي أمر' : 'أدمن'}</span></div>`).join('')}
      </div>
    </div>
  </div>`;
}

/* ------------------------- إدارة المستخدمين ------------------------- */
async function viewUsers(_id, params) {
  const q = (params && params.get('q')) || '';
  const role = (params && params.get('role')) || '';
  const d = await api(`/api/admin/users?q=${encodeURIComponent(q)}&role=${encodeURIComponent(role)}`);
  const chip = (v, label) => `<button class="chip-btn ${role === v ? 'active' : ''}" data-user-role="${v}">${label}</button>`;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>المستخدمون</h2><p>${d.users.length} مستخدم — تعديل الدور أو إيقاف الحساب.</p></div>
      <label class="search" style="max-width:300px">${icon('search')}<input id="userSearch" placeholder="ابحث بالاسم أو الإيميل…" value="${esc(q)}"></label></div>
    <div class="filters" id="userChips">${chip('', 'الكل')}${chip('student', 'طلاب')}${chip('teacher', 'مدرسين')}${chip('parent', 'أولياء أمور')}${chip('admin', 'أدمن')}</div>
    <div class="card">
      <table class="table"><thead><tr><th>الاسم</th><th>البريد</th><th>الدور</th><th>الحالة</th><th></th></tr></thead>
      <tbody>${d.users.map((u) => `<tr>
        <td><b>${esc(u.name)}</b><div style="font-size:10.5px;color:#6f7f9c">${esc(u.grade || u.stage || '')}</div></td>
        <td style="font-size:11.5px">${esc(u.email)}</td>
        <td><select class="role-select" data-action="set-role" data-id="${u.id}">
          ${[['student', 'طالب'], ['teacher', 'مدرس'], ['parent', 'ولي أمر'], ['admin', 'أدمن']].map(([v, l]) => `<option value="${v}" ${u.role === v ? 'selected' : ''}>${l}</option>`).join('')}
        </select></td>
        <td><span class="pill ${u.status === 'active' ? 'green' : 'red'}">${u.status === 'active' ? 'نشط' : 'موقوف'}</span></td>
        <td style="text-align:left"><button class="btn small ghost" data-action="toggle-user" data-id="${u.id}" data-status="${u.status}">${u.status === 'active' ? 'إيقاف' : 'تنشيط'}</button></td>
      </tr>`).join('')}</tbody></table>
    </div>
  </div>`;
}

/* ------------------------- خطة المذاكرة ------------------------- */
async function viewPlanner() {
  const d = await api('/api/planner');
  const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const byDay = (day) => d.tasks.filter((t) => t.day === day);
  const totalMin = d.tasks.reduce((a, t) => a + t.minutes, 0);
  const doneCount = d.tasks.filter((t) => t.done).length;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>خطة المذاكرة</h2><p>${d.tasks.length} مهمة • ${Math.round(totalMin / 60)} ساعة • ${doneCount} مكتملة</p></div>
      <button class="btn" data-action="add-task">${icon('plus')} مهمة جديدة</button></div>
    <div class="week-grid">
      ${days.map((day) => `<div class="day-col">
        <div class="day-head">${day}</div>
        ${byDay(day).map((t) => `<div class="task ${t.done ? 'done' : ''}">
          <button class="task-check" data-action="toggle-task" data-id="${t.id}" data-done="${t.done ? 1 : 0}">${t.done ? icon('check') : ''}</button>
          <div style="flex:1;min-width:0"><b>${esc(t.title)}</b><small>${esc(t.subject)} • ${t.minutes} د</small></div>
          <button class="task-x" data-action="del-task" data-id="${t.id}" title="حذف">${icon('x')}</button>
        </div>`).join('') || `<div class="task-empty">—</div>`}
      </div>`).join('')}
    </div>
    <div class="card" style="display:flex;align-items:center;gap:12px;flex-wrap:wrap">
      <div class="progress" style="flex:1;min-width:160px"><i style="width:${d.tasks.length ? Math.round((doneCount / d.tasks.length) * 100) : 0}%"></i></div>
      <b style="font-size:13px">${d.tasks.length ? Math.round((doneCount / d.tasks.length) * 100) : 0}% مكتمل</b>
      <button class="btn ghost small" data-action="assistant" data-msg="اعمللي خطة مذاكرة">${icon('sparkles')} اقترح خطة</button>
    </div>
  </div>`;
}

/* ------------------------- الاختبارات ------------------------- */
async function viewQuiz() {
  if (!state.subjects.length) state.subjects = (await api('/api/subjects')).subjects;
  let sum = { subjects: [], attempts: [], taken: 0, avg: 0 };
  try { sum = await api('/api/quiz/summary'); } catch (e) {}
  const withQ = (sum.subjects || []).filter((s) => s.n > 0);
  const chips = withQ.length ? withQ : (sum.subjects || []);
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>اختبر نفسك</h2><p>5 أسئلة سريعة على أي مادة، وتصحيح فوري مع الشرح.</p></div></div>
    <div class="statrow three">
      <div class="stat3"><b>${sum.taken || 0}</b><span>اختبار خلصته</span></div>
      <div class="stat3"><b>${sum.avg || 0}%</b><span>متوسط نتيجتك</span></div>
      <div class="stat3"><b>${chips.length}</b><span>مادة فيها أسئلة</span></div>
    </div>
    <div class="filters">${chips.map((s) => `<button class="chip-btn" data-quiz-subject="${s.id}">${esc(s.name)}${s.n ? ` · ${s.n}` : ''}</button>`).join('')}</div>
    <div id="quizArea"><div class="muted-sm" style="text-align:center;padding:4px 0">اختار مادة من فوق عشان نبدأ 5 أسئلة</div></div>
    ${(sum.attempts || []).length ? `<div class="card">
      <div class="card-head"><h3>${icon('chart')} آخر محاولاتك</h3></div>
      <div class="stack">
        ${sum.attempts.map((a) => {
          const p = a.total ? Math.round((a.correct / a.total) * 100) : 0;
          return `<div class="today-item"><span class="today-dot" style="background:${p >= 85 ? 'var(--green)' : p >= 60 ? 'var(--blue)' : 'var(--red)'}"></span>
            <div><b>${esc(a.subject || 'اختبار')}</b><small>${a.correct}/${a.total} • ${esc(okDate(a.created_at) ? fmtDateTime(a.created_at) : '')}</small></div>
            <span class="pill ${p >= 85 ? 'green' : p >= 60 ? 'blue' : 'red'}">${p}%</span></div>`;
        }).join('')}
      </div>
    </div>` : ''}
  </div>`;
}

async function startQuiz(subjectId) {
  const area = $('#quizArea');
  area.innerHTML = `<div class="card"><div class="skeleton" style="height:90px"></div></div>`;
  const d = await api(`/api/quiz?subject=${subjectId}`);
  if (!d.questions.length) { area.innerHTML = `<div class="card empty">مفيش أسئلة للمادة دي</div>`; return; }
  const answers = {};
  area.innerHTML = `<div class="card">
    <div class="card-head"><h3>${icon('clipboard')} ${d.questions.length} أسئلة</h3><span class="link">${esc(d.questions[0].subject || '')}</span></div>
    ${d.questions.map((q, qi) => `<div class="quiz-q" data-qid="${q.id}">
      <div class="quiz-title"><span class="quiz-num">${qi + 1}</span> ${esc(q.question)}</div>
      ${q.choices.map((c, ci) => `<button class="quiz-choice" data-q="${q.id}" data-c="${ci}">${esc(c)}</button>`).join('')}
    </div>`).join('')}
    <div style="display:flex;gap:8px;margin-top:12px"><button class="btn" id="quizSubmit">${icon('check')} صحّح الاختبار</button></div>
    <div id="quizResult" style="margin-top:12px"></div>
  </div>`;

  area.querySelectorAll('.quiz-choice').forEach((b) => {
    b.addEventListener('click', () => {
      const qid = b.dataset.q;
      answers[qid] = Number(b.dataset.c);
      area.querySelectorAll(`.quiz-choice[data-q="${qid}"]`).forEach((x) => x.classList.toggle('sel', x === b));
    });
  });

  $('#quizSubmit').addEventListener('click', async () => {
    const res = await api('/api/quiz/submit', { method: 'POST', body: { answers, subjectId } }).catch((e) => { toast(e.message, 'err'); return null; });
    if (!res) return;
    const map = Object.fromEntries(res.detail.map((x) => [x.id, x]));
    area.querySelectorAll('.quiz-q').forEach((q) => {
      const det = map[q.dataset.qid];
      if (!det) return;
      q.querySelectorAll('.quiz-choice').forEach((b) => {
        const ci = Number(b.dataset.c);
        if (ci === det.answerIndex) b.classList.add('ok');
        else if (ci === det.chosen) b.classList.add('no');
      });
      const exp = document.createElement('div');
      exp.className = 'quiz-exp';
      exp.textContent = det.explanation;
      q.appendChild(exp);
    });
    $('#quizResult').innerHTML = `<div class="quiz-score ${res.percent >= 60 ? 'pass' : 'fail'}">
      <b>${res.percent}%</b><span>${res.correct} من ${res.total} صح</span></div>`;
    toast(`نتيجتك ${res.percent}%`, res.percent >= 60 ? 'ok' : 'err');
  });
}

/* ------------------------- الحضور ------------------------- */
async function viewAttendance() {
  const d = await api('/api/attendance');
  const pill = (s) => s === 'present' ? '<span class="pill green">حضر</span>' : s === 'late' ? '<span class="pill amber">تأخر</span>' : '<span class="pill red">غاب</span>';
  const total = d.records.length;
  const present = d.records.filter((r) => r.status === 'present').length;
  const late = d.records.filter((r) => r.status === 'late').length;
  const absent = d.records.filter((r) => r.status === 'absent').length;
  const rate = total ? Math.round(((present + late * 0.5) / total) * 100) : 0;
  return `<div style="display:flex;flex-direction:column;gap:14px">
    <div class="page-head"><div><h2>سجل الحضور</h2><p>${total} حصة مسجلة.</p></div></div>
    <div class="statrow">
      <div class="stat3"><b>${rate}%</b><span>نسبة الحضور</span></div>
      <div class="stat3"><b>${present}</b><span>حضر</span></div>
      <div class="stat3"><b>${late}</b><span>تأخر</span></div>
      <div class="stat3"><b>${absent}</b><span>غاب</span></div>
    </div>
    <div class="card"><table class="table"><thead><tr><th>الحصة</th><th>الكورس</th><th>التاريخ</th><th>الحالة</th></tr></thead>
    <tbody>${d.records.map((r) => `<tr><td><b>${esc(r.title)}</b></td><td>${esc(r.course || '')}</td>
      <td style="font-size:11.5px;color:#6f7f9c">${esc(fmtDateTime(r.startsAt))}</td><td>${pill(r.status)}</td></tr>`).join('') || '<tr><td colspan="4" class="empty">مفيش سجلات</td></tr>'}</tbody></table></div>
  </div>`;
}

/* ------------------------- تسجيل المسارات الجديدة ------------------------- */
VIEWS['/teacher'] = viewTeacher;
VIEWS['/parent'] = viewParent;
VIEWS['/admin'] = viewAdmin;
VIEWS['/users'] = viewUsers;
VIEWS['/planner'] = viewPlanner;
VIEWS['/quiz'] = viewQuiz;
VIEWS['/attendance'] = viewAttendance;

/* أفعال إضافية */
ACTIONS['grade-sub'] = async (el) => {
  const id = el.dataset.id;
  const points = Number(el.dataset.points);
  const wrap = openModal(`<div class="modal">
    <h3>تصحيح واجب — ${esc(el.dataset.student || '')}</h3>
    <p>الدرجة من ${points}.</p>
    <form data-form="grade">
      <div class="field"><label>الدرجة</label><input name="score" type="number" min="0" max="${points}" value="${points}" required></div>
      <div class="field"><label>ملاحظة للطالب</label><textarea name="feedback" placeholder="ملاحظة قصيرة…"></textarea></div>
      <div class="modal-actions"><button class="btn" type="submit">${icon('check')} حفظ الدرجة</button></div>
    </form>
  </div>`);
  wrap.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    await api(`/api/submissions/${id}`, { method: 'PATCH', body: { score: Number(e.target.score.value), feedback: e.target.feedback.value } });
    closeModal(); toast('تم حفظ الدرجة', 'ok'); render();
  });
};

ACTIONS['set-role'] = async (el) => {
  await api(`/api/admin/users/${el.dataset.id}`, { method: 'PATCH', body: { role: el.value } });
  if (window.sfx) window.sfx('level');
  const names = { student: 'طالب', teacher: 'مدرس', parent: 'ولي أمر', admin: 'أدمن' };
  toast('تم تحويل الحساب إلى ' + (names[el.value] || el.value), 'ok');
  render();
};

ACTIONS['toggle-user'] = async (el) => {
  const next = el.dataset.status === 'active' ? 'suspended' : 'active';
  await api(`/api/admin/users/${el.dataset.id}`, { method: 'PATCH', body: { status: next } });
  toast(next === 'active' ? 'تم تنشيط الحساب' : 'تم إيقاف الحساب', 'ok');
  render();
};

ACTIONS['add-task'] = async () => {
  const days = ['السبت', 'الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'];
  const wrap = openModal(`<div class="modal">
    <h3>مهمة مذاكرة جديدة</h3>
    <form data-form="task">
      <div class="field"><label>المهمة</label><input name="title" required placeholder="مثال: حل 10 مسائل تفاضل"></div>
      <div class="field"><label>المادة</label><input name="subject" placeholder="الرياضيات"></div>
      <div class="field"><label>اليوم</label><select name="day">${days.map((d) => `<option>${d}</option>`).join('')}</select></div>
      <div class="field"><label>المدة (دقيقة)</label><input name="minutes" type="number" value="45" min="5"></div>
      <div class="modal-actions"><button class="btn" type="submit">${icon('plus')} إضافة</button></div>
    </form>
  </div>`);
  wrap.querySelector('form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const f = e.target;
    await api('/api/planner', { method: 'POST', body: { title: f.title.value, subject: f.subject.value, day: f.day.value, minutes: Number(f.minutes.value) } });
    closeModal(); toast('تمت إضافة المهمة', 'ok'); render();
  });
};

ACTIONS['toggle-task'] = async (el) => {
  await api(`/api/planner/${el.dataset.id}`, { method: 'PATCH', body: { done: el.dataset.done !== '1' } });
  render();
};

ACTIONS['del-task'] = async (el) => {
  await api(`/api/planner/${el.dataset.id}`, { method: 'DELETE' });
  render();
};

document.addEventListener('click', (e) => {
  const q = e.target.closest('[data-quiz-subject]');
  if (q) startQuiz(q.dataset.quizSubject);
  const ur = e.target.closest('[data-user-role]');
  if (ur) { location.hash = `#/users?role=${ur.dataset.userRole}`; }
});

document.addEventListener('input', (e) => {
  if (e.target.id === 'userSearch') {
    clearTimeout(window.__us);
    window.__us = setTimeout(() => { location.hash = `#/users?q=${encodeURIComponent(e.target.value)}`; }, 500);
  }
});

document.addEventListener('submit', async (e) => {
  const f = e.target.closest('[data-form="task"]');
  if (!f) return;
});

/* توجيه افتراضي حسب الدور */
const HOME = { student: '#/', teacher: '#/teacher', parent: '#/parent', admin: '#/admin' };
setTimeout(() => {
  if (state.user && (!location.hash || location.hash === '#/' || location.hash === '#')) {
    const home = HOME[state.user.role] || '#/';
    if (home !== '#/' && location.hash !== home) location.hash = home;
  }
}, 300);
