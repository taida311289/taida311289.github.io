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

const eye=(x,k,lx)=>'<g class="ey"><ellipse cx="'+x+'" cy="0" rx="'+5*k+'" ry="'+5.8*k+'" fill="#2a1a2e"/><ellipse cx="'+x+'" cy="'+1.9*k+'" rx="'+3.3*k+'" ry="'+2.9*k+'" fill="#7a4a6e" opacity=".75"/><circle cx="'+(x+(lx||1.5))+'" cy="'+-2.1*k+'" r="'+1.9*k+'" fill="#fff"/><circle cx="'+(x-1.7)+'" cy="'+2.4*k+'" r="'+.9*k+'" fill="#fff" opacity=".9"/></g>';
const chk='<ellipse cx="-16.5" cy="7.5" rx="4" ry="2.6" fill="#ff7d92" opacity=".6"/><ellipse cx="16.5" cy="7.5" rx="4" ry="2.6" fill="#ff7d92" opacity=".6"/>',ln=(d,w)=>'<path d="'+d+'" fill="none" stroke="#2a1a2e" stroke-width="'+(w||2.6)+'" stroke-linecap="round"/>';
const FACES={
 idle:chk+eye(-9.2,1)+eye(9.2,1)+'<path d="M-4.6 7.4 Q0 9 4.6 7.4 Q3.6 13.4 0 13.4 Q-3.6 13.4 -4.6 7.4Z" fill="#7a1f2e"/><path d="M-2.7 11.5 Q0 9.8 2.7 11.5 Q1.6 13.4 0 13.4 Q-1.6 13.4 -2.7 11.5Z" fill="#ff7a86"/>',
 happy:chk+ln('M-14 1.5 Q-9.2 -7 -4.4 1.5 M4.4 1.5 Q9.2 -7 14 1.5',3)+'<path d="M-7.5 5.6 Q0 8 7.5 5.6 Q6.2 16.4 0 16.4 Q-6.2 16.4 -7.5 5.6Z" fill="#7a1f2e"/><path d="M-4.4 13 Q0 9.6 4.4 13 Q2.8 16.4 0 16.4 Q-2.8 16.4 -4.4 13Z" fill="#ff7a86"/>',
 panic:'<circle cx="-9" cy="0" r="7" fill="#fff"/><circle cx="9" cy="0" r="7" fill="#fff"/><circle cx="-8" cy=".8" r="2.6" fill="#2a1a2e"/><circle cx="10" cy=".8" r="2.6" fill="#2a1a2e"/>'+ln('M-7 13.5 Q-3.6 9.4 0 13.5 Q3.6 17.4 7 13.5'),
 sad:chk+eye(-9.2,.9)+eye(9.2,.9)+ln('M-15 -7.5 L-6 -10 M15 -7.5 L6 -10',2.2)+ln('M-5.4 13.4 Q0 8 5.4 13.4')+'<path d="M-13.5 6 q3.8 8.5 0 10.6 q-4.6 -2.1 0 -10.6z" fill="#5cc8ff"/>'};
const PETS=[["9_16", 44, 58], ["9_18", 64, 60], ["9_19", 42, 64], ["9_20", 50, 38], ["8_10", 50, 68], ["7_6", 50, 70], ["7_7", 50, 56], ["7_18", 44, 36], ["9_10", 80, 60], ["7_5", 72, 56], ["7_13", 50, 52]];
/* 每一關：背景[亮,中,暗]、三個觀念各自的飛行小東西、武器[種類,顏色,第二色]、關主名字、進關倍率文字 */
const W=[
 [['#f3d8ff','#7a55d8','#24125c'],['spark','dots','star'],['zap','#ffe14d','#fff'],'短路橡皮怪','飛進神經森林'],
 [['#fff0d8','#ff9ab8','#8a2f5e'],['mol','dots','bub'],['flask','#5fe0c0','#ffe14d'],'失控橡皮怪','飛進激素工廠'],
 [['#fffbd0','#9fe07a','#2f7a4a'],['leaf','petal','fly'],['leaf','#8fdc4e','#fff27a'],'大嘴橡皮怪','縮小到草叢裡'],
 [['#fff3c8','#ffb27a','#a8483a'],['ember','snow','drop'],['ice','#8fe0ff','#fff'],'發燒橡皮怪','飛進皮膚底下'],
 [['#f4ffff','#ffb0bc','#a84560'],['bub','wind','dots'],['water','#8fe8ff','#fff'],'鼻涕橡皮怪','飛進肺泡花園'],
 [['#ffe8c8','#f0585c','#7a0f24'],['cell','sugar','cell'],['star','#ff8ac4','#ffe14d'],'甜甜圈橡皮怪','飛進血管裡'],
 [['#dffaff','#e8848a','#6a2338'],['drop','bub','drop'],['water','#4fc0ff','#ffe08a'],'結石橡皮怪','飛進腎臟隧道'],
 [['#fff8dc','#ffcf9a','#5a86b8'],['ember','snow','dots'],['ice','#8fe0ff','#fff'],'爆表橡皮怪','飛進溫度計王國'],
 [['#fff0b8','#ffa04a','#7a2a1a'],['ember','bub','ember'],['water','#6fd0ff','#fff'],'火苗橡皮怪','飛進酒精燈實驗室'],
 [['#ffffff','#a8e4ff','#2f6fb0'],['snow','drop','wind'],['fire','#ff8a2a','#ffe14d'],'冰棒橡皮怪','飛進冰洞'],
 [['#ffe8a0','#e8743a','#3a1a1e'],['ember','spark','ember'],['ice','#8fe0ff','#fff'],'鍋爐橡皮怪','飛進熔爐工廠'],
 [['#fffbe0','#8fd4ff','#3f8fe0'],['wind','dots','star'],['star','#ffe14d','#fff'],'雷雲橡皮怪','飛上熱氣球天空'],
 [['#e8fcff','#6f9ae8','#1c2f6a'],['star','dots','spark'],['zap','#8ff0ff','#fff'],'寶石橡皮怪','飛進元素礦洞'],
 [['#d8f4ff','#4a6ae0','#0e1648'],['mol','spark','dots'],['zap','#8ff0ff','#ffe14d'],'電子橡皮怪','縮小到原子裡'],
 [['#e8fff4','#4fc8e8','#0f4a8a'],['bub','drop','bub'],['water','#bff4ff','#fff'],'章魚橡皮怪','潛進海底'],
 [['#fff6cc','#ffc87a','#4f9fd8'],['sand','drop','leaf'],['water','#6fd0ff','#fff'],'峽谷橡皮怪','飛進大峽谷'],
 [['#ffeaff','#a07ae8','#2a1a50'],['ember','sand','star'],['star','#ffe14d','#ff9ad0'],'礦石橡皮怪','飛進水晶洞'],
 [['#ffe89a','#ff6a2a','#2a0c12'],['ember','sand','ember'],['ice','#8fe0ff','#fff'],'岩漿橡皮怪','鑽進地球裡面'],
 [['#fff0c0','#d8965a','#4a2618'],['sand','sand','dots'],['star','#ffe14d','#fff'],'化石橡皮怪','鑽進地層裡'],
 [['#e0d0ff','#4a3aa8','#0a0828'],['star','star','spark'],['beam','#8ff0c0','#fff'],'飛碟橡皮怪','飛向宇宙'],
 [['#fff4c8','#5a5ac0','#0c0f34'],['star','dots','bub'],['beam','#ffe9a0','#fff'],'睡帽橡皮怪','飛到月球'],
 [['#ffc0f0','#7a2fc0','#12062e'],['ember','paper','spark'],['zap','#ffe14d','#ff8ad0'],'期末魔王','闖進魔王的老巢'],
 [['#fff6d0','#ffca7a','#7a4a5a'],['fly','star','paper'],['star','#8ff0c0','#ffe14d'],'偷書橡皮怪','飛進記憶圖書館']];
