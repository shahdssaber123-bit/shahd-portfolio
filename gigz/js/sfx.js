/* GigZ UI sounds — مولّدة بالكود، بدون ملفات صوت */
(function () {
  var ctx = null, muted = false;
  try { muted = localStorage.getItem('gz_sfx') === '0'; } catch (e) {}

  function ac() {
    if (!ctx) {
      var C = window.AudioContext || window.webkitAudioContext;
      if (!C) return null;
      ctx = new C();
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function tone(freq, start, dur, type, gain, slideTo) {
    var a = ac(); if (!a) return;
    var o = a.createOscillator(), g = a.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, a.currentTime + start);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, a.currentTime + start + dur);
    g.gain.setValueAtTime(0, a.currentTime + start);
    g.gain.linearRampToValueAtTime(gain || 0.06, a.currentTime + start + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + start + dur);
    o.connect(g); g.connect(a.destination);
    o.start(a.currentTime + start);
    o.stop(a.currentTime + start + dur + 0.02);
  }

  var LIB = {
    ok:    function () { tone(660, 0, .09, 'sine', .16); tone(990, .07, .12, 'sine', .15); },
    add:   function () { tone(520, 0, .07, 'triangle', .16, 780); },
    del:   function () { tone(420, 0, .10, 'sine', .16, 260); },
    err:   function () { tone(200, 0, .12, 'square', .12, 150); },
    msg:   function () { tone(880, 0, .06, 'sine', .15); tone(1180, .06, .08, 'sine', .12); },
    nav:   function () { tone(700, 0, .12, 'sine', .09); },
    bell:  function () { tone(1046, 0, .10, 'sine', .15); tone(1568, .09, .16, 'sine', .12); },
    level: function () { tone(523, 0, .10, 'sine', .16); tone(659, .09, .10, 'sine', .16); tone(784, .18, .18, 'sine', .16); }
  };

  window.sfx = function (name) {
    if (muted) return;
    var f = LIB[name] || LIB.ok;
    try { f(); } catch (e) {}
  };
  window.sfxMuted = function () { return muted; };
  window.sfxToggle = function () {
    muted = !muted;
    try { localStorage.setItem('gz_sfx', muted ? '0' : '1'); } catch (e) {}
    if (!muted) window.sfx('ok');
    var b = document.getElementById('sfxBtn');
    if (b) b.classList.toggle('off', muted);
    return muted;
  };

  /* كل حدث له صوته: تنقل، فتح، حفظ، تسليم، حذف، إشعار، خطأ */
  window.addEventListener('hashchange', function () { window.sfx('nav'); });

  var RULES = [
    ['del',    '[data-action*="del"],[data-del-ann],[data-del],[data-action*="remove"],.btn.danger,.btn.red'],
    ['ok',     '[data-action*="save"],[data-action*="submit"],[data-action*="send"],form [type="submit"],.btn.pri,.btn-primary'],
    ['bell',   '[data-action*="notif"],#bellBtn,.bell-btn,[data-action*="read-all"]'],
    ['ok',     'a[href*="#/course/"],[data-action="lesson"],[data-action="start"],[data-action="join"],.pcard,.course-card,.v9-tile'],
    ['nav',    '#langBtn,#themeBtn,#sfxBtn,.icon-btn,.lang-btn'],
    ['nav',    '.side-nav a,.topnav a,.mnav a,.tab,.chip-btn,.filter-chip,.btn,.btn-ghost,.v9-btn,[data-action]']
  ];
  function soundFor(el) {
    for (var i = 0; i < RULES.length; i++) {
      if (el.closest && el.closest(RULES[i][1])) return RULES[i][0];
    }
    return null;
  }
  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var name = soundFor(t);
    if (name) window.sfx(name);
  }, true);

  /* تسليم وحفظ من الفورم */
  document.addEventListener('submit', function (e) {
    var f = e.target;
    var isDelete = f && f.querySelector && f.querySelector('[data-action*="del"]');
    window.sfx(isDelete ? 'del' : 'ok');
  }, true);

  /* فتح وإغلاق النوافذ */
  var lastModal = null;
  function watchModals() {
    var m = document.querySelector('.modal,.overlay,.sheet');
    if (m && m !== lastModal) { lastModal = m; window.sfx('nav'); }
    if (!m) lastModal = null;
  }
  var mo = new MutationObserver(function () { watchModals(); });
  if (document.body) mo.observe(document.body, { childList: true, subtree: true });

  ['pointerdown', 'keydown', 'touchstart'].forEach(function (ev) {
    window.addEventListener(ev, function once() { ac(); }, { once: true, passive: true });
  });

  function mount() {
    var bar = document.querySelector('.topbar');
    if (!bar || document.getElementById('sfxBtn')) return;
    var b = document.createElement('button');
    b.id = 'sfxBtn';
    b.className = 'icon-btn sfx-btn' + (muted ? ' off' : '');
    b.setAttribute('aria-label', 'الصوت');
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M18 6a8.5 8.5 0 0 1 0 12"/></svg>';
    b.addEventListener('click', function () { window.sfxToggle(); });
    var t = document.getElementById('themeBtn');
    if (t && t.parentNode) t.parentNode.insertBefore(b, t);
    else bar.appendChild(b);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
  setInterval(mount, 1500);
})();
