/* ============================================================
   Shahd Saber — behaviour
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var body = document.body;

  /* ---------- intro ---------- */
  var intro = document.getElementById("intro");
  var curtain = document.getElementById("curtain");
  var hero = document.querySelector(".hero");

  function runIntro() {
    var done = false;
    function finish() {
      if (done) return;
      done = true;
      if (intro) { intro.hidden = true; intro.classList.remove("is-play", "is-out"); }
      body.classList.remove("is-locked");
      if (hero) hero.classList.add("is-in");
      document.dispatchEvent(new Event("portfolio:hero-ready"));
    }
    if (!intro) { finish(); return; }
    /* The opening mark plays on every load. Nothing here depends on GSAP or storage. */
    body.classList.add("is-locked");
    intro.hidden = false;
    intro.classList.add("is-play");
    intro.addEventListener("pointerdown", finish);
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") finish(); });
    setTimeout(function () {
      if (reduce) { finish(); return; }
      intro.classList.add("is-out");
      setTimeout(finish, 520);
    }, reduce ? 1000 : 1950);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", runIntro, {once:true});
  else runIntro();

  /* ---------- reveals ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var sheads = Array.prototype.slice.call(document.querySelectorAll(".shead"));
  function watch(list) {
    if (window.__MOTION__) return;   /* GSAP/ScrollTrigger owns reveals */
    if ("IntersectionObserver" in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -10% 0px", threshold: 0.1 });
      list.forEach(function (el) { io.observe(el); });
    } else {
      list.forEach(function (el) { el.classList.add("is-in"); });
    }
  }
  watch(revealEls.concat(sheads));

  /* ---------- counters ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var pad = parseInt(el.getAttribute("data-pad") || "0", 10);
    if (reduce) { el.textContent = String(target).padStart(pad, "0"); return; }
    var start = null;
    function tick(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / 1400, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = String(Math.round(target * eased)).padStart(pad, "0");
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }
  var counters = Array.prototype.slice.call(document.querySelectorAll(".count"));
  if ("IntersectionObserver" in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { countUp(e.target); cio.unobserve(e.target); }
      });
    }, { threshold: 0.4 });
    counters.forEach(function (c) { cio.observe(c); });
  } else { counters.forEach(countUp); }

  /* ---------- header + back to top ---------- */
  var nav = document.getElementById("nav");
  var backTop = document.getElementById("back-top");
  var stats = document.getElementById("numbers");
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (nav) {
      nav.classList.toggle("is-over-content", y > 28);
      var contents = stats && stats.querySelector(".stats");
      var limits = contents && contents.getBoundingClientRect();
      var overStats = !!(limits && limits.top < 83 && limits.bottom > 0);
      nav.classList.toggle("is-over-stats", overStats);
    }
    if (backTop) backTop.classList.toggle("is-on", y > 600);
    lastY = y; ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
  document.addEventListener("keydown",function(e){if (e.key === "Tab") document.documentElement.classList.add("keyboard-nav");},true);
  document.addEventListener("pointerdown",function(e){if (!e.target.closest("#nav,#menu")) document.documentElement.classList.remove("keyboard-nav");},true);
  if (backTop) backTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });
  var footTop = document.getElementById("to-top");
  if (footTop) footTop.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
  });

  /* ---------- active link ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll("main section[id]"));
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav__links a"));
  if ("IntersectionObserver" in window && links.length) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        var id = e.target.id;
        links.forEach(function (l) {
          l.classList.toggle("is-active", l.getAttribute("href") === "#" + id);
        });
      });
    }, { rootMargin: "-42% 0px -52% 0px" });
    sections.forEach(function (s) { sio.observe(s); });
  }

  /* ---------- mobile menu ---------- */
  var burger = document.getElementById("burger");
  var menu = document.getElementById("menu");
  var main = document.getElementById("top");
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    menu.inert = true;
    if (main) main.inert = false;
    burger.setAttribute("aria-expanded", "false");
    burger.setAttribute("aria-label", document.documentElement.lang === "ar" ? "فتح القائمة" : "Open menu");
    body.classList.remove("is-locked");
  }
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      menu.setAttribute("aria-hidden", String(!open));
      menu.inert = !open;
      if (main) main.inert = open;
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", document.documentElement.lang === "ar" ? (open ? "إغلاق القائمة" : "فتح القائمة") : (open ? "Close menu" : "Open menu"));
      body.classList.toggle("is-locked", open);
    });
    document.addEventListener("keydown", function(e){if (e.key === "Escape" && menu.classList.contains("is-open")) {closeMenu();burger.focus();}});
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function(){closeMenu();if (a.hasAttribute("download")) burger.focus();}); });
  }

})();
