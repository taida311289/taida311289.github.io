/* 斬妖隊：關卡裡面的答題、過關畫面（23 關共用）。由 battle.js 帶進來。
   只畫畫面；題目、答案、計分、登入、上傳都用原本的程式。圖沒到齊或出錯，就維持原本的畫面。 */
(function(){'use strict';
const me=document.currentScript||document.querySelector('script[src*="play.js"]'),id=(me.src.match(/[?&]b=(\w+)/)||[])[1],V=(me.src.match(/[?&]v=(\w+)/)||[])[1]||'1',BASE=me.src.replace(/play\.js.*$/,''),A=BASE+'play/';
/* 每一關：n 妖怪、a 妖怪腳底在圖裡的位置、s 大小、sky 天空三色、amb 飄的東西、gl 被砍出來的符號 */
const CFG={
 m7a:{n:'括號脫殼妖',a:[155.6,251.4],s:1.16,sky:['#3a1c50','#c04a50','#ffc27a'],amb:'maple',gl:['(',')','±','(',')'],w:['#6a2a1c','#8a4a24','#fff0d0','#f0c890'],g:'#ff8a3a'},
 m7b:{n:'變號跳跳妖',a:[219.0,290.8],f:[464,337],s:1.06,sky:['#1c1850','#5a3a88','#ff9a6a'],amb:'spark',gl:['+','−','=','+','−'],w:['#3a2058','#5a3478','#ffe9c8','#f0b878'],g:'#ff9a3a'},
 m7c:{n:'分數疊疊妖',a:[165.9,314.3],f:[343,345],s:0.98,sky:['#1c0814','#6a1a1c','#ff7a2a'],amb:'ember',gl:['½','⅓','¼','×','12'],w:['#3a1414','#5c2018','#ffd8a8','#e8884a'],g:'#ff6a1c'},
 m7d:{n:'等號變身妖',a:[158.0,262.8],f:[397,290],s:1.14,sky:['#1a1038','#5a2a68','#e87a8a'],amb:'spark',gl:['=','x','=','?','='],w:['#4a1420','#7a2430','#fff0e0','#f0b898'],g:'#ff7a5a'},
 m7e:{n:'謎題卷妖',a:[204.5,331.1],f:[460,367],s:0.98,sky:['#0c1c38','#1f4c68','#f0a868'],amb:'gold',gl:['x','=','?','+','−'],w:['#1c3a4a','#2c5468','#fff0cc','#e8c078'],g:'#ffb03a'},
 q7a:{n:'分身狐妖',a:[216.1,275.6],f:[402,321],s:1.11,sky:['#3a70b0','#e8a05a','#ffe2a0'],amb:'ginkgo',gl:['2','3','5','×','6'],w:['#7a2018','#a83020','#fff2d0','#f4cc80'],g:'#ffb03a'},
 q7b:{n:'雙頭鼎妖',a:[175.7,296.9],f:[363,329],s:1.03,sky:['#5a2a3a','#c86a4a','#ffd08a'],amb:'ember',gl:['大','小','2³','3²','5'],w:['#5a2418','#8a3a20','#ffeccc','#eab878'],g:'#ff9a4a'},
 q7c:{n:'秒針雷妖',a:[206.1,297.6],f:[427,331],s:1.08,sky:['#0e1030','#38387a','#8a7ab0'],amb:'spark',gl:['大因','小倍','×','÷','='],w:['#22264a','#3a3f70','#fff4c8','#e0c078'],g:'#ffd84a'},
 q7d:{n:'次方塔妖',a:[176.6,290.2],f:[403,325],s:1.05,sky:['#5a2a5a','#e06a4a','#ffd08a'],amb:'maple',gl:['a²','a³','×','÷','aⁿ'],w:['#6a1c1c','#9a3424','#fff0d0','#f4c488'],g:'#ff7a3a'},
 q7e:{n:'負號翻轉妖',a:[211.9,279.3],f:[407,304],s:1.10,sky:['#2a1418','#6a3a34','#c87a4a'],amb:'dust',gl:['−','−1','²','³','−'],w:['#3a2018','#5a3424','#ffe8c8','#e0a870'],g:'#ff9a4a'},
 m8a:{n:'雙括歸零妖',a:[179.7,264.9],f:[371,307],s:1.09,sky:['#06305a','#1a78a8','#7ae0e8'],amb:'bubble',gl:['0','(',')','=','0'],w:['#0c3a5a','#145a7a','#e4fbff','#98dcea'],g:'#4ad8ff'},
 m8b:{n:'鑰匙鎖心妖',a:[163.7,278.6],f:[412,311],s:1.11,sky:['#1c2a68','#4a78c0','#c8e4ff'],amb:'gold',gl:['x²','K','x','=','m'],w:['#1a2a60','#2c4288','#eef4ff','#a8c0ec'],g:'#5a9aff'},
 m8c:{n:'完全平方妖',a:[191.5,292.6],f:[413,322],s:1.05,sky:['#2a5aa8','#7ab8ec','#e8f6ff'],amb:'snow',gl:['²','√','±','(',')'],w:['#1c4a78','#2e6a9c','#f4fcff','#b8e0f4'],g:'#7ad8ff'},
 m8d:{n:'根號公式妖',a:[197.1,285.6],f:[432,313],s:1.10,sky:['#2a5ac0','#7ab0f4','#fff0e0'],amb:'gold',gl:['√','±','b²','4ac','2a'],w:['#1c3a80','#3058a8','#f4f8ff','#b4ccf4'],g:'#6ab8ff'},
 m8e:{n:'真假雙頭妖',a:[173.1,273.6],f:[354,306],s:1.12,sky:['#1a1c5a','#4a4ab0','#f0b0d0'],amb:'gold',gl:['x','=','x²','−2','9'],w:['#1c2466','#34408e','#f2f2ff','#b8bcf0'],g:'#9a8aff'},
 q8a:{n:'根鬚樹妖',a:[210.7,276.1],f:[421,316],s:1.06,sky:['#041c30','#0f5868','#5ad8b8'],amb:'fly',gl:['√','2','√3','²','√'],w:['#0c3430','#165048','#e8fff4','#98dcc0'],g:'#4affc8'},
 q8b:{n:'三角石魔',a:[195.4,277.9],f:[378,305],s:1.11,sky:['#2a78c8','#8ac8f0','#f4fbe8'],amb:'leaf',gl:['3','4','5','a²','c²'],w:['#2a4a58','#44687a','#f4faf4','#b8d4d0'],g:'#5ad8ff'},
 q8c:{n:'斜邊蛇妖',a:[217.3,270.0],f:[416,327],s:1.10,sky:['#2a8a8a','#8ad8b8','#f8ffd8'],amb:'leaf',gl:['a²','b²','c²','√','+'],w:['#1c4a2c','#2e6a3e','#fafff0','#c0e0a0'],g:'#8aff8a'},
 q8d:{n:'括號鉗妖',a:[186.5,239.3],f:[393,296],s:1.10,sky:['#080c30','#28387a','#8a9ae0'],amb:'spark',gl:['(',')','3x','x','+'],w:['#141c48','#24306c','#f0f4ff','#a8b8e4'],g:'#6a9aff'},
 q8e:{n:'十字叉妖',a:[196.7,239.9],f:[384,273],s:1.12,sky:['#141c40','#40588a','#a8c0d8'],amb:'dust',gl:['×','2x','+1','+3','x²'],w:['#1e2a48','#34466c','#eef4fc','#a8bcd8'],g:'#6ab0ff'},
 m9a:{n:'雙心圓妖',a:[194.8,282.4],f:[395,302],s:1.10,sky:['#5a3a9a','#c88ad8','#ffe0e8'],amb:'petal',ac:['#b07af0','#d8b0ff','#f0dcff','#9a5ae0'],gl:['O','I','∠','90°','½'],w:['#3a2068','#583890','#fdf4ff','#dcbcf4'],g:'#c88aff'},
 m9b:{n:'十圖幻妖',a:[209.9,265.3],f:[411,296],s:1.10,sky:['#0a0628','#3a2078','#a85ac0'],amb:'spark',gl:['△','□','○','⬡','∠'],w:['#1c1048','#301c6c','#f4ecff','#b898ec'],g:'#b06aff'},
 m9c:{n:'重心獨眼妖',a:[189.6,271.8],f:[405,305],s:1.08,sky:['#2a1660','#a8489c','#ffb88a'],amb:'gold',gl:['2','1','G','⅔','⅓'],w:['#4a1c5c','#6e2c7c','#fff4e8','#f0c0d0'],g:'#ff8ad0'},
 m9e:{n:'八足蛛妖',a:[224.5, 259.8],f:[458, 331],s:1.08,sky:['#160a34','#5a2a8c','#e08ac0'],amb:'spark',gl:['2n','2n+1','n','8n','∴'],w:['#2c1458','#4a2488','#f8f0ff','#d0b0f0'],g:'#b070ff'},
 q9a:{n:'月輪鏡妖',a:[160.5,271.3],f:[368,301],s:1.10,sky:['#1c1c5a','#6a6ac0','#ffd8f0'],amb:'petal',ac:['#ffd0e8','#ffffff','#ffb0d8'],gl:['O','r','d','P','⊥'],w:['#2a2068','#443890','#fff8ff','#d0c4f4'],g:'#c8b0ff'},
 q9b:{n:'圓城門妖',a:[190.9,301.8],f:[376,337],s:1.00,sky:['#3a2068','#b05aa8','#ffc0a0'],amb:'petal',ac:['#ff9ac8','#ffd0e8','#d85a9a'],gl:['O','r','⊥','上','下'],w:['#3a1c54','#5a3078','#fff2fa','#e0b4e0'],g:'#e08aff'},
 q9c:{n:'弧刃鐮妖',a:[197.9,302.0],f:[414,331],s:1.03,sky:['#180828','#6a1c50','#e85a5a'],amb:'petal',ac:['#ff3a3a','#c8142a','#ff7a6a'],gl:['弧','½','∠','90°','°'],w:['#2c0c28','#50183c','#fff0f0','#ecaab0'],g:'#ff5a8a'}
};
/*BOSS*/
const c0=CFG[id];if(!c0||window.__yk)return;
const D=document,HT=440,LW=1400,TAU=Math.PI*2,sin=Math.sin,cos=Math.cos;
/* 每一小關換一種天色 */
const SKY=[
 {s:c0.sky,m:[.80,92,60],t:null,st:0},
 {s:['#070b26','#2a2f78','#9a6ab0'],m:[.76,96,74],t:'#7a80c8',st:1},
 {s:['#10101c','#3a3a5a','#8a86a0'],m:[.8,96,0],t:'#8a8aa8',st:0,rain:1},
 {s:['#1c0418','#7a1428','#ff6a3a'],m:[.74,100,96,'#ff6a4a'],t:'#d08a8a',st:1},
 {s:['#2a3a7a','#e08aa0','#ffe6a8'],m:[.8,96,0],t:null,st:0}];
/* 括號脫殼戰以外的關：天色從自己的顏色調出來，不要全部變成灰藍色 */
const DAY=/^(m8[a-d]|q7a|q8[bc])$/.test(id);
if(id!=='m7a'){const h=c=>[1,3,5].map(i=>parseInt(c.substr(i,2),16)),mx=(a,b,k)=>'rgb('+h(a).map((v,i)=>Math.round(v+(h(b)[i]-v)*k))+')',f=(b,k)=>c0.sky.map((c,i)=>mx(c,b[i],k));
 SKY[1].s=f(['#070b26','#1c2266','#6a5ab0'],DAY?.78:.6);SKY[1].t=DAY?'#8e98dc':'#a4a8e0';SKY[2].s=f(['#20222e','#4a4c66','#9a98ac'],.62);SKY[2].t='#b2b4c8';SKY[3].t='#e2a8a8';if(DAY)SKY[0].m=[.8,96,0];}
const HERO={A:{hx:.755,y:390,s:1.06,c:'#6fd0ff',c2:'#eaf8ff',k:'bolt'},B:{hx:.605,y:412,s:1.14,c:'#ffb52e',c2:'#fff3a8',k:'bird'},C:{hx:.90,y:416,s:1.08,c:'#a9e4ff',c2:'#ffffff',k:'ice'}};
const HF={r:0,i:6,c:10,a:11,s:13,h:16,v:18,k:20},HW=334,HH=330,HA=[191.4,267.3];
const BW=c0.f?c0.f[0]:373,BH=c0.f?c0.f[1]:284,BF={i:0,k:8,h:12,d:14};
let sd=Date.now()%2147483646+1;const rr=()=>(sd=sd*16807%2147483647)/2147483647,rnd=(a,b)=>a+rr()*(b-a),pk=a=>a[Math.floor(rr()*a.length)];
const cl=x=>x<0?0:x>1?1:x,io=x=>{x=cl(x);return x*x*(3-2*x);},eo=x=>1-Math.pow(1-cl(x),3),lerp=(a,b,t)=>a+(b-a)*t;
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const $=i=>D.getElementById(i);
/* ---------- 圖 ---------- */
const LIST={A:'A',B:'B',C:'C',boss:'b_'+id,ph:'ph',dh:'dh',ds:'ds',cA:'cA',cB:'cB',cC:'cC',moon:'moon',cloud:'cloud',l0:id+'_0',l1:id+'_1',l2:id+'_2',l3:id+'_3'},IM={};let READY=false,DEAD=false,got=0;
const ok=i=>i&&i.complete&&i.naturalWidth>0;
(function(){const k=Object.keys(LIST);k.forEach(n=>{const i=IM[n]=new Image();i.decoding='async';i.onload=()=>{if(++got===k.length)READY=true;};i.onerror=()=>{DEAD=true;};i.src=A+LIST[n]+'.webp?v='+V;});})();
const css=D.createElement('link');css.rel='stylesheet';css.href=BASE+'play.css?v='+V;let CSSOK=false;css.onload=()=>{CSSOK=true;};css.onerror=()=>{DEAD=true;};D.head.appendChild(css);
/* ---------- 聲音 ---------- */
let AX=null;const snd=()=>{try{return typeof SOUND==='undefined'?true:!!SOUND;}catch(e){return true;}};
function ax(){try{AX=AX||new (window.AudioContext||window.webkitAudioContext)();if(AX.state==='suspended')AX.resume();return AX;}catch(e){return null;}}
function noise(d,f0,f1,v,when,q0){if(!snd())return;const c=ax();if(!c)return;try{const t=c.currentTime+(when||0),n=Math.floor(c.sampleRate*d),b=c.createBuffer(1,n,c.sampleRate),x=b.getChannelData(0);for(let i=0;i<n;i++)x[i]=(rr()*2-1)*(1-i/n);const s=c.createBufferSource(),q=c.createBiquadFilter(),g=c.createGain();s.buffer=b;q.type='bandpass';q.Q.value=q0||.8;q.frequency.setValueAtTime(f0,t);q.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.value=v;s.connect(q);q.connect(g);g.connect(c.destination);s.start(t);}catch(e){}}
function tn(f,d,ty,v,when,f1){if(!snd())return;const c=ax();if(!c)return;try{const t=c.currentTime+(when||0),o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);if(f1)o.frequency.exponentialRampToValueAtTime(f1,t+d);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02);}catch(e){}}
const FX={dash:()=>noise(.28,500,2400,.10),shing:()=>{noise(.20,5200,2600,.16,0,3);tn(2093,.30,'triangle',.05);tn(3136,.34,'sine',.04,.02);},hit:()=>{noise(.26,1500,180,.34);tn(130,.24,'triangle',.26,0,52);},
 bolt:()=>{noise(.34,4200,300,.26);tn(1500,.12,'sawtooth',.05,0,240);},bird:()=>{noise(.46,280,1500,.24);[523,784,1047].forEach((f,i)=>tn(f,.26,'triangle',.05,i*.05));},ice:()=>{[1568,2093,2637,3136].forEach((f,i)=>tn(f,.20,'triangle',.05,i*.035));noise(.22,6000,2600,.14,0,2);},
 dragon:()=>{noise(.95,160,900,.30);tn(82,.9,'sawtooth',.10,0,150);[392,523,659,784,1047].forEach((f,i)=>tn(f,.34,'triangle',.06,.10+i*.07));},roar:()=>{noise(.42,300,90,.30);tn(92,.36,'sawtooth',.09,0,58);},land:()=>{noise(.16,260,80,.26);tn(74,.16,'sine',.22,0,44);},claw:()=>{noise(.18,2600,500,.28);noise(.18,2200,420,.22,.07);},
 door:()=>{noise(.24,420,160,.20);tn(110,.12,'triangle',.26,.30,60);noise(.10,900,200,.30,.30);},open:()=>noise(.34,200,900,.16),gong:()=>{[98,147,196,277].forEach((f,i)=>tn(f,1.5-.2*i,'sine',.16/(i+1),.34));},fw:()=>{noise(.30,1800,300,.09);}};
