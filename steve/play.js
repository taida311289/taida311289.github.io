/* ===== 史帝寶：闖關裡面的華麗場景（題目、計分、進度、登入都用原本的程式，這裡只畫畫面） ===== */
(function(){'use strict';
const R2=window.RD&&RD.R2||null;
const V='1',A='p/',HT=440,FOOT=366,NW=2404;            /* 場景圖的高度、地面線、寬度 */
const S0={'7':0,'8':6,'9':12}[GR],SI=i=>R2?R2.SC[i]:S0+i;   /* 第幾關用哪個場景 */
/* 每一關：天空[上,中,下]、星星、三個觀念各自的天氣或特效、關主名字 */
const W=[
 [['#3f9fe6','#a9dcf8','#e9f7ff'],0,['rain','leaf','storm'],'颱風橡皮怪'],
 [['#3aa0dc','#a4e0f4','#eefaff'],0,['drop','mist','heat'],'洪水橡皮怪'],
 [['#5aa9d8','#ffe3b3','#fff2d6'],0,['drop','leaf','spark'],'海盜橡皮怪'],
 [['#3b2f7d','#b8608f','#ffb277'],1,['fly','paper','feather'],'燈籠橡皮怪'],
 [['#48aef0','#b7e6fb','#f2fbff'],0,['petal','confetti','note'],'吵鬧橡皮怪'],
 [['#4c9fd6','#c8e8dc','#fff0cf'],0,['leaf','ember','mist'],'迷霧橡皮怪'],
 [['#6fb2ec','#ffd3e2','#fff1f4'],0,['petal','snow','maple'],'火山橡皮怪'],
 [['#1d1a55','#8a4aa8','#ff9d9d'],1,['spark','snow','note'],'霓虹橡皮怪'],
 [['#5a7ea6','#f0c08a','#ffe5c0'],0,['smoke','spark','paper'],'砲艦橡皮怪'],
 [['#2a2560','#a35c86','#ffb98a'],1,['fly','paper','petal'],'高帽橡皮怪'],
 [['#45a8ec','#b4e4fb','#f0fbff'],0,['confetti','leaf','paper'],'公文橡皮怪'],
 [['#6b9bf0','#ffd9ec','#fff4e6'],0,['confetti','paper','star'],'謠言橡皮怪'],
 [['#1f94e6','#8fe0fb','#fff0cf'],0,['heat','leaf','bubble'],'珊瑚橡皮怪'],
 [['#101a52','#2a6a8f','#a7e0ea'],1,['snow','aurora','drop'],'冰霜橡皮怪'],
 [['#5a93cf','#ffe0b0','#fff1d8'],0,['star','paper','smoke'],'蒸汽橡皮怪'],
 [['#3d6fc4','#f5c9b4','#ffe9cf'],0,['firework','paper','confetti'],'暴君橡皮怪'],
 [['#59b4ee','#ffe6b0','#fff6dc'],0,['leaf','coin','bubble'],'詐騙橡皮怪'],
 [['#4aa3e4','#bfe3f6','#fff0d8'],0,['spark','confetti','star'],'加班橡皮怪'],
 [['#1a0d40','#7a2f86','#e0609a'],1,['ember','storm','paper'],'段考魔王'],
 [['#1f1a4a','#6a3f7a','#c9805a'],1,['fly','paper','star'],'偷書橡皮怪']];
const IM={},im=u=>IM[u]||(IM[u]=Object.assign(new Image(),{decoding:'async',src:A+u+'?v='+V})),ok=i=>i&&i.complete&&i.naturalWidth>0;
/* 畫面自己的亂數，不動到出題的亂數 */
let sd=Date.now()%2147483646+1;const rr=()=>(sd=sd*16807%2147483647)/2147483647,pk=a=>a[Math.floor(rr()*a.length)];
const ic=e=>img(e3src(e)),rnd=(a,b)=>a+rr()*(b-a),TAU=Math.PI*2,cl=x=>x<0?0:x>1?1:x,io=x=>{x=cl(x);return x*x*(3-2*x);},eo=x=>1-Math.pow(1-cl(x),3);
/* ---------- 聲音：揮筆、打中、落地、開寶箱 ---------- */
function noise(d,f0,f1,v,when){if(!SOUND)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const t=AC.currentTime+(when||0),n=Math.floor(AC.sampleRate*d),b=AC.createBuffer(1,n,AC.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(rr()*2-1)*(1-i/n);const s=AC.createBufferSource(),q=AC.createBiquadFilter(),g=AC.createGain();s.buffer=b;q.type='bandpass';q.Q.value=.8;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.value=v;s.connect(q);q.connect(g);g.connect(AC.destination);s.start(t);}catch(e){}}
const FXS={whoosh:()=>noise(.22,500,2600,.16),hit:()=>{noise(.18,1800,300,.30);tone(150,.16,'triangle',.20);},land:()=>{noise(.16,260,90,.28);tone(85,.14,'sine',.2);},wipe:()=>noise(.42,2400,500,.16),up:()=>[523,659,784,1047,1319].forEach((f,i)=>tone(f,.22,'triangle',.08,i*.07)),chest:()=>{noise(.2,300,1500,.12);[784,988,1319].forEach((f,i)=>tone(f,.25,'sine',.09,.12+i*.08));}};
/* ---------- 舞台：一張畫布，場景跟著答題往前走 ---------- */
const cv=document.createElement('canvas');cv.id='stg';cv.setAttribute('aria-hidden','true');const g=cv.getContext('2d');
let K=1,VW=800,T=0,last=0,mode='',sc=0,fxi=0,cam=0,camA=0,camB=0,camT0=0,camD=1,shake=0,flash=0,dark=0,evs=[],pt=[],par=[],hero,mon,pet,arc=null,streak0=0,gold=false,ltn=0,seen=0,cheerAll=false;
const H0=()=>({a:'ready',t:T,x:0,xa:0,xb:0,xt:0,xd:1}),M0=()=>({a:'idle',t:T,x:0,xa:0,xb:0,xt:0,xd:1,on:false,y:0,fly:0});
hero=H0();mon=M0();
const at=(ms,f)=>evs.push({t:T+ms,f}),slide=(o,to,ms)=>{o.xa=o.x;o.xb=to;o.xt=T;o.xd=ms;},act=(o,a)=>{o.a=a;o.t=T;};
const hx=()=>VW*.27+hero.x,mx=()=>VW*.735+mon.x;
function hframe(){const d=T-hero.t;switch(hero.a){case'run':return 6+Math.floor(d/62)%8;case'atk':return 14+Math.min(7,Math.floor(d/72));case'hurt':return d<100?22:d<290?23:24+Math.floor(d/480)%2;case'cheer':return 26+Math.floor(d/105)%6;}return Math.floor(d/125)%6;}
function mframe(){const d=T-mon.t;switch(mon.a){case'atk':return 8+Math.min(4,Math.floor(d/105));case'hit':return d<90?13:14+Math.floor(d/110)%2;case'dizzy':return 16;}return Math.floor(d/(mon.fast?80:115))%8;}
/* ---------- 粒子 ---------- */
function dot(x,y,r,c0,c1){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,c0);q.addColorStop(1,c1);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);}
const CF=['#ff5a4f','#ffc53a','#36b7f0','#5fd16a','#b98bf2','#ff8fc8'];
function add(k,x,y,vx,vy,l,o){if(REDUCE&&k!=='ring')return;if(pt.length<230)pt.push(Object.assign({k,x,y,vx,vy,l,l0:l,r:4,c:'#fff',a:rnd(0,6),w:rnd(-6,6),gy:0},o));}
function burst(x,y,n,c){for(let i=0;i<n;i++){const a=rnd(0,TAU),v=rnd(120,460);add('star',x,y,Math.cos(a)*v,Math.sin(a)*v-80,rnd(.4,.9),{r:rnd(7,17),c:c||CF[i%6],gy:500});}for(let i=0;i<n;i++)add('crumb',x,y,rnd(-260,300),rnd(-420,-60),rnd(.5,1),{r:rnd(4,10),c:i%2?'#f4f4fa':'#9fb6e8',gy:1100});}
function dust(x,n){for(let i=0;i<n;i++)add('puff',x+rnd(-60,60),FOOT+rnd(-4,8),rnd(-90,90),rnd(-50,-8),rnd(.35,.7),{r:rnd(12,26),c:'rgba(255,250,235,.75)'});}
const R0={rain:[70],storm:[95],drop:[9],leaf:[9],maple:[9],petal:[11],snow:[22],fly:[4],ember:[14],spark:[8],paper:[3.2],feather:[3.2],confetti:[13],coin:[5],note:[2.6],bubble:[5],star:[5],smoke:[3.2],mist:[1.6],heat:[4],firework:[1.1],aurora:[7]};
let acc=0;
function weather(dt){const k=W[sc][2][fxi];if(REDUCE)return;acc+=dt*(R0[k]||[0])[0];while(acc>1){acc--;const x=rnd(-40,VW+160);
  if(k==='rain'||k==='storm')add('rain',x+80,-20,k==='storm'?-420:-170,rnd(760,980),.62,{r:k==='storm'?22:16});
  else if(k==='leaf')add('leaf',-30,rnd(20,300),rnd(120,260),rnd(-10,50),4,{r:rnd(6,11),c:['#7cc24a','#a5d64f','#ffcf4a'][acc*3|0]||'#7cc24a'});
  else if(k==='maple')add('leaf',x,-10,rnd(-60,20),rnd(50,95),6,{r:rnd(7,12),c:pk(['#e8542c','#f59a35','#d93a2c'])});
  else if(k==='petal')add('leaf',x,-10,rnd(-70,-10),rnd(45,85),7,{r:rnd(5,9),c:pk(['#ffb3cd','#ffd6e3','#ff94b8'])});
  else if(k==='snow')add('dot',x,-10,rnd(-40,10),rnd(45,95),8,{r:rnd(2,5.5),c:'#fff',sw:1});
  else if(k==='fly')add('glow',x,rnd(120,380),rnd(-18,18),rnd(-22,6),3.6,{r:rnd(9,16),c:'255,214,110'});
  else if(k==='ember')add('glow',x,HT,rnd(-20,30),rnd(-120,-60),3,{r:rnd(6,12),c:sc===18?'214,120,255':'255,150,60'});
  else if(k==='spark'||k==='star')add('twk',x,rnd(20,330),0,-8,1.3,{r:rnd(6,13),c:'#fff4b0'});
  else if(k==='paper'||k==='feather')add(k==='paper'?'paper':'leaf',x,-20,rnd(-50,30),rnd(45,80),7,{r:k==='paper'?rnd(9,14):rnd(8,13),c:k==='paper'?'#fffdf2':pk(['#fff','#f3d9b0','#cfe3f2'])});
  else if(k==='confetti')add('conf',x,-10,rnd(-30,30),rnd(70,130),6,{r:rnd(5,8),c:pk(CF)});
  else if(k==='coin')add('coin',x,-14,rnd(-10,10),rnd(110,190),4,{r:rnd(9,14),c:'#ffc62e'});
  else if(k==='note')add('note',x,HT-60,rnd(-14,14),rnd(-70,-40),4.4,{r:rnd(20,30),c:pk(CF)});
  else if(k==='bubble')add('bub',x,HT,rnd(-10,10),rnd(-80,-40),5,{r:rnd(6,15)});
  else if(k==='drop')add('twk',x,rnd(285,345),0,0,1,{r:rnd(6,12),c:'#e6fbff'});
  else if(k==='smoke')add('puff',x,rnd(40,190),rnd(10,40),rnd(-22,-8),3.4,{r:rnd(26,52),c:'rgba(245,245,250,.32)'});
  else if(k==='mist')add('puff',-80,rnd(200,350),rnd(50,90),0,7,{r:rnd(70,120),c:'rgba(255,255,255,.26)'});
  else if(k==='heat')add('glow',x,rnd(200,400),0,rnd(-34,-14),2.6,{r:rnd(12,26),c:'255,220,130'});
  else if(k==='aurora')add('dot',x,-10,rnd(-14,14),rnd(25,50),9,{r:rnd(1.6,3.4),c:'#e9ffff',sw:1});
  else if(k==='firework'){const y=rnd(40,150),c=pk(CF);for(let i=0;i<18;i++){const a=i/18*TAU,v=rnd(90,130);add('twk',x*.9,y,Math.cos(a)*v,Math.sin(a)*v,rnd(.8,1.2),{r:rnd(6,10),c,gy:60});}}}
  if(k==='storm'){ltn-=dt;if(ltn<-rnd(2.2,5)){ltn=.28;}}else ltn=0;}
