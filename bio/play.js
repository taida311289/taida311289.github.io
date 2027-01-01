/* ===== 阿米寶：關卡裡面的「顯微鏡大冒險」。坐進探險艇，飛進神經森林、血管、岩漿、太空……
   題目、計分、進度、登入都用原本的程式，這裡只畫畫面 ===== */
(function(){'use strict';
const R2=window.RD&&RD.R2||null;
const V='1',A='px/',HT=440,TAU=Math.PI*2,S0={'7':0,'8':7,'9':14}[GR],SI=i=>R2?R2.SC[i]:S0+i;   /* 第幾關用哪個場景 */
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
 [['#ffc0f0','#7a2fc0','#12062e'],['ember','paper','spark'],['zap','#ffe14d','#ff8ad0'],'段考魔王','闖進魔王的老巢'],
 [['#fff6d0','#ffca7a','#7a4a5a'],['fly','star','paper'],['star','#8ff0c0','#ffe14d'],'偷書橡皮怪','飛進記憶圖書館']];
/* 畫面自己的亂數，不動到出題的亂數 */
let sd=Date.now()%2147483646+1;const rr=()=>(sd=sd*16807%2147483647)/2147483647,rnd=(a,b)=>a+rr()*(b-a),pk=a=>a[Math.floor(rr()*a.length)];
const cl=x=>x<0?0:x>1?1:x,io=x=>{x=cl(x);return x*x*(3-2*x);},eo=x=>1-Math.pow(1-cl(x),3),bk=x=>{x=cl(x)-1;return x*x*(2.7*x+1.7)+1;},sin=Math.sin,cos=Math.cos;
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const IM={},im=u=>IM[u]||(IM[u]=Object.assign(new Image(),{decoding:'async',src:u.indexOf(A)?u:u+'?v='+V})),ok=i=>i&&i.complete&&i.naturalWidth>0,px=n=>im(A+n+'.webp');
/* ---------- 聲音：引擎、發射、命中、警報 ---------- */
function noise(d,f0,f1,v,when){if(!SOUND)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+(when||0),n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(rr()*2-1)*(1-i/n);const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='bandpass';q.Q.value=.8;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.value=v;s.connect(q);q.connect(g);g.connect(AC.destination);s.start(t);}catch(e){}}
const FXS={warp:()=>{noise(.7,300,2600,.13);noise(.5,2400,400,.08,.35);},shot:()=>{noise(.16,900,3200,.16);tone(620,.12,'square',.04);tone(980,.10,'square',.03,.04);},hit:()=>{noise(.22,1600,220,.30);tone(140,.18,'triangle',.20);},pop:()=>[660,990,1320].forEach((f,i)=>tone(f,.10,'sine',.09,i*.045)),alarm:()=>[0,1,2].forEach(i=>tone(i%2?420:560,.13,'square',.04,i*.15)),roar:()=>{noise(.32,340,90,.24);tone(98,.26,'sawtooth',.06);},beam:()=>{noise(.6,600,4200,.18);[392,523,659,784].forEach((f,i)=>tone(f,.35,'sawtooth',.035,i*.05));},up:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,'triangle',.08,i*.07)),gift:()=>{noise(.2,300,1500,.12);[784,988,1319].forEach((f,i)=>tone(f,.25,'sine',.09,.12+i*.08));},zoom:()=>[0,1,2].forEach(i=>{tone(330*Math.pow(1.5,i),.16,'triangle',.07,i*.2);noise(.12,800,2400,.06,i*.2);})};
/* ---------- 舞台 ---------- */
const cv=document.createElement('canvas');cv.id='amv';cv.setAttribute('aria-hidden','true');const g=cv.getContext('2d');
let K=1,VW=800,T=0,last=0,mode='',sc=0,fxi=0,shake=0,flash=0,red=0,evs=[],pt=[],par=[],sp3=[],lay=[],vel=.16,warp=0,ship,mon,pet,shots=[],beam=0,gold=false,cheer=false,slow=0,haze=null,hzk=-1,goo=0,pid='m0_1',smoke=0;
const VX=()=>VW*.575,VY=206,SX=()=>VW*.25,MX=()=>VW*.755;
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
  case'half':{const i=im('ax/u/heart.webp');if(ok(i)){g.save();g.translate(x,y);g.rotate(p.s*(1-u)*.9);g.beginPath();g.moveTo(0,-r);g.lineTo(5,-r*.4);g.lineTo(-5,0);g.lineTo(5,r*.4);g.lineTo(0,r);g.lineTo(p.s*r,r);g.lineTo(p.s*r,-r);g.closePath();g.clip();g.drawImage(i,-r,-r,r*2,r*2);g.restore();}break;}
  case'flame':dot(x,y,r*(.5+.8*u),'rgba('+(u>.6?'255,250,200':u>.3?'255,190,70':'255,110,50')+',.95)','rgba(255,90,30,0)');break;}}
 g.globalAlpha=1;}