/* ---------- 畫布 ---------- */
const cv=D.createElement('canvas');cv.id='ykc';cv.setAttribute('aria-hidden','true');const g=cv.getContext('2d');if(!g)return;
let K=1,VW=800,T=0,last=0,mode='',lv=0,sky=SKY[0],scroll=0,vel=0,velTo=0,evs=[],pt=[],amb=[],shake=0,flash=0,flashC='#fff',red=0,slow=0,zoom=1,zoomTo=1,zx=400,zy=300,dawn=0,hpS=1,ap=0,apTo=0,seq=0,dark=0,seal=0,fw=0,hits=[],tint=0,tintC='#8fe8ff',hot=0;
let dragon=null,cutin=0,bird=null;
const boss={},H={};
const at=(ms,f)=>evs.push({t:T+ms,f});
const act=(o,a)=>{o.a=a;o.t=T;};
const move=(o,x,y,ms,arc,ez)=>{o.x0=o.x;o.y0=o.y;o.x1=x;o.y1=y;o.mt=T;o.md=ms;o.arc=arc||0;o.ez=ez||io;};
function reset(){Object.assign(boss,{a:'i',t:T,x:0,y:0,x0:0,y0:0,x1:0,y1:0,mt:0,md:1,arc:0,ez:io,on:false,rot:0,rs:0,sc:1,al:1});for(const k in HERO)H[k]=Object.assign(H[k]||{},{k,a:'r',t:T,x:0,y:0,x0:0,y0:0,x1:0,y1:0,mt:0,md:1,arc:0,ez:io,tr:[],glow:0});}
reset();
const BX=()=>VW*.225+ap*VW*.13,BY=404,hx=h=>HERO[h.k].hx*VW+h.x+ap*14,hy=h=>HERO[h.k].y+h.y,bx=()=>BX()+boss.x,by=()=>BY+boss.y;
function tick(o){if(o.md){const u=(T-o.mt)/o.md,e=o.ez(u);o.x=lerp(o.x0,o.x1,e);o.y=lerp(o.y0,o.y1,e)-o.arc*sin(Math.PI*cl(u));if(u>=1){o.x=o.x1;o.y=o.y1;o.md=0;}}}
/* ---------- 小畫具 ---------- */
const GL={};function glow(c){let q=GL[c];if(!q){q=GL[c]=D.createElement('canvas');q.width=q.height=64;const x=q.getContext('2d'),r=x.createRadialGradient(32,32,0,32,32,32);const h=c.length<5?c.replace(/[0-9a-f]/gi,'$&$&'):c,z=[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)).join();r.addColorStop(0,'rgba('+z+',.95)');r.addColorStop(.3,'rgba('+z+',.55)');r.addColorStop(1,'rgba('+z+',0)');x.fillStyle=r;x.fillRect(0,0,64,64);}return q;}
function dot(x,y,r,c,a){if(!(r>0)||a<=0)return;const o=g.globalAlpha;g.globalAlpha=o*(a==null?1:Math.min(1,a));g.drawImage(glow(c),x-r,y-r,r*2,r*2);g.globalAlpha=o;}
function star(x,y,r,c,rot,n,k){g.save();g.translate(x,y);if(rot)g.rotate(rot);g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const a=i*Math.PI/n-Math.PI/2,d=i%2?r*k:r;g.lineTo(cos(a)*d,sin(a)*d);}g.closePath();g.fill();g.restore();}
/* 刀光：一道彎月，從頭掃到尾再淡掉 */
function cres(x,y,R,a0,sw,w,c,c2,u,fl){const e=eo(u*2.4),f=u<.4?1:1-(u-.4)/.6;if(f<=0)return;g.save();g.translate(x,y);if(fl)g.scale(-1,1);g.rotate(a0);const N=22,p=(k,q)=>{g.beginPath();for(let i=0;i<=N;i++){const t=i/N,a=t*sw*e;g.lineTo(cos(a)*R*(1+q*.02),sin(a)*R*(1+q*.02));}for(let i=N;i>=0;i--){const t=i/N,a=t*sw*e,h=w*k*Math.pow(sin(Math.PI*Math.min(1,t*.86+.08)),.8);g.lineTo(cos(a)*(R-h),sin(a)*(R-h));}g.closePath();g.fill();};
 g.globalCompositeOperation='lighter';g.globalAlpha=.34*f;g.fillStyle=c;p(1.75,5);g.globalCompositeOperation='source-over';g.globalAlpha=.92*f;g.fillStyle=c;p(1,0);g.globalAlpha=f;g.fillStyle=c2;p(.62,-1);g.fillStyle='#fff';p(.30,-2);g.restore();}
