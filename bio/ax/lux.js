/* 阿米寶 華麗版畫面：只換「看到的樣子」，題目、計分、登入、存檔都用原本的程式 */
'use strict';
(function(){
const R2=window.RD&&RD.R2||null;
const A='ax/',RM=matchMedia('(prefers-reduced-motion: reduce)').matches,ic=(p,c)=>'<img class="'+(c||'ic3')+'" src="'+A+p+'.webp" alt="" decoding="async">';
const META={"a_body":[82.5,1216.2,603.8,522.5,51.3,99.3],"a_spr":[310.0,1255.0,96.2,60.0,57.1,150.0],"a_head":[116.2,705.0,623.8,595.0,49.0,96.6],"a_headh":[116.2,705.0,623.8,595.0,49.0,96.6],"a_headc":[116.2,705.0,623.8,595.0,49.0,96.6],"k_body":[701.2,878.8,210.0,463.8,54.2,98.4],"k_armL":[630.0,910.0,112.5,295.0,81.0,13.2],"k_armR":[885.0,910.0,112.5,295.0,18.0,13.2],"k_head":[675.0,643.8,253.8,256.2,55.2,95.6],"k_headc":[675.0,643.8,253.8,256.2,55.2,95.6],"m_body":[660.0,1092.5,338.8,556.2,39.0,98.4],"m_bodyc":[660.0,1092.5,338.8,556.2,39.0,98.4],"m_armL":[588.8,1341.2,107.5,138.8,85.8,64.3],"m_armR":[905.0,1347.5,107.5,145.0,23.5,64.3],"rack":[718.8,1448.8,380.0,480.0,49.8,99.8],"tubes":[[834.0,1530.0],[910.0,1466.0],[987.0,1482.0],[1064.0,1500.0]],"t0":[40.0,121.2,353.8,377.5,53.7,87.1],"t1":[350.0,93.8,371.2,381.2,51.2,87.7],"t2":[660.0,122.5,366.2,378.8,51.9,86.5],"t3":[331.2,462.5,147.5,157.5,46.6,87.3],"t4":[468.8,493.8,153.8,122.5,50.2,86.7],"t5":[623.8,475.0,123.8,158.8,47.1,78.7],"tag":[317.5,31.2,446.2,62.5],"vL":[-28.8,51.2,390.0,517.5,2.2,98.3],"vR":[752.5,-17.5,452.5,626.2,76.8,98.6],"vL2":[-27.5,570.0,187.5,338.8,4.0,97.4],"vR2":[1007.5,588.8,142.5,400.0,64.9,97.8],"bg":[-270,-40,1620,2000]};/*END*/
const ANC={"f0":{"hL":[0.316,0.879],"hR":[0.738,0.716],"waist":[0.5,0.862],"neck":[0.5,0.782],"head":[0.5,0.421],"face":[0.5,0.651],"mouth":[0.5,0.721]},"f1":{"hL":[0.315,0.85],"hR":[0.738,0.688],"waist":[0.5,0.862],"neck":[0.5,0.754],"head":[0.5,0.389],"face":[0.5,0.616],"mouth":[0.5,0.691]},"f2":{"hL":[0.351,0.848],"hR":[0.71,0.676],"waist":[0.5,0.827],"neck":[0.5,0.701],"head":[0.5,0.334],"face":[0.5,0.549],"mouth":[0.5,0.626]},"f3":{"hL":[0.344,0.81],"hR":[0.725,0.615],"waist":[0.5,0.803],"neck":[0.5,0.645],"head":[0.5,0.286],"face":[0.5,0.487],"mouth":[0.5,0.57]},"f4":{"hL":[0.337,0.768],"hR":[0.741,0.551],"waist":[0.5,0.771],"neck":[0.5,0.585],"head":[0.5,0.235],"face":[0.5,0.425],"mouth":[0.5,0.51]},"f5":{"hL":[0.326,0.726],"hR":[0.761,0.486],"waist":[0.5,0.736],"neck":[0.5,0.526],"head":[0.5,0.183],"face":[0.5,0.363],"mouth":[0.5,0.449]},"f6":{"hL":[0.318,0.693],"hR":[0.776,0.434],"waist":[0.5,0.708],"neck":[0.5,0.478],"head":[0.5,0.144],"face":[0.5,0.313],"mouth":[0.5,0.4]},"f7":{"hL":[0.312,0.675],"hR":[0.788,0.403],"waist":[0.5,0.692],"neck":[0.5,0.45],"head":[0.5,0.12],"face":[0.5,0.286],"mouth":[0.5,0.372]},"f8":{"hL":[0.314,0.664],"hR":[0.785,0.391],"waist":[0.5,0.688],"neck":[0.5,0.438],"head":[0.5,0.112],"face":[0.5,0.276],"mouth":[0.5,0.36]},"f9":{"hL":[0.314,0.663],"hR":[0.785,0.392],"waist":[0.5,0.692],"neck":[0.5,0.438],"head":[0.5,0.112],"face":[0.5,0.276],"mouth":[0.5,0.36]},"f10":{"hL":[0.31,0.696],"hR":[0.783,0.438],"waist":[0.5,0.729],"neck":[0.5,0.483],"head":[0.5,0.16],"face":[0.5,0.324],"mouth":[0.5,0.409]},"m0":{"hL":[0.316,0.879],"hR":[0.738,0.716],"waist":[0.5,0.862],"neck":[0.5,0.782],"head":[0.5,0.421],"face":[0.5,0.651],"mouth":[0.5,0.721]},"m1":{"hL":[0.315,0.85],"hR":[0.738,0.688],"waist":[0.5,0.862],"neck":[0.5,0.754],"head":[0.5,0.389],"face":[0.5,0.616],"mouth":[0.5,0.691]},"m2":{"hL":[0.351,0.848],"hR":[0.71,0.676],"waist":[0.5,0.827],"neck":[0.5,0.701],"head":[0.5,0.334],"face":[0.5,0.549],"mouth":[0.5,0.626]},"m3":{"hL":[0.344,0.81],"hR":[0.725,0.615],"waist":[0.5,0.803],"neck":[0.5,0.645],"head":[0.5,0.286],"face":[0.5,0.487],"mouth":[0.5,0.57]},"m4":{"hL":[0.337,0.768],"hR":[0.741,0.551],"waist":[0.5,0.771],"neck":[0.5,0.585],"head":[0.5,0.235],"face":[0.5,0.425],"mouth":[0.5,0.51]},"m5":{"hL":[0.326,0.726],"hR":[0.761,0.486],"waist":[0.5,0.736],"neck":[0.5,0.526],"head":[0.5,0.183],"face":[0.5,0.363],"mouth":[0.5,0.449]},"m6":{"hL":[0.318,0.693],"hR":[0.776,0.434],"waist":[0.5,0.708],"neck":[0.5,0.478],"head":[0.5,0.144],"face":[0.5,0.313],"mouth":[0.5,0.4]},"m7":{"hL":[0.302,0.677],"hR":[0.798,0.401],"waist":[0.5,0.693],"neck":[0.5,0.45],"head":[0.5,0.12],"face":[0.5,0.286],"mouth":[0.5,0.372]},"m8":{"hL":[0.298,0.666],"hR":[0.803,0.389],"waist":[0.5,0.689],"neck":[0.5,0.438],"head":[0.5,0.112],"face":[0.5,0.276],"mouth":[0.5,0.36]},"m9":{"hL":[0.293,0.667],"hR":[0.807,0.388],"waist":[0.5,0.693],"neck":[0.5,0.438],"head":[0.5,0.112],"face":[0.5,0.276],"mouth":[0.5,0.36]},"m10":{"hL":[0.297,0.696],"hR":[0.796,0.438],"waist":[0.5,0.729],"neck":[0.5,0.483],"head":[0.5,0.16],"face":[0.5,0.324],"mouth":[0.5,0.409]}};/*END2*/
/* ---------- 圖示：表情符號換成立體圖 ---------- */
PRIZES.forEach((p,i)=>{p.ic=i;p[1]=ic('i/'+i);});
AV_LOC.forEach((l,i)=>{l[1]=ic('l/'+i+'i');});AV_G[0][2]=ic('u/girl');AV_G[1][2]=ic('u/boy');
/* ---------- 精靈：立體身體＋亮亮的眼睛 ---------- */
const eye=(x,k,lx)=>'<g class="ey"><ellipse cx="'+x+'" cy="0" rx="'+5*k+'" ry="'+5.8*k+'" fill="#2a1a2e"/><ellipse cx="'+x+'" cy="'+1.9*k+'" rx="'+3.3*k+'" ry="'+2.9*k+'" fill="#7a4a6e" opacity=".75"/><circle cx="'+(x+(lx||1.5))+'" cy="'+-2.1*k+'" r="'+1.9*k+'" fill="#fff"/><circle cx="'+(x-1.7)+'" cy="'+2.4*k+'" r="'+.9*k+'" fill="#fff" opacity=".9"/></g>';
const chk='<ellipse cx="-16.5" cy="7.5" rx="4" ry="2.6" fill="#ff7d92" opacity=".6"/><ellipse cx="16.5" cy="7.5" rx="4" ry="2.6" fill="#ff7d92" opacity=".6"/>',ln=(d,w)=>'<path d="'+d+'" fill="none" stroke="#2a1a2e" stroke-width="'+(w||2.6)+'" stroke-linecap="round"/>';
Object.assign(FACES,{
 idle:chk+eye(-9.2,1)+eye(9.2,1)+'<path d="M-4.6 7.4 Q0 9 4.6 7.4 Q3.6 13.4 0 13.4 Q-3.6 13.4 -4.6 7.4Z" fill="#7a1f2e"/><path d="M-2.7 11.5 Q0 9.8 2.7 11.5 Q1.6 13.4 0 13.4 Q-1.6 13.4 -2.7 11.5Z" fill="#ff7a86"/>',
 happy:chk+ln('M-14 1.5 Q-9.2 -7 -4.4 1.5 M4.4 1.5 Q9.2 -7 14 1.5',3)+'<path d="M-7.5 5.6 Q0 8 7.5 5.6 Q6.2 16.4 0 16.4 Q-6.2 16.4 -7.5 5.6Z" fill="#7a1f2e"/><path d="M-4.4 13 Q0 9.6 4.4 13 Q2.8 16.4 0 16.4 Q-2.8 16.4 -4.4 13Z" fill="#ff7a86"/>',
 panic:'<circle cx="-9" cy="0" r="7" fill="#fff"/><circle cx="9" cy="0" r="7" fill="#fff"/><circle cx="-8" cy=".8" r="2.6" fill="#2a1a2e"/><circle cx="10" cy=".8" r="2.6" fill="#2a1a2e"/>'+ln('M-7 13.5 Q-3.6 9.4 0 13.5 Q3.6 17.4 7 13.5'),
 sad:chk+eye(-9.2,.9)+eye(9.2,.9)+ln('M-15 -7.5 L-6 -10 M15 -7.5 L6 -10',2.2)+ln('M-5.4 13.4 Q0 8 5.4 13.4')+'<path d="M-13.5 6 q3.8 8.5 0 10.6 q-4.6 -2.1 0 -10.6z" fill="#5cc8ff"/>'});
petSVG=function(i,id,mood){const p=PETS[i];return '<svg class="pet" '+(id?'id="'+id+'" ':'')+'viewBox="-2 -4 104 106" aria-hidden="true"><image href="'+(R2?RD.dir+'/p/':A+'p/')+GR+'_'+i+'.webp" x="-6" y="-8" width="112" height="112"/><g transform="translate('+p[1]+' '+p[2]+')"><g class="bface">'+FACES[mood||'idle']+'</g></g></svg>';};
THIEF='<div id="monster"><i class="m0"></i><i class="m1"></i></div>';
/* ---------- 寶寶：立體人物＋身上和身邊的獎品 ---------- */
const WR={4:['beanie',4.2],9:['cap',4.2],25:['grad',4.2],39:['crown',4.2],20:['phones',3.2],15:['scarf',3.2],16:['glasses',3.2],21:['medal',3.2]};
function layout(stage,n,av,lite){const wear={};for(let i=0;i<n;i++){const it=PRIZES[i];if(stage<=it[3])wear[it[2]]=i;}
  const o=[],a=ANC[av.g+stage],KH=stage<2?168:178,KW=KH*380/480,KX=150-KW/2,GY=192,KY=GY-(stage<2?.944:.932)*KH,px=q=>[KX+q[0]*KW,KY+q[1]*KH];
  const put=(src,cx,by,w,c,sh)=>o.push({src,x:cx-w/2,y:by-w,w,c,sh:sh!==false}),bg=(k,cx,by,w,c)=>{if(wear[k]!=null)put('i/'+wear[k],cx,by,w,c);};
  if(wear.sky!=null)o.push({src:'i/38',x:226,y:4,w:40,c:'fly'});
  bg('wed',222,130,36,'far');bg('land',wear.house!=null?108:62,wear.house!=null?142:166,wear.house!=null?32:60,'far');if(wear.house!=null){const h=wear.house===36;put('i/'+wear.house,h?68:62,h?178:170,h?90:74,'far');}
  bg('car',238,176,wear.car===13?54:wear.car===37?74:66,'side');bg('pet2',44,201,36,'pet');bg('pet',82,205,40,'pet');bg('ground',214,205,32,'side');
  const near=[];if(stage<3&&wear.waist!=null&&stage>0)near.push(1);if(stage<=3&&wear.feet!=null)near.push(5);near.forEach((i,j)=>put('i/'+i,108-j*22,206,20,'side'));
  const hr=(a.neck[1]-a.head[1])/1.9*KH,H=px(a.head),hc=[H[0],H[1]+hr],P=[];const w=(src,cx,cy,k,b)=>P.push({src,x:cx-k*hr/2,y:cy-k*hr/2,w:k*hr,b:b||0});
  if(wear.back!=null&&stage>=2){const c=px([.5,(a.neck[1]+a.waist[1])/2]);w('i/12',c[0],c[1]+hr*.1,2.6,1);}
  const nk=px(a.neck),hR=px(a.hR),hL=px(a.hL),wa=px(a.waist);
  if(wear.neck!=null)w('w/'+WR[wear.neck][0],nk[0],nk[1]+(wear.neck===21?hr*.22:hr*.05),wear.neck===21?2.7:3.1);
  if(wear.side!=null&&stage>=2)w('i/11',wa[0]+hr*.95,wa[1]+hr*.1,.95);
  if(wear.wrist!=null)w('i/17',hL[0]-hr*.02,hL[1]-hr*.30,.62);
  if(wear.face!=null&&stage<10)w('w/glasses',hc[0],hc[1],3.2);
  if(wear.ears!=null)w('w/phones',hc[0],hc[1],3.3);
  if(wear.head!=null){const q=WR[wear.head];w('w/'+q[0],hc[0],hc[1]-hr*({4:.24,9:.30,25:.20}[wear.head]||.04),q[1]*(wear.head===39?1:1.04));}
  if(wear.mouth!=null){const m=px(a.mouth);w('i/0',m[0],m[1],.85);}
  if(wear.handL!=null)w('i/'+wear.handL,hL[0]-hr*.30,hL[1]+hr*.12,wear.handL===22?2.1:wear.handL===31?.95:1.25);
  if(wear.handR!=null)w('i/'+wear.handR,hR[0]+hr*.35,hR[1]-hr*.35,wear.handR===28||wear.handR===24?1.35:1.1);
  return {o,P,k:{src:'k/'+av.g+stage+'_'+av.sk,x:KX,y:KY,w:KW,h:KH},gy:GY,blink:stage<10};}
const im=(q,h)=>'<image href="'+A+q.src+'.webp" x="'+q.x.toFixed(1)+'" y="'+q.y.toFixed(1)+'" width="'+q.w.toFixed(1)+'" height="'+(q.h||q.w).toFixed(1)+'"/>';
let sid=0;
babySVG=function(stage,n,cls,av){av=avOf(av)||(REC&&avOf(REC.av))||AV_DEF;const L=layout(stage,n,av),id='sk'+(++sid);
  return '<svg class="baby '+(cls||'')+'" viewBox="'+(cls==='cp'?'62 14 176 190':'0 0 300 214')+'" role="img" aria-label="'+ageName(stage,av.g)+'"><defs><linearGradient id="'+id+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#58b9f5"/><stop offset=".5" stop-color="#c9eeff"/></linearGradient></defs><rect width="300" height="214" fill="url(#'+id+')"/><image href="'+A+'l/'+av.loc+'.webp" x="-20" y="-25" width="340" height="340"/>'
   +L.o.map(q=>(q.sh?'<ellipse cx="'+(q.x+q.w/2)+'" cy="'+(q.y+q.w*.97)+'" rx="'+q.w*.42+'" ry="'+q.w*.08+'" fill="#24401a" opacity=".22"/>':'')+im(q)).join('')
   +'<ellipse cx="150" cy="'+(L.gy)+'" rx="42" ry="7" fill="#24401a" opacity=".28"/><g class="bod">'+L.P.filter(q=>q.b).map(q=>im(q)).join('')+im(L.k)+L.P.filter(q=>!q.b).map(q=>im(q)).join('')+'</g></svg>';};
/* 主畫面大場景（HTML 圖層，動作比較順） */
const pc=(v,t)=>(v/t*100).toFixed(2)+'%';
function heroHTML(b,av){const L=layout(b.stage,b.n,av),W=300,Hh=300,dy=86;
  const g=(q,c,ex)=>'<img class="'+(c||'')+'" src="'+A+q.src+'.webp" alt="" decoding="async" style="left:'+pc(q.x,W)+';top:'+pc(q.y+dy,Hh)+';width:'+pc(q.w,W)+(ex||'')+'">';
  return '<div class="wd l'+av.loc+'" id="wd"><div class="sun"></div><img class="cl c1" src="'+A+'cloud.webp" alt=""><img class="cl c2" src="'+A+'cloud.webp" alt=""><img class="cl c3" src="'+A+'cloud.webp" alt=""><div class="wdi"><img class="land" src="'+A+'l/'+av.loc+'.webp" alt="">'
  +L.o.map((q,i)=>(q.sh?'<i class="sd" style="left:'+pc(q.x+q.w*.08,W)+';top:'+pc(q.y+q.w*.89+dy,Hh)+';width:'+pc(q.w*.84,W)+'"></i>':'')+g(q,'it '+q.c,';animation-delay:'+(.75+i*.09)+'s')).join('')
  +'<i class="sd big" style="left:34%;top:'+pc(L.gy-8+dy,Hh)+';width:32%"></i><button class="kd" id="kd" aria-label="摸摸寶寶" style="left:'+pc(L.k.x,W)+';top:'+pc(L.k.y+dy,Hh)+';width:'+pc(L.k.w,W)+';height:'+pc(L.k.h,Hh)+'"><span class="kb2">'
  +(()=>{const q2=q=>'<img class="wr" src="'+A+q.src+'.webp" alt="" style="left:'+pc(q.x-L.k.x,L.k.w)+';top:'+pc(q.y-L.k.y,L.k.h)+';width:'+pc(q.w,L.k.w)+'">';return L.P.filter(q=>q.b).map(q2).join('')+'<img class="k0" src="'+A+L.k.src+'.webp" alt="'+ageName(b.stage,av.g)+'">'+(L.blink?'<img class="k1" src="'+A+L.k.src+'b.webp" alt="">':'')+L.P.filter(q=>!q.b).map(q2).join('');})()
  +'</span></button></div></div>';}
/* ---------- 小特效：亮片、泡泡、葉子 ---------- */
let fx=[],fxOn=false,FC,FX;const FI={};['leaf0','leaf1','f0','f1','f2','f3','f4','bub'].forEach(n=>{const i=new Image();i.src=A+'s/'+n+'.webp';FI[n]=i;});
function fxLoop(){FX.setTransform(1,0,0,1,0,0);FX.clearRect(0,0,FC.width,FC.height);const d=FC.width/innerWidth;fx=fx.filter(p=>(p.t+=1/60)<p.l);fx.forEach(p=>{if(p.t<0)return;p.vy+=p.g/60;p.vx*=p.dr;p.vy*=p.dr;p.x+=p.vx/60;p.y+=p.vy/60;p.a+=p.va/60;const u=p.t/p.l,o=Math.min(1,(1-u)*3),s=p.s*Math.min(1,p.t*9);FX.setTransform(d*Math.cos(p.a),d*Math.sin(p.a),-d*Math.sin(p.a),d*Math.cos(p.a),p.x*d,p.y*d);FX.globalAlpha=o;if(p.k==='star'){FX.fillStyle=p.c;FX.beginPath();for(let i=0;i<8;i++){const r=i%2?s*.2:s*.62,q=i*Math.PI/4;FX.lineTo(Math.cos(q)*r,Math.sin(q)*r);}FX.fill();}else if(p.k==='heart'){FX.drawImage(FI.heart,-s/2,-s/2,s,s);}else if(FI[p.k].naturalWidth){const h=s*FI[p.k].naturalHeight/FI[p.k].naturalWidth;FX.drawImage(FI[p.k],-s/2,-h/2,s,h);}});FX.globalAlpha=1;if(fx.length)requestAnimationFrame(fxLoop);else{fxOn=false;FX.setTransform(1,0,0,1,0,0);FX.clearRect(0,0,FC.width,FC.height);}}
FI.heart=new Image();FI.heart.src=A+'u/heart.webp';
function burst(x,y,n,kinds,o){if(RM)return;o=o||{};if(!FC){FC=document.createElement('canvas');FC.id='fx';document.body.appendChild(FC);FX=FC.getContext('2d');}const d=Math.min(2,devicePixelRatio||1);if(FC.width!==Math.round(innerWidth*d)||FC.height!==Math.round(innerHeight*d)){FC.width=innerWidth*d;FC.height=innerHeight*d;}
  const C=['#ffe14d','#fff','#ff9ecb','#8ff0e0','#c7ff7a'];for(let i=0;i<n&&fx.length<170;i++){const a=o.up?-Math.PI/2+(Math.random()-.5)*1.5:Math.random()*6.283,v=(o.v||420)*(.35+Math.random()*.75);fx.push({x:x+(Math.random()-.5)*(o.w||20),y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,g:o.g==null?620:o.g,dr:o.dr||.975,a:Math.random()*6,va:(Math.random()-.5)*8,s:(o.s||22)*(.6+Math.random()*.8),l:(o.l||1.3)*(.7+Math.random()*.5),t:-Math.random()*(o.sp||0),k:pick(kinds),c:pick(C)});}if(!fxOn&&fx.length){fxOn=true;requestAnimationFrame(fxLoop);}}
const mid=e=>{const r=e.getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2,r.width];};
confetti=function(n){const x=innerWidth/2,y=innerHeight*.36;burst(x,y,Math.min(90,n),['leaf0','leaf1','star','f0','f1','f2','star','bub'],{v:680,s:26,l:1.9,g:520,w:120});};
/* 按鈕：按下去有光點 */
document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('.btn,.opt,.node,.go,.lv,nav button,.accw button');if(b&&!b.disabled)burst(e.clientX,e.clientY,7,['star'],{v:210,s:15,l:.55,g:0});},{passive:true});
/* ---------- 開場大場景：和動畫最後一格同一個畫面 ---------- */
const box=n=>{const m=META[n];return 'left:'+m[0]+'px;top:'+m[1]+'px;width:'+m[2]+'px;height:'+m[3]+'px;'+(m.length>4?'transform-origin:'+m[4]+'% '+m[5]+'%':'');};
const g=(n,c)=>'<img class="y '+(c||'')+' '+n+'" src="'+A+'s/'+n+'.webp" alt="" style="'+box(n)+'">';
const T=document.createElement('div');T.id='ttl';T.innerHTML='<div class="bk"></div><div id="stg">'+g('bg')+'<div class="rays2"></div>'+g('vL2','vn')+g('vR2','vn')+g('vL','vn')+g('vR','vn')
 +'<i class="sh" style="left:120px;top:1668px;width:560px"></i><i class="sh" style="left:660px;top:1594px;width:270px"></i>'
 +'<div class="ch chK" data-w="K"><div class="in">'+g('k_armL')+g('k_armR')+g('k_body')+'<div class="hd">'+g('k_head')+g('k_headc','cl2')+'</div></div></div>'
 +'<div class="ch chM" data-w="M"><div class="in">'+g('m_armL')+g('m_armR')+g('m_body')+g('m_bodyc','cl2')+'</div></div>'
 +'<div class="ch chA" data-w="A"><div class="in">'+g('a_body')+'<div class="hd">'+g('a_head')+g('a_headh','cl2')+'</div>'+g('a_spr')+'</div></div>'
 +'<div class="ch chR" data-w="R">'+g('rack')+'</div><div id="fo"></div>'+[0,1,2].map(i=>g('t'+i,'tt')).join('')+[3,4,5].map(i=>g('t'+i,'tt2')).join('')+g('tag','tg')
 +'<button class="hit" data-w="K" aria-label="人體模型" style="left:690px;top:650px;width:240px;height:460px"></button><button class="hit" data-w="A" aria-label="阿米寶" style="left:120px;top:720px;width:560px;height:980px"></button><button class="hit" data-w="M" aria-label="珍珠奶茶" style="left:670px;top:1110px;width:320px;height:380px"></button><button class="hit" data-w="R" aria-label="試管" style="left:720px;top:1500px;width:360px;height:400px"></button></div>'
 +'<div class="cta"><button class="go" id="goIntro" type="button"><b>開始探險</b><span>先看 10 秒開場動畫</span></button><button class="no" id="noIntro" type="button">不看動畫，直接進遊戲</button></div>'
 +'<div class="mv" id="mv"><video id="mvV" playsinline preload="auto"></video><button id="mvS" type="button">聲音：開</button><button id="mvK" type="button">跳過 ›</button></div>';