/* ---------- 精靈：立體身體＋會變的表情 ---------- */
const faceIm=m=>im('data:image/svg+xml;charset=utf-8,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="176" height="152" viewBox="-22 -17 44 38">'+(FACES[m]||FACES.idle)+'</svg>'));
function petDraw(t,x,y,size,m,rot,qx,qy,al){const p=PETS[t],b=im((R2?RD.dir+'/p/':'ax/p/')+GR+'_'+t+'.webp');if(!p||!ok(b))return;const s=size/112;g.save();if(al!=null)g.globalAlpha=al;g.translate(x,y);if(rot)g.rotate(rot);g.scale(s*(qx||1),s*(qy||1));g.drawImage(b,-56,-56,112,112);const f=faceIm(m||'idle');if(ok(f)){const bl=m==='idle'&&(T+t*431)%3300<130;g.translate(p[1]-50,p[2]-48);if(bl)g.scale(1,.2);g.drawImage(f,-22,-17,44,38);}g.restore();}
/* ---------- 探險艇＋寶寶 ---------- */
function kf(){const d=T-ship.t;switch(ship.a){case'boost':return 7+Math.floor(d/90)%2;case'fire':return 9+Math.min(3,Math.floor(d/80));case'cheer':return 13+Math.floor(d/95)%5;case'hurt':return d<520?18:19+Math.floor(d/420)%2;}return T%3400<140?6:Math.floor(T/135)%6;}
function sheet(i,f,cols,z,x,y,w){if(!ok(i))return false;g.drawImage(i,(f%cols)*z,Math.floor(f/cols)*z,z,z,x,y,w,w);return true;}
const SW=400,SH=SW*720/840;
function drawShip(){const x=sx(),y=sy(),B=px('b'),F=px('f'),bo=warp>0||ship.a==='boost';g.save();g.translate(x,y);g.rotate(ship.r+.03*sin(T*.0017)+ship.sp);g.scale(ship.k,ship.k);
 /* 尾焰 */
 if(!RM){const L=(bo?150:46)*(1+.16*sin(T*.05));const q=g.createLinearGradient(-132,0,-132-L,0);q.addColorStop(0,'rgba(255,255,235,.95)');q.addColorStop(.35,bo?'rgba(255,190,60,.85)':'rgba(140,240,255,.7)');q.addColorStop(1,'rgba(255,110,40,0)');g.fillStyle=q;g.beginPath();g.moveTo(-130,-(bo?20:12));g.quadraticCurveTo(-146-L*.5,-(bo?16:8),-132-L,2);g.quadraticCurveTo(-146-L*.5,bo?20:12,-130,bo?24:16);g.fill();}
 const pf=Math.floor(T/(bo?22:55))%6;if(ok(B))g.drawImage(B,(pf%3)*560,Math.floor(pf/3)*480,560,480,-SW/2,-SH/2-17,SW,SH);
 const ks=px('k/'+pid);sheet(ks,kf(),7,240,-101,-203,200);
 if(ok(F))g.drawImage(F,-SW/2,-SH/2-17,SW,SH);
 /* 玻璃泡泡罩 */
 const q=g.createRadialGradient(-38,-116,8,-8,-72,103);q.addColorStop(0,'rgba(255,255,255,.34)');q.addColorStop(.5,'rgba(190,240,255,.05)');q.addColorStop(.9,'rgba(170,230,255,.16)');q.addColorStop(1,'rgba(235,252,255,.55)');g.save();g.beginPath();g.rect(-140,-210,280,194);g.clip();g.fillStyle=q;g.beginPath();g.ellipse(-8,-70,102,106,0,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=2.5;g.stroke();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=7;g.lineCap='round';g.beginPath();g.ellipse(-8,-70,85,89,0,-2.6,-1.95);g.stroke();g.beginPath();g.ellipse(-8,-70,85,89,0,-1.78,-1.68);g.stroke();g.restore();
 g.restore();
 if(smoke>0&&rr()<.5)add('puff',x+rnd(-60,20),y+rnd(-20,20),rnd(-60,-10),rnd(-90,-40),rnd(.6,1.1),{r:rnd(14,28),c:'rgba(90,80,100,.5)'});}
const nose=()=>[sx()+156,sy()-16];
/* ---------- 關主 ---------- */
function mframe(){const d=T-mon.t;switch(mon.a){case'atk':return 8+Math.min(3,Math.floor(d/110));case'hit':return 12+(d<90?0:1);case'dizzy':return 14;}return Math.floor(T/(mon.fast?78:118))%8;}
function drawMon(){if(!mon.on)return;const i=px('m/'+sc),big=sc===21,z=big?442:338;let x=mx(),y=my(),s=1,r=0,al=1;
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
const ak=()=>mode==='intro'?(VW<760?.72:.82):mode==='play'?.84:1,push=()=>{const k=ak();g.save();g.translate(VW/2,HT);g.scale(k,k);g.translate(-VW/2,-HT);},ax=x=>VW/2+(x-VW/2)*ak(),ay=y=>HT+(y-HT)*ak();
function draw(dt){const w=W[sc],X=VX(),jx=shake>0?rnd(-1,1)*shake:0,jy=shake>0?rnd(-1,1)*shake*.7:0;shake=Math.max(0,shake-dt*34);goo=Math.max(0,goo-dt*.9);smoke=Math.max(0,smoke-dt);
 for(const o of[ship,mon])o.x=o.xa+(o.xb-o.xa)*io((T-o.xt)/o.xd);
 g.setTransform(K,0,0,K,jx*K,jy*K);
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
let raf=0,idle=40;
function loop(ts){raf=requestAnimationFrame(loop);if(!cv.isConnected||!cv.offsetParent||document.hidden){last=0;if(!cv.offsetParent&&!--idle){cancelAnimationFrame(raf);raf=0;}return;}idle=40;const d0=last?Math.min(.05,(ts-last)/1000):.016;last=ts;step(d0);}
function step(d0){if(slow>0){slow-=d0;d0*=.18;}T+=d0*1000;
 for(let i=0;i<evs.length;i++)if(evs[i]&&evs[i].t<=T){const f=evs[i].f;evs[i]=null;f();}evs=evs.filter(Boolean);
 warp=Math.max(0,warp-d0);const tv=RM?.05:warp>0?1.7:mode==='win'?.45:mode==='lose'?.05:mode==='intro'?.26:.13;vel+=(tv-vel)*Math.min(1,d0*(tv>vel?5:3.2));drift(vel*d0);set3();
 try{draw(d0);}catch(e){console.error(e);document.body.classList.remove('live');cancelAnimationFrame(raf);raf=0;}}
function wake(){idle=40;last=0;if(!raf)raf=requestAnimationFrame(loop);}
function fit(){const b=cv.getBoundingClientRect();if(!b.width)return;const d=Math.min(2,window.devicePixelRatio||1),h=Math.round(b.height*d),w=Math.round(b.width*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}K=h/HT;VW=w/K;}
if(window.ResizeObserver)new ResizeObserver(fit).observe(cv);else addEventListener('resize',fit);
function look(){const a=avOf(REC&&REC.av)||AV_DEF;return a.g+(REC?babyNow().stage:0)+'_'+a.sk;}
function load(i){[0,1,2,3].forEach(k=>px('s'+i+'_'+k));px('l'+i);px('m/'+i);px('b');px('f');px('k/'+pid);im('ax/u/heart.webp');['idle','happy','panic','sad'].forEach(faceIm);}
function mount(el,m,i){el.prepend(cv);mode=m;sc=i;evs=[];pt=[];shots=[];beam=0;pet=null;gold=false;cheer=false;red=0;slow=0;goo=0;smoke=0;sp3=[];pid=look();if(!lay.length||hzk!==i)newLay();load(i);set3();fit();wake();}
const enter=ms=>at(ms,()=>{mon=mon0();mon.on=true;mon.inT=T;});
/* ---------- 一題開始：往前衝到下一站，關主從遠處撲過來 ---------- */
function question(){const it=G.cur,q=it.q,i=G.rev?22:G.boss?21:SI(G.L),first=mode!=='play'||sc!==i||cv.parentNode!==$('stage');
 if(first){mount($('stage'),'play',i);par=[];ship=ship0();mon=mon0();ship.x=ship.xa=-VW*.5;slide(ship,0,760);act(ship,'boost');warp=.8;vel=1.4;at(800,()=>act(ship,'fly'));}
 evs=evs.filter(e=>e.keep);slow=0;fxi=q.t%3;gold=!!$('stage').classList.contains('gold');beam=0;shots=[];const boss=!!G.boss;pet=null;ship.sp=0;ship.y=0;
 if(!first){warp=.62;act(ship,'boost');slide(ship,26,320);FXS.warp();at(640,()=>{if(ship.a==='boost')act(ship,'fly');slide(ship,0,420);});}
 const wait=first?620:420;if(!boss||first||!mon.on){mon.on=false;enter(wait);}else{act(mon,'idle');slide(mon,0,300);}
 at(wait+(boss&&!first?0:380),()=>{pet={t:q.t,s:'cage',t0:T,x:0,y:0};});if(it.re)at(wait+500,()=>{mon.fast=true;});}
function settle(){evs.forEach(e=>e&&e.f());evs=[];warp=0;ship.x=ship.xa=ship.xb=0;ship.sp=0;ship.y=0;if(!mon.on){mon=mon0();mon.on=true;}mon.inT=0;mon.out=0;mon.ld=1;mon.x=mon.xa=mon.xb=0;if(pet)pet.t0=-1e9;}
const loopFly=ms=>{const t0=T,s=()=>{const u=(T-t0)/ms;if(u>=1){ship.y=0;ship.sp=0;return;}const e=io(u);ship.sp=-e*TAU;ship.y=-(1-cos(e*TAU))*46;at(12,s);};s();};
/* ---------- 答對 ---------- */
function win(btn){settle();const boss=!!G.boss,big=!boss&&G.combo>0&&G.combo%5===0,w=W[sc][2],p0=pet;
 if(btn&&!RM){const a=btn.getBoundingClientRect(),b=cv.getBoundingClientRect(),d=document.createElement('i');d.className='qorb';d.style.cssText='left:'+(a.left+a.width/2)+'px;top:'+(a.top+a.height/2)+'px;--x:'+(b.left+ax(sx())/VW*b.width-a.left-a.width/2)+'px;--y:'+(b.top+b.height*.6-a.top-a.height/2)+'px';document.body.append(d);setTimeout(()=>d.remove(),340);}
 at(210,()=>{act(ship,'fire');add('ring',sx(),sy()-20,0,0,.35,{r:12,R:120,c:w[1]});for(let i=0;i<8;i++)add('twk',sx()+rnd(-90,100),sy()+rnd(-90,50),0,-60,.5,{r:rnd(9,18),c:'#fff6b0'});});
 const hit=()=>{const x=mx()-10,y=my()-6;if(!RM)slow=.10;flash=big?.7:.42;shake=big||gold?17:11;goo=1;FXS.hit();act(mon,'hit');boom(x,y,big?24:14,w[1],w[2]);add('ring',x,y,0,0,.42,{r:18,R:210,c:'rgba(255,255,255,.95)'});add('ring',x,y,0,0,.6,{r:12,R:290,c:w[1]});
   if(gold)for(let i=0;i<20;i++)add('star',x,y,rnd(-320,320),rnd(-520,-140),1.2,{r:rnd(10,18),c:'#ffd43a',gy:900});};
 const free=()=>{if(p0&&pet===p0){for(let i=0;i<10;i++)add('bub',p0.x+rnd(-36,36),p0.y+rnd(-36,36),rnd(-110,110),rnd(-120,60),rnd(.3,.6),{r:rnd(5,13)});add('ring',p0.x,p0.y,0,0,.35,{r:8,R:90,c:'#fff'});pet=null;par.unshift({t:p0.t,x:p0.x,y:p0.y,n:1});if(par.length>6)par.pop();FXS.pop();}};
 if(big){at(300,()=>{beam=T;FXS.beam();slide(ship,-22,90);});at(420,hit);at(640,()=>{const x=mx(),y=my();boom(x,y,14,'#ff8ad0','#8ff0ff');shake=14;});}
 else{at(300,()=>{shots.push({t:T,d:w[0]==='zap'?240:230});slide(ship,-14,80);FXS.shot();});at(w[0]==='zap'?410:520,hit);if(boss||gold){at(430,()=>{shots.push({t:T,d:210});FXS.shot();});at(640,()=>{goo=1;shake=10;FXS.hit();boom(mx(),my(),8,w[1],w[2]);});}}
 const z=big?860:boss||gold?760:640;at(z,()=>{slide(ship,0,260);free();if(boss&&G&&G.r<G.total){slide(mon,34,120);at(360,()=>{act(mon,'idle');slide(mon,0,260);});}else{mon.out=T;}});
 at(z+150,()=>{act(ship,'cheer');if(!RM)loopFly(big?900:760);});at(z+1150,()=>{if(ship.a==='cheer')act(ship,'fly');});}
/* ---------- 答錯 ---------- */
function lose(){settle();act(mon,'atk');slide(mon,-(mx()-sx())+(G.boss?210:170),330);FXS.roar();
 at(330,()=>{shake=15;red=1;smoke=1.6;act(ship,'hurt');slide(ship,-30,220);FXS.hit();FXS.alarm();boom(sx()+60,sy()-20,9,'#f4f4fa','#aebfe6');for(let i=0;i<12;i++)add('blob',sx()+rnd(0,90),sy()+rnd(-60,30),rnd(-260,120),rnd(-300,-30),rnd(.5,1.1),{r:rnd(5,12),c:i%3?'#fbfbff':'#aebfe6',gy:800});
  if(!RM){const t0=T,s=()=>{const u=(T-t0)/620;if(u>=1){ship.sp=0;return;}ship.sp=-(1-Math.pow(1-u,2))*TAU;at(12,s);};s();}
  if(!G.rev&&!G.boss&&!G.cur.re&&!G.cur.rescue)[-1,1].forEach(s=>add('half',sx(),sy()-150,s*46,-60,1.15,{r:32,s,gy:240}));if(pet){pet.s='lost';pet.te=T;}});
 at(700,()=>{act(mon,'idle');mon.fast=true;slide(mon,0,440);});}
/* ---------- 接到原本的遊戲程式 ---------- */
const hide=()=>document.body.classList.add('live');
const _n=nextFill;nextFill=function(){const c=G&&G.cur;_n();if(!PLAYING||!G||!G.cur||G.locked||(G.cur===c&&!$('opts')))return;if($('opts')){hide();document.body.classList.add('inplay');question();}};
const _a=answerFill;answerFill=function(i){if(!G||G.locked)return _a(i);const o=i>=0&&G.opts[i]===G.cur.q.a,b=document.querySelectorAll('#opts .opt')[i],f=$('fb');/* 先讓學生看到畫面，再捲到詳解 */if(f&&!o)f.scrollIntoView=q=>setTimeout(()=>{if(f.isConnected)Element.prototype.scrollIntoView.call(f,q);},950);_a(i);if(mode==='play'){try{o?win(b):lose();}catch(e){console.error(e);}}};
const _b=begin;begin=function(l,o){const t=o.boss?'段考魔王':o.wb?'錯題本':o.rev?'搶救精靈':'第 '+(o.L+1)+' 關',i=o.boss?21:o.rev?22:SI(o.L);mode='';_b(l,o);if(PLAYING)lens(t,R2&&!o.boss&&!o.rev?R2.WT[o.L]:W[i][4],i);};
/* 進關：顯微鏡越放越大，咻地縮小鑽進去 */
function lens(t,s,i){if(RM)return;document.querySelectorAll('.lens').forEach(e=>e.remove());const d=document.createElement('div');d.className='lens';d.style.setProperty('--c',W[i][0][1]);d.innerHTML='<i class="rim"></i><div class="mag"><b>×10</b><b>×100</b><b>×1000</b></div><div class="lt"><b>'+t+'</b><span>'+s+'</span></div>';document.body.append(d);setTimeout(()=>d.remove(),1500);FXS.zoom();}
const _m=setMode;setMode=function(i){_m(i);if(!$('prep').classList.contains('on'))return;const x=$('prepBox').querySelector('.trio'),h=$('prepBox').querySelector('h2');if(!x)return;hide();const k=SI(i),w=W[k];x.className='scn';x.innerHTML='<div class="ttl2"><small>課本 '+LVS[i][1]+'</small><b><em>第 '+(i+1)+' 關</em>'+LVS[i][0]+'</b></div><div class="bossn">關主・'+w[3]+'</div>';if(h)h.remove();
 mount(x,'intro',k);fxi=0;ship=ship0();mon=mon0();par=[0,1,2].map(j=>({t:i*3+j}));ship.x=ship.xa=-VW*.5;slide(ship,0,900);act(ship,'boost');warp=.7;at(900,()=>act(ship,'fly'));enter(900);
 const more=()=>at(3400,()=>{if(mode!=='intro')return;act(mon,'atk');slide(mon,-50,260);FXS.roar();at(460,()=>{act(mon,'idle');slide(mon,0,320);});at(900,()=>{warp=.5;act(ship,'boost');fxi=(fxi+1)%3;});at(1500,()=>act(ship,'fly'));more();});more();};
function ending(p,i,box){hide();const o=box.querySelector('.trio');if(!o)return;o.className='scn end';o.innerHTML='';const keep=par.slice();mount(o,p?'win':'lose',i);fxi=0;ship=ship0();mon=mon0();mon.on=true;mon.ld=1;par=keep;
 if(p){act(ship,'cheer');act(mon,'dizzy');cheer=true;const f=()=>{if(mode!=='win')return;const x=rnd(VW*.08,VW*.95),y=rnd(40,190),c=pk(CF);for(let k=0;k<20;k++){const a=k/20*TAU,v=rnd(100,160);add('twk',x,y,cos(a)*v,sin(a)*v,rnd(.8,1.3),{r:rnd(9,15),c,gy:60});}for(let k=0;k<5;k++)add('conf',rnd(0,VW),-10,rnd(-30,30),rnd(80,150),3,{r:rnd(5,9),c:pk(CF)});at(rnd(380,760),f);};at(250,f);const l=()=>{if(mode==='win'&&!RM)loopFly(900);at(3200,l);};at(500,l);}
 else{act(ship,'hurt');ship.t-=600;mon.fast=true;par=[];const s=()=>{if(mode!=='lose')return;smoke=.6;at(900,s);};s();}}
const _f=finish;finish=function(r){const i=G.rev?22:SI(G.L);_f(r);const b=$('resBox'),s={S:3,A:2,B:1}[r]||0,p=!!G.rev||s>=2||!!G.rescueOk;document.body.classList.remove('inplay');ending(p,i,b);dress(b,s);grown();};
const _fb=finishBoss;finishBoss=function(){_fb();document.body.classList.remove('inplay');ending(G.r/G.total>=.7,21,$('resBox'));dress($('resBox'),0);grown();};
/* 結算：星星一顆一顆蓋上、分數跳動 */
function dress(b,s){const r=b.querySelector('.rstars');if(r)r.innerHTML=[0,1,2].map(i=>'<i class="'+(i<s?'on':'')+'" style="animation-delay:'+(.35+i*.32)+'s">★</i>').join('');if(r)for(let i=0;i<s;i++)setTimeout(()=>tone(660+i*220,.18,'triangle',.09),560+i*320);const c=b.querySelector('.rscore');if(c&&!RM){const m=/^(\d+)( 分)$/.exec(c.textContent);if(m){const t=+m[1],t0=performance.now();(function f(n){const u=cl((n-t0)/900);c.textContent=Math.round(t*eo(u))+m[2];if(u<1&&c.isConnected)requestAnimationFrame(f);})(t0);}}}
/* 領獎：扭蛋掉下來、打開、獎品跳出來 */
const _p=addPts;addPts=function(n){if(!REC)return _p(n);const a=babyNow().n;_p(n);const b=babyNow().n;if(b>a&&PLAYING&&$('play').classList.contains('on')&&b<=NP)setTimeout(()=>{const st=$('stage'),p=PRIZES[b-1];if(!PLAYING||!p||!st)return;const d=document.createElement('div');d.className='egg';d.innerHTML='<i class="ry"></i><i class="cap a"></i><i class="cap b"></i><span class="gi">'+p[1]+'</span><b>領到'+p[0]+'！</b>';st.append(d);FXS.gift();setTimeout(()=>d.remove(),1900);},1050);};
/* 長大：DNA 旋轉的光裡變身 */
let EVO=null;const _bn=babyNews;babyNews=function(x){const r=_bn(x);if(r&&r.grew)EVO={from:r.from,to:r.stage};return r;};
function grown(){if(EVO)setTimeout(evolve,1500);}
const _fl=flushBadges;flushBadges=function(){if(EVO||document.querySelector('.evo'))return;_fl();};
function evolve(){if(!EVO||PLAYING||document.querySelector('.evo'))return;const e=EVO,a=avOf(REC.av)||AV_DEF,k=n=>'ax/k/'+a.g+n+'_'+a.sk+'.webp',d=document.createElement('div');d.className='evo';d.innerHTML='<i class="ry"></i><div class="dna">'+Array.from({length:14},(_,i)=>'<i style="--i:'+i+'"></i>').join('')+'</div><div class="nb">咦？細胞在發光…</div><div class="ek"><img class="a" src="'+k(e.from)+'" alt=""><img class="b" src="'+k(e.to)+'" alt=""></div><div class="en"><b>寶寶長大了！</b><span>'+ageName(e.from,a.g)+' → <em>'+ageName(e.to,a.g)+'</em></span></div><button class="btn red big">太棒了！</button>';document.body.append(d);[0,1,2,3,4,5,6].forEach(i=>setTimeout(()=>tone(392*Math.pow(1.122,i*2),.14,'triangle',.07),300+i*(210-i*14)));setTimeout(()=>{if(d.isConnected){FXS.up();confetti(90);}},1850);const x=()=>{EVO=null;d.remove();setTimeout(_fl,200);};d.querySelector('button').onclick=x;setTimeout(()=>{d.onclick=x;},2600);}
const _g=goMap;goMap=function(){document.body.classList.remove('inplay');_g();if(EVO&&$('map').classList.contains('on')){if(document.querySelector('.cel'))EVO=null;else evolve();}};
const _s=show;show=function(id){_s(id);if(id!=='play')document.body.classList.remove('inplay');};
window.__amyStage={W,IM,cv,get state(){return {mode,sc,VW,ship:ship.a,mon:mon.a,on:mon.on,pet:pet&&pet.s,par:par.length,parts:pt.length,T,vel};},step(ms,d){d=d||.033;fit();for(let i=Math.round(ms/1000/d);i>0;i--)step(d);cancelAnimationFrame(raf);raf=0;},size(w,h){cv.width=w;cv.height=h;K=h/HT;VW=w/K;}};
})();
