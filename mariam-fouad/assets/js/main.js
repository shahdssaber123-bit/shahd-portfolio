(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* header background once the page moves */
  var top = document.querySelector('.top');
  function onScroll() {
    if (window.scrollY > 40) top.classList.add('solid');
    else top.classList.remove('solid');
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* hero entrance */
  var hero = document.querySelector('.hero');
  if (hero) requestAnimationFrame(function () { hero.classList.add('in'); });

  /* reveal on scroll */
  var targets = [];
  document.querySelectorAll('.chapter-head, .shot, .bleed, .about-copy, .about-img, .contact h2, .contact .mail, .contact .where, footer')
    .forEach(function (el) {
      el.classList.add('reveal');
      targets.push(el);
    });

  if (reduce || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var el = e.target;
        var siblings = Array.prototype.slice.call(el.parentNode.children);
        var i = siblings.indexOf(el);
        el.style.transitionDelay = Math.min(i, 4) * 70 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    targets.forEach(function (el) { io.observe(el); });
  }

  /* seamless photo band */
  var track = document.querySelector('.band-track');
  if (track) {
    track.innerHTML += track.innerHTML;
  }

  /* lightbox */
  var links = Array.prototype.slice.call(document.querySelectorAll('.shot a'));
  var lb = document.getElementById('lb');
  if (!lb || !links.length) return;
  var img = lb.querySelector('img');
  var cap = lb.querySelector('figcaption');
  var index = 0;
  var lastFocus = null;

  function show(i) {
    index = (i + links.length) % links.length;
    var a = links[index];
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img') ? a.querySelector('img').alt : '';
    cap.textContent = a.getAttribute('data-cap') || '';
  }
  function open(i) {
    lastFocus = document.activeElement;
    show(i);
    lb.hidden = false;
    document.body.classList.add('lb-open');
    lb.querySelector('.lb-close').focus();
  }
  function close() {
    lb.hidden = true;
    document.body.classList.remove('lb-open');
    if (lastFocus) lastFocus.focus();
  }

  links.forEach(function (a, i) {
    a.addEventListener('click', function (ev) {
      ev.preventDefault();
      open(i);
    });
  });

  lb.querySelector('.lb-close').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', function () { show(index - 1); });
  lb.querySelector('.lb-next').addEventListener('click', function () { show(index + 1); });
  lb.addEventListener('click', function (ev) {
    if (ev.target === lb) close();
  });
  document.addEventListener('keydown', function (ev) {
    if (lb.hidden) return;
    if (ev.key === 'Escape') close();
    else if (ev.key === 'ArrowLeft') show(index - 1);
    else if (ev.key === 'ArrowRight') show(index + 1);
  });
})();