document.body.prepend(T);const root=document.documentElement,mv=T.querySelector('#mv'),V=T.querySelector('#mvV'),stg=T.querySelector('#stg'),login=$('login');
let mode='start';
function fit(){const w=innerWidth,h=T.clientHeight||innerHeight,wide=w>=900;let k,x,y;
  if(mode==='start'||mode==='mv'){k=Math.min(w/1080,h/1920);x=(w-1080*k)/2;y=(h-1920*k)/2;}
  else if(wide){k=Math.min(h/1920,.5);const col=Math.min(1120,w-40);x=(w-col)/2+20;y=(h-1920*k)/2;}
  else{k=Math.min(w/1080*.86,h*.60/1500);x=(w-1080*k)/2;y=Math.max(0,26-20*k);root.style.setProperty('--sheet',Math.round(y+1500*k)+'px');}
  stg.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+k.toFixed(4)+')';T.dataset.k=k;}
addEventListener('resize',fit);
function setMode2(m){mode=m;T.dataset.m=m;root.classList.toggle('ttl-on',m!=='off');root.classList.toggle('ttl-lock',m==='start'||m==='mv');T.hidden=m==='off';if(m!=='off')fit();}
/* 試管泡泡 */
const FO=T.querySelector('#fo');FO.innerHTML=META.tubes.map(([x,y],i)=>Array.from({length:5},(_,j)=>'<i style="left:'+(x-24+((j*37+i*19)%22-11))+'px;top:'+(y-34)+'px;background-image:url('+A+'s/f'+[3,2,1,0][i]+'.webp);animation-delay:'+(-(j*.62+i*.37)).toFixed(2)+'s;--dx:'+((j*53+i*31)%90-45)+'px;width:'+(26+(j*17+i*7)%22)+'px;height:'+(26+(j*17+i*7)%22)+'px"></i>').join('')).join('');
const poke=w=>{const e=T.querySelector('.ch[data-w="'+w+'"]');if(!e)return;e.classList.remove('hop');void e.offsetWidth;e.classList.add('hop');clearTimeout(e._t);e._t=setTimeout(()=>e.classList.remove('hop'),900);const [x,y]=mid(T.querySelector('.hit[data-w="'+w+'"]')),R_=w==='R';burst(x,y,R_?26:12,R_?['f0','f1','f2','f3','f4','bub']:['heart','star','leaf0','star'],{v:R_?560:330,up:R_,s:R_?26:24,l:1.2});if(AC||w)try{(R_?SFX.combo:SFX.ok)();}catch(e2){}};
T.querySelectorAll('.hit').forEach(b=>b.onclick=()=>poke(b.dataset.w));
/* 動畫 */
let after=null,vt,mvDone=true;const mvEnd=()=>{if(mvDone)return;mvDone=true;clearTimeout(vt);try{V.pause();}catch(e){}go();};
const vWait=()=>{clearTimeout(vt);vt=setTimeout(mvEnd,6000);},vSnd=on=>{V.muted=!on;$('mvS').textContent=on?'聲音：開':'聲音：關';};
function go(){try{localStorage.setItem('amyDay',new Date().toDateString());}catch(e){}T.classList.add('done');setMode2('login');const f=after;after=null;if(f)f();setTimeout(()=>{mv.classList.remove('on');T.classList.remove('done');},420);if(SOUND)bgmPlay();}
$('goIntro').onclick=()=>{if(!V.src)V.src='intro.mp4';mvDone=false;setMode2('mv');bgmStop();vSnd(SOUND);try{V.currentTime=0;}catch(e){}mv.classList.add('on');vWait();const p=V.play();if(p&&p.catch)p.catch(()=>{if(!V.muted){vSnd(false);V.play().catch(mvEnd);}else mvEnd();});};
$('noIntro').onclick=()=>{go();};
V.addEventListener('playing',()=>clearTimeout(vt));V.addEventListener('waiting',()=>{if(!mvDone)vWait();});V.addEventListener('ended',mvEnd);V.addEventListener('error',()=>{if(!mvDone)mvEnd();});
$('mvS').onclick=e=>{e.stopPropagation();vSnd(V.muted);};$('mvK').onclick=e=>{e.stopPropagation();mvEnd();};
const bgm0=bgmPlay;bgmPlay=function(){if(mode==='mv')return;bgm0();};
/* ---------- 換場 ---------- */
const show0=show;show=function(id){const was=document.body.dataset.sec;show0(id);document.body.dataset.sec=id;if(mode!=='start'&&mode!=='mv')setMode2(id==='login'?'login':'off');if(was&&was!==id&&!RM&&(id==='map'||id==='play'||id==='result')){const c=document.createElement('div');c.className='wipe';document.body.appendChild(c);setTimeout(()=>c.remove(),900);}};
/* ---------- 登入 ---------- */
goLogin=function(msg){show('login');renderGrade();$('parade').innerHTML='';accGame.mountLogin($('accBox'),{grade:GR,onEnter:()=>$('goBtn').click()});$('loginErr').textContent=msg||'';};
/* ---------- 主畫面 ---------- */
const SAY=[['咿呀～','抱抱！','我想喝奶奶'],['我會爬了！','咯咯咯！','呀呼！'],['我會走路了！','看我看我！'],['今天要玩什麼？','我最喜歡你了！'],['一起去上學！','今天也要加油！'],['段考我不怕！','再來一題！'],['目標滿分！','我記得這一題！'],['大學好好玩！','讀書也很好玩！'],['上班去囉！','我領薪水了！'],['回家吃飯囉！','謝謝你陪我長大'],['這一生，真精彩！','有你真好']];
babyNext=function(b){if(b.n>=NP){const left=PSTEP-b.pts%PSTEP;return '<div class="nx2"><span class="nxi">'+ic('u/star','')+'</span><div><small>寶寶走完精彩的一生了！</small><b>人生勳章 '+b.extra+' 顆</b><span class="pg"><i style="width:'+Math.round((PSTEP-left)/PSTEP*100)+'%"></i></span></div><em>還差<strong>'+left+' 分</strong></em></div>';}
  const p=PRIZES[b.n],left=(b.n+1)*PSTEP-b.pts,f=(b.pts-b.n*PSTEP)/PSTEP,up=Math.floor((b.n+1)/PER)>b.stage&&b.stage<AGES.length-1;
  return '<div class="nx2"><span class="nxi">'+p[1]+'</span><div><small>'+(up?'領到就長大成「'+ageName(b.stage+1,myG())+'」':'下一個獎品')+'</small><b>'+p[0]+'</b><span class="pg"><i style="width:'+Math.max(4,Math.round(f*100))+'%"></i></span></div><em>還差<strong>'+left+' 分</strong></em></div>';};