function drawP(dt){pt=pt.filter(p=>(p.l-=dt)>0&&p.y<HT+60&&p.y>-140);for(const p of pt){p.vy+=p.gy*dt;p.x+=(p.vx+(p.sw?26*Math.sin(p.a+p.l*2):0))*dt;p.y+=p.vy*dt;p.a+=p.w*dt;const f=Math.min(1,p.l/p.l0*2.4),x=p.x,y=p.y,r=p.r;g.globalAlpha=f;
  switch(p.k){case'rain':g.strokeStyle='rgba(214,240,255,.75)';g.lineWidth=2.4;g.beginPath();g.moveTo(x,y);g.lineTo(x-p.vx*.022,y-r);g.stroke();break;
   case'dot':g.fillStyle=p.c;g.beginPath();g.arc(x,y,r,0,TAU);g.fill();break;
   case'glow':dot(x,y,r*2,'rgba('+p.c+','+(.55+.45*Math.sin(p.a*2))+')','rgba('+p.c+',0)');break;
   case'puff':dot(x,y,r*(1.6-.6*p.l/p.l0),p.c,'rgba(255,255,255,0)');break;
   case'leaf':g.save();g.translate(x,y);g.rotate(p.a);g.scale(1,Math.abs(Math.sin(p.a*.8))*.7+.25);g.fillStyle=p.c;g.beginPath();g.ellipse(0,0,r,r*.55,0,0,TAU);g.fill();g.restore();break;
   case'conf':g.save();g.translate(x,y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-r,-r*.5,r*2,r*Math.abs(Math.cos(p.a*1.3))+1);g.restore();break;
   case'paper':g.save();g.translate(x,y);g.rotate(Math.sin(p.a*.6)*.6);g.fillStyle=p.c;g.fillRect(-r,-r*1.3,r*2,r*2.6);g.fillStyle='#a9b8d6';for(let i=0;i<3;i++)g.fillRect(-r*.7,-r*.8+i*r*.7,r*1.4,2);g.restore();break;
   case'coin':g.fillStyle='#e39a14';g.beginPath();g.ellipse(x,y,r*Math.abs(Math.cos(p.a))+1.5,r,0,0,TAU);g.fill();g.fillStyle=p.c;g.beginPath();g.ellipse(x,y,r*.76*Math.abs(Math.cos(p.a))+1,r*.76,0,0,TAU);g.fill();break;
   case'note':g.fillStyle=p.c;g.font='900 '+r+'px sans-serif';g.fillText(p.a%2>1?'♪':'♫',x+8*Math.sin(p.l*3),y);break;
   case'bub':g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=2;g.beginPath();g.arc(x,y,r,0,TAU);g.stroke();g.fillStyle='rgba(255,255,255,.7)';g.beginPath();g.arc(x-r*.35,y-r*.35,r*.2,0,TAU);g.fill();break;
   case'twk':case'star':{g.fillStyle=p.c;const q=r*(p.k==='twk'?Math.sin(Math.PI*Math.min(1,p.l/p.l0)):1);g.save();g.translate(x,y);g.rotate(p.k==='star'?p.a:0);g.beginPath();const n=p.k==='star'?5:4;for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,d=i%2?q*(n===5?.45:.22):q;g.lineTo(Math.cos(a)*d,Math.sin(a)*d);}g.closePath();g.fill();g.restore();break;}
   case'crumb':g.save();g.translate(x,y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-r/2,-r/2,r,r*.8);g.restore();break;
   case'ring':g.strokeStyle=p.c;g.lineWidth=r*(p.l/p.l0);g.beginPath();g.arc(x,y,(1-p.l/p.l0)*p.R+12,0,TAU);g.stroke();break;
   case'icon':{const i=ic(p.e);if(ok(i)){g.save();g.translate(x,y);g.rotate(p.a);g.drawImage(i,-r,-r,r*2,r*2);g.restore();}break;}
   case'half':{const i=ic('❤️');if(ok(i)){g.save();g.translate(x,y);g.rotate(p.s*(1-p.l/p.l0)*.9);g.beginPath();g.moveTo(0,-r);g.lineTo(5,-r*.4);g.lineTo(-5,0);g.lineTo(5,r*.4);g.lineTo(0,r);g.lineTo(p.s*r,r);g.lineTo(p.s*r,-r);g.closePath();g.clip();g.drawImage(i,-r,-r,r*2,r*2);g.restore();}break;}}}
 g.globalAlpha=1;}
