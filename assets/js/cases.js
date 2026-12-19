/* ============================================================
   CASE CARDS — the signature interaction.
   Tapping a card expands it in place into the full case study
   with GSAP Flip, and closes it back into the grid. No page
   navigation, no modal, no route.
   ============================================================ */
(function () {
  "use strict";
  var grid = document.getElementById("work-grid");
  if (!grid) return;

  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var hasFlip = !reduce && !!(window.gsap && window.Flip);
  if (hasFlip) gsap.registerPlugin(Flip);

  var openId = null;

  var L = {
    en: {
      problem: "Problem",
      built: "What I built",
      outcome: "Result",
      stack: "Stack",
      close: "Close",
      open: "Open the case study",
      card: "Case study"
    },
    ar: {
      problem: "المشكلة",
      built: "اللي بنيته",
      outcome: "النتيجة",
      stack: "التقنيات",
      close: "إغلاق",
      open: "افتح دراسة الحالة",
      card: "دراسة حالة"
    }
  };

  function lang() { return document.documentElement.getAttribute("lang") === "ar" ? "ar" : "en"; }
  function t(k, l) { return (L[l] || L.en)[k]; }
  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }

  function field(l, ar, en) { return l === "ar" ? (ar || en || "") : (en || ""); }

  function build(p, i, l) {
    var art = el("article", "case");
    art.id = "case-" + p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    art.setAttribute("data-reveal", "");
    art.setAttribute("data-no-i18n", "");
    art.style.setProperty("--i", String(Math.min(i, 3)));
    var cols = window.innerWidth > 1100 ? 3 : (window.innerWidth > 700 ? 2 : 1);
    var liveCount = (window.PROJECTS || []).filter(function (q) { return q.release !== false && q.url && q.url.trim().length; }).length;
    if (liveCount && i === liveCount - 1 && liveCount % cols === 1) art.classList.add("case--wide");

    var btn = el("button", "case__hit");
    btn.type = "button";
    btn.setAttribute("aria-expanded", "false");
    btn.setAttribute("aria-controls", art.id + "-body");
    btn.setAttribute("aria-label", field(l, p.nameAr, p.name) + " — " + t("open", l));

    var frame = el("span", "case__frame");
    var chrome = el("span", "case__chrome");
    chrome.setAttribute("aria-hidden", "true");
    var dots = el("span", "case__dots");
    dots.appendChild(el("i")); dots.appendChild(el("i")); dots.appendChild(el("i"));
    chrome.appendChild(dots);
    chrome.appendChild(el("span", "case__idx", pad(i + 1)));
    var shot = el("span", "case__shot");
    var img = el("img", "case__img");
    img.src = p.shot;
    img.alt = field(l, p.nameAr, p.name) + " — " + field(l, p.domainAr, p.domain);
    img.loading = "lazy";
    img.decoding = "async";
    img.width = 1500;
    img.height = 1000;
    if (p.responsive) {
      var picture = el("picture", "case__picture");
      var source = el("source");
      source.type = "image/avif";
      var ws = [480,768,1200,1800];
      function srcset(ext) {return ws.map(function(w){return p.responsive + "-" + w + "." + ext + " " + w + "w";}).join(", ");}
      source.srcset = srcset("avif");
      source.sizes = img.sizes = "(max-width:700px) calc(100vw - 40px), (max-width:1400px) 80vw, 1152px";
      img.srcset = srcset("webp");
      picture.appendChild(source); picture.appendChild(img); shot.appendChild(picture);
    } else shot.appendChild(img);
    frame.appendChild(chrome);
    frame.appendChild(shot);

    var plus = el("span", "case__plus");
    plus.setAttribute("aria-hidden", "true");
    plus.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>';

    var meta = el("span", "case__meta");
    var metaLeft = el("span", "case__meta-l");
    metaLeft.appendChild(el("span", "case__name", field(l, p.nameAr, p.name)));
    metaLeft.appendChild(el("span", "case__domain", field(l, p.domainAr, p.domain)));
    meta.appendChild(metaLeft);
    meta.appendChild(plus);

    btn.appendChild(frame);
    btn.appendChild(meta);
    var line = el("span", "case__line", field(l, p.builtAr, p.built));
    btn.appendChild(line);
    var tags = el("span", "case__tags");
    (p.stack || []).slice(0, 4).forEach(function (s) { tags.appendChild(el("span", "case__tag", s)); });
    btn.appendChild(tags);

    art.__data = p;
    art.appendChild(btn);


    btn.addEventListener("click", function () {
      if (art.classList.contains("is-open")) shut(art); else expand(art);
    });
    return art;
  }


  /* case bodies are built the first time a card is opened, not at boot */
  function ensureBody(art) {
    var existing = art.querySelector(".case__body");
    if (existing) return existing;
    var p = art.__data, l = lang();
    var body = el("div", "case__body");
    body.id = art.id + "-body";
    body.hidden = true;
    body.setAttribute("role", "region");
    body.setAttribute("aria-label", field(l, p.nameAr, p.name));

    var inner = el("div", "case__inner");
    var cols = el("div", "case__cols");
    [["problem", p.problem, p.problemAr], ["built", p.built, p.builtAr], ["outcome", p.outcome, p.outcomeAr]].forEach(function (row) {
      var c = el("div", "case__col");
      c.appendChild(el("h3", "case__h", t(row[0], l)));
      c.appendChild(el("p", "case__p", field(l, row[2], row[1])));
      cols.appendChild(c);
    });
    inner.appendChild(cols);

    if (p.shotFull) {
      var fig = el("figure", "case__full");
      var fi = el("img", "case__full-img");
      fi.src = p.shotFull;
      fi.alt = field(l, p.nameAr, p.name) + " — " + (l === "ar" ? "الشاشة كاملة" : "the full screen");
      fi.loading = "lazy";
      fi.decoding = "async";
      fig.appendChild(fi);
      inner.appendChild(fig);
    }

    var foot = el("div", "case__foot");
    var stack = el("ul", "case__stack");
    (p.stack || []).forEach(function (s) { stack.appendChild(el("li", null, s)); });
    foot.appendChild(stack);

    if (p.url && p.url.trim().length) {
      var go = el("a", "case__live");
      go.href = p.url;
      go.target = "_blank";
      go.rel = "noopener";
      go.innerHTML = '<span>' + (l === "ar" ? "شوف الموقع" : "Visit the live site") + '</span> <span aria-hidden="true">&#8599;</span>';
      foot.appendChild(go);
    }

    var close = el("button", "case__close");
    close.type = "button";
    close.innerHTML = '<span aria-hidden="true">&times;</span> ' + t("close", l);
    close.addEventListener("click", function (e) { e.stopPropagation(); shut(art); var hb = art.querySelector(".case__hit"); if (hb) hb.focus({preventScroll:true}); });
    foot.appendChild(close);
    inner.appendChild(foot);

    body.appendChild(inner);
    art.appendChild(body);
    return body;
  }

  function frameAll() {
    return Array.prototype.slice.call(grid.querySelectorAll(".case"));
  }

  function expand(art) {
    if (openId && openId !== art) {
      var prev = openId;
      openId = null;
      shut(prev, true);
    }
    var state = hasFlip ? Flip.getState(frameAll()) : null;
    frameAll().forEach(function (c) { c.classList.toggle("is-open", c === art); });
    grid.classList.add("is-expanded");
    openId = art;
    var btn = art.querySelector(".case__hit");
    if (btn) btn.setAttribute("aria-expanded", "true");
    var b = ensureBody(art);
    if (b) b.hidden = false;
    if (state) {
      Flip.from(state, {
        duration: 0.72,
        ease: "power3.inOut",
        absolute: true,
        nested: true,
        onEnter: function (els) { gsap.fromTo(els, { opacity: 0 }, { opacity: 1, duration: 0.45, delay: 0.12 }); },
        onComplete: function () {
          frameAll().forEach(function (c) {
            var bb = c.querySelector(".case__body");
            if (bb) bb.style.willChange = "";
          });
          if (window.ScrollTrigger) ScrollTrigger.refresh();
        }
      });
    }
    var inner = art.querySelector(".case__inner");
    if (inner && !reduce && window.gsap) gsap.fromTo(inner, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, delay: 0.1, ease: "power2.out" });
    /* keep the opening card clear of the fixed nav */
    requestAnimationFrame(function () {
      var r = art.getBoundingClientRect();
      if (r.top < 84) window.scrollBy({ top: r.top - 84, behavior: reduce ? "auto" : "smooth" });
    });
  }

  function shut(art, silent) {
    if (!art) return;
    if (typeof art === "string") art = document.getElementById(art);
    if (!art || !art.classList.contains("is-open")) return;
    var state = hasFlip ? Flip.getState(frameAll()) : null;
    art.classList.remove("is-open");
    var bb = art.querySelector(".case__body");
    if (bb) bb.hidden = true;
    var btn = art.querySelector(".case__hit");
    if (btn) btn.setAttribute("aria-expanded", "false");
    var anyOpen = grid.querySelector(".case.is-open");
    if (!anyOpen) grid.classList.remove("is-expanded");
    if (openId === art) openId = anyOpen || null;
    if (state && !silent) {
      Flip.from(state, {
        duration: 0.6, ease: "power3.inOut", absolute: true, nested: true,
        onComplete: function () { if (window.ScrollTrigger) ScrollTrigger.refresh(); }
      });
    }
    if (state && silent) {
      Flip.from(state, { duration: 0.5, ease: "power3.inOut", absolute: true, nested: true });
    }
  }

  function render() {
    if (!window.PROJECTS) return;
    var l = lang();
    var live = (window.PROJECTS || []).filter(function (q) { return q.release !== false && q.url && q.url.trim().length; });
    var number = document.getElementById("live-count");
    if (number && number.dataset.count !== String(live.length)) {
      number.dataset.count = String(live.length);
      number.textContent = pad(live.length);
    }
    openId = null;
    grid.classList.remove("is-expanded");
    grid.innerHTML = "";
    grid.classList.toggle("grid--pair", live.length <= 2);
    var frag = document.createDocumentFragment();
    live.forEach(function (p, i) { frag.appendChild(build(p, i, l)); });
    grid.appendChild(frag);
    /* freshly built cards were never seen by the reveal observer: hand them
       over, otherwise a language switch leaves the whole grid invisible */
    var fresh = Array.prototype.slice.call(grid.querySelectorAll("[data-reveal]"));
    if (window.__watchReveals) window.__watchReveals(fresh);
    else fresh.forEach(function (n) { n.classList.add("is-in"); });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && openId) { var btn = openId.querySelector(".case__hit"); shut(openId); btn.focus({preventScroll:true}); }
  });

  var lastCols = null;
  function cols() { return window.innerWidth > 1100 ? 3 : (window.innerWidth > 700 ? 2 : 1); }
  window.addEventListener("resize", function () {
    var c = cols();
    if (lastCols !== null && c !== lastCols) { lastCols = c; render(); }
    lastCols = c;
  });
  lastCols = cols();

  window.__renderCases = render;
  window.__renderWork = render;
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", render);
  else render();
})();
