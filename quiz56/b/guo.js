(function(){'use strict';
/* 台金大門國小部 期末考刷題庫：四科華麗答題畫面共用的部分（圖、聲音、迴圈、進關的門、接到網頁）。
   只畫畫面；題目、答案、計分、錯題本都在 index.html。圖沒到齊或出錯，就退回原本的答題畫面。 */
const BASE=document.currentScript.src.replace(/[^\/]*$/,'');
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,TAU=Math.PI*2,HT=440;
let sd=Date.now()%2147483646+1;const rr=()=>(sd=sd*16807%2147483647)/2147483647,rnd=(a,b)=>a+rr()*(b-a),pk=a=>a[Math.floor(rr()*a.length)];
const cl=x=>x<0?0:x>1?1:x,io=x=>{x=cl(x);return x*x*(3-2*x);},eo=x=>1-Math.pow(1-cl(x),3);
/* ---------- 圖 ---------- */
const IM={},NEED={};let DEAD=false,wait=[];
const ok=i=>!!i&&i.complete&&i.naturalWidth>0;
const ld=f=>{if(IM[f])return IM[f];const i=IM[f]=new Image();i.decoding='async';let n=0;i.onload=()=>tell();i.onerror=()=>{if(n++<2)setTimeout(()=>{i.src=BASE+f+'.webp?r='+n;},600*n);else if(NEED[f])DEAD=true;};i.src=BASE+f+'.webp';return i;};
const svgIm={},uri=u=>svgIm[u]||(svgIm[u]=Object.assign(new Image(),{src:u}));
/* ---------- 聲音 ---------- */
let AX=null,SND=true;const actx=()=>{if(!AX){AX=new (window.AudioContext||window.webkitAudioContext)();const m=AX.createGain();m.gain.value=.62;m.connect(AX.destination);AX.out=m;}if(AX.state==='suspended')AX.resume();return AX;};
function noise(d,f0,f1,v,when,q){if(!SND||RM)return;try{const c=actx(),t=c.currentTime+(when||0),n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(rr()*2-1)*(1-i/n);const s=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();s.buffer=b;f.type='bandpass';f.Q.value=q||.8;f.frequency.setValueAtTime(f0,t);f.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.value=v;s.connect(f);f.connect(g);g.connect(c.out);s.start(t);}catch(e){}}
function tone(f,d,ty,v,when){if(!SND||RM)return;try{const c=actx(),t=c.currentTime+(when||0),o=c.createOscillator(),g=c.createGain();o.type=ty||'sine';o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(v||.1,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.out);o.start(t);o.stop(t+d+.02);}catch(e){}}
/* ---------- 畫布：寬螢幕最多看到 1700 寬，腳下對齊，天空上面裁掉 ---------- */
const cv=document.createElement('canvas');cv.id='arc';cv.setAttribute('aria-hidden','true');const g=cv.getContext('2d');
let K=1,VW=760,OY=0,TOP=0,WW=760;
function fit(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return false;const d=Math.min(2,window.devicePixelRatio||1,1500/w),a=Math.round(w*d),b=Math.round(h*d);if(cv.width!==a||cv.height!==b){cv.width=a;cv.height=b;}K=Math.max(b/HT,a/1700);VW=a/K;OY=b-HT*K;WW=Math.min(VW,1000);TOP=-OY/K+46*d/K;return true;}
const XP=k=>VW/2+(k-.5)*WW;
/* 按下的答案飛出一顆光，到主角手上 */
function orb(b,x,y,c){if(RM||!b)return;const r=b.getBoundingClientRect(),q=cv.getBoundingClientRect(),e=document.createElement('i'),u=q.width/cv.width*K;e.className='ykq';e.style.cssText='left:'+(r.left+r.width/2)+'px;top:'+(r.top+r.height/2)+'px;--c:'+c+';--x:'+Math.round(q.left+x*u-r.left-r.width/2)+'px;--y:'+Math.round(q.top+(OY/K+y)*u-r.top-r.height/2)+'px';document.body.append(e);setTimeout(()=>e.remove(),260);}
/* 畫面中間跳出來的大字 */
let popT=[];const popLater=(s,d,ms)=>popT.push(setTimeout(()=>pop(s,ms),d)),popOff=()=>{popT.forEach(clearTimeout);popT=[];document.querySelectorAll('.asay').forEach(e=>e.remove());};
function pop(s,ms){const p=cv.parentNode;if(!p)return;p.querySelectorAll('.asay').forEach(e=>e.remove());const d=document.createElement('div');d.className='asay';d.textContent=s;p.append(d);setTimeout(()=>d.remove(),ms||1300);}
const x_=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
/* ---------- 接到網頁：S 哪一科、o 引擎給的東西 ---------- */
let tell=()=>{};
function hook(S,o){const cfg=o.cfg,asked={};let cur=null,pend=null,mode='',raf=0,idle=40,last=0,skip=0,box=null;
 const need=d=>o.core.concat(o.need(d)),live=d=>!DEAD&&need(d).every(f=>IM[f]&&ok(IM[f]));
 tell=()=>{if(wait.length)wait=wait.filter(w=>!(live(w.d)&&(w.f(),1)));};
 const warm=ids=>ids.forEach(d=>{if(asked[d]||!cfg[d])return;asked[d]=1;need(d).forEach(f=>{NEED[f]=1;ld(f);});if(o.more)o.more(d).forEach(ld);});
 const off=()=>{DEAD=true;cancelAnimationFrame(raf);raf=0;document.body.classList.add('ardead');cv.remove();};
 const tick=d=>{try{o.step(d);}catch(e){console.error(e);off();}};
 function loop(ts){raf=requestAnimationFrame(loop);if(!cv.isConnected||!cv.offsetParent||document.hidden){last=0;if(!cv.offsetParent&&!--idle){cancelAnimationFrame(raf);raf=0;}return;}
  if(mode==='play'&&o.calm()&&(skip^=1))return;idle=40;const d=last?Math.min(.05,(ts-last)/1000):.016;last=ts;if(fit())tick(d);}
 const wake=()=>{idle=40;last=0;if(RM)return;if(!raf)raf=requestAnimationFrame(loop);};
 const mount=(el,m)=>{el.prepend(cv);mode=m;box=el;fit();wake();};
 const still=(k,a)=>{fit();o.still(k,a);try{o.draw(0);}catch(e){console.error(e);off();}};
 function ask(a){pend=null;popOff();if(!live(a.d)){if(DEAD)return;pend=a;warm([a.d]);wait.push({d:a.d,f:()=>{if(pend===a&&a.el.isConnected){a.first=true;ask(a);}}});return;}
  try{const first=a.first||cur!==a.d||mode!=='play';cur=a.d;mount(a.el,'play');if(first)o.use(a.d,a.lv||0);if(RM)return still('ask',a);o.ask(a,first);if(first&&a.say)popLater(a.say,700);}catch(e){console.error(e);off();}}
 function hit(y,btn,combo,fin,end){if(pend||DEAD||mode!=='play'||!cv.isConnected)return;try{if(RM)return still(y?'ok':'no',{fin});
   if(y){o.win(btn,combo,fin,end);if(fin&&!end)popLater(cfg[cur].done||'過關！',o.late||900,1500);else if(combo>1&&!o.late)popLater(combo+' 連對！',620);}else o.lose(btn);}catch(e){console.error(e);off();}}
 function end(a){pend=null;popOff();const go=()=>{if(!a.el.isConnected)return;try{cur=null;mount(a.el,a.pass?'win':'lose');o.use(a.d,0);if(RM)return still(a.pass?'win':'lose',a);o.end(a.pass);}catch(e){console.error(e);off();}};if(live(a.d))go();else if(!DEAD){warm([a.d]);wait.push({d:a.d,f:go});}}
 /* 進關的門：關上後等圖到齊才打開，最多等 4 秒；按一下可以直接打開 */
 let DOOR=null;function door(small,big,d,cb){if(DOOR)return;if(RM||DEAD){cb();return;}warm([d]);const e=document.createElement('div');e.className='ard k-'+o.k;for(const [k,v] of Object.entries(o.vars(d)))e.style.setProperty('--'+k,v);
  e.innerHTML='<i class="d l"></i><i class="d r"></i>'+(o.deco||'')+'<div class="c" role="status"><i class="ring"></i>'+(o.face?o.face(d):'')+'<small>'+x_(small)+'</small><b>'+x_(big)+'</b><em>'+x_(o.hi(d))+'</em></div>';document.body.append(e);DOOR=e;o.snd.door();
  let done=0;const go=()=>{if(done)return;done=1;clearTimeout(t2);try{cb();}finally{e.classList.add('o');o.snd.open();DOOR=null;setTimeout(()=>e.remove(),620);}};
  setTimeout(()=>{if(live(d)||DEAD)go();else wait.push({d,f:go});},1350);const t2=setTimeout(go,4000);setTimeout(()=>{e.onclick=go;},380);}
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake();});addEventListener('resize',()=>{if(RM&&cv.isConnected&&fit())o.draw(0);});
 (window.ARENAS=window.ARENAS||{})[S]={k:o.k,warm,ask,hit,end,door,cfg,plan:o.plan,badge:o.badge,start:o.start||(()=>{}),txt:o.txt,sound:v=>{SND=v;if(v)try{actx();}catch(e){}},get dead(){return DEAD;},live,
  _:{get s(){return Object.assign({mode,VW,K,d:cur,raf},o.dbg());},adv(ms){cancelAnimationFrame(raf);raf=1;fit();for(let i=Math.round(ms/33);i>0;i--)tick(.033);}}};}