/* ---------- 畫一格 ---------- */
function sprite(i,f,cols,w,h,x,y,ax,ay,s,rot,fl){if(!ok(i))return;g.save();g.translate(x,y);if(rot)g.rotate(rot);g.scale(fl?-s:s,s);g.drawImage(i,(f%cols)*w,Math.floor(f/cols)*h,w,h,-ax,-ay,w,h);g.restore();}
const shadow=(x,w,a)=>{g.fillStyle='rgba(30,16,0,'+a+')';g.beginPath();g.ellipse(x,FOOT+1,w,w*.17,0,0,TAU);g.fill();};
function petDraw(p,x,y,s,run,rot,al){const b=p.t%9,sh=im('pet'+b+'.webp');g.globalAlpha=al==null?1:al;const f=run?12+Math.floor((T+p.t*70)/58)%10:Math.floor((T+p.t*130)/105)%12;sprite(sh,f,6,160,200,x,y,80,185,s,rot,run);const e=ic(PETDEF[p.t][1]);if(ok(e)){const q=62*s;g.drawImage(e,x+(run?-1:1)*34*s-q/2,y-52*s-q*.4,q,q);}g.globalAlpha=1;}
function draw(dt){const w=W[sc],n=im('n'+sc+'.webp'),f=im('f'+sc+'.webp');
 if(streak0)streak0=Math.max(0,streak0-dt);const m=NW-VW,c=cam*m,sx=shake>0?rnd(-1,1)*shake:0,sy=shake>0?rnd(-1,1)*shake*.6:0;shake=Math.max(0,shake-dt*34);
 g.setTransform(K,0,0,K,sx*K,sy*K);
 const q=g.createLinearGradient(0,0,0,330);q.addColorStop(0,w[0][0]);q.addColorStop(.62,w[0][1]);q.addColorStop(1,w[0][2]);g.fillStyle=q;g.fillRect(-20,-20,VW+40,HT+40);
 if(w[1]){g.fillStyle='#fff';for(let i=0;i<34;i++){const a=.35+.5*Math.sin(T*.0016+i*2.1);g.globalAlpha=Math.max(.08,a);g.fillRect((i*137.3%1000)/1000*VW,(i*71.7%190),i%5?2.2:3.6,i%5?2.2:3.6);}g.globalAlpha=1;dot(VW*.82,74,72,'rgba(255,246,214,.85)','rgba(255,246,214,0)');g.fillStyle='#fff6d6';g.beginPath();g.arc(VW*.82,74,25,0,TAU);g.fill();}
 else{dot(VW*.84,66,150,'rgba(255,250,214,.95)','rgba(255,250,214,0)');g.save();g.translate(VW*.84,66);g.rotate(T*.00008);g.fillStyle='rgba(255,250,205,.16)';for(let i=0;i<12;i++){g.rotate(TAU/12);g.beginPath();g.moveTo(0,0);g.lineTo(400,-34);g.lineTo(400,34);g.fill();}g.restore();}
 const k=w[2][fxi];if(k==='aurora')for(let j=0;j<3;j++){const q2=g.createLinearGradient(0,20,0,230);q2.addColorStop(0,'rgba(90,255,190,0)');q2.addColorStop(.5,['rgba(90,255,190,.45)','rgba(120,200,255,.35)','rgba(210,130,255,.32)'][j]);q2.addColorStop(1,'rgba(90,255,190,0)');g.fillStyle=q2;g.beginPath();for(let x=-10;x<=VW+10;x+=24)g.lineTo(x,60+j*22+26*Math.sin(x*.008+T*.0006+j*2));for(let x=VW+10;x>=-10;x-=24)g.lineTo(x,150+j*24+34*Math.sin(x*.007+T*.0005+j));g.fill();}
 const cd=img(e3src('☁️'));if(ok(cd)&&sc!==18&&sc!==19){g.globalAlpha=w[1]?.35:.92;[[0,38,130,.010],[.42,12,96,.016],[.75,62,112,.013]].forEach(a=>{const x=((a[0]*(VW+200)+T*a[3]-c*.12)%(VW+260)+VW+260)%(VW+260)-150;g.drawImage(cd,x,a[1],a[2],a[2]);});g.globalAlpha=1;}
 if(!w[1]&&k!=='storm'){g.strokeStyle='rgba(60,70,90,.55)';g.lineWidth=2.6;for(let i=0;i<4;i++){const x=(T*.045+i*46+(i%2)*20)%(VW+500)-80,y=92+i*13*(i%2?1:-1)+8*Math.sin(T*.001+i),u=7*Math.sin(T*.011+i);g.beginPath();g.moveTo(x-11,y-u);g.quadraticCurveTo(x-4,y-3,x,y);g.quadraticCurveTo(x+4,y-3,x+11,y-u);g.stroke();}}
 if(ok(f)){const fw=f.naturalWidth,fx=-c*.30;g.drawImage(f,fx,0);if(fx+fw<VW)g.drawImage(f,fx+fw-2,0);}
 if(ok(n)){const x0=Math.max(0,c-20);g.drawImage(n,x0,0,Math.min(NW-x0,VW+40),HT,x0-c,0,Math.min(NW-x0,VW+40),HT);}else{g.fillStyle='#8fc85a';g.fillRect(-20,300,VW+40,160);g.fillStyle='#e6cc95';g.fillRect(-20,FOOT-26,VW+40,40);}
 if(k==='storm'){g.fillStyle='rgba(20,28,60,.30)';g.fillRect(-20,-20,VW+40,HT+40);if(ltn>0){g.fillStyle='rgba(240,248,255,'+ltn*1.6+')';g.fillRect(-20,-20,VW+40,HT+40);g.strokeStyle='#fffbe0';g.lineWidth=5;g.beginPath();let x=VW*.55,y=-10;g.moveTo(x,y);for(let i=0;i<6;i++){x+=((i*37)%29)-13;y+=46;g.lineTo(x,y);}g.stroke();}}
 if(k==='heat'){g.fillStyle='rgba(255,176,60,.16)';g.fillRect(-20,-20,VW+40,HT+40);}
 if(gold){g.save();g.translate(mx(),FOOT-120);g.rotate(T*.0006);g.fillStyle='rgba(255,214,60,.42)';for(let i=0;i<10;i++){g.rotate(TAU/10);g.beginPath();g.moveTo(0,0);g.lineTo(330,-46);g.lineTo(330,46);g.fill();}g.restore();dot(mx(),FOOT-110,190,'rgba(255,236,130,.75)','rgba(255,220,80,0)');}
 for(const o of[hero,mon])o.x=o.xa+(o.xb-o.xa)*io((T-o.xt)/o.xd);
 /* 救回來的小夥伴排在後面 */
 par.forEach((p,i)=>{const tx=hx()-104-i*62;if(p.x==null)p.x=tx;const d=tx-p.x,mv=Math.abs(d)>3||hero.a==='run';p.x+=d*Math.min(1,dt*6);const hop=cheerAll||hero.a==='cheer'?Math.abs(Math.sin(T*.007+i))*26:0;shadow(p.x,26,.22);petDraw(p,p.x,FOOT+4-hop-(p.y||0),.52,mv&&!hop,0);if(p.y>0){p.v=(p.v||0)+1500*dt;p.y=Math.max(0,p.y-p.v*dt);if(!p.y&&p.v>300){p.y=.1;p.v=-p.v*.4;}else if(!p.y)p.v=0;}});
 /* 關主 */
 if(mon.on){const b=sc===18,ms=im('m'+sc+'.webp'),d=T-mon.t;let y=0,x=mx(),r=0,s=b?1:1;if(mon.fall){const u=cl((T-mon.fall)/330);y=-(1-u*u)*430;if(u>=1&&!mon.ld){mon.ld=1;shake=b?12:7;dust(x,9);if(mode==='play'||mode==='intro')FXS.land();}}
  if(mon.fly){const u=(T-mon.fly)/700;x+=u*VW*.42;y-=Math.sin(Math.min(1,u)*1.75)*330;r=u*11;s*=Math.max(.05,1-u*.86);if(u>=1){mon.on=false;mon.fly=0;for(let i=0;i<6;i++)add('twk',x+rnd(-14,14),FOOT+y-20+rnd(-14,14),rnd(-40,40),rnd(-40,40),rnd(.4,.8),{r:rnd(12,26),c:'#fff6b0'});}}
  if(mon.on){if(!mon.fly)shadow(x,(b?96:66)*(1-Math.min(.6,-y/600)),.30);const z=b?420:340;sprite(ms,mframe(),8,z,z,x,FOOT+y+3+(mon.fly?-100:0),z/2,mon.fly?z*.62:z*.91,s,r);
   if(mon.a==='dizzy')for(let i=0;i<4;i++){const a=T*.004+i*TAU/4;g.fillStyle='#ffd447';const X=x-10+Math.cos(a)*64,Y=FOOT-(b?300:232)+Math.sin(a)*15;g.beginPath();for(let j=0;j<10;j++){const e=j*Math.PI/5-1.57,q3=j%2?5:12;g.lineTo(X+Math.cos(e)*q3,Y+Math.sin(e)*q3);}g.fill();}}}
 /* 被抓走、關在泡泡裡的小夥伴 */
 if(pet){const u=cl((T-pet.t0)/380),bx=mx()-(sc===18?150:126),by=FOOT-196+9*Math.sin(T*.0032)-(1-eo(u))*330;if(pet.s==='cage'||pet.s==='erase'){const al=pet.s==='erase'?1-cl((T-pet.te)/700):1;petDraw(pet,bx,by+40,.5,false,.10*Math.sin(T*.004),al);if(pet.s==='cage'){const q4=g.createRadialGradient(bx-18,by-24,6,bx,by,58);q4.addColorStop(0,'rgba(255,255,255,.75)');q4.addColorStop(.4,'rgba(190,232,255,.20)');q4.addColorStop(.92,'rgba(150,205,255,.34)');q4.addColorStop(1,'rgba(255,255,255,.9)');g.fillStyle=q4;g.beginPath();g.arc(bx,by,56,0,TAU);g.fill();g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=2.5;g.stroke();}pet.x=bx;pet.y=by;if(al<=0)pet=null;}}
 /* 史帝寶（學生自己養的那一位） */
 const hs=im('h/'+pid+'.webp');shadow(hx(),58,.30);if((G&&G.combo>=3&&mode==='play')&&!REDUCE){dot(hx(),FOOT-74,124,'rgba(255,150,40,.42)','rgba(255,120,20,0)');if(rr()<.45)add('glow',hx()+pk([-1,1])*rnd(44,74),FOOT-rnd(0,30),rnd(-20,20),rnd(-190,-90),.6,{r:rnd(7,13),c:pk(['255,140,30','255,200,70','255,90,30'])});}
 if(hero.a==='run'||(hero.a==='atk'&&T-hero.t<330)){if(rr()<.3)dust(hx()-46,1);}
 if(streak0>0){g.strokeStyle='rgba(255,255,255,.75)';g.lineWidth=5;for(let i=0;i<5;i++){g.beginPath();g.moveTo(hx()-60-i*9,FOOT-30-i*36);g.lineTo(hx()-170-i*21,FOOT-30-i*36);g.stroke();}}
 if(ok(hs))sprite(hs,hframe(),8,320,340,hx(),FOOT+3,138.5,304,+pid[2]>4?.9:1,0);else{const b0=im('petS.webp');sprite(b0,Math.floor(T/110)%12,6,160,200,hx(),FOOT+3,80,185,.95,0);}
 /* 揮筆的光 */
 if(arc){const u=(T-arc.t)/260;if(u>=1)arc=null;else if(u>=0){g.save();g.translate(arc.x,arc.y);g.rotate(.15);for(let j=0;j<3;j++){g.strokeStyle=['rgba(255,200,40,','rgba(255,240,150,','rgba(255,255,255,'][j]+(1-u)+')';g.lineWidth=[40,24,9][j]*(1-u*.6);g.lineCap='round';g.beginPath();g.arc(0,0,118+j*6,-2.1+u*.8,-2.1+u*.8+1.9*eo(u*1.7));g.stroke();}g.restore();}}
 if(wipeT){const u=(T-wipeT)/620;if(u>=1)wipeT=0;else{g.strokeStyle='rgba(255,255,255,'+(.92*(1-Math.max(0,u-.45)/.55))+')';g.lineWidth=58;g.lineCap='round';g.lineJoin='round';g.beginPath();const L=eo(u*1.9),P=[[mx()-70,130],[hx()+96,250],[hx()+120,150],[hx()-50,300],[hx()+30,190],[hx()-110,340]];g.moveTo(...P[0]);let tot=L*(P.length-1);for(let i=1;i<P.length&&tot>0;i++,tot--){const z=Math.min(1,tot);g.lineTo(P[i-1][0]+(P[i][0]-P[i-1][0])*z,P[i-1][1]+(P[i][1]-P[i-1][1])*z);}g.stroke();}}
 weather(dt);drawP(dt);
 if(flash>0){g.fillStyle='rgba(255,255,255,'+Math.min(.8,flash)+')';g.fillRect(-20,-20,VW+40,HT+40);flash-=dt*5;}
 if(dark>0){const q5=g.createRadialGradient(VW/2,HT/2,120,VW/2,HT/2,VW*.62);q5.addColorStop(0,'rgba(120,0,10,0)');q5.addColorStop(1,'rgba(150,0,14,'+Math.min(.6,dark)+')');g.fillStyle=q5;g.fillRect(-20,-20,VW+40,HT+40);dark-=dt*1.1;}}