/* 閃電 */
function bolt(x0,y0,x1,y1,w,c,s){const n=9,P=[];let q=s*9301+49297;const r=()=>((q=(q*9301+49297)%233280)/233280-.5);for(let i=0;i<=n;i++){const t=i/n;P.push([lerp(x0,x1,t)+(i&&i<n?r()*62:0),lerp(y0,y1,t)+(i&&i<n?r()*22:0)]);}g.lineJoin='miter';[[w*4,c,.30],[w*1.9,c,.9],[w*.8,'#fff',1]].forEach(z=>{g.globalAlpha=z[2];g.strokeStyle=z[1];g.lineWidth=z[0];g.beginPath();P.forEach(p=>g.lineTo(p[0],p[1]));g.stroke();g.beginPath();const m=P[4],e=P[6];g.moveTo(m[0],m[1]);g.lineTo(m[0]+r()*90,m[1]+40);g.lineTo(e[0]+r()*120,e[1]+46);g.lineWidth=z[0]*.6;g.stroke();});g.globalAlpha=1;}
/* ---------- 粒子 ---------- */
function add(k,x,y,vx,vy,l,o){if(pt.length<(RM?30:230))pt.push(Object.assign({k,x,y,vx,vy,l,l0:l,r:5,c:'#fff',a:rnd(0,6),w:rnd(-7,7),gy:0},o));}
function burst(x,y,n,c,c2,v){v=v||1;for(let i=0;i<n;i++){const a=rnd(0,TAU),q=rnd(120,560)*v;add('spark',x,y,cos(a)*q,sin(a)*q-40,rnd(.22,.55),{r:rnd(2,4.5),c:pk([c,c2,'#fff'])});if(i%2)add('star',x,y,cos(a+1)*q*.7,sin(a+1)*q*.7-90,rnd(.4,.9),{r:rnd(6,14),c:pk([c,c2]),gy:620});}}
function smoke(x,y,n,c,v){for(let i=0;i<n;i++)add('puff',x+rnd(-30,30),y+rnd(-14,8),rnd(-150,150)*(v||1),rnd(-90,-8),rnd(.4,.95),{r:rnd(16,40),c:c||'#e8cfae'});}
function drawP(dt,top){g.save();for(const p of pt){if(!!p.top!==!!top)continue;const u=p.l/p.l0,f=Math.min(1,u*2.2),r=p.r;g.globalAlpha=f;
 switch(p.k){case'spark':{g.strokeStyle=p.c;g.lineWidth=r*u;g.lineCap='round';g.beginPath();g.moveTo(p.x,p.y);g.lineTo(p.x-p.vx*.045,p.y-p.vy*.045);g.stroke();break;}
  case'star':star(p.x,p.y,p.kk?r*Math.sqrt(u):r,p.c,p.kk?(p.a>.7&&p.a<.8?p.a:0):p.a,4,p.kk||.36);break;case'puff':dot(p.x,p.y,r*(1.8-.8*u),p.c,.55*f);break;case'ember':dot(p.x,p.y,r*2.2,p.c,.9*f);dot(p.x,p.y,r,'#fff6c8',f);break;
  case'ring':g.strokeStyle=p.c;g.lineWidth=r*u;g.beginPath();g.ellipse(p.x,p.y,(1-u*u)*p.R+p.R*.22,((1-u*u)*p.R+p.R*.22)*(p.e||1),0,0,TAU);g.stroke();break;
  case'gl':g.save();g.translate(p.x,p.y);g.rotate(p.a*.35);g.font='700 '+r+'px "Times New Roman",serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=r*.17;g.strokeStyle='#5a1408';g.lineJoin='round';g.strokeText(p.s,0,0);g.fillStyle=p.c;g.fillText(p.s,0,0);g.restore();break;
  case'tx':g.save();g.translate(p.x,p.y);g.scale(1+.5*Math.max(0,p.l/p.l0-.82)*5,1+.5*Math.max(0,p.l/p.l0-.82)*5);g.font='900 '+r+'px "Noto Sans TC",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=r*.28;g.strokeStyle='#c8380c';g.strokeText(p.s,0,0);g.fillStyle='#fff6c8';g.fillText(p.s,0,0);g.restore();break;
  case'shard':g.save();g.translate(p.x,p.y);g.rotate(p.a);g.fillStyle=p.c;g.beginPath();g.moveTo(0,-r);g.lineTo(r*.45,r*.2);g.lineTo(-r*.3,r*.7);g.closePath();g.fill();g.restore();break;
  case'conf':g.save();g.translate(p.x,p.y);g.rotate(p.a);g.scale(1,Math.abs(cos(p.a*1.4))+.15);g.fillStyle=p.c;g.fillRect(-r,-r*.5,r*2,r);g.restore();break;}}g.restore();}
function stepP(dt){pt=pt.filter(p=>(p.l-=dt)>0&&p.y<HT+80);for(const p of pt){p.vy+=p.gy*dt;p.x+=p.vx*dt+(p.g?vel*dt:0);p.y+=p.vy*dt;p.a+=p.w*dt;}}
/* 飄的東西 */
const MP=[90,60,30,5,-25,-60,-90,-120,-155,175,150,120].map(d=>d*Math.PI/180),MR=[1,.42,.92,.40,.72,.30,.45,.30,.72,.40,.92,.42];
const AK={maple:['#ff5a24','#e8301c','#ffb038','#ff8a2a'],ginkgo:['#ffc92e','#ffe27a','#f0a818'],leaf:['#8ac850','#c8e86a','#4a9a3a'],petal:c0.ac||['#ffd0e8'],snow:['#fff'],bubble:['#d8fbff'],ember:['#ff5a10','#ffb52e','#ff8a1c'],spark:['#ffe27a','#fff3c0','#ffb04a'],gold:['#ffe27a','#fff6d0'],fly:['#c8ff8a','#8affd0','#fff6a0'],dust:['#ffe8c8','#d8e4ff']},AU=/^(bubble|ember|spark)$/.test(c0.amb);
function ambInit(){amb=[];const n=RM?8:/snow/.test(c0.amb)?46:c0.amb==='maple'?26:30;for(let i=0;i<n;i++)amb.push({x:rnd(0,VW),y:rnd(0,HT),z:rnd(.5,1.7),a:rnd(0,6),w:rnd(-2.4,2.4),s:rnd(0,9),c:pk(AK[c0.amb])});}
function drawAmb(dt,front){const k=c0.amb,fl=/^(maple|ginkgo|leaf|petal)$/.test(k);for(const p of amb){if(front!==(p.z>1.15))continue;p.a+=p.w*dt;p.x+=(vel*p.z*.9+(fl?26:k==='snow'?30:8)*p.z+20*sin(T*.001+p.s))*dt;p.y+=(k==='fly'?16*sin(T*.0013+p.s*3):k==='gold'||k==='dust'?9*p.z+8*sin(T*.0017+p.s):(AU?-38:k==='snow'?52:34)*p.z+16*sin(T*.0017+p.s*2))*dt;if(p.x>VW+30){p.x=-30;p.y=rnd(-20,HT*.8);}if(p.y>HT+20){p.y=-20;p.x=rnd(0,VW);}if(p.y<-24){p.y=HT+16;p.x=rnd(0,VW);}
  if(sky.st&&fl&&p.s>6.5){dot(p.x,p.y,10*p.z*(.6+.4*sin(T*.005+p.s*9)),'#e8ff8a',.9);continue;}
  const r=9*p.z,tw=.55+.45*sin(T*.004+p.s*9);
  if(k==='snow'){dot(p.x,p.y,5.4*p.z,'#ffffff',.95);continue;}
  if(k==='bubble'){g.globalAlpha=.75;g.strokeStyle='#e8fdff';g.lineWidth=1.6;g.beginPath();g.arc(p.x,p.y,r*.8,0,TAU);g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(p.x-r*.28,p.y-r*.3,r*.17,0,TAU);g.fill();g.globalAlpha=1;continue;}
  if(!fl){dot(p.x,p.y,(k==='dust'?5:k==='ember'?9:8)*p.z*(k==='dust'?1:.6+.4*tw),p.c,k==='dust'?.5:.95*tw);if(k!=='dust')dot(p.x,p.y,2.6*p.z,'#fffbe8',tw);continue;}
  g.save();g.translate(p.x,p.y);g.rotate(p.a);g.scale(1,.35+.65*Math.abs(sin(p.a*.9+p.s)));g.fillStyle=p.c;g.beginPath();
  if(k==='maple')for(let i=0;i<12;i++)g.lineTo(cos(MP[i])*MR[i]*r,-sin(MP[i])*MR[i]*r);
  else if(k==='ginkgo'){g.moveTo(0,r*.9);g.quadraticCurveTo(-r*.3,0,-r,-r*.35);g.quadraticCurveTo(-r*.5,-r*.95,0,-r*.6);g.quadraticCurveTo(r*.5,-r*.95,r,-r*.35);g.quadraticCurveTo(r*.3,0,0,r*.9);}
  else if(k==='leaf'){g.moveTo(-r,0);g.quadraticCurveTo(0,-r*.55,r,0);g.quadraticCurveTo(0,r*.55,-r,0);}
  else{g.ellipse(0,0,r*.72,r*.46,0,0,TAU);}
  g.closePath();g.fill();g.restore();}
 if(sky.rain&&front&&!RM){g.strokeStyle='rgba(210,225,255,.45)';g.lineWidth=1.6;g.beginPath();for(let i=0;i<44;i++){const x=((i*197+T*.55)%(VW+80))-40,y=((i*311+T*1.5)%(HT+60))-40;g.moveTo(x,y);g.lineTo(x+7,y+30);}g.stroke();}}
