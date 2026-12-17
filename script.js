(function(){
  var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
  var mobile=matchMedia('(max-width:760px)').matches||matchMedia('(pointer:coarse)').matches,rm=matchMedia('(prefers-reduced-motion:reduce)').matches,lowMotion=rm,root=document.documentElement;
  var LIVE_ORIGIN='https://gokul-s-vlsi-portfolio.vercel.app/';

  function light(){return root.dataset.theme?root.dataset.theme==='light':matchMedia('(prefers-color-scheme:light)').matches}
  function pal(){return light()?['#d90429','#8d0801','#e85d04','#d97706']:['#ff4757','#c8102e','#ff7a59','#ffd166']}
  var P=pal(),bgWakeFns=[];
  function isBgActive(){return !document.hidden&&root.classList.contains('intro-done')&&!root.classList.contains('resume-active')}
  function wakeBgLoops(){for(var i=0;i<bgWakeFns.length;i++)bgWakeFns[i]()}
  function animateCanvas(render){
    var frame=0,last=0,next=0,interval=1000/(mobile?36:45);
    function tick(now){
      frame=0;
      if(!isBgActive())return;
      if(now>=next){
        var step=last?Math.min((now-last)/(1000/60),2):1;
        last=now;
        next=next?next+interval:now+interval;
        if(next<=now)next=now+interval;
        render(now,step);
      }
      frame=requestAnimationFrame(tick);
    }
    function start(){
      if(!frame&&isBgActive()){
        last=next=0;
        frame=requestAnimationFrame(tick);
      }else if(frame&&!isBgActive()){
        cancelAnimationFrame(frame);
        frame=0;
      }
    }
    bgWakeFns.push(start);
    document.addEventListener('visibilitychange',start);
    start();
  }
  var tgBtn=$('#tg');
  if(tgBtn)tgBtn.addEventListener('click',function(){root.dataset.theme=light()?'dark':'light';P=pal();if(typeof buildStarSprites==='function')buildStarSprites();if(typeof buildCktStatic==='function')buildCktStatic()});
  var mnavBtn=$('#mnav'),navLinks=$('#nav-links');
  if(mnavBtn&&navLinks){
    mnavBtn.addEventListener('click',function(e){e.stopPropagation();var op=navLinks.classList.toggle('open-menu');mnavBtn.setAttribute('aria-expanded',String(op))});
    $$('#nav-links a').forEach(function(a){a.addEventListener('click',function(){navLinks.classList.remove('open-menu');mnavBtn.setAttribute('aria-expanded','false')})});
    document.addEventListener('click',function(e){if(!navLinks.contains(e.target)&&e.target!==mnavBtn){navLinks.classList.remove('open-menu');mnavBtn.setAttribute('aria-expanded','false')}});
  }
  /* MKCE Logo Loader (Exact Uploaded Image Only, No Cartoon Redraw) */
  var mkceImg=$('#mkce-logo-img');
  if(mkceImg){
    var mkceSources=['https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQDZkfTVHBhrwciBDwzE1ONqTVx707BZMGzcG1z6biY4tgRYXHgtC-pgos&s=10','image_743439.png','assets/images/mkce-logo.png','image_743320.png','image_73d9e4.png','image_73dccc.png','image_73d601.png','image_73d1e9.png','image_73c303.png','image_734f40.png','image_68e139.png','mkce-logo.png',LIVE_ORIGIN+'assets/images/mkce-logo.png'];
    var mkceStep=0;
    function swapMkceExact(){
      if(mkceStep<mkceSources.length){
        var nextSrc=mkceSources[mkceStep++];
        if(mkceImg.getAttribute('src')===nextSrc&&mkceStep<mkceSources.length){
          nextSrc=mkceSources[mkceStep++];
        }
        mkceImg.src=nextSrc;
      }
    }
    mkceImg.addEventListener('error',swapMkceExact);
    if(mkceImg.complete&&mkceImg.naturalWidth===0)swapMkceExact();
  }

  /* Live Asset Fallback for Standalone Preview */
  function attachAssetFallback(img,relPath){
    if(!img)return;
    var swapped=false;
    function swap(){
      if(swapped)return;
      swapped=true;
      img.src=LIVE_ORIGIN+relPath;
    }
    img.addEventListener('error',swap);
    if(img.complete&&img.naturalWidth===0)swap();
  }
  attachAssetFallback($('#profile-img'),'assets/images/profile.jpg');
  attachAssetFallback($('#proto-img'),'assets/images/aste-prototype.jpg');
  attachAssetFallback($('#diag-img'),'assets/images/aste-block-diagram.jpg');

  /* Hero Name Letter Split */
  $('#nm').innerHTML='Gokul S'.split('').map(function(c,i){return'<span class="name-letter name-letter-'+i+'" aria-hidden="true">'+(c===' '?'&nbsp;':c)+'</span>'}).join('');
  $$('#nm .name-letter').forEach(function(sp){
    sp.addEventListener('pointerdown',function(){sp.classList.add('tap-pop');setTimeout(function(){sp.classList.remove('tap-pop')},320)},{passive:true});
  });

  /* Star Sparkles & Click/Tap Burst Engine (Pre-rendered Glow Sprites) */
  var cv=$('#fx'),cx=cv.getContext('2d'),W=0,H=0,S=[],m={x:-999,y:-999},starSprites=[];
  function buildStarSprites(){
    starSprites=[];
    var sz=64,half=32,rad=12;
    for(var i=0;i<P.length;i++){
      var oc=document.createElement('canvas');
      oc.width=sz;oc.height=sz;
      var octx=oc.getContext('2d');
      octx.fillStyle=octx.shadowColor=P[i];
      octx.shadowBlur=12;
      octx.beginPath();
      octx.moveTo(half,half-rad);
      octx.quadraticCurveTo(half,half,half+rad,half);
      octx.quadraticCurveTo(half,half,half,half+rad);
      octx.quadraticCurveTo(half,half,half-rad,half);
      octx.quadraticCurveTo(half,half,half,half-rad);
      octx.fill();
      starSprites.push(oc);
    }
  }
  buildStarSprites();
  function size(){var d=Math.min(devicePixelRatio||1,mobile?1.25:1.5);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);var n=Math.min(36,Math.max(14,W*H/45000|0));S=S.filter(function(p){return p.l});while(S.length<n)S.push(mk())}
  function mk(x,y,k){var a=Math.random()*6.28,v=k?(k===2?.4+Math.random()*1.6:1+Math.random()*6):Math.random()*.35+.05,ci=Math.random()*4|0;return{x:x==null?Math.random()*W:x,y:y==null?Math.random()*H:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(k?0:.12),r:k===2?.5+Math.random()*.9:k?1+Math.random()*2:1+Math.random()*3.6,p:Math.random()*6.28,t:.02+Math.random()*.05,ci:ci,k:k||0,l:k?1:0}}
  function draw(now,step){
    cx.clearRect(0,0,W,H);
    for(var i=S.length;i--;){
      var s=S[i],dx=s.x-m.x,dy=s.y-m.y,d=Math.hypot(dx,dy);
      if(!s.k&&d<160&&d>1){s.x+=dx/d*(160-d)*.04*step;s.y+=dy/d*(160-d)*.04*step}
      s.x+=s.vx*step;s.y+=s.vy*step;s.p+=s.t*step;
      if(s.k){var drag=Math.pow(.96,step);s.vx*=drag;s.vy=s.vy*drag+.03*step;s.l-=(s.k===2?.025:.014)*step;if(s.l<=0){S.splice(i,1);continue}}
      else{if(s.x<-20)s.x=W+20;if(s.x>W+20)s.x=-20;if(s.y<-20)s.y=H+20;if(s.y>H+20)s.y=-20}
      var q=.5+.5*Math.sin(s.p),R=s.r*(.55+q)*(s.k?s.l+.3:1.4),drawSz=R*(64/12);
      cx.globalAlpha=s.k?s.l:.3+.7*q;
      cx.drawImage(starSprites[s.ci],s.x-drawSz/2,s.y-drawSz/2,drawSz,drawSz);
    }
    cx.globalAlpha=1;
  }
  function burst(x,y,n){if(lowMotion)return;for(var i=0;i<n;i++)S.push(mk(x,y,1));if(S.length>700)S.splice(0,S.length-700)}
  if(!lowMotion){
    size();
    var particleResize=0;
    addEventListener('resize',function(){if(particleResize)return;particleResize=requestAnimationFrame(function(){particleResize=0;size()})});
    animateCanvas(draw);
  }

  var gl=$('#glow'),p3=$('#p3d'),lm=0;
  function sT(a,b,x,y){if(!p3)return;p3.style.setProperty('--rx',a+'deg');p3.style.setProperty('--ry',b+'deg');p3.style.setProperty('--mx',x+'%');p3.style.setProperty('--my',y+'%')}
  var ptrX=-999,ptrY=-999,ptrTick=0,lastTrail=0,lastTapTime=0,lastTapX=0,lastTapY=0;
  function flushPointer(){
    ptrTick=0;
    m.x=ptrX;m.y=ptrY;
    if(gl)gl.style.transform='translate3d('+ptrX+'px,'+ptrY+'px,0)';
    if(!lowMotion&&p3){
      lm=performance.now();
      var x=ptrX/Math.max(1,innerWidth),y=ptrY/Math.max(1,innerHeight);
      sT(((.5-y)*9).toFixed(1),((x-.5)*13).toFixed(1),(x*100).toFixed(0),(y*100).toFixed(0));
    }
  }
  addEventListener('pointermove',function(e){
    ptrX=e.clientX;ptrY=e.clientY;
    if(!ptrTick)ptrTick=requestAnimationFrame(flushPointer);
    if(!lowMotion&&isBgActive()){
      var now=performance.now();
      if(now-lastTrail>24&&Math.random()<.55){lastTrail=now;S.push(mk(e.clientX,e.clientY,2))}
    }
  },{passive:true});
  addEventListener('pointerdown',function(e){
    ptrX=e.clientX;ptrY=e.clientY;
    if(!ptrTick)ptrTick=requestAnimationFrame(flushPointer);
    if(e.pointerType==='touch'&&!lowMotion&&isBgActive()){
      var now=performance.now();
      if(now-lastTapTime<340&&Math.hypot(e.clientX-lastTapX,e.clientY-lastTapY)<44){
        burst(e.clientX,e.clientY,60);
        lastTapTime=0;
      }else{
        lastTapTime=now;lastTapX=e.clientX;lastTapY=e.clientY;
      }
    }
  },{passive:true});
  if(!lowMotion){
    addEventListener('click',function(e){burst(e.clientX,e.clientY,16)});
    addEventListener('dblclick',function(e){burst(e.clientX,e.clientY,60)});
  }
  $('#chip').addEventListener('click',function(e){e.stopPropagation();var r=this.getBoundingClientRect();[0,1,2].forEach(function(i){setTimeout(function(){burst(r.left+r.width/2,r.top+r.height/2,90)},i*220)})});

  /* Typewriter (VLSI Design & Verification Engineer) */
  var R=['Aspiring VLSI Design & Verification Engineer','VLSI Design and Technology student','Exploring how chips are designed and verified','Simulating digital designs in ModelSim','One of the inventors of a published patent'],ri=0,ci=0,dl=0;
  var tyStarted=false;
  function ty(){var t=R[ri];ci+=dl?-1:1;$('#ty').textContent=t.slice(0,ci);var d=dl?30:65;if(!dl&&ci===t.length){dl=1;d=1500}else if(dl&&!ci){dl=0;ri=(ri+1)%R.length;d=350}setTimeout(ty,d)}
  function startTypewriter(){if(!tyStarted&&!rm){tyStarted=true;ty()}}
  if(rm)$('#ty').textContent=R[0];

  /* Marquee */
  var K=['Verilog HDL','VLSI Design & Verification','ModelSim','Vivado (learning)','Digital Electronics','Python','Java (basics)','Linux','Git and GitHub','AI fundamentals','Arduino (basics)','Semiconductors'];
  $('#mq').innerHTML=K.concat(K).map(function(k){return'<span>'+k+'</span>'}).join('');

  /* IntersectionObserver + Safeguard Reveal */
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');io.unobserve(t);var n=t.querySelector('.num');if(n){var T=+n.dataset.n;if(rm){n.textContent=T;return}var start=0,t0=performance.now();(function f(now){var p=Math.min((now-t0)/1600,1);n.textContent=Math.round(start+(T-start)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}})},{threshold:.08});
  $$('.rv').forEach(function(el,i){el.style.setProperty('--d',(i%4)*.08+'s');io.observe(el)});
  function revealInView(){$$('.rv:not(.in)').forEach(function(el){var r=el.getBoundingClientRect();if(r.top<innerHeight+60)el.classList.add('in')})}
  setTimeout(revealInView,800);

  /* 3D Card & Stat Tilt (Mouse Hover + Touch Equivalent) */
  function tilt(c){
    if(lowMotion)return;
    var rafId=0,lx=0,ly=0;
    function applyTilt(){
      rafId=0;
      var r=c.getBoundingClientRect(),x=(lx-r.left)/Math.max(1,r.width),y=(ly-r.top)/Math.max(1,r.height);
      c.style.setProperty('--ry',((x-.5)*12).toFixed(1)+'deg');
      c.style.setProperty('--rx',((.5-y)*12).toFixed(1)+'deg');
      c.style.setProperty('--mx',(x*100).toFixed(1)+'%');
      c.style.setProperty('--my',(y*100).toFixed(1)+'%');
    }
    function resetTilt(){
      if(rafId){cancelAnimationFrame(rafId);rafId=0}
      c.classList.remove('is-touch');
      c.style.setProperty('--rx','0deg');
      c.style.setProperty('--ry','0deg');
    }
    c.addEventListener('pointerdown',function(e){lx=e.clientX;ly=e.clientY;if(e.pointerType==='touch')c.classList.add('is-touch');if(!rafId)rafId=requestAnimationFrame(applyTilt)},{passive:true});
    c.addEventListener('pointermove',function(e){lx=e.clientX;ly=e.clientY;if(!rafId)rafId=requestAnimationFrame(applyTilt)},{passive:true});
    c.addEventListener('pointerleave',resetTilt);
    c.addEventListener('pointerup',resetTilt);
    c.addEventListener('pointercancel',resetTilt);
  }
  $$('.card').forEach(tilt);
  $$('.stat').forEach(tilt);

  /* Certificates Gallery (24 Certificates + Live Fallbacks) */
  var IMG={"prize": "assets/certificates/prize.jpg", "nptel": "assets/certificates/nptel.jpg", "award": "assets/certificates/award.jpg", "mvpp": "assets/certificates/mvpp.jpg", "aipm": "assets/certificates/aipm.jpg", "kpr": "assets/certificates/kpr.jpg", "vb": "assets/certificates/vb.jpg", "con": "assets/certificates/constitution.jpg", "oly": "assets/certificates/oly.jpg", "salt": "assets/certificates/salt.jpg", "reg": "assets/certificates/reg.jpg", "mvpw": "assets/certificates/mvpw.jpg", "rpa": "assets/certificates/rpa.jpg", "praja": "assets/certificates/praja.jpg", "amazon": "assets/certificates/amazon.jpg", "pod": "assets/certificates/pod.jpg", "evc": "assets/certificates/evc.jpg", "dbg": "assets/certificates/dbg.jpg", "num": "assets/certificates/num.jpg", "bano": "assets/certificates/bano.jpg", "comm": "assets/certificates/comm.jpg", "proto": "assets/images/aste-prototype.jpg", "diag": "assets/images/aste-block-diagram.jpg", "vlsi": "assets/certificates/vlsi.jpg", "semis": "assets/certificates/semis.jpg", "maven": "assets/certificates/maven.jpg"};
  var TH={"prize": "assets/certificates/prize-thumb.jpg", "nptel": "assets/certificates/nptel-thumb.jpg", "award": "assets/certificates/award-thumb.jpg", "mvpp": "assets/certificates/mvpp-thumb.jpg", "aipm": "assets/certificates/aipm-thumb.jpg", "kpr": "assets/certificates/kpr-thumb.jpg", "vb": "assets/certificates/vb-thumb.jpg", "con": "assets/certificates/con-thumb.jpg", "oly": "assets/certificates/oly-thumb.jpg", "salt": "assets/certificates/salt-thumb.jpg", "reg": "assets/certificates/reg-thumb.jpg", "mvpw": "assets/certificates/mvpw-thumb.jpg", "rpa": "assets/certificates/rpa-thumb.jpg", "praja": "assets/certificates/praja-thumb.jpg", "amazon": "assets/certificates/amazon-thumb.jpg", "pod": "assets/certificates/pod-thumb.jpg", "evc": "assets/certificates/evc-thumb.jpg", "dbg": "assets/certificates/dbg-thumb.jpg", "num": "assets/certificates/num-thumb.jpg", "bano": "assets/certificates/bano-thumb.jpg", "comm": "assets/certificates/comm-thumb.jpg", "vlsi": "assets/certificates/vlsi-thumb.jpg", "semis": "assets/certificates/semis-thumb.jpg", "maven": "assets/certificates/maven-thumb.jpg"};
  var C=[["Second Prize, Project Presentation (EXPO FEST 2026)", "Dept of ECE and EE (VLSI Design and Technology) with Eminence Association, MKCE", "16 Oct 2026", "Awards", "prize"], ["Verilog HDL - Hands On", "Maven Silicon, Bangalore. Online course.", "30 Nov 2026", "VLSI and Semiconductors", "maven"], ["VLSI for Beginners", "NIELIT Calicut, Chips to Startup Programme (MeitY). 5-day online course.", "10 to 14 Nov 2026", "VLSI and Semiconductors", "vlsi"], ["Introduction to Semiconductors", "Intel, India Semiconductor Mission and MeitY. Micro-learning course.", "29 Nov 2026", "VLSI and Semiconductors", "semis"], ["Fundamentals of Artificial Intelligence", "NPTEL, IIT Guwahati. Elite certificate.", "Jul to Oct 2026", "Academic", "nptel"], ["Best Award 2026", "Evoriea Skills training program, MKCE", "2026", "Awards", "award"], ["MVP Project Completion", "NxtWave Academy. Lovable.dev, Supabase, Leonardo AI.", "20 May 2026", "Projects", "mvpp"], ["AI plus Product Thinking Case Study", "NxtWave Academy", "5 Jul 2026", "Projects", "aipm"], ["Design-A-thon", "EKKI-KPRIET International Water Technology Centre", "3 Sep 2026", "Challenges and events", "kpr"], ["Build and Launch Your MVP Workshop", "NxtWave Academy", "20 May 2026", "Workshops and talks", "mvpw"], ["AI and Robotic Process Automation Workshop", "NxtWave. Automation Anywhere foundations.", "27 Feb 2026", "Workshops and talks", "rpa"], ["Building Job-Ready Skills in the AI Era", "Masterclass by Dheeraj Avvari, Praja App", "27 Jan 2026", "Workshops and talks", "praja"], ["The Engineering Cheat Sheet", "Podcast by Harshit Singh, Amazon SDE II", "23 Jul 2026", "Workshops and talks", "amazon"], ["Inside the Startup Ecosystem", "Podcast by Vinutha Naga Rallapalli, WE Hub", "17 Mar 2026", "Workshops and talks", "pod"], ["Viksit Bharat Young Leaders Dialogue 2027 quiz", "Ministry of Youth Affairs and Sports, MY Bharat", "15 Sep 2026", "Challenges and events", "vb"], ["Constitution Day Quiz 2026", "MY Bharat and MyGov", "26 Nov 2026", "Challenges and events", "con"], ["Olympic History and Values Quiz", "Ministry of Youth Affairs and Sports, MY Bharat", "26 Nov 2026", "Challenges and events", "oly"], ["Salt Unlocked quiz", "CSIR-CSMCRI Jigyasa program, via MY Bharat", "26 Nov 2026", "Challenges and events", "salt"], ["Debugging Logic Champion challenge", "Code Galatta, Cogtis Technologies", "8 Nov 2026", "Challenges and events", "dbg"], ["Number Logic Champion challenge", "Code Galatta, Cogtis Technologies", "2 Nov 2026", "Challenges and events", "num"], ["MY Bharat registration, Certificate of Recognition", "Ministry of Youth Affairs and Sports", "2026", "Challenges and events", "reg"], ["Corporate Communication Mastery Program", "Evoriea Skills, MKCE", "2026", "Communication", "evc"], ["Bano Job Ready", "UNICEF YuWaah Passport to Earning", "22 Jul 2026", "Communication", "bano"], ["Communication Skills", "UNICEF YuWaah Passport to Earning", "27 Jul 2026", "Communication", "comm"]];

  var cats=['All'].concat(C.map(function(c){return c[3]}).filter(function(v,i,a){return a.indexOf(v)===i})),cur='All',first=1,showAll=false,KEY=['prize','maven','vlsi','semis','nptel','award'],LB=[],li=0;
  function ob(c){return{s:IMG[c[4]],t:c[0],d:c[2]===''?'':c[2]}}
  function lbshow(){
    var o=LB[li],i=$('#lbi');
    i.style.animation='none';void i.offsetWidth;i.style.animation='';
    i.onerror=function(){if(o.s&&o.s.indexOf('http')!==0)i.src=LIVE_ORIGIN+o.s};
    i.src=o.s;i.alt=o.t;
    $('#lbc').textContent=o.t+(o.d?' ('+o.d+')':'');
  }
  function lbopen(l,i){LB=l;li=i;lbshow();$('#lb').hidden=false;$('.lbx').focus()}
  function lbstep(n){li=(li+n+LB.length)%LB.length;lbshow()}
  $('.lbx').onclick=function(){$('#lb').hidden=true};$('.lp').onclick=function(){lbstep(-1)};$('.ln').onclick=function(){lbstep(1)};
  $('#lb').addEventListener('click',function(e){if(e.target===this)this.hidden=true});
  addEventListener('keydown',function(e){if($('#lb').hidden)return;if(e.key==='Escape')$('#lb').hidden=true;if(e.key==='ArrowLeft')lbstep(-1);if(e.key==='ArrowRight')lbstep(1)});

  function certs(){
    $('#fl').innerHTML=cats.map(function(c){return'<button type="button" class="'+(c===cur?'on':'')+'" data-c="'+c+'">'+c+'</button>'}).join('');
    var F=C.filter(function(c){return cur==='All'?(showAll||KEY.indexOf(c[4])>-1):c[3]===cur});
    $('#cg').innerHTML=F.map(function(c,i){return'<button type="button" class="card sm cbtn'+(first?'':' pop')+'" data-i="'+i+'"><img class="th" loading="lazy" decoding="async" src="'+TH[c[4]]+'" data-rel="'+TH[c[4]]+'" alt="'+c[0]+' certificate"><small>'+c[3]+'</small><h3>'+c[0]+'</h3><p>'+c[1]+'</p><p>'+c[2]+'</p></button>'}).join('');
    $$('#cg .th').forEach(function(im){attachAssetFallback(im,im.dataset.rel)});
    $$('#cg .card').forEach(function(b){b.style.setProperty('--pop-delay',(+b.dataset.i*.05)+'s');tilt(b);b.onclick=function(){lbopen(F.map(ob),+b.dataset.i)}});
    $$('#fl button').forEach(function(b){b.onclick=function(){cur=b.dataset.c;first=0;certs()}});
    var mb=$('#cmore'),vt=$('#certViewTitle');
    if(vt)vt.textContent=(cur==='All'?(showAll?'All certificates':'Featured certificates'):cur);
    if(cur==='All'){
      mb.innerHTML='<button type="button" class="btn p" id="vall">'+(showAll?'← Back to featured certificates':'Show more certificates ('+C.length+' total)')+'</button>';
      $('#vall').onclick=function(){showAll=!showAll;first=0;certs();if(!showAll){var t=$('#certs');if(t)t.scrollIntoView({behavior:lowMotion?'auto':'smooth',block:'start'})}};
    }else mb.innerHTML='';
  }
  certs();

  $('#cm').innerHTML=C.concat(C).map(function(c,i){var dup=i>=C.length;return'<button type="button" data-i="'+(i%C.length)+'" aria-label="Open '+c[0]+'"><img loading="lazy" decoding="async" src="'+TH[c[4]]+'" data-rel="'+TH[c[4]]+'" alt="'+(dup?'':c[0]+' certificate')+'"'+(dup?' aria-hidden="true"':'')+'></button>'}).join('');
  $$('#cm img').forEach(function(im){attachAssetFallback(im,im.dataset.rel)});
  $$('#cm button').forEach(function(b){b.onclick=function(){lbopen(C.map(ob),+b.dataset.i)}});

  /* ASTE Slideshow */
  var sl=$('#sl'),si=0,slVisible=true;
  if(sl){
    var ims=$$('#sl img');
    if(!lowMotion){
      new IntersectionObserver(function(es){slVisible=es[0].isIntersecting},{rootMargin:'120px 0px'}).observe(sl);
      setInterval(function(){if(!slVisible||!isBgActive())return;ims[si].classList.remove('on');si=(si+1)%ims.length;ims[si].classList.add('on')},3300);
    }
    var op=function(){lbopen([{s:IMG.proto,t:'Adaptive chip prototype with Arduino Nano',d:''},{s:IMG.diag,t:'Block diagram of the sensor trust system',d:''}],si)};
    sl.onclick=op;sl.onkeydown=function(e){if(e.key==='Enter')op()};
  }

  $$('[data-go]').forEach(function(s){var g=function(){var t=document.getElementById(s.dataset.go);if(t)t.scrollIntoView({behavior:lowMotion?'auto':'smooth'})};s.onclick=g;s.onkeydown=function(e){if(e.key==='Enter')g()}});
  $$('.tags span,.mq span,.tl small').forEach(function(c){c.addEventListener('click',function(e){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');burst(e.clientX,e.clientY,20)})});

  /* Hero Portrait 3D Parallax & Idle Sway (Viewport-Aware) */
  var stageEl=$('#stage'),stageVisible=true,swFrame=0;
  if(!lowMotion&&p3&&stageEl){
    function sw(t){
      swFrame=0;
      if(!stageVisible||!isBgActive())return;
      if(t-lm>1800)sT((Math.sin(t/1500)*3).toFixed(1),(Math.sin(t/1900)*5).toFixed(1),(50+Math.sin(t/1500)*30).toFixed(0),28);
      swFrame=requestAnimationFrame(sw);
    }
    function wakeSw(){
      if(!swFrame&&stageVisible&&isBgActive())swFrame=requestAnimationFrame(sw);
      else if(swFrame&&(!stageVisible||!isBgActive())){cancelAnimationFrame(swFrame);swFrame=0}
    }
    bgWakeFns.push(wakeSw);
    new IntersectionObserver(function(es){stageVisible=es[0].isIntersecting;wakeSw()},{rootMargin:'120px 0px'}).observe(stageEl);
    document.addEventListener('visibilitychange',wakeSw);
    wakeSw();
  }

  /* Resume Routing & Controls */
  var savedY=0;
  function openResume(e){
    if(e){e.preventDefault();e.stopPropagation()}
    savedY=scrollY;
    $('#rsm').hidden=false;
    document.body.classList.add('rs');
    root.classList.add('resume-active');
    root.classList.remove('cc');
    wakeBgLoops();
    $('#rsm').scrollTop=0;
    try{
      if(location.hash!=='#resume')history.pushState(null,'','#resume');
    }catch(err){
      try{location.hash='resume'}catch(e2){}
    }
  }
  function closeResume(e){
    if(e){e.preventDefault();e.stopPropagation()}
    $('#rsm').hidden=true;
    document.body.classList.remove('rs');
    root.classList.remove('resume-active');
    wakeBgLoops();
    scrollTo(0,savedY);
    try{
      if(location.hash==='#resume'){
        history.replaceState(null,'',location.href.split('#')[0]);
      }
    }catch(err){
      try{location.hash=''}catch(e2){}
    }
  }
  function route(){
    var r=location.hash==='#resume';
    $('#rsm').hidden=!r;
    document.body.classList.toggle('rs',r);
    root.classList.toggle('resume-active',r);
    wakeBgLoops();
    if(r){root.classList.remove('cc');$('#rsm').scrollTop=0}
  }
  $$('a[href="#resume"]').forEach(function(a){a.addEventListener('click',openResume)});
  var rBack=$('#resume-back'),rPrint=$('#resume-print');
  if(rBack)rBack.addEventListener('click',closeResume);
  if(rPrint)rPrint.addEventListener('click',function(e){e.stopPropagation();window.print()});
  addEventListener('hashchange',route);
  addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('#rsm').hidden)closeResume()});
  route();

  /* Magnetic Buttons (Mouse + Touch) */
  if(!lowMotion)$$('[data-m]').forEach(function(b){
    var rafM=0,mx=0,my=0;
    function applyM(){rafM=0;var r=b.getBoundingClientRect();b.style.transform='translate('+((mx-r.left-r.width/2)*.18)+'px,'+((my-r.top-r.height/2)*.3)+'px)'}
    function resetM(){if(rafM){cancelAnimationFrame(rafM);rafM=0}b.style.transform=''}
    b.addEventListener('pointerdown',function(e){mx=e.clientX;my=e.clientY;if(!rafM)rafM=requestAnimationFrame(applyM)},{passive:true});
    b.addEventListener('pointermove',function(e){mx=e.clientX;my=e.clientY;if(!rafM)rafM=requestAnimationFrame(applyM)},{passive:true});
    b.addEventListener('pointerleave',resetM);
    b.addEventListener('pointerup',resetM);
    b.addEventListener('pointercancel',resetM);
  });

  /* Scroll Progress Bar + Journey Laser */
  var tlEl=$('#tl'),tlProg=$('#tl-progress');
  var scrollTick=0;
  addEventListener('scroll',function(){
    if(scrollTick)return;
    scrollTick=requestAnimationFrame(function(){
      scrollTick=0;
      var h=document.documentElement;
      $('#bar').style.width=(scrollY/Math.max(1,h.scrollHeight-innerHeight)*100)+'%';
      if(tlEl&&tlProg){
        var r=tlEl.getBoundingClientRect();
        var pct=Math.max(0,Math.min(1,(innerHeight*0.62-r.top)/Math.max(1,r.height)));
        tlProg.style.height=(pct*100).toFixed(1)+'%';
      }
    });
  },{passive:true});

  /* Offscreen Animation Pausing (Saves GPU When Scrolled Away) */
  if('IntersectionObserver' in window&&!lowMotion){
    var offObs=new IntersectionObserver(function(es){
      es.forEach(function(e){e.target.classList.toggle('is-offscreen',!e.isIntersecting)});
    },{rootMargin:'220px 0px'});
    $$('.mq,.cm,#about .chipw,#journey,#hire,#thanks,main h2').forEach(function(el){offObs.observe(el)});
  }

  /* PCB Circuit Background Canvas (#ckt) with Cached Static Layer */
  var ck=$('#ckt'),cc=ck.getContext('2d'),ckStatic=document.createElement('canvas'),ckStaticCtx=ckStatic.getContext('2d'),TR=[],lt=0,cktDpr=1;
  function buildCktStatic(){
    if(!ck.width||!ck.height)return;
    ckStatic.width=ck.width;ckStatic.height=ck.height;
    ckStaticCtx.setTransform(cktDpr,0,0,cktDpr,0,0);
    ckStaticCtx.clearRect(0,0,innerWidth,innerHeight);
    ckStaticCtx.lineJoin='round';ckStaticCtx.lineCap='round';
    ckStaticCtx.strokeStyle=ckStaticCtx.fillStyle=P[1];
    TR.forEach(function(t){
      ckStaticCtx.globalAlpha=.17;ckStaticCtx.lineWidth=1.4;
      ckStaticCtx.beginPath();
      t.p.forEach(function(q,i){i?ckStaticCtx.lineTo(q[0],q[1]):ckStaticCtx.moveTo(q[0],q[1])});
      ckStaticCtx.stroke();
      ckStaticCtx.globalAlpha=.4;
      [t.p[0],t.p[t.p.length-1]].forEach(function(v){ckStaticCtx.beginPath();ckStaticCtx.arc(v[0],v[1],3,0,6.28);ckStaticCtx.fill()});
    });
    ckStaticCtx.globalAlpha=1;
  }
  function cinit(){
    cktDpr=Math.min(devicePixelRatio||1,mobile?1.25:1.5);
    ck.width=innerWidth*cktDpr;ck.height=innerHeight*cktDpr;
    cc.setTransform(cktDpr,0,0,cktDpr,0,0);
    TR=[];
    var n=Math.max(12,Math.min(34,innerWidth*innerHeight/52000|0)),g=40;
    for(var i=0;i<n;i++){
      var x=Math.round(Math.random()*innerWidth/g)*g,y=Math.round(Math.random()*innerHeight/g)*g,pt=[[x,y]],hz=Math.random()<.5,L=0;
      for(var s=0,k=3+Math.random()*4|0;s<k;s++){var l=(2+Math.random()*6|0)*g*(Math.random()<.5?-1:1),q=pt[pt.length-1];pt.push([hz?q[0]+l:q[0],hz?q[1]:q[1]+l]);L+=Math.abs(l);hz=!hz}
      TR.push({p:pt,L:L,d:Math.random()*L,v:50+Math.random()*90});
    }
    buildCktStatic();
  }
  function pos(t,d){var a=t.p;for(var i=1;i<a.length;i++){var l=Math.abs(a[i][0]-a[i-1][0])+Math.abs(a[i][1]-a[i-1][1]);if(d<=l){var f=d/l;return[a[i-1][0]+(a[i][0]-a[i-1][0])*f,a[i-1][1]+(a[i][1]-a[i-1][1])*f]}d-=l}return a[a.length-1]}
  function cdraw(ts){
    var dt=Math.min((ts-lt)/1000||0,.05);lt=ts;
    cc.clearRect(0,0,innerWidth,innerHeight);
    cc.drawImage(ckStatic,0,0,innerWidth,innerHeight);
    cc.lineJoin='round';cc.lineCap='round';cc.strokeStyle=P[0];
    TR.forEach(function(t){
      if(!lowMotion)t.d=(t.d+t.v*dt)%(t.L+90);
      var d=t.d;
      if(d<=t.L){
        cc.beginPath();
        for(var j=0;j<=8;j++){var q=pos(t,Math.max(0,d-70*(1-j/8)));j?cc.lineTo(q[0],q[1]):cc.moveTo(q[0],q[1])}
        cc.globalAlpha=.26;cc.lineWidth=6.5;cc.stroke();
        cc.globalAlpha=.95;cc.lineWidth=2.2;cc.stroke();
      }
    });
    cc.globalAlpha=1;
  }
  if(!lowMotion){
    cinit();
    var circuitResize=0;
    addEventListener('resize',function(){if(circuitResize)return;circuitResize=requestAnimationFrame(function(){circuitResize=0;cinit()})});
    animateCanvas(cdraw);
  }

  /* PDF Generators: ATS-Friendly Resume & Certificate PDF */
  function save(name,blob){
    var url=URL.createObjectURL(blob);
    var a=document.createElement('a');
    a.href=url;a.download=name;a.rel='noopener';
    document.body.appendChild(a);a.click();a.remove();
    setTimeout(function(){URL.revokeObjectURL(url)},5000);
  }
  function toast(t){var e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(function(){e.remove()},2400)}

  function buildAtsResumePdfBlob(){
    var enc=new TextEncoder();
    function esc(s){return s.replace(/\\/g,'\\\\').replace(/\(/g,'\\(').replace(/\)/g,'\\)').replace(/\u2022/g,'\\225')}
    var cmds=[],annots=[];
    function txt(x,y,sz,font,str){cmds.push('BT /'+font+' '+sz+' Tf '+x+' '+y+' Td ('+esc(str)+') Tj ET')}
    function linkTxt(x,y,w,sz,font,str,uri){
      txt(x,y,sz,font,str);
      annots.push({rect:[x,y-2,x+w,y+sz+1],uri:uri});
    }
    function line(x1,y1,x2,y2,w){cmds.push((w||0.8)+' w '+x1+' '+y1+' m '+x2+' '+y2+' l S')}
    /* Sky-blue (#2b9edb) Vector Icons matching uploaded resume image_73bf5d.png */
    function drawEmailIcon(x,y){
      cmds.push('q 0.17 0.62 0.86 rg '+x+' '+y+' 9.4 6.8 re f 1 1 1 RG 0.85 w '+(x+0.4)+' '+(y+6.3)+' m '+(x+4.7)+' '+(y+2.7)+' l '+(x+9.0)+' '+(y+6.3)+' l S Q');
    }
    function drawPhoneIcon(x,y){
      cmds.push('q 0.17 0.62 0.86 rg '+(x+1.2)+' '+(y+6.8)+' m '+(x+2.8)+' '+(y+6.8)+' l '+(x+3.5)+' '+(y+4.9)+' l '+(x+2.4)+' '+(y+4.0)+' l '+(x+4.3)+' '+(y+2.1)+' l '+(x+5.2)+' '+(y+3.2)+' l '+(x+7.1)+' '+(y+2.5)+' l '+(x+7.1)+' '+(y+0.9)+' l '+(x+5.8)+' '+(y+0.4)+' '+(x+1.0)+' '+(y+4.8)+' '+(x+1.2)+' '+(y+6.8)+' c f Q');
    }
    function drawPinIcon(x,y){
      cmds.push('q 0.17 0.62 0.86 rg '+(x+3.8)+' '+(y+0.1)+' m '+(x+1.1)+' '+(y+3.6)+' l '+(x+1.1)+' '+(y+6.8)+' '+(x+6.5)+' '+(y+6.8)+' '+(x+6.5)+' '+(y+3.6)+' c '+(x+3.8)+' '+(y+0.1)+' l f 1 1 1 rg '+(x+2.7)+' '+(y+4.1)+' 2.2 2.2 re f Q');
    }
    function drawLinkedinIcon(x,y){
      cmds.push('q 0.17 0.62 0.86 rg '+x+' '+(y+0.2)+' 8.4 8.0 re f 1 1 1 rg BT /F2 6.6 Tf '+(x+1.2)+' '+(y+2.0)+' Td (in) Tj ET Q');
    }
    function drawGithubIcon(x,y){
      cmds.push('q 0.17 0.62 0.86 rg '+(x+4.2)+' '+(y+0.2)+' m '+(x+6.6)+' '+(y+0.2)+' '+(x+8.2)+' '+(y+1.8)+' '+(x+8.2)+' '+(y+4.1)+' c '+(x+8.2)+' '+(y+6.4)+' '+(x+6.6)+' '+(y+8.0)+' '+(x+4.2)+' '+(y+8.0)+' c '+(x+1.8)+' '+(y+8.0)+' '+(x+0.2)+' '+(y+6.4)+' '+(x+0.2)+' '+(y+4.1)+' c '+(x+0.2)+' '+(y+1.8)+' '+(x+1.8)+' '+(y+0.2)+' '+(x+4.2)+' '+(y+0.2)+' c f 1 1 1 rg '+(x+3.1)+' '+(y+0.2)+' 2.2 2.4 re f '+(x+2.3)+' '+(y+2.6)+' 3.8 2.6 re f '+(x+2.3)+' '+(y+5.1)+' 0.9 1.1 re f '+(x+5.2)+' '+(y+5.1)+' 0.9 1.1 re f Q');
    }
    function drawGlobeIcon(x,y){
      cmds.push('q 0.17 0.62 0.86 rg '+(x+4.2)+' '+(y+0.3)+' m '+(x+6.5)+' '+(y+0.3)+' '+(x+8.0)+' '+(y+1.8)+' '+(x+8.0)+' '+(y+4.1)+' c '+(x+8.0)+' '+(y+6.4)+' '+(x+6.5)+' '+(y+7.9)+' '+(x+4.2)+' '+(y+7.9)+' c '+(x+1.9)+' '+(y+7.9)+' '+(x+0.4)+' '+(y+6.4)+' '+(x+0.4)+' '+(y+4.1)+' c '+(x+0.4)+' '+(y+1.8)+' '+(x+1.9)+' '+(y+0.3)+' '+(x+4.2)+' '+(y+0.3)+' c f 1 1 1 RG 0.7 w '+(x+0.7)+' '+(y+3.1)+' m '+(x+7.7)+' '+(y+3.1)+' l S '+(x+0.7)+' '+(y+5.1)+' m '+(x+7.7)+' '+(y+5.1)+' l S '+(x+4.2)+' '+(y+0.4)+' m '+(x+4.2)+' '+(y+7.8)+' l S Q');
    }
    function wrap(str,maxChars){
      var words=str.split(' '),lines=[],cur='';
      for(var i=0;i<words.length;i++){
        var next=cur?cur+' '+words[i]:words[i];
        if(next.length>maxChars&&cur){lines.push(cur);cur=words[i]}else{cur=next}
      }
      if(cur)lines.push(cur);
      return lines;
    }
    var y=766;
    cmds.push('0.06 0.09 0.16 rg');
    txt(264,y,20,'F2','Gokul S');y-=17;
    cmds.push('0.07 0.07 0.07 rg');
    txt(116,y,9.5,'F2','B.E. Electronics Engineering (VLSI Design and Technology) | Aspiring VLSI Design Intern');y-=15;
    drawEmailIcon(128,y-0.5);
    linkTxt(141,y,118,9,'F1','gokulsuresh.vlsi@gmail.com','mailto:gokulsuresh.vlsi@gmail.com');
    drawPhoneIcon(271,y-0.5);
    txt(282,y,9,'F1','+91 7558123726');
    drawPinIcon(362,y-0.5);
    txt(373,y,9,'F1','Karur, Tamil Nadu, India');y-=14;
    drawLinkedinIcon(92,y-1.0);
    linkTxt(104,y,116,8.8,'F1','linkedin.com/in/gokulsureshtech','https://www.linkedin.com/in/gokulsureshtech');
    drawGithubIcon(232,y-1.0);
    linkTxt(244,y,116,8.8,'F1','github.com/gokulsureshvlsi-jpg','https://github.com/gokulsureshvlsi-jpg');
    drawGlobeIcon(372,y-1.0);
    linkTxt(384,y,126,8.8,'F1','gokul-s-vlsi-portfolio.vercel.app','https://gokul-s-vlsi-portfolio.vercel.app');
    y-=16;

    function sec(title){
      cmds.push('0.17 0.62 0.86 rg');txt(42,y,10,'F2',title.toUpperCase());y-=4;
      cmds.push('0.07 0.07 0.07 RG');line(42,y,553,y,1.1);y-=13;
      cmds.push('0.07 0.07 0.07 rg');
    }

    sec('Professional Summary');
    wrap('Second-year B.E. Electronics Engineering (VLSI Design and Technology) student at M. Kumarasamy College of Engineering with hands-on experience in Verilog HDL, RTL design, testbench development and ModelSim simulation, a published patent application, and projects in Python and Java. Seeking an internship in VLSI design, semiconductor design, or software development.',98).forEach(function(l){txt(42,y,9,'F1',l);y-=11.5});
    y-=5;

    sec('Education');
    txt(42,y,9.2,'F2','M. Kumarasamy College of Engineering (MKCE), Karur, Tamil Nadu, India');txt(505,y,9,'F1','2025 - 2029');y-=11.5;
    txt(42,y,9,'F1','Bachelor of Engineering (B.E.) in Electronics Engineering (VLSI Design and Technology)');y-=11.5;
    txt(42,y,9,'F1','Current CGPA: 7.86 (through Semester 2)');y-=14;
    txt(42,y,9.2,'F2','Tiruppur District Government Higher Secondary School, Udumalpet, Tamil Nadu, India');txt(510,y,9,'F1','July 2025');y-=11.5;
    txt(42,y,9,'F1','Higher Secondary Examination (HSE +2) | 84%');y-=14;
    txt(42,y,9.2,'F2','Government Higher Secondary School, Kethanur, Tamil Nadu, India');txt(508,y,9,'F1','April 2023');y-=11.5;
    txt(42,y,9,'F1','Secondary School Leaving Certificate (SSLC) | 85.2%');y-=16;

    sec('Technical Skills');
    txt(42,y,9,'F2','\u2022  Hardware Design:');txt(128,y,9,'F1','Verilog HDL, RTL Design, Testbench Development, ModelSim, Vivado (learning), Digital Electronics,');y-=11.5;
    txt(52,y,9,'F1','Semiconductor Fundamentals');y-=12;
    txt(42,y,9,'F2','\u2022  Programming:');txt(114,y,9,'F1','Python, Java (basics)');y-=12;
    txt(42,y,9,'F2','\u2022  Tools:');txt(78,y,9,'F1','Linux, Git, GitHub, Arduino IDE, JavaFX, Streamlit');y-=12;
    txt(42,y,9,'F2','\u2022  Other:');txt(80,y,9,'F1','AI fundamentals, Arduino prototyping (basics), Gemini API');y-=16;

    sec('Projects');
    txt(42,y,9.2,'F2','Digital Design Projects: 4-bit ALU, 4-to-1 MUX, 2-to-1 MUX');y-=11.5;
    txt(42,y,9,'F1','\u2022  Designed Verilog RTL and verified each design with testbenches simulated in ModelSim.');y-=14;
    txt(42,y,9.2,'F2','Adaptive Chip for Sensor Trust Evaluation (Published Patent)');y-=11.5;
    txt(42,y,9,'F1','\u2022  Co-developed an Arduino Nano prototype that scores sensor readings and triggers an LED and buzzer when a score');y-=11.5;
    txt(52,y,9,'F1','falls below 85%.');y-=11.5;
    txt(42,y,9,'F1','\u2022  Patent application No. 202641130562 A was published on 6 Nov 2026.');y-=14;
    txt(42,y,9.2,'F2','Smart File Organizer');y-=11.5;
    linkTxt(52,y,246,8.8,'F1','https://github.com/gokulsureshvlsi-jpg/Smart-File-Organizer','https://github.com/gokulsureshvlsi-jpg/Smart-File-Organizer');y-=11.5;
    txt(42,y,9,'F1','\u2022  Built a JavaFX desktop app that organizes files into categories and detects duplicates using SHA-256 hashing.');y-=14;
    txt(42,y,9.2,'F2','Voice Notes AI');y-=11.5;
    linkTxt(52,y,215,8.8,'F1','https://github.com/gokulsureshvlsi-jpg/voice-notes-ai','https://github.com/gokulsureshvlsi-jpg/voice-notes-ai');y-=11.5;
    txt(42,y,9,'F1','\u2022  Built a Python and Streamlit app that transcribes audio and generates summaries, action items, and key points using the');y-=11.5;
    txt(52,y,9,'F1','Gemini API.');y-=16;

    sec('Certifications');
    txt(42,y,8.9,'F2','Verilog HDL - Hands On');txt(144,y,8.9,'F1','- Maven Silicon, Bangalore. Online course.');txt(502,y,8.9,'F1','30 Nov 2026');y-=12;
    txt(42,y,8.9,'F2','VLSI for Beginners');txt(126,y,8.9,'F1','- NIELIT Calicut, Chips to Startup Programme (MeitY). 5-day online course.');txt(484,y,8.9,'F1','10 to 14 Nov 2026');y-=12;
    txt(42,y,8.9,'F2','Introduction to Semiconductors');txt(182,y,8.9,'F1','- Intel, India Semiconductor Mission and MeitY. Micro-learning course.');txt(502,y,8.9,'F1','29 Nov 2026');y-=12;
    txt(42,y,8.9,'F2','Fundamentals of Artificial Intelligence');txt(206,y,8.9,'F1','- NPTEL, IIT Guwahati. Elite certificate.');txt(495,y,8.9,'F1','Jul to Oct 2026');y-=12;
    txt(42,y,8.9,'F2','NxtWave CCBP 4.0 Academy');txt(169,y,8.9,'F1','- Linux, Git/GitHub, Python');txt(510,y,8.9,'F1','In progress');y-=16;

    sec('Achievements');
    txt(42,y,8.9,'F2','Second Prize, Project Presentation (EXPO FEST 2026)');txt(275,y,8.9,'F1','- Dept. of ECE and EE (VLSI Design and');txt(504,y,8.9,'F1','16 Oct 2026');y-=11.5;
    txt(42,y,8.9,'F1','Technology), MKCE');y-=12;
    txt(42,y,8.9,'F2','Best Award 2026');txt(116,y,8.9,'F1','- Evoriea Skills training program, MKCE');txt(533,y,8.9,'F1','2026');y-=12;
    txt(42,y,8.9,'F1','Named inventor on published patent application No. 202641130562 A');txt(514,y,8.9,'F1','Nov 2026');

    var stream=cmds.join('\n'),parts=[],len=0,off=[];
    function w(v){var b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length}
    function obj(n,head,data){off[n]=len;w(n+' 0 obj\n'+head);if(data!==undefined){w('\nstream\n');w(data);w('\nendstream')}w('\nendobj\n')}
    w('%PDF-1.4\n');
    obj(1,'<</Type/Catalog/Pages 2 0 R>>');
    obj(2,'<</Type/Pages/Kids[3 0 R]/Count 1>>');
    var annotRefs=annots.map(function(_,idx){return (7+idx)+' 0 R'}).join(' ');
    obj(3,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 842]/Annots['+annotRefs+']/Resources<</Font<</F1 4 0 R/F2 5 0 R>>>>/Contents 6 0 R>>');
    obj(4,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica>>');
    obj(5,'<</Type/Font/Subtype/Type1/BaseFont/Helvetica-Bold>>');
    obj(6,'<</Length '+stream.length+'>>',stream);
    annots.forEach(function(an,idx){
      obj(7+idx,'<</Type/Annot/Subtype/Link/Rect['+an.rect.map(function(v){return v.toFixed(1)}).join(' ')+']/Border[0 0 0]/A<</S/URI/URI('+esc(an.uri)+')>>>>');
    });
    var totalObjs=7+annots.length;
    var xr=len;w('xref\n0 '+totalObjs+'\n0000000000 65535 f \n');
    for(var n=1;n<totalObjs;n++)w(('0000000000'+off[n]).slice(-10)+' 00000 n \n');
    w('trailer\n<</Size '+totalObjs+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');
    return new Blob(parts,{type:'application/pdf'});
  }

  var drAts=$('#dr-ats');
  if(drAts){
    drAts.addEventListener('click',async function(e){
      e.preventDefault();
      toast('Downloading ATS Friendly Resume...');
      var candidates=['Gokul_S_Resume_ATS.pdf','Gokul_S_Resume.pdf'];
      for(var i=0;i<candidates.length;i++){
        try{
          var r=await fetch(candidates[i]);
          if(r.ok){
            var buf=await r.arrayBuffer();
            var hdr=new Uint8Array(buf.slice(0,5));
            if(hdr[0]===0x25&&hdr[1]===0x50&&hdr[2]===0x44&&hdr[3]===0x46){
              save('Gokul_S_Resume_ATS.pdf',new Blob([buf],{type:'application/pdf'}));
              return;
            }
          }
        }catch(err){}
      }
      save('Gokul_S_Resume_ATS.pdf',buildAtsResumePdfBlob());
    });
  }

  /* Certificate PDF Download */
  async function downloadCertPdf(name,uri){
    toast('Preparing Certificate PDF...');
    try{
      var r=await fetch(uri);
      if(!r.ok)throw new Error('Fetch failed');
      var b=new Uint8Array(await r.arrayBuffer());
      var i=2,w=1240,h=1754;
      while(i<b.length){if(b[i]!=255){i++;continue}var m=b[i+1];if(m>=192&&m<=194){w=(b[i+7]<<8)|b[i+8];h=(b[i+5]<<8)|b[i+6];break}i+=2+((b[i+2]<<8)|b[i+3])}
      var enc=new TextEncoder(),parts=[],len=0,off=[];
      function wr(v){var u=typeof v==='string'?enc.encode(v):v;parts.push(u);len+=u.length}
      function obj(n,hd,dt){off[n]=len;wr(n+' 0 obj\n'+hd);if(dt!==undefined){wr('\nstream\n');wr(dt);wr('\nendstream')}wr('\nendobj\n')}
      var pw=Math.round(w*.75),ph=Math.round(h*.75),ct='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';
      wr('%PDF-1.4\n');
      obj(1,'<</Type/Catalog/Pages 2 0 R>>');
      obj(2,'<</Type/Pages/Kids[5 0 R]/Count 1>>');
      obj(3,'<</Type/XObject/Subtype/Image/Width '+w+'/Height '+h+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+b.length+'>>',b);
      obj(4,'<</Length '+ct.length+'>>',ct);
      obj(5,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw+' '+ph+']/Resources<</XObject<</Im0 3 0 R>>>>/Contents 4 0 R>>');
      var xr=len;wr('xref\n0 6\n0000000000 65535 f \n');for(var n=1;n<=5;n++)wr(('0000000000'+off[n]).slice(-10)+' 00000 n \n');wr('trailer\n<</Size 6/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');
      save(name,new Blob(parts,{type:'application/pdf'}));
    }catch(e){
      var a=document.createElement('a');a.href=uri;a.download='Gokul_S_Certificate.jpg';a.target='_blank';document.body.appendChild(a);a.click();a.remove();
    }
  }
  $('#dlc').onclick=function(){downloadCertPdf('Gokul_S_Certificate.pdf',$('#lbi').src)};

  /* Hire Form Modal */
  var hf=$('#hf'),hform=$('#hfm'),hstatus=$('#hire-status'),hsubmit=$('#hg');
  $('#hbtn').onclick=function(){hf.hidden=false;$('#hn').focus()};
  $('#hq').onclick=function(){hf.hidden=true};hf.addEventListener('click',function(e){if(e.target===hf)hf.hidden=true});
  hform.addEventListener('submit',async function(ev){ev.preventDefault();hstatus.hidden=false;hstatus.textContent='Sending your enquiry...';hsubmit.disabled=true;
    try{var r=await fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(hform)}),result=await r.json();if(!r.ok||!result.success)throw new Error(result.message||'The form could not be sent.');hstatus.textContent='Thanks! Your enquiry has been sent.';hform.reset()}
    catch(e){hstatus.textContent='Sorry, your enquiry could not be sent. Please try again in a moment.'}
    finally{hsubmit.disabled=false}});
  var lightboxImage=$('#lbi');if(lightboxImage){lightboxImage.addEventListener('click',function(e){e.stopPropagation();lightboxImage.classList.toggle('z')});lightboxImage.addEventListener('load',function(){lightboxImage.classList.remove('z')})}

  /* ==========================================================================
     WELCOME IMAGE SCATTERING -> MKCE LOGO GOLDEN SEQUENCE -> PORTFOLIO
     ========================================================================== */
  (function(){
    var boot=$('#boot'),enter=$('#welcome-enter'),mkceStage=$('#mkce-stage'),skipBtn=$('#skip-intro');
    if(!boot||!enter)return;
    var image=$('#welcome-img'),canvas=enter.querySelector('.welcome-particles');
    var ctx=canvas?canvas.getContext('2d'):null,started=false,timer=null,safetyTimer=null;

    var imgStep=0;
    var welcomeSources=['assets/images/welcome-portfolio.webp','assets/images/welcome-portfolio.png','Screenshot 2026-12-03 185143_2.png','Screenshot 2026-12-03 185143.png',LIVE_ORIGIN+'assets/images/welcome-portfolio.png'];
    function swapWelcomeFallback(){
      if(imgStep<welcomeSources.length){
        var nextSrc=welcomeSources[imgStep++];
        if(image.getAttribute('src')===nextSrc&&imgStep<welcomeSources.length){
          nextSrc=welcomeSources[imgStep++];
        }
        image.src=nextSrc;
      }else{
        finishAll();
      }
    }
    image.addEventListener('error',swapWelcomeFallback);

    function finishAll(){
      if(timer)clearTimeout(timer);
      if(safetyTimer)clearTimeout(safetyTimer);
      boot.classList.add('is-closing');
      if(mkceStage)mkceStage.classList.remove('is-active');
      if(skipBtn)skipBtn.style.display='none';
      root.classList.add('skip');
      root.classList.add('intro-done');
      wakeBgLoops();
      try{scrollTo(0,0)}catch(e){}
      animateHeroName();
      startTypewriter();
      revealInView();
    }

    function animateHeroName(){
      $$('.name span').forEach(function(e,idx){
        e.style.animation='none';
        void e.offsetWidth;
        e.style.animationDelay=(idx*0.07)+'s';
        e.style.animation='';
      });
    }

    function launchMkceGoldenSequence(){
      boot.classList.add('is-closing');
      if(!mkceStage||rm){finishAll();return}
      mkceStage.classList.add('is-active');
      setTimeout(function(){
        if(skipBtn)skipBtn.style.display='none';
        root.classList.add('skip');
        root.classList.add('intro-done');
        wakeBgLoops();
        try{scrollTo(0,0)}catch(e){}
        animateHeroName();
        startTypewriter();
        revealInView();
      },4350);
      setTimeout(function(){
        mkceStage.classList.remove('is-active');
        try{scrollTo(0,0)}catch(e){}
      },5450);
    }

    function scatter(){
      if(started)return;
      started=true;
      if(timer)clearTimeout(timer);
      if(safetyTimer)clearTimeout(safetyTimer);

      var rect=enter.getBoundingClientRect(),width=rect.width,height=rect.height;
      var sourceWidth=image.naturalWidth,sourceHeight=image.naturalHeight;

      if(lowMotion||!width||!height||!ctx||!image.complete||!sourceWidth||!sourceHeight){
        launchMkceGoldenSequence();
        return;
      }

      var scale=Math.min(width/sourceWidth,height/sourceHeight);
      var renderedWidth=sourceWidth*scale,renderedHeight=sourceHeight*scale;
      var destX=(width-renderedWidth)/2,destY=(height-renderedHeight)/2;
      var dpr=Math.min(devicePixelRatio||1,mobile?1.5:2);
      canvas.width=Math.round(width*dpr);
      canvas.height=Math.round(height*dpr);
      ctx.setTransform(dpr,0,0,dpr,0,0);

      /* Pre-scale welcome banner once onto an offscreen canvas so scatter frames blit 1:1 pixels */
      var offW=Math.max(1,Math.round(renderedWidth*dpr)),offH=Math.max(1,Math.round(renderedHeight*dpr));
      var off=document.createElement('canvas');
      off.width=offW;off.height=offH;
      var offCtx=off.getContext('2d');
      try{offCtx.drawImage(image,0,0,offW,offH)}catch(err){}

      var cols=Math.max(16,Math.min(34,Math.round(renderedWidth/34)));
      var rows=Math.max(8,Math.round(cols*renderedHeight/renderedWidth));
      var tileW=renderedWidth/cols,tileH=renderedHeight/rows,srcTileW=offW/cols,srcTileH=offH/rows,pieces=[];

      for(var row=0;row<rows;row++){
        for(var col=0;col<cols;col++){
          var x=destX+col*tileW,y=destY+row*tileH;
          var nx=(x+tileW/2-destX)/renderedWidth-.5,ny=(y+tileH/2-destY)/renderedHeight-.5;
          var len=Math.hypot(nx,ny)||1;
          pieces.push({
            x:x,y:y,
            sx:col*srcTileW,sy:row*srcTileH,
            sw:srcTileW,sh:srcTileH,
            vx:nx/len*6+(Math.random()-.5)*3,
            vy:ny/len*6+(Math.random()-.5)*3,
            spin:(Math.random()-.5)*.14,angle:0
          });
        }
      }

      enter.classList.add('is-scattering');
      var start=performance.now(),duration=820,mkceTriggered=false;

      function frame(now){
        var progress=Math.min((now-start)/duration,1);
        ctx.setTransform(dpr,0,0,dpr,0,0);
        ctx.clearRect(0,0,width,height);
        ctx.globalAlpha=1-progress;
        for(var i=0;i<pieces.length;i++){
          var p=pieces[i];
          p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.angle+=p.spin;
          var cxp=(p.x+tileW/2)*dpr,cyp=(p.y+tileH/2)*dpr;
          var cos=Math.cos(p.angle)*dpr,sin=Math.sin(p.angle)*dpr;
          ctx.setTransform(cos,sin,-sin,cos,cxp,cyp);
          try{ctx.drawImage(off,p.sx,p.sy,p.sw,p.sh,-tileW/2,-tileH/2,tileW,tileH)}catch(err){}
        }
        ctx.globalAlpha=1;
        if(progress>=0.45&&!mkceTriggered){
          mkceTriggered=true;
          launchMkceGoldenSequence();
        }
        if(progress<1)requestAnimationFrame(frame);
        else canvas.style.opacity='0';
      }
      requestAnimationFrame(frame);
    }

    if(rm){finishAll();return}
    if(!image.getAttribute('src'))image.src=welcomeSources[imgStep++];
    else imgStep=1;
    if(image.complete&&image.naturalWidth===0)swapWelcomeFallback();
    /* Hold welcome banner clearly for 3.6 seconds or scatter immediately when user clicks/taps */
    timer=setTimeout(scatter,3600);
    /* Absolute safety fallback so preview never stalls */
    safetyTimer=setTimeout(finishAll,10800);
    boot.addEventListener('click',scatter);
    enter.addEventListener('click',scatter);
    if(skipBtn)skipBtn.addEventListener('click',finishAll);
  })();

  /* Custom Microchip Cursor (Desktop Fine Pointer) */
  (function(){
    if(lowMotion||!matchMedia('(pointer:fine)').matches)return;
    var a=$('#cur'),b=$('#cur2'),x=-100,y=-100,bx=-100,by=-100,on=false,chState=false,cursorFrame=0;
    function go(){cursorFrame=0;bx+=(x-bx)*.18;by+=(y-by)*.18;b.style.transform='translate('+bx.toFixed(1)+'px,'+by.toFixed(1)+'px)';if(Math.abs(x-bx)+Math.abs(y-by)>.2)cursorFrame=requestAnimationFrame(go)}
    addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;if(root.classList.contains('resume-active')){root.classList.remove('cc');on=false;if(cursorFrame)cancelAnimationFrame(cursorFrame);cursorFrame=0;return}if(!on){on=true;root.classList.add('cc');bx=x=e.clientX;by=y=e.clientY}x=e.clientX;y=e.clientY;a.style.transform='translate('+x+'px,'+y+'px)';var nextCh=!!e.target.closest('a,button,[role=button],input,textarea,.card,.sl,.cm button,.cbtn');if(nextCh!==chState){chState=nextCh;root.classList.toggle('ch',nextCh)}if(!cursorFrame)cursorFrame=requestAnimationFrame(go)},{passive:true});
    addEventListener('pointerdown',function(e){if(e.pointerType!=='touch')root.classList.add('cd')},{passive:true});addEventListener('pointerup',function(){root.classList.remove('cd')},{passive:true});
    document.addEventListener('pointerleave',function(){root.classList.remove('cc');on=false;if(cursorFrame)cancelAnimationFrame(cursorFrame);cursorFrame=0});
  })();
})();
