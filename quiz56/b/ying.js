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

const A='ying/',sin=Math.sin,cos=Math.cos;let COMBO=0,FIN=0;
/* 12 個 Level＝12 個雪國；12＝今日複習、13＝錯字本 */
const WN=['積木村','糖果森林','水晶冰洞','極光冰海','飛天滑雪場','冰燈夜市','溫泉雪村','冰雪樂園','雲端天空島','長毛象冰原','英倫雪城','冰晶城堡','時光雪花球','積木修理工坊'];
const FN=['企鵝','北極熊','小狐狸','海豹','麋鹿','雪鴞','雪兔','哈士奇','海象','雪豹','浣熊','小冰龍'];
/* 一個 Level 就是一天：第 1 關是早上，越滑越晚。天空三色、染色、燈光、特效 */
const TD=[
 [['#3f8cff','#9fd0ff','#eaf6ff'],'#ffffff',0,'cloud'],[['#6f8cf0','#ffb7d0','#ffe9d0'],'#ffe3ea',.15,'sunrise'],[['#1f78f0','#79c4ff','#dff4ff'],'#ffffff',0,'cloud'],[['#7f9cd8','#b9cdf0','#eef4ff'],'#dbe6ff',.35,'heavy'],
 [['#4f9cf0','#ffe2a0','#fff3cf'],'#fff0cf',.10,'sun'],[['#4aa4f4','#a8e4ff','#f2fbff'],'#fbfdff',0,'rainbow'],[['#5a58c8','#ff9a7a','#ffd98a'],'#ffcfae',.5,'sunset'],[['#3a2f9c','#a35ad0','#ff9fc0'],'#c9aef0',.8,'star'],
 [['#0c1550','#24389c','#5a7ae0'],'#8c9cf0',1,'star'],[['#0d1b5c','#2a55b8','#86b4f4'],'#98b0f8',1,'moon'],[['#070f40','#143a80','#3f9cb0'],'#86a4f0',1,'aurora'],[['#120a48','#4a2aa0','#b45ad0'],'#a294f0',1,'fire']];
const PAL=['#ff3b3b','#ff8a1f','#ffc81f','#35c759','#22a7f0','#7c5cff','#ff5fa8','#17c3b2'];
const R=rnd,bk=x=>{x=cl(x)-1;return x*x*(2.7*x+1.7)+1;},mod=(a,n)=>((a%n)+n)%n;
const im=n=>ld(A+n);
/* ---------- 小聲的音效，不蓋過單字發音 ---------- */
const nz=noise;
const FX={go:()=>{nz(.8,500,2600,.10);nz(.5,2600,500,.06,.4);},jump:()=>nz(.22,700,2400,.06),ice:()=>{nz(.16,5200,1600,.13);[2093,2637,3136].forEach((f,i)=>tone(f,.12,'sine',.05,i*.035));},hit:()=>nz(.05,2400,900,.08),fall:()=>{nz(.5,300,120,.14,.28);},splat:()=>nz(.22,900,180,.16),block:i=>tone(520*Math.pow(1.0595,[0,2,4,7,9,12,14,16,19,21,24][i%11]),.07,'triangle',.045),memo:()=>[1047,1319,1568,2093].forEach((f,i)=>tone(f,.4,'sine',.08,i*.09))};
/* ---------- 舞台 ---------- */
let T=0,mode='',W=0,D=0,scr=0,v=150,vt=150,shake=0,red=0,gold=0,evs=[],pt=[],snow=[],bl=[],tr=[],shots=[],pulse=-9e9,ice=null,globe=null,lost=null,nF=0,calm=0,endT=0;
const hero={x:0,y:0,a:'ride',t:0,r:0,hx:0};
const at=(ms,f)=>evs.push({t:T+ms,f}),act=a=>{hero.a=a;hero.t=T;};
const HX=()=>XP(.38),IX=()=>XP(.80);
/* 雪道起伏：跟算圖用同一條式子 */
const hg=x=>{const a=TAU*x/1500;return 13*sin(a)+7*sin(2*a+1.1)+4*sin(3*a+2.3);},gy=x=>372-hg(x+scr),gs=x=>-(hg(x+scr+14)-hg(x+scr-14))/28;
/* ---------- 場景圖層：依時間染色、點燈，做好放著，每格只要搬圖 ---------- */
const LY={f:[1200,60,.10],m:[1800,-60,.34],g:[1500,120,1]};let LC={},LK='';
function layers(){const k=W+'_'+D;if(LK!==k){LK=k;LC={};}
 for(const n in LY){if(LC[n])continue;const i=im('w'+W+n);if(!ok(i))continue;const lt=TD[D][2],lm=lt>0&&n!=='f'?im('w'+W+n+'L'):null;if(lm&&!lm.complete)continue;
  const c=document.createElement('canvas'),s=Math.min(1,Math.max(.6,K*1.0*LY[n][0]/i.naturalWidth));c.width=Math.round(i.naturalWidth*s);c.height=Math.round(i.naturalHeight*s);const x=c.getContext('2d');x.drawImage(i,0,0,c.width,c.height);
  if(TD[D][1]!=='#ffffff'){x.globalCompositeOperation='multiply';x.fillStyle=TD[D][1];x.fillRect(0,0,c.width,c.height);if(lm&&ok(lm)){x.globalCompositeOperation='lighter';x.globalAlpha=lt*(W===2?.45:W===11?.6:1);x.drawImage(lm,0,0,c.width,c.height);x.globalAlpha=1;}x.globalCompositeOperation='destination-in';x.drawImage(i,0,0,c.width,c.height);}
  LC[n]=c;}}
