/* GSAP is the clock for Lenis, brief type reveals and the SVG details. */
(function () {
  'use strict';
  window.__MOTION__ = false;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !window.gsap || !window.ScrollTrigger || !window.Lenis) return;
  window.__MOTION__ = true;
  var plugins = [window.ScrollTrigger, window.SplitText, window.DrawSVGPlugin, window.MorphSVGPlugin, window.CustomEase].filter(Boolean);
  gsap.registerPlugin.apply(gsap, plugins);
  var rise = window.CustomEase ? CustomEase.create('rise', '0.19,0.78,0.24,1') : 'power3.out';
  var lenis = new Lenis({lerp:.085, smoothWheel:true, syncTouch:false});
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(function (t) {lenis.raf(t * 1000);});
  gsap.ticker.lagSmoothing(0);
  window.__lenis = lenis;

  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
    var id = a.getAttribute('href').slice(1);
    var target = document.getElementById(id);
    if (!target) return;
    e.preventDefault();
    if (location.hash !== '#' + id) history.pushState(null, '', '#' + id);
    lenis.scrollTo(target, {offset: id === 'top' ? 0 : -84, duration:.85});
  }, true);

  function drawType(el, hero) {
    if (!window.SplitText || !el || document.documentElement.lang !== 'en') return;
    var clone = el.cloneNode(true);
    clone.removeAttribute('id'); clone.removeAttribute('data-script');
    clone.setAttribute('aria-hidden','true'); clone.setAttribute('data-no-i18n','');
    clone.className = 'type-motion';
    var style = getComputedStyle(el);
    ['fontFamily','fontSize','fontWeight','fontStyle','lineHeight','letterSpacing','textTransform','textAlign','whiteSpace'].forEach(function(k){clone.style[k]=style[k];});
    el.classList.add('type-host');
    el.appendChild(clone);
    var split = SplitText.create(clone, {type:'words,chars', aria:'none'});
    var timeline;
    function cleanup() { clone.remove(); el.classList.remove('is-typing'); }
    function play() {
      if (!clone.isConnected || document.documentElement.lang !== 'en') {cleanup(); return;}
      el.classList.add('is-typing');
      timeline = gsap.fromTo(split.chars, {yPercent:102, opacity:0}, {yPercent:0, opacity:1, duration:hero ? .68 : .53, ease:rise, stagger:hero ? .026 : .013, onComplete:cleanup});
    }
    document.addEventListener('portfolio:language', function () { if (timeline) timeline.kill(); cleanup(); }, {once:true});
    play();
  }
  function ornaments() {
    var mark = document.querySelector('.nav__mark path:last-child');
    var hero = document.querySelector('.hero');
    if (mark && hero && window.MorphSVGPlugin) {
      var original = mark.getAttribute('d');
      var toggle = function (end) { gsap.to(mark,{morphSVG:end,duration:.45,ease:rise,overwrite:true}); };
      ScrollTrigger.create({trigger:hero,start:'bottom 65px',onEnter:function(){toggle('M8 13l4-4 4 4m-4-4v7');},onLeaveBack:function(){toggle(original);}});
    }
    if (window.DrawSVGPlugin && 'IntersectionObserver' in window) {
      var rules = new IntersectionObserver(function(entries){entries.forEach(function(e){
        if (!e.isIntersecting) return;
        var rule=e.target; rules.unobserve(rule);
        rule.innerHTML = '<svg width="96" height="2" viewBox="0 0 96 2" aria-hidden="true"><path d="M0 1h96" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
        rule.classList.add('is-drawing');
        gsap.fromTo(rule.querySelector('path'),{drawSVG:'0%'},{drawSVG:'100%',duration:.7,ease:rise});
      });});
      document.querySelectorAll('.rule').forEach(function(e){rules.observe(e);});
    }
    /* a section heading must never sit sliced at the top edge: it fades as it leaves */
    if (window.ScrollTrigger) {
      document.querySelectorAll('.shead').forEach(function (s) {
        ScrollTrigger.create({trigger:s,start:'bottom 210px',end:'bottom 80px',
          onEnter:function(){s.classList.add('is-leaving');},
          onLeaveBack:function(){s.classList.remove('is-leaving');}});
      });
    }
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {e.target.classList.toggle('mesh-on',e.isIntersecting);});
      },{threshold:.01});
      document.querySelectorAll('.hero,#contact').forEach(function (el) {io.observe(el);});
      var marquee = new IntersectionObserver(function (entries) {entries.forEach(function(e){e.target.classList.toggle('is-offscreen',!e.isIntersecting);});});
      document.querySelectorAll('.band').forEach(function(e){marquee.observe(e);});
    }
  }
  function boot() {
    if ('IntersectionObserver' in window) {
      var reveals = new IntersectionObserver(function(entries){entries.forEach(function(e){
        if (!e.isIntersecting) return;
        var el=e.target; reveals.unobserve(el); el.classList.add('is-in');
        gsap.fromTo(el,{y:14,opacity:0},{y:0,opacity:1,duration:.48,ease:rise,clearProps:'transform,opacity'});
      });});
      var types = new IntersectionObserver(function(entries){entries.forEach(function(e){
        if (!e.isIntersecting) return; types.unobserve(e.target); drawType(e.target,false);
      });});
      document.querySelectorAll('.shead .h2,.cta__title').forEach(function(el){types.observe(el);});
      function watch(){document.querySelectorAll('[data-reveal]:not(.is-in)').forEach(function(el){reveals.observe(el);});}
      watch();
      var grid = document.getElementById('work-grid');
      if (grid) new MutationObserver(watch).observe(grid,{childList:true});
    } else document.querySelectorAll('[data-reveal]').forEach(function(el){el.classList.add('is-in');});
    document.addEventListener('portfolio:hero-ready',function () {drawType(document.querySelector('.hn--lat'),true);},{once:true});
    requestAnimationFrame(ornaments);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();