const V='1';
const A='guo/',FOOT=372,PW=3000,MS=.4;
const SK={day:['#5fbdf0','#eafbe0'],rain:['#7f9cb4','#dbe8ee'],soft:['#8fb0e0','#eef0ff'],dusk:['#4a4a9a','#ffb08a'],gold:['#7ac4f0','#fff0d0'],night:['#0d1240','#5a3a7a'],snow:['#9ab8dc','#f4f8ff'],moon:['#0c1a4a','#4a6ac0'],pink:['#b8a0f0','#ffe4f4'],hell:['#14061e','#a8203a']};
const W={
0:{sky:SK.day,sun:[.80,74,34,'#fffbe0'],air:['fluff','petal'],amb:'crane',ult:'toad',fx:['crane','toad']},
1:{sky:SK.rain,sun:[.78,60,30,'#f4faff'],air:['rain'],ult:'ships',fx:['pship']},
2:{sky:SK.soft,sun:[.74,60,30,'#ffffff'],air:['rain','petal'],ult:'umb',fx:['umb']},
3:{sky:SK.night,moon:[.62,72,34],air:['lamp'],ult:'dragon',fx:['dhead','dseg','dtail']},
4:{sky:SK.gold,sun:[.72,70,34,'#fff6d0'],air:['leaf'],amb:'crane',ult:'seal',fx:['crane','seal']},
5:{sky:['#8aa8f0','#fbeaff'],sun:[.72,70,32,'#fff4ff'],air:['ink','petal'],amb:'pcrane',ult:'quote',fx:['pcrane','quo']},
6:{sky:['#58c4e8','#e4fff0'],sun:[.76,74,34,'#fffbe0'],air:['petal','fly'],amb:'crane',ult:'koi',fx:['crane','koi']},
7:{sky:['#7ac0f0','#ffe8d0'],sun:[.70,84,38,'#fff0c8'],air:['leaf','fluff'],amb:'bird',ult:'cage',fx:['bird','birr','cage']},
8:{sky:['#7accf0','#f0ffe8'],sun:[.66,70,30,'#fffbe0'],air:['steam','leaf'],ult:'books',fx:['book']},
9:{sky:SK.day,sun:[.76,74,34,'#fffbe0'],air:['petal','fluff'],amb:'bird',ult:'ladle',fx:['bird','birr','ladle']},
10:{sky:['#e8a070','#ffe8c0'],sun:[.72,84,40,'#fff4c8'],air:['sand','leaf'],amb:'crane',ult:'turtle',fx:['crane','turtle']},
11:{sky:SK.pink,sun:[.74,76,34,'#fffaff'],air:['petal','spark'],amb:'pcrane',ult:'pcrane',fx:['pcrane']},
12:{sky:['#4ab8e0','#e0fff4'],sun:[.74,74,34,'#fffbe0'],air:['fluff','fly'],amb:'bird',ult:'eagle',fx:['bird','birr','eagle']},
13:{sky:SK.snow,sun:[.70,70,28,'#fff8f0'],air:['snow'],ult:'snow',fx:['snow']},
14:{sky:SK.moon,moon:[.66,80,40],star:1,air:['snow'],ult:'scroll',fx:['scroll']},
15:{sky:SK.dusk,sun:[.60,110,40,'#ffe8b8'],air:['leaf'],amb:'bird',ult:'stone',fx:['bird','birr','stone']},
16:{sky:['#7a3a8a','#ffb070'],sun:[.62,120,46,'#ffe8a8'],air:['maple'],amb:'crane',ult:'lion',fx:['crane','lion']},
17:{sky:['#120a48','#5a3ab0'],moon:[.70,74,30],star:1,air:['spark','fly'],amb:'pcrane',ult:'comet',fx:['pcrane','comet']},
18:{sky:SK.hell,moon:[.66,84,44,'#ff4a3a'],star:1,air:['ember'],ult:'ink',fx:['ihead','iseg','itail']}};
const CHS='沈文趣農船排琦晨聽燈點龍音形成修量節濂蓮君雅羽籠椅嵐樹飯籬拆襯虛吳碧山張衣舟墉造鏡星洞石義讀';
const PCH='文趣音形節蓮雅樹山星義讀';
const KF='Huninn,"Noto Sans TC",sans-serif';
/* 動作表的格子：每格寬、高、腳的位置、幾欄 */
const HC=/*HERO*/{w:416,h:352,ax:184,ay:306,n:8}/**/,EC=/*MON*/{w:364,h:330,ax:188,ay:290,n:8}/**/;
const HF={i:[0,6,125],r:[6,8,62],a:[14,8,62],h:[22,3,110],s:[25,2,420],c:[27,6,88]},EF={i:[0,8,115],k:[8,5,95],h:[13,3,80],d:[16,2,170],l:[18,4,120]};
const back=x=>{x=cl(x)-1;return 1+2.7*x*x*x+1.7*x*x;};
const im=u=>ld(u.replace('.webp?v='+V,'').replace('.webp',''));
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const FX={brush:()=>noise(.42,900,3400,.20),hit:()=>{noise(.16,1500,240,.32);tone(140,.18,'triangle',.22);},land:()=>{noise(.15,240,80,.28);tone(80,.16,'sine',.22);},rub:()=>{[0,.12,.24].forEach(w=>noise(.11,1300,2300,.16,w,3));},free:()=>[659,880,1175].forEach((f,i)=>tone(f,.16,'triangle',.07,i*.06)),stamp:()=>{noise(.12,300,70,.4);tone(62,.28,'sine',.3);},paint:()=>[523,587,698,784,1047].forEach((f,i)=>tone(f,.3,'triangle',.05,i*.07)),croak:()=>{for(let i=0;i<5;i++)tone(120-i*6,.05,'sawtooth',.07,i*.055);},step:()=>noise(.05,420,200,.05)};
/* ---------- 舞台 ---------- */
const off=mk(8,8),og=off.getContext('2d');
const M=mk(PW*MS,HT*MS),mg=M.getContext('2d'),E=mk(PW*MS,HT*MS),eg=E.getContext('2d');let mDirty=true,full=false;
let T=0,mode='',cover=null,sc=0,cam=0,camA=0,camB=0,camT=0,camD=1,shake=0,flash=0,red=0,stop=0,evs=[],pt=[],strokes=[],arcs=[],par=[],hero,mon,pet=null,big=null,ult=null,amb=[],seal=null,gold=false,fever=0,tired=0,pid='2m1',lock=0,cheer=false,lines=0;
const newH=()=>({a:'i',t:T,x:0,xa:0,xb:0,xt:0,xd:1,y:0,vy:0}),newM=()=>({a:'i',t:T,x:0,xa:0,xb:0,xt:0,xd:1,on:false,fall:0,fly:0,sq:0});hero=newH();mon=newM();
const at=(ms,f)=>evs.push({t:T+ms,f}),slide=(o,to,ms)=>{o.xa=o.x;o.xb=to;o.xt=T;o.xd=ms;},act=(o,a)=>{o.a=a;o.t=T;};
const hx=()=>XP(.265)+hero.x,mx=()=>XP(.745)+mon.x,panTo=(x,ms)=>{camA=cam;camB=Math.max(0,Math.min(PW-VW,x));camT=T;camD=ms;};
let mnk=0;const boss=()=>sc===18,mi=()=>mnk;
/* 粗糙的筆刷印：邊緣有飛白 */
const DAB=[0,1,2].map(()=>{const c=mk(96,96),x=c.getContext('2d');x.fillStyle='#000';x.beginPath();for(let i=0;i<=40;i++){const a=i/40*TAU,r=36+7*Math.sin(a*5+rr()*2)+rnd(-3,4);x.lineTo(48+Math.cos(a)*r,48+Math.sin(a)*r);}x.fill();for(let i=0;i<26;i++){const a=rnd(0,TAU),r=rnd(36,47);x.beginPath();x.arc(48+Math.cos(a)*r,48+Math.sin(a)*r,rnd(.8,3.4),0,TAU);x.fill();}return c;});
function dab(x,y,r,er){mg.globalCompositeOperation=er?'destination-out':'source-over';const s=r*2*MS;mg.save();mg.translate(x*MS,y*MS);mg.rotate(rnd(0,TAU));mg.drawImage(pk(DAB),-s/2,-s/2,s,s);mg.restore();mDirty=true;if(er){full=false;cover=null;}}
/* 一筆：沿著幾個點走，邊走邊把顏色畫回來（或擦掉） */
function stroke(pts,ms,r,er,delay){const L=[0];for(let i=1;i<pts.length;i++)L.push(L[i-1]+Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]));strokes.push({pts,L,t:T+(delay||0),ms,r,er,p:0});}
const along=(s,d)=>{let i=1;while(i<s.L.length-1&&s.L[i]<d)i++;const u=(d-s.L[i-1])/(s.L[i]-s.L[i-1]||1),a=s.pts[i-1],b=s.pts[i];return [a[0]+(b[0]-a[0])*u,a[1]+(b[1]-a[1])*u];};
function runStrokes(){for(const s of strokes){if(T<s.t)continue;const tot=s.L[s.L.length-1],to=tot*(s.er?cl((T-s.t)/s.ms):eo((T-s.t)/s.ms));while(s.p<=to){const q=along(s,s.p);dab(q[0],q[1],s.r*rnd(.86,1.1),s.er);if(s.er&&rr()<.10)crumb(q[0]-cam,q[1],1);s.p+=s.r*.42;}s.q=along(s,to);if(T>s.t+s.ms){s.done=1;if(s.fill){cover=[s.fill[0],s.fill[1]-8];mg.globalCompositeOperation='source-over';mg.fillStyle='#000';mg.fillRect(s.fill[0]*MS,0,(s.fill[1]-s.fill[0])*MS,M.height);mDirty=true;}}}const n=strokes.length;strokes=strokes.filter(s=>!s.done);if(n&&!strokes.length)checkFull();}
function edge(){eg.globalCompositeOperation='source-over';eg.clearRect(0,0,E.width,E.height);eg.globalAlpha=.55;for(const d of [[-2.4,0],[2.4,0],[0,-2],[0,2.4]])eg.drawImage(M,d[0],d[1]);eg.globalAlpha=1;eg.globalCompositeOperation='source-in';eg.fillStyle='#3a3348';eg.fillRect(0,0,E.width,E.height);mDirty=false;}
function checkFull(){full=!!cover&&camB>=cover[0]&&camB+VW<=cover[1]&&Math.abs(cam-camB)<1;}
const sweep=(x0,x1,ms,delay)=>{const n=Math.max(3,Math.round((x1-x0)/150)),p=[];for(let i=0;i<=n;i++){const x=x0+(x1-x0)*i/n;p.push(i%2?[x+40,HT+10]:[x-40,-10]);}stroke(p,ms,118,false,delay);stroke([[x0,HT*.5],[x1,HT*.5]],ms,150,false,(delay||0)+60);strokes[strokes.length-1].fill=[Math.max(0,x0),x1-46];for(let i=0;i<5;i++)stroke([[x1-60,i*110],[x1-20,i*110+30]],120,62,false,(delay||0)+ms*.8);};
const fillAll=()=>{mg.globalCompositeOperation='source-over';mg.fillStyle='#000';mg.fillRect(0,0,M.width,M.height);mDirty=true;full=true;cover=[0,PW];};
const wipe0=()=>{mg.globalCompositeOperation='source-over';mg.clearRect(0,0,M.width,M.height);mDirty=true;full=false;cover=null;};
/* ---------- 粒子 ---------- */
const PAL=['#ff5a4f','#ffc53a','#36b7f0','#5fd16a','#b98bf2','#ff8fc8'];
function add(k,x,y,vx,vy,l,o){if(RM&&k!=='ring')return;if(pt.length<220)pt.push(Object.assign({k,x,y,vx,vy,l,l0:l,r:4,c:'#fff',a:rnd(0,6),w:rnd(-6,6),gy:0},o));}
function crumb(x,y,n){for(let i=0;i<n;i++)add('crumb',x+rnd(-16,16),y+rnd(-16,16),rnd(-150,170),rnd(-260,-40),rnd(.6,1.1),{r:rnd(3,7),c:pk(['#ff9db0','#ffffff','#b9bccc','#ffc6d2']),gy:900});}
function splat(x,y,n){for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(140,520);add('ink',x,y,Math.cos(a)*v,Math.sin(a)*v-120,rnd(.45,.95),{r:rnd(4,13),c:pk(['#17100f','#17100f','#2a1f3a','#ffd24a']),gy:900});}}
function stars(x,y,n,c){for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(120,430);add('star',x,y,Math.cos(a)*v,Math.sin(a)*v-60,rnd(.45,.95),{r:rnd(7,16),c:c||pk(PAL),gy:480});}}
function dust(x,n){for(let i=0;i<n;i++)add('puff',x+rnd(-50,50),FOOT+rnd(-4,8),rnd(-90,90),rnd(-46,-8),rnd(.35,.7),{r:rnd(12,26),c:'rgba(255,248,226,.75)'});}
const AIR={fluff:[2.2],petal:[6],leaf:[5],maple:[8],spark:[7],snow:[20],rain:[70],lamp:[3],ink:[1.6],fly:[2.4],steam:[1.6],sand:[5],ember:[12]};let acc={};
function weather(dt){if(RM)return;for(const k of W[sc].air.concat(fever?['spark']:[])){acc[k]=(acc[k]||0)+dt*AIR[k][0]*(VW/720);while(acc[k]>1){acc[k]--;const x=rnd(-20,VW+80);
  if(k==='fluff')add('fluff',rnd(-30,VW),rnd(40,300),rnd(14,46),rnd(-26,8),6,{r:rnd(7,12),sw:1,w:rnd(-.6,.6)});
  else if(k==='petal'||k==='leaf'||k==='maple')add('leaf',x,-10,rnd(-60,-10),rnd(40,80),7,{r:rnd(5,9),c:k==='petal'?pk(['#ffb3cd','#ffd6e3','#fff']):k==='maple'?pk(['#ff5a2a','#ff9a2a','#ffd04a']):pk(['#7cc24a','#b8e06a','#ffcf4a'])});
  else if(k==='fly')add('fly',rnd(-20,VW),rnd(120,330),rnd(20,50),rnd(-16,16),6,{r:rnd(8,13),sw:1,w:0,c:pk(['#ffb52e','#8ad0ff','#ff9ad0','#ffffff'])});
  else if(k==='steam')add('puff',x,rnd(230,340),rnd(-8,14),rnd(-30,-14),5,{r:rnd(34,62),c:'rgba(255,255,255,.34)'});
  else if(k==='sand')add('dot',-10,rnd(120,430),rnd(120,220),rnd(-8,8),5,{r:rnd(1.4,3.2),c:'rgba(255,232,190,.8)'});
  else if(k==='ember')add('glow',x,HT+6,rnd(-30,30),rnd(-150,-60),4,{r:rnd(3,8),c:pk(['255,110,40','255,60,60','255,190,80'])});
  else if(k==='ink')add('ink',x,-10,rnd(-6,6),rnd(120,190),3.4,{r:rnd(3,6),c:pk(['#2a2440','#3a3a80']),gy:20});
  else if(k==='snow')add('dot',x,-10,rnd(-40,10),rnd(45,95),8,{r:rnd(2,5),c:'#fff',sw:1});
  else if(k==='rain')add('rain',x+60,-20,-150,rnd(760,960),.62,{r:15});
  else if(k==='lamp')add('glow',x,HT,rnd(-10,10),rnd(-60,-30),7,{r:rnd(10,18),c:'255,190,90'});
  else if(k==='spark')add('glow',x,rnd(200,HT),rnd(-10,20),rnd(-90,-40),2.4,{r:rnd(5,10),c:'255,214,110'});}}}
