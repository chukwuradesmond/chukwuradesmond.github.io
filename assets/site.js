
(function(){
  document.addEventListener('pointermove',function(e){var t=e.target.closest&&e.target.closest('.card,.case,.stat,.dash a');if(!t)return;var r=t.getBoundingClientRect();t.style.setProperty('--mx',(e.clientX-r.left)+'px');t.style.setProperty('--my',(e.clientY-r.top)+'px');});
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Reveal on scroll
  var els = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) { els.forEach(function(e){e.classList.add('in')}); }
  else {
    var io = new IntersectionObserver(function(entries){ entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target);} }); }, {threshold:.12, rootMargin:'0px 0px -40px 0px'});
    els.forEach(function(e){ io.observe(e); });
  }
  // Count-up numbers
  function fmt(v, dec){ return Number(v).toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec}); }
  var counts = document.querySelectorAll('.count');
  function run(el){ var to=parseFloat(el.dataset.to), dec=+el.dataset.dec, t0=null, dur=1400;
    if(reduce){ el.textContent=fmt(to,dec); return; }
    function step(t){ if(!t0) t0=t; var p=Math.min((t-t0)/dur,1), e=1-Math.pow(1-p,3); el.textContent=fmt(to*e,dec); if(p<1) requestAnimationFrame(step); }
    requestAnimationFrame(step); }
  if('IntersectionObserver' in window){ var co=new IntersectionObserver(function(es){ es.forEach(function(en){ if(en.isIntersecting){ run(en.target); co.unobserve(en.target);} }); },{threshold:.5}); counts.forEach(function(c){co.observe(c)}); }
  else counts.forEach(run);
  // Background network
  if(reduce) return;
  var c=document.getElementById('net'), ctx=c.getContext('2d'), w, h, pts=[], dpr=Math.min(window.devicePixelRatio||1,2);
  function size(){ w=c.clientWidth; h=c.clientHeight; c.width=w*dpr; c.height=h*dpr; ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(70, w*h/22000)); pts=[]; for(var i=0;i<n;i++) pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.25,vy:(Math.random()-.5)*.25}); }
  size(); window.addEventListener('resize', size);
  function tick(){ ctx.clearRect(0,0,w,h);
    for(var i=0;i<pts.length;i++){ var p=pts[i]; p.x+=p.vx; p.y+=p.vy; if(p.x<0||p.x>w) p.vx*=-1; if(p.y<0||p.y>h) p.vy*=-1;
      for(var j=i+1;j<pts.length;j++){ var q=pts[j], dx=p.x-q.x, dy=p.y-q.y, d=dx*dx+dy*dy; if(d<17000){ ctx.strokeStyle='rgba(216,197,30,'+(0.12*(1-d/17000))+')'; ctx.lineWidth=1; ctx.beginPath(); ctx.moveTo(p.x,p.y); ctx.lineTo(q.x,q.y); ctx.stroke(); } }
      ctx.fillStyle='rgba(238,240,242,.35)'; ctx.beginPath(); ctx.arc(p.x,p.y,1.3,0,6.283); ctx.fill(); }
    requestAnimationFrame(tick); }
  tick();
})();