const bk=x=>{x=cl(x)-1;return x*x*(2.7*x+1.7)+1;},sin=Math.sin,cos=Math.cos;
const im=u=>u.slice(0,5)==='data:'?uri(u):ld(u),px=n=>ld('zi/'+n);
/* ---------- 聲音：引擎、發射、命中、警報 ---------- */
const FXS={warp:()=>{noise(.7,300,2600,.13);noise(.5,2400,400,.08,.35);},shot:()=>{noise(.16,900,3200,.16);tone(620,.12,'square',.04);tone(980,.10,'square',.03,.04);},hit:()=>{noise(.22,1600,220,.30);tone(140,.18,'triangle',.20);},pop:()=>[660,990,1320].forEach((f,i)=>tone(f,.10,'sine',.09,i*.045)),alarm:()=>[0,1,2].forEach(i=>tone(i%2?420:560,.13,'square',.04,i*.15)),roar:()=>{noise(.32,340,90,.24);tone(98,.26,'sawtooth',.06);},beam:()=>{noise(.6,600,4200,.18);[392,523,659,784].forEach((f,i)=>tone(f,.35,'sawtooth',.035,i*.05));},up:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,'triangle',.08,i*.07)),gift:()=>{noise(.2,300,1500,.12);[784,988,1319].forEach((f,i)=>tone(f,.25,'sine',.09,.12+i*.08));},zoom:()=>[0,1,2].forEach(i=>{tone(330*Math.pow(1.5,i),.16,'triangle',.07,i*.2);noise(.12,800,2400,.06,i*.2);})};
/* ---------- 舞台 ---------- */
let T=0,mode='',sc=0,fxi=0,shake=0,flash=0,red=0,evs=[],pt=[],par=[],sp3=[],lay=[],vel=.16,warp=0,ship,mon,pet,shots=[],beam=0,gold=false,cheer=false,slow=0,haze=null,hzk=-1,goo=0,smoke=0;
const VX=()=>XP(.575),VY=206,SX=()=>XP(.25),MX=()=>XP(.755);
const ship0=()=>({a:'fly',t:T,x:0,y:0,r:0,xa:0,xb:0,xt:0,xd:1,sp:0,k:1}),mon0=()=>({a:'idle',t:T,on:false,x:0,xa:0,xb:0,xt:0,xd:1,inT:0,out:0,fast:false,y:0});
ship=ship0();mon=mon0();
const at=(ms,f)=>evs.push({t:T+ms,f}),slide=(o,to,ms)=>{o.xa=o.x;o.xb=to;o.xt=T;o.xd=ms;},act=(o,a)=>{o.a=a;o.t=T;};
const sx=()=>SX()+ship.x,sy=()=>238+ship.y+9*sin(T*.0021),mx=()=>MX()+mon.x,my=()=>212+mon.y+8*sin(T*.0026+1);
/* 立體景片：7 片循環，一直往前飛 */
const NL7=7,GAP=.44,Z0=.30;
function newLay(){lay=[];for(let i=0;i<NL7;i++)lay.push({z:Z0+(i+.5)*GAP,v:i%4,f:rr()<.5?-1:1,r:rnd(-.05,.05),s:rnd(0,6)});}
function drift(dz){for(const l of lay){l.z-=dz;if(l.z<Z0){l.z+=NL7*GAP;l.v=(l.v+3)%4;l.f=rr()<.5?-1:1;l.r=rnd(-.05,.05);}}for(const p of sp3){p.z-=dz*1.15;}}
/* 遠近小東西 */
const N3={spark:34,dots:46,star:52,mol:16,bub:30,leaf:26,petal:30,fly:24,ember:46,snow:60,drop:26,wind:26,cell:20,sugar:18,sand:52,paper:12};
const CF=['#ff6a5a','#ffcf3a','#4fc0ff','#7fdc5a','#b98bff','#ff8fc8'];
function new3(z){const a=rnd(0,TAU),r=rnd(60,520);return {x:cos(a)*r*1.35,y:sin(a)*r*.75,z:z||rnd(2.4,3.2),a:rnd(0,6),w:rnd(-3,3),s:rnd(.7,1.3),c:pk(CF)};}
function set3(){const n=RM?12:N3[W[sc][1][fxi]]||30;while(sp3.length<n)sp3.push(new3(rnd(.3,3.1)));sp3.length=n;}
function draw3(dt,front){const k=W[sc][1][fxi],X=VX(),st=Math.min(1,Math.max(0,(vel-.5)*.9));
 for(const p of sp3){if(front?p.z>=1:p.z<1)continue;if(p.z<.22){Object.assign(p,new3());continue;}
  p.a+=p.w*dt;const s=1/p.z,x=X+p.x*s,y=VY+p.y*s+(k==='bub'||k==='ember'?-((T*.02*p.s)%60)*s:k==='snow'||k==='petal'||k==='leaf'?((T*.02*p.s)%60)*s:0);if(x<-90||x>VW+90||y<-90||y>HT+90){Object.assign(p,new3());continue;}
  const q=p.s*s,al=Math.min(1,(3.2-p.z)*1.3)*(s>2.6?.45:1);if(al<=0)continue;g.globalAlpha=al;
  if(st>.05&&k!=='cell'){g.strokeStyle='rgba(255,255,255,'+(.55*st)+')';g.lineWidth=1.4*q;g.beginPath();g.moveTo(x,y);g.lineTo(x-p.x*s*.20*st,y-p.y*s*.20*st);g.stroke();}
  switch(k){
   case'spark':{g.strokeStyle='#fff6a8';g.lineWidth=1.7*q;g.beginPath();const l=9*q,b=(Math.floor(T/70)+(p.s*9|0))%3;g.moveTo(x-l,y);g.lineTo(x-l*.2,y+(b-1)*l*.7);g.lineTo(x+l*.2,y-(b-1)*l*.6);g.lineTo(x+l,y);g.stroke();dot(x,y,8*q,'rgba(255,240,140,.8)','rgba(255,240,140,0)');break;}
   case'dots':dot(x,y,6.5*q,'rgba(255,255,255,.95)','rgba(255,255,255,0)');break;
   case'star':twk(x,y,7.5*q*(.7+.3*sin(T*.006+p.s*20)),p.s>1.15?'#ffe98a':'#fff');break;
   case'fly':dot(x,y,9*q*(.6+.4*sin(T*.005+p.s*30)),'rgba(255,240,120,.95)','rgba(200,255,90,0)');break;
   case'ember':dot(x,y,6*q,p.s>1?'rgba(255,220,110,.95)':'rgba(255,130,50,.95)','rgba(255,90,20,0)');break;
   case'snow':g.fillStyle='#fff';g.beginPath();g.arc(x+6*sin(T*.002+p.s*9),y,2.9*q,0,TAU);g.fill();break;
   case'sand':g.fillStyle=p.s>1?'#ffe7b0':'#d9a868';g.beginPath();g.arc(x,y,2.6*q,0,TAU);g.fill();break;
   case'bub':bub(x,y,6.5*q);break;
   case'drop':g.fillStyle='#8fdcff';g.beginPath();g.arc(x,y,4.2*q,0,TAU);g.moveTo(x-4*q,y-1.2*q);g.lineTo(x,y-10*q);g.lineTo(x+4*q,y-1.2*q);g.fill();g.fillStyle='rgba(255,255,255,.85)';g.beginPath();g.arc(x-1.4*q,y-.5*q,1.3*q,0,TAU);g.fill();break;
   case'wind':g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=1.8*q;g.lineCap='round';g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+12*q*Math.sign(p.x),y-5*q,x+24*q*Math.sign(p.x),y);g.stroke();break;
   case'leaf':case'petal':g.save();g.translate(x,y);g.rotate(p.a);g.scale(1,.35+.65*Math.abs(sin(p.a*.8)));g.fillStyle=k==='leaf'?(p.s>1?'#a8e85a':'#5fc04a'):(p.s>1?'#ffb3d2':'#fff0f6');g.beginPath();g.ellipse(0,0,8*q,4*q,0,0,TAU);g.fill();g.restore();break;
   case'cell':g.save();g.translate(x,y);g.rotate(p.a*.5);g.scale(1,.45+.5*Math.abs(cos(p.a*.6)));g.fillStyle='#d9283a';g.beginPath();g.arc(0,0,13*q,0,TAU);g.fill();g.fillStyle='#ff6a6a';g.beginPath();g.arc(-1.5*q,-2*q,10*q,0,TAU);g.fill();g.fillStyle='#c01e34';g.beginPath();g.arc(0,0,5.5*q,0,TAU);g.fill();g.restore();break;
   case'sugar':{const l=8*q;g.save();g.translate(x,y);g.rotate(p.a*.4);g.fillStyle='#fff';g.fillRect(-l,-l,l*2,l*2);g.fillStyle='rgba(255,170,200,.45)';g.fillRect(-l,l*.35,l*2,l*.65);g.restore();break;}
   case'mol':{const l=9*q;g.save();g.translate(x,y);g.rotate(p.a*.4);g.strokeStyle='#fff';g.lineWidth=2.2*q;g.beginPath();for(let i=0;i<7;i++)g.lineTo(l*cos(i*TAU/6),l*sin(i*TAU/6));g.stroke();for(let i=0;i<6;i++){g.fillStyle=i%2?'#ffe14d':p.c;g.beginPath();g.arc(l*cos(i*TAU/6),l*sin(i*TAU/6),3*q,0,TAU);g.fill();}g.restore();break;}
   case'paper':g.save();g.translate(x,y);g.rotate(sin(p.a*.6));g.scale(1,.5+.5*Math.abs(cos(p.a*.5)));g.fillStyle='#fffdf4';g.fillRect(-9*q,-12*q,18*q,24*q);g.fillStyle='#ff6a7a';for(let i=0;i<3;i++)g.fillRect(-6*q,(-8+i*6)*q,12*q,1.6*q);g.restore();break;}}
 g.globalAlpha=1;}
