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
        if (p.closest && p.closest("[data-no-i18n]")) return NodeFilter.FILTER_REJECT;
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
    collectIfNeeded();
    nodes.forEach(function (rec) {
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
    var lab = document.getElementById("lang-label");
    if (lab) lab.textContent = l === "ar" ? "EN" : "AR";
    var lb = document.getElementById("lang");
    if (lb) lb.setAttribute("aria-label", l === "ar" ? "Switch to English" : "التبديل إلى العربية");
    document.title = l === "ar" ? (AR["Shahd Saber — Junior Full-Stack Web Developer"] || document.title) : "Shahd Saber — Junior Full-Stack Web Developer";
    if (window.__renderWork) window.__renderWork();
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
    applyLang(next);
  });
  var savedLang = localStorage.getItem(LANG_KEY) || "en";
  if (savedLang === "ar") applyLang("ar", true);

  /* ---------------- theme ---------------- */
  var THEME_KEY = "shahd-theme";
  var themeBtn = document.getElementById("theme");
  function setTheme(t) {
    html.setAttribute("data-theme", t);
    localStorage.setItem(THEME_KEY, t);
    if (themeBtn) themeBtn.setAttribute("aria-label", t === "dark" ? "Switch to light" : "Switch to dark");
  }
  if (themeBtn) themeBtn.addEventListener("click", function () {
    var next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    setTheme(next);
    Loader.run(next === "dark" ? "Night mode" : "Day mode", 300);
    Sound.click();
  });
  setTheme(localStorage.getItem(THEME_KEY) || "light");

  /* ---------------- mute ---------------- */
  var soundBtn = document.getElementById("sound");
  if (soundBtn) {
    soundBtn.setAttribute("aria-pressed", String(!Sound.isOn()));
    soundBtn.addEventListener("click", function () {
      var on = Sound.toggle();
      soundBtn.setAttribute("aria-pressed", String(!on));
      soundBtn.setAttribute("aria-label", on ? "Mute sound" : "Unmute sound");
      Loader.run(on ? "Sound on" : "Muted", 240);
    });
  }

  /* ---------------- sound on every action ---------------- */
  document.addEventListener("pointerover", function (e) {
    var t = e.target.closest && e.target.closest("a,button,.proj__shot,.svc__card");
    if (t && t !== window.__lastHover) { window.__lastHover = t; Sound.hover(); }
  }, { passive: true });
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

  /* ---------------- assistant ---------------- */
  var assist = document.getElementById("assist");
  var chatBtn = document.getElementById("chat");
  var closeBtn = document.getElementById("assist-close");
  var log = document.getElementById("assist-log");
  var form = document.getElementById("assist-form");
  var input = document.getElementById("assist-input");
  var chips = document.getElementById("assist-chips");

  var KB = {
    en: {
      title: "Ask about Shahd",
      sub: "Answers from this page",
      placeholder: "Ask about her work, stack, availability",
      greet: "Hi. I can tell you what Shahd builds, the stack she works in, her projects, her background or how to reach her.",
      chips: ["What does she build?", "Which stack?", "Show me her projects", "Is she available?", "How do I contact her?"],
      answers: [
        { k: ["project", "work", "built", "portfolio", "case"], a: "Seven products: Waste to Value (graduation project), Dental Clinic, Restaurant System, Small Pro ERP, TripFit, GigZ and Tafseelk. Four of them are on this page with screenshots; scroll to Works." },
        { k: ["stack", "tech", "laravel", "php", "react", "mysql", "javascript", "skill", "language"], a: "Laravel and PHP on the server, MySQL underneath, React and JavaScript on the front, with hand-written HTML and CSS, and Git for version control." },
        { k: ["study", "university", "degree", "education", "graduate", "graduated", "capital", "helwan"], a: "She graduates in 2026 in Business Information Systems from Capital University, formerly Helwan University." },
        { k: ["available", "hire", "job", "freelance", "work with", "start", "open"], a: "She is available now, for a junior full-stack role or freelance work. Start a project from the hero or email her directly." },
        { k: ["contact", "email", "reach", "linkedin", "github", "phone"], a: "shahdssaber123@gmail.com, or LinkedIn at linkedin.com/in/shahdsaber. GitHub is github.com/shahdssaber123-bit." },
        { k: ["certificat", "depi", "meta", "course", "award"], a: "Four certificates, including a Certificate of Appreciation for leading a team on the DEPI Software Development programme, and 20 hours in the Meta AI Academy." },
        { k: ["service", "offer", "do for", "help me", "price", "cost", "quote"], a: "Web applications end to end, ERP and dashboard systems, online stores, and front-end work in React. Pricing depends on scope, so it is worth a short message." },
        { k: ["where", "based", "location", "live", "cairo", "obour", "egypt"], a: "Obour, Qalyubia, Egypt. She works remotely and on site." },
        { k: ["who", "about", "her", "shahd"], a: "Shahd Saber Abdelmohsen, a junior full-stack web developer and a 2026 Business Information Systems graduate. She has built seven products so far, from a dental clinic system to an ERP." }
      ],
      fallback: "I answer from what is on this page, so I may not have that one. Try her projects, her stack, her background, availability, or how to reach her, or email shahdssaber123@gmail.com."
    },
    ar: {
      title: "اسأل عن شهد",
      sub: "إجابات من هذه الصفحة",
      placeholder: "اسأل عن عملها أو تقنياتها أو توفرها",
      greet: "أهلًا. أقدر أقولك شهد بتبني إيه، والتقنيات اللي بتشتغل بيها، ومشاريعها، وخلفيتها، وإزاي تتواصل معاها.",
      chips: ["بتبني إيه؟", "إيه التقنيات؟", "وريني مشاريعها", "متاحة للعمل؟", "إزاي أتواصل معاها؟"],
      answers: [
        { k: ["مشروع", "مشاريع", "أعمال", "شغل", "بورتوفوليو"], a: "سبعة منتجات: Waste to Value (مشروع التخرج)، ونظام عيادة أسنان، ونظام مطعم، وSmall Pro ERP، وTripFit، وGigZ، وTafseelk. أربعة منهم معروضين هنا بصور، انزل لقسم الأعمال." },
        { k: ["تقني", "تقنيات", "لارافيل", "بي إتش بي", "رياكت", "ماي سيكول", "جافا", "مهارات"], a: "Laravel وPHP على الخادم، وMySQL في قاعدة البيانات، وReact وJavaScript في الواجهة، مع HTML وCSS مكتوبين يدويًا، وGit لإدارة الإصدارات." },
        { k: ["دراسة", "جامعة", "كلية", "تخرج", "بكالوريوس", "كابيتال", "حلوان"], a: "بتتخرج 2026 في نظم معلومات الأعمال من جامعة كابيتال، سابقًا جامعة حلوان." },
        { k: ["متاحة", "شغل", "وظيفة", "فريلانس", "توظيف", "أبدأ"], a: "متاحة الآن، لدور مبتدئ في تطوير الويب المتكامل أو عمل حر. ابدأ مشروعًا من أعلى الصفحة أو ابعتلها إيميل." },
        { k: ["تواصل", "إيميل", "ايميل", "لينكد", "جيت", "تليفون", "رقم"], a: "shahdssaber123@gmail.com، أو لينكد إن على linkedin.com/in/shahdsaber، وجيت هَب على github.com/shahdssaber123-bit." },
        { k: ["شهادة", "شهادات", "دبي", "ميتا", "كورس", "تدريب"], a: "أربع شهادات، منها شهادة تقدير لقيادة فريق في برنامج DEPI لتطوير البرمجيات، و20 ساعة في أكاديمية Meta للذكاء الاصطناعي." },
        { k: ["خدمة", "خدمات", "بتقدم", "سعر", "تكلفة", "أسعار"], a: "تطبيقات ويب كاملة، وأنظمة ERP ولوحات تحكم، ومتاجر إلكترونية، وشغل واجهات بـReact. السعر بيتحدد حسب حجم الشغل، فالأفضل رسالة قصيرة." },
        { k: ["فين", "مكان", "مقيمة", "القاهرة", "العبور", "مصر"], a: "العبور، القليوبية، مصر. وبتشتغل عن بُعد وفي المكان." },
        { k: ["مين", "عنها", "شهد", "نبذة"], a: "شهد صابر عبد المحسن، مطوّرة ويب متكاملة المكدّس، وخريجة 2026 في نظم معلومات الأعمال. بنت سبعة منتجات حتى الآن، من نظام عيادة أسنان إلى نظام ERP." }
      ],
      fallback: "بجاوب من محتوى الصفحة دي، فممكن ميكونش عندي الإجابة. جرّب تسأل عن مشاريعها أو تقنياتها أو خلفيتها أو توفرها أو طريقة التواصل، أو ابعت إيميل على shahdssaber123@gmail.com."
    }
  };

  function kb() { return KB[lang()] || KB.en; }

  function addMsg(text, me) {
    if (!log) return null;
    var d = document.createElement("div");
    d.className = "assist__msg" + (me ? " assist__msg--me" : "");
    d.innerHTML = text;
    log.appendChild(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }

  function answer(q) {
    var s = (q || "").toLowerCase();
    var list = kb().answers;
    for (var i = 0; i < list.length; i++) {
      for (var j = 0; j < list[i].k.length; j++) {
        if (s.indexOf(list[i].k[j]) !== -1) return list[i].a;
      }
    }
    return kb().fallback;
  }

  function ask(q) {
    if (!q || !q.trim()) return;
    addMsg(q.replace(/[<>&]/g, ""), true);
    Loader.show(lang() === "ar" ? "بيدوّر" : "Looking");
    setTimeout(function () {
      Loader.hide();
      addMsg(answer(q));
      Sound.success();
    }, 420);
  }

  function fillChips() {
    if (!chips) return;
    chips.innerHTML = "";
    kb().chips.forEach(function (c) {
      var b = document.createElement("button");
      b.type = "button"; b.textContent = c;
      b.addEventListener("click", function () { ask(c); });
      chips.appendChild(b);
    });
  }

  function openAssist() {
    if (!assist) return;
    assist.classList.add("is-open");
    assist.setAttribute("aria-hidden", "false");
    if (chatBtn) chatBtn.classList.add("is-active");
    if (!log.dataset.ready) {
      var t = kb();
      var head = document.querySelector("#assist-title"), sub = document.querySelector("#assist-sub");
      if (head) head.textContent = t.title;
      if (sub) sub.textContent = t.sub;
      if (input) input.placeholder = t.placeholder;
      addMsg(t.greet);
      fillChips();
      log.dataset.ready = "1";
    }
    Loader.run(lang() === "ar" ? "جارٍ الفتح" : "Opening", 260);
    Sound.open();
    setTimeout(function () { if (input) input.focus(); }, 260);
  }
  function closeAssist() {
    if (!assist) return;
    assist.classList.remove("is-open");
    assist.setAttribute("aria-hidden", "true");
    if (chatBtn) chatBtn.classList.remove("is-active");
  }
  if (chatBtn) chatBtn.addEventListener("click", function () { assist.classList.contains("is-open") ? closeAssist() : openAssist(); });
  if (closeBtn) closeBtn.addEventListener("click", closeAssist);
  if (form) form.addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); input.value = ""; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAssist(); });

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

  // marquee speeds up a little with scroll velocity, then settles
  var tracks = document.querySelectorAll(".ribbon__track,.band__track");
  var lastY = window.scrollY, vel = 0;
  window.addEventListener("scroll", function () {
    var y = window.scrollY; vel = Math.min(6, Math.abs(y - lastY) / 12); lastY = y;
    tracks.forEach(function (t) { t.style.animationDuration = (44 - vel * 5).toFixed(0) + "s"; });
  }, { passive: true });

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
})();