function drawP(dt){pt=pt.filter(p=>(p.l-=dt)>0&&p.y<HT+60);for(const p of pt){p.vy+=p.gy*dt;p.x+=(p.vx+(p.sw?26*Math.sin(p.a+p.l*2):0))*dt;p.y+=p.vy*dt;p.a+=p.w*dt;const x=p.x,y=p.y,r=p.r;g.globalAlpha=Math.min(1,p.l/p.l0*2.4);
  switch(p.k){
   case'dot':g.fillStyle=p.c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();break;
   case'rain':g.strokeStyle='rgba(214,240,255,.75)';g.lineWidth=2.2;g.beginPath();g.moveTo(x,y);g.lineTo(x+4,y-r);g.stroke();break;
   case'fly':g.save();g.translate(x,y);g.fillStyle=p.c;for(const s of[-1,1]){g.save();g.scale(s*(.25+.75*Math.abs(Math.sin(p.l*9))),1);g.beginPath();g.ellipse(r*.55,-r*.35,r*.6,r*.5,-.5,0,TAU);g.ellipse(r*.45,r*.35,r*.42,r*.36,.5,0,TAU);g.fill();g.restore();}g.fillStyle='#3a2430';g.fillRect(-1.2,-r*.6,2.4,r*1.2);g.restore();break;
   case'glow':case'puff':{const c0=p.k==='glow'?'rgba('+p.c+','+(.55+.4*Math.sin(p.a*2))+')':p.c,c1=p.k==='glow'?'rgba('+p.c+',0)':'rgba(255,250,235,0)',R=p.k==='glow'?r*2:r*(1.6-.6*p.l/p.l0),q=g.createRadialGradient(x,y,0,x,y,R);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(x-R,y-R,R*2,R*2);break;}
   case'leaf':g.save();g.translate(x,y);g.rotate(p.a);g.scale(1,Math.abs(Math.sin(p.a*.8))*.7+.25);g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,r,r*.55,0,0,TAU);g.fill();g.restore();break;
   case'fluff':g.save();g.translate(x,y);g.rotate(p.a*.3);g.strokeStyle='rgba(255,255,255,.95)';g.lineWidth=1.5;g.beginPath();for(let i=0;i<7;i++){const a=-2.6+i*.35;g.moveTo(0,0);g.lineTo(Math.cos(a)*r,Math.sin(a)*r);}g.moveTo(0,0);g.lineTo(0,r*1.2);g.stroke();g.fillStyle='#c8a05a';g.beginPath();g.arc(0,r*1.3,1.8,0,TAU);g.fill();g.restore();break;
   case'crumb':g.save();g.translate(x,y);g.rotate(p.a);g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,r*1.5,r*.62,0,0,TAU);g.fill();g.restore();break;
   case'ink':g.save();g.translate(x,y);g.rotate(Math.atan2(p.vy,p.vx));g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,r*1.5,r*.8,0,0,TAU);g.fill();g.restore();break;
   case'conf':g.save();g.translate(x,y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-r,-r*.5,r*2,r*Math.abs(Math.cos(p.a*1.3))+1);g.restore();break;
   case'star':case'twk':{g.fillStyle=p.c;const q=r*(p.k==='twk'?Math.sin(Math.PI*Math.min(1,p.l/p.l0)):1),n=p.k==='star'?5:4;g.save();g.translate(x,y);g.rotate(p.k==='star'?p.a:0);g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,d=i%2?q*(n===5?.45:.22):q;g.lineTo(Math.cos(a)*d,Math.sin(a)*d);}g.closePath();g.fill();g.restore();break;}
   case'ring':g.strokeStyle=p.c;g.lineWidth=r*(p.l/p.l0);g.beginPath();g.arc(x,y,(1-p.l/p.l0)*p.R+12,0,TAU);g.stroke();break;
   case'half':g.save();g.translate(x,y);g.rotate(p.s*(1-p.l/p.l0)*.9);g.beginPath();g.rect(p.s<0?-r*1.2:0,-r*1.2,r*1.2,r*2.6);g.clip();g.fillStyle='#ff4a5a';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(0,r*.9);g.bezierCurveTo(-r*1.5,-r*.1,-r*.7,-r*1.1,0,-r*.35);g.bezierCurveTo(r*.7,-r*1.1,r*1.5,-r*.1,0,r*.9);g.fill();g.stroke();g.restore();break;}}
 g.globalAlpha=1;}
