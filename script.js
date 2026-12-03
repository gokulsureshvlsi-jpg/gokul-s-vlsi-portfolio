(function(){
var $=function(s){return document.querySelector(s)},$$=function(s){return[].slice.call(document.querySelectorAll(s))};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches,root=document.documentElement;
function light(){return root.dataset.theme?root.dataset.theme==='light':matchMedia('(prefers-color-scheme:light)').matches}
var P=[];function pal(){var s=getComputedStyle(root);P=['--c1','--c2','--c3','--gold'].map(function(v){return s.getPropertyValue(v).trim()})}
pal();$('#tg').onclick=function(){root.dataset.theme=light()?'dark':'light';pal();S.forEach(function(p){p.c=P[Math.random()*4|0]})};
$('#nm').innerHTML='Gokul S'.split('').map(function(c,i){return'<span class="name-letter name-letter-'+i+'" aria-hidden="true">'+(c===' '?'&nbsp;':c)+'</span>'}).join('');
var cv=$('#fx'),cx=cv.getContext('2d'),W,H,S=[],m={x:-999,y:-999};
function size(){var d=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*d;cv.height=H*d;cx.setTransform(d,0,0,d,0,0);var n=Math.min(36,W*H/45000|0);S=S.filter(function(p){return p.l});while(S.length<n)S.push(mk())}
function mk(x,y,k){var a=Math.random()*6.28,v=k?(k===2?.4+Math.random()*1.6:1+Math.random()*6):Math.random()*.35+.05;return{x:x==null?Math.random()*W:x,y:y==null?Math.random()*H:y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(k?0:.12),r:k===2?.5+Math.random()*.9:k?1+Math.random()*2:1+Math.random()*3.6,p:Math.random()*6.28,t:.02+Math.random()*.05,c:P[Math.random()*4|0],k:k||0,l:k?1:0}}
function star(x,y,r){cx.beginPath();cx.moveTo(x,y-r);cx.quadraticCurveTo(x,y,x+r,y);cx.quadraticCurveTo(x,y,x,y+r);cx.quadraticCurveTo(x,y,x-r,y);cx.quadraticCurveTo(x,y,x,y-r);cx.fill()}
function draw(){cx.clearRect(0,0,W,H);for(var i=S.length;i--;){var s=S[i],dx=s.x-m.x,dy=s.y-m.y,d=Math.hypot(dx,dy);
if(!s.k&&d<160&&d>1){s.x+=dx/d*(160-d)*.04;s.y+=dy/d*(160-d)*.04}
s.x+=s.vx;s.y+=s.vy;s.p+=s.t;
if(s.k){s.vx*=.96;s.vy=s.vy*.96+.03;s.l-=s.k===2?.025:.014;if(s.l<=0){S.splice(i,1);continue}}
else{if(s.x<-20)s.x=W+20;if(s.x>W+20)s.x=-20;if(s.y<-20)s.y=H+20;if(s.y>H+20)s.y=-20}
var q=.5+.5*Math.sin(s.p);cx.globalAlpha=s.k?s.l:.3+.7*q;cx.fillStyle=cx.shadowColor=s.c;cx.shadowBlur=12;star(s.x,s.y,s.r*(.55+q)*(s.k?s.l+.3:1.4))}
cx.globalAlpha=1;cx.shadowBlur=0;if(!rm)requestAnimationFrame(draw)}
function burst(x,y,n){if(rm)return;for(var i=0;i<n;i++)S.push(mk(x,y,1));if(S.length>700)S.splice(0,S.length-700)}
size();addEventListener('resize',size);draw();if(rm)setInterval(draw,1000);
var gl=$('#glow'),ok=matchMedia('(pointer:fine)').matches;
addEventListener('pointermove',function(e){m.x=e.clientX;m.y=e.clientY;if(ok)gl.style.transform='translate('+e.clientX+'px,'+e.clientY+'px)';if(!rm&&Math.random()<.5)S.push(mk(e.clientX,e.clientY,2))});
addEventListener('click',function(e){burst(e.clientX,e.clientY,16)});
addEventListener('dblclick',function(e){burst(e.clientX,e.clientY,60)});
$('#chip').addEventListener('click',function(e){e.stopPropagation();var r=this.getBoundingClientRect();[0,1,2].forEach(function(i){setTimeout(function(){burst(r.left+r.width/2,r.top+r.height/2,90)},i*220)})});
var R=['VLSI Design and Technology student','Exploring how chips are made','Simulating digital designs in ModelSim','One of the inventors of a published patent'],ri=0,ci=0,dl=0;
function ty(){var t=R[ri];ci+=dl?-1:1;$('#ty').textContent=t.slice(0,ci);var d=dl?30:65;if(!dl&&ci===t.length){dl=1;d=1500}else if(dl&&!ci){dl=0;ri=(ri+1)%R.length;d=350}setTimeout(ty,d)}
if(rm)$('#ty').textContent=R[0];else ty();
var K=['Verilog HDL','ModelSim','Vivado (learning)','Digital Electronics','Python','Java (basics)','Linux','Git and GitHub','AI fundamentals','Arduino (basics)','Semiconductors'];
$('#mq').innerHTML=K.concat(K).map(function(k){return'<span>'+k+'</span>'}).join('');
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var t=e.target;t.classList.add('in');io.unobserve(t);var n=t.querySelector('.num');if(n){var T=+n.dataset.n,start=+n.textContent,t0=performance.now();(function f(now){var p=Math.min((now-t0)/1600,1);n.textContent=Math.round(start+(T-start)*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(t0)}})},{threshold:.15});
$$('.rv').forEach(function(el,i){el.style.setProperty('--d',(i%4)*.09+'s');io.observe(el)});
$$('.card').forEach(function(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',((x-.5)*12).toFixed(1)+'deg');c.style.setProperty('--rx',((.5-y)*12).toFixed(1)+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})});
var IMG={"prize": "assets/certificates/prize.jpg", "nptel": "assets/certificates/nptel.jpg", "award": "assets/certificates/award.jpg", "mvpp": "assets/certificates/mvpp.jpg", "aipm": "assets/certificates/aipm.jpg", "kpr": "assets/certificates/kpr.jpg", "vb": "assets/certificates/vb.jpg", "con": "assets/certificates/constitution.jpg", "oly": "assets/certificates/oly.jpg", "salt": "assets/certificates/salt.jpg", "reg": "assets/certificates/reg.jpg", "mvpw": "assets/certificates/mvpw.jpg", "rpa": "assets/certificates/rpa.jpg", "praja": "assets/certificates/praja.jpg", "amazon": "assets/certificates/amazon.jpg", "pod": "assets/certificates/pod.jpg", "evc": "assets/certificates/evc.jpg", "dbg": "assets/certificates/dbg.jpg", "num": "assets/certificates/num.jpg", "bano": "assets/certificates/bano.jpg", "comm": "assets/certificates/comm.jpg", "proto": "assets/images/aste-prototype.jpg", "diag": "assets/images/aste-block-diagram.jpg", "vlsi": "assets/certificates/vlsi.jpg", "semis": "assets/certificates/semis.jpg", "maven": "assets/certificates/maven.jpg"};var TH={"prize": "assets/certificates/prize-thumb.jpg", "nptel": "assets/certificates/nptel-thumb.jpg", "award": "assets/certificates/award-thumb.jpg", "mvpp": "assets/certificates/mvpp-thumb.jpg", "aipm": "assets/certificates/aipm-thumb.jpg", "kpr": "assets/certificates/kpr-thumb.jpg", "vb": "assets/certificates/vb-thumb.jpg", "con": "assets/certificates/con-thumb.jpg", "oly": "assets/certificates/oly-thumb.jpg", "salt": "assets/certificates/salt-thumb.jpg", "reg": "assets/certificates/reg-thumb.jpg", "mvpw": "assets/certificates/mvpw-thumb.jpg", "rpa": "assets/certificates/rpa-thumb.jpg", "praja": "assets/certificates/praja-thumb.jpg", "amazon": "assets/certificates/amazon-thumb.jpg", "pod": "assets/certificates/pod-thumb.jpg", "evc": "assets/certificates/evc-thumb.jpg", "dbg": "assets/certificates/dbg-thumb.jpg", "num": "assets/certificates/num-thumb.jpg", "bano": "assets/certificates/bano-thumb.jpg", "comm": "assets/certificates/comm-thumb.jpg", "vlsi": "assets/certificates/vlsi-thumb.jpg", "semis": "assets/certificates/semis-thumb.jpg", "maven": "assets/certificates/maven-thumb.jpg"};var C=[["Second Prize, Project Presentation (EXPO FEST 2026)", "Dept of ECE and EE (VLSI Design and Technology) with Eminence Association, MKCE", "16 Oct 2026", "Awards", "prize"], ["Verilog HDL - Hands On", "Maven Silicon, Bangalore. Online course.", "30 Nov 2026", "VLSI and Semiconductors", "maven"], ["VLSI for Beginners", "NIELIT Calicut, Chips to Startup Programme (MeitY). 5-day online course.", "10 to 14 Nov 2026", "VLSI and Semiconductors", "vlsi"], ["Introduction to Semiconductors", "Intel, India Semiconductor Mission and MeitY. Micro-learning course.", "29 Nov 2026", "VLSI and Semiconductors", "semis"], ["Fundamentals of Artificial Intelligence", "NPTEL, IIT Guwahati. Elite certificate.", "Jul to Oct 2026", "Academic", "nptel"], ["Best Award 2026", "Evoriea Skills training program, MKCE", "2026", "Awards", "award"], ["MVP Project Completion", "NxtWave Academy. Lovable.dev, Supabase, Leonardo AI.", "20 May 2026", "Projects", "mvpp"], ["AI plus Product Thinking Case Study", "NxtWave Academy", "5 Jul 2026", "Projects", "aipm"], ["Design-A-thon", "EKKI-KPRIET International Water Technology Centre", "3 Sep 2026", "Challenges and events", "kpr"], ["Build and Launch Your MVP Workshop", "NxtWave Academy", "20 May 2026", "Workshops and talks", "mvpw"], ["AI and Robotic Process Automation Workshop", "NxtWave. Automation Anywhere foundations.", "27 Feb 2026", "Workshops and talks", "rpa"], ["Building Job-Ready Skills in the AI Era", "Masterclass by Dheeraj Avvari, Praja App", "27 Jan 2026", "Workshops and talks", "praja"], ["The Engineering Cheat Sheet", "Podcast by Harshit Singh, Amazon SDE II", "23 Jul 2026", "Workshops and talks", "amazon"], ["Inside the Startup Ecosystem", "Podcast by Vinutha Naga Rallapalli, WE Hub", "17 Mar 2026", "Workshops and talks", "pod"], ["Viksit Bharat Young Leaders Dialogue 2027 quiz", "Ministry of Youth Affairs and Sports, MY Bharat", "15 Sep 2026", "Challenges and events", "vb"], ["Constitution Day Quiz 2026", "MY Bharat and MyGov", "26 Nov 2026", "Challenges and events", "con"], ["Olympic History and Values Quiz", "Ministry of Youth Affairs and Sports, MY Bharat", "26 Nov 2026", "Challenges and events", "oly"], ["Salt Unlocked quiz", "CSIR-CSMCRI Jigyasa program, via MY Bharat", "26 Nov 2026", "Challenges and events", "salt"], ["Debugging Logic Champion challenge", "Code Galatta, Cogtis Technologies", "8 Nov 2026", "Challenges and events", "dbg"], ["Number Logic Champion challenge", "Code Galatta, Cogtis Technologies", "2 Nov 2026", "Challenges and events", "num"], ["MY Bharat registration, Certificate of Recognition", "Ministry of Youth Affairs and Sports", "2026", "Challenges and events", "reg"], ["Corporate Communication Mastery Program", "Evoriea Skills, MKCE", "2026", "Communication", "evc"], ["Bano Job Ready", "UNICEF YuWaah Passport to Earning", "22 Jul 2026", "Communication", "bano"], ["Communication Skills", "UNICEF YuWaah Passport to Earning", "27 Jul 2026", "Communication", "comm"]];
var cats=['All'].concat(C.map(function(c){return c[3]}).filter(function(v,i,a){return a.indexOf(v)===i})),cur='All',first=1,showAll=false,KEY=['prize','maven','vlsi','semis','nptel','award'],LB=[],li=0;
function ob(c){return{s:IMG[c[4]],t:c[0],d:c[2]===''?'':c[2]}}
function lbshow(){var o=LB[li],i=$('#lbi');i.style.animation='none';void i.offsetWidth;i.style.animation='';i.src=o.s;i.alt=o.t;$('#lbc').textContent=o.t+(o.d?' ('+o.d+')':'')}
function lbopen(l,i){LB=l;li=i;lbshow();$('#lb').hidden=false;$('.lbx').focus()}
function lbstep(n){li=(li+n+LB.length)%LB.length;lbshow()}
$('.lbx').onclick=function(){$('#lb').hidden=true};$('.lp').onclick=function(){lbstep(-1)};$('.ln').onclick=function(){lbstep(1)};
$('#lb').addEventListener('click',function(e){if(e.target===this)this.hidden=true});
addEventListener('keydown',function(e){if($('#lb').hidden)return;if(e.key==='Escape')$('#lb').hidden=true;if(e.key==='ArrowLeft')lbstep(-1);if(e.key==='ArrowRight')lbstep(1)});
function tilt(c){c.addEventListener('pointermove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.setProperty('--ry',((x-.5)*12).toFixed(1)+'deg');c.style.setProperty('--rx',((.5-y)*12).toFixed(1)+'deg');c.style.setProperty('--mx',x*100+'%');c.style.setProperty('--my',y*100+'%')});c.addEventListener('pointerleave',function(){c.style.setProperty('--rx','0deg');c.style.setProperty('--ry','0deg')})}
function certs(){$('#fl').innerHTML=cats.map(function(c){return'<button type="button" class="'+(c===cur?'on':'')+'" data-c="'+c+'">'+c+'</button>'}).join('');var F=C.filter(function(c){return cur==='All'?(showAll||KEY.indexOf(c[4])>-1):c[3]===cur});$('#cg').innerHTML=F.map(function(c,i){return'<button type="button" class="card sm cbtn'+(first?'':' pop')+'" data-i="'+i+'"><img class="th" loading="lazy" src="'+TH[c[4]]+'" alt="'+c[0]+' certificate"><small>'+c[3]+'</small><h3>'+c[0]+'</h3><p>'+c[1]+'</p><p>'+c[2]+'</p></button>'}).join('');$$('#cg .card').forEach(function(b){b.style.setProperty('--pop-delay',(+b.dataset.i*.05)+'s');tilt(b);b.onclick=function(){lbopen(F.map(ob),+b.dataset.i)}});$$('#fl button').forEach(function(b){b.onclick=function(){cur=b.dataset.c;first=0;certs()}});var mb=$('#cmore'),vt=$('#certViewTitle');if(vt)vt.textContent=(cur==='All'?(showAll?'All certificates':'Featured certificates'):cur);if(cur==='All'){mb.innerHTML='<button type="button" class="btn p" id="vall">'+(showAll?'← Back to featured certificates':'Show more certificates ('+C.length+' total)')+'</button>';$('#vall').onclick=function(){showAll=!showAll;first=0;certs();if(!showAll){var t=$('#certs');if(t)t.scrollIntoView({behavior:rm?'auto':'smooth',block:'start'})}}}else mb.innerHTML='';}
certs();
$('#cm').innerHTML=C.concat(C).map(function(c,i){return'<button type="button" data-i="'+(i%C.length)+'" aria-label="Open '+c[0]+'"><img src="'+TH[c[4]]+'" alt=""></button>'}).join('');
$$('#cm button').forEach(function(b){b.onclick=function(){lbopen(C.map(ob),+b.dataset.i)}});
var sl=$('#sl'),si=0;if(sl){var ims=$$('#sl img');if(!rm)setInterval(function(){ims[si].classList.remove('on');si=(si+1)%ims.length;ims[si].classList.add('on')},3300);var op=function(){lbopen([{s:IMG.proto,t:'Adaptive chip prototype with Arduino Nano',d:''},{s:IMG.diag,t:'Block diagram of the sensor trust system',d:''}],si)};sl.onclick=op;sl.onkeydown=function(e){if(e.key==='Enter')op()}}
$$('[data-go]').forEach(function(s){var g=function(){var t=document.getElementById(s.dataset.go);if(t)t.scrollIntoView({behavior:rm?'auto':'smooth'})};s.onclick=g;s.onkeydown=function(e){if(e.key==='Enter')g()}});
$$('.tags span,.mq span,.tl small').forEach(function(c){c.addEventListener('click',function(e){c.classList.remove('pop');void c.offsetWidth;c.classList.add('pop');burst(e.clientX,e.clientY,20)})});
var p3=$('#p3d'),lm=0;function sT(a,b,x,y){p3.style.setProperty('--rx',a+'deg');p3.style.setProperty('--ry',b+'deg');p3.style.setProperty('--mx',x+'%');p3.style.setProperty('--my',y+'%')}
addEventListener('pointermove',function(e){lm=performance.now();var x=e.clientX/innerWidth,y=e.clientY/innerHeight;sT(((.5-y)*9).toFixed(1),((x-.5)*13).toFixed(1),(x*100).toFixed(0),(y*100).toFixed(0))});
if(!rm)(function sw(t){if(t-lm>1800)sT((Math.sin(t/1500)*3).toFixed(1),(Math.sin(t/1900)*5).toFixed(1),(50+Math.sin(t/1500)*30).toFixed(0),28);requestAnimationFrame(sw)})(0);
function route(){var r=location.hash==='#resume';$('#rsm').hidden=!r;document.body.classList.toggle('rs',r);document.documentElement.classList.toggle('resume-active',r);if(r){document.documentElement.classList.remove('cc');$('#rsm').scrollTop=0}}
addEventListener('hashchange',route);route();
$$('[data-m]').forEach(function(b){b.addEventListener('pointermove',function(e){var r=b.getBoundingClientRect();b.style.transform='translate('+((e.clientX-r.left-r.width/2)*.18)+'px,'+((e.clientY-r.top-r.height/2)*.3)+'px)'});b.addEventListener('pointerleave',function(){b.style.transform=''})});
addEventListener('scroll',function(){var h=document.documentElement;$('#bar').style.width=(scrollY/(h.scrollHeight-innerHeight)*100)+'%'},{passive:true});
var ck=$('#ckt'),cc=ck.getContext('2d'),TR=[],lt=0;
function cinit(){var d=Math.min(devicePixelRatio||1,2);ck.width=innerWidth*d;ck.height=innerHeight*d;cc.setTransform(d,0,0,d,0,0);TR=[];var n=Math.max(10,Math.min(34,innerWidth*innerHeight/52000|0)),g=40;for(var i=0;i<n;i++){var x=Math.round(Math.random()*innerWidth/g)*g,y=Math.round(Math.random()*innerHeight/g)*g,pt=[[x,y]],hz=Math.random()<.5,L=0;for(var s=0,k=3+Math.random()*4|0;s<k;s++){var l=(2+Math.random()*6|0)*g*(Math.random()<.5?-1:1),q=pt[pt.length-1];pt.push([hz?q[0]+l:q[0],hz?q[1]:q[1]+l]);L+=Math.abs(l);hz=!hz}TR.push({p:pt,L:L,d:Math.random()*L,v:50+Math.random()*90})}}
function pos(t,d){var a=t.p;for(var i=1;i<a.length;i++){var l=Math.abs(a[i][0]-a[i-1][0])+Math.abs(a[i][1]-a[i-1][1]);if(d<=l){var f=d/l;return[a[i-1][0]+(a[i][0]-a[i-1][0])*f,a[i-1][1]+(a[i][1]-a[i-1][1])*f]}d-=l}return a[a.length-1]}
function cdraw(ts){var dt=Math.min((ts-lt)/1000||0,.05);lt=ts;cc.clearRect(0,0,innerWidth,innerHeight);cc.lineJoin='round';cc.lineCap='round';TR.forEach(function(t){cc.shadowBlur=0;cc.strokeStyle=cc.fillStyle=P[1];cc.globalAlpha=.17;cc.lineWidth=1.4;cc.beginPath();t.p.forEach(function(q,i){i?cc.lineTo(q[0],q[1]):cc.moveTo(q[0],q[1])});cc.stroke();cc.globalAlpha=.4;[t.p[0],t.p[t.p.length-1]].forEach(function(v){cc.beginPath();cc.arc(v[0],v[1],3,0,6.28);cc.fill()});if(!rm)t.d=(t.d+t.v*dt)%(t.L+90);var d=t.d;if(d<=t.L){cc.strokeStyle=cc.shadowColor=P[0];cc.shadowBlur=10;cc.lineWidth=2.2;cc.globalAlpha=.95;cc.beginPath();for(var j=0;j<=8;j++){var q=pos(t,Math.max(0,d-70*(1-j/8)));j?cc.lineTo(q[0],q[1]):cc.moveTo(q[0],q[1])}cc.stroke()}});cc.globalAlpha=1;cc.shadowBlur=0;if(!rm)requestAnimationFrame(cdraw)}
cinit();addEventListener('resize',cinit);requestAnimationFrame(cdraw);
})();
;

(function(){
var $=function(s){return document.querySelector(s)};
/* PDF from JPEGs */
async function bytes(u){var r=await fetch(u);if(!r.ok)throw new Error('Unable to load image for PDF: '+u);return new Uint8Array(await r.arrayBuffer())}
function dims(b){var i=2;while(i<b.length){if(b[i]!=255){i++;continue}var m=b[i+1];if(m>=192&&m<=194)return[(b[i+7]<<8)|b[i+8],(b[i+5]<<8)|b[i+6]];i+=2+((b[i+2]<<8)|b[i+3])}return[1240,1754]}
async function mkpdf(uris){var enc=new TextEncoder(),parts=[],len=0,off=[];function w(v){var b=typeof v==='string'?enc.encode(v):v;parts.push(b);len+=b.length}
function obj(n,head,data){off[n]=len;w(n+' 0 obj\n'+head);if(data!==undefined){w('\nstream\n');w(data);w('\nendstream')}w('\nendobj\n')}
w('%PDF-1.4\n');obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,'<</Type/Pages/Kids['+uris.map(function(u,i){return(5+3*i)+' 0 R'}).join(' ')+']/Count '+uris.length+'>>');
for(var i=0;i<uris.length;i++){var b=await bytes(uris[i]),d=dims(b),pw=Math.round(d[0]*.75),ph=Math.round(d[1]*.75),ct='q '+pw+' 0 0 '+ph+' 0 0 cm /Im0 Do Q';
obj(3+3*i,'<</Type/XObject/Subtype/Image/Width '+d[0]+'/Height '+d[1]+'/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length '+b.length+'>>',b);
obj(4+3*i,'<</Length '+ct.length+'>>',ct);
obj(5+3*i,'<</Type/Page/Parent 2 0 R/MediaBox[0 0 '+pw+' '+ph+']/Resources<</XObject<</Im0 '+(3+3*i)+' 0 R>>>>/Contents '+(4+3*i)+' 0 R>>')}
var N=2+3*uris.length,xr=len;w('xref\n0 '+(N+1)+'\n0000000000 65535 f \n');for(var n=1;n<=N;n++)w(('0000000000'+off[n]).slice(-10)+' 00000 n \n');w('trailer\n<</Size '+(N+1)+'/Root 1 0 R>>\nstartxref\n'+xr+'\n%%EOF');
return new Blob(parts,{type:'application/pdf'})}
function save(name,blob){function fallback(){var a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove()}var p=(window.claude&&claude.use)?claude.use('downloads'):Promise.resolve(null);p.then(function(d){if(d)return d.save({filename:name,data:blob});fallback()}).catch(function(e){console.error('Unable to save PDF through the download integration.',e);fallback()})}
function toast(t){var e=document.createElement('div');e.className='toast';e.textContent=t;document.body.appendChild(e);setTimeout(function(){e.remove()},2200)}
function downloadPdf(name,uris){toast('Preparing PDF');mkpdf(uris).then(function(blob){save(name,blob)}).catch(function(e){console.error('Unable to create '+name+'.',e);toast('Could not prepare PDF. Please use Print or save as PDF.')})}
$('#dlc').onclick=function(){downloadPdf('Gokul_S_Certificate.pdf',[$('#lbi').src])};
var hf=$('#hf'),hform=$('#hfm'),hstatus=$('#hire-status'),hsubmit=$('#hg');
$('#hbtn').onclick=function(){hf.hidden=false;$('#hn').focus()};
$('#hq').onclick=function(){hf.hidden=true};hf.addEventListener('click',function(e){if(e.target===hf)hf.hidden=true});
hform.addEventListener('submit',async function(ev){ev.preventDefault();hstatus.hidden=false;hstatus.textContent='Sending your enquiry...';hsubmit.disabled=true;
 try{var r=await fetch('https://api.web3forms.com/submit',{method:'POST',body:new FormData(hform)}),result=await r.json();if(!r.ok||!result.success)throw new Error(result.message||'The form could not be sent. Please try again.');hstatus.textContent='Thanks! Your enquiry has been sent.';hform.reset()}
 catch(e){console.error('Unable to send the hiring enquiry through Web3Forms.',e);hstatus.textContent='Sorry, your enquiry could not be sent. Please try again in a moment.'}
 finally{hsubmit.disabled=false}});
var li=$('#lbi');li.addEventListener('click',function(e){e.stopPropagation();li.classList.toggle('z')});li.addEventListener('load',function(){li.classList.remove('z')});
})();
;

(function(){
var boot=document.getElementById('boot'),enter=document.getElementById('welcome-enter');
if(!boot||!enter)return;
var image=enter.querySelector('img'),canvas=enter.querySelector('.welcome-particles');
if(!image||!canvas)return;
var ctx=canvas.getContext('2d'),reducedMotion=matchMedia('(prefers-reduced-motion:reduce)').matches,timer=null,started=false;
function scatter(){
if(started)return;
started=true;
if(timer)clearTimeout(timer);
document.documentElement.classList.add('skip');
document.querySelectorAll('.name span').forEach(function(e){e.style.animationDelay='0s'});
if(reducedMotion||!image.complete||!image.naturalWidth||!ctx){boot.classList.add('is-closing');return}
var rect=enter.getBoundingClientRect(),width=rect.width,height=rect.height,sourceWidth=image.naturalWidth,sourceHeight=image.naturalHeight;
if(!width||!height){boot.classList.add('is-closing');return}
var fit=getComputedStyle(image).objectFit,scale=fit==='cover'?Math.max(width/sourceWidth,height/sourceHeight):Math.min(width/sourceWidth,height/sourceHeight),renderedWidth=sourceWidth*scale,renderedHeight=sourceHeight*scale,destX=(width-renderedWidth)/2,destY=(height-renderedHeight)/2,sourceX=0,sourceY=0,cropWidth=sourceWidth,cropHeight=sourceHeight;
if(fit==='cover'){sourceX=-destX/scale;sourceY=-destY/scale;cropWidth=width/scale;cropHeight=height/scale;destX=0;destY=0;renderedWidth=width;renderedHeight=height}
var dpr=Math.max(1,Math.min(devicePixelRatio||1,cropWidth/renderedWidth,cropHeight/renderedHeight));
canvas.width=Math.round(width*dpr);
canvas.height=Math.round(height*dpr);
ctx.setTransform(dpr,0,0,dpr,0,0);
ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
var cols=Math.max(20,Math.min(36,Math.round(renderedWidth/32))),rows=Math.round(cols*renderedHeight/renderedWidth),tileW=renderedWidth/cols,tileH=renderedHeight/rows,pieces=[];
for(var row=0;row<rows;row++)for(var col=0;col<cols;col++){
var x=destX+col*tileW,y=destY+row*tileH,nx=(x+tileW/2-destX)/renderedWidth-.5,ny=(y+tileH/2-destY)/renderedHeight-.5,len=Math.hypot(nx,ny)||1;
pieces.push({x:x,y:y,sx:sourceX+col*cropWidth/cols,sy:sourceY+row*cropHeight/rows,sw:cropWidth/cols,sh:cropHeight/rows,vx:nx/len*5+(Math.random()-.5)*2.5,vy:ny/len*5+(Math.random()-.5)*2.5,spin:(Math.random()-.5)*.12,angle:0});
}
enter.classList.add('is-scattering');
var start=performance.now(),duration=900;
function frame(now){
var progress=Math.min((now-start)/duration,1);
ctx.clearRect(0,0,width,height);
pieces.forEach(function(p){
p.x+=p.vx;p.y+=p.vy;p.vy+=.06;p.angle+=p.spin;
ctx.save();ctx.globalAlpha=1-progress;ctx.translate(p.x+tileW/2,p.y+tileH/2);ctx.rotate(p.angle);
ctx.drawImage(image,p.sx,p.sy,p.sw,p.sh,-tileW/2,-tileH/2,tileW,tileH);ctx.restore();
});
if(progress<1)requestAnimationFrame(frame);
else{canvas.style.opacity='0';boot.classList.add('is-closing')}
}
requestAnimationFrame(frame);
}
enter.addEventListener('animationend',function(e){
if(e.target===enter&&e.animationName==='welcome-reveal'&&!started)timer=setTimeout(scatter,2000);
});
enter.addEventListener('click',scatter);
})();
;

(function(){if(!matchMedia('(pointer:fine)').matches)return;var h=document.documentElement,a=document.getElementById('cur'),b=document.getElementById('cur2'),x=-100,y=-100,bx=-100,by=-100,on=false;
function go(){bx+=(x-bx)*.18;by+=(y-by)*.18;b.style.transform='translate('+bx.toFixed(1)+'px,'+by.toFixed(1)+'px)';requestAnimationFrame(go)}
addEventListener('pointermove',function(e){if(h.classList.contains('resume-active')){h.classList.remove('cc');on=false;return}if(!on){on=true;h.classList.add('cc');bx=x=e.clientX;by=y=e.clientY}x=e.clientX;y=e.clientY;a.style.transform='translate('+x+'px,'+y+'px)';h.classList.toggle('ch',!!e.target.closest('a,button,[role=button],input,textarea,.card,.sl,.cm button,.cbtn'))});
addEventListener('pointerdown',function(){h.classList.add('cd')});addEventListener('pointerup',function(){h.classList.remove('cd')});
document.addEventListener('pointerleave',function(){h.classList.remove('cc');on=false});
go()})();
