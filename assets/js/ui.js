/* ============================================================
   Shahd Saber — interaction layer
   language switch, theme, UI sound, loader, assistant, motion
   ============================================================ */
(function () {
  "use strict";
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var html = document.documentElement;

  /* ---------------- sound (small UI ticks only, never music) ---------------- */
  var Sound = (function () {
    var ctx = null, armed = false;
    var on = localStorage.getItem("shahd-sound") !== "off";
    function ensure() {
      if (!ctx) {
        var C = window.AudioContext || window.webkitAudioContext;
        if (!C) return null;
        ctx = new C();
      }
      if (ctx.state === "suspended") ctx.resume();
      return ctx;
    }
    function tone(freq, dur, type, vol, glide) {
      if (!on || !armed) return;
      var c = ensure(); if (!c) return;
      var o = c.createOscillator(), g = c.createGain();
      o.type = type || "sine";
      o.frequency.setValueAtTime(freq, c.currentTime);
      if (glide) o.frequency.exponentialRampToValueAtTime(glide, c.currentTime + dur);
      g.gain.setValueAtTime(0, c.currentTime);
      g.gain.linearRampToValueAtTime(vol, c.currentTime + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
      o.connect(g); g.connect(c.destination);
      o.start(); o.stop(c.currentTime + dur + 0.02);
    }
    function arm() { armed = true; ensure(); window.removeEventListener("pointerdown", arm); window.removeEventListener("keydown", arm); }
    window.addEventListener("pointerdown", arm, { once: true });
    window.addEventListener("keydown", arm, { once: true });
    return {
      click: function () { tone(520, 0.07, "triangle", 0.05, 460); },
      hover: function () { tone(880, 0.035, "sine", 0.018); },
      open: function () { tone(392, 0.16, "sine", 0.045, 588); },
      success: function () { tone(660, 0.12, "sine", 0.05, 880); setTimeout(function () { tone(990, 0.16, "sine", 0.04); }, 90); },
      error: function () { tone(220, 0.2, "sine", 0.05, 160); },
      isOn: function () { return on; },
      toggle: function () { on = !on; localStorage.setItem("shahd-sound", on ? "on" : "off"); if (on) { armed = true; tone(600, 0.1, "sine", 0.05); } return on; }
    };
  })();

  /* ---------------- loader ---------------- */
  var Loader = (function () {
    var el = document.getElementById("loader"), label = document.getElementById("loader-label");
    var t0 = 0, timer = null;
    function show(text) {
      if (!el) return;
      if (label && text) label.textContent = text;
      el.classList.add("is-on");
      el.setAttribute("aria-hidden", "false");
      t0 = Date.now();
    }
    function hide() {
      if (!el) return;
      var wait = Math.max(0, 300 - (Date.now() - t0));
      clearTimeout(timer);
      timer = setTimeout(function () {
        el.classList.remove("is-on");
        el.setAttribute("aria-hidden", "true");
      }, wait);
    }
    function run(text, ms, done) {
      show(text);
      setTimeout(function () { hide(); if (done) done(); }, ms);
    }
    return { show: show, hide: hide, run: run };
  })();

  /* ---------------- language ---------------- */
  var AR = window.I18N_AR || {};
  var LANG_KEY = "shahd-lang";
  var nodes = [];
  function collect() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        var tag = p.nodeName;
        if (tag === "SCRIPT" || tag === "STYLE") return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest("[data-no-i18n], #loader, .count, .rule")) return NodeFilter.FILTER_REJECT;
        return n.nodeValue.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT;
      }
    });
    var n;
    while ((n = walker.nextNode())) nodes.push({ node: n, en: n.nodeValue });
  }
  // bidi isolation without control characters: <bdi> around each Latin run.
  // The previous version inserted U+2066/U+2069 into the text, and the Arabic
  // font stack drew a visible "g"-shaped glyph for the PDI. Never inject them.
  var LATIN = /([A-Za-z0-9](?:[A-Za-z0-9\/\-\.\+#&]*[A-Za-z0-9\/#&])?)/g;
  function richInto(host, str) {
    host.textContent = "";
    var idx = 0, m;
    LATIN.lastIndex = 0;
    while ((m = LATIN.exec(str))) {
      if (m.index > idx) host.appendChild(document.createTextNode(str.slice(idx, m.index)));
      var prev = host.lastChild ? host.lastChild.textContent : "";
      if (/[\u0648]$/.test(prev)) host.appendChild(document.createTextNode("\u2009"));
      var b = document.createElement("bdi");
      b.textContent = m[1];
      host.appendChild(b);
      idx = m.index + m[1].length;
    }
    if (idx < str.length) host.appendChild(document.createTextNode(str.slice(idx)));
  }
  function ensureHost(rec) {
    if (rec.host) return rec.host;
    var h = document.createElement("span");
    h.className = "bidi";
    rec.node.parentNode.replaceChild(h, rec.node);
    rec.host = h;
    return h;
  }
  function lang() { return html.getAttribute("lang") === "ar" ? "ar" : "en"; }

  function applyLang(l, silent) {
    document.dispatchEvent(new Event("portfolio:language"));
    collectIfNeeded();
    nodes.forEach(function (rec) {
      if (!rec.host && !rec.node.isConnected) return;
      var raw = rec.en, key = raw.trim();
      if (l === "ar" && Object.prototype.hasOwnProperty.call(AR, key)) {
        var lead = raw.match(/^\s*/)[0], trail = raw.match(/\s*$/)[0];
        richInto(ensureHost(rec), lead + AR[key] + trail);
      } else if (rec.host) {
        rec.host.textContent = raw;
      } else {
        rec.node.nodeValue = raw;
      }
    });
    html.setAttribute("lang", l);
    html.setAttribute("dir", l === "ar" ? "rtl" : "ltr");
    var hn = document.getElementById("hero-title");
    if (hn) {
      hn.setAttribute("data-script", l === "ar" ? "ar" : "lat");
      var pn = hn.getAttribute("data-name") === "personal";
      hn.setAttribute("aria-label", l === "ar" ? (pn ? "شهشه" : "شهد صابر") : (pn ? "Shah Shah" : "Shahd Saber"));
      if (!silent) hn.setAttribute("data-flip", "off");
    }
    var lab = document.getElementById("lang-label");
    if (lab) lab.textContent = l === "ar" ? "EN" : "AR";
    var lb = document.getElementById("lang");
    if (lb) lb.setAttribute("aria-label", l === "ar" ? "EN، التبديل إلى الإنجليزية" : "AR, switch to Arabic");
    document.title = l === "ar" ? (AR["Shahd Saber — Junior Full-Stack Web Developer"] || document.title) : "Shahd Saber — Junior Full-Stack Web Developer";
    var labelPairs = [["#chat, #chat-nav", "Contact Shahd", "تواصل مع شهد"], [".nav__mark", "Shahd Saber, home", "شهد صابر، الرئيسية"], ["#back-top", "Back to top", "العودة إلى أعلى الصفحة"], [".nav__links", "Sections", "الأقسام"], [".menu__nav", "Mobile sections", "أقسام الموقع"], ["#numbers", "Numbers", "أرقام"], [".about__main", "Portrait of Shahd Saber", "صورة شهد صابر"], [".hero__figure img", "Shahd Saber", "شهد صابر"]];
    labelPairs.forEach(function(pair){document.querySelectorAll(pair[0]).forEach(function(el){el.setAttribute(el.tagName === "IMG" ? "alt" : "aria-label", pair[l === "ar" ? 2 : 1]);});});
    var sound = document.getElementById("sound");
    if (sound) sound.setAttribute("aria-label", l === "ar" ? (Sound.isOn() ? "كتم الصوت" : "تشغيل الصوت") : (Sound.isOn() ? "Mute sound" : "Unmute sound"));
    var menu = document.getElementById("burger");
    if (menu) menu.setAttribute("aria-label", l === "ar" ? (menu.getAttribute("aria-expanded") === "true" ? "إغلاق القائمة" : "فتح القائمة") : (menu.getAttribute("aria-expanded") === "true" ? "Close menu" : "Open menu"));
    if (window.__renderWork) window.__renderWork();
    if (window.__renderCerts) window.__renderCerts();
    if (!silent) {
      Loader.run(l === "ar" ? "جارٍ التحميل" : "Loading", 320);
      Sound.open();
    }
  }
  var collected = false;
  function collectIfNeeded() { if (!collected) { collect(); collected = true; } }

  var langBtn = document.getElementById("lang");
  if (langBtn) langBtn.addEventListener("click", function () {
    var next = lang() === "ar" ? "en" : "ar";
    localStorage.setItem(LANG_KEY, next);
    if (!reduce && typeof document.startViewTransition === "function") document.startViewTransition(function () {applyLang(next,true);});
    else applyLang(next,true);
    Sound.open();
  });
  collectIfNeeded();
  var savedLang = localStorage.getItem(LANG_KEY) || "en";
  if (savedLang === "ar") applyLang("ar", true);

  /* ---------------- theme: light only, by design ---------------- */
  try { localStorage.removeItem("shahd-theme"); } catch (e) {}
  html.removeAttribute("data-theme");

  /* ---------------- mute ---------------- */
  var soundBtn = document.getElementById("sound");
  if (soundBtn) {
    soundBtn.setAttribute("aria-pressed", String(!Sound.isOn()));
    soundBtn.addEventListener("click", function () {
      var on = Sound.toggle();
      soundBtn.setAttribute("aria-pressed", String(!on));
      soundBtn.setAttribute("aria-label", lang() === "ar" ? (on ? "كتم الصوت" : "تشغيل الصوت") : (on ? "Mute sound" : "Unmute sound"));
      Loader.run(lang() === "ar" ? (on ? "الصوت يعمل" : "تم كتم الصوت") : (on ? "Sound on" : "Muted"), 240);
    });
  }

  /* ---------------- sound on every action ---------------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a,button");
    if (!a) return;
    Sound.click();
    var href = a.getAttribute("href") || "";
    if (a.target === "_blank" || /^mailto:|\.pdf$/.test(href)) {
      Loader.run(lang() === "ar" ? "جارٍ الفتح" : "Opening", 420);
      Sound.open();
    } else if (href.charAt(0) === "#" && href.length > 1) {
      Loader.run(lang() === "ar" ? "جارٍ الانتقال" : "Jumping", 260);
    }
  });

  /* Mailto leaves the final send in the visitor's email app. */
  var composer = document.getElementById("contact-form");
  if (composer) composer.addEventListener("submit", function (e) {
    e.preventDefault();
    var data = new FormData(composer);
    var name = String(data.get("name") || "").trim().replace(/[\r\n]+/g," ");
    var email = String(data.get("email") || "").trim();
    var message = String(data.get("message") || "").trim();
    if (!name || !message) return;
    var arabic = lang() === "ar";
    var subject = (arabic ? "استفسار عن مشروع من " : "Project enquiry from ") + name;
    var bodyText = message + "\r\n\r\n" + name + "\r\n" + email;
    var address = document.querySelector(".contact__mail").getAttribute("href");
    window.location.href = address + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(bodyText);
  });

  /* ---------------- motion ---------------- */
  // scroll progress line
  var bar = document.createElement("div");
  bar.className = "progress";
  document.body.appendChild(bar);
  var heroFig = document.querySelector(".hero__figure");
  var ticking = false;
  function onScroll() {
    var h = document.documentElement;
    var p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
    bar.style.transform = "scaleX(" + Math.min(1, Math.max(0, p)) + ")";
    if (heroFig && !reduce && window.scrollY < window.innerHeight * 1.2) {
      heroFig.style.setProperty("--py", (window.scrollY * 0.12).toFixed(1) + "px");
    }
    ticking = false;
  }
  window.addEventListener("scroll", function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  onScroll();

  // section headings arrive with a wipe
  if (!reduce && "IntersectionObserver" in window) {
    var hio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("is-wipe"); hio.unobserve(e.target); } });
    }, { threshold: 0.25 });
    document.querySelectorAll(".h2,.card-h,.cta__title").forEach(function (el) { hio.observe(el); });
    // safety net: a heading must never stay hidden if the observer misses it
    setTimeout(function () {
      document.querySelectorAll(".h2,.card-h,.cta__title").forEach(function (el) { el.classList.add("is-wipe"); });
    }, 700);
  }

  // about: More / Less
  (function () {
    var btn = document.querySelector(".about__more-btn");
    var box = document.getElementById("about-more");
    if (!btn || !box) return;
    var lbl = btn.querySelector(".about__more-lbl");
    function sync() {
      var open = btn.getAttribute("aria-expanded") === "true";
      var ar = document.documentElement.getAttribute("lang") === "ar";
      if (lbl) lbl.textContent = open ? (ar ? "أقل" : "Less") : (ar ? "المزيد" : "More");
      btn.setAttribute("aria-label", open ? (ar ? "إخفاء النص الكامل" : "Show less about Shahd") : (ar ? "اقرأ المزيد عن شهد" : "Read more about Shahd"));
    }
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", open ? "false" : "true");
      box.hidden = open;
      sync();
      if (!open && !reduce) {
        box.style.opacity = "0";
        requestAnimationFrame(function () { box.style.transition = "opacity .28s ease"; box.style.opacity = "1"; });
      }
    });
    document.addEventListener("portfolio:language", sync);
    sync();
  })();
})();

/* ---------- certificate lightbox ---------- */
(function () {
  var box = document.getElementById("lbx");
  if (!box) return;
  var img = box.querySelector(".lbx__img");
  var closeBtn = box.querySelector(".lbx__close");
  var opener = null;
  function open(btn) {
    var full = btn.getAttribute("data-full");
    if (!full) return;
    opener = btn;
    img.src = full;
    img.alt = btn.getAttribute("aria-label") ? btn.getAttribute("aria-label").replace("View the ","").replace(" full size","") : "Certificate";
    box.hidden = false;
    document.body.classList.add("lbx-open");
    closeBtn.focus();
  }
  function close() {
    if (box.hidden) return;
    box.hidden = true;
    img.removeAttribute("src");
    document.body.classList.remove("lbx-open");
    if (opener && opener.focus) opener.focus();
    opener = null;
  }
  document.addEventListener("click", function (e) {
    var btn = e.target.closest && e.target.closest(".crt__view, .crt__scan");
    if (btn) { e.preventDefault(); open(btn); return; }
    if (!box.hidden && (e.target === box || e.target === closeBtn || closeBtn.contains(e.target))) close();
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !box.hidden) close();
  });
})();