babyShelf=function(b){let h='';for(let q=0;q*PER<NP;q++)h+='<div class="bsh"><span class="bsl">'+ageName(q,myG())+'</span><div class="bs4">'+PRIZES.slice(q*PER,q*PER+PER).map((p,j)=>{const i=q*PER+j,on=i<b.n;return '<span class="bit'+(on?' on':i===b.n?' nx':'')+'">'+p[1]+'<b>'+(on||i<b.n+3?p[0]:'？？？')+'</b></span>';}).join('')+'</div></div>';return h;};
renderBaby=function(){const b=babyNow(),av=avOf(REC.av)||AV_DEF,bx=$('babyBox'),st=due(),c=REC.lv.cleared;
  bx.innerHTML=heroHTML(b,av)+'<div class="say2" id="say2">'+(st.length?'有 '+st.length+' 題快忘了，先搶救精靈！':c>=NL?'七關全破！把精靈都練到神級吧！':c===0&&!REC.rounds?'從第 1 關開始，陪我長大！':'下一關「'+LVS[c][0]+'」，衝！')+'</div><div class="pls"><span>'+ageName(b.stage,av.g)+'</span><span>'+ic('u/gift')+b.n+' / '+NP+'</span><span>'+ic('u/sprout')+b.pts+' 分</span></div>'+babyNext(b)
   +'<div class="mbtn"><button class="mb" id="shelfBtn">'+ic('u/gift')+'獎品櫃</button><button class="mb" id="dexGo">'+ic('u/dna')+'精靈圖鑑</button><button class="mb" id="ruleBtn">'+ic('u/magn')+'怎麼長大</button></div><div class="bshelf" id="bshelf" hidden>'+babyShelf(b)+'</div><div class="rule" id="rule" hidden><b>'+EXAM+'前拿到 '+NP*PSTEP+' 分，寶寶就走完一生、變成人生贏家！</b><br>答對新的題目 +1 分<br>隔天還記得 +2 分<br>第一次過關 +5 分<br>打倒段考魔王 +10 分</div>';
  const tg=(a,b2)=>{$(a).onclick=()=>{const s=$(b2);s.hidden=!s.hidden;$(a).classList.toggle('on',!s.hidden);if(!s.hidden)s.scrollIntoView({block:'nearest',behavior:'smooth'});};};tg('shelfBtn','bshelf');tg('ruleBtn','rule');$('dexGo').onclick=()=>$('dexH').scrollIntoView({behavior:'smooth',block:'start'});
  let j=0;$('kd').onclick=()=>{const k=$('kd');k.classList.remove('hop');void k.offsetWidth;k.classList.add('hop');clearTimeout(k._t);k._t=setTimeout(()=>k.classList.remove('hop'),1000);const [x,y]=mid(k);burst(x,y,14,['heart','star','heart'],{v:300,up:true,s:24,g:260});SFX.ok();const l=SAY[b.stage];$('say2').textContent=l[j++%l.length];$('say2').classList.remove('in2');void $('say2').offsetWidth;$('say2').classList.add('in2');};};