/* ---------- 角色 ---------- */
const frm=(F,o,once)=>{const f=F[o.a]||F.i,n=Math.floor((T-o.t)/f[2]);return f[0]+(once?Math.min(f[1]-1,n):n%f[1]);};
const shadow=(x,w,a)=>{g.fillStyle='rgba(30,16,20,'+a+')';g.beginPath();g.ellipse(x,FOOT+2,w,w*.16,0,0,TAU);g.fill();};
function cell(i,f,C,x,y,s,rot,sx,sy){if(!ok(i))return false;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(s*(sx||1),s*(sy||1));g.drawImage(i,f%C.n*C.w,Math.floor(f/C.n)*C.h,C.w,C.h,-C.ax,-C.ay,C.w,C.h);g.restore();return true;}
const petIm=(t,run)=>im((run?'guo/r':'guo/p')+CHS.indexOf(PCH[t])+'.webp');
function drawPet(t,x,y,h,o){o=o||{};const run=petIm(t,1),i=o.run||!ok(petIm(t))?run:petIm(t);if(!ok(i))return;const r=o.run;g.save();g.globalAlpha=o.al==null?1:o.al;g.translate(x,y);if(o.rot)g.rotate(o.rot);g.scale(o.sx||1,o.sy||1);const hh=h*(r?1.12:1),w=hh*i.naturalWidth/i.naturalHeight;g.drawImage(i,-w*(r?.52:.5),-hh*.97,w,hh);g.restore();}
const HS=[.80,.86,.92,.98,1,1.02,1.03];
/* ---------- 畫一格 ---------- */
const bgOf=k=>im(A+'w'+sc+k+'.webp?v='+V);
const SKY=()=>Math.max(0,TOP-20);
function world(c,x,cx){const w=W[sc],m=bgOf('m'),f=bgOf('f');            /* 彩色的世界 */
 const q=c.createLinearGradient(0,0,0,340);q.addColorStop(0,w.sky[0]);q.addColorStop(1,w.sky[1]);c.fillStyle=q;c.fillRect(-20,-20,VW+40,HT+40);
 if(gold){c.fillStyle='rgba(255,196,40,.38)';c.fillRect(-20,-20,VW+40,HT+40);}
 if(w.star&&!RM)for(let i=0;i<46;i++){const x=Math.abs(Math.sin(i*12.9898)*43758.5)%1*VW,y=Math.abs(Math.sin(i*78.233)*12543.7)%1*215,a=.35+.6*Math.abs(Math.sin(T*.0012*(1+i%3*.4)+i));c.globalAlpha=a;c.fillStyle=i%5?'#fff':'#ffe9a8';c.fillRect(x,y,i%7?2:3.4,i%7?2:3.4);}c.globalAlpha=1;
 if(w.moon){const o=w.moon,x=VW*o[0],y=o[1]+SKY(),R=o[2],mc=o[3]||'#fff6d2',q3=c.createRadialGradient(x,y,R*.8,x,y,R*3.6);q3.addColorStop(0,o[3]?'rgba(255,60,40,.6)':'rgba(255,240,190,.55)');q3.addColorStop(1,'rgba(255,220,160,0)');c.fillStyle=q3;c.fillRect(x-R*4,y-R*4,R*8,R*8);c.fillStyle=mc;c.beginPath();c.arc(x,y,R,0,TAU);c.fill();c.fillStyle=o[3]?'rgba(120,0,20,.28)':'rgba(220,190,120,.35)';for(const m_ of[[-.3,-.2,.2],[.25,.1,.28],[-.1,.45,.16],[.4,-.42,.13]]){c.beginPath();c.arc(x+m_[0]*R,y+m_[1]*R,m_[2]*R,0,TAU);c.fill();}}
 if(w.sun){const s=w.sun,sx=VW*s[0],sy=s[1]+SKY(),q2=c.createRadialGradient(sx,sy,s[2]*.3,sx,sy,s[2]*5);q2.addColorStop(0,s[3]);q2.addColorStop(.18,'rgba(255,250,214,.65)');q2.addColorStop(1,'rgba(255,250,214,0)');c.fillStyle=q2;c.fillRect(sx-s[2]*5,sy-s[2]*5,s[2]*10,s[2]*10);}
 if(ok(f)){const k=PW*.62/f.naturalWidth/.62,fw=f.naturalWidth*k;c.drawImage(f,-cx*.62*((fw-VW)/(PW-VW))/.62,0,fw,f.naturalHeight*k);}
 for(const b of amb)b.draw(c,cx);
 if(ok(m)){const sx0=Math.max(0,cx-20),sw=Math.min(PW-sx0,VW+40);c.drawImage(m,sx0,0,sw,HT,sx0-cx,0,sw,HT);}}
