/* Webnify Assistant: an FAQ helper that answers from the site's own FAQ and service data.
   No AI model and no server: questions are matched in the browser against /assets/data/bot-<lang>.json.
   Nothing is sent anywhere unless the visitor uses the "send to the team" form. */
(function(){
  if(window.__wnBot)return;window.__wnBot=1;
  var hu=document.documentElement.lang==='hu',P=hu?'/hu':'';
  var T=hu?{
    name:'Webnify asszisztens',sub:'Automatikus válaszok, azonnal',open:'Kérdezzen az asszisztenstől',close:'Bezárás',
    tease:'Kérdése van a szolgáltatásainkról? Itt azonnal választ kap.',
    hi:'Üdvözlöm! A Webnify automatikus asszisztense vagyok. A weboldalunk GYIK-válaszaiból és szolgáltatásleírásaiból válaszolok, nem élő munkatárs. Miben segíthetek?',
    ph:'Írja be a kérdését…',send:'Küldés',more:'Bővebben: ',rel:'Kapcsolódó kérdések',
    chips:['Milyen szolgáltatásaik vannak?','Hogyan indul egy projekt?','Mennyibe kerül?','Ingyenes weboldal-audit','Beszélnék valakivel'],
    svc:'Öt területen dolgozunk. Válasszon egyet, vagy írja be, mire van szüksége:',svcAll:'Összes szolgáltatás',
    human:'Szívesen. Így éri el a csapatot:',wa:'WhatsApp',quote:'Ajánlatkérés',mail:'E-mail',
    audit:'Kérhet ingyenes ötpontos weboldal-auditot. Elég a weboldal címe és egy e-mail-cím, a jelentést egy munkanapon belül küldjük.',auditB:'Audit kérése',
    none:'Erre nincs kész válaszom, és nem szeretnék találgatni. Elküldhetem a kérdését a csapatnak, vagy írhat nekik közvetlenül.',
    fMail:'E-mail-címe',fBtn:'Kérdés elküldése a csapatnak',fOk:'Elküldtem a kérdését. A csapat egy munkanapon belül válaszol e-mailben.',fErr:'Most nem sikerült elküldeni. Kérjük, írjon WhatsAppon vagy e-mailben.',
    thanks:'Szívesen! Ha van még kérdése, írja be.',svcIs:'szolgáltatás'
  }:{
    name:'Webnify Assistant',sub:'Automated answers, instantly',open:'Ask the assistant',close:'Close',
    tease:'Questions about our services? Get an answer here right away.',
    hi:'Hi! I am Webnify’s automated assistant. I answer from the FAQs and service pages on this site. I am not a live person. What would you like to know?',
    ph:'Type your question…',send:'Send',more:'More about ',rel:'Related questions',
    chips:['What services do you offer?','How do I start a project?','How much does it cost?','Free website audit','Talk to a person'],
    svc:'We work in five areas. Pick one, or type what you need:',svcAll:'All services',
    human:'Of course. Here is how to reach the team:',wa:'WhatsApp',quote:'Get a quote',mail:'Email',
    audit:'You can request a free five-point website audit. A website address and an email are enough, and the report arrives within one business day.',auditB:'Request audit',
    none:'I do not have a ready answer for that, and I would rather not guess. I can send your question to the team, or you can message them directly.',
    fMail:'Your email',fBtn:'Send question to the team',fOk:'Sent. The team will reply by email within one business day.',fErr:'That did not send just now. Please use WhatsApp or email instead.',
    thanks:'You are welcome! Type another question any time.',svcIs:'service'
  };
  var CATS=hu?[['E-kereskedelem','ecommerce'],['Digitális marketing','digital-marketing'],['Grafikai tervezés','graphic-design'],['Webfejlesztés','web-development'],['GoHighLevel automatizálás','gohighlevel-automation']]
              :[['E-Commerce','ecommerce'],['Digital Marketing','digital-marketing'],['Graphic Design','graphic-design'],['Web Development','web-development'],['GoHighLevel Automation','gohighlevel-automation']];
  var STOP=(hu?'a az es egy hogy van nem is de meg mi mit milyen hogyan kell lehet vagy ha en on onok mar csak akkor ez azt ezt itt ott tud tudnak e maguk nekem kerem szeretnek szeretnem lenne volna':
               'a an the and or of to in on for with is are do does did can could would will you your yours i my me we our us it its this that be have has what which who how when where why there any some about from by at as if so not no yes please want need like get tell know offer offers provide provides also just really').split(' ');
  var SYN=hu?{ar:'ar',arak:'ar',dij:'ar',dijak:'ar',koltseg:'ar',mennyibe:'ar',kerul:'ar',webshop:'webaruhaz',honlap:'weboldal',website:'weboldal',hatarido:'ido',meddig:'ido',fizetes:'fizet',fizetni:'fizet',fizetek:'fizet',fizethetek:'fizet',reszlet:'fizet',reszletben:'fizet',eloleg:'fizet',szamla:'fizet'}
            :{cost:'price',costs:'price',pricing:'price',prices:'price',fee:'price',fees:'price',charge:'price',rate:'price',rates:'price',much:'price',expensive:'price',budget:'price',
              site:'website',websites:'website',web:'website',shop:'store',webshop:'store',stores:'store',long:'timeline',time:'timeline',duration:'timeline',deadline:'timeline',fast:'timeline',quickly:'timeline',
              begin:'start',started:'start',hire:'start',pay:'payment',payments:'payment',paying:'payment',invoice:'payment',installments:'payment',instalments:'payment',deposit:'payment',upfront:'payment',hungary:'outside',europe:'outside',germany:'outside',uk:'outside',usa:'outside',america:'outside',australia:'outside',abroad:'outside',international:'outside',overseas:'outside',countries:'outside',country:'outside',remote:'outside',client:'business',clients:'business',businesses:'business',company:'business',companies:'business',brand:'business',brands:'business',support:'support',maintenance:'support',maintain:'support'};
  function norm(s){s=(s||'').toLowerCase().replace(/\ba\s?\+/g,'aplus ');try{s=s.normalize('NFD').replace(/[̀-ͯ]/g,'')}catch(e){}return s.replace(/[^a-z0-9]+/g,' ').trim()}
  function stem(w){if(hu)return w;if(w.length>5&&/ing$/.test(w))return w.slice(0,-3);if(w.length>4&&/ies$/.test(w))return w.slice(0,-3)+'y';if(w.length>4&&/es$/.test(w))return w.slice(0,-2);if(w.length>3&&/s$/.test(w)&&!/ss$/.test(w))return w.slice(0,-1);return w}
  function toks(s){var o=[],a=norm(s).split(' ');for(var i=0;i<a.length;i++){var w=a[i];if(!w||STOP.indexOf(w)>-1)continue;w=SYN[w]||stem(w);w=SYN[w]||w;if(w.length>1&&o.indexOf(w)<0)o.push(w)}return o}
  function hit(q,d){if(q===d)return 1;if(q.length>=4&&d.length>=4&&(d.indexOf(q)===0||q.indexOf(d)===0))return .8;return 0}

  var DOCS=null,IDF={},loading=null;
  function load(){if(DOCS)return Promise.resolve();if(loading)return loading;
    loading=fetch('/assets/data/bot-'+(hu?'hu':'en')+'.json').then(function(r){return r.json()}).then(function(j){
      var docs=[];
      j.faqs.forEach(function(f){docs.push({q:f.q,a:f.a,s:f.s,u:f.u,gen:!f.s,tn:[],t1:toks(f.q+' '+f.s),t2:toks(f.a)})});
      j.services.forEach(function(s){docs.push({q:s.n,a:s.d,s:s.n,u:s.u,svc:1,tn:toks(s.n),t1:toks(s.n+' '+s.c),t2:toks(s.d)})});
      var df={};docs.forEach(function(d){var seen={};d.t1.concat(d.t2).forEach(function(t){if(!seen[t]){seen[t]=1;df[t]=(df[t]||0)+1}})});
      for(var k in df)IDF[k]=Math.log(1+docs.length/df[k]);DOCS=docs});
    return loading}
  function idf(t){if(IDF[t])return IDF[t];var best=0;for(var k in IDF){if(hit(t,k)&&IDF[k]>best)best=IDF[k]}return best||Math.log(1+(DOCS?DOCS.length:100))}
  function search(text){var q=toks(text);if(!q.length)return[];var tot=0;q.forEach(function(t){tot+=idf(t)});
    var res=[];DOCS.forEach(function(d){var sc=0,strong=0;q.forEach(function(t){var b=0,i;for(i=0;i<d.t1.length;i++){var h=hit(t,d.t1[i]);if(h*3>b)b=h*3}if(b>=2.4)strong++;if(b<3)for(i=0;i<d.t2.length;i++){var h2=hit(t,d.t2[i]);if(h2>b)b=h2}sc+=b*idf(t)});
      var ratio=sc/(tot*3),nm=0;if(d.svc){q.forEach(function(t){for(var i=0;i<d.tn.length;i++)if(hit(t,d.tn[i])===1){nm++;break}});ratio=ratio*.9+(nm?.2:0)}if(d.gen&&strong)ratio+=.18;if((strong||q.length===1)&&ratio>=.3)res.push({d:d,r:ratio+(strong/q.length)*.15})});
    res.sort(function(a,b){return b.r-a.r});return res}

  /* ---------- UI ---------- */
  var css='.wnb-l{position:fixed;left:20px;bottom:20px;z-index:84;width:62px;height:62px;border-radius:50%;border:0;padding:3px;cursor:pointer;background:linear-gradient(135deg,#66F2FF,#00CFF5);box-shadow:0 14px 34px rgba(4,15,38,.35);transition:transform .25s,opacity .25s}.wnb-l:hover{transform:translateY(-3px) scale(1.04)}.wnb-l img{width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;background:#0B2D5B}.wnb-l i{position:absolute;right:-3px;top:-3px;width:24px;height:24px;border-radius:50%;background:#0B2D5B;border:2px solid #fff;display:flex;align-items:center;justify-content:center;color:#7DF3FF}.wnb-off{opacity:0;pointer-events:none;transform:translateY(12px)}'
  +'.wnb-t{position:fixed;left:94px;bottom:30px;z-index:84;max-width:250px;background:#fff;color:#0B2D5B;font:500 13.5px/1.45 Poppins,sans-serif;padding:11px 34px 11px 14px;border-radius:14px 14px 14px 4px;box-shadow:0 14px 34px rgba(4,15,38,.22);border:1px solid #E6EBF1;cursor:pointer;animation:wnbIn .35s ease both}.wnb-t button{position:absolute;right:6px;top:6px;width:24px;height:24px;border:0;background:none;color:#5A6B82;font-size:16px;line-height:1;cursor:pointer}'
  +'.wnb-p{position:fixed;left:20px;bottom:20px;z-index:86;width:380px;max-width:calc(100vw - 24px);height:min(600px,calc(100vh - 110px));background:#fff;border-radius:22px;box-shadow:0 30px 80px rgba(4,15,38,.38);border:1px solid #E6EBF1;display:flex;flex-direction:column;overflow:hidden;font-family:Poppins,sans-serif;animation:wnbIn .28s ease both}.wnb-p[hidden]{display:none}'
  +'.wnb-h{display:flex;align-items:center;gap:12px;padding:14px 14px 14px 16px;background:radial-gradient(500px 200px at 90% 0,#15407C 0,#0B2D5B 55%,#06183A 100%);color:#fff}.wnb-h img{width:42px;height:42px;border-radius:50%;object-fit:cover;border:2px solid rgba(125,243,255,.7);flex:none}.wnb-h b{display:block;font:700 15.5px Sora,Poppins,sans-serif}.wnb-h span{display:block;font-size:12px;color:#C4D3E8;margin-top:1px}.wnb-h div{flex:1;min-width:0}.wnb-x{width:36px;height:36px;border-radius:10px;border:0;background:rgba(255,255,255,.1);color:#fff;cursor:pointer;font-size:20px;line-height:1;flex:none}.wnb-x:hover{background:rgba(255,255,255,.2)}'
  +'.wnb-m{flex:1;overflow-y:auto;padding:16px 14px 8px;background:#F5F7FA;display:flex;flex-direction:column;gap:10px;scrollbar-width:thin}.wnb-b,.wnb-u{max-width:86%;font-size:14.5px;line-height:1.55;padding:11px 14px;border-radius:16px;animation:wnbIn .25s ease both;word-wrap:break-word}.wnb-b{align-self:flex-start;background:#fff;color:#121A26;border:1px solid #E6EBF1;border-bottom-left-radius:5px}.wnb-u{align-self:flex-end;background:#0B2D5B;color:#fff;border-bottom-right-radius:5px}.wnb-b em{display:block;font-style:normal;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#0E7490;margin-bottom:4px}.wnb-b a.wnb-a{display:inline-flex;align-items:center;gap:6px;margin-top:9px;font-weight:700;font-size:13.5px;color:#0E7490;text-decoration:underline;text-underline-offset:3px}'
  +'.wnb-c{display:flex;flex-wrap:wrap;gap:7px;align-self:flex-start;max-width:100%}.wnb-c span{flex-basis:100%;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#5A6B82;margin-top:2px}.wnb-c button,.wnb-c a{font:600 13px Poppins,sans-serif;color:#0B2D5B;background:#fff;border:1px solid #D6DEE8;border-radius:18px;padding:8px 13px;min-height:36px;cursor:pointer;text-align:left;text-decoration:none;display:inline-flex;align-items:center;transition:border-color .2s,background .2s}.wnb-c button:hover,.wnb-c a:hover{border-color:#00CFF5;background:#F0FDFF}.wnb-c .wnb-k{background:linear-gradient(135deg,#66F2FF,#00CFF5);border-color:transparent;font-weight:700}'
  +'.wnb-ty{align-self:flex-start;background:#fff;border:1px solid #E6EBF1;border-radius:16px;padding:13px 16px;display:flex;gap:5px}.wnb-ty i{width:7px;height:7px;border-radius:50%;background:#9AA8BC;animation:wnbDot 1s infinite}.wnb-ty i:nth-child(2){animation-delay:.15s}.wnb-ty i:nth-child(3){animation-delay:.3s}'
  +'.wnb-ff{align-self:stretch;display:flex;gap:8px;flex-wrap:wrap;background:#fff;border:1px solid #E6EBF1;border-radius:14px;padding:10px}.wnb-ff input{flex:1;min-width:150px;min-height:42px;border:1px solid #D6DEE8;border-radius:10px;padding:0 12px;font:400 14.5px Poppins,sans-serif;outline:none}.wnb-ff input:focus{border-color:#00CFF5}.wnb-ff button{min-height:42px;border:0;border-radius:10px;padding:0 14px;background:#0B2D5B;color:#fff;font:700 13.5px Poppins,sans-serif;cursor:pointer;flex:1 1 100%}'
  +'.wnb-f{display:flex;gap:8px;padding:12px;border-top:1px solid #E6EBF1;background:#fff}.wnb-f input{flex:1;min-width:0;min-height:46px;border:1px solid #D6DEE8;border-radius:12px;padding:0 14px;font:400 16px Poppins,sans-serif;color:#121A26;outline:none;background:#F5F7FA}.wnb-f input:focus{border-color:#00CFF5;box-shadow:0 0 0 3px rgba(0,207,245,.18)}.wnb-f button{width:46px;height:46px;border-radius:12px;border:0;background:linear-gradient(135deg,#66F2FF,#00CFF5);color:#0B2D5B;cursor:pointer;display:flex;align-items:center;justify-content:center;flex:none}'
  +'.wnb-vh{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}@keyframes wnbIn{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}@keyframes wnbDot{0%,60%,100%{opacity:.3;transform:none}30%{opacity:1;transform:translateY(-3px)}}'
  +'@media(max-width:640px){.wnb-l{left:14px;bottom:14px;width:54px;height:54px}.wnb-t{left:78px;bottom:20px;max-width:calc(100vw - 170px)}.wnb-p{left:0;right:0;bottom:0;width:100%;max-width:none;height:min(82vh,640px);border-radius:22px 22px 0 0;z-index:130}}@media(prefers-reduced-motion:reduce){.wnb-p,.wnb-b,.wnb-u,.wnb-t,.wnb-ty i{animation:none}}';
  var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e}
  var AV='/assets/img/assistant-avatar.webp';
  var L=el('button','wnb-l wnb-off');L.type='button';L.setAttribute('aria-label',T.open);L.setAttribute('aria-expanded','false');
  L.innerHTML='<img src="'+AV+'" alt="" width="56" height="56" decoding="async"><i aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.4L3 21l2.100-5.400A8.500 8.500 0 1 1 21 11.500Z"/></svg></i>';
  var Pn=el('div','wnb-p');Pn.hidden=true;Pn.setAttribute('role','dialog');Pn.setAttribute('aria-label',T.name);
  var H=el('div','wnb-h');H.innerHTML='<img src="'+AV+'" alt="" width="42" height="42">';var hd=el('div');hd.appendChild(el('b','',T.name));hd.appendChild(el('span','',T.sub));H.appendChild(hd);
  var X=el('button','wnb-x','×');X.type='button';X.setAttribute('aria-label',T.close);H.appendChild(X);
  var M=el('div','wnb-m');M.setAttribute('data-lenis-prevent','');M.setAttribute('aria-live','polite');
  var F=el('form','wnb-f');var lab=el('label','wnb-vh',T.ph);lab.htmlFor='wnbq';var I=el('input');I.id='wnbq';I.type='text';I.placeholder=T.ph;I.autocomplete='off';I.maxLength=300;
  var S=el('button');S.type='submit';S.setAttribute('aria-label',T.send);S.innerHTML='<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>';
  F.appendChild(lab);F.appendChild(I);F.appendChild(S);Pn.appendChild(H);Pn.appendChild(M);Pn.appendChild(F);
  document.body.appendChild(L);document.body.appendChild(Pn);

  var LOG=[];try{LOG=JSON.parse(sessionStorage.getItem('wnbLog')||'[]')}catch(e){}
  function save(){try{sessionStorage.setItem('wnbLog',JSON.stringify(LOG.slice(-40)))}catch(e){}}
  function ev(n,p){try{if(window.wcEv)wcEv(n,p)}catch(e){}}
  function down(){M.scrollTop=M.scrollHeight}
  function chipRow(items,label){var c=el('div','wnb-c');if(label)c.appendChild(el('span','',label));items.forEach(function(it){var b;if(it.u){b=el('a',it.k?'wnb-k':'',it.t);b.href=it.u;if(/^https?:/.test(it.u)){b.target='_blank';b.rel='noopener'}}else{b=el('button',it.k?'wnb-k':'',it.t);b.type='button';b.onclick=function(){ask(it.q||it.t)}}c.appendChild(b)});return c}
  function draw(m){var n;
    if(m.r==='u'){n=el('div','wnb-u',m.t)}
    else{n=el('div','wnb-b');if(m.s)n.appendChild(el('em','',m.s));n.appendChild(document.createTextNode(m.t));if(m.u){var a=el('a','wnb-a',T.more+m.s+' →');a.href=m.u;n.appendChild(a)}}
    M.appendChild(n);if(m.c&&m.c.length)M.appendChild(chipRow(m.c,m.cl));if(m.form)M.appendChild(askForm(m.form));down()}
  function push(m){LOG.push(m);save();draw(m)}
  function askForm(q){var f=el('form','wnb-ff');var i=el('input');i.type='email';i.required=true;i.placeholder=T.fMail;i.setAttribute('aria-label',T.fMail);i.autocomplete='email';var b=el('button','',T.fBtn);b.type='submit';f.appendChild(i);f.appendChild(b);
    f.onsubmit=function(e){e.preventDefault();b.disabled=true;var fd=new FormData();fd.append('access_key','cb6d1a01-c0fc-4226-9cfb-922ede55951e');fd.append('subject','Assistant: unanswered question — Webnify Technologies');fd.append('from_name','Webnify Assistant');fd.append('Question',q);fd.append('Email',i.value);fd.append('replyto',i.value);fd.append('page',location.href);
      fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Accept':'application/json'},body:fd}).then(function(r){return r.json()}).then(function(j){f.remove();push({r:'b',t:j&&j.success?T.fOk:T.fErr});if(j&&j.success){try{document.dispatchEvent(new CustomEvent('wn:lead',{detail:{where:'assistant'}}))}catch(x){}}},function(){f.remove();push({r:'b',t:T.fErr})})};return f}
  var CONTACT=[{t:T.wa,u:'https://wa.me/923251491501',k:1},{t:T.quote,u:P+'/contact/'},{t:T.mail,u:'mailto:info@webnifytechnologies.com'}];
  function reply(text){var n=norm(text),w=' '+n+' ';
    function has(list){for(var i=0;i<list.length;i++)if(w.indexOf(' '+list[i]+' ')>-1||(list[i].indexOf(' ')>-1&&n.indexOf(list[i])>-1))return true;return false}
    if(n.split(' ').length<=3&&has(hu?['szia','hello','hali','udv','jo napot','udvozlom']:['hi','hello','hey','hiya','good morning','good evening','salam']))return{r:'b',t:T.hi,c:T.chips.map(function(c){return{t:c}})};
    if(n.split(' ').length<=4&&has(hu?['koszonom','koszi','kosz']:['thanks','thank you','thx','great','ok','okay']))return{r:'b',t:T.thanks};
    if(has(hu?['beszelnek','ember','munkatars','telefon','hivas','kapcsolat','elerhetoseg','whatsapp','email cim']:['person','human','someone','agent','phone','contact','whatsapp','talk to','speak to','call you','call me','your email','email address','reach you']))return{r:'b',t:T.human,c:CONTACT};
    if(has(['audit']))return{r:'b',t:T.audit,c:[{t:T.auditB,u:P+'/free-audit/',k:1}]};
    if(has(hu?['milyen szolgaltatas','szolgaltatasaik','szolgaltatasok','mivel foglalkoznak','mit csinalnak']:['what services','services do you','your services','what do you do','what do you offer','services']) && toks(text).length<=3)
      return{r:'b',t:T.svc,c:CATS.map(function(c){return{t:c[0],u:P+'/services/#'+c[1]}}).concat([{t:T.svcAll,u:P+'/services/',k:1}])};
    var res=search(text),qt=toks(text),key=qt.indexOf(hu?'ar':'price')>-1?(hu?'ar':'price'):(qt.indexOf(hu?'fizet':'payment')>-1?(hu?'fizet':'payment'):'');
    if(key){for(var g=0;g<DOCS.length;g++){if(DOCS[g].gen&&DOCS[g].t1.indexOf(key)>-1){var sv=[];for(var z=0;z<res.length&&sv.length<1;z++){if(res[z].d.svc&&res[z].r>=.5)sv.push({t:res[z].d.q,u:res[z].d.u})}sv.push({t:T.quote,u:P+'/contact/',k:1});return{r:'b',t:DOCS[g].a,c:sv}}}}
    if(!res.length||res[0].r<(qt.length===1?.3:.5)){ev('bot_fallback');return{r:'b',t:T.none,c:CONTACT,form:text}}
    var d=res[0].d,rel=[];for(var i=1;i<res.length&&rel.length<2;i++){if(res[i].r>=.42&&res[i].d.q!==d.q&&!res[i].d.svc)rel.push({t:res[i].d.q})}
    return{r:'b',t:d.a,s:d.svc?d.q:(d.s||''),u:d.u||'',c:rel,cl:rel.length?T.rel:''}}
  function ask(text){text=(text||'').trim();if(!text)return;push({r:'u',t:text});ev('bot_question');var ty=el('div','wnb-ty');ty.innerHTML='<i></i><i></i><i></i>';M.appendChild(ty);down();
    var t0=Date.now();load().then(function(){var m=reply(text);setTimeout(function(){ty.remove();push(m)},Math.max(0,450-(Date.now()-t0)))},function(){ty.remove();push({r:'b',t:T.none,c:CONTACT})})}
  F.onsubmit=function(e){e.preventDefault();var v=I.value;I.value='';ask(v)};
  var tease=null;
  function open(){if(tease){tease.remove();tease=null}Pn.hidden=false;L.classList.add('wnb-off');L.setAttribute('aria-expanded','true');try{sessionStorage.setItem('wnbOpen','1');sessionStorage.setItem('wnbT','1')}catch(e){}
    if(!M.childNodes.length){if(LOG.length)LOG.forEach(draw);else push({r:'b',t:T.hi,c:T.chips.map(function(c){return{t:c}})})}
    load();down();if(matchMedia('(min-width:641px)').matches)setTimeout(function(){I.focus()},60);ev('bot_open')}
  function close(){Pn.hidden=true;gate();L.setAttribute('aria-expanded','false');try{sessionStorage.removeItem('wnbOpen')}catch(e){}L.focus()}
  L.onclick=open;X.onclick=close;document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!Pn.hidden)close()});
  /* stay out of the way of the cookie banner, which sits in the same corner */
  var ck=document.getElementById('ck');
  function gate(){var busy=ck&&!ck.hidden;L.classList.toggle('wnb-off',!!busy||!Pn.hidden);if(busy&&tease){tease.remove();tease=null}}
  if(ck&&window.MutationObserver)new MutationObserver(gate).observe(ck,{attributes:true,attributeFilter:['hidden']});
  setTimeout(function(){gate();var wasOpen=false;try{wasOpen=sessionStorage.getItem('wnbOpen')==='1'}catch(e){}if(wasOpen&&matchMedia('(min-width:641px)').matches)open()},600);
  setTimeout(function(){var seen=false;try{seen=sessionStorage.getItem('wnbT')==='1'}catch(e){}if(seen||!Pn.hidden||(ck&&!ck.hidden))return;
    tease=el('div','wnb-t',T.tease);var x=el('button','','×');x.type='button';x.setAttribute('aria-label',T.close);x.onclick=function(e){e.stopPropagation();tease.remove();tease=null};tease.appendChild(x);tease.onclick=open;document.body.appendChild(tease);try{sessionStorage.setItem('wnbT','1')}catch(e){}
    setTimeout(function(){if(tease){tease.remove();tease=null}},12000)},7000);
})();