/* ---------- 背景 ---------- */
function strip(i,w,par,y){if(!ok(i))return;const s=w/i.naturalWidth;let x=(scroll*par)%w;if(x>0)x-=w;for(;x<VW;x+=w)g.drawImage(i,Math.floor(x),y,w+1,i.naturalHeight*s);}
function back(){const s=sky.s;const q=g.createLinearGradient(0,0,0,350);q.addColorStop(0,s[0]);q.addColorStop(.55,s[1]);q.addColorStop(1,s[2]);g.fillStyle=q;g.fillRect(-30,-30,VW+60,HT+60);
 if(sky.st){g.fillStyle='#fff';for(let i=0;i<34;i++){g.globalAlpha=.35+.5*Math.abs(sin(T*.0012+i*1.7));const r=1+(i*7%3)*.6;g.fillRect((i*233)%VW,(i*97)%210,r,r);}g.globalAlpha=1;}
 const m=sky.m;if(m[2]){const x=VW*m[0],y=m[1]+30;dot(x,y,m[2]*3.0,m[3]||'#ffe6b0',.42);if(ok(IM.moon))g.drawImage(IM.moon,x-m[2],y-m[2],m[2]*2,m[2]*2);if(m[3]){g.globalAlpha=.5;g.fillStyle=m[3];g.beginPath();g.arc(x,y,m[2]*.92,0,TAU);g.fill();g.globalAlpha=1;}}
 if(dawn>0){dot(VW*.42,350,300+260*dawn,'#ffe9a0',.85*dawn);if(!RM&&dawn>.5){g.save();g.translate(VW*.42,350);g.rotate(T*.00005);g.fillStyle='rgba(255,240,180,'+(.22*(dawn-.5)*2)+')';for(let i=0;i<14;i++){g.rotate(TAU/14);g.beginPath();g.moveTo(0,0);g.lineTo(760,-50);g.lineTo(760,50);g.fill();}g.restore();}}
 if(DAY&&(sky.d||sky===SKY[0]||sky===SKY[4]))g.globalCompositeOperation='screen';g.globalAlpha=.55;strip(IM.cloud,1500,.10,-6);g.globalAlpha=.4;g.save();g.translate(T*.006%1700,0);strip(IM.cloud,1700,.14,66);g.restore();g.globalAlpha=1;g.globalCompositeOperation='source-over';
 strip(IM.l0,LW,.26,-8);strip(IM.l1,LW,.62,0);
 const tt=sky.t;if(tt){g.globalCompositeOperation='multiply';g.fillStyle=tt;g.globalAlpha=1-dawn*.75;g.fillRect(-30,-30,VW+60,HT+60);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
 strip(IM.l2,LW,1,290);if(tt){g.globalCompositeOperation='multiply';g.fillStyle=tt;g.globalAlpha=.8*(1-dawn*.8);g.fillRect(-30,316,VW+60,HT);g.globalCompositeOperation='source-over';g.globalAlpha=1;}}
/* ---------- 人物 ---------- */
function hf(h){const d=T-h.t,o=h.k.charCodeAt(0)-65;switch(h.a){case'r':return HF.r+Math.floor(T/72+o*2)%6;case'i':return HF.i+Math.floor(T/190+o)%4;case'c':return HF.c;case'a':return HF.a+(d<110?0:1);case'b':return HF.a;case's':return HF.s+(d<70?0:d<330?1:2);case'h':return HF.h+(d<430?0:1);case'k':return HF.k;case'v':return HF.v+(Math.floor(T/260+o)%2);}return HF.i;}
function sprite(i,f,cols,w,hh,ax_,ay,x,y,s,al,rot){if(!ok(i))return;g.save();if(al!=null)g.globalAlpha=al;g.translate(x,y);if(rot)g.rotate(rot);g.scale(s,s);g.drawImage(i,(f%cols)*w,Math.floor(f/cols)*hh,w,hh,-ax_,-ay,w,hh);g.restore();}
function shadow(x,y,w,a){g.fillStyle='rgba(20,6,24,'+a+')';g.beginPath();g.ellipse(x,y,w,w*.17,0,0,TAU);g.fill();}
function drawHero(h,dt){const q=HERO[h.k],x=hx(h),y=hy(h),f=hf(h),i=IM[h.k],s=q.s;const up=Math.max(0,-h.y);shadow(x,q.y+2,46*s*(1-Math.min(.6,up/300)),.38*(1-Math.min(.7,up/260)));
 if(h.glow>0){h.glow-=dt;dot(x,y-70,130,q.c,Math.min(.8,h.glow*2.4));}
 if(!RM&&(h.a==='a'||h.a==='s')&&h.md){h.tr.push([x,y,f]);if(h.tr.length>4)h.tr.shift();}else if(h.tr.length)h.tr.shift();
 h.tr.forEach((p,j)=>sprite(i,p[2],7,HW,HH,HA[0],HA[1],p[0],p[1],s,.10+.09*j));
 sprite(i,f,7,HW,HH,HA[0],HA[1],x,y,s);}
function bframe(){const d=T-boss.t;switch(boss.a){case'k':return BF.k+(d<150?0:d<260?1:d<430?2:3);case't':return BF.k+(Math.floor(d/210)%2);case'e':return BF.k+1;case'h':return BF.h+(d<110?0:1);case'd':return BF.d+Math.floor(T/300)%2;}return BF.i+Math.floor(T/(boss.fast?70:115))%8;}
function drawBoss(dt){if(!boss.on)return;const x=bx(),y=by(),s=c0.s*boss.sc;shadow(x,BY+3,118*s*(1-Math.min(.6,Math.max(0,-boss.y)/420)),.42*boss.al);if(!RM)dot(x,y-100*s,210*s,c0.g,(.26+.08*sin(T*.004)+hot*.3)*boss.al);boss.rot+=boss.rs*dt;
 g.save();g.globalAlpha=boss.al;g.translate(x,y-100*s);g.rotate(boss.rot);g.translate(-x,-(y-100*s));sprite(IM.boss,bframe(),4,BW,BH,c0.a[0],c0.a[1],x,y,s,boss.al);
 g.restore();
 if(boss.a==='d'&&boss.al>.5)for(let j=0;j<4;j++){const a=T*.005+j*TAU/4;star(x+cos(a)*64*s,y-222*s+sin(a)*14,12,'#ffe14d',a,5,.46);}}
/* 妖怪結冰、電到 */
function drawTint(){if(tint<=0||!boss.on)return;const x=bx(),y=by()-96;if(tintC==='ice'){g.globalAlpha=Math.min(1,tint*2);for(let i=0;i<9;i++){const a=-Math.PI*(.06+.88*i/8),l=(i%2?92:128)*eo((.9-tint)*5+.2),bx0=x+cos(a)*82,by0=by()+4+sin(a)*8;g.save();g.translate(bx0,by0);g.rotate(a*.55+Math.PI*.275+0);g.fillStyle='#8fdcff';g.beginPath();g.moveTo(-15,0);g.lineTo(-10,-l*.7);g.lineTo(0,-l);g.lineTo(11,-l*.66);g.lineTo(15,0);g.fill();g.fillStyle='#f0fcff';g.beginPath();g.moveTo(-15,0);g.lineTo(-10,-l*.7);g.lineTo(0,-l);g.lineTo(-2,0);g.fill();g.restore();}g.globalAlpha=1;}}
/* ---------- 火鳳凰、金龍 ---------- */
function drawBird(dt){if(!bird)return;const u=(T-bird.t)/bird.d;if(u>=1){bird=null;return;}const e=u,x=lerp(bird.x0,bird.x1,e),y=lerp(bird.y0,bird.y1,e)-60*sin(Math.PI*e),f=Math.floor(T/60)%4;dot(x,y,150,'#ff8a1c',.7);if(!RM)for(let i=0;i<3;i++)add('ember',x+rnd(20,130),y+rnd(-26,26),rnd(40,260),rnd(-60,60),rnd(.25,.6),{r:rnd(5,12),c:pk(['#ff5a10','#ffb52e','#ff8a1c'])});
 const s=1.1,i=IM.ph;if(ok(i)){g.save();g.translate(x,y);g.rotate(-.12);g.scale(s,s);g.globalCompositeOperation='lighter';g.globalAlpha=.35;g.drawImage(i,(f%2)*338,(f>>1)*200,338,200,-104,-126,356,212);g.globalCompositeOperation='source-over';g.globalAlpha=1;g.drawImage(i,(f%2)*338,(f>>1)*200,338,200,-100,-120,338,200);g.restore();}}
const DP=()=>[[VW+420,-60],[VW+240,60],[VW*.74,150],[VW*.46,330],[VW*.24,392],[VW*.06,290],[VW*.12,140],[VW*.32,130],[VW*.40,270],[VW*.26,380],[VW*.05,330],[VW*-.02,140],[-240,-60],[-640,-240]];
function cr(P,t){const n=P.length-3,i=Math.min(n-1,Math.max(0,Math.floor(t*n))),u=t*n-i,a=P[i],b=P[i+1],c=P[i+2],d=P[i+3],f=k=>.5*((2*b[k])+(-a[k]+c[k])*u+(2*a[k]-5*b[k]+4*c[k]-d[k])*u*u+(-a[k]+3*b[k]-3*c[k]+d[k])*u*u*u);return [f(0),f(1)];}
function drawDragon(dt,front){if(!dragon)return;const u=(T-dragon.t)/dragon.d;if(u>=1){dragon=null;return;}const P=DP(),N=24,hd=u*1.42,sg=[];
 for(let k=0;k<=N;k++){const t=hd-k*.0172;if(t<0||t>1)continue;const p=cr(P,t),q=cr(P,Math.min(1,t+.006)),a=Math.atan2(q[1]-p[1],q[0]-p[0]);sg.push([p[0],p[1],a,k,t]);}
 for(const s of sg.reverse()){const [x,y,a,k,t]=s,inF=t>.52&&t<.80;if(inF!==front)continue;/* 繞到前面、後面 */const sc=k?(1.02-.62*Math.pow(k/N,1.6)):1;dot(x,y,(k?66:120)*sc,'#ffb52e',.42);g.save();g.translate(x,y);g.rotate(a+Math.PI);if(cos(a)>0)g.scale(1,-1);const i=k?IM.ds:IM.dh;if(ok(i)){if(k)g.drawImage(i,-62*sc,-46*sc,124*sc,76*sc);else g.drawImage(i,-150,-118,262,183);}g.restore();if(!RM&&k%5===0&&rr()<.4)add('ember',x,y,rnd(-60,60),rnd(-90,20),rnd(.3,.7),{r:rnd(4,9),c:pk(['#ffb52e','#ffe27a'])});}}
/* 合體技：三個人的眼神 */
function drawCut(){if(!cutin)return;const u=(T-cutin)/470;if(u>=1){cutin=0;return;}const o=u>.74?(u-.74)/.26:0,W3=VW/3;['A','B','C'].forEach((k,i)=>{const e=eo((u-.05*i)*5),dy=(i%2?1:-1)*HT*(1-e)+(i%2?-1:1)*HT*o*o*1.1,x0=i*W3,sl=46;g.save();g.translate(0,dy);g.beginPath();g.moveTo(x0+sl-(i?0:80),-20);g.lineTo(x0+W3+sl+(i===2?60:0),-20);g.lineTo(x0+W3-sl+(i===2?90:0),HT+20);g.lineTo(x0-sl-(i?0:60),HT+20);g.closePath();g.save();g.clip();
  const q=g.createLinearGradient(0,0,0,HT),c=HERO[k].c;q.addColorStop(0,'#150c2c');q.addColorStop(.5,c);q.addColorStop(1,'#150c2c');g.fillStyle=q;g.fillRect(x0-120,-20,W3+260,HT+40);g.strokeStyle='rgba(255,255,255,.55)';for(let j=0;j<12;j++){g.lineWidth=2+j%3*2;const yy=(j*41+T*.9)%(HT+40)-20;g.beginPath();g.moveTo(x0-120,yy+26);g.lineTo(x0+W3+140,yy-26);g.stroke();}
  const m=IM['c'+k];if(ok(m)){const s=(HT+20)/520;g.drawImage(m,x0+W3*.5-210*s+22*(.5-u),-10,420*s,520*s);}g.restore();g.strokeStyle='#fff';g.lineWidth=7;g.stroke();g.restore();});}
/* 封印陣、符紙 */
function drawSeal(x,y,u){if(u<=0)return;g.save();g.translate(x,y);g.scale(1,.26);g.rotate(T*.0011);g.globalAlpha=Math.min(1,u);const R=165*eo(u);g.strokeStyle='#ffe27a';g.lineWidth=8;g.beginPath();g.arc(0,0,R,0,TAU);g.stroke();g.lineWidth=4;g.beginPath();g.arc(0,0,R*.84,0,TAU);g.stroke();for(let j=0;j<2;j++){g.beginPath();for(let i=0;i<3;i++){const a=i*TAU/3+j*Math.PI/3;g.lineTo(cos(a)*R*.84,sin(a)*R*.84);}g.closePath();g.stroke();}g.restore();if(!RM){const w=230*eo(u);g.globalAlpha=.62*Math.min(1,u);g.drawImage(glow('#ffdf80'),x-w,y-330,w*2,420);g.globalAlpha=1;}}
function drawPaper(x,y,s,r){g.save();g.translate(x,y);g.rotate(r);g.scale(s,s);dot(0,0,130,'#ffe27a',.8);g.fillStyle='#ffd95a';g.strokeStyle='#b3261a';g.lineWidth=4;g.beginPath();g.rect(-34,-74,68,148);g.fill();g.stroke();g.strokeRect(-26,-66,52,132);g.fillStyle='#b3261a';g.font='700 50px "LXGW WenKai TC","Kaiti TC","DFKai-SB",serif';g.textAlign='center';g.textBaseline='middle';g.fillText('封',0,-36);if(ok(IM.boss)){g.drawImage(IM.boss,(BF.d%4)*BW,Math.floor(BF.d/4)*BH,BW,BH,-32,-4,64,64*BH/BW);}g.restore();}
/* ---------- 一格 ---------- */
function draw(dt){const jx=shake>0?rnd(-1,1)*shake:0,jy=shake>0?rnd(-1,1)*shake*.7:0;shake=Math.max(0,shake-dt*42);tint=Math.max(0,tint-dt);
 zoom+=(zoomTo-zoom)*Math.min(1,dt*(zoomTo>zoom?16:6));tick(boss);for(const k in H)tick(H[k]);
 g.setTransform(K,0,0,K,jx*K,jy*K);g.save();g.translate(zx,zy);g.scale(zoom,zoom);g.translate(-zx,-zy);
 back();if(dark>0){g.fillStyle='rgba(12,4,30,'+dark+')';g.fillRect(-60,-60,VW+120,HT+120);}
 drawAmb(dt,false);if(mode==='win'&&seal>0)drawSeal(bx(),BY+2,(T-seal)/420);
 drawDragon(dt,false);const L=[[BY,()=>{drawBoss(dt);drawTint();}]];for(const k in H)L.push([HERO[k].y+(H[k].a==='s'||H[k].a==='a'?30:0),()=>drawHero(H[k],dt)]);L.sort((a,b)=>a[0]-b[0]).forEach(z=>z[1]());
 drawBird(dt);drawDragon(dt,true);
 hits=hits.filter(s=>(T-s.t)/s.d<1);for(const s of hits){const u=(T-s.t)/s.d;if(u<0)continue;if(s.k==='c')cres(s.x,s.y,s.R,s.a,s.sw,s.w,s.c,s.c2,u,s.fl);else if(s.k==='b'){if(Math.floor(u*9)%3!==2)bolt(s.x+s.dx,-40,s.x,s.y,s.w,s.c,s.s+Math.floor(u*6));}}
 stepP(dt);drawP(dt,false);drawAmb(dt,true);g.globalAlpha=.94;strip(IM.l3,LW,1.7,mode==='win'||mode==='lose'?-46:-30);g.globalAlpha=1;
 if(mode==='win'&&paper)drawPaper(paper.x,paper.y+8*sin(T*.003),paper.s,.08*sin(T*.002));
 drawP(dt,true);g.restore();
 if(hot>0){const q=g.createRadialGradient(VW/2,HT/2,140,VW/2,HT/2,VW*.62);q.addColorStop(0,'rgba(200,0,20,0)');q.addColorStop(1,'rgba(220,10,20,'+hot*(.45+.2*sin(T*.018))+')');g.fillStyle=q;g.fillRect(-20,-20,VW+40,HT+40);}
 if(red>0){const q=g.createRadialGradient(VW/2,HT/2,60,VW/2,HT/2,VW*.62);q.addColorStop(0,'rgba(220,0,20,0)');q.addColorStop(1,'rgba(220,0,20,'+Math.min(.5,red*.6)+')');g.fillStyle=q;g.fillRect(-20,-20,VW+40,HT+40);red-=dt*1.1;}
 if(vel>380&&!RM){g.strokeStyle='rgba(255,255,255,'+Math.min(.4,(vel-380)/900)+')';for(let i=0;i<14;i++){const y=40+(i*67)%330,x=((i*311+T*2.6)%(VW+300))-200;g.lineWidth=1+i%3;g.beginPath();g.moveTo(x,y);g.lineTo(x+120+i*7,y);g.stroke();}}
 drawCut();if(flash>0){g.globalAlpha=Math.min(1,flash);g.fillStyle=flashC;g.fillRect(-20,-20,VW+40,HT+40);g.globalAlpha=1;flash-=dt*4.6;}
 if(mode==='play'){const p=hp();hpS+=(p-hpS)*Math.min(1,dt*3);const w=250,x=16,y=HT-24;g.font='700 27px "LXGW WenKai TC","Kaiti TC","DFKai-SB",serif';g.textBaseline='alphabetic';g.textAlign='left';g.lineJoin='round';g.lineWidth=7;g.strokeStyle='rgba(26,8,24,.9)';g.strokeText(c0.n,x,y-9);g.fillStyle='#fff';g.fillText(c0.n,x,y-9);g.fillStyle='rgba(26,8,24,.9)';g.fillRect(x-3,y-3,w+6,17);g.fillStyle='#fff2c8';g.fillRect(x,y,w*hpS,11);const q=g.createLinearGradient(0,y,0,y+11);q.addColorStop(0,'#ff8a5a');q.addColorStop(1,'#d8201c');g.fillStyle=q;g.fillRect(x,y,w*Math.min(p,hpS+.001),11);}}
let raf=0,idle=40,paper=null;
function loop(ts){raf=requestAnimationFrame(loop);if(!cv.isConnected||!cv.offsetParent||D.hidden){last=0;if(!cv.offsetParent&&!--idle){cancelAnimationFrame(raf);raf=0;}return;}idle=40;const d=last?Math.min(.05,(ts-last)/1000):.016;last=ts;step(d);}
function step(d0){let d=d0;if(slow>0){slow-=d0;d=d0*.12;}T+=d*1000;for(let i=0;i<evs.length;i++)if(evs[i]&&evs[i].t<=T){const f=evs[i].f;evs[i]=null;f();}evs=evs.filter(Boolean);
 if(mode==='play'){const u=left();apTo=u;hot+=((u>.7?(u-.7)/.3:0)-hot)*Math.min(1,d*5);if(u>.72&&boss.a==='i'&&boss.on&&T-boss.t>500){act(boss,'t');}}else{apTo=0;hot=0;}
 ap+=(apTo-ap)*Math.min(1,d*2.6);vel+=(velTo-vel)*Math.min(1,d*(velTo>vel?9:5));scroll+=(vel+5)*d;
 try{draw(d);}catch(e){console.error(e);off();}}
function off(){DEAD=true;D.body.classList.remove('ykl','ykp','ykr','yql','yqp','yqr');D.querySelectorAll('.ykst').forEach(e=>e.dataset.ykin?e.remove():e.classList.remove('ykst'));cv.remove();cancelAnimationFrame(raf);raf=0;}
function wake(){idle=40;last=0;if(!raf)raf=requestAnimationFrame(loop);}
function fit(){const b=cv.getBoundingClientRect();if(!b.width)return;const d=Math.min(2,window.devicePixelRatio||1),h=Math.round(b.height*d),w=Math.round(b.width*d);if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h;}K=h/HT;const v=w/K;if(Math.abs(v-VW)>1||!amb.length){VW=v;ambInit();}zx=VW*.4;}
if(window.ResizeObserver)new ResizeObserver(fit).observe(cv);else addEventListener('resize',fit);
function mount(el,m,l){el.prepend(cv);mode=m;lv=l;sky=SKY[l%SKY.length];evs=[];pt=[];hits=[];dragon=bird=paper=null;cutin=0;tint=0;red=0;slow=0;flash=0;dark=0;seal=0;zoom=zoomTo=1;hot=0;ap=0;reset();fit();wake();}
/* ---------- 遊戲狀態（各遊戲接法不同，在最下面） ---------- */
let left=()=>0,hp=()=>1;
const heroes=a=>{for(const k in H)act(H[k],a);};
/* ---------- 一題開始：往前追，妖怪跳出來擋路 ---------- */
function question(first,l,el){if(first){mount(el,'play',l);hpS=hp();for(const k in H){H[k].x=VW*.55;move(H[k],0,0,620+90*(k==='A'?1:k==='C'?2:0),0,eo);}vel=520;}
 else{evs=evs.filter(e=>e&&e.keep);for(const k in H){const h=H[k];if(h.x||h.y||h.md)move(h,0,0,220,40);act(h,'r');h.glow=0;}}
 heroes('r');velTo=540;FX.dash();dark=0;zoomTo=1;red=0;
 const w=first?420:260;boss.on=false;at(w,()=>{Object.assign(boss,{on:true,rot:0,rs:0,sc:1,al:1,x:-VW*.225-240,y:-60,fast:false});act(boss,'e');move(boss,0,0,330,130);FX.roar();});
 at(w+330,()=>{act(boss,'i');shake=9;FX.land();smoke(bx(),BY,9);add('ring',bx(),BY,0,0,.4,{r:9,R:190,e:.22,c:'rgba(255,240,210,.9)'});velTo=0;heroes('i');});}
