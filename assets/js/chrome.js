/* Inner pages: header, mobile menu, mega menu and the animated banner background. */
function wl(l){try{localStorage.setItem('wl',l)}catch(e){}}
function openM(){document.getElementById('mnav').classList.add('open');document.getElementById('mnavov').classList.add('open');document.body.style.overflow='hidden'}
function closeM(){document.getElementById('mnav').classList.remove('open');var o=document.getElementById('mnavov');if(o)o.classList.remove('open');document.body.style.overflow=''}
function openQuote(){location.href=(document.documentElement.getAttribute('data-home')||'/')+'#contact'}
function toTop(){scrollTo({top:0,behavior:'smooth'})}
(function(){
  var hdr=document.getElementById('hdr'),ly=0;
  if(hdr)addEventListener('scroll',function(){var y=scrollY;hdr.classList.toggle('scrolled',y>40);if(y>ly&&y>220)hdr.classList.add('hide');else hdr.classList.remove('hide');ly=y},{passive:true});
  /* services mega menu: hover or focus, tap on touch screens, Escape or outside click closes */
  var li=document.querySelector('.has-mega');
  if(li){var a=li.firstElementChild,t=0;var set=function(o){li.classList.toggle('open',o);a.setAttribute('aria-expanded',o?'true':'false')};
    li.addEventListener('mouseenter',function(){clearTimeout(t);set(true)});
    li.addEventListener('mouseleave',function(){clearTimeout(t);t=setTimeout(function(){set(false)},160)});
    li.addEventListener('focusin',function(){set(true)});
    li.addEventListener('focusout',function(e){if(!li.contains(e.relatedTarget))set(false)});
    a.addEventListener('click',function(e){if(matchMedia('(hover:none)').matches&&!li.classList.contains('open')){e.preventDefault();set(true)}});
    addEventListener('keydown',function(e){if(e.key==='Escape'&&li.classList.contains('open')){set(false);a.focus()}});
    document.addEventListener('click',function(e){if(!li.contains(e.target))set(false)});}
  /* banner: slow connected-dots network, paused off screen and for reduced motion */
  var host=document.querySelector('.bhero,.phead');
  if(!host||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var c=document.createElement('canvas');c.className='bnet';c.setAttribute('aria-hidden','true');host.insertBefore(c,host.firstChild);
  var x=c.getContext('2d'),W=0,H=0,P=[],vis=true,run=false,D=Math.min(devicePixelRatio||1,2);
  function size(){W=host.offsetWidth;H=host.offsetHeight;c.width=W*D;c.height=H*D;x.setTransform(D,0,0,D,0,0);var n=Math.max(18,Math.min(70,Math.round(W*H/16000)));P=[];for(var i=0;i<n;i++)P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28,r:1+Math.random()*1.6})}
  function tick(){if(!vis){run=false;return}x.clearRect(0,0,W,H);var i,j,p,q,dx,dy,d;
    for(i=0;i<P.length;i++){p=P[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>W)p.vx*=-1;if(p.y<0||p.y>H)p.vy*=-1;
      for(j=i+1;j<P.length;j++){q=P[j];dx=p.x-q.x;dy=p.y-q.y;d=dx*dx+dy*dy;if(d<19600){x.strokeStyle='rgba(0,229,255,'+(.2*(1-d/19600)).toFixed(3)+')';x.lineWidth=1;x.beginPath();x.moveTo(p.x,p.y);x.lineTo(q.x,q.y);x.stroke()}}
      x.fillStyle='rgba(125,243,255,.6)';x.beginPath();x.arc(p.x,p.y,p.r,0,6.283);x.fill()}
    requestAnimationFrame(tick)}
  size();addEventListener('resize',size);
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!run){run=true;requestAnimationFrame(tick)}}).observe(host);
  run=true;requestAnimationFrame(tick);
})();
