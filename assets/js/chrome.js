/* Inner pages: header, mobile menu, mega menu and the animated banner background. */
function wl(l){try{localStorage.setItem('wl',l)}catch(e){}}
function openM(){document.getElementById('mnav').classList.add('open');document.getElementById('mnavov').classList.add('open');document.body.style.overflow='hidden'}
function closeM(){document.getElementById('mnav').classList.remove('open');var o=document.getElementById('mnavov');if(o)o.classList.remove('open');document.body.style.overflow=''}
function openQuote(){var q=document.getElementById('qm');if(!q){location.href=document.documentElement.getAttribute('data-contact')||'/contact/';return}q.classList.add('open');q.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';var i=q.querySelector('input[name=Name]');if(i)setTimeout(function(){i.focus()},60)}
function closeQuote(){var q=document.getElementById('qm');if(!q)return;q.classList.remove('open');q.setAttribute('aria-hidden','true');document.body.style.overflow=''}
addEventListener('keydown',function(e){if(e.key==='Escape')closeQuote()});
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
  /* banner: the same connected-dots network as the homepage hero, with cursor interaction */
  var host=document.querySelector('.bhero,.phead');if(!host)return;
  var c=document.createElement('canvas');c.className='bnet';c.setAttribute('aria-hidden','true');host.insertBefore(c,host.firstChild);
  var ctx=c.getContext('2d'),RM=matchMedia('(prefers-reduced-motion:reduce)').matches,w=0,h=0,pts=[],raf=0,dpr=Math.min(devicePixelRatio||1,2),mx=null,my=null,GRAB=185,vis=true;
  function resize(){var r=c.getBoundingClientRect();w=r.width;h=r.height;c.width=w*dpr;c.height=h*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.round(Math.min(104,Math.max(40,w*h/9000)));pts=[];for(var i=0;i<n;i++)pts.push({x:Math.random()*w,y:Math.random()*h,vx:(Math.random()-.5)*.28,vy:(Math.random()-.5)*.28})}
  host.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});
  host.addEventListener('mouseleave',function(){mx=my=null});
  function draw(){ctx.clearRect(0,0,w,h);var i,j,p,q,dx,dy,d,o,sp;
    for(i=0;i<pts.length;i++){p=pts[i];p.x+=p.vx;p.y+=p.vy;if(p.x<0||p.x>w)p.vx*=-1;if(p.y<0||p.y>h)p.vy*=-1;
      if(mx!=null){dx=mx-p.x;dy=my-p.y;d=Math.hypot(dx,dy)||1;if(d<GRAB){p.vx+=dx/d*.013;p.vy+=dy/d*.013}}
      sp=Math.hypot(p.vx,p.vy);if(sp>1.3){p.vx*=1.3/sp;p.vy*=1.3/sp}}
    for(i=0;i<pts.length;i++)for(j=i+1;j<pts.length;j++){p=pts[i];q=pts[j];d=Math.hypot(p.x-q.x,p.y-q.y);
      if(d<138){o=(1-d/138)*.55;ctx.strokeStyle='rgba(0,229,255,'+o.toFixed(3)+')';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke()}}
    if(mx!=null){for(i=0;i<pts.length;i++){p=pts[i];d=Math.hypot(mx-p.x,my-p.y);if(d<GRAB){o=(1-d/GRAB)*.8;ctx.strokeStyle='rgba(125,243,255,'+o.toFixed(3)+')';ctx.lineWidth=1.1;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(mx,my);ctx.stroke()}}
      ctx.fillStyle='rgba(125,243,255,.95)';ctx.beginPath();ctx.arc(mx,my,3,0,6.283);ctx.fill()}
    for(i=0;i<pts.length;i++){p=pts[i];ctx.fillStyle='rgba(160,205,255,.62)';ctx.beginPath();ctx.arc(p.x,p.y,1.8,0,6.283);ctx.fill()}
    if(!RM&&vis)raf=requestAnimationFrame(draw);else raf=0}
  if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting;if(vis&&!raf&&!RM)raf=requestAnimationFrame(draw)}).observe(c);
  resize();draw();var t;addEventListener('resize',function(){clearTimeout(t);t=setTimeout(function(){cancelAnimationFrame(raf);resize();draw()},200)});
})();
/* forms on inner pages: same endpoint as the homepage form */
function sendForm(f){var b=f.querySelector('button[type=submit]');if(b){b.disabled=true;b.style.opacity='.7'}
  var hu=document.documentElement.lang==='hu',inQ=!!(f.closest&&f.closest('#qm'));
  var T=hu?{h:'Köszönjük!',p:'Megkaptuk az üzenetét, és egy munkanapon belül jelentkezünk.',n:'Mi történik ezután',s:['Átnézzük a megadott adatokat','Egy munkanapon belül válaszolunk','Tervet és fix árajánlatot kap'],wa:'Írjon WhatsAppon',x:'Bezárás',eh:'Az üzenet nem ment el',ep:'Az üzenetet most nem sikerült elküldeni. Próbálja újra, vagy írjon nekünk közvetlenül.',r:'Újrapróbálom',m:'E-mail küldése'}:{h:'Thank you!',p:'We have received your message and will be in touch within one business day.',n:'What happens next',s:['We review your details','We reply within one business day','You get a plan and a fixed quote'],wa:'Chat on WhatsApp',x:'Close',eh:'Your message was not sent',ep:'We could not send your message just now. Please try again, or contact us directly.',r:'Try again',m:'Send an email'};
  var cs=(f.getAttribute('data-ok-steps')||'').split('|');if(cs.length===3)T.s=cs;var el=function(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
  var WA='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.400L3 21l2.1-5.400A8.5 8.5 0 1 1 21 11.500Z"/></svg>';
  var show=function(ok){var o=f.parentNode.querySelector('.fok');if(o)o.remove();var d=el('div','fok'+(ok?'':' fok-err'));d.setAttribute('role','status');d.setAttribute('aria-live','polite');
    var ic=el('div','fok-ic');ic.innerHTML=ok?'<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M15.5 27l7 7 14-15"/></svg>':'<svg viewBox="0 0 52 52" aria-hidden="true"><circle cx="26" cy="26" r="23"/><path d="M26 15v14M26 36.500v.500"/></svg>';d.appendChild(ic);
    d.appendChild(el('h3','',ok?(f.getAttribute('data-ok-h')||T.h):T.eh));d.appendChild(el('p','fok-p',ok?(f.getAttribute('data-ok-p')||T.p):T.ep));
    if(ok){var w=el('div','fok-next');w.appendChild(el('span','fok-n',T.n));var ol=el('ol');T.s.forEach(function(s,i){var li=el('li');li.appendChild(el('b','',String(i+1)));li.appendChild(el('span','',s));ol.appendChild(li)});w.appendChild(ol);d.appendChild(w)}
    var a=el('div','fok-act');
    if(!ok){var r=el('button','fok-b1',T.r);r.type='button';r.onclick=function(){d.remove();f.hidden=false;if(b){b.disabled=false;b.style.opacity=''}};a.appendChild(r);var m=el('a','fok-b2',T.m);m.href='mailto:info@webnifytechnologies.com';a.appendChild(m)}
    var wa=el('a',ok?'fok-b1':'fok-b2');wa.href='https://wa.me/923251491501';wa.target='_blank';wa.rel='noopener';wa.innerHTML=WA;wa.appendChild(el('span','',T.wa));a.appendChild(wa);
    if(ok&&inQ){var x=el('button','fok-b2',T.x);x.type='button';x.onclick=function(){closeQuote()};a.appendChild(x)}
    d.appendChild(a);f.hidden=true;f.parentNode.insertBefore(d,f.nextSibling);if(ok){try{f.reset()}catch(e){}}};
  var fd=new FormData(f);if(fd.get('_honey')){show(true);return}
  var sj=fd.get('_subject');['_honey','_subject','_template','_captcha'].forEach(function(k){fd.delete(k)});
  fd.append('access_key','cb6d1a01-c0fc-4226-9cfb-922ede55951e');fd.append('subject',sj||'New enquiry — Webnify Technologies');fd.append('from_name','Webnify Website');fd.append('page',location.href);var em=fd.get('Email')||fd.get('email');if(em)fd.append('replyto',em);
  var ac=window.AbortController?new AbortController():null,tm=setTimeout(function(){if(ac)ac.abort()},20000);
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Accept':'application/json'},body:fd,signal:ac?ac.signal:undefined}).then(function(r){clearTimeout(tm);return r.json().then(function(j){var ok=!!(j&&j.success);show(ok);if(ok){try{document.dispatchEvent(new CustomEvent('wn:lead',{detail:{where:f.closest&&f.closest('#qm')?'quote_popup':(f.id||'page_form')}}))}catch(e){}}},function(){show(false)})},function(){show(false)})}
/* WhatsApp chat widget */
function waToggle(){document.getElementById('wa').classList.toggle('open')}
function waSend(){var w=document.getElementById('wa'),i=document.getElementById('waMsg'),m=(i.value||'').trim(),t=m||w.getAttribute('data-text')||'';window.open('https://wa.me/923251491501?text='+encodeURIComponent(t),'_blank','noopener');i.value=''}
/* contact form: preselect the service passed as ?service=<id or slug> */
(function(){try{var k=new URLSearchParams(location.search).get('service');if(!k)return;var o=document.querySelector('#cf-svc option[data-key="'+k.replace(/[^a-z0-9-]/gi,'')+'"]');if(o)o.selected=true}catch(e){}})();