let first=true;
goMap=function(){if(!USER)return goLogin();if(!REC)loadRec();if(!avOf(REC.av))return goChoose();refreshSt();show('map');const bn=babyNews();renderBaby();$('map').classList.toggle('grand',first);first=false;
  if(bn&&bn.items&&mode==='off'){celebrate(bn);}else if(bn&&bn.items)after2=()=>celebrate(bn);
  const c=REC.lv.cleared,st=due(),wq=wrongQs(),bl=!GAS||c>=2,X=[22,66,76,34,20,64,76];
  $('levels').innerHTML=(GAS?'':'<div class="small tst">預覽版：七關都可以直接玩（正式版拿到 2 顆星才開下一關）</div>')
   +(wq.length?'<button class="bar2" id="wbBtn">'+ic('u/book')+'<div><b>我的錯題本</b><span>'+wq.length+' 題還沒記牢</span></div><em>練 '+Math.min(10,wq.length)+' 題</em></button>':'')
   +'<div class="path"><svg class="vine" viewBox="0 0 100 '+(NL*36+34)+'" preserveAspectRatio="none" aria-hidden="true">'+(()=>{let d='';const P=X.map((x,i)=>[x,i*36+18]).concat([[50,NL*36+18]]);P.forEach((p,i)=>{if(!i)d+='M'+p[0]+' '+p[1];else{const q=P[i-1];d+=' C'+q[0]+' '+(q[1]+20)+' '+p[0]+' '+(p[1]-20)+' '+p[0]+' '+p[1];}});return '<path class="v0" d="'+d+'"/><path class="v1" d="'+d+'"/><path class="v2" d="'+d+'"/>';})()+'</svg>'
   +LVS.map((l,i)=>{const lock=GAS&&i>c,b=REC.lv.best[i],m=memo(i),n=ALL[i].length,cur=i===Math.min(c,NL-1)&&c<NL;return '<button class="node'+(lock?' lk':'')+(cur?' cur':'')+(X[i]>50?' rt':'')+'" data-i="'+i+'"'+(lock?' disabled':'')+' style="--x:'+X[i]+'%;--c:'+l[2]+';--p:'+Math.round(m/n*100)+'"><span class="orb"><span class="gl"></span>'+petSVG(i*3+(i%3),null,b>=2?'happy':'idle')+(lock?'<span class="lkk">'+ic('u/lock','')+'</span>':'')+'</span><span class="nt"><small>第 '+(i+1)+' 關・'+l[1]+'</small><b>'+l[0]+'</b><span class="sts">'+[0,1,2].map(k=>'<i class="'+(k<b?'on':'')+'"></i>').join('')+'<u>抱回家 '+m+'/'+n+'</u></span></span></button>';}).join('')
   +'<button class="node boss'+(bl?'':' lk')+'" id="bossBtn"'+(bl?'':' disabled')+' style="--x:50%"><span class="orb"><img src="'+A+'m_boss.webp" alt=""></span><span class="nt"><small>'+(bl?'20 題混合模擬考':'通過 2 關後解鎖')+'</small><b>段考魔王</b><span class="sts"><u>'+(bl?(REC.boss?'最高預估 '+REC.boss+' 分':'算出你的預估分數'):'還在睡覺')+'</u></span></span></button></div>';
  $('levels').querySelectorAll('.node,.bar2').forEach(b=>b.onclick=()=>b.id==='bossBtn'?startBoss():b.id==='wbBtn'?startWrong():setMode(+b.dataset.i));
  const rb=$('revBtn');rb.hidden=!st.length;rb.style.display=st.length?'':'none';rb.innerHTML=ic('u/siren')+'搶救快忘記的精靈（'+Math.min(5,st.length)+' 題）';rb.onclick=()=>startFill(-1);
  const db=$('dayBtn');db.style.display=GAS?'none':'';db.onclick=()=>{DAYOFF++;lsSet('zbDayOff',DAYOFF);goMap();toast('已經是「隔天」了，看看哪些題目要搶救');};
  $('dexN').textContent=REC.st.filter(x=>x).length+' / '+N+' 隻';
  $('dex').innerHTML=TYPES.map((t,i)=>{const s=REC.st[i];return '<div class="slot r'+s+'"><span class="jar">'+petSVG(i,null,s>3?'happy':'idle')+'</span><b>'+(s?PETS[i][0]:'？？？')+'</b><small>'+t[0]+'</small><span class="r">'+RARE[s]+'</span></div>';}).join('');
  $('bcount').textContent=REC.badges.length+' / '+BADGES.length;$('bwall').innerHTML=BADGES.map(b=>'<div class="bdg '+(REC.badges.includes(b.id)?'':'off')+'" title="'+b.d+'">'+ic('b/'+b.id,'ic')+b.n+'</div>').join('');
  if(io){io.disconnect();$('levels').querySelectorAll('.node').forEach(e=>io.observe(e));}if(mode==='off')flushBadges();};
