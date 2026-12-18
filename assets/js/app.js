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
    if (reduce || !intro) {
      if (intro) intro.style.display = "none";
      if (curtain) curtain.style.display = "none";
      if (hero) hero.classList.add("is-in");
      body.classList.remove("is-locked");
      return;
    }
    body.classList.add("is-locked");
    var nameEl = intro.querySelector("[data-type]");
    nameEl.textContent = "";
    "SHAHD SABER".split("").forEach(function (c) {
      var s = document.createElement("span");
      s.textContent = c === " " ? "\u00A0" : c;
      nameEl.appendChild(s);
    });
    var letters = nameEl.querySelectorAll("span");
    requestAnimationFrame(function () {
      intro.classList.add("is-draw");
      setTimeout(function () { intro.classList.add("is-rule"); }, 700);
      letters.forEach(function (l, i) {
        setTimeout(function () { l.classList.add("is-on"); }, 1200 + i * 34);
      });
    });
    setTimeout(function () { intro.classList.add("is-gone"); }, 3400);
    setTimeout(function () {
      intro.classList.add("is-done");
    }, 3900);
    setTimeout(function () {
      if (curtain) { curtain.classList.remove("is-up"); curtain.classList.add("is-out"); }
      if (hero) hero.classList.add("is-in");
      body.classList.remove("is-locked");
    }, 4300);
  }
  if (document.readyState === "complete") runIntro();
  else window.addEventListener("load", runIntro, { once: true });

  /* ---------- reveals ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var sheads = Array.prototype.slice.call(document.querySelectorAll(".shead"));
  function watch(list) {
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
  var lastY = window.scrollY, ticking = false;
  function onScroll() {
    var y = window.scrollY;
    if (nav) {
      if (y > 240 && y > lastY + 8) nav.classList.add("is-hidden");
      else if (y < lastY - 8 || y < 240) nav.classList.remove("is-hidden");
    }
    if (backTop) backTop.classList.toggle("is-on", y > 600);
    lastY = y; ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();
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
  function closeMenu() {
    if (!menu) return;
    menu.classList.remove("is-open");
    menu.setAttribute("aria-hidden", "true");
    burger.setAttribute("aria-expanded", "false");
    body.classList.remove("is-locked");
  }
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      menu.setAttribute("aria-hidden", String(!open));
      burger.setAttribute("aria-expanded", String(open));
      body.classList.toggle("is-locked", open);
    });
    menu.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", closeMenu); });
  }

  /* ---------- work grid ---------- */
  var grid = document.getElementById("work-grid");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCap = document.getElementById("lightbox-cap");
  var lbClose = document.getElementById("lightbox-close");
  var lastFocus = null;

  function openLightbox(p) {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    lbImg.src = (document.documentElement.getAttribute("lang") === "ar" && p.shotAr) ? p.shotAr : p.shot;
    lbImg.alt = p.name + " — full view";
    var ar = document.documentElement.getAttribute("lang") === "ar";
    lbCap.textContent = (ar && p.nameAr ? p.nameAr : p.name) + (ar ? " · معاينة" : " · preview");
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    body.classList.add("is-locked");
    if (lbClose) lbClose.focus();
  }
  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    body.classList.remove("is-locked");
    if (lastFocus) lastFocus.focus();
  }
  if (lbClose) lbClose.addEventListener("click", closeLightbox);
  if (lightbox) lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeLightbox(); closeMenu(); }
  });

  function renderProjects() {
    if (!grid || !window.PROJECTS) return;
    grid.innerHTML = "";
    var frag = document.createDocumentFragment();
    window.PROJECTS.forEach(function (p, i) {
      var item = document.createElement("article");
      item.className = "proj";
      item.setAttribute("data-reveal", "");
      item.style.setProperty("--i", String(Math.min(i, 3)));

      var live = p.url && p.url.trim().length > 0;
      var shot = document.createElement(live ? "a" : "button");
      shot.className = "proj__shot";
      if (live) {
        shot.href = p.url; shot.target = "_blank"; shot.rel = "noopener";
        shot.setAttribute("aria-label", "Open " + p.name + " in a new tab");
      } else {
        shot.type = "button";
        shot.setAttribute("aria-label", "Preview " + p.name);
        shot.addEventListener("click", function () { openLightbox(p); });
      }

      var img = document.createElement("img");
      var src = (document.documentElement.getAttribute("lang") === "ar" && p.shotAr) ? p.shotAr : p.shot;
      img.src = src; img.alt = p.name + " preview";
      img.loading = "lazy"; img.width = 1600; img.height = 1000;
      shot.appendChild(img);

      var veil = document.createElement("div");
      veil.className = "proj__veil";
      var isAr = document.documentElement.getAttribute("lang") === "ar";
      var nm = document.createElement("h3");
      nm.className = "proj__name"; nm.textContent = (isAr && p.nameAr) ? p.nameAr : p.name;
      var ln = document.createElement("p");
      ln.className = "proj__line"; ln.textContent = (isAr && p.lineAr) ? p.lineAr : p.line;
      veil.appendChild(nm); veil.appendChild(ln);
      shot.appendChild(veil);

      var open = document.createElement("span");
      open.className = "proj__open";
      open.innerHTML = live ? "&#8599;" : "&#43;";
      shot.appendChild(open);

      var stack = document.createElement("ul");
      stack.className = "proj__stack";
      (p.stack || []).forEach(function (s) {
        var li = document.createElement("li");
        li.textContent = s;
        stack.appendChild(li);
      });

      item.appendChild(shot);
      item.appendChild(stack);
      frag.appendChild(item);
    });
    grid.appendChild(frag);
    watch(Array.prototype.slice.call(grid.querySelectorAll("[data-reveal]")));
  }
  renderProjects();
  window.__renderWork = renderProjects;
})();
