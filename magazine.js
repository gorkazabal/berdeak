/* ============================================================
   BERDEAK — interactions
   ============================================================ */
(function(){
  'use strict';
  var prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- reading progress ---- */
  var bar = document.getElementById('progress');
  var nav = document.querySelector('.nav');
  function onScroll(){
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var p = max > 0 ? (h.scrollTop || document.body.scrollTop) / max : 0;
    if (bar) bar.style.width = (p*100).toFixed(2) + '%';
    if (nav) nav.classList.toggle('solid', (h.scrollTop||document.body.scrollTop) > window.innerHeight*0.62);
  }

  /* ---- parallax ---- */
  var pxEls = [].slice.call(document.querySelectorAll('[data-parallax]'));
  function parallax(){
    if (prefersReduced) return;
    var vh = window.innerHeight;
    for (var i=0;i<pxEls.length;i++){
      var el = pxEls[i];
      var speed = parseFloat(el.getAttribute('data-parallax')) || 0.15;
      var r = el.getBoundingClientRect();
      var mid = r.top + r.height/2;
      var off = (mid - vh/2) * speed * -1;
      el.style.transform = 'translate3d(0,'+ off.toFixed(1) +'px,0)';
    }
  }

  var ticking = false;
  function tick(){
    if (ticking) return; ticking = true;
    requestAnimationFrame(function(){ onScroll(); parallax(); ticking = false; });
  }
  window.addEventListener('scroll', tick, {passive:true});
  window.addEventListener('resize', tick, {passive:true});

  /* ---- reveal on enter ---- */
  if ('IntersectionObserver' in window){
    var revObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add('in'); revObs.unobserve(e.target); }
      });
    }, { threshold:0.12, rootMargin:'0px 0px -8% 0px' });
    [].forEach.call(document.querySelectorAll('.reveal'), function(el){ revObs.observe(el); });

    /* ---- active nav link ---- */
    var links = [].slice.call(document.querySelectorAll('.nav__links a'));
    var map = {};
    links.forEach(function(a){ map[a.getAttribute('href').slice(1)] = a; });
    var secObs = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){
          links.forEach(function(l){ l.classList.remove('active'); });
          var id = e.target.id; if (map[id]) map[id].classList.add('active');
        }
      });
    }, { threshold:0, rootMargin:'-45% 0px -50% 0px' });
    [].forEach.call(document.querySelectorAll('section[id]'), function(s){ secObs.observe(s); });
  } else {
    [].forEach.call(document.querySelectorAll('.reveal'), function(el){ el.classList.add('in'); });
  }

  /* initial paint */
  tick();
})();
