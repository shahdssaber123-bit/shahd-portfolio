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

    // type the name letter by letter
    var nameEl = intro.querySelector("[data-type]");
    var chars = "SHAHD SABER".split("");
    nameEl.textContent = "";
    chars.forEach(function (c) {
      var s = document.createElement("span");
      s.textContent = c === " " ? "\u00A0" : c;
      nameEl.appendChild(s);
    });
    var letters = nameEl.querySelectorAll("span");

    requestAnimationFrame(function () {
      intro.classList.add("is-draw");
      setTimeout(function () { intro.classList.add("is-rule"); }, 170);
      letters.forEach(function (l, i) {
        setTimeout(function () { l.classList.add("is-on"); }, 340 + i * 26);
      });
    });

    setTimeout(function () {
      intro.classList.add("is-gone");
    }, 820);

    setTimeout(function () {
      intro.classList.add("is-done");
      if (curtain) curtain.classList.add("is-up");
    }, 1060);

    setTimeout(function () {
      if (curtain) { curtain.classList.remove("is-up"); curtain.classList.add("is-out"); }
      if (hero) hero.classList.add("is-in");
      body.classList.remove("is-locked");
    }, 1520);

    setTimeout(function () {
      if (curtain) curtain.classList.add("is-done");
    }, 2200);
  }

  if (document.readyState === "complete") runIntro();
  else window.addEventListener("load", runIntro, { once: true });

  /* ---------- scroll reveals ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll("[data-reveal]"));
  var sheads = Array.prototype.slice.call(document.querySelectorAll(".shead"));

  if ("IntersectionObserver" in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
    revealEls.forEach(function (el) { io.observe(el); });
    sheads.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add("is-in"); });
    sheads.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- counters ---------- */
  function countUp(el) {
    var target = parseInt(el.getAttribute("data-count"), 10);
    var pad = parseInt(el.getAttribute("data-pad") || "0", 10);
    if (reduce) { el.textContent = String(target).padStart(pad, "0"); return; }
    var start = null;
    var dur = 1400;
    function tick(now) {
      if (start === null) start = now;
      var p = Math.min((now - start) / dur, 1);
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
    }, { threshold: 0.5 });
    counters.forEach(function (c) { cio.observe(c); });
  } else {
    counters.forEach(countUp);
  }

  /* ---------- header ---------- */
  var nav = document.getElementById("nav");
  var lastY = window.scrollY;
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    if (nav) {
      nav.classList.toggle("is-stuck", y > 8);
      if (y > 220 && y > lastY + 6) nav.classList.add("is-hidden");
      else if (y < lastY - 6 || y < 220) nav.classList.remove("is-hidden");
    }
    // subtle portrait drift, always upward
    var portrait = document.querySelector(".hero__portrait img");
    if (portrait && !reduce && y < window.innerHeight) {
      portrait.style.transform = "translateY(" + Math.min(y * 0.06, 26) + "px)";
    }
    lastY = y;
    ticking = false;
  }
  window.addEventListener("scroll", function () {
    if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  onScroll();

  /* ---------- active nav link ---------- */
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
    }, { rootMargin: "-45% 0px -50% 0px" });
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
    burger.setAttribute("aria-label", "Open menu");
    body.classList.remove("is-locked");
  }
  if (burger && menu) {
    burger.addEventListener("click", function () {
      var open = menu.classList.toggle("is-open");
      menu.setAttribute("aria-hidden", String(!open));
      burger.setAttribute("aria-expanded", String(open));
      burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      body.classList.toggle("is-locked", open);
    });
    menu.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", closeMenu);
    });
  }

  /* ---------- project grid ---------- */
  var grid = document.getElementById("work-grid");
  var lightbox = document.getElementById("lightbox");
  var lbImg = document.getElementById("lightbox-img");
  var lbCap = document.getElementById("lightbox-cap");
  var lbClose = document.getElementById("lightbox-close");
  var lastFocus = null;

  function openLightbox(proj) {
    if (!lightbox) return;
    lastFocus = document.activeElement;
    lbImg.src = proj.shot;
    lbImg.alt = proj.name + " — full screenshot";
    lbCap.textContent = proj.name + " · screenshot preview · live link coming soon";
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
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { closeLightbox(); closeMenu(); }
  });

  function renderProjects() {
    if (!grid || !window.PROJECTS) return;
    var frag = document.createDocumentFragment();

    window.PROJECTS.forEach(function (p, i) {
      var item = document.createElement("article");
      item.className = "proj" + (i === window.PROJECTS.length - 1 ? " proj--wide" : "");
      item.setAttribute("data-reveal", "");
      item.style.setProperty("--i", String(Math.min(i, 3)));

      var live = p.url && p.url.trim().length > 0;
      var shot = document.createElement(live ? "a" : "button");
      shot.className = "proj__shot";
      if (live) {
        shot.href = p.url;
        shot.target = "_blank";
        shot.rel = "noopener";
        shot.setAttribute("aria-label", "Open " + p.name + " in a new tab");
      } else {
        shot.type = "button";
        shot.setAttribute("aria-label", "Preview " + p.name);
      }

      var img = document.createElement("img");
      img.src = p.shot;
      img.alt = p.name + " — website screenshot";
      img.loading = "lazy";
      img.width = 1200;
      img.height = 750;
      shot.appendChild(img);

      var badge = document.createElement("span");
      badge.className = "proj__open";
      badge.innerHTML = live ? "&#8599;" : "&#43;";
      shot.appendChild(badge);

      if (!live) {
        shot.addEventListener("click", function () { openLightbox(p); });
      }

      var meta = document.createElement("div");
      meta.className = "proj__meta";

      var head = document.createElement("div");
      head.className = "proj__head";
      var name = document.createElement("h3");
      name.className = "proj__name";
      name.textContent = p.name;
      var idx = document.createElement("span");
      idx.className = "proj__idx";
      idx.textContent = String(i + 1).padStart(2, "0") + " / " + String(window.PROJECTS.length).padStart(2, "0");
      head.appendChild(name);
      head.appendChild(idx);

      var line = document.createElement("p");
      line.className = "proj__line";
      line.textContent = p.line;

      var stack = document.createElement("ul");
      stack.className = "proj__stack";
      (p.stack || []).forEach(function (s) {
        var li = document.createElement("li");
        li.textContent = s;
        stack.appendChild(li);
      });

      meta.appendChild(head);
      meta.appendChild(line);
      meta.appendChild(stack);

      item.appendChild(shot);
      item.appendChild(meta);
      frag.appendChild(item);
    });

    grid.appendChild(frag);

    var fresh = grid.querySelectorAll("[data-reveal]");
    if ("IntersectionObserver" in window && !reduce) {
      var pio = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { e.target.classList.add("is-in"); pio.unobserve(e.target); }
        });
      }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
      Array.prototype.forEach.call(fresh, function (el) { pio.observe(el); });
    } else {
      Array.prototype.forEach.call(fresh, function (el) { el.classList.add("is-in"); });
    }
  }

  renderProjects();
})();