function settle(){evs.forEach(e=>e&&e.f());evs=[];vel*=.2;velTo=0;for(const k in H){const h=H[k];h.md=0;h.x=h.y=0;}boss.on=true;boss.md=0;boss.x=boss.y=0;boss.rot=boss.rs=0;boss.al=boss.sc=1;}
function strike(h,big){const q=HERO[h.k],tx=()=>bx()+118-HERO[h.k].hx*VW-ap*14;act(h,'c');h.glow=.32;FX.dash();for(let i=0;i<7;i++)add('spark',hx(h)+rnd(-60,60),hy(h)-rnd(0,130),0,-rnd(90,260),rnd(.2,.4),{r:3,c:q.c});
 at(80,()=>{act(h,'a');move(h,tx(),0,230,150);if(q.k==='bird'){bird={t:T,d:270,x0:hx(h)-60,y0:hy(h)-90,x1:bx(),y1:by()-110};FX.bird();}});
 at(300,()=>{act(h,'s');FX.shing();});}
const cutHit=(q,x,y,R)=>{hits.push({k:'c',t:T-120,d:480,x:x+20,y:y,R:R||150,a:-2.25,sw:3.3,w:62,c:q.c,c2:q.c2,fl:false});};
function bang(x,y,q,n){flash=.34;flashC=q.c2;shake=15;if(!RM)slow=.075;FX.hit();act(boss,'h');boss.fast=false;burst(x,y,n,q.c,q.c2);add('ring',x,y,0,0,.42,{r:16,R:230,c:'#fff'});add('ring',x,y,0,0,.6,{r:10,R:310,c:q.c});c0.gl.forEach((s,i)=>add('gl',x,y,rnd(-330,330),rnd(-520,-220),1.1,{s,r:rnd(38,62),c:pk(['#ffe27a','#fff','#ffb52e']),gy:1150,top:1}));}
/* 妖怪被打飛 */
function fly(){act(boss,'h');boss.t-=120;move(boss,-VW*.225-300,-150,400,60,u=>u*u);boss.rs=-7;smoke(bx(),BY,7);}
/* ---------- 答對 ---------- */
function win(btn,combo){settle();const big=combo>0&&combo%3===0,k='BAC'[seq++%3],h=H[k],q=HERO[k];
 if(btn&&!RM){const a=btn.getBoundingClientRect(),b=cv.getBoundingClientRect(),d=D.createElement('i');d.className='ykq';d.style.cssText='left:'+(a.left+a.width/2)+'px;top:'+(a.top+a.height/2)+'px;--c:'+q.c+';--x:'+(b.left+hx(h)/VW*b.width-a.left-a.width/2)+'px;--y:'+(b.top+b.height*.7-a.top-a.height/2)+'px';D.body.append(d);setTimeout(()=>d.remove(),250);}
 zy=300;zx=VW*.36;
 if(big){cutin=T;FX.shing();FX.dragon();dark=.42;at(330,()=>{['A','B','C'].forEach((n,i)=>at(i*55,()=>{const o=H[n],z=HERO[n];act(o,'a');move(o,bx()+[60,120,180][i]-z.hx*VW-ap*14,0,190,130+i*30);at(190,()=>act(o,'s'));}));});
  dragon={t:T+300,d:1250};at(560,()=>{const x=bx()+4,y=by()-104;zoomTo=1.10;['A','B','C'].forEach((n,i)=>at(i*60,()=>{cutHit(HERO[n],x,y+i*12-12,140+i*22);FX.shing();}));bang(x,y,HERO.B,26);});
  at(740,()=>{shake=18;FX.hit();burst(bx(),by()-100,14,'#ffb52e','#fff3a8',1.3);fly();zoomTo=1;});at(900,()=>{dark=0;['A','B','C'].forEach(n=>{act(H[n],'b');move(H[n],0,0,260,60);});});at(1160,()=>heroes('r'));}
 else{strike(h);for(const n in H)if(n!==k)act(H[n],'c');
  if(q.k==='bolt')at(250,()=>{FX.bolt();for(let i=0;i<3;i++)hits.push({k:'b',t:T+i*50,d:300,x:bx()+(i-1)*46,y:by()-20,dx:rnd(-90,90),w:5,c:'#5ab8ff',s:i+seq*3});});
  if(q.k==='ice')at(260,()=>{FX.ice();tint=.55;tintC='ice';for(let i=0;i<12;i++)add('shard',bx()+rnd(-110,110),BY-rnd(0,40),rnd(-160,160),rnd(-420,-120),rnd(.5,.9),{r:rnd(9,20),c:pk(['#e8fbff','#8fdcff','#bfeaff']),gy:900});});
  at(320,()=>{const x=bx()+6,y=by()-100;zoomTo=1.09;cutHit(q,x,y,158);if(q.k==='bird')for(let i=0;i<16;i++)add('ember',x,y,rnd(-300,300),rnd(-360,120),rnd(.4,.9),{r:rnd(7,15),c:pk(['#ff5a10','#ffb52e','#ff8a1c'])});if(q.k==='bolt'){add('star',x,y,0,0,.32,{r:210,c:'#eafaff',w:0,kk:.09});add('star',x,y,0,0,.32,{r:120,c:'#8fdcff',w:0,a:.78,kk:.09});}bang(x,y,q,16);});
  at(470,()=>{fly();zoomTo=1;});at(560,()=>{act(h,'b');move(h,0,0,270,90);});at(830,()=>act(h,'r'));at(640,()=>{for(const n in H)if(n!==k)act(H[n],'r');velTo=420;});}}