let after2=null;const io=window.IntersectionObserver&&!RM?new IntersectionObserver(l=>l.forEach(e=>{if(e.isIntersecting){e.target.classList.add('seen');io.unobserve(e.target);}}),{rootMargin:'0px 0px -8% 0px'}):null;if(!io)root.classList.add('noio');
/* 領獎品、長大：大場面 */
function celebrate(bn){const o=document.createElement('div');o.className='ov on cel';const av=avOf(REC.av)||AV_DEF;o.innerHTML='<div class="bpop"><div class="rays"></div><div class="nb">'+(bn.grew?'寶寶長大了！':'領到獎品！')+'</div>'+(bn.grew?'<div class="grow"><img class="g0" src="'+A+'k/'+av.g+bn.from+'_'+av.sk+'.webp" alt=""><img class="g1" src="'+A+'k/'+av.g+bn.stage+'_'+av.sk+'.webp" alt=""></div><div class="bn">'+ageName(bn.stage,av.g)+'</div>':'')+(bn.items.length?'<div class="gifts">'+bn.items.slice(-6).map((p,i)=>'<span style="animation-delay:'+(.25+i*.14)+'s">'+p[1]+'<b>'+p[0]+'</b></span>').join('')+'</div>':'')+'<button class="btn big red">太棒了！</button></div>';document.body.appendChild(o);SFX.badge();setTimeout(()=>confetti(90),200);o.querySelector('.btn').onclick=()=>{o.remove();flushBadges();};}
flushBadges=function(){if(PLAYING||document.querySelector('.cel')||$('bov').classList.contains('on')||!BQ.length)return;const b=BADGES.find(x=>x.id===BQ.shift());if(!b)return flushBadges();$('bIc').innerHTML=ic('b/'+b.id,'');$('bNm').textContent=b.n;$('bDs').textContent=b.d;$('bov').classList.add('on');SFX.badge();confetti(80);};
$('bOk').onclick=()=>{$('bov').classList.remove('on');setTimeout(flushBadges,200);};
/* ---------- 選寶寶：背景跟著出生地換 ---------- */
const rc0=renderChoose;renderChoose=function(){rc0();const l=AVT.loc>=0?AVT.loc:0;$('choose').dataset.l=l;$('chOk').classList.toggle('rdy',!$('chOk').disabled);};
/* ---------- 答題舞台 ---------- */
const st0=$('stage');st0.insertAdjacentHTML('afterbegin','<div class="amy"><img class="a0" src="'+A+'a0.webp" alt=""><img class="a1" src="'+A+'a1.webp" alt=""></div>');
const nf0=nextFill;nextFill=function(){nf0();if(PLAYING&&$('play').classList.contains('on')&&G){st0.dataset.mood='idle';st0.classList.toggle('bossy',!!G.boss);$('runner').classList.add('come');}};
const face0=face;face=function(id,m,an){face0(id,m,an);if(id==='pb'&&m!=='idle'){st0.dataset.mood=m;$('runner').classList.remove('come');if(m==='happy'){const [x,y]=mid(st0);burst(x-st0.clientWidth*.28,y,16,['heart','star','leaf0','star'],{v:340,up:true,s:22,l:1.1});}}};
/* ---------- 啟動 ---------- */
let seen=false;try{seen=localStorage.getItem('amyDay')===new Date().toDateString();}catch(e){}
document.title=GTITLE;$('gTitle').innerHTML='<img src="'+A+'logo.webp" alt="'+GTITLE+'">';
login.querySelector('.cv').remove();
login.querySelector('.card').insertAdjacentHTML('afterbegin','<div class="grip">'+GD.BRAND+'・'+EXAM+'</div>');
const hh=document.createElement('div');hh.id='dexH';const sec=$('dex').previousElementSibling.previousElementSibling;sec.before(hh);
setMode2(seen?'login':'start');amyBoot();
if(!seen){const target=mode;after=()=>{const s=document.body.dataset.sec;setMode2(s==='login'?'login':'off');if(s!=='login'){$('map').classList.remove('grand');void $('map').offsetWidth;$('map').classList.add('grand');const w=document.createElement('div');w.className='wipe';document.body.appendChild(w);setTimeout(()=>w.remove(),900);}if(after2){after2();after2=null;}else flushBadges();};
  root.classList.add('ttl-first');setTimeout(()=>root.classList.remove('ttl-first'),2600);
  fetch('intro.mp4').then(r=>r.ok?r.blob():Promise.reject()).then(b=>{if(mvDone&&!V.src)V.src=URL.createObjectURL(b);}).catch(()=>{if(!V.src)V.src='intro.mp4';});}
root.classList.add('lux');
})();