const snap=mk(8,8);let snapN=0,snapC=-1;
function draw(dt){const w=W[sc],sx=shake>0?rnd(-1,1)*shake:0,sy=shake>0?rnd(-1,1)*shake*.6:0;shake=Math.max(0,shake-dt*34);
 g.setTransform(K,0,0,K,sx*K,OY+sy*K);const moving=strokes.length>0;
 if(off.width!==cv.width||off.height!==cv.height){off.width=cv.width;off.height=cv.height;}
 if(full&&!moving)world(g,0,cam);
 else if(snapN>0&&!moving&&snapC===cam&&shake<=0&&snap.width===cv.width&&snap.height===cv.height){snapN--;g.setTransform(1,0,0,1,0,0);g.drawImage(snap,0,0);g.setTransform(K,0,0,K,0,OY);}
 else{const ink=bgOf('i');g.fillStyle='#fbf5e6';g.fillRect(-20,-20,VW+40,HT+40);if(ok(ink)){const k=ink.naturalWidth/PW,a=Math.max(0,cam-20),b=Math.min(PW-a,VW+40);g.drawImage(ink,a*k,0,b*k,ink.naturalHeight,a-cam,0,b,HT);}
  if(mDirty)edge();const a=Math.max(0,cam-20),b=Math.min(PW-a,VW+40),blit=(c,i,dx,dy)=>c.drawImage(i,a*MS,0,b*MS,HT*MS,a-cam+dx,dy,b,HT);
  blit(g,E,0,0);
  og.setTransform(K,0,0,K,0,OY);og.globalCompositeOperation='source-over';world(og,0,cam);og.globalCompositeOperation='destination-in';blit(og,M,0,0);og.globalCompositeOperation='source-over';
  g.save();g.setTransform(1,0,0,1,sx*K,sy*K);g.drawImage(off,0,0);g.restore();if(!moving&&shake<=0&&cam===camB&&!evs.length){if(snap.width!==cv.width||snap.height!==cv.height){snap.width=cv.width;snap.height=cv.height;}const q=snap.getContext('2d');q.drawImage(cv,0,0);snapN=amb.length||W[sc].star?1:12;snapC=cam;}else snapN=0;}
 /* 正在畫的筆尖 */
 for(const s of strokes)if(s.q&&!s.er){const x=s.q[0]-cam,y=s.q[1],q=g.createRadialGradient(x,y,10,x,y,s.r);q.addColorStop(0,'rgba(255,250,210,.85)');q.addColorStop(1,'rgba(255,226,120,0)');g.fillStyle=q;g.fillRect(x-s.r,y-s.r,s.r*2,s.r*2);if(rr()<.5)add('twk',x+rnd(-60,60),y+rnd(-60,60),rnd(-40,40),rnd(-60,10),rnd(.4,.8),{r:rnd(6,14),c:pk(['#fff6b0','#fff','#ffd24a'])});}
 if(lines>0){g.save();g.translate(mx(),FOOT-120);g.fillStyle='rgba(255,252,232,'+Math.min(.85,lines)+')';for(let i=0;i<22;i++){const a=i/22*TAU+.1*(i%3),r0=150+(i*37%60);g.beginPath();g.moveTo(Math.cos(a)*r0,Math.sin(a)*r0);g.lineTo(Math.cos(a-.03)*900,Math.sin(a-.03)*900);g.lineTo(Math.cos(a+.035)*900,Math.sin(a+.035)*900);g.fill();}g.restore();lines-=dt*2.6;}
 if(gold){g.save();g.translate(mx(),FOOT-120);g.rotate(T*.0006);g.fillStyle='rgba(255,214,60,.34)';for(let i=0;i<10;i++){g.rotate(TAU/10);g.beginPath();g.moveTo(0,0);g.lineTo(360,-48);g.lineTo(360,48);g.fill();}g.restore();}
 for(const o of[hero,mon])o.x=o.xa+(o.xb-o.xa)*io((T-o.xt)/o.xd);
 if(ult)ult.back&&ult.back(dt);
 /* 救回來的小夥伴排隊跟著走 */
 par.forEach((p,i)=>{const tx=hx()-92-i*54;if(p.x==null)p.x=tx;const d=tx-p.x,mv=Math.abs(d)>4||hero.a==='r';p.x+=d*Math.min(1,dt*7);if(p.y>0||p.v){p.v=(p.v||0)+1700*dt;p.y-=p.v*dt;if(p.y<=0){p.y=0;p.v=p.v>420?-p.v*.38:0;}}
  if(p.x<-60)return;const up=cheer||hero.a==='c'?Math.abs(Math.sin(T*.0075+i*1.1))*30:mv?Math.abs(Math.sin(T*.016+i))*9:Math.abs(Math.sin(T*.003+i))*3,sq=up<4&&(cheer||mv)?.93:1;shadow(p.x,26,.24);drawPet(p.t,p.x,FOOT+8-(p.y||0)-up,104,{run:mv&&!cheer,sy:sq,sx:2-sq,rot:mv?.05:.04*Math.sin(T*.004+i)});});
 /* 橡皮怪 */
 if(mon.on){let y=0,x=mx(),r=0,s=(boss()?1.18:1.06),yy=1,xx=1;if(mon.fall){const u=cl((T-mon.fall)/340);y=-(1-u*u)*470;if(u>=1){const b=(T-mon.fall-340)/260;if(b<1){yy=1-.24*Math.sin(b*Math.PI)*(1-b*.5);xx=2-yy;}if(!mon.ld){mon.ld=1;shake=boss()?13:8;dust(x,10);if(mode!=='end')FX.land();}}}
  if(mon.sq){const u=cl((T-mon.sq)/420);yy=.34+.66*eo(u);xx=1.5-.5*eo(u);}
  if(mon.fly){const u=(T-mon.fly)/720;x+=u*VW*.44;y-=Math.sin(Math.min(1,u)*1.8)*330;r=u*11;s*=Math.max(.05,1-u*.86);if(u>=1){mon.on=false;mon.fly=0;for(let i=0;i<7;i++)add('twk',x+rnd(-16,16),FOOT+y-60+rnd(-16,16),rnd(-40,40),rnd(-40,40),rnd(.4,.8),{r:rnd(12,28),c:'#fff6b0'});if(mode!=='end')tone(1760,.25,'sine',.05);}}
  if(mon.on){if(!mon.fly)shadow(x,(boss()?104:78)*(1-Math.min(.6,-y/600)),.32);const f=frm(EF,mon,mon.a==='h'),i=im(A+'e'+mi());
   if(mon.fly){g.save();g.translate(x,FOOT+y-110*s);g.rotate(r);g.scale(s,s);if(ok(i))g.drawImage(i,f%EC.n*EC.w,Math.floor(f/EC.n)*EC.h,EC.w,EC.h,-EC.ax,-EC.ay+110,EC.w,EC.h);g.restore();}else cell(i,f,EC,x,FOOT+y+4,s,0,xx,yy);
   if(mon.a==='d')for(let j=0;j<4;j++){const a=T*.004+j*TAU/4,X=x-6+Math.cos(a)*66,Y=FOOT-(boss()?300:252)+Math.sin(a)*15;g.fillStyle='#ffd447';g.beginPath();for(let q=0;q<10;q++){const e=q*Math.PI/5-1.57,z=q%2?5:12;g.lineTo(X+Math.cos(e)*z,Y+Math.sin(e)*z);}g.fill();}}}
 /* 被關在墨泡泡裡的小夥伴 */
 if(pet){const u=cl((T-pet.t0)/380),x=mx()-(boss()?168:146),y=FOOT-218+9*Math.sin(T*.0032)-(1-eo(u))*330;pet.x=x;pet.y=y;const er=pet.s==='rub'?cl((T-pet.te)/620):0;drawPet(pet.t,x,y+46,94,{al:1-er,rot:.09*Math.sin(T*.004)});
  if(er>0){g.save();g.globalAlpha=1-Math.max(0,(T-pet.te-1000)/500);g.setLineDash([7,7]);g.strokeStyle='#7a7488';g.lineWidth=3;g.beginPath();g.ellipse(x,y,36,46,0,0,TAU);g.stroke();g.restore();if(er<1&&rr()<.4)crumb(x,y,1);if(T-pet.te>1500)pet=null;}
  else{const q=g.createRadialGradient(x-18,y-22,6,x,y,60);q.addColorStop(0,'rgba(255,255,255,.8)');q.addColorStop(.42,'rgba(214,206,240,.16)');q.addColorStop(.9,'rgba(90,70,130,.34)');q.addColorStop(1,'rgba(40,26,70,.7)');g.fillStyle=q;g.beginPath();g.arc(x,y,58,0,TAU);g.fill();}}
 /* 蘇寶 */
 const st=+pid[0],hs=HS[st],hi=im(A+'h'),X=hx(),Y=FOOT+4-hero.y;if(hero.y>0||hero.vy){hero.vy-=2600*dt;hero.y=Math.max(0,hero.y+hero.vy*dt);if(!hero.y)hero.vy=0;}
 if(fever&&!RM&&mode==='play'){const q=g.createRadialGradient(X,FOOT-90,20,X,FOOT-90,150);q.addColorStop(0,'rgba(255,190,60,.55)');q.addColorStop(1,'rgba(255,120,20,0)');g.fillStyle=q;g.fillRect(X-150,FOOT-240,300,300);if(rr()<.4)add('glow',X+pk([-1,1])*rnd(40,76),FOOT-rnd(0,30),rnd(-20,20),rnd(-200,-90),.6,{r:rnd(6,12),c:pk(['255,140,30','255,200,70','255,90,30'])});}
 shadow(X,60*(1-Math.min(.5,hero.y/300)),.32);if(st===0&&!RM){g.fillStyle='rgba(255,255,255,.92)';[[0,0,46],[-34,4,26],[34,4,28],[-14,-8,28],[18,-7,26]].forEach(a=>{g.beginPath();g.ellipse(X+a[0],Y+a[1]-4+3*Math.sin(T*.004),a[2],a[2]*.5,0,0,TAU);g.fill();});}
 const once=hero.a==='a'||hero.a==='h',cy=hero.a==='c'?26*Math.abs(Math.sin((T-hero.t)/528*Math.PI)):0;
 if(!cell(hi,frm(HF,hero,once),HC,X,Y-cy-(st===0?8:0),hs)){}
 if(hero.a==='r'&&rr()<.3)dust(X-40,1);
 if(ult)ult.front&&ult.front(dt);
 for(const a of arcs)drawArc(a);arcs=arcs.filter(a=>T<a.t+a.ms+380);
 if(big)drawBig();
 weather(dt);drawP(dt);
 const fgi=bgOf('g');if(ok(fgi)&&mode!=='')g.drawImage(fgi,-(cam*1.28)%(PW)*1,14,PW*1.0,HT);
 if(seal)drawSeal();
 if(flash>0){g.fillStyle='rgba(255,252,236,'+Math.min(.85,flash)+')';g.fillRect(-20,-20,VW+40,HT+40);flash-=dt*4.6;}
 if(red>0){const q=g.createRadialGradient(VW/2,HT/2,120,VW/2,HT/2,VW*.62);q.addColorStop(0,'rgba(120,0,10,0)');q.addColorStop(1,'rgba(150,0,14,'+Math.min(.55,red)+')');g.fillStyle=q;g.fillRect(-20,-20,VW+40,HT+40);red-=dt*1.1;}}
/* 毛筆一揮：粗細變化、飛白、金邊 */
function drawArc(a){const u=(T-a.t)/a.ms;if(u<0)return;const e=eo(u*1.05),fade=cl(1-(T-a.t-a.ms)/360),B=a.b,n=34,P=(t,k)=>{const q=1-t;return q*q*q*B[k]+3*q*q*t*B[k+2]+3*q*t*t*B[k+4]+t*t*t*B[k+6];};
 const body=(ex,c)=>{const L=[],R=[];for(let i=0;i<=n;i++){const t=e*i/n,x=P(t,0),y=P(t,1),dx=P(t+.01,0)-P(t-.01,0),dy=P(t+.01,1)-P(t-.01,1),l=Math.hypot(dx,dy)||1,w=a.w*Math.pow(Math.min(1,t/.3+.05),.6)*(1-Math.pow(Math.max(0,t-.45)/.55,2.2)*.9)+ex+Math.sin(i*1.7+a.p)*1.4;L.push([x-dy/l*w,y+dx/l*w]);R.unshift([x+dy/l*w,y-dx/l*w]);}g.fillStyle=c;g.beginPath();L.concat(R).forEach((q,i)=>i?g.lineTo(q[0],q[1]):g.moveTo(q[0],q[1]));g.closePath();g.fill();};
 g.save();g.globalAlpha=fade;body(7,'#ffcf3f');body(3,'#fff8dc');body(0,'#140e18');
 g.lineCap='round';for(let j=-3;j<=3;j++){const s=.42+((j*37%11)+11)%11*.02;if(e<s+.05)continue;g.strokeStyle='rgba(255,246,220,.75)';g.lineWidth=1.2+((j+4)%3)*.9;g.beginPath();for(let i=0;i<=8;i++){const t=s+(e-s)*i/8,y=P(t,1)+j*a.w*.24*(1-t*t*.6);i?g.lineTo(P(t,0)+j*1.5,y):g.moveTo(P(t,0)+j*1.5,y);}g.stroke();}
 g.restore();}
const arc=(b,w,ms,d)=>arcs.push({b,w:w||30,ms:ms||240,t:T+(d||0),p:rnd(0,6)});
/* 大字：小夥伴的字先寫得很大，再縮回去 */
function drawBig(){const d=T-big.t;if(d<0)return;if(d>1050){big=null;return;}const a=back(d/220),b=io((d-560)/420),s=(big.z||168)*(a*(1-b)+.2*b),x=VW*.5+(big.tx()-VW*.5)*b,y=Math.max(172,TOP+70)+(big.ty()-Math.max(172,TOP+70))*b;if(s<4)return;g.save();g.translate(x,y);g.rotate(-.06+(1-a)*.5);g.globalAlpha=1-cl((d-900)/150);g.font='700 '+s+'px '+KF;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 g.strokeStyle='#ffcf3f';g.lineWidth=s*.20;g.strokeText(big.s,0,0);g.strokeStyle='#fffaf0';g.lineWidth=s*.12;g.strokeText(big.s,0,0);g.fillStyle='#17100f';g.fillText(big.s,0,0);g.restore();}
/* 朱印 */
function drawSeal(){const d=T-seal.t;if(d<0)return;if(d>150&&!seal.hit){seal.hit=1;shake=12;FX.stamp();const x=VW*seal.x;for(let i=0;i<16;i++){const a=rnd(0,TAU);add('ink',x+Math.cos(a)*54,seal.y+Math.sin(a)*54,Math.cos(a)*rnd(80,260),Math.sin(a)*rnd(80,260),rnd(.3,.7),{r:rnd(3,8),c:'#c8281c',gy:300});}}
 const u=cl(d/150),s=3.2-2.2*u*u;g.save();g.translate(VW*seal.x,seal.y);g.rotate(-.12);g.scale(s,s);g.globalAlpha=Math.min(.96,u*1.2);const z=seal.z||62;g.fillStyle='#c8281c';g.beginPath();const c=9;g.moveTo(-z+c,-z);g.lineTo(z-c,-z+2);g.quadraticCurveTo(z,-z,z,-z+c);g.lineTo(z-1,z-c);g.quadraticCurveTo(z,z,z-c,z);g.lineTo(-z+c,z-1);g.quadraticCurveTo(-z,z,-z,z-c);g.lineTo(-z+1,-z+c);g.quadraticCurveTo(-z,-z,-z+c,-z);g.fill();g.strokeStyle='#fff3e6';g.lineWidth=3.5;g.strokeRect(-z+8,-z+8,z*2-16,z*2-16);
 g.fillStyle='#fff6ea';g.font='700 '+z*.86+'px '+KF;g.textAlign='center';g.textBaseline='middle';[...seal.s].forEach((c,i)=>g.fillText(c,(i<2?1:-1)*z*.41,(i%2?1:-1)*z*.40+2));g.globalAlpha=.55;g.fillStyle='#c8281c';for(let i=0;i<20;i++)g.fillRect(((i*53)%97/97-.5)*z*1.7,((i*31)%89/89-.5)*z*1.7,2.4,2);g.restore();}