/* ---------- 答錯、時間到 ---------- */
function lose(){settle();act(boss,'k');FX.roar();zy=300;zx=VW*.55;const d=HERO.B.hx*VW-BX()-128;
 at(130,()=>move(boss,d,0,170,46,u=>u*u));at(300,()=>{shake=20;red=1;if(!RM)slow=.07;FX.claw();FX.hit();const x=HERO.B.hx*VW,y=326;zoomTo=1.06;for(let i=0;i<3;i++)hits.push({k:'c',t:T+i*45,d:420,x:x+30+i*34,y:y-20+i*14,R:150,a:-2.5,sw:2.3,w:30,c:'#ff3a2a',c2:'#ffd0b0',fl:true});burst(x,y,12,'#ff5a3a','#ffd0a0');smoke(x,BY,8);
  ['B','A','C'].forEach((n,i)=>{const h=H[n];act(h,'h');h.t+=i*40;move(h,34+i*6,0,330,56-i*14,eo);});});
 at(640,()=>{zoomTo=1;move(boss,0,0,420,40);act(boss,'i');boss.fast=true;});at(1500,()=>{for(const n in H)move(H[n],0,0,500,0);});at(2300,()=>{['B','A','C'].forEach((n,i)=>at(i*160,()=>act(H[n],'i')));boss.fast=false;});
 const ta=()=>at(rnd(2300,3400),()=>{if(boss.a==='i'){act(boss,'t');at(640,()=>act(boss,'i'));}ta();});ta();}