let wipeT=0,pid='m10',raf=0,stop=0;
function loop(ts){raf=requestAnimationFrame(loop);if(!cv.isConnected||!cv.offsetParent||document.hidden){last=0;if(!cv.offsetParent&&!--idle){cancelAnimationFrame(raf);raf=0;}return;}idle=40;const dt0=last?Math.min(.05,(ts-last)/1000):.016;last=ts;if(stop>0){stop-=dt0;return;}T+=dt0*1000;
 for(let i=0;i<evs.length;i++)if(evs[i]&&evs[i].t<=T){const f=evs[i].f;evs[i]=null;f();}evs=evs.filter(Boolean);
 cam=camA+(camB-camA)*io((T-camT0)/camD);if(mode==='intro')cam=.13+.13*Math.sin(T*.00016-1.4);
 try{draw(dt0);}catch(e){console.error(e);document.body.classList.remove('live');cancelAnimationFrame(raf);raf=0;}}
let idle=40;
function wake(){idle=40;last=0;if(!raf)raf=requestAnimationFrame(loop);}
function fit(){const b=cv.getBoundingClientRect();if(!b.width)return;const d=Math.min(2,window.devicePixelRatio||1),h=Math.round(b.height*d),w=Math.round(b.width*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}K=h/HT;VW=Math.min(NW-40,w/K);}
if(window.ResizeObserver)new ResizeObserver(fit).observe(cv);else addEventListener('resize',fit);
function mount(el,m,i){el.prepend(cv);mode=m;sc=i;evs=[];pt=[];stop=0;wipeT=0;arc=null;pet=null;gold=false;cheerAll=false;dark=0;const st=REC?babyNow().stage:0;pid=kidId(st,REC&&REC.look);load(i);fit();wake();}
function load(i){im('n'+i+'.webp');im('f'+i+'.webp');im('m'+i+'.webp');im('h/'+pid+'.webp');im('petS.webp');}
const camTo=(v,ms)=>{camA=cam;camB=v;camT0=T;camD=ms;},drop=(ms)=>at(ms,()=>{mon=M0();mon.on=true;mon.fall=T;mon.fast=false;});
/* ---------- 一題開始：往前跑到下一站，關主帶著泡泡從天而降 ---------- */
function question(){const it=G.cur,q=it.q,i=G.rev?19:G.boss?18:SI(G.L),first=mode!=='play'||sc!==i||!cv.isConnected||cv.parentNode!==$('stage');
 if(first){mount($('stage'),'play',i);par=[];hero=H0();mon=M0();cam=camA=camB=0;hero.x=hero.xa=-VW*.42;slide(hero,0,620);act(hero,'run');at(640,()=>act(hero,'ready'));}
 evs=evs.filter(e=>e.keep);stop=0;fxi=q.t%3;gold=!!$('stage').classList.contains('gold');wipeT=0;const boss=!!G.boss;
 const p=cl((G.done-1)/Math.max(1,G.total-1));
 if(!first){if(p>camB+.001){camTo(p,820);act(hero,'run');slide(hero,0,300);at(820,()=>{if(hero.a==='run')act(hero,'ready');});}else{slide(hero,0,250);act(hero,'ready');}}
 pet=null;const wait=first?430:p>camB-.001&&!first?380:80;if(!boss||first||!mon.on){drop(wait);}else{act(mon,'idle');slide(mon,0,300);}
 at(wait+120,()=>{pet={t:q.t,s:'cage',t0:T};});
 if(it.re)at(wait+500,()=>{mon.fast=true;});}