function strip(n){const c=LC[n],[P,y,s]=LY[n];if(!c){if(n==='g'){g.fillStyle=TD[D][1];g.beginPath();g.moveTo(0,HT);for(let x=0;x<=VW;x+=20)g.lineTo(x,gy(x)-40);g.lineTo(VW,HT);g.fill();}return;}const h=c.height*P/c.width,o=-mod(scr*s,P);for(let x=o;x<VW;x+=P){/* 只搬看得到的部分 */const a=Math.max(0,-x),b=Math.min(P,VW-x),q=c.width/P;if(b>a)g.drawImage(c,a*q,0,(b-a)*q,c.height,x+a,y,b-a+.6,h);}}
/* ---------- 天空 ---------- */
let SKS=null;function sky(){const t=TD[D],q=g.createLinearGradient(0,0,0,300);q.addColorStop(0,t[0][0]);q.addColorStop(.62,t[0][1]);q.addColorStop(1,t[0][2]);g.fillStyle=q;g.fillRect(0,0,VW,HT);const e=t[3];
 if(D>=7){if(!SKS)SKS=Array.from({length:70},()=>[rr(),rr()*220,R(.7,2.1),rr()*6]);g.fillStyle='#fff';for(const s of SKS){g.globalAlpha=.35+.6*Math.abs(sin(T*.0012+s[3]*3));g.fillRect(s[0]*VW,s[1],s[2],s[2]);}g.globalAlpha=1;}
 if(e==='cloud'||e==='rainbow'||e==='sun')for(let i=0;i<4;i++){const x=mod(i*330+80-scr*.03-T*.004,VW+300)-150,y=44+(i*53)%80,r=26+(i*11)%16;g.fillStyle='rgba(255,255,255,.85)';for(const [a,b,c] of [[-1.3,.2,.7],[-.5,-.2,1],[.5,-.05,.85],[1.25,.25,.6]]){g.beginPath();g.arc(x+a*r,y+b*r,c*r,0,TAU);g.fill();}g.fillRect(x-r*1.4,y+r*.15,r*2.8,r*.68);}
 if(e==='sunrise'||e==='sun'||e==='sunset'){const x=VW*(e==='sunset'?.62:.70),y=e==='sun'?84:e==='sunrise'?150:176,r=e==='sun'?34:46;glow(x,y,r*4.6,'rgba(255,240,180,.85)','rgba(255,220,150,0)');g.fillStyle='#fff8dc';g.beginPath();g.arc(x,y,r,0,TAU);g.fill();}
 if(e==='rainbow'){g.lineWidth=10;['#ff6a6a','#ffb14a','#ffe94a','#6fe07a','#5fb8ff','#a184ff'].forEach((c,i)=>{g.globalAlpha=.55;g.strokeStyle=c;g.beginPath();g.arc(VW*.55,330,290-i*10,Math.PI,TAU);g.stroke();});g.globalAlpha=1;}
 if(e==='moon'){const x=VW*.68,y=82;glow(x,y,150,'rgba(230,240,255,.65)','rgba(200,220,255,0)');g.fillStyle='#fdfcf0';g.beginPath();g.arc(x,y,38,0,TAU);g.fill();g.fillStyle='rgba(200,206,230,.6)';for(const [a,b,c] of [[-12,-8,8],[11,6,10],[-4,16,5]]){g.beginPath();g.arc(x+a,y+b,c,0,TAU);g.fill();}}
 if(e==='aurora'||gold>.02)aurora(e==='aurora'?1:gold);
 if((e==='star'||e==='moon')&&T%5200<700){const u=(T%5200)/700,x=VW*(.9-.5*u),y=20+90*u;g.strokeStyle='rgba(255,255,255,'+(1-u)+')';g.lineWidth=3;g.beginPath();g.moveTo(x,y);g.lineTo(x+70,y-14);g.stroke();}
 if(e==='fire'&&!RM&&rr()<.022)fw(R(VW*.1,VW*.95),R(30,130));}
/* 極光：先畫好兩張無縫的光幕，再慢慢錯開移動 */
let AUR=null;function aurora(al){if(!AUR)AUR=[['90,255,190','150,110,255'],['120,220,255','255,120,220']].map(([a,b],k)=>{const c=document.createElement('canvas');c.width=900;c.height=250;const x=c.getContext('2d');for(let i=0;i<900;i+=3){const t=i/900*TAU,y=176+30*sin(2*t+k*2)+13*sin(5*t+k),r=.5+.5*sin(23*t+3*sin(4*t+k)),q=.5+.5*sin(57*t+2*sin(7*t)),h=70+80*r+30*q,o=.35+.45*r+.2*q,l=x.createLinearGradient(0,y-h,0,y+16);l.addColorStop(0,'rgba('+b+',0)');l.addColorStop(.45,'rgba('+b+','+(.32*o)+')');l.addColorStop(.88,'rgba('+a+','+(.85*o)+')');l.addColorStop(1,'rgba('+a+',0)');x.fillStyle=l;x.fillRect(i,y-h,3,h+16);}return c;});
 g.globalAlpha=al;AUR.forEach((c,k)=>{for(let x=-mod(T*(k?.011:.017)+scr*.02+k*400,900);x<VW;x+=900)g.drawImage(c,x,k?-58:-30);});g.globalAlpha=1;}