/* ---------- 過關 ---------- */
function ending(el,p,l){mount(el,p?'win':'lose',l);boss.on=true;velTo=vel=0;zy=320;zx=VW*.4;
 if(p){{const d=sky===SKY[0]||sky===SKY[4];sky=Object.assign({},sky,{rain:0,d});}heroes('i');act(boss,'t');at(150,()=>{cutin=T;FX.dragon();dark=.4;});at(480,()=>{dragon={t:T,d:1350};['A','B','C'].forEach((n,i)=>at(i*90,()=>{const o=H[n],z=HERO[n];act(o,'a');move(o,bx()+[70,130,190][i]-z.hx*VW,0,200,150);at(200,()=>{act(o,'s');cutHit(z,bx(),by()-100+i*10,150+i*22);FX.shing();shake=12;act(boss,'h');burst(bx(),by()-100,10,z.c,z.c2);});}));});
  at(1150,()=>{flash=.8;flashC='#fff6d0';shake=20;FX.hit();dark=0;act(boss,'d');seal=T;bang(bx(),by()-100,HERO.B,22);act(boss,'d');['A','B','C'].forEach(n=>{act(H[n],'b');move(H[n],0,0,300,90);});at(320,()=>heroes('v'));});
  at(1900,()=>{const t0=T,s=()=>{const u=(T-t0)/520;boss.sc=Math.max(.02,1-io(u));boss.y=-140*io(u);boss.rs=10;if(u<1)at(12,s);else{boss.on=false;flash=.5;paper={x:bx(),y:240,s:1.25};FX.gong();burst(bx(),240,20,'#ffe27a','#fff');add('ring',bx(),240,0,0,.7,{r:14,R:260,c:'#ffe27a'});}};s();});
  const up=()=>{dawn=Math.min(1,dawn+.03);if(mode==='win'&&dawn<1)at(40,up);};at(1300,up);
  const f=()=>{if(mode!=='win')return;const x=rnd(VW*.06,VW*.96),y=rnd(60,190),c=pk(['#ff6a5a','#ffcf3a','#6fd0ff','#8ff08a','#d9a0ff','#fff']);for(let i=0;i<22;i++){const a=i/22*TAU,v=rnd(130,190);add('spark',x,y,cos(a)*v,sin(a)*v,rnd(.6,1.1),{r:4.5,c,gy:110});add('star',x,y,cos(a)*v*.5,sin(a)*v*.5,rnd(.6,1),{r:8,c:'#fff',gy:90});}dot(x,y,90,c,.8);FX.fw();if(fw++>14)return;at(rnd(420,900),f);};at(2300,f);
  const cf=()=>{if(mode!=='win'||RM)return;for(let i=0;i<3;i++)add('conf',rnd(0,VW),-10,rnd(-30,30),rnd(70,150),3.4,{r:rnd(5,9),c:pk(['#ff5a4a','#ffcf3a','#4fc0ff','#7fdc5a','#ff8fc8']),top:1});at(230,cf);};fw=0;at(2300,cf);
  for(const n in H){const j=()=>{if(mode!=='win')return;const o=H[n];if(o.a==='v'){move(o,0,0,420,RM?0:46+rr()*30);}at(rnd(620,1000),j);};at(2000+rnd(0,400),j);}}
 else{sky=SKY[2];dawn=0;boss.fast=true;['B','A','C'].forEach(n=>{act(H[n],'k');});dark=.12;const ta=()=>{if(mode!=='lose')return;act(boss,'t');FX.roar();at(900,()=>act(boss,'i'));at(2600,ta);};at(300,ta);}}
/* ---------- 進關：紙門 ---------- */
let DOOR=null;function door(small,big,cb){if(DOOR)return;const w=c0.w,d=D.createElement('div');d.className='ykd';d.style.cssText='--w1:'+w[0]+';--w2:'+w[1]+';--p1:'+w[2]+';--p2:'+w[3]+';--g:'+c0.g;const e=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
 d.innerHTML='<i class="d l"></i><i class="d r"></i><div class="c"><i class="ring"></i><img alt="" src="'+BASE+id+'.webp"><small>'+e(small)+'</small><b>'+e(big)+'</b><em>'+c0.n+' 出現了！</em></div>';D.body.append(d);DOOR=d;FX.door();FX.gong();let done=0;
 const go=()=>{if(done)return;done=1;try{cb();}finally{d.classList.add('o');FX.open();DOOR=null;setTimeout(()=>d.remove(),420);}};const t=setTimeout(go,1350);setTimeout(()=>{d.onclick=()=>{clearTimeout(t);go();};},380);}
/* ---------- 結算：星星、分數 ---------- */
function dress(b,s){const r=b.querySelector('.rstars');if(r){r.classList.add('yks');r.innerHTML=[0,1,2].map(i=>'<i class="'+(i<s?'on':'')+'" style="animation-delay:'+(1.45+i*.3)+'s">★</i>').join('');for(let i=0;i<s;i++)setTimeout(()=>tn(660+i*220,.2,'triangle',.09),1650+i*300);}
 const c=b.querySelector('.rscore');if(c&&!RM){const m=/^(\d+)( 分)$/.exec(c.textContent);if(m){const t=+m[1],t0=performance.now();(function f(n){const u=cl((n-t0-900)/900);c.textContent=Math.round(t*eo(u))+m[2];if(u<1&&c.isConnected)requestAnimationFrame(f);})(t0);}}}