function settle(){evs.forEach(e=>e&&e.f());evs=[];cam=camA=camB;camT0=-1e9;hero.x=hero.xa=hero.xb=0;if(!mon.on){mon=M0();mon.on=true;}mon.fall=0;mon.ld=1;if(pet)pet.t0=-1e9;}
/* ---------- 答對：光點飛進大鉛筆，衝過去把關主打飛，小夥伴歸隊 ---------- */
function win(btn){settle();const boss=!!G.boss,big=!boss&&G.combo>0&&G.combo%5===0,t=G.cur.q.t,p0=pet;if(btn&&!REDUCE){const a=btn.getBoundingClientRect(),b=cv.getBoundingClientRect(),d=document.createElement('i');d.className='orb';d.style.cssText='left:'+(a.left+a.width/2)+'px;top:'+(a.top+a.height/2)+'px;--x:'+(b.left+hx()/VW*b.width-a.left-a.width/2)+'px;--y:'+(b.top+b.height*.62-a.top-a.height/2)+'px';document.body.append(d);setTimeout(()=>d.remove(),330);}
 let z=170;if(big){z=620;const E=[0,1,2].map(k=>PETDEF[Math.floor(t/3)*3+k][1]);act(hero,'cheer');for(let i=0;i<14;i++)at(60+i*36,()=>{const x=mx()+rnd(-130,110);add('icon',x+200,-50,-330,820,.62,{r:rnd(24,38),e:E[i%3],a:rnd(0,1),w:4});if(i%4===0){shake=Math.max(shake,5);FXS.hit();}});}
 at(z,()=>{act(hero,'run');slide(hero,mx()-hx()-(boss?168:142),190);streak0=.22;FXS.whoosh();});
 at(z+150,()=>act(hero,'atk'));
 at(z+390,()=>{arc={t:T,x:hx()+48,y:FOOT-96};});
 at(z+440,()=>{const x=mx()-20,y=FOOT-120;stop=REDUCE?0:.07;flash=.4;shake=big||gold?16:10;FXS.hit();act(mon,'hit');burst(x,y,big?26:16);add('ring',x,y,0,0,.42,{r:16,R:210,c:'rgba(255,255,255,.95)'});add('ring',x,y,0,0,.55,{r:10,R:270,c:'rgba(255,212,70,.9)'});if(gold)for(let i=0;i<22;i++)add('coin',x,y,rnd(-300,300),rnd(-520,-160),1.2,{r:rnd(9,16),c:'#ffd43a',gy:1000});
   if(boss){slide(mon,46,120);at(420,()=>{if(G&&G.r>=G.total)act(mon,'dizzy');else{act(mon,'idle');slide(mon,0,260);}});}else mon.fly=T;
   if(p0&&pet===p0){for(let i=0;i<9;i++)add('bub',p0.x+rnd(-40,40),p0.y+rnd(-40,40),rnd(-90,90),rnd(-120,40),rnd(.3,.6),{r:rnd(5,12)});pet=null;par.unshift({t:p0.t,x:p0.x,y:Math.max(0,FOOT-p0.y-40),v:0});if(par.length>5)par.pop();}});
 at(z+800,()=>{act(hero,'cheer');slide(hero,0,420);});}