/* ---------- 小畫具、粒子 ---------- */
function glow(x,y,r,a,b){const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,a);q.addColorStop(1,b);g.fillStyle=q;g.fillRect(x-r,y-r,r*2,r*2);}
function star(x,y,r,c,a,n){n=n||4;g.save();g.translate(x,y);if(a)g.rotate(a);g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const b=i*Math.PI/n-Math.PI/2,d=i%2?r*(n===5?.46:.26):r;g.lineTo(cos(b)*d,sin(b)*d);}g.closePath();g.fill();g.restore();}
function add(k,x,y,vx,vy,l,o){if(pt.length<(RM?40:230))pt.push(Object.assign({k,x,y,vx,vy,l,l0:l,r:4,c:'#fff',a:rr()*6,w:R(-6,6),gy:0},o));}
function fw(x,y,n){const c=pk(PAL),c2=pk(PAL);for(let i=0;i<(n||26);i++){const a=i/(n||26)*TAU,s=R(90,190);add('star',x,y,cos(a)*s,sin(a)*s,R(.7,1.2),{r:R(5,10),c:i%2?c:c2,gy:80});}}
function particles(dt){pt=pt.filter(p=>(p.l-=dt)>0&&p.y<HT+80);for(const p of pt){p.vy+=p.gy*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.a+=p.w*dt;const u=p.l/p.l0;g.globalAlpha=Math.min(1,u*2.2);
  switch(p.k){case'star':star(p.x,p.y,p.r*(.4+.6*u),p.c,p.a,p.n);break;case'sn':g.fillStyle=p.c;g.beginPath();g.arc(p.x,p.y,p.r*(.35+.65*u),0,TAU);g.fill();break;case'puff':glow(p.x,p.y,p.r*(1.7-.8*u),'rgba(255,255,255,.75)','rgba(255,255,255,0)');break;
   case'sh':{const i=im('sh');if(ok(i)){g.save();g.translate(p.x,p.y);g.rotate(p.a);g.drawImage(i,p.i*96,0,96,96,-p.r,-p.r,p.r*2,p.r*2);g.restore();}break;}
   case'ring':g.strokeStyle=p.c;g.lineWidth=p.r*u;g.beginPath();g.arc(p.x,p.y,(1-u)*p.R+8,0,TAU);g.stroke();break;
   case'conf':g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.fillRect(-p.r,-p.r*.5,p.r*2,p.r*Math.abs(cos(p.a*1.3))+1);g.restore();break;
   case'fl':glow(p.x,p.y,p.r*(.4+.9*u),'rgba('+(u>.6?'255,250,200':u>.3?'255,190,70':'255,110,50')+',.95)','rgba(255,90,30,0)');break;}}g.globalAlpha=1;}
const spray=(x,y,n,s)=>{for(let i=0;i<n;i++)add('sn',x+R(-8,8),y+R(-4,4),R(-260,-60)*s,R(-190,-30)*s,R(.3,.6),{r:R(3,8),c:pk(['#fff','#e3efff','#cfe2ff']),gy:620});};
/* 飄雪 */
function flakes(dt,front){const n=(TD[D][3]==='heavy'?74:26)*(RM?.4:1);while(snow.length<n)snow.push({x:rr()*VW,y:rr()*HT,z:R(.35,1.5),p:rr()*6});snow.length=Math.min(snow.length,Math.ceil(n));g.fillStyle='#fff';for(const s of snow){if((s.z>1)!==front)continue;s.y+=(34+46*s.z)*dt;s.x-=(v*.55*s.z+12)*dt;if(s.y>HT)s.y=-6,s.x=rr()*VW*1.2;if(s.x<-8)s.x=VW+8;g.globalAlpha=Math.min(.95,.45+.4*s.z);g.beginPath();g.arc(s.x+8*sin(T*.0014+s.p),s.y,1.5+2.1*s.z,0,TAU);g.fill();}g.globalAlpha=1;}
/* ---------- 積木拼字 ---------- */
let mc=null;function layout(w,cx,cy,mw,sz){let rows=[[...w]];if(w.length>11&&/[ ]/.test(w)){const i=w.lastIndexOf(' ',Math.ceil(w.length*.62));rows=[[...w.slice(0,i)],[...w.slice(i+1)]];}
 const wd=r=>r.reduce((a,c)=>a+(/[A-Za-z0-9]/.test(c)?1:c===' '?.5:.42),0),m=Math.max(...rows.map(wd)),s=Math.min(rows.length>1?sz*.72:sz,mw/m);const out=[];rows.forEach((r,j)=>{let x=cx-wd(r)*s/2;r.forEach(c=>{const b=/[A-Za-z0-9]/.test(c),q=(b?1:c===' '?.5:.42)*s;if(c!==' ')out.push({c,b,s,x:x+q/2,y:cy+(j-(rows.length-1)/2)*s*1.08});x+=q;});});return out;}