/* ---------- 每一關自己的東西 ---------- */
let fdt=.016;const FN={crane:4,bird:4,birr:4,book:4,pcrane:4,eagle:4,koi:2,turtle:2,toad:3,quo:3};
const spr=(c,n,f,x,y,s,o)=>{const i=im(A+n+'.webp?v='+V);if(!ok(i))return;o=o||{};const k=FN[n]||1,w=i.naturalWidth/k,h=i.naturalHeight;c.save();if(o.al!=null)c.globalAlpha=Math.max(0,o.al);c.translate(x,y);if(o.rot)c.rotate(o.rot);c.scale(s*(o.sx==null?1:o.sx),s*(o.sy==null?1:o.sy));c.drawImage(i,f*w,0,w,h,-w*(o.ax==null?.5:o.ax),-h*(o.ay==null?.5:o.ay),w,h);c.restore();};
const flyer=(n,x,y,s,v,p)=>({x,y,s,v,p,draw(c,cx){this.x+=this.v*fdt;if(this.x>VW+200&&!this.once)this.x=-240;const i=im(A+n+'.webp?v='+V);if(!ok(i))return;const w=i.naturalWidth/4,h=i.naturalHeight,f=Math.floor(T/((n==='crane'?130:95)/Math.max(.8,this.v/60))+this.p)%4;c.drawImage(i,f*w,0,w,h,this.x,this.y+7*Math.sin(T*.002+this.p),w*this.s,h*this.s);}}),crane=(x,y,s,v,p)=>flyer('crane',x,y,s,v,p);
const AMB={crane:()=>[crane(VW*.15,52,.42,34,0),crane(VW*.02,92,.34,30,1.4),crane(VW*.34,30,.30,28,2.6),crane(VW*.7,70,.26,24,.8)],
 bird:()=>[flyer('bird',VW*.1,60,.34,58,0),flyer('birr',VW*.3,96,.30,50,1.4),flyer('bird',VW*.55,36,.26,44,2.6),flyer('birr',VW*.85,74,.28,52,.8)],
 pcrane:()=>[flyer('pcrane',VW*.12,44,.24,34,0),flyer('pcrane',VW*.45,84,.20,28,1.4),flyer('pcrane',VW*.78,34,.17,24,2.6)]};
/* 大招：課文裡的東西跑出來幫忙。回傳打中的時間 */
const ULT={toad(){const t0=T,x0=-200,x1=()=>mx()-6;let hit=0;const flock=RM?[]:[...Array(8)].map((_,i)=>Object.assign(crane(-260-i*74-(i%3)*30,24+(i*47)%150,.5+.1*(i%3),720,i),{once:1}));
  FX.croak();ult={back(){for(const c of flock)c.draw(g,0);},front(){const d=T-t0,i=im(A+'toad.webp?v='+V);if(!ok(i))return;const w=i.naturalWidth/3,h=i.naturalHeight,Q=(f,x,y,sx,sy)=>{g.save();g.translate(x,y);g.scale(sx,sy);g.drawImage(i,f*w,0,w,h,-w*.47,-h*.86,w,h);g.restore();};
   if(d<560){const u=d/560,x=x0+(x1()-x0)*u,y=FOOT-Math.sin(u*Math.PI*.93)*300;shadow(x,60+40*u,.3);Q(1,x,y+6,1.02,1.02);}
   else if(d<1500){if(!hit){hit=1;}const u=cl((d-560)/240),q=1-.26*Math.sin(u*Math.PI);Q(d<1050?2:0,x1(),FOOT+6-60*(1-cl((d-980)/160)),2-q,q);shadow(x1()-20,90,.2);}
   else{const u=(d-1500)/520;if(u>=1){ult=null;return;}Q(1,x1()+u*VW*.55,FOOT+6-Math.sin(u*Math.PI*.8)*300,1,1);}}};return 560;},
 /* 紙船：一道大浪推著一艘接一艘的紙船 */
 ships(){const t0=T,B=[[10,.86],[-120,.46],[-215,.60],[-320,.40],[-410,.52]];noise(.9,300,1400,.22);ult={front(){const d=T-t0,hx_=-160+(mx()+150)*eo(Math.min(1,d/560)*.8)/.992+Math.max(0,d-560)*.62;if(d>1750){ult=null;return;}const w=x=>FOOT+14-Math.max(0,118*Math.exp(-Math.pow((x-hx_)/150,2)))-46*cl((hx_+90-x)/160)*cl(1-(d-1200)/540)-8*Math.sin(x*.03-T*.012);
   B.forEach((b,i)=>{const x=hx_+b[0];spr(g,'pship',0,x,w(x)+8,b[1],{ay:.92,rot:.13*Math.sin(T*.012+i)});});
   for(const[c,o]of[['rgba(150,225,250,.55)',0],['rgba(60,160,215,.62)',18]]){g.fillStyle=c;g.beginPath();g.moveTo(-20,HT+20);for(let x=-20;x<=VW+20;x+=14){const y=w(x)+o;if(x>hx_+230)g.lineTo(x,HT+20);else g.lineTo(x,y);}g.lineTo(VW+20,HT+20);g.fill();}
   if(rr()<.8&&hx_<VW)add('ink',hx_+rnd(10,60),w(hx_)-rnd(0,20),rnd(60,260),rnd(-320,-120),.7,{r:rnd(4,9),c:pk(['#e8faff','#9adcf8','#fff']),gy:900});}};},
 /* 從天上掉下來的東西 */
 umb(){fall('umb',1.12,{ay:.34,spin:1,y:-62,stab:1});},seal(){fall('seal',1.05,{ay:.97,y:6,hard:1});},
 cage(){fall('cage',1.02,{ay:.97,y:12,hold:1});flock(['bird','birr'],12);},
 scroll(){fall('scroll',1.0,{ay:.97,y:8,unroll:1});},
 stone(){big={s:'喂',t:T,tx:()=>mx()-60,ty:()=>40,z:120};fall('stone',.98,{ay:.5,y:-112,hard:1,rot:2.2,far:1});},
 comet(){const t0=T,x1=mx(),y1=FOOT-90;noise(.5,2600,500,.16);ult={front(){const d=T-t0,u=d/560;if(u<1){const e=u*u,x=-60+(x1+60)*e,y=-140+(y1+140)*e;trail(x,y,'255,220,110');spr(g,'comet',0,x,y,.62+.3*u,{rot:u*7});}else{const v=(d-560)/620;if(v>=1){ult=null;return;}spr(g,'comet',0,x1+v*VW*.30,y1-Math.sin(v*Math.PI*.75)*250,.9*(1-v*.5),{rot:v*9,al:1.2-v*1.2});if(d-560<40)stars(x1,y1,14,'#ffe27a');}}};},
 /* 跳過來撲、滾過來、飛下來抓 */
 koi(){noise(.3,500,1500,.2);leap('koi',1.0,{fly:0,land:1,h:300,wet:1});},lion(){FX.croak();leap('lion',.98,{h:260,ay:.94,dust:1});},
 turtle(){const t0=T;noise(.55,260,700,.22);ult={front(){const d=T-t0,x1=mx()-70;let x,f=1,r=0,y=FOOT+8;if(d<560){const u=d/560;x=-200+(x1+200)*u;r=.05*Math.sin(T*.05);if(rr()<.7)dust(x-60,1);spr(g,'turtle',1,x,y,1,{ay:.95,sx:Math.cos(T*.024)>0?1:-1,rot:r});}else if(d<1500){const v=cl((d-560)/420);x=x1-120*eo(v);y-=Math.abs(Math.sin(v*Math.PI))*70;f=d<900?1:0;const q=f?1:1-.12*Math.sin(cl((d-900)/200)*Math.PI);shadow(x,90,.28);spr(g,'turtle',f,x,y,1,{ay:.95,sy:q,sx:2-q});}else{const v=(d-1500)/420;if(v>=1){ult=null;return;}spr(g,'turtle',0,x1-120,y+v*30,1,{ay:.95,al:1-v});}}};},
 snow(){const t0=T;noise(.7,200,500,.3);ult={front(){const d=T-t0,u=d/560,x=-130+(mx()+130)*u,s=.34+.62*Math.min(1,u);if(x>VW+220){ult=null;return;}shadow(x,110*s,.28);spr(g,'snow',0,x,FOOT+10-128*s,s,{rot:x/(125*s)});if(rr()<.8)add('dot',x-40*s,FOOT-rnd(0,40),rnd(-120,-20),rnd(-160,-30),.7,{r:rnd(4,10),c:'#fff',gy:500});}};},
 eagle(){swoop('eagle',1.0,60);tone(1500,.12,'sawtooth',.04);tone(1250,.3,'sawtooth',.04,.12);},pcrane(){swoop('pcrane',.95,70);flock(['pcrane'],9,.26);},
 /* 上下引號夾住，再補一個驚嘆號 */
 quote(){const t0=T;let c=0;ult={front(){const d=T-t0,x=mx(),e=back(d/300),o=d>1300?(d-1300)/360:0;if(o>=1){ult=null;return;}const a=1-o;if(d>280&&!c){c=1;shake=9;FX.land();}
   spr(g,'quo',0,x-104-(1-e)*VW*.8-o*160,FOOT-118,1,{al:a});spr(g,'quo',1,x+100+(1-e)*VW*.5+o*160,FOOT-118,1,{al:a});const u=cl((d-340)/220);if(d>340)spr(g,'quo',2,x,FOOT-40-(1-u*u)*460-o*200,1.05,{ay:.98,al:a,sy:d>560?1-.2*Math.sin(cl((d-560)/220)*Math.PI):1});}};},
 /* 書飛起來繞圈圈 */
 books(){const t0=T,n=RM?0:11;noise(.8,900,2600,.12);ult={front(){const d=T-t0;if(d>1700){ult=null;return;}const x=mx()-10,y=FOOT-130;for(let i=0;i<n;i++){const a=i/n*TAU+d*.0085,R=d<560?420-290*(d/560):130+(d>1000?Math.pow((d-1000)/160,2)*24:0),k=.5+.18*Math.sin(a);spr(g,'book',Math.floor(T/80+i)%4,x+Math.cos(a)*R,y+Math.sin(a)*R*.52-20,k+.12,{rot:.25*Math.sin(a),sx:Math.cos(a+1.57)>0?1:-1});}if(rr()<.6)add('twk',x+rnd(-140,140),y+rnd(-120,100),0,-30,.6,{r:rnd(8,16),c:'#fff2a0'});}};},
 /* 飯勺一敲 */
 ladle(){const t0=T;let h=0;noise(.4,500,1900,.14,.2);ult={front(){const d=T-t0,px=mx()+150,py=FOOT-318;let r,al=Math.min(1,d/120);if(d<340)r=1.45+.45*io(d/340);else if(d<560)r=1.9-1.9*Math.pow((d-340)/220,2);else{if(!h){h=1;tone(980,.5,'triangle',.16);tone(1470,.4,'triangle',.08);}r=.42*Math.sin(cl((d-560)/300)*Math.PI);if(d>1250){al=1-(d-1250)/320;if(al<=0){ult=null;return;}}}
   spr(g,'ladle',0,px,py,1.12,{ax:.80,ay:.08,rot:r,al});if(d>340&&d<560)for(let k=1;k<4;k++)spr(g,'ladle',0,px,py,1.12,{ax:.80,ay:.08,rot:r+.16*k,al:.22-.05*k});}};},
 /* 龍：頭帶著一節一節的身體，照同一條路游過去 */
 dragon(){dragon('d','255,190,80');},ink(){dragon('i','255,80,60');}};