function result(p,l,s,t,bx){const b=bx||$('resBox');if(!b)return;const o=D.createElement('div');o.className='ykw'+(p?'':' no');o.innerHTML='<div class="t" style="--dl:'+(p?1.2:.3)+'s">'+t+'</div>';b.prepend(o);D.body.classList.remove(CL[1]);D.body.classList.add(CL[0],CL[2]);ending(o,p,l);if(!bx)dress(b,s);}
D.body.dataset.yk=id;D.body.style.setProperty('--yk0',c0.sky[0]);D.body.style.setProperty('--yk1',c0.sky[1]);
const CL=id[0]==='m'?['ykl','ykp','ykr']:['yql','yqp','yqr'];
const live=()=>READY&&CSSOK&&!DEAD;
/* ========== 接到原本的遊戲：上學期三段的 10 個遊戲同一套程式 ========== */
if(id[0]==='m'){
 left=()=>G&&!G.locked&&G.left!=null?cl(1-G.left/G.sec):0;hp=()=>G?1-G.r/(G.n||10):1;
 const _n=nextFill;nextFill=function(){const c=G&&G.q;_n();if(!live()||!PLAYING||!G||!G.q||G.locked||G.q===c)return;try{const s=$('stage'),first=mode!=='play'||cv.parentNode!==s||G.qi===1;G.left=G.sec;dawn=.55*G.r/(G.n||10);D.body.classList.add('ykl','ykp');question(first,G.L,s);}catch(e){console.error(e);off();}};
 const _a=answerFill;answerFill=function(i){const w=G&&!G.locked&&mode==='play'&&live(),r=G&&G.r,b=w&&i>=0?D.querySelectorAll('#opts .opt')[i]||$('tapOk'):null;_a(i);if(!w||!G.locked)return;try{G.r>r?win(b,G.combo):lose();}catch(e){console.error(e);off();}};
 const _f=finish;finish=function(o){const l=G?G.L:0;_f(o);if(!live())return;try{const s={S:3,A:2,B:1}[o.grade]||0;result(s>0,l,s,s>0?'封印成功！':'妖怪逃走了…');}catch(e){console.error(e);off();}};
 const _s=show;show=function(i){_s(i);if(i!=='play')D.body.classList.remove('ykp');if(i!=='result')D.body.classList.remove('ykr');if(i!=='play'&&i!=='result')D.body.classList.remove('ykl');};
 const _m=setMode;setMode=function(i){if(!live()||RM||!USER||(GAS&&i>REC.lv.cleared))return _m(i);const t=String(LVS[i].t).split(/[・：:]/);door(t.length>1?t[0]:'第 '+(i+1)+' 關',t.length>1?t.slice(1).join('・'):t[0],()=>_m(i));};
 const _y=say;say=function(t){_y(String(t).replace(/考卷怪/g,'妖怪'));const b=$('say');if(b){b.classList.remove('new');void b.offsetWidth;b.classList.add('new');}};
}
/* ========== 二段的 13 個遊戲：每個都是不同的程式，所以不碰它們的程式，只看畫面變化（換題、答對、答錯、結算）來演 ========== */
else{
 const q=s=>s?D.querySelector(s):null,cnt=s=>D.querySelectorAll(s).length,txt=s=>{const e=q(s);return e?e.textContent.trim():'';},num=s=>{const m=/-?\d+/.exec(txt(s));return m?+m[0]:0;},
  vis=e=>!!e&&e.getClientRects().length>0,has=s=>D.querySelector(s)?1:0;
 /* on 有它才算在玩；st 舞台放哪（ins 放在誰前面）；k 換題看哪裡；y 答對的記號；n 答錯的記號；t 時間條；N 共幾題；auto 沒有換題畫面的玩法；sc 只看分數的玩法 */
 const arena={on:'#arena',st:'#arena .field',k:'.qcard .q',y:'.opt.ok',n:'#after .fb.bad',t:'#tm',nn:'#arena .hud'};
 const Q={
  q7a:[arena],q8a:[arena],
  q7b:[{on:'#v-play #enemy',st:'#v-play #stage',k:'#qa .qbox',y:'#qa .opt.ok',n:'#ex .explain',t:'#tbar i',N:5}],
  q7c:[{on:'#play .stage #mon',st:'#play .stage',k:'#qc',y:'#choices .right',n:'#play .teach,#choices .wrong',t:'#tbar',nn:'#prog'}],
  q7d:[{on:'#v-play #qcard',st:'#v-play #stage',k:'#qcard .qexp',y:'#qcard .opt.ok',n:'#fbBox .fb',t:'#tbar',N:10},{on:'#jst',st:'#v-play #stage',sc:'#score',w:'#jwhy.bad',t:'#tbar',N:20,auto:1},{on:'#v-play .mgrid',st:'#v-play .card .hero',yc:()=>cnt('.mbtn.done')/2,nc:()=>num('#score'),N:5,auto:1}],
  q7e:[{on:'#qCard',ins:'#qCard',k:'#qNo',y:'#opts .right',n:'#fb.bad.show,#fb.mid.show',nn:'#qNo'}],
  q8b:[{on:'#track',st:'#track',k:'.ask',y:'.opt.ok',n:'#fb.no',t:'#tm',N:10},{on:'#jn',st:'#stage .buddy-row',y:'#jn.ok',n:'#jn.no',t:'#tm',N:20,auto:1},{on:'#stage .match',st:'#stage .buddy-row',yc:()=>cnt('.tile.done')/2,nc:()=>num('#ms'),N:5,auto:1}],
  q8c:[{on:'#qc',st:'#play .stage',k:'#qc .qtxt',y:'#qc .opt.ok',n:'#why .why',t:'#tb i',N:10},{on:'#cl',st:'#play .stage',yc:()=>cnt('.mt.done')/2,n:'.mt.no',nn:'#dn',auto:1}],
  q8d:[{on:'#opts',st:()=>{const m=$('monster');return m&&m.parentElement;},k:'#playArea .expr',y:'#opts .right',n:'#fb .explain,#opts .wrong',t:'#ti',N:10},{on:'#jeq',st:()=>{const m=$('monster');return m&&m.parentElement;},sc:'#js',w:'#jf',t:'#ti',N:20,auto:1},{on:'#playArea .mrows',st:()=>{const m=$('monster');return m&&m.parentElement;},yc:()=>cnt('.mchip.done')/2,nc:()=>num('#mw'),N:5,auto:1}],
  q8e:[{on:'#vPlay #stage',st:'#vPlay #stage',k:'#vPlay .qline',y:'#fb .fb.ok,#opts .opt.ok',n:'#fb .fb.bad',t:'#tbar i',N:5}],
  q9a:[{on:'#opts',ins:'.play #sbox',k:'#qn',y:'#opts .right',n:'#fb:not([hidden])',t:'#tfill',nn:'#qn'}],
  q9b:[{on:'#s-play .mgrid',st:'#s-play #stage',yc:()=>cnt('.mc.done')/2,n:'.mc.bad',N:3,auto:1},{on:'#playBody .opts',st:'#s-play #stage',k:'#playBody .stem',y:'#playBody .opt.ok',n:'#explain.on,#playBody .opt.no',t:'#tfill',nn:'#qno'}],
  q9c:[{on:'#ops',st:'#pPlay .buddyRow',k:'#qn',y:'#ops .ok',n:'#ops .no,#whyBox .why',t:'#tbi',nn:'#qn'},{on:'#stmt',st:'#pPlay .buddyRow',sc:'#sc',w:'#tip',t:'#tbi',N:20,auto:1},{on:'#pPlay .mgrid',st:'#pPlay .buddyRow',yc:()=>cnt('#pPlay .mgrid .done')/2,n:'#pPlay .mgrid .err',N:5,auto:1}]
 }[id];
 /* 結算：box 結算那一塊；ok 有沒有過關 */
 const sg=b=>{const s=b.querySelector('.stamp');return s?s.textContent.trim():'';},R={q7a:['.card.result',b=>!b.querySelector('.passmsg.no')],q8a:['.card.result',b=>!b.querySelector('.passmsg.no')],q7b:['#v-res .res',b=>sg(b)!=='C'],q7c:['#result:not(.hidden) .inner',b=>/^[SAB]/.test(sg(b))],q7d:['#v-result .res',b=>sg(b)!=='C'],q7e:['#resTop',b=>!b.querySelector('.stamp.no')],q8b:['#stage .result',b=>sg(b)!=='C'&&!b.querySelector('.lvres.no')],q8c:['#result .card',b=>sg(b)!=='C'],q8d:['#resBox',b=>sg(b)!=='C'],q8e:['#vResult .res',b=>!b.querySelector('.msg.fail')],q9a:['.wincard',b=>!!b.querySelector('.medal')],q9b:['#resBox',b=>!b.querySelector('.stamp.gC')],q9c:['#pPlay .res',b=>/^[SAB]/.test(sg(b))]}[id];
 const BC=D.body.classList,bon=(...c)=>c.forEach(x=>BC.contains(x)||BC.add(x)),boff=(...c)=>c.forEach(x=>BC.contains(x)&&BC.remove(x));
 let M=null,S={},btn=null;
 D.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('button');if(b)btn=b;},true);
 left=()=>{if(!M||!M.t||S.d)return 0;const e=q(M.t);if(!e)return 0;const m=/scaleX\(([\d.]+)\)/.exec(e.style.transform||''),w=m?+m[1]*100:parseFloat(e.style.width);return isNaN(w)?0:cl(1-w/100);};
 hp=()=>{if(!M)return 1;let N=M.N;if(!N){const m=/\/\s*(\d+)/.exec(txt(M.nn));N=m?+m[1]:10;}return cl(1-(S.ok||0)/N);};
 const read=m=>{const o={k:m.k?txt(m.k):''};if(m.sc){o.s=num(m.sc);o.w=txt(m.w);return o;}o.n=m.nc?m.nc():has(m.n);o.y=m.yc?m.yc():(o.n?0:has(m.y));return o;};
 const lvl=()=>{if(id==='q7b'){const i=['小兵','光速','短除','魔王'].findIndex(x=>txt('#hud').includes(x));if(i>=0)return i;}const m=/第\s*(\d+)\s*關/.exec(txt(id==='q9a'?'.pt':'.playtop'));return m?+m[1]-1:Math.max(0,Q.indexOf(M));};
 function leave(){if(mode==='play'){mode='';M=null;boff(CL[1]);if(!BC.contains(CL[2]))boff(CL[0]);D.querySelectorAll('.ykst[data-ykin]').forEach(e=>e.remove());}}
 function scan(){if(DEAD||!live())return;
  const rb=q(R[0]);if(rb&&vis(rb)&&!rb.querySelector('.ykw')&&(id==='q9a'||rb.querySelector('.stamp'))){leave();const p=R[1](rb);result(p,0,p?3:0,p?'封印成功！':'妖怪逃走了…',rb);return;}
  if(rb&&vis(rb)&&rb.querySelector('.ykw'))return;
  if(BC.contains(CL[2])&&!(rb&&vis(rb))){boff(CL[0],CL[2]);mode='';}
  const m=Q.find(x=>vis(q(x.on)));if(!m){leave();return;}
  let h=m.ins?q('.ykst[data-ykin]'):typeof m.st==='function'?m.st():q(m.st);
  if(m.ins&&(!h||h.nextElementSibling!==q(m.ins))){if(h)h.remove();h=D.createElement('div');h.dataset.ykin='1';q(m.ins).before(h);}
  if(!h)return;if(!h.classList.contains('ykst'))h.classList.add('ykst');
  bon(CL[0],CL[1]);
  if(id==='q9c')D.querySelectorAll('#pPlay svg').forEach(e=>{if(!e.style.visibility&&e.textContent.replace(/\s/g,'')==='考卷')e.style.visibility='hidden';});
  const o=read(m),fresh=mode!=='play'||M!==m||(!cv.isConnected&&!m.k&&m.auto);
  if(cv.parentNode!==h&&!fresh){h.prepend(cv);fit();wake();}
  if(fresh){M=m;S=Object.assign(o,{ok:0,c:0,d:0});question(true,lvl(),h);return;}
  let ev=0;if(m.sc){if(o.s>S.s)ev=1;else if(o.w&&(o.w!==S.w||o.s<S.s))ev=-1;}else if(o.n>S.n)ev=-1;else if(o.y>S.y)ev=1;
  const nx=!m.auto&&!ev&&!o.y&&!o.n&&(o.k!==S.k||S.y||S.n);
  S.k=o.k;S.y=o.y;S.n=o.n;S.s=o.s;S.w=o.w;
  if(ev>0){S.ok++;S.c++;S.d=m.auto?0:1;const b=!m.auto&&m.y?q(m.y):btn;win(vis(b)?b:null,S.c);if(S.c>1)add('tx',VW*.53,100,0,-22,1.05,{s:S.c+' 連擊！',r:46,top:1,w:0});if(m.auto){const n=S.ok;at(980,()=>{if(mode==='play'&&M===m&&S.ok===n)question(false);});}}
  else if(ev<0){S.c=0;S.d=m.auto?0:1;lose();}
  else if(nx){S.d=0;question(false);}}
 new MutationObserver(()=>{if(DEAD)return;try{scan();}catch(e){console.error(e);off();}}).observe(D.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['class','hidden']});
 /* 進關的紙門：在計時開始以前。找不到原本的進關程式就不關門 */
 try{const F={q7a:['start',i=>[1,i]],q8a:['start',i=>[1,i]],q7b:['setMode',i=>[ME&&i&&i<4&&i<=REC.cleared,i]],q7c:0,q7d:['setMode',i=>[i&&i<=REC.lv.cleared,i]],q8c:['setMode',i=>[USER&&i&&i<=REC.lv.cleared,i]],q8d:['setMode',i=>[i&&i<=REC.lv.cleared,i]],q8e:['setMode',i=>[i&&(FREE||i<=REC.lv.cleared),i]],q9a:['openLevel',i=>[1,i]],q9b:['setMode',i=>[i&&i<=REC.lv.cleared,i]],q9c:['setMode',i=>[i&&i<=REC.lv.cleared,i]]}[id];
  if(F&&typeof window[F[0]]==='function'){const f0=window[F[0]];window[F[0]]=function(i){let a=null,nm='';try{const r=F[1](i);if(r[0]&&typeof i==='number'){const L=typeof LEVELS!=='undefined'?LEVELS:LV,x=L[i];nm=String(x&&(x.name||x.t||x.n||x.title)||'').replace(/^第.{1,3}關\s*/,'');a=nm;}}catch(e){}
   if(!a||!live()||RM)return f0.apply(this,arguments);const g0=arguments,me0=this;door('第 '+(i+1)+' 關',nm,()=>f0.apply(me0,g0));};}}catch(e){}
 window.__ykq={scan,get M(){return M;},get S(){return S;}};
}
window.__yk={cv,IM,live,win,lose,demo:(l,e)=>question(true,l,e),get s(){return {mode,VW,boss:boss.a,on:boss.on,p:pt.length,dragon:!!dragon,T};},adv(ms,d){d=d||.033;for(let i=Math.round(ms/1000/d);i>0;i--)step(d);cancelAnimationFrame(raf);raf=0;},size(w,h){cv.width=w;cv.height=h;K=h/HT;VW=w/K;zx=VW*.4;ambInit();}};
})();