/* ---------- 小畫具 ---------- */
function dot(x,y,r,c0,c1){if(!(r>0))return;const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);}
function twk(x,y,r,c,rot,n){n=n||4;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,d=i%2?r*(n===5?.46:.24):r;g.lineTo(cos(a)*d,sin(a)*d);}g.closePath();g.fill();g.restore();}
function bub(x,y,r){g.fillStyle='rgba(220,248,255,.22)';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=Math.max(1,r*.12);g.stroke();g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.arc(x-r*.36,y-r*.38,r*.2,0,TAU);g.fill();}
/* 平面粒子：爆開、煙、彩帶 */
function add(k,x,y,vx,vy,l,o){if(pt.length<(RM?40:240))pt.push(Object.assign({k,x,y,vx,vy,l,l0:l,r:4,c:'#fff',a:rnd(0,6),w:rnd(-6,6),gy:0},o));}
function boom(x,y,n,c,c2){for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(110,480);add('star',x,y,cos(a)*v,sin(a)*v-60,rnd(.4,.95),{r:rnd(8,18),c:pk([c,c2,'#fff']),gy:420});add('blob',x,y,cos(a+1)*v*.8,sin(a+1)*v*.7-80,rnd(.5,1),{r:rnd(5,13),c:pk([c,c2,'#f4f4fa']),gy:760});}}
function drawP(dt){pt=pt.filter(p=>(p.l-=dt)>0&&p.y<HT+70);for(const p of pt){p.vy+=p.gy*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;const u=p.l/p.l0,f=Math.min(1,u*2.4),x=p.x,y=p.y,r=p.r;g.globalAlpha=f;
 switch(p.k){case'star':twk(x,y,r,p.c,p.a,5);break;case'twk':twk(x,y,r*sin(Math.PI*u),p.c,0);break;case'blob':g.fillStyle=p.c;g.beginPath();g.arc(x,y,r*(.4+.6*u),0,TAU);g.fill();break;
  case'puff':dot(x,y,r*(1.7-.7*u),p.c,'rgba(255,255,255,0)');break;case'bub':bub(x,y,r);break;case'conf':g.save();g.translate(x,y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-r,-r*.5,r*2,r*Math.abs(cos(p.a*1.3))+1);g.restore();break;
  case'ring':g.strokeStyle=p.c;g.lineWidth=r*u;g.beginPath();g.arc(x,y,(1-u)*p.R+10,0,TAU);g.stroke();break;
  case'half':{const i=ld('zi/heart');if(ok(i)){g.save();g.translate(x,y);g.rotate(p.s*(1-u)*.9);g.beginPath();g.moveTo(0,-r);g.lineTo(5,-r*.4);g.lineTo(-5,0);g.lineTo(5,r*.4);g.lineTo(0,r);g.lineTo(p.s*r,r);g.lineTo(p.s*r,-r);g.closePath();g.clip();g.drawImage(i,-r,-r,r*2,r*2);g.restore();}break;}
  case'flame':dot(x,y,r*(.5+.8*u),'rgba('+(u>.6?'255,250,200':u>.3?'255,190,70':'255,110,50')+',.95)','rgba(255,90,30,0)');break;}}
 g.globalAlpha=1;}