const trail=(x,y,c)=>{if(RM)return;for(let i=0;i<2;i++)add('glow',x+rnd(-14,14),y+rnd(-14,14),rnd(-90,-20),rnd(-70,10),.6,{r:rnd(12,24),c});};
const flock=(ns,n,s)=>{if(RM)return;const fs=[...Array(n)].map((_,i)=>flyer(ns[i%ns.length],-160-i*62-(i%3)*30,20+(i*53)%170,(s||.42)+.1*(i%3),760,i)),u0=ult;fs.forEach(f=>f.once=1);u0.back=()=>{for(const f of fs)f.draw(g,0);};};
function fall(n,s,o){const t0=T;let h=0;noise(.5,o.hard?1800:900,300,.14);ult={front(){const d=T-t0,x=mx(),y1=FOOT+(o.y||0);if(d<560){const u=d/560,e=u*u;if(o.far){if(u<.35)return;const q=(u-.35)/.65;shadow(x,30+70*q,.12+.22*q);spr(g,n,0,x,y1-(1-q*q)*560,s*(.45+.55*q),{ay:o.ay,rot:(o.rot||0)*q});return;}
   shadow(x,40+60*u,.12+.2*u);if(o.unroll){g.save();g.beginPath();g.rect(0,-50,VW,60+(y1-10)*io(u));g.clip();spr(g,n,0,x,y1,s,{ay:o.ay});g.restore();return;}
   spr(g,n,0,x,y1-(1-e)*560,s,{ay:o.ay,sx:o.spin?.82+.18*Math.cos(T*.05):1,rot:o.spin?.16*Math.sin(T*.02):0});return;}
  if(!h){h=1;dust(x,14);if(o.hard)shake=22;}if(o.stab){g.save();g.beginPath();g.rect(0,-50,VW,FOOT+58);g.clip();}const b=cl((d-560)/260),q=1-(o.hard?.14:.10)*Math.sin(b*Math.PI),out=(d-1240)/320;if(out>=1){ult=null;return;}
  if(out>0)spr(g,n,0,x,y1-(o.unroll?out*520:60*out),s*(o.unroll?1:1+.35*out),{ay:o.ay,rot:o.far?o.rot:0,al:o.unroll?1:1-out});else spr(g,n,0,x,y1,s,{ay:o.ay,sy:q,sx:2-q,rot:o.far?o.rot:o.spin?.10*Math.sin(d*.02)*(1-b):0});if(o.stab)g.restore();if(out>0&&rr()<.8)add('twk',x+rnd(-90,90),y1-rnd(20,220),0,-40,.5,{r:rnd(10,20),c:'#fff6b0'});}};}
function leap(n,s,o){const t0=T,x0=-200;let h=0;ult={front(){const d=T-t0,x1=mx()-24,ay=o.ay||.6;if(d<560){const u=d/560,x=x0+(x1-x0)*u,y=FOOT-Math.sin(u*Math.PI*.96)*(o.h||280)-(o.wet?60:0),a=(u-.5)*1.1;shadow(x,60,.24);spr(g,n,o.fly||0,x,y,s,{rot:o.wet?a:a*.5,ay});if(o.wet&&rr()<.9)add('ink',x-60,y+20,rnd(-120,20),rnd(-60,120),.6,{r:rnd(4,9),c:pk(['#e8faff','#9ae0f0']),gy:700});return;}
  if(!h){h=1;dust(x1,12);if(o.wet)for(let i=0;i<22;i++)add('ink',x1+rnd(-50,50),FOOT-20,rnd(-260,260),rnd(-420,-120),.8,{r:rnd(5,11),c:pk(['#e8faff','#9ae0f0','#fff']),gy:1000});}
  if(d<1450){const b=cl((d-560)/240),q=1-.2*Math.sin(b*Math.PI);shadow(x1-10,86,.24);spr(g,n,o.wet?(Math.floor(d/110)%2):0,x1,FOOT+(o.wet?-46:8)-(o.wet?Math.abs(Math.sin(d*.009))*40:0),s,{ay,sy:q,sx:2-q,rot:o.wet?.12*Math.sin(d*.02):0});return;}
  const u=(d-1450)/500;if(u>=1){ult=null;return;}spr(g,n,o.fly||0,x1+u*VW*.55,FOOT-(o.wet?46:0)-Math.sin(u*Math.PI*.85)*300,s,{ay,rot:-.5+u*1.2});}};}
function swoop(n,s,up){const t0=T;ult={front(){const d=T-t0,u=d/560,x1=mx()-20,y1=FOOT-150;let x,y,r;if(u<1){x=-220+(x1+220)*u;y=-60+(y1+60)*Math.sin(u*Math.PI/2);r=.7*(1-u);}else{const v=(d-560)/640;if(v>=1.15){ult=null;return;}x=x1+v*VW*.7;y=y1-v*v*330;r=-.6*Math.min(1,v*2);}shadow(x,60,.2);spr(g,n,Math.floor(T/(u<.8?200:70))%4,x,y,s,{rot:r});if(rr()<.6)add('twk',x-60,y+rnd(-30,30),rnd(-80,0),rnd(-20,40),.5,{r:rnd(8,15),c:'#fff6c8'});}};}
function dragon(k,c){const t0=T,N=RM?0:12,P=t=>{const x=-260+t*(mx()+240)/560,o=t-560;return o<0?[x,170+110*Math.sin(t*.0088+.4)+(t/560)*40]:o<620?[mx()-20+150*Math.sin(o/620*TAU),FOOT-160+130*Math.cos(o/620*TAU)-130+20]:[mx()-20+(o-620)*.95,FOOT-160-(o-620)*.34+20*Math.sin(o*.012)];},at_=t=>{const a=P(t),b=P(t+16);return [a[0],a[1],Math.atan2(b[1]-a[1],b[0]-a[0])];};
 [220,277,330,440].forEach((f,i)=>tone(f,.4,'sawtooth',.035,i*.07));noise(1.1,180,900,.22);ult={front(){const d=T-t0;if(d>2300){ult=null;return;}for(let i=N;i>0;i--){const q=at_(d-48-i*35),e=i===N;spr(g,k+(e?'tail':'seg'),0,q[0],q[1],e?.82:.86-.018*i,{rot:q[2],ax:e?.72:.5,ay:.56,sy:Math.cos(q[2])<0?-1:1});}const q=at_(d);spr(g,k+'head',0,q[0],q[1],.80,{rot:q[2],ax:.36,ay:.55,sy:Math.cos(q[2])<0?-1:1});trail(q[0],q[1],c);}};}
function step(d0){fdt=d0;if(stop>0){stop-=d0;fdt=0;}else T+=d0*1000;for(let i=0;i<evs.length;i++)if(evs[i]&&evs[i].t<=T){const f=evs[i].f;evs[i]=null;f();}evs=evs.filter(Boolean);const c0=cam;cam=camA+(camB-camA)*io((T-camT)/camD);if(full&&Math.abs(c0-cam)>1&&mode!=='end')full=false;runStrokes();
 draw(fdt);}
