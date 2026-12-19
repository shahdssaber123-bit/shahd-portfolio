(function () {
  'use strict';

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Cairo clock ---------- */
  var clock = $('#clock');
  if (clock) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Africa/Cairo', hour: '2-digit', minute: '2-digit', hour12: false
      });
    } catch (e) { fmt = null; }
    var tick = function () {
      var d = new Date();
      clock.textContent = 'Cairo ' + (fmt ? fmt.format(d) : d.toTimeString().slice(0, 5));
    };
    tick();
    setInterval(tick, 20000);
  }

  /* ---------- header state ---------- */
  var head = $('#head');
  var onScroll = function () {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    if (head) head.classList.toggle('is-stuck', y > 8);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- active nav link ---------- */
  var navLinks = $$('.nav a');
  var sections = navLinks.map(function (a) {
    var id = a.getAttribute('href');
    return id && id.length > 1 ? document.querySelector(id) : null;
  }).filter(Boolean);

  if ('IntersectionObserver' in window && sections.length) {
    var navObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        var match = null;
        navLinks.forEach(function (a) {
          if (a.getAttribute('href') === '#' + entry.target.id) match = a;
        });
        if (entry.isIntersecting) {
          navLinks.forEach(function (a) { a.removeAttribute('aria-current'); });
          if (match) match.setAttribute('aria-current', 'true');
        } else if (match && match.hasAttribute('aria-current')) {
          match.removeAttribute('aria-current');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    sections.forEach(function (s) { navObs.observe(s); });
  }

  /* ---------- reveal ---------- */
  var revealTargets = $$('.sec-head, .proj__head, .frames .frame, .studies__grid .frame, .practice__body > p, .steps li, .pull, .clients__cols, .contact__grid, .hero__media');
  if (!reduced && 'IntersectionObserver' in window) {
    var below = revealTargets.filter(function (el) {
      return el.getBoundingClientRect().top > window.innerHeight * 0.92;
    });
    below.forEach(function (el) { el.classList.add('reveal'); });
    var revObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revObs.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    below.forEach(function (el) { revObs.observe(el); });
  }

  /* ---------- index hover preview ---------- */
  var preview = document.createElement('div');
  preview.className = 'preview';
  preview.setAttribute('aria-hidden', 'true');
  var previewImg = document.createElement('img');
  previewImg.alt = '';
  preview.appendChild(previewImg);
  document.body.appendChild(preview);

  var rows = $$('.row[data-thumb]');

  if (rows.length) {
    var raf = null, px = 0, py = 0;
    var move = function () {
      raf = null;
      var w = 206, h = 258, m = 18;
      var x = Math.min(Math.max(px + m, w / 2 + 10), window.innerWidth - w / 2 - 10);
      var y = Math.min(Math.max(py, h / 2 + 10), window.innerHeight - h / 2 - 10);
      preview.style.transform = 'translate(' + (x - w / 2) + 'px,' + (y - h / 2) + 'px)';
    };
    rows.forEach(function (row) {
      row.addEventListener('pointerenter', function (e) {
        if (e.pointerType === 'touch') return;
        previewImg.src = row.getAttribute('data-thumb');
        preview.classList.add('is-on');
      });
      row.addEventListener('pointerleave', function () {
        preview.classList.remove('is-on');
      });
      row.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'touch') return;
        px = e.clientX;
        py = e.clientY;
        if (!raf) raf = window.requestAnimationFrame(move);
      });
    });
    window.addEventListener('scroll', function () { preview.classList.remove('is-on'); }, { passive: true });
  }

  /* ---------- lightbox ---------- */
  var frames = $$('.frame').filter(function (f) { return f.querySelector('.frame__img img'); });
  var lb = $('#lb'), lbImg = $('#lb-img'), lbCap = $('#lb-cap'), lbCount = $('#lb-count');
  var current = 0, lastFocus = null;

  function paint(i) {
    if (!frames.length) return;
    current = (i + frames.length) % frames.length;
    var frame = frames[current];
    var img = frame.querySelector('.frame__img img');
    lbImg.src = frame.getAttribute('data-full') || img.currentSrc || img.src;
    lbImg.alt = img.alt || '';
    lbCap.textContent = frame.getAttribute('data-caption') || '';
    lbCount.textContent = (current + 1) + ' / ' + frames.length;
    [1, -1].forEach(function (d) {
      var n = frames[(current + d + frames.length) % frames.length];
      var pre = new Image();
      pre.src = n.getAttribute('data-full') || '';
    });
  }

  function openLb(i) {
    lastFocus = document.activeElement;
    paint(i);
    lb.classList.add('is-open');
    lb.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    $('#lb-close').focus();
  }

  function closeLb() {
    lb.classList.remove('is-open');
    lb.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  frames.forEach(function (frame, i) {
    var link = frame.querySelector('.frame__img');
    link.addEventListener('click', function (e) {
      e.preventDefault();
      openLb(i);
    });
  });

  if (lb) {
    $('#lb-close').addEventListener('click', closeLb);
    $('#lb-prev').addEventListener('click', function () { paint(current - 1); });
    $('#lb-next').addEventListener('click', function () { paint(current + 1); });
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });

    var startX = null;
    lb.addEventListener('touchstart', function (e) {
      if (e.touches.length === 1) startX = e.touches[0].clientX;
    }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = (e.changedTouches[0].clientX - startX);
      if (Math.abs(dx) > 46) paint(current + (dx < 0 ? 1 : -1));
      startX = null;
    }, { passive: true });
  }

  /* ---------- credits ---------- */
  var credits = $('#credits');
  var creditsOpen = $('#credits-open');
  var creditsClose = $('#credits-close');
  var creditsLast = null;

  function openCredits() {
    creditsLast = document.activeElement;
    credits.classList.add('is-open');
    credits.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    var panel = credits.querySelector('.credits__panel');
    if (panel) { panel.scrollTop = 0; panel.focus(); }
  }
  function closeCredits() {
    credits.classList.remove('is-open');
    credits.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (creditsLast) creditsLast.focus();
  }
  if (creditsOpen) creditsOpen.addEventListener('click', openCredits);
  if (creditsClose) creditsClose.addEventListener('click', closeCredits);
  if (credits) credits.addEventListener('click', function (e) { if (e.target === credits) closeCredits(); });

  document.addEventListener('keydown', function (e) {
    var lbOpen = lb && lb.classList.contains('is-open');
    var crOpen = credits && credits.classList.contains('is-open');
    if (e.key === 'Escape') {
      if (lbOpen) closeLb();
      if (crOpen) closeCredits();
    }
    if (lbOpen && e.key === 'ArrowRight') paint(current + 1);
    if (lbOpen && e.key === 'ArrowLeft') paint(current - 1);
  });

  /* ---------- copy email ---------- */
  var copyBtn = $('#copy');
  if (copyBtn) {
    var email = 'hello@mariamfouad.studio';
    copyBtn.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      var done = function () {
        var old = copyBtn.textContent;
        copyBtn.textContent = 'Copied';
        setTimeout(function () { copyBtn.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(done, function () {});
      } else {
        var t = document.createElement('textarea');
        t.value = email;
        document.body.appendChild(t);
        t.select();
        try { document.execCommand('copy'); done(); } catch (err) {}
        document.body.removeChild(t);
      }
    });
  }

  /* ---------- mobile menu ---------- */
  var menu = $('#menu'), menuBtn = $('#menu-btn');
  if (menu && menuBtn) {
    var setMenu = function (open) {
      menu.classList.toggle('is-open', open);
      menu.setAttribute('aria-hidden', open ? 'false' : 'true');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    menuBtn.addEventListener('click', function () {
      setMenu(!menu.classList.contains('is-open'));
    });
    var menuClose = $('#menu-close');
    if (menuClose) menuClose.addEventListener('click', function () { setMenu(false); });
    $$('a', menu).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('is-open')) setMenu(false);
    });
  }
})();
