/* Shahd Saber - credentials path. One array drives the cards and the curve. */
(function () {
  var CERTS = [
    { core: 1, img: "cert-11", year: "2026",
      issuer: "MCIT \u00b7 DEPI",
      title: "Software Development, React Frontend Web Developer",
      desc: "Seven months of front-end training on a national programme sponsored by Egypt's Ministry of Communications.",
      issuerAr: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0627\u062a\u0635\u0627\u0644\u0627\u062a \u00b7 DEPI",
      titleAr: "\u062a\u0637\u0648\u064a\u0631 \u0627\u0644\u0628\u0631\u0645\u062c\u064a\u0627\u062a\u060c \u0645\u0637\u0648\u0651\u0631 \u0648\u0627\u062c\u0647\u0627\u062a React",
      descAr: "\u0633\u0628\u0639\u0629 \u0623\u0634\u0647\u0631 \u0645\u0646 \u0627\u0644\u062a\u062f\u0631\u064a\u0628 \u0639\u0644\u0649 \u0627\u0644\u0648\u0627\u062c\u0647\u0627\u062a \u0641\u064a \u0628\u0631\u0646\u0627\u0645\u062c \u0642\u0648\u0645\u064a \u0628\u0631\u0639\u0627\u064a\u0629 \u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0627\u062a\u0635\u0627\u0644\u0627\u062a." },
    { core: 1, img: "cert-13", year: "2026",
      issuer: "MCIT \u00b7 DEPI",
      title: "Team Leader, Certificate of Appreciation",
      desc: "Chosen to lead a team through the programme, recognised for leadership and contribution.",
      issuerAr: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0627\u062a\u0635\u0627\u0644\u0627\u062a \u00b7 DEPI",
      titleAr: "\u0642\u0627\u0626\u062f \u0641\u0631\u064a\u0642\u060c \u0634\u0647\u0627\u062f\u0629 \u062a\u0642\u062f\u064a\u0631",
      descAr: "\u0627\u062e\u062a\u064a\u0631\u062a \u0644\u0642\u064a\u0627\u062f\u0629 \u0641\u0631\u064a\u0642 \u0641\u064a \u0627\u0644\u0628\u0631\u0646\u0627\u0645\u062c\u060c \u0648\u062a\u0642\u062f\u064a\u0631\u064b\u0627 \u0644\u0642\u064a\u0627\u062f\u062a\u0647\u0627 \u0648\u0645\u0633\u0627\u0647\u0645\u062a\u0647\u0627." },
    { core: 1, img: "cert-14", year: "Sep 2026",
      issuer: "Meta \u00b7 Career 180 \u00b7 20 hours",
      title: "AI Academy Program",
      desc: "AI as a working tool. Research, review, speed.",
      issuerAr: "Meta \u00b7 Career 180 \u00b7 20 \u0633\u0627\u0639\u0629",
      titleAr: "\u0628\u0631\u0646\u0627\u0645\u062c \u0623\u0643\u0627\u062f\u064a\u0645\u064a\u0629 \u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a",
      descAr: "\u0627\u0644\u0630\u0643\u0627\u0621 \u0627\u0644\u0627\u0635\u0637\u0646\u0627\u0639\u064a \u0643\u0623\u062f\u0627\u0629 \u0639\u0645\u0644: \u0628\u062d\u062b \u0648\u0645\u0631\u0627\u062c\u0639\u0629 \u0648\u0633\u0631\u0639\u0629." },
    { core: 1, img: "cert-02", year: "Aug 2024",
      issuer: "Forage \u00b7 HSBC",
      title: "Global Banking & Markets Job Simulation",
      desc: "A simulated week on a markets desk. Read the deal, price it, defend the number.",
      issuerAr: "Forage \u00b7 HSBC",
      titleAr: "\u0645\u062d\u0627\u0643\u0627\u0629 \u0627\u0644\u0639\u0645\u0644 \u0641\u064a \u0623\u0633\u0648\u0627\u0642 HSBC",
      descAr: "\u0623\u0633\u0628\u0648\u0639 \u0645\u062d\u0627\u0643\u0627\u0629 \u0639\u0644\u0649 \u0645\u0643\u062a\u0628 \u0623\u0633\u0648\u0627\u0642: \u0627\u0642\u0631\u0623 \u0627\u0644\u0635\u0641\u0642\u0629\u060c \u0633\u0639\u0651\u0631\u0647\u0627\u060c \u0648\u062f\u0627\u0641\u0639 \u0639\u0646 \u0627\u0644\u0631\u0642\u0645." },
    { core: 1, img: "cert-09", year: "Jul \u2013 Aug 2025",
      issuer: "ITI \u00b7 120 hours",
      title: "PHP Web Development",
      desc: "Server-side work end to end: PHP, Laravel, PostgreSQL and the client side. The largest single programme on this list.",
      issuerAr: "ITI \u00b7 120 \u0633\u0627\u0639\u0629",
      titleAr: "\u062a\u0637\u0648\u064a\u0631 \u0648\u064a\u0628 \u0628\u0640 PHP",
      descAr: "\u0639\u0645\u0644 \u0627\u0644\u062e\u0627\u062f\u0645 \u0645\u0646 \u0623\u0648\u0644\u0647 \u0644\u0622\u062e\u0631\u0647: PHP \u0648Laravel \u0648PostgreSQL \u0648\u0627\u0644\u0648\u0627\u062c\u0647\u0629. \u0623\u0643\u0628\u0631 \u0628\u0631\u0646\u0627\u0645\u062c \u0641\u064a \u0627\u0644\u0642\u0627\u0626\u0645\u0629." },

    { core: 0, img: "cert-10", year: "Jan \u2013 Feb 2026",
      issuer: "ITI \u00b7 54 hours",
      title: "React",
      desc: "JavaScript and React, the stack this portfolio is built on.",
      issuerAr: "ITI \u00b7 54 \u0633\u0627\u0639\u0629",
      titleAr: "\u0631\u064a\u0627\u0643\u062a",
      descAr: "\u062c\u0627\u0641\u0627\u0633\u0643\u0631\u064a\u0628\u062a \u0648\u0631\u064a\u0627\u0643\u062a\u060c \u0648\u0647\u0645\u0627 \u0623\u0633\u0627\u0633 \u0647\u0630\u0627 \u0627\u0644\u0645\u0648\u0642\u0639." },
    { core: 0, img: "cert-12", year: "2026",
      issuer: "MCIT \u00b7 DEPI \u00b7 SYE",
      title: "Business English, Round 4",
      desc: "Professional English for the workplace.",
      issuerAr: "\u0648\u0632\u0627\u0631\u0629 \u0627\u0644\u0627\u062a\u0635\u0627\u0644\u0627\u062a \u00b7 DEPI \u00b7 SYE",
      titleAr: "\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0627\u0644\u0623\u0639\u0645\u0627\u0644\u060c \u0627\u0644\u062f\u0641\u0639\u0629 \u0627\u0644\u0631\u0627\u0628\u0639\u0629",
      descAr: "\u0625\u0646\u062c\u0644\u064a\u0632\u064a \u0645\u0647\u0646\u064a \u0644\u0628\u064a\u0626\u0629 \u0627\u0644\u0639\u0645\u0644." },
    { core: 0, img: "cert-03", year: "",
      issuer: "Open Campus \u00b7 EYouth",
      title: "Blockchain Technology",
      desc: "How a ledger stays honest without a middleman.",
      issuerAr: "Open Campus \u00b7 EYouth",
      titleAr: "\u062a\u0642\u0646\u064a\u0629 \u0627\u0644\u0628\u0644\u0648\u0643\u062a\u0634\u064a\u0646",
      descAr: "\u0643\u064a\u0641 \u064a\u0638\u0644 \u0627\u0644\u0633\u062c\u0644 \u0635\u0627\u062f\u0642\u064b\u0627 \u0645\u0646 \u063a\u064a\u0631 \u0648\u0633\u064a\u0637." },
    { core: 0, img: "cert-04", year: "Aug 2024",
      issuer: "Udemy \u00b7 6.5 hours",
      title: "Python Programming Language",
      desc: "Scripting the boring parts: files, loops, small tools.",
      issuerAr: "Udemy \u00b7 6.5 \u0633\u0627\u0639\u0629",
      titleAr: "\u0644\u063a\u0629 \u0628\u0627\u064a\u062b\u0648\u0646",
      descAr: "\u0623\u062a\u0645\u062a\u0629 \u0627\u0644\u0645\u0645\u0644: \u0627\u0644\u0645\u0644\u0641\u0627\u062a \u0648\u0627\u0644\u062d\u0644\u0642\u0627\u062a \u0648\u0627\u0644\u0623\u062f\u0648\u0627\u062a \u0627\u0644\u0635\u063a\u064a\u0631\u0629." },
    { core: 0, img: "cert-05", year: "Sep 2024",
      issuer: "ITI \u00b7 Mahara-Tech",
      title: "Python Programming Basics",
      desc: "The first hundred lines. Syntax, types, control flow.",
      issuerAr: "ITI \u00b7 Mahara-Tech",
      titleAr: "\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u0628\u0627\u064a\u062b\u0648\u0646",
      descAr: "\u0623\u0648\u0644 \u0645\u0626\u0629 \u0633\u0637\u0631: \u0627\u0644\u0635\u064a\u0627\u063a\u0629 \u0648\u0627\u0644\u0623\u0646\u0648\u0627\u0639 \u0648\u0627\u0644\u062a\u062d\u0643\u0645 \u0641\u064a \u0627\u0644\u0645\u0633\u0627\u0631." },
    { core: 0, img: "cert-01", year: "",
      issuer: "Debug Entity \u00b7 Grade B",
      title: "Java Basics",
      desc: "Where the object model clicked: classes, inheritance, exceptions.",
      issuerAr: "Debug Entity \u00b7 \u062a\u0642\u062f\u064a\u0631 B",
      titleAr: "\u0623\u0633\u0627\u0633\u064a\u0627\u062a \u062c\u0627\u0641\u0627",
      descAr: "\u0647\u0646\u0627 \u0627\u062a\u0636\u062d \u0646\u0645\u0648\u0630\u062c \u0627\u0644\u0643\u0627\u0626\u0646\u0627\u062a: \u0627\u0644\u0643\u0644\u0627\u0633\u0627\u062a \u0648\u0627\u0644\u0648\u0631\u0627\u062b\u0629 \u0648\u0627\u0644\u0627\u0633\u062a\u062b\u0646\u0627\u0621\u0627\u062a." },
    { core: 0, img: "cert-07", year: "",
      issuer: "Banque Misr \u00b7 EBSM",
      title: "Financial Inclusion and Banking Operations",
      desc: "Bank branch operations and financial inclusion, inside a real bank programme.",
      issuerAr: "Banque Misr \u00b7 EBSM",
      titleAr: "\u0627\u0644\u0634\u0645\u0648\u0644 \u0627\u0644\u0645\u0627\u0644\u064a \u0648\u0627\u0644\u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u0645\u0635\u0631\u0641\u064a\u0629",
      descAr: "\u0639\u0645\u0644\u064a\u0627\u062a \u0627\u0644\u0641\u0631\u0648\u0639 \u0648\u0627\u0644\u0634\u0645\u0648\u0644 \u0627\u0644\u0645\u0627\u0644\u064a \u062f\u0627\u062e\u0644 \u0628\u0631\u0646\u0627\u0645\u062c \u0628\u0646\u0643 \u062d\u0642\u064a\u0642\u064a." },
    { core: 0, img: "cert-08", year: "",
      issuer: "EBSM \u00b7 E-Bank",
      title: "Financial Literacy Sessions",
      desc: "Running financial literacy sessions.",
      issuerAr: "EBSM \u00b7 E-Bank",
      titleAr: "\u062c\u0644\u0633\u0627\u062a \u0627\u0644\u062b\u0642\u0627\u0641\u0629 \u0627\u0644\u0645\u0627\u0644\u064a\u0629",
      descAr: "\u062a\u0642\u062f\u064a\u0645 \u062c\u0644\u0633\u0627\u062a \u062a\u0648\u0639\u064a\u0629 \u0645\u0627\u0644\u064a\u0629." }
  ];

  var wrap = null, svg = null, line = null, list = null, built = 0;

  function ar() { return document.documentElement.getAttribute("lang") === "ar"; }

  function render() {
    if (!list) return;
    var isAr = ar();
    var html = "";
    CERTS.forEach(function (c, i) {
      var side = i % 2 === 0 ? "l" : "r";
      var cls = "crt crt--" + side + (c.core ? " crt--core" : " crt--tail");
      var alt = (isAr ? "\u0634\u0647\u0627\u062f\u0629 " : "Certificate: ") + (isAr ? c.titleAr : c.title);
      html += '<li class="' + cls + '" data-crt>' +
        '<span class="crt__dot" aria-hidden="true"></span>' +
        '<p class="crt__plate"><span>' + (isAr ? c.issuerAr : c.issuer) + '</span>' +
          (c.year ? '<i>' + c.year + '</i>' : '') + '</p>' +
        '<button class="crt__scan" type="button" data-full="assets/img/certs/' + c.img + '-1600.webp" aria-label="' +
          (isAr ? "\u0639\u0631\u0636 \u0627\u0644\u0634\u0647\u0627\u062f\u0629 \u0643\u0627\u0645\u0644\u0629: " : "View the full certificate: ") + (isAr ? c.titleAr : c.title) + '">' +
          '<img src="assets/img/certs/' + c.img + '-480.webp" srcset="assets/img/certs/' + c.img + '-480.webp 480w, assets/img/certs/' + c.img + '-960.webp 960w" sizes="(max-width:760px) 78vw, 420px" width="1240" height="1755" loading="lazy" decoding="async" alt="' + alt + '">' +
        '</button>' +
        '<p class="crt__desc">' + (isAr ? c.descAr : c.desc) + '</p>' +
        '</li>';
    });
    list.innerHTML = html;
  }

  function buildPath() {
    if (!wrap || !svg || !line) return;
    var W = wrap.clientWidth, H = wrap.clientHeight;
    if (!W || !H) return;
    svg.setAttribute("width", W); svg.setAttribute("height", H);
    var cards = [].slice.call(list.querySelectorAll("[data-crt]"));
    var base = wrap.getBoundingClientRect();
    var mobile = window.matchMedia("(max-width:760px)").matches;
    var pts = cards.map(function (el) {
      var b = el.getBoundingClientRect();
      var cy = b.top - base.top + b.height / 2;
      if (mobile) return { x: 15, y: cy };
      var isLeft = el.classList.contains("crt--l");
      return { x: isLeft ? b.left - base.left - 18 : b.right - base.left + 18, y: cy };
    });
    var d = "";
    if (mobile) {
      d = "M15 0V" + Math.round(H);
    } else if (pts.length) {
      d = "M" + pts[0].x.toFixed(1) + " 0";
      var prev = { x: pts[0].x, y: 0 };
      pts.forEach(function (p) {
        var k = Math.max(18, (p.y - prev.y) * 0.55);
        d += "C" + prev.x.toFixed(1) + " " + (prev.y + k).toFixed(1) + " " + p.x.toFixed(1) + " " + (p.y - k).toFixed(1) + " " + p.x.toFixed(1) + " " + p.y.toFixed(1);
        prev = p;
      });
      d += "V" + Math.round(H);
    }
    line.setAttribute("d", d);
    // dots sit on the anchors
    cards.forEach(function (el, i) {
      var dot = el.querySelector(".crt__dot");
      if (!dot) return;
      if (mobile) { dot.style.display = "none"; return; }
      dot.style.display = "";
      var b = el.getBoundingClientRect();
      var cy = b.top - base.top + b.height / 2;
      var isLeft = el.classList.contains("crt--l");
      dot.style.top = (cy - 3.5) + "px";
      dot.style.left = (isLeft ? b.left - base.left - 21.5 : b.right - base.left + 14.5) + "px";
    });
    built = 1;
  }

  function init() {
    wrap = document.querySelector("[data-certs]");
    if (!wrap) return;
    svg = wrap.querySelector(".crts__svg");
    line = wrap.querySelector(".crts__line");
    list = wrap.querySelector(".crts__list");
    render();
    buildPath();
    var cc = document.getElementById("certs-count");
    if (cc) { cc.setAttribute("data-count", String(CERTS.length)); cc.textContent = String(CERTS.length).padStart(2, "0"); }
  }

  window.__renderCerts = function () {
    if (!wrap) return;
    render();
    buildPath();
  };

  var t;
  function reflow() { clearTimeout(t); t = setTimeout(buildPath, 140); }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
  window.addEventListener("resize", reflow, { passive: true });
  window.addEventListener("load", reflow);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(reflow);
  if ("ResizeObserver" in window && wrap) { try { new ResizeObserver(reflow).observe(wrap); } catch (e) {} }
})();
