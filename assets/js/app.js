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
  /* cards are re-built on language switch and on column change; expose the
     same observer so re-rendered cards reveal instead of staying at opacity 0 */
  window.__watchReveals = watch;

  /* ---------- counters: final value only, never mid-animation ---------- */
  /* the live-demo number is derived from the project data, never typed in */
  var liveN = (window.PROJECTS || []).filter(function (p) { return p.url && p.url.trim(); }).length;
  var liveEl = document.getElementById("live-count");
  if (liveEl && liveN) { liveEl.setAttribute("data-count", String(liveN)); liveEl.textContent = String(liveN).padStart(2, "0"); }

  Array.prototype.slice.call(document.querySelectorAll(".count")).forEach(function (el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var pad = parseInt(el.getAttribute("data-pad") || "0", 10);
    if (!isNaN(target)) el.textContent = String(target).padStart(pad, "0");
  });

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


  /* ---------- hero name types itself out, one character at a time ---------- */
  function typeName() {
    if (reduce) return;
    var name = document.querySelector(".hero__name");
    if (!name || name.dataset.typed === "1") return;
    var personal = name.getAttribute("data-name") === "personal";
    var host = name.querySelector(personal ? ".hn--lat.hn--alt" : ".hn--lat.hn--formal");
    if (!host) return;
    name.dataset.typed = "1";
    var i = 0;
    (function walk(node) {
      for (var n = node.firstChild; n; ) {
        var next = n.nextSibling;
        if (n.nodeType === 3) {
          var frag = document.createDocumentFragment();
          for (var c = 0; c < n.nodeValue.length; c++) {
            var sp = document.createElement("span");
            sp.className = "ch";
            sp.style.setProperty("--ch", i++);
            sp.textContent = n.nodeValue.charAt(c);
            frag.appendChild(sp);
          }
          node.replaceChild(frag, n);
        } else if (n.nodeType === 1) { walk(n); }
        n = next;
      }
    })(host);
    if (!i) return;
    name.classList.add("typing");
    void name.offsetWidth;
    name.classList.add("run");
    window.setTimeout(function () { name.classList.remove("typing", "run"); }, (i - 1) * 175 + 600);
  }
  document.addEventListener("portfolio:hero-ready", typeName);

  /* ---------- hero name: the formal name, or the name she goes by ---------- */
  (function () {
    var name = document.querySelector(".hero__name");
    var btns = [].slice.call(document.querySelectorAll(".nameswitch__opt"));
    if (!name || !btns.length) return;
    var KEY = "portfolio:name";
    var latFormal = name.querySelector(".hn--lat.hn--formal");
    var latAlt = name.querySelector(".hn--lat.hn--alt");
    var src = new Map();
    [latFormal, latAlt].forEach(function (el) { if (el) src.set(el, el.innerHTML); });

    function words(set) {
      return set === "personal" ? { en: "Shah Shah", ar: "شهشه" } : { en: "Shahd Saber", ar: "شهد صابر" };
    }
    function paint(set) {
      name.setAttribute("data-name", set);
      btns.forEach(function (b) {
        var on = b.getAttribute("data-name-set") === set;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      var w = words(set);
      name.setAttribute("aria-label", document.documentElement.lang === "ar" ? w.ar : w.en);
      var introWords = document.querySelectorAll(".intro__words span");
      if (introWords.length === 2) {
        var parts = set === "personal" ? ["SHAH", "SHAH"] : ["SHAHD", "SABER"];
        introWords[0].textContent = parts[0];
        introWords[1].textContent = parts[1];
      }
    }
    function typeInto(host) {
      if (!host || reduce) return;
      host.innerHTML = src.get(host);
      var i = 0;
      (function walk(node) {
        for (var n = node.firstChild; n; ) {
          var next = n.nextSibling;
          if (n.nodeType === 3) {
            var frag = document.createDocumentFragment();
            for (var c = 0; c < n.nodeValue.length; c++) {
              var sp = document.createElement("span");
              sp.className = "ch";
              sp.style.setProperty("--ch", i++);
              sp.textContent = n.nodeValue.charAt(c);
              frag.appendChild(sp);
            }
            node.replaceChild(frag, n);
          } else if (n.nodeType === 1) { walk(n); }
          n = next;
        }
      })(host);
      if (!i) return;
      host.classList.remove("typing", "run");
      void host.offsetWidth;
      host.classList.add("typing", "run");
      window.setTimeout(function () { host.classList.remove("typing", "run"); }, (i - 1) * 70 + 600);
    }
    function set(next, animate) {
      var current = name.getAttribute("data-name") || "formal";
      if (next === current) return;
      paint(next);
      try { localStorage.setItem(KEY, next); } catch (e) {}
      if (!animate) return;
      if (document.documentElement.lang === "ar") return; /* Arabic joins letter to letter, so it cross-fades instead */
      typeInto(next === "personal" ? latAlt : latFormal);
    }
    var stored = "formal";
    try { stored = localStorage.getItem(KEY) === "personal" ? "personal" : "formal"; } catch (e) {}
    paint(stored);
    btns.forEach(function (b) {
      b.addEventListener("click", function () { set(b.getAttribute("data-name-set"), true); });
    });
  })();
})();