/* ---------- 精靈：立體身體＋會變的表情 ---------- */
const faceIm=m=>im('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="176" height="152" viewBox="-22 -17 44 38">'+(FACES[m]||FACES.idle)+'</svg>'));
function petDraw(t,x,y,size,m,rot,qx,qy,al){const p=PETS[t],b=ld('zi/p'+(p?p[0]:0));if(!p||!ok(b))return;const s=size/112;g.save();if(al!=null)g.globalAlpha=al;g.translate(x,y);if(rot)g.rotate(rot);g.scale(s*(qx||1),s*(qy||1));g.drawImage(b,-56,-56,112,112);const f=faceIm(m||'idle');if(ok(f)){const bl=m==='idle'&&(T+t*431)%3300<130;g.translate(p[1]-50,p[2]-48);if(bl)g.scale(1,.2);g.drawImage(f,-22,-17,44,38);}g.restore();}
/* ---------- 探險艇＋寶寶 ---------- */
function kf(){const d=T-ship.t;switch(ship.a){case'boost':return 7+Math.floor(d/90)%2;case'fire':return 9+Math.min(3,Math.floor(d/80));case'cheer':return 13+Math.floor(d/95)%5;case'hurt':return d<520?18:19+Math.floor(d/420)%2;}return T%3400<140?6:Math.floor(T/135)%6;}
function sheet(i,f,cols,z,x,y,w){if(!ok(i))return false;g.drawImage(i,(f%cols)*z,Math.floor(f/cols)*z,z,z,x,y,w,w);return true;}
const SW=400,SH=SW*720/840;
function drawShip(){const x=sx(),y=sy(),B=px('b'),F=px('f'),bo=warp>0||ship.a==='boost';g.save();g.translate(x,y);g.rotate(ship.r+.03*sin(T*.0017)+ship.sp);g.scale(ship.k,ship.k);
 /* 尾焰 */
 if(!RM){const L=(bo?150:46)*(1+.16*sin(T*.05));const q=g.createLinearGradient(-132,0,-132-L,0);q.addColorStop(0,'rgba(255,255,235,.95)');q.addColorStop(.35,bo?'rgba(255,190,60,.85)':'rgba(140,240,255,.7)');q.addColorStop(1,'rgba(255,110,40,0)');g.fillStyle=q;g.beginPath();g.moveTo(-130,-(bo?20:12));g.quadraticCurveTo(-146-L*.5,-(bo?16:8),-132-L,2);g.quadraticCurveTo(-146-L*.5,bo?20:12,-130,bo?24:16);g.fill();}
 const pf=Math.floor(T/(bo?22:55))%6;if(ok(B))g.drawImage(B,(pf%3)*560,Math.floor(pf/3)*480,560,480,-SW/2,-SH/2-17,SW,SH);
 const ks=px('h');sheet(ks,kf(),7,240,-101,-203,200);
 if(ok(F))g.drawImage(F,-SW/2,-SH/2-17,SW,SH);
 /* 玻璃泡泡罩 */
 const q=g.createRadialGradient(-38,-116,8,-8,-72,103);q.addColorStop(0,'rgba(255,255,255,.34)');q.addColorStop(.5,'rgba(190,240,255,.05)');q.addColorStop(.9,'rgba(170,230,255,.16)');q.addColorStop(1,'rgba(235,252,255,.55)');g.save();g.beginPath();g.rect(-140,-210,280,194);g.clip();g.fillStyle=q;g.beginPath();g.ellipse(-8,-70,102,106,0,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2.5;g.stroke();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=7;g.lineCap='round';g.beginPath();g.ellipse(-8,-70,85,89,0,-2.6,-1.95);g.stroke();g.beginPath();g.ellipse(-8,-70,85,89,0,-1.78,-1.68);g.stroke();g.restore();
 g.restore();
 if(smoke>0&&rr()<.5)add('puff',x+rnd(-60,20),y+rnd(-20,20),rnd(-60,-10),rnd(-90,-40),rnd(.6,1.1),{r:rnd(14,28),c:'rgba(90,80,100,.5)'});}
const nose=()=>[sx()+156,sy()-16];
/* ---------- 關主 ---------- */
function mframe(){const d=T-mon.t;switch(mon.a){case'atk':return 8+Math.min(3,Math.floor(d/110));case'hit':return 12+(d<90?0:1);case'dizzy':return 14;}return Math.floor(T/(mon.fast?78:118))%8;}
function drawMon(){if(!mon.on)return;const i=px('m'+sc),big=sc===21,z=big?442:338;let x=mx(),y=my(),s=1,r=0,al=1;
 if(mon.inT){const u=(T-mon.inT)/520;if(u<1){const e=eo(u);s=.05+.95*bk(u);r=(1-e)*5;x=VX()+(x-VX())*e;y=VY+(y-VY)*e;}else if(!mon.ld){mon.ld=1;shake=big?12:6;FXS.roar();add('ring',x,y,0,0,.45,{r:12,R:190,c:'rgba(255,255,255,.8)'});}}
 if(mon.out){const u=(T-mon.out)/820;if(u>=1){mon.on=false;mon.out=0;for(let j=0;j<7;j++)add('twk',VX()+rnd(-12,12),VY+rnd(-12,12),rnd(-50,50),rnd(-50,50),rnd(.4,.9),{r:rnd(14,30),c:'#fff6b0'});return;}const e=u*u*(3-2*u);x+=(VX()-x)*e;y+=(VY-y)*e-70*sin(Math.PI*u);s=1-.95*e;r=u*9;}
 if(!mon.out){g.fillStyle='rgba(20,8,40,.16)';g.beginPath();g.ellipse(x,y+z*.36*s,z*.24*s,z*.045*s,0,0,TAU);g.fill();}
 g.save();g.translate(x,y);g.rotate(r+.05*sin(T*.0023));g.scale(s,s);if(sc===21&&!mon.out)dot(0,0,210,'rgba(210,90,255,.35)','rgba(160,40,255,0)');
 sheet(i,mframe(),5,300,-z/2,-z/2-8,z);
 if(goo>0){g.globalAlpha=Math.min(.9,goo);g.fillStyle=W[sc][2][1];for(let j=0;j<6;j++){const a=j*1.05+.4;g.beginPath();g.ellipse(cos(a)*48-8,sin(a)*40+(1-goo)*34,17+j%3*6,14+j%2*9,a,0,TAU);g.fill();}g.globalAlpha=1;}
 if(mon.out){bub(0,-6,z*.42);}
 g.restore();
 if(mon.a==='dizzy')for(let j=0;j<4;j++){const a=T*.004+j*TAU/4;twk(x+cos(a)*78,y-(big?150:112)+sin(a)*17,13,'#ffd447',a,5);}}
/* 被抓走、關在泡泡裡的精靈 */
function cage(){if(!pet)return;const u=cl((T-pet.t0)/420),X=mx()-(sc===21?166:128),Y=my()+82+7*sin(T*.004);if(pet.s==='cage'){const s=bk(u);pet.x=X;pet.y=Y;if(s<=0)return;g.save();g.translate(X,Y);g.scale(s,s);g.translate(-X,-Y);g.strokeStyle='rgba(120,70,160,.9)';g.lineWidth=4;g.setLineDash([7,5]);g.beginPath();g.moveTo(X+34,Y-24);g.quadraticCurveTo(X+60,Y-60,mx()-52,my()-6);g.stroke();g.setLineDash([]);petDraw(pet.t,X,Y+2,92,'panic',.10*sin(T*.006),1,1+.03*sin(T*.01));const q=g.createRadialGradient(X-20,Y-25,6,X,Y,64);q.addColorStop(0,'rgba(255,255,255,.7)');q.addColorStop(.4,'rgba(220,190,255,.14)');q.addColorStop(.92,'rgba(170,110,230,.36)');q.addColorStop(1,'rgba(240,220,255,.95)');g.fillStyle=q;g.beginPath();g.arc(X,Y,62,0,TAU);g.fill();g.restore();}
 else if(pet.s==='lost'){const v=(T-pet.te)/900;if(v>=1){pet=null;return;}const e=v*v;const x=pet.x+(VX()-pet.x)*e,y=pet.y+(VY-pet.y)*e;petDraw(pet.t,x,y,92*(1-e*.9),'sad',v*5,1,1,1-e*.7);bub(x,y,62*(1-e*.9));}}
/* 救回來的精靈繞著探險艇飛 */
function orbit(dt,back){const n=par.length;par.forEach((p,i)=>{const a=T*.0011+i*TAU/Math.max(3,n),d=sin(a),tx=sx()-14+cos(a)*(cheer?170:150),ty=sy()+44+d*34-(cheer?Math.abs(sin(T*.008+i))*46:0);if(back?d>=0:d<0)return;if(p.x==null){p.x=tx;p.y=ty;}const f=Math.min(1,dt*(p.n?4.2:9));p.x+=(tx-p.x)*f;p.y+=(ty-p.y)*f;if(p.n)p.n=Math.max(0,p.n-dt);const j=sin(T*.009+i*2);petDraw(p.t,p.x,p.y,(58+11*d)*(p.n?1+p.n*.5:1),cheer||p.n||warp>0?'happy':'idle',.12*j,1+.05*j,1-.05*j);});}
/* 武器 */
function drawShots(dt){const w=W[sc][2];for(const s of shots){const u=(T-s.t)/s.d;if(u<0||u>=1)continue;const [ax,ay]=nose(),bx=mx()-24,by=my()-4;const x=ax+(bx-ax)*u,y=ay+(by-ay)*u-(w[0]==='flask'||w[0]==='leaf'?70:14)*sin(Math.PI*u);
  if(w[0]==='zap'){for(let j=0;j<3;j++){g.strokeStyle=['rgba(255,240,120,.45)',w[1],'#fff'][j];g.lineWidth=[18,8,3][j];g.lineJoin='round';g.beginPath();g.moveTo(ax,ay);const n=8;for(let k=1;k<n;k++){const v=k/n*Math.min(1,u*2.2);g.lineTo(ax+(bx-ax)*v,ay+(by-ay)*v+(((k*37+Math.floor(T/40)*53)%41)-20)*1.5);}const e=Math.min(1,u*2.2);g.lineTo(ax+(bx-ax)*e,ay+(by-ay)*e);g.stroke();}continue;}
  dot(x,y,46,w[1],'rgba(255,255,255,0)');if(!RM)for(let j=0;j<2;j++)add(w[0]==='water'?'bub':w[0]==='fire'?'flame':'twk',x+rnd(-8,8),y+rnd(-8,8),rnd(-140,-20),rnd(-50,50),rnd(.25,.5),{r:rnd(6,14),c:pk([w[1],w[2]])});
  g.save();g.translate(x,y);g.rotate(w[0]==='star'||w[0]==='flask'||w[0]==='leaf'?u*12:Math.atan2(by-ay,bx-ax));
  switch(w[0]){case'flask':g.fillStyle='rgba(255,255,255,.85)';g.fillRect(-5,-24,10,16);g.beginPath();g.arc(0,2,17,0,TAU);g.fill();g.fillStyle=w[1];g.beginPath();g.arc(0,3,13,0,TAU);g.fill();break;
   case'ice':g.fillStyle='#e8fbff';g.beginPath();g.moveTo(30,0);g.lineTo(-6,-13);g.lineTo(-24,0);g.lineTo(-6,13);g.fill();g.fillStyle=w[1];g.beginPath();g.moveTo(30,0);g.lineTo(-6,13);g.lineTo(-24,0);g.fill();break;
   case'fire':dot(0,0,30,'rgba(255,250,200,1)','rgba(255,120,30,0)');break;case'water':g.fillStyle=w[1];g.beginPath();g.ellipse(0,0,24,15,0,0,TAU);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.ellipse(6,-5,8,4,0,0,TAU);g.fill();break;
   case'leaf':g.fillStyle=w[1];for(let j=0;j<3;j++){g.rotate(TAU/3);g.beginPath();g.ellipse(14,0,15,7,0,0,TAU);g.fill();}break;
   case'beam':g.fillStyle='#fff';g.beginPath();g.ellipse(0,0,34,8,0,0,TAU);g.fill();break;default:twk(0,0,25,w[1],0,5);twk(0,0,13,'#fff',0,5);}g.restore();}
 shots=shots.filter(s=>T-s.t<s.d);
 if(beam){const u=(T-beam)/620;if(u>=1)beam=0;else{const [ax,ay]=nose(),bx=mx(),by=my(),wd=sin(Math.PI*Math.min(1,u*1.15))*1;g.save();g.lineCap='round';[['rgba(255,120,200,.45)',120],['rgba(255,225,90,.6)',88],['rgba(120,240,255,.75)',56],['#fff',28]].forEach(([c,w2],j)=>{g.strokeStyle=c;g.lineWidth=Math.max(1,w2*wd*(1+.12*sin(T*.06+j)));g.beginPath();g.moveTo(ax,ay);g.lineTo(ax+(bx-ax)*Math.min(1,u*5),ay+(by-ay)*Math.min(1,u*5));g.stroke();});g.restore();}}}
/* ---------- 一格 ---------- */
/* 有關名或分數列的畫面：人物往下縮一點，不被擋到 */
const ak=()=>VW>1000?(mode==='play'?.80:.70):mode==='play'?.84:.94,push=()=>{const k=ak();g.save();g.translate(VW/2,HT);g.scale(k,k);g.translate(-VW/2,-HT);},ax=x=>VW/2+(x-VW/2)*ak(),ay=y=>HT+(y-HT)*ak();
function draw(dt){const w=W[sc],X=VX(),jx=shake>0?rnd(-1,1)*shake:0,jy=shake>0?rnd(-1,1)*shake*.7:0;shake=Math.max(0,shake-dt*34);goo=Math.max(0,goo-dt*.9);smoke=Math.max(0,smoke-dt);
 for(const o of[ship,mon])o.x=o.xa+(o.xb-o.xa)*io((T-o.xt)/o.xd);
 g.setTransform(K,0,0,K,jx*K,OY+jy*K);
 let q=g.createRadialGradient(X,VY,10,X,VY,Math.max(VW*.72,430));q.addColorStop(0,w[0][0]);q.addColorStop(.34,w[0][1]);q.addColorStop(1,w[0][2]);g.fillStyle=q;g.fillRect(-20,-20,VW+40,HT+40);
 /* 遠方的光 */
 if(!RM){g.save();g.translate(X,VY);g.rotate(T*.00006);g.fillStyle='rgba(255,255,255,.10)';for(let i=0;i<9;i++){g.rotate(TAU/9);g.beginPath();g.moveTo(0,0);g.lineTo(560,-46-14*sin(T*.0008+i));g.lineTo(560,46);g.fill();}g.restore();}
 dot(X,VY,150+8*sin(T*.002),'rgba(255,255,255,.85)','rgba(255,255,255,0)');
 if(hzk!==sc||!haze){haze=document.createElement('canvas');haze.width=256;haze.height=160;const h=haze.getContext('2d');if(h){const c=h.createRadialGradient(128,80,4,128,80,140);c.addColorStop(0,w[0][0]);c.addColorStop(.5,w[0][1]);c.addColorStop(1,w[0][2]);h.fillStyle=c;h.fillRect(0,0,256,160);}hzk=sc;}
 const L=lay.slice().sort((a,b)=>b.z-a.z),lm=px('l'+sc);let done=0,mid=0;
 const landm=()=>{if(ok(lm)){const s=212+16*sin(T*.0011),x=X-VW*.075,y=VY-50+7*sin(T*.0013);dot(x,y,150,'rgba(255,255,255,.55)','rgba(255,255,255,0)');g.drawImage(lm,x-s/2,y-s/2,s,s);}};
 const actors=()=>{draw3(dt,false);push();dot(sx()-6,sy()-30,190,'rgba(255,255,255,.42)','rgba(255,255,255,0)');if(mon.on)dot(mx(),my(),190,'rgba(255,255,255,.38)','rgba(255,255,255,0)');cage();drawMon();orbit(dt,true);drawShots(dt);drawShip();orbit(dt,false);g.restore();};
 for(const l of L){if(!done&&l.z<2.05){landm();done=1;}if(!mid&&l.z<.62){actors();mid=1;}
  const i=px('s'+sc+'_'+l.v),s=1/l.z;if(ok(i)&&s<3.5){const far=(Z0+NL7*GAP-l.z)/.42,al=Math.min(1,far)*(s>1.55?Math.max(0,1-(s-1.55)/.95):1);if(al>.01){g.save();g.globalAlpha=al;g.translate(X,VY+6);g.rotate(l.r+.018*sin(T*.0007+l.s));const b=s*(1+.012*sin(T*.0016+l.s));g.scale(b*l.f,b);g.drawImage(i,-685,-481,1370,962);g.restore();}}
  if(l.z>.8){g.globalAlpha=l.z>1.4?.32:.24;g.drawImage(haze,-20,-20,VW+40,HT+40);g.globalAlpha=1;}}
 if(!done)landm();if(!mid)actors();
 draw3(dt,true);push();drawP(dt);g.restore();
 /* 加速線 */
 const v=cl((vel-.5)/1.1);if(v>.03&&!RM){g.strokeStyle='rgba(255,255,255,'+(.55*v)+')';for(let i=0;i<26;i++){const a=i*2.4+Math.floor(T/60)*.7,r0=190+((i*83+T*.9)%190),r1=r0+90*v;g.lineWidth=1+3*((i*7)%5)/5;g.beginPath();g.moveTo(X+cos(a)*r0*1.3,VY+sin(a)*r0*.85);g.lineTo(X+cos(a)*r1*1.3,VY+sin(a)*r1*.85);g.stroke();}}
 if(gold){const q2=g.createRadialGradient(X,VY,140,X,VY,VW*.7);q2.addColorStop(0,'rgba(255,220,80,0)');q2.addColorStop(1,'rgba(255,196,30,'+(.38+.12*sin(T*.005))+')');g.fillStyle=q2;g.fillRect(-20,-20,VW+40,HT+40);if(rr()<.25)add('twk',rnd(0,VW),rnd(0,HT),0,-20,.8,{r:rnd(8,18),c:'#fff2a0'});}
 if(red>0){const q3=g.createRadialGradient(VW/2,HT/2,120,VW/2,HT/2,VW*.62);q3.addColorStop(0,'rgba(200,0,20,0)');q3.addColorStop(1,'rgba(210,0,30,'+Math.min(.65,red)*(.75+.25*sin(T*.02))+')');g.fillStyle=q3;g.fillRect(-20,-20,VW+40,HT+40);red-=dt*.8;}
 if(flash>0){const f=Math.min(.9,flash*1.25),x=ax(mx()),y=ay(my()),q4=g.createRadialGradient(x,y,20,x,y,VW*.72);q4.addColorStop(0,'rgba(255,255,255,'+f+')');q4.addColorStop(.35,'rgba(255,255,255,'+f*.55+')');q4.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q4;g.fillRect(-20,-20,VW+40,HT+40);flash-=dt*4.5;}}
function step(d0){if(slow>0){slow-=d0;d0*=.18;}T+=d0*1000;
 for(let i=0;i<evs.length;i++)if(evs[i]&&evs[i].t<=T){const f=evs[i].f;evs[i]=null;f();}evs=evs.filter(Boolean);
 warp=Math.max(0,warp-d0);const tv=RM?.05:warp>0?1.7:mode==='win'?.45:mode==='lose'?.05:mode==='intro'?.26:.13;vel+=(tv-vel)*Math.min(1,d0*(tv>vel?5:3.2));drift(vel*d0);set3();
 draw(d0);}
function mount(m,i){mode=m;sc=i;evs=[];pt=[];shots=[];beam=0;pet=null;gold=false;cheer=false;red=0;slow=0;goo=0;smoke=0;sp3=[];if(!lay.length||hzk!==i)newLay();set3();}
const enter=ms=>at(ms,()=>{mon=mon0();mon.on=true;mon.inT=T;});
function settle(){evs.forEach(e=>e&&e.f());evs=[];warp=0;ship.x=ship.xa=ship.xb=0;ship.sp=0;ship.y=0;if(!mon.on){mon=mon0();mon.on=true;}mon.inT=0;mon.out=0;mon.ld=1;mon.x=mon.xa=mon.xb=0;if(pet)pet.t0=-1e9;}
const loopFly=ms=>{const t0=T,s=()=>{const u=(T-t0)/ms;if(u>=1){ship.y=0;ship.sp=0;return;}const e=io(u);ship.sp=-e*TAU;ship.y=-(1-cos(e*TAU))*46;at(12,s);};s();};
/* ---------- 答對 ---------- */
function win(big,last){settle();const boss=sc===21,w=W[sc][2],p0=pet;
 at(210,()=>{act(ship,'fire');add('ring',sx(),sy()-20,0,0,.35,{r:12,R:120,c:w[1]});for(let i=0;i<8;i++)add('twk',sx()+rnd(-90,100),sy()+rnd(-90,50),0,-60,.5,{r:rnd(9,18),c:'#fff6b0'});});
 const hit=()=>{const x=mx()-10,y=my()-6;if(!RM)slow=.10;flash=big?.7:.42;shake=big||gold?17:11;goo=1;FXS.hit();act(mon,'hit');boom(x,y,big?24:14,w[1],w[2]);add('ring',x,y,0,0,.42,{r:18,R:210,c:'rgba(255,255,255,.95)'});add('ring',x,y,0,0,.6,{r:12,R:290,c:w[1]});
   if(gold)for(let i=0;i<20;i++)add('star',x,y,rnd(-320,320),rnd(-520,-140),1.2,{r:rnd(10,18),c:'#ffd43a',gy:900});};
 const free=()=>{if(p0&&pet===p0){for(let i=0;i<10;i++)add('bub',p0.x+rnd(-36,36),p0.y+rnd(-36,36),rnd(-110,110),rnd(-120,60),rnd(.3,.6),{r:rnd(5,13)});add('ring',p0.x,p0.y,0,0,.35,{r:8,R:90,c:'#fff'});pet=null;par.unshift({t:p0.t,x:p0.x,y:p0.y,n:1});if(par.length>6)par.pop();FXS.pop();}};
 if(big){at(300,()=>{beam=T;FXS.beam();slide(ship,-22,90);});at(420,hit);at(640,()=>{const x=mx(),y=my();boom(x,y,14,'#ff8ad0','#8ff0ff');shake=14;});}
 else{at(300,()=>{shots.push({t:T,d:w[0]==='zap'?240:230});slide(ship,-14,80);FXS.shot();});at(w[0]==='zap'?410:520,hit);if(boss||gold){at(430,()=>{shots.push({t:T,d:210});FXS.shot();});at(640,()=>{goo=1;shake=10;FXS.hit();boom(mx(),my(),8,w[1],w[2]);});}}
 const z=big?860:boss||gold?760:640;at(z,()=>{slide(ship,0,260);free();if(boss&&!last){slide(mon,34,120);at(360,()=>{act(mon,'idle');slide(mon,0,260);});}else{mon.out=T;}});
 at(z+150,()=>{act(ship,'cheer');if(!RM)loopFly(big?900:760);});at(z+1150,()=>{if(ship.a==='cheer')act(ship,'fly');});}
/* ---------- 答錯 ---------- */
function lose(){settle();act(mon,'atk');slide(mon,-(mx()-sx())+(sc===21?210:170),330);FXS.roar();
 at(330,()=>{shake=15;red=1;smoke=1.6;act(ship,'hurt');slide(ship,-30,220);FXS.hit();FXS.alarm();boom(sx()+60,sy()-20,9,'#f4f4fa','#aebfe6');for(let i=0;i<12;i++)add('blob',sx()+rnd(0,90),sy()+rnd(-60,30),rnd(-260,120),rnd(-300,-30),rnd(.5,1.1),{r:rnd(5,12),c:i%3?'#fbfbff':'#aebfe6',gy:800});
  if(!RM){const t0=T,s=()=>{const u=(T-t0)/620;if(u>=1){ship.sp=0;return;}ship.sp=-(1-Math.pow(1-u,2))*TAU;at(12,s);};s();}
  [-1,1].forEach(s=>add('half',sx(),sy()-150,s*46,-60,1.15,{r:32,s,gy:240}));if(pet){pet.s='lost';pet.te=T;}});
 at(700,()=>{act(mon,'idle');mon.fast=true;slide(mon,0,440);});}

/* ---------- 刷題庫的接法：自然 ---------- */
const CFG={z19:{s:19},z8:{s:8},z20:{s:20},z10:{s:10},z14:{s:14},z13:{s:13},z2:{s:2},z0:{s:0},z22:{s:22},z21:{s:21,done:'打敗期末魔王！'}};
for(const d in CFG){const c=CFG[d],w=W[c.s];c.n=w[3];c.sky=[w[0][2],w[0][1],w[0][0]];}
let tk=0;
function use(d){sc=CFG[d].s;mode='play';evs=[];pt=[];shots=[];beam=0;pet=null;gold=false;cheer=false;red=slow=goo=smoke=flash=shake=0;sp3=[];haze=null;newLay();set3();ship=ship0();mon=mon0();}
function ask_(a,first){mode='play';if(!first){evs.forEach(e=>e&&e.f());}evs=[];cheer=false;const b=sc===21;
 if(first){ship=ship0();mon=mon0();ship.x=ship.xa=-WW*.7;slide(ship,0,760);act(ship,'boost');warp=.8;vel=1.4;at(800,()=>act(ship,'fly'));}
 slow=0;fxi=(a.i||0)%3;gold=!!a.gold;beam=0;shots=[];pet=null;ship.sp=0;ship.y=0;
 if(!first){warp=.62;act(ship,'boost');slide(ship,26,320);FXS.warp();at(640,()=>{if(ship.a==='boost')act(ship,'fly');slide(ship,0,420);});}
 const wait=first?620:420;if(!b||first||!mon.on||mon.out){mon.on=false;enter(wait);}else{act(mon,'idle');slide(mon,0,300);}
 const t=tk=(tk+1+Math.floor(rr()*3))%PETS.length;at(wait+380,()=>{pet={t,s:'cage',t0:T,x:0,y:0};});}
function end_(p){evs=[];pt=[];shots=[];beam=0;pet=null;gold=false;mode=p?'win':'lose';fxi=0;const k=par.slice();ship=ship0();mon=mon0();mon.on=true;mon.ld=1;
 if(p){par=k.length>2?k:[0,3,5,7].map(t=>({t}));act(ship,'cheer');act(mon,'dizzy');cheer=true;const f=()=>{if(mode!=='win')return;const x=rnd(VW*.08,VW*.95),y=rnd(TOP+30,TOP+170),c=pk(CF);for(let k=0;k<20;k++){const a=k/20*TAU,v=rnd(100,160);add('twk',x,y,cos(a)*v,sin(a)*v,rnd(.8,1.3),{r:rnd(9,15),c,gy:60});}for(let k=0;k<5;k++)add('conf',rnd(0,VW),-10,rnd(-30,30),rnd(80,150),3,{r:rnd(5,9),c:pk(CF)});at(rnd(380,760),f);};at(250,f);const l=()=>{if(mode==='win')loopFly(900);at(3200,l);};at(500,l);}
 else{act(ship,'hurt');ship.t-=600;mon.fast=true;par=[];const s=()=>{if(mode!=='lose')return;smoke=.6;at(900,s);};s();}}
const bg=(f,c,n,r,m)=>'background:url('+BASE+f+'.webp) '+c/(n-1)*100+'% '+r/(m-1)*100+'%/'+n*100+'% '+m*100+'% no-repeat;aspect-ratio:1';
hook('自',{k:'zi',cfg:CFG,plan:{5:{3:'z19',4:'z8'},6:{3:'z14',4:'z13'},e:{5:['z20','z10'],6:['z2','z0']},x:'z21',z:['z22','z21']},core:['b','f','h'].map(f=>'zi/'+f),
 need:d=>[0,1,2,3].map(k=>'zi/s'+CFG[d].s+'_'+k).concat('zi/l'+CFG[d].s,'zi/m'+CFG[d].s),more:()=>['zi/heart'].concat(PETS.map(p=>'zi/p'+p[0])),
 use,ask:ask_,win(b,combo,fin,end){orb(b,ax(sx()),ay(sy()-20),'#c8ff8a');win(fin||combo>=3&&combo%3===0,fin||end);},lose(){lose();},end:end_,start(){par=[];tk=Math.floor(rr()*12);['idle','happy','panic','sad'].forEach(faceIm);},
 still(k){evs=[];pt=[];shots=[];beam=0;pet=null;red=flash=shake=goo=slow=smoke=0;gold=false;mode=k==='win'?'win':k==='lose'?'lose':'play';ship=ship0();mon=mon0();mon.on=true;mon.ld=1;act(ship,{ask:'fly',ok:'cheer',no:'hurt',win:'cheer',lose:'hurt'}[k]);if(k==='no'||k==='lose')ship.t-=600;act(mon,k==='ok'||k==='win'?'dizzy':'idle');cheer=k==='win';if(k==='win')par=[0,3,5,7].map(t=>({t}));},
 step,draw:()=>draw(0),calm:()=>!evs.length&&!shots.length&&!beam&&warp<=0&&shake<=0&&!mon.out,
 vars:d=>({a:W[CFG[d].s][0][0],b:W[CFG[d].s][0][1],c:W[CFG[d].s][0][2]}),hi:d=>W[CFG[d].s][4]+'！',face:d=>'<span class="b" style="'+bg('zi/m'+CFG[d].s,0,5,0,3)+'"></span>',badge:d=>'<i style="'+bg('zi/m'+CFG[d].s,4,5,2,3)+'"></i>'+CFG[d].n,
 snd:{door(){FXS.zoom();},open(){FXS.warp();}},txt:{win:'任務完成！',lose:'探險艇要修理…'},dbg:()=>({hero:ship.a,mon:mon.a,on:mon.on,evs:evs.length,par:par.length,sc,vel})});

})();