/* how：burst＝從冰塊裡飛出來；drop＝從天上疊下來；ice＝答錯，凍住的藍積木 */
function spell(w,how,x0,y0){clearW(true);const learn=mode==='learn',L=layout(w,VW*.5,TOP+48,Math.min(VW,1100)*.90,72),n=L.length,gap=Math.min(how==='burst'?26:55,(how==='burst'?300:560)/n);
 L.forEach((o,i)=>{o.i=i;o.how=how;o.t=T+i*gap;o.d=how==='burst'?340:420;o.x0=how==='burst'?x0+R(-30,30):o.x+R(-20,20);o.y0=how==='burst'?y0+R(-30,30):-70;o.r0=how==='burst'?R(-5,5):R(-.6,.6);o.k=how==='ice'?8:i%8;bl.push(o);if(how!=='ice'&&i<11)setTimeout(()=>{if(bl.includes(o))FX.block(i);},i*gap+o.d*.8);});}
function clearW(now){bl.forEach(o=>{if(!o.out){o.out=T;o.fast=now;}});}
function blocks(){const i=im('b');bl=bl.filter(o=>!(o.out&&T-o.out>(o.fast?160:260)));if(!ok(i))return;for(const o of bl){const u=(T-o.t)/o.d;if(u<0)continue;let x,y,r,s=1,al=1;const e=o.how==='burst'?eo(u):cl(u);
   if(o.how==='burst'){const q=bk(u);x=o.x0+(o.x-o.x0)*e;y=o.y0+(o.y-o.y0)*q-50*sin(Math.PI*cl(u));r=o.r0*(1-e);s=.35+.65*bk(u);}
   else{x=o.x0+(o.x-o.x0)*e;const f=u<.62?(u/.62)**2:1-.16*sin(Math.PI*cl((u-.62)/.38));y=o.y0+(o.y-o.y0)*f;r=o.r0*(1-e);}
   if(u>1){const w=T*.0042-o.i*.55;y+=3.2*sin(w);r=.035*sin(w*.8);}
   if(o.out){const q=cl((T-o.out)/(o.fast?160:260));y-=130*q*q;al=1-q;s*=1-.35*q;}
   g.save();g.globalAlpha=al;g.translate(x,y);if(r)g.rotate(r);g.scale(s,s);const z=o.s*1.514;if(o.b){g.drawImage(i,o.k*120,120*(o.i%3===0?1:0),120,120,-z/2,-z/2,z,z);}
   g.font='900 '+(o.s*(o.b?.80:.9))+'px Huninn,sans-serif';g.textAlign='center';g.textBaseline='middle';const ty=o.s*.075;if(o.b){g.fillStyle=o.k===8?'rgba(255,255,255,.7)':'rgba(0,0,40,.28)';g.fillText(o.c,0,ty+o.s*.045);g.fillStyle=o.k===8?'#1b3fa8':'#fff';g.fillText(o.c,0,ty);}else{g.lineWidth=7;g.strokeStyle='#2b3aa8';g.lineJoin='round';g.strokeText(o.c,0,ty);g.fillStyle='#fff';g.fillText(o.c,0,ty);}g.restore();}}
/* ---------- 小雪寶、朋友、冰塊 ---------- */
function cell(i,f,C,z,x,y,w,r,s,ax,ay){if(!ok(i))return false;g.save();g.translate(x,y);if(r)g.rotate(r);if(s&&s!==1)g.scale(s,s);g.drawImage(i,(f%C)*z,Math.floor(f/C)*z,z,z,-w*ax,-w*ay,w,w);g.restore();return true;}
const HS=258;
function hf(){const d=T-hero.t;switch(hero.a){case'smash':return d<55?9:d<105?10:d<290?11+Math.min(7,Math.floor((d-105)/23)):19;case'cheer':return 20+Math.floor(d/90)%6;case'slip':return d<150?26:27;case'dizzy':return 28+Math.floor(d/170)%4;case'stand':return T%3600<130?40:32+Math.floor(T/130)%8;case'hop':return d<90?41:d<330?42:43;case'up':return d<220?10:0;}return T%3100<130?8:Math.floor(T/88)%8;}
function drawHero(dt){const x=hero.x,y0=gy(x),d=T-hero.t;if(hero.a==='ball'){const u=cl(d/520),s=.45+.75*u,i=im('ball');hero.r+=dt*13;const q=190*s;if(ok(i)){g.save();g.translate(x,y0-q*.40-18*Math.abs(sin(u*9)));g.rotate(hero.r);g.drawImage(i,-q*.55,-q*.52,q,q);g.restore();}if(rr()<.7)spray(x-20,y0-6,2,.8);return;}
 const f=hf(),air=hero.y;const sh=1-Math.min(.6,air/200);g.fillStyle='rgba(40,60,150,'+(.24*sh)+')';g.beginPath();g.ellipse(x,y0+4,74*sh,9*sh,0,0,TAU);g.fill();
 const ro=(hero.a==='stand'||hero.a==='hop'||hero.a==='dizzy'||mode==='end')?0:Math.atan(gs(x))*.9;const bob=(hero.a==='ride'||hero.a==='cheer')&&v>20?2*sin(T*.02):0;
 let sq=1;if(hero.a==='hop'){hero.y=d<90?0:Math.max(0,54*sin(Math.PI*cl((d-90)/330)));if(d>470)act('stand');}
 cell(im('h'),f,8,320,x,y0+6-air+bob,HS,ro,sq,.5,.902);
 if(hero.a==='dizzy')for(let j=0;j<4;j++){const a=T*.005+j*TAU/4;star(x+cos(a)*46,y0-168+sin(a)*12,11,'#ffd447',a,5);}
 if(v>60&&air<4&&(hero.a==='ride'||hero.a==='cheer')&&!RM&&rr()<v/420)spray(x-66,y0+2,1,.55+v/900);}