function win(t,sp,last){act(hero,'i');let H=430;
 if(sp&&ULT[W[sc].ult]){at(140,()=>{ULT[W[sc].ult]();});at(300,()=>act(hero,'a'));H=700;}else at(150,()=>{act(hero,'a');slide(hero,WW*.10,260);FX.brush();});
 at(H-60,()=>{const x=hx(),m=mx();arc(sp?[x+40,FOOT-150,x+120,-40,m+30,-20,m+70,FOOT-60]:[x+20,FOOT-250,x+150,FOOT-420,m+60,FOOT-330,m+36,FOOT-10],sp?36:32,210);});
 at(H,()=>{act(mon,'h');if(sp)mon.sq=T;FX.hit();stop=RM?0:.075;shake=sp?18:12;flash=.34;lines=RM?0:.9;const x=mx()-10,y=FOOT-120;splat(x,y,sp?26:18);stars(x,y,sp?16:10);add('ring',x,y,0,0,.5,{r:16,c:'#ffe27a',R:sp?230:170});
  sweep(cam-60,cam+VW+110,620,60);FX.paint();if(pet){pet.pop=1;const p={t,x:pet.x,y:FOOT-pet.y,v:-260};stars(pet.x,pet.y,8,'#fff6b0');add('ring',pet.x,pet.y,0,0,.4,{r:9,c:'#fff',R:80});FX.free();pet=null;par.unshift(p);if(par.length>4)par.pop();big={s:PCH[t],t:T+60,tx:()=>p.x,ty:()=>FOOT-70-(p.y||0)};}});
 at(H+(sp?520:300),()=>{if(boss()&&!last){act(mon,'d');at(700,()=>act(mon,'i'));}else{act(mon,'h');mon.fly=T;if(mode==='play')noise(.3,600,2600,.12);}});
 at(H+260,()=>{slide(hero,0,320);act(hero,'c');cheer=true;if(sp){confettiIn(26);}});}
const confettiIn=n=>{for(let i=0;i<n;i++)add('conf',rnd(0,VW),rnd(-60,-10),rnd(-40,40),rnd(90,190),3.4,{r:rnd(5,9),c:pk(PAL)});};
function lose(t){const X=mx();act(mon,'k');cheer=false;fever=0;at(170,()=>slide(mon,-WW*.24,190));at(330,()=>{FX.rub();shake=9;red=.5;act(hero,'h');slide(hero,-WW*.055,240);const x=hx(),y=FOOT-230;for(const s of[-1,1])add('half',x+s*3,y,s*70,-120,1.1,{r:26,s,gy:420});
  const c=cam+VW*.50;stroke([[c+90,90],[c-70,150],[c+80,210],[c-90,270],[c+70,330]],420,58,true);stroke([[c+230,60],[c+140,200],[c+260,320]],420,60,true,60);crumb(mx()-90,FOOT-110,14);});
 at(430,()=>act(mon,'k'));at(520,()=>{crumb(mx()-90,FOOT-80,10);if(pet){pet.s='rub';pet.te=T;}});at(880,()=>{slide(mon,0,320);act(hero,'s');slide(hero,0,500);});at(1180,()=>act(mon,'l'));}

/* ---------- 刷題庫的接法：國語 ---------- */
const CFG={
 g57:{s:0,m:0,n:'斗笠橡皮怪'},g58:{s:8,m:2,n:'星月橡皮怪'},g59:{s:4,m:3,n:'火角橡皮怪'},g5a:{s:12,m:5,n:'浪花橡皮怪'},g5b:{s:7,m:4,n:'莓果橡皮怪'},g5c:{s:1,m:1,n:'橘子橡皮怪'},
 g67:{s:9,m:4,n:'莓果橡皮怪'},g68:{s:10,m:3,n:'火角橡皮怪'},g69:{s:16,m:2,n:'星月橡皮怪'},g6a:{s:13,m:5,n:'冰霜橡皮怪'},g6b:{s:6,m:0,n:'斗笠橡皮怪'},g6c:{s:15,m:1,n:'橘子橡皮怪'},
 gx:{s:18,m:6,n:'墨魔王',done:'墨魔王被擦掉了！'}};
for(const d in CFG)CFG[d].sky=W[CFG[d].s].sky;
let tk=0;const flush=()=>{for(let k=0;k<4&&evs.length;k++){const e=evs;evs=[];e.forEach(x=>x&&x.f());}evs=[];};
function use(d){flush();const c=CFG[d];sc=c.s;mnk=c.m;pt=[];strokes=[];arcs=[];big=ult=seal=pet=null;gold=false;fever=0;cheer=false;red=flash=shake=0;hero=newH();mon=newM();cam=camA=camB=0;mode='play';acc={};amb=RM?[]:(AMB[W[sc].amb]||(()=>[]))();wipe0();
 for(let i=0;i<7;i++)dab(XP(0)+WW*(-.1+i*.085),HT*(i%2?.3:.72),150);dab(XP(.12),HT*.5,190);dab(XP(.27),HT*.62,150);dab(XP(.25),HT*.2,120);if(XP(0)>60)stroke([[-60,HT*.3],[XP(.2),HT*.4],[-60,HT*.8]],1,190,false);}
const drop=ms=>{mon=newM();at(ms,()=>{mon.on=true;mon.fall=T;act(mon,'i');});};
function ask_(a,first){if(!first)flush();const to=Math.round((a.p||0)*Math.min(PW-VW,2300));gold=!!a.gold;fever=a.combo>=2?1:0;cheer=false;pet=null;big=null;const t=tk=(tk+1+Math.floor(rr()*3))%PCH.length;let wait=first?520:120;
 if(first){cam=camA=camB=0;hero.x=hero.xa=-WW*.45;slide(hero,0,620);act(hero,'r');at(620,()=>act(hero,'i'));}
 else if(Math.abs(to-camB)>8){panTo(to,820);act(hero,'r');slide(hero,0,300);at(820,()=>{if(hero.a==='r')act(hero,'i');});wait=640;}else{act(hero,'i');slide(hero,0,200);}
 if(!(boss()&&mon.on&&!mon.fly))drop(wait);else act(mon,'i');at(wait+240,()=>{pet={t,t0:T,s:'in'};});}
function end_(p){flush();pt=[];mode='end';
 if(p){const s=[...new Set(par.map(q=>q.t).concat([1,4,7,10]))].slice(0,4);par=s.map(t=>({t}));fillAll();cam=camA=camB=0;camT=T;mon=newM();hero.x=hero.xa=hero.xb=-WW*.4;slide(hero,WW*.16,700);act(hero,'r');panTo(PW,2700);flash=.5;
  for(let k=0;k<7;k++)at(200+k*380,()=>stars(rnd(VW*.3,VW),rnd(TOP+30,TOP+160),7));at(2700,()=>{act(hero,'c');cheer=true;confettiIn(46);FX.free();});at(2950,()=>{seal={s:'妙筆生花',t:T,x:.82,y:Math.max(150,TOP+110)};});for(let k=1;k<9;k++)at(2950+k*900,()=>confettiIn(12));}
 else{par=[];fillAll();hero.x=hero.xa=hero.xb=0;act(hero,'s');mon.on=true;act(mon,'l');FX.rub();const c=cam+VW*.5;[[-.1,.2],[.2,.6]].forEach((q,i)=>stroke([[c+q[0]*WW,60],[c+q[0]*WW-60,200],[c+q[0]*WW+70,330]],700,64,true,i*200));at(100,()=>crumb(mx()-100,FOOT-90,14));}}
const bg=(f,c,n,r,m,w,h)=>'background:url('+BASE+f+'.webp) '+c/(n-1)*100+'% '+r/(m-1)*100+'%/'+n*100+'% '+m*100+'% no-repeat;aspect-ratio:'+w+'/'+h;
hook('國',{k:'guo',cfg:CFG,plan:{5:{7:'g57',8:'g58',9:'g59',10:'g5a',11:'g5b',12:'g5c'},6:{7:'g67',8:'g68',9:'g69',10:'g6a',11:'g6b',12:'g6c'},x:'gx'},core:['guo/h'],
 need:d=>['m','f','i','g'].map(k=>'guo/w'+CFG[d].s+k).concat('guo/e'+CFG[d].m),more:d=>(W[CFG[d].s].fx||[]).map(f=>A+f).concat([...PCH].flatMap(c=>[petIm,petIm]).length?[...PCH].flatMap(c=>['guo/p'+CHS.indexOf(c),'guo/r'+CHS.indexOf(c)]):[]),
 use,ask:ask_,win(b,combo,fin,end){const t=pet?pet.t:tk;orb(b,hx()+20,FOOT-120,'#ffd24a');win(t,fin||combo>=3&&combo%3===0,fin||end);},lose(){lose(pet?pet.t:tk);},end:end_,start(){par=[];tk=Math.floor(rr()*12);},
 still(k){evs=[];strokes=[];arcs=[];pt=[];big=ult=pet=seal=null;flash=red=shake=lines=0;fillAll();cam=camB=k==='win'?PW-VW:cam;hero.x=hero.xa=hero.xb=0;mon.x=mon.xa=mon.xb=0;mon.fall=mon.fly=mon.sq=0;mon.on=k!=='win';act(hero,{ask:'i',ok:'c',no:'s',win:'c',lose:'s'}[k]);act(mon,{ok:'d',no:'l',lose:'l'}[k]||'i');if(k==='win')par=[1,4,7].map(t=>({t}));},
 step,draw:()=>draw(0),calm:()=>!evs.length&&!strokes.length&&!ult&&shake<=0&&Math.abs(cam-camB)<1,
 vars:d=>({a:W[CFG[d].s].sky[0],b:W[CFG[d].s].sky[1]}),hi:d=>CFG[d].n+' 出現了！',face:d=>'<span class="b" style="'+bg('guo/e'+CFG[d].m,0,8,0,3,364,330)+'"></span>',badge:d=>'<i style="'+bg('guo/e'+CFG[d].m,0,8,2,3,364,330)+'"></i>'+CFG[d].n,
 snd:{door(){noise(.5,900,3000,.16);FX.stamp();},open(){FX.brush();}},txt:{win:'妙筆生花！',lose:'墨水用完了…'},dbg:()=>({hero:hero.a,mon:mon.a,on:mon.on,evs:evs.length,par:par.length,full,ult:!!ult,sc})});

})();