/* ---------- 答錯：關主跳過來一擦，小夥伴被擦掉 ---------- */
function lose(){settle();act(mon,'atk');slide(mon,-(mx()-hx())+(G.boss?178:150),300);FXS.whoosh();
 at(330,()=>{wipeT=T;shake=12;dark=.75;act(hero,'hurt');slide(hero,-34,260);FXS.wipe();for(let i=0;i<18;i++)add('crumb',hx()+rnd(-30,90),FOOT-rnd(60,200),rnd(-260,160),rnd(-320,-40),rnd(.5,1.1),{r:rnd(5,12),c:i%3?'#fbfbff':'#aebfe6',gy:900});if(!G.rev&&!G.boss&&!G.cur.re&&!G.cur.rescue)[-1,1].forEach(s=>add('half',hx(),FOOT-235,s*46,-70,1.15,{r:32,s,gy:240}));if(pet){pet.s='erase';pet.te=T;}});
 at(640,()=>{act(mon,'idle');mon.fast=true;slide(mon,0,420);});}
/* ---------- 接到原本的遊戲程式 ---------- */
const hide=()=>document.body.classList.add('live');
const _n=nextFill;nextFill=function(){const c=G&&G.cur;_n();if(!PLAYING||!G||!G.cur||G.locked||G.cur===c&&!$('opts'))return;if($('opts')){hide();document.body.classList.add('inplay');question();}};
const _a=answerFill;answerFill=function(i){if(!G||G.locked)return _a(i);const o=G.opts[i]===G.cur.q.a&&i>=0,b=document.querySelectorAll('#opts .opt')[i],f=$('fb');/* 先讓學生看到畫面，再捲到詳解 */if(f&&!o)f.scrollIntoView=q=>setTimeout(()=>{if(f.isConnected)Element.prototype.scrollIntoView.call(f,q);},900);_a(i);if(mode==='play'){try{o?win(b):lose();}catch(e){console.error(e);}}};
const _b=begin;begin=function(l,o){const t=o.boss?'段考魔王':o.wb?'錯題本':o.rev?'搶救記憶':'第 '+(o.L+1)+' 關',s=o.boss?'20 題大決戰':o.wb||o.rev?'把小夥伴救回來':LVS[o.L][0];mode='';_b(l,o);if(PLAYING)gate(t,s);};
function gate(t,s){if(REDUCE)return;document.querySelectorAll('.gate').forEach(e=>e.remove());const d=document.createElement('div');d.className='gate';d.innerHTML='<i class="l"></i><i class="r"></i><div class="gt"><img src="m/i/1f9ed.webp" alt=""><b>'+t+'</b><span>'+s+'</span></div>';document.body.append(d);setTimeout(()=>d.remove(),1150);FXS.whoosh();}
const _m=setMode;setMode=function(i){_m(i);const x=$('prepBox').querySelector('.trio'),h=$('prepBox').querySelector('h2');if(!$('prep').classList.contains('on')||!x)return;hide();const w=W[SI(i)];x.className='scn';x.innerHTML='<div class="ttl"><small>'+LVS[i][1]+'</small><b><em>第 '+(i+1)+' 關</em>'+LVS[i][0]+'</b></div><div class="bossn">關主・'+w[3]+'</div>';if(h)h.remove();
 mount(x,'intro',SI(i));fxi=0;hero=H0();mon=M0();par=[0,1,2].map(k=>({t:i*3+k}));hero.x=hero.xa=-VW*.4;slide(hero,0,800);act(hero,'run');at(820,()=>act(hero,'ready'));drop(700);const more=()=>{at(3200,()=>{if(mode!=='intro')return;act(mon,'atk');slide(mon,-60,260);FXS.whoosh();at(420,()=>{shake=5;dust(mx(),5);});at(560,()=>{act(mon,'idle');slide(mon,0,300);fxi=(fxi+1)%3;});more();});};more();};