/* 救出來的朋友坐雪圈跟在後面 */
const SLOT=[[-118,0],[-196,0],[-150,34],[-268,0],[-232,36],[-338,2],[-306,38]];
function friend(t,f,x,y,s,r,al){if(al!=null)g.globalAlpha=al;const o=cell(im('f'+t.k),f,3,220,x,y+5,206,r,s,.5,.82);g.globalAlpha=1;return o;}
function train(dt,front){if(mode==='end')return;tr.forEach((t,i)=>{const S=SLOT[i];if(!S||(S[1]>20)!==front)return;const tx=HX()+S[0]+(v-150)*-.04*(i+1),u=t.t0?cl((T-t.t0)/560):1;if(t.x==null)t.x=tx;let y,rot=0,s=(S[1]>20?.80:.70),f;
   if(u<1){const e=io(u);t.cx=t.x0+(tx-t.x0)*e;y=t.y0+(gy(tx)+S[1]-t.y0)*e-150*sin(Math.PI*u);rot=-TAU*e;f=6;s*=1.1;if(!RM&&rr()<.5)add('star',t.cx,y-40,R(-30,30),R(-30,30),.4,{r:R(6,11),c:pk(PAL)});}
   else{if(t.t0){t.t0=0;t.x=tx;spray(tx,gy(tx),5,.7);}t.x+=(tx-t.x)*Math.min(1,dt*4);t.cx=t.x;const hop=(T-hero.t<1100&&hero.a==='cheer')?Math.abs(sin(T*.011+i))*26:0;y=gy(t.x)+S[1]-hop;rot=Math.atan(gs(t.x))*.9;f=hop>4?6+(i%2):Math.floor(T/110+i*2)%6;g.fillStyle='rgba(40,60,150,.20)';g.beginPath();g.ellipse(t.x,gy(t.x)+S[1]+3,38,6,0,0,TAU);g.fill();}
   if(t.cx>-110)friend(t,f,t.cx,y,s,rot);});}
const CR=(()=>{const o=[];let s=7;const q=()=>(s=s*16807%2147483647)/2147483647;for(let i=0;i<9;i++){let a=i*TAU/9+q()*.5,x=(q()-.5)*20,y=(q()-.5)*20;const p=[[x,y]];for(let k=0;k<4;k++){a+=(q()-.5)*1.1;x+=cos(a)*(16+q()*12);y+=sin(a)*(16+q()*14);p.push([Math.max(-70,Math.min(70,x)),Math.max(-74,Math.min(74,y))]);}o.push(p);}return o;})();
function drawIce(dt){if(!ice)return;const b=ice,u=cl((T-b.t0)/430);let tx=IX();if(mode==='learn')b.x=tx;else b.x=VW+190+(tx-VW-190)*bk(u)*1;if(b.off){const w=cl((T-b.off)/760);b.x=tx+(VW+240-tx)*w*w;if(w>=1){ice=null;return;}}
 const x=b.x+(b.sk>0?sin(T*.09)*b.sk*7:0),y=gy(b.x)+(b.off?0:2*sin(T*.006));b.sk=Math.max(0,b.sk-dt*3.2);const s=mode==='learn'?1.02:.92,ro=mode==='learn'?0:Math.atan(gs(b.x))*.8;
 g.save();g.translate(x,y);g.rotate(ro);g.scale(s,s);cell(im('f'+b.k),8,3,220,0+2*sin(T*.03),-20,168,.03*sin(T*.004),1,.5,.80);
 const i=im('ice');if(ok(i))g.drawImage(i,-116,-218,232,232);
 if(b.crk>0){g.save();g.translate(0,-104);g.lineJoin='round';const n=b.crk*CR.length;for(let j=0;j<CR.length;j++){const q=cl(n-j);if(q<=0)break;const p=CR[j],m=1+q*(p.length-1);for(const [c,w,o] of [['rgba(60,120,220,.55)',4.5,1.5],['#fff',2.6,0]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(p[0][0]+o,p[0][1]+o);for(let k=1;k<p.length&&k<=Math.ceil(m-1);k++)g.lineTo(p[k][0]+o,p[k][1]+o);g.stroke();}}g.restore();}
 const sw=(T*.05)%520;if(sw<150){g.save();g.beginPath();g.rect(-76,-190,152,170);g.clip();g.fillStyle='rgba(255,255,255,.35)';g.beginPath();g.moveTo(sw*1.6-120,-190);g.lineTo(sw*1.6-90,-190);g.lineTo(sw*1.6-130,-20);g.lineTo(sw*1.6-160,-20);g.fill();g.restore();}
 g.restore();
 if(!b.off&&v>60&&mode==='play'&&!RM&&rr()<.4)spray(x-80,y+2,1,.7);}
function smashIce(){if(!ice)return;const x=ice.x,y=gy(x)-96;for(let i=0;i<(RM?8:20);i++){const a=rr()*TAU,s=R(140,460);add('sh',x+R(-40,40),y+R(-50,50),cos(a)*s,sin(a)*s-120,R(.5,.95),{r:R(11,27),i:Math.floor(rr()*6),gy:900,w:R(-12,12)});}for(let i=0;i<12;i++)add('puff',x+R(-50,50),y+R(-30,70),R(-90,90),R(-90,20),R(.4,.8),{r:R(18,40)});add('ring',x,y,0,0,.42,{r:16,R:170,c:'rgba(255,255,255,.95)'});
 PEND=null;tr.unshift({k:ice.k,t0:T,x0:x,y0:y+60});if(tr.length>7)tr.pop();nF++;ice=null;shake=9;FX.ice();return [x,y];}
/* 丟小雪球敲冰（拼字、看單字卡） */
function toss(c){if(!ice||ice.off)return;shots.push({t:T,x:hero.x+46,y:gy(hero.x)-120,c});}
function drawShots(){shots=shots.filter(s=>{const u=(T-s.t)/190;if(u>=1){if(ice){ice.crk=Math.max(ice.crk,s.c);ice.sk=1;const x=ice.x-60,y=gy(ice.x)-104;for(let i=0;i<7;i++)add('sn',x,y,R(-200,60),R(-160,60),R(.25,.5),{r:R(3,8),gy:600});FX.hit();}return false;}const bx=ice?ice.x-60:VW,by=gy(bx)-110;g.fillStyle='#fff';g.shadowColor='rgba(80,120,230,.8)';g.shadowBlur=8;g.beginPath();g.arc(s.x+(bx-s.x)*u,s.y+(by-s.y)*u-44*sin(Math.PI*u),13,0,TAU);g.fill();g.shadowBlur=0;return true;});}
/* 記牢：單字收進水晶球 */
function drawGlobe(){if(!globe)return;const u=(T-globe.t)/2300;if(u>=1){globe=null;return;}const e=bk(u*4.4),o=u>.80?cl((u-.80)/.2):0,x=VW*.5+(VW*.46)*o*o,y=252-190*o*o,s=(.2+.8*e)*(1-.85*o),i=im('globe');if(!ok(i))return;g.save();g.translate(x,y);g.scale(s,s);
 g.save();g.rotate(T*.0006);for(let j=0;j<12;j++){g.rotate(TAU/12);g.fillStyle='rgba(255,236,140,.55)';g.beginPath();g.moveTo(0,0);g.lineTo(-22,-250);g.lineTo(22,-250);g.fill();}g.restore();
 glow(0,-10,210,'rgba(255,250,210,.95)','rgba(255,220,120,0)');g.drawImage(i,-135,-128,270,270);const q=g.createRadialGradient(-34,-52,8,0,-22,104);q.addColorStop(0,'rgba(255,255,255,.65)');q.addColorStop(.45,'rgba(190,230,255,.12)');q.addColorStop(1,'rgba(140,200,255,.62)');g.fillStyle=q;g.beginPath();g.arc(0,-24,98,0,TAU);g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();
 g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';const fs=Math.min(52,300/Math.max(4,globe.w.length)*1.5);g.font='900 '+fs+'px Huninn,sans-serif';g.lineWidth=12;g.strokeStyle='#2b3aa8';g.strokeText(globe.w,0,-34);g.fillStyle='#fff';g.fillText(globe.w,0,-34);g.font='900 40px Huninn,"Noto Sans TC",sans-serif';g.strokeStyle='#8a4a00';g.strokeText('記牢了！',0,142);g.fillStyle='#ffe14a';g.fillText('記牢了！',0,142);g.restore();
 if(!RM&&rr()<.35)add('star',x+R(-130,130),y+R(-140,110),0,-30,R(.4,.8),{r:R(8,16),c:pk(['#fff','#ffe14a','#9fe8ff'])});}
/* ---------- 結果場景 ---------- */
function ending(){const w=endT>0;if(w){const i=im('gate');if(ok(i)){const h=330,q=h*i.naturalWidth/i.naturalHeight;g.drawImage(i,VW*.5-q/2,gy(VW*.5)-h*.93,q,h);}}
 else{const i=im('fire'),x=VW*.56,y=gy(x)+20;glow(x,y-30,250+12*sin(T*.01),'rgba(255,190,90,.55)','rgba(255,150,60,0)');if(!RM)for(let j=0;j<2;j++)add('fl',x+R(-22,22),y-34,R(-12,12),R(-120,-60),R(.35,.7),{r:R(14,30)});if(ok(i))g.drawImage(i,x-84,y-68,168,101);}
 const n=Math.min(tr.length,w?8:4),P=w?[-150,150,-240,240,-325,325,-405,405]:[180,-190,275,-280];for(let i=n-1;i>=0;i--){const x=VW*.5+P[i]*Math.min(1.1,VW/860),y=gy(x)+(i%2?16:22),h=w?Math.abs(sin(T*.0062+i*1.1))*46:0;g.fillStyle='rgba(40,60,150,.2)';g.beginPath();g.ellipse(x,y+3,42,7,0,0,TAU);g.fill();friend(tr[i],h>8?6+(i%2):Math.floor(T/120+i*2)%6,x,y-h,.80,0);}}
/* ---------- 每一格 ---------- */
function refit(o){LC={};if(hero.a==='ride'||hero.a==='stand')hero.x=HX();tr.forEach(t=>{t.x=null;});if(bl.length&&LW)respell();}
let LW='',LH='';function respell(){const w=LW;bl=[];spell(w,LH==='ice'?'ice':'drop');}
const _sp=spell;spell=function(w,h,x,y){LW=w;LH=h;_sp(w,h,x,y);};
function step(dt){T+=dt*1000;for(let i=0;i<evs.length;i++)if(evs[i].t<=T){const e=evs.splice(i--,1)[0];try{e.f();}catch(x){console.error(x);}}
 v+=(vt-v)*Math.min(1,dt*3);if(mode==='play'&&calm&&T>calm&&vt>70)vt=64;scr+=(RM?0:v)*dt;layers();
 g.setTransform(K,0,0,K,0,OY);g.save();if(shake>0){shake=Math.max(0,shake-dt*34);if(!RM)g.translate(R(-1,1)*shake,R(-1,1)*shake*.7);}
 sky();strip('f');strip('m');flakes(dt,false);strip('g');
 if(v>330&&!RM){g.strokeStyle='rgba(255,255,255,.5)';g.lineCap='round';for(let i=0;i<9;i++){const y=60+i*36,x=mod(i*197-scr*1.6,VW+200)-100;g.lineWidth=2+i%3;g.beginPath();g.moveTo(x,y);g.lineTo(x+60+v*.12,y);g.stroke();}}
 if(mode==='end')ending();train(dt,false);drawIce(dt);drawHero(dt);train(dt,true);drawShots();particles(dt);blocks();drawGlobe();flakes(dt,true);
 if(red>0){red=Math.max(0,red-dt*1.8);g.fillStyle='rgba(90,120,255,'+(red*.28)+')';g.fillRect(0,0,VW,HT);}
 if(mode==='play'&&COMBO>=3)gold=Math.min(1,gold+dt*2);else gold=Math.max(0,gold-dt*1.5);
 g.restore();}
let hxa=0,hxb=0,hxt=0,hxd=0;function hx(to,ms){const a=hero.x,t0=T;hxt=t0;const f=()=>{if(hxt!==t0)return;const u=cl((T-t0)/ms);hero.x=a+(to-a)*io(u);if(u<1)at(1,f);};f();}
function win(w){vt=COMBO>=3?560:430;act('smash');FX.jump();hx((ice?IX():XP(.8))-70,300);const t0=T;const up=()=>{const u=(T-t0-50)/290;if(u>=1||hero.a!=='smash'){hero.y=0;return;}hero.y=Math.max(0,86*sin(Math.PI*cl(u)*.86));at(1,up);};up();spray(hero.x,gy(hero.x),8,1);
 at(300,()=>{const p=smashIce()||[XP(.8),250];spell(w,'burst',p[0],p[1]);});
 at(430,()=>{hero.y=0;act('cheer');hx(HX(),420);});at(1050,()=>{if(hero.a==='cheer')act('ride');});
 if(COMBO>=3&&COMBO%3===0||FIN)at(520,()=>{for(let i=0;i<3;i++)at(i*130,()=>fw(R(VW*.2,VW*.9),TOP+R(-10,130)));});
}
function lose(w){vt=60;act('slip');FX.fall();red=1;if(ice)at(140,()=>{if(ice)ice.off=T;});at(290,()=>{act('ball');hero.r=0;hx(HX()-40,500);});at(820,()=>{for(let i=0;i<22;i++){const a=rr()*TAU,s=R(80,360);add('sn',hero.x,gy(hero.x)-70,cos(a)*s,sin(a)*s-120,R(.4,.8),{r:R(6,17),gy:760});}for(let i=0;i<8;i++)add('puff',hero.x+R(-40,40),gy(hero.x)-R(20,110),R(-60,60),R(-60,10),R(.4,.8),{r:R(20,42)});FX.splat();shake=8;act('dizzy');vt=0;});if(w)at(420,()=>spell(w,'ice'));}

/* ---------- 刷題庫的接法：英語 ---------- */
const CFG={y7:{w:7,D:[5,6]},y0:{w:0,D:[4,1]},y8:{w:8,D:[5,6]},y2:{w:2,D:[8,10]},y5:{w:5,D:[7,9]},y10:{w:10,D:[1,2]},y1:{w:1,D:[4,6]},y3:{w:3,D:[10,9]},y11:{w:11,D:[11,11],done:'城堡到了！'},y12:{w:12,D:[9,11]},y9:{w:9,D:[2,6]}};
for(const d in CFG){const c=CFG[d];c.n=WN[c.w];c.sky=TD[c.D[0]][0];c.up=1;c.done=c.done||'下一站！';}
let PEND=null;const mend=()=>{if(PEND!=null){tr.unshift({k:PEND});if(tr.length>7)tr.pop();PEND=null;}};let ANS='',kk=0,SV=[],FR=0;const good=s=>/^[A-Za-z][A-Za-z'’ .-]{0,13}$/.test(s)?s:'',flush=()=>{for(let k=0;k<4&&evs.length;k++){const e=evs;evs=[];e.forEach(x=>{try{x.f();}catch(_){}});}evs=[];};
function use(d,lv){mend();const c=CFG[d],keep=tr;theme_(c.w,c.D[lv?1:0]);reset();tr=keep.map(t=>({k:t.k}));mode='play';v=420;vt=150;scr=rr()*1500;act('ride');hero.x=HX();endT=0;}
function reset(){evs=[];bl=[];shots=[];pt=[];ice=null;globe=null;shake=0;red=0;hero.y=0;hero.r=0;LW='';}
const theme_=(w,d)=>{W=w;D=d;};
const pre=k=>{im('f'+k%12);im('f'+(k+1)%12);};
function ask_(a,first){mode='play';mend();if(!first){evs=[];hero.y=0;}const D2=CFG[a.d].D[a.lv?1:0];if(D!==D2)D=D2;COMBO=a.combo||0;ANS=good(a.ans||'');clearW();const k=FR++%12;kk=k;
 if(hero.a==='dizzy'||hero.a==='ball'||hero.a==='slip'){act('up');spray(hero.x,gy(hero.x),8,.8);at(230,()=>{if(hero.a==='up')act('ride');});}else if(!first)act('ride');hero.y=0;hx(HX(),300);ice={k,t0:T+60,x:VW+300,crk:0,sk:0};pre(k);vt=COMBO>=3?300:170;calm=T+2200;}
function end_(p){const k=tr.slice();reset();tr=k.map(t=>({k:t.k}));v=vt=0;endT=p?1:-1;mode='end';hero.x=p?VW*.5:VW*.36;act(p?'cheer':'stand');
 if(p){const f=()=>{if(mode!=='end')return;fw(R(VW*.06,VW*.94),R(TOP+10,TOP+130));for(let i=0;i<4;i++)add('conf',R(0,VW),-10,R(-20,20),R(80,150),3,{r:R(4,8),c:pk(PAL)});at(R(420,800),f);};at(300,f);}}
let vw0=0;const st=dt=>{if(Math.abs(vw0-VW)>2){vw0=VW;refit();}step(dt);};
/* 答對時中間會拼出單字，連對的大字就不蓋上去；過關的字晚一點出來 */
hook('英',{k:'ying',late:2100,cfg:CFG,plan:{5:{3:'y7',4:'y0'},6:{3:'y5',4:'y10'},e:{5:['y8','y2'],6:['y1','y3']},x:'y11',z:['y12','y9']},core:['h','b','ice','sh','ball'].map(f=>A+f),
 need:d=>{const c=CFG[d],l=c.D.some(q=>TD[q][2]>0);return ['f','m','g'].concat(l?['mL','gL']:[]).map(k=>A+'w'+c.w+k);},more:()=>['gate','fire','f'+FR%12,'f'+(FR+1)%12].map(f=>A+f),
 use,ask:ask_,win(b,combo,fin){COMBO=combo;FIN=fin;orb(b,hero.x+40,gy(hero.x)-110,'#8fe0ff');SV.push(kk);PEND=kk;win(ANS||pk(combo>2?['SUPER!','AMAZING!','PERFECT!']:['GREAT!','GOOD!','YES!','WOW!','COOL!']));},lose(){COMBO=0;lose(ANS);},end:end_,start(){tr=[];PEND=null;SV=[];FR=Math.floor(rr()*12);nF=0;},
 still(k,a){evs=[];bl=[];shots=[];pt=[];globe=null;shake=red=0;hero.y=0;v=vt=0;if(k==='ask'){mode='play';ANS=good(a.ans||'');kk=FR++%12;pre(kk);ice={k:kk,t0:-9999,x:XP(.8),crk:0,sk:0};act('stand');hero.x=HX();}else if(k==='ok'){SV.push(kk);tr.unshift({k:kk});tr.length=Math.min(tr.length,7);ice=null;act('cheer');}else if(k==='no')act('dizzy');else{mode='end';endT=k==='win'?1:-1;ice=null;hero.x=k==='win'?VW*.5:VW*.36;act(k==='win'?'cheer':'stand');}refit();layers();},
 step:st,draw:()=>{step(0);},calm:()=>!evs.length&&!shots.length&&v<200&&shake<=0,
 vars:d=>{const c=CFG[d],t=TD[c.D[0]];return {a:t[0][0],b:t[0][1],t:t[1],g:'url('+BASE+A+'w'+c.w+'g.webp)',m:'url('+BASE+A+'w'+c.w+'m.webp)'};},hi:d=>'朋友被冰住了，快去救！',deco:'<div class="hs" style="background-image:url('+BASE+A+'h.webp)"></div>',
 badge:d=>'',got:0,snd:{door(){FX.go();},open(){FX.jump();}},txt:{win:'抵達終點！',lose:'烤烤火再出發！'},dbg:()=>({hero:hero.a,ice:ice&&ice.k,evs:evs.length,tr:tr.length,W,D,v,bl:bl.length})});
/* 救出來的朋友，放在成績頁 */
ARENAS['英'].got=()=>[...new Set(SV)].slice(0,8).map(k=>'<i style="background:url('+BASE+A+'f'+k+'.webp) 0 100%/300% 300% no-repeat;aspect-ratio:1"></i>'+FN[k]);

})();