function ending(p,i,box){hide();const o=box.querySelector('.trio');if(!o)return;o.className='scn end';o.innerHTML='';const keep=par.slice();mount(o,p?'win':'lose',i);fxi=0;cam=camA=camB=1;hero=H0();mon=M0();mon.on=true;mon.ld=1;par=keep;
 if(p){act(hero,'cheer');act(mon,'dizzy');cheerAll=true;const f=()=>{if(mode!=='win')return;const x=rnd(VW*.12,VW*.9),y=rnd(40,150),c=pk(CF);for(let k=0;k<20;k++){const a=k/20*TAU,v=rnd(100,150);add('twk',x,y,Math.cos(a)*v,Math.sin(a)*v,rnd(.8,1.3),{r:rnd(8,13),c,gy:60});}at(rnd(420,800),f);};at(250,f);}
 else{act(hero,'hurt');hero.t-=400;mon.fast=true;par=[];}}
const _f=finish;finish=function(r){const i=G.rev?19:SI(G.L);_f(r);const b=$('resBox'),s={S:3,A:2,B:1}[r]||0,p=G.rev||s>=2||!!G.rescueOk;document.body.classList.remove('inplay');ending(p,i,b);dress(b,s);};
const _fb=finishBoss;finishBoss=function(){_fb();document.body.classList.remove('inplay');ending(G.r/G.total>=.7,18,$('resBox'));dress($('resBox'),0);};
/* 結算：星星一顆一顆蓋上、分數跳動 */
function dress(b,s){const r=b.querySelector('.rstars');if(r)r.innerHTML=[0,1,2].map(i=>'<i class="'+(i<s?'on':'')+'" style="animation-delay:'+(.35+i*.32)+'s">★</i>').join('');if(r)for(let i=0;i<s;i++)setTimeout(()=>tone(660+i*220,.18,'triangle',.09),560+i*320);const c=b.querySelector('.rscore');if(c&&!REDUCE){const m=/^(\d+)( 分)$/.exec(c.textContent);if(m){const t=+m[1],t0=performance.now();(function f(n){const u=cl((n-t0)/900);c.textContent=Math.round(t*eo(u))+m[2];if(u<1&&c.isConnected)requestAnimationFrame(f);})(t0);}}}
/* 領獎：寶箱掉下來、打開、獎品跳出來 */
addPts=function(k){const r=_addPts(k);if(r)setTimeout(()=>{const st=$('play').classList.contains('on')&&$('stage');if(!st)return;const d=document.createElement('div');d.className='chest';d.innerHTML='<i class="ry"></i><i class="bx"></i><img src="'+e3src(r[1])+'" alt=""><b>'+r[0]+'</b>';st.append(d);FXS.chest();setTimeout(()=>d.remove(),1900);},760);return r;};
/* 長大：光裡面變身 */
let EVO=null;const _bn=babyNews;babyNews=function(){const r=_bn();if(r&&r.grew)EVO={from:r.from,to:r.stage};return r;};
const _fl=flushBadges;flushBadges=function(){if(EVO){if(!PLAYING&&!document.querySelector('.evo'))evolve();return;}_fl();};
function evolve(){const e=EVO,d=document.createElement('div');d.className='evo';d.innerHTML='<i class="ry"></i><i class="beam"></i><div class="nb">咦？史帝寶發光了…</div><div class="ek"><div class="a">'+kidTag(e.from,0,REC.look)+'</div><div class="b">'+kidTag(e.to,REC.pts,REC.look)+'</div></div><div class="en"><b>史帝寶長大了！</b><span>'+AGES[e.from]+' → <em>'+AGES[e.to]+'</em></span></div><button class="btn red big">太棒了！</button>';document.body.append(d);requestAnimationFrame(()=>d.classList.add('go'));[0,1,2,3,4,5,6].forEach(i=>setTimeout(()=>tone(392*Math.pow(1.122,i*2),.14,'triangle',.07),300+i*(210-i*14)));setTimeout(()=>{if(d.isConnected){FXS.up();confetti(120);}},1850);const x=()=>{EVO=null;d.remove();setTimeout(_fl,200);};d.querySelector('button').onclick=x;setTimeout(()=>{d.onclick=x;},2600);}
const _g=goMap;goMap=function(){document.body.classList.remove('inplay');_g();if(EVO&&$('map').classList.contains('on'))setTimeout(flushBadges,900);};
const _s=show;show=function(id){_s(id);if(id!=='play')document.body.classList.remove('inplay');};
window.__steveStage={W,get state(){return {mode,sc,cam,VW,hero:hero.a,mon:mon.a,on:mon.on,pet:pet&&pet.s,par:par.length,parts:pt.length,T};},step(ms,d){d=d||33;for(let i=Math.round(ms/d);i>0;i--){cancelAnimationFrame(raf);loop((last||1)+d);}cancelAnimationFrame(raf);raf=0;},IM};
})();
