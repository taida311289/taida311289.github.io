/* 國文蘇軾圈：每一關開頭的對戰場面（第一關～第六關＋段考魔王）
   只換「進關前」畫面的上半部，並把答題時的橡皮怪換成同一隻。題目、口訣、計分、登入、排行榜都沒動。
   圖讀不到時，自動回到原本三個小夥伴站一排的畫面。 */
{
const R2=window.RD&&RD.R2||null;
const P='lx/op/',LP=8.6,D0=1.7;          /* 一輪幾秒、登場花幾秒 */
const CH='沈文趣農船排琦晨聽燈點龍音形成修量節濂蓮君雅羽籠椅嵐樹飯籬拆襯虛吳碧山張衣舟墉造鏡星洞石義讀';
const PC=R2?R2.PET.map(p=>p[2]):{'7':'沈文趣農船排琦晨聽燈點龍音形成修量節','8':'濂蓮君雅羽籠椅嵐樹飯籬拆音形成修襯虛','9':'吳碧山張衣舟墉造鏡星洞石音形成修義讀'}[GR];
/* 每一站的橡皮怪：站名、名字、妖氣顏色 */
const MON=[['眉山','竹林橡皮怪','140,230,90'],['汴京','燈籠橡皮怪','255,120,50'],['密州','月影橡皮怪','150,170,255'],['黃州','赤壁橡皮怪','255,80,40'],['惠州','荔枝橡皮怪','255,90,140'],['儋州','海螺橡皮怪','60,220,230'],['汴京','大魔王橡皮怪','190,80,255']];
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const stg=()=>REC?Math.min(6,Math.max(babyNow().stage,+REC.gs||0)):3;
const suSrc=m=>{const L=lkObj(REC&&REC.look)||{x:'m',k:1};return P+'s'+Math.max(0,stg())+L.x+L.k+'_'+m+'.webp';};
const petSrc=t=>(R2?RD.dir+'/op/'+GR+'_'+t:P+'p'+CH.indexOf(PC[t]))+'.webp',monSrc=(i,m)=>P+'e'+(i>5?'boss':i)+'_'+m+'.webp';

/* ---------- 動作表：[第幾秒, 往右, 往下, 轉幾度, 大小, 透明度, 這一段的快慢] 單位是畫面寬度的 1/100 ---------- */
const IN='cubic-bezier(.5,0,.9,.4)',OUT='cubic-bezier(.1,.8,.3,1)';
const THROW=[.6,1.45,2.3],HIT=.36,SL=3.7,ROAR=6.0;
const TL={
 su:[[0,0,0,0,1],[2.85,0,0,0,1,1,OUT],[3.2,-6,1.5,-9,.98],[SL-.14,-7,2,-12,.97,1,IN],[SL-.03,8,-9,2,1.03],[SL+.06,15,-3,5,1.07,1,OUT],[4.5,14,-1,3,1.05,1,OUT],[4.8,6,-8,-5,1],[5.1,0,0,0,1],[ROAR-.1,0,0,0,1,1,OUT],[ROAR+.2,-4,.5,-5,.98],[ROAR+.8,-3,.5,-4,.98],[7.2,0,0,0,1]],
 mo:[[0,0,0,0,1],...THROW.flatMap((t,j)=>[[t+HIT-.02,0,0,0,1,1,OUT],[t+HIT+.07,3.5,-.5,5+j,.97],[t+HIT+.2,-1,0,-2,1.01],[t+HIT+.34,0,0,0,1]]),
   [SL,0,0,0,1,1,OUT],[SL+.1,8,-4,13,.95],[SL+.32,4,0,-5,1],[SL+.55,6,-1,7,.99],[SL+.8,4,0,-2,1],[5.3,3,0,0,1],[ROAR-.35,1,1.5,3,.95,1,OUT],[ROAR,-7,-1,-5,1.13],[ROAR+.12,-6,-1,-3,1.12],[ROAR+.24,-7,-1,-5,1.13],[ROAR+.36,-6,-1,-3,1.12],[ROAR+.6,-6,0,-4,1.11],[7.3,0,0,0,1]],
 pet:t=>[[0,0,0,0,1],[Math.max(.05,t-.45),0,0,0,1,1,OUT],[t-.13,-2.5,1,-13,.97,1,IN],[t,4,-5,11,1.06,1,OUT],[t+.18,3,-3,8,1.04],[t+.45,0,0,0,1],[SL+.05,0,0,0,1,1,OUT],[SL+.25,0,-5,0,1.03,1,IN],[SL+.5,0,0,0,1],[ROAR,0,0,0,1,1,OUT],[ROAR+.25,-3,.5,-6,.97],[ROAR+.8,-2.5,.5,-5,.97],[7.2,0,0,0,1]],
 gl:(t,dx,dy)=>[[0,0,0,-20,.3,0],[t-.03,0,0,-20,.3,0],[t,0,0,-14,.7,1],[t+HIT*.5,dx*.5,dy*.5-9,6,1.1,1],[t+HIT,dx,dy,18,1.45,1,OUT],[t+HIT+.16,dx+1,dy-1,22,2.3,0]],
 bu:(t,s)=>[[0,0,0,0,.2,0],[t-.01,0,0,0,.2,0],[t+.02,0,0,0,.35*s,1,OUT],[t+.18,0,0,14,1*s,1],[t+.42,0,0,22,1.2*s,0]],
 ink:[[0,0,0,0,1,0],[SL-.07,0,0,0,1,0],[SL-.06,0,0,0,1,1],[SL+.5,0,0,0,1,1],[SL+.8,1,1,0,1.02,0]],
 lines:[[0,0,0,0,1.2,0],[SL-.2,0,0,0,1.2,0],[SL-.02,0,0,0,1,1],[SL+.35,0,0,4,1.06,.9],[SL+.7,0,0,6,1.12,0]],
 chg:[[0,0,0,0,.6,0],[2.85,0,0,0,.6,0],[SL-.3,0,0,20,1.15,1],[SL,0,0,40,1.3,.9],[SL+.2,0,0,50,1.5,0]],
 ring:[[0,0,0,0,.2,0],[ROAR-.03,0,0,0,.2,0],[ROAR,0,0,0,.3,1,OUT],[ROAR+.7,0,0,0,2.1,0]],
 shk:[[0,0,0,0,1],[SL+.03,0,0,0,1],[SL+.07,1.6,-1,0,1],[SL+.13,-1.3,.9,0,1],[SL+.19,.9,.5,0,1],[SL+.26,-.5,-.3,0,1],[SL+.33,0,0,0,1],[ROAR,0,0,0,1],[ROAR+.06,-1,.6,0,1],[ROAR+.14,.9,-.5,0,1],[ROAR+.22,-.7,.4,0,1],[ROAR+.3,.5,0,0,1],[ROAR+.4,0,0,0,1]]
};
/* 換圖的時間：[從, 到] 之間顯示第二張 */
const SW={su:[SL-.05,4.62],mo:[SL+.02,5.45]};
const pc=t=>(t/LP*100).toFixed(2)+'%';
const kf=(n,r)=>{const f=x=>'transform:translate3d(calc(var(--k)*'+x[1]+'),calc(var(--k)*'+x[2]+'),0) rotate('+x[3]+'deg) scale('+x[4]+')'+(x[5]!=null?';opacity:'+x[5]:'')+(x[6]?';animation-timing-function:'+x[6]:'');let l=r[r.length-1];return '@keyframes '+n+'{'+r.map(x=>pc(x[0])+'{'+f(x)+'}').join('')+(l[0]<LP?'100%{'+f(l.slice(0,6))+'}':'')+'}';};
const sw=(n,[a,b],on)=>'@keyframes '+n+'{0%,'+pc(a)+'{opacity:'+(on?0:1)+'}'+pc(a+.01)+','+pc(b)+'{opacity:'+(on?1:0)+'}'+pc(b+.01)+',100%{opacity:'+(on?0:1)+'}}';

/* ---------- 站位：x 離中線、b 離地、w 圖寬、ar 高/寬、z 前後 ---------- */
const POS={mo:{x:-14,b:1,w:74,ar:1,z:3,o:'50% 86%'},su:{x:-46,b:-4.5,w:74,ar:.95,z:6,o:'42% 92%'},
 p:[{x:-55,b:29,w:41,ar:.92,z:4,o:'50% 92%'},{x:-61,b:-7,w:46,ar:.92,z:7,o:'50% 92%'},{x:-24,b:41,w:36,ar:.92,z:5,o:'50% 60%'}]};
const HT=87,MC=[22,41];                  /* 畫面高、橡皮怪胸口的位置（離中線、離地） */
const plaq=q=>[q.x+q.w*.39,q.b+q.w*q.ar*.62];   /* 小夥伴手上字牌的位置 */
/* 毛筆一揮的墨跡：中間粗、尾巴乾 */
const ST=[30,92,62,-10,184,-16,150,164];
const inkPath=()=>{const a=ST,at=(t,k)=>{const u=1-t;return u*u*u*a[k]+3*u*u*t*a[k+2]+3*u*t*t*a[k+4]+t*t*t*a[k+6];},L=[],R=[],n=64;
 for(let i=0;i<=n;i++){const t=i/n,e=.01,dx=at(Math.min(1,t+e),0)-at(Math.max(0,t-e),0),dy=at(Math.min(1,t+e),1)-at(Math.max(0,t-e),1),l=Math.hypot(dx,dy)||1,w=12.5*Math.pow(Math.min(1,t/.42),.6)*(1-Math.pow(Math.max(0,t-.42)/.58,2.4)*.95)+.6+Math.sin(i*.42)*.5,x=at(t,0),y=at(t,1);L.push((x-dy/l*w).toFixed(1)+' '+(y+dx/l*w).toFixed(1));R.unshift((x+dy/l*w).toFixed(1)+' '+(y-dx/l*w).toFixed(1));}
 let dry='';for(let j=-3;j<=3;j++){const q=.40+((j*37%11)+11)%11*.03;dry+='<path d="'+Array.from({length:10},(_,i)=>{const t=q+i/9*(1-q);return (i?'L':'M')+(at(t,0)+j*1.2*(1-t)).toFixed(1)+' '+(at(t,1)+j*3.4*(1-t*t*.8)).toFixed(1);}).join(' ')+'" fill="none" stroke="#000" stroke-width="'+(.7+((j+4)%3)*.6)+'" stroke-dasharray="'+(16+(j+4)*5)+' '+(3+(j+4)%4*3)+'" stroke-linecap="round"/>';}
 return {shape:'M'+L.join(' L')+' L'+R.join(' L')+'Z',mid:'M'+a[0]+' '+a[1]+' C'+a.slice(2).join(' '),dry};};
const INK=inkPath();
const inkSVG='<svg class="opi" viewBox="0 0 200 '+HT*2+'" aria-hidden="true"><mask id="opm" maskUnits="userSpaceOnUse" x="-20" y="-20" width="260" height="'+(HT*2+40)+'"><path class="opw" d="'+INK.mid+'" fill="none" stroke="#fff" stroke-width="46"/>'+INK.dry+'</mask><g mask="url(#opm)"><path d="'+INK.shape+'" fill="#ffcf3f" stroke="#ffcf3f" stroke-width="9" stroke-linejoin="round"/><path d="'+INK.shape+'" fill="#fff8dc" stroke="#fff8dc" stroke-width="4" stroke-linejoin="round"/><path d="'+INK.shape+'" fill="#120c14"/></g></svg>';
const star=(n,a,b,s)=>{let o='';for(let i=0;i<n*2;i++){const r=i%2?b:a*(.78+.22*Math.abs(Math.sin(i*s))),t=i/n*Math.PI;o+=(i?'L':'M')+(50+r*Math.sin(t)).toFixed(1)+' '+(50-r*Math.cos(t)).toFixed(1);}return o+'Z';};
const burst='<svg viewBox="0 0 100 100" aria-hidden="true"><path d="'+star(11,49,24,2.1)+'" fill="#ff8a1c"/><path d="'+star(11,40,19,1.3)+'" fill="#ffe04a"/><path d="'+star(9,26,12,1.7)+'" fill="#fff"/></svg>';

/* ---------- 樣式 ---------- */
const bz=(q)=>'left:calc(50% + var(--k)*'+q.x+');bottom:calc(var(--k)*'+q.b+');width:calc(var(--k)*'+q.w+');height:calc(var(--k)*'+(q.w*q.ar).toFixed(2)+');z-index:'+q.z;
let css=`
#opx{--k:3.9px;position:relative;margin:4px -12px 0;border-radius:20px;overflow:hidden;box-shadow:0 0 0 1.5px #ffe19a,0 0 0 4px #8a5a1c,0 14px 30px -6px rgba(0,0,0,.75);background:#1c1226;isolation:isolate}
#opx *{box-sizing:border-box}
#opx .sc{position:relative;height:calc(var(--k)*${HT});overflow:hidden}
#opx .sk0,#opx .sk{position:absolute;inset:0}
#opx .bg{position:absolute;inset:-4%;background:var(--bg) 50% 82%/cover;animation:opbg 14s ease-in-out infinite alternate}
@keyframes opbg{from{transform:scale(1.04) translateX(-1.4%)}to{transform:scale(1.12) translateX(1.4%)}}
#opx .dk{position:absolute;inset:0;background:radial-gradient(48% 46% at 71% 52%,rgba(var(--au),.62),rgba(var(--au),.16) 60%,transparent 78%),radial-gradient(120% 90% at 50% 60%,transparent 45%,rgba(14,4,24,.62)),linear-gradient(rgba(18,6,30,.72),rgba(18,6,30,.12) 34%,transparent 62%,rgba(18,6,16,.55))}
#opx .ry{position:absolute;left:71%;top:52%;width:240%;aspect-ratio:1;margin:-120% 0 0 -120%;background:repeating-conic-gradient(rgba(var(--au),.30) 0 5deg,transparent 5deg 15deg);-webkit-mask-image:radial-gradient(closest-side,#000 8%,transparent 56%);mask-image:radial-gradient(closest-side,#000 8%,transparent 56%);animation:opsp 40s linear infinite}
@keyframes opsp{to{transform:rotate(360deg)}}
#opx .e,#opx .l,#opx .y{position:absolute;inset:0;transform-origin:var(--o,50% 92%)}
#opx .a{position:absolute;--o:50% 92%}
#opx .a img{position:absolute;inset:0;width:100%;height:100%;object-fit:contain;display:block;-webkit-user-drag:none}
#opx .a img.b{opacity:0}
#opx .sh{position:absolute;left:22%;right:26%;bottom:3%;height:9%;border-radius:50%;background:radial-gradient(closest-side,rgba(10,2,14,.62),transparent)}
#opx .y{animation:opbr 2.1s ease-in-out infinite}
@keyframes opbr{50%{transform:scale(1.022,.982)}}
#opx .fly .y{animation:opfl 1.9s ease-in-out infinite}
@keyframes opfl{50%{transform:translateY(calc(var(--k)*-2)) rotate(-3deg)}}
#opx .mo .y{animation:opmn 1.5s ease-in-out infinite}
@keyframes opmn{0%,100%{transform:rotate(-1.4deg)}50%{transform:rotate(1.6deg) translateY(calc(var(--k)*-.8)) scale(1.012)}}
#opx .gl{position:absolute;z-index:8;width:calc(var(--k)*14);height:calc(var(--k)*14);display:grid;place-items:center;font:700 calc(var(--k)*13)/1 "LXGW WenKai TC","Kaiti TC","DFKai-SB",serif;color:#fff6c8;-webkit-text-stroke:calc(var(--k)*1.5) #c2410c;paint-order:stroke fill;text-shadow:0 0 calc(var(--k)*3) #ffd24a,0 0 calc(var(--k)*6) #ff9a1c;opacity:0}
#opx .bu{position:absolute;z-index:9;width:calc(var(--k)*34);height:calc(var(--k)*34);left:calc(50% + var(--k)*${MC[0]-17});bottom:calc(var(--k)*${MC[1]-17});opacity:0}
#opx .bu svg{width:100%;height:100%;display:block}
#opx .opi{position:absolute;z-index:10;left:50%;bottom:0;width:calc(var(--k)*100);height:calc(var(--k)*${HT});margin-left:calc(var(--k)*-50);overflow:visible;opacity:0}
#opx .opw{stroke-dasharray:330;stroke-dashoffset:330;stroke-linecap:round}
#opx .ln{position:absolute;z-index:2;left:71%;top:52%;width:230%;aspect-ratio:1;margin:-115% 0 0 -115%;background:repeating-conic-gradient(rgba(255,250,225,.95) 0 1.6deg,transparent 1.6deg 7deg,rgba(255,214,90,.8) 7deg 8deg,transparent 8deg 13deg);-webkit-mask-image:radial-gradient(closest-side,transparent 26%,#000 52%);mask-image:radial-gradient(closest-side,transparent 26%,#000 52%);opacity:0}
#opx .cg{position:absolute;z-index:5;left:calc(50% + var(--k)*-40);bottom:calc(var(--k)*2);width:calc(var(--k)*56);height:calc(var(--k)*56);background:radial-gradient(closest-side,rgba(255,240,170,.95),rgba(255,180,50,.45) 48%,transparent),repeating-conic-gradient(rgba(255,240,160,.7) 0 6deg,transparent 6deg 24deg);-webkit-mask-image:radial-gradient(closest-side,#000 30%,transparent);mask-image:radial-gradient(closest-side,#000 30%,transparent);opacity:0}
#opx .rg{position:absolute;z-index:4;left:calc(50% + var(--k)*${MC[0]-28});bottom:calc(var(--k)*${MC[1]-24});width:calc(var(--k)*56);height:calc(var(--k)*56);border-radius:50%;border:calc(var(--k)*2.4) solid rgba(var(--au),.95);box-shadow:0 0 calc(var(--k)*5) rgba(var(--au),.9),inset 0 0 calc(var(--k)*5) rgba(var(--au),.9);opacity:0}
#opx .em{position:absolute;inset:0;z-index:11;pointer-events:none;overflow:hidden}
#opx .em b{position:absolute;bottom:-4%;width:6px;height:6px;border-radius:50%;background:radial-gradient(#fff,rgb(var(--au)) 45%,transparent 72%);animation:opem 6s linear infinite}
@keyframes opem{0%{transform:translate3d(0,0,0);opacity:0}12%{opacity:1}100%{transform:translate3d(var(--dx),calc(var(--k)*-88),0);opacity:0}}
#opx .ti{position:absolute;z-index:12;left:0;top:0;right:0;padding:calc(var(--k)*2.6) calc(var(--k)*9) calc(var(--k)*3.4) calc(var(--k)*3.6);width:max-content;max-width:96%;color:#fff6dc;font-family:var(--title);line-height:1.08}
#opx .ti::before{content:"";position:absolute;inset:0 0 0 -8px;background:linear-gradient(90deg,#120c14 70%,rgba(18,12,20,.86) 84%,transparent);clip-path:polygon(0 0,97% 0,93% 14%,99% 22%,91% 37%,97% 49%,89% 60%,94% 72%,84% 83%,87% 92%,70% 100%,0 96%);z-index:-1}
#opx .ti small{display:block;font:800 14px/1.25 var(--sans);color:#ffd970;letter-spacing:.04em}
#opx .ti b{font-size:clamp(25px,calc(var(--k)*7.4),36px);font-weight:700;letter-spacing:.03em}
#opx .nm{position:absolute;z-index:12;right:calc(var(--k)*2.4);bottom:calc(var(--k)*2.6);font:800 14px/1 var(--sans);color:#fff;background:rgba(18,6,30,.78);border:1.5px solid rgb(var(--au));border-radius:99px;padding:6px 11px;text-shadow:0 1px 2px #000}
#opx .sy{position:relative;z-index:13;padding:9px 12px 10px;text-align:center;font:800 16px/1.35 var(--sans);color:#fff3cf;background:linear-gradient(90deg,#5e1d16,#8c261c 50%,#5e1d16);border-top:2px solid #ffd970}
#prep.opon .prep>.trio,#prep.opon .prep>h2{display:none}
#prep.opon .prep{margin-top:14px}
/* 手機：出發鈕固定在下面，不用往下滑找 */
@media(max-width:559px){#prep.opon #pGo{position:fixed;left:16px;right:16px;width:auto;bottom:calc(74px + env(safe-area-inset-bottom));z-index:25}#prep.opon #prepBox{padding-bottom:84px}}
@media(min-width:660px){#opx{margin-left:0;margin-right:0}}
/* 登場：橡皮怪從天而降、小夥伴衝進來、蘇寶躍入 */
#opx.go .mo .e{animation:opdr .62s .12s cubic-bezier(.5,0,.8,.5) both,opld .4s .74s ease-out}
@keyframes opdr{from{transform:translateY(calc(var(--k)*-110)) scale(1.05)}to{transform:none}}
@keyframes opld{0%{transform:scale(1.14,.82)}45%{transform:scale(.96,1.05)}100%{transform:none}}
#opx.go .sk0{animation:opq .42s .72s}
@keyframes opq{0%,100%{transform:none}15%{transform:translateY(calc(var(--k)*2.4))}32%{transform:translateY(calc(var(--k)*-1.8))}50%{transform:translateY(calc(var(--k)*1.1))}72%{transform:translateY(calc(var(--k)*-.6))}}
#opx.go .p0 .e{animation:oprn .5s .85s cubic-bezier(.2,.9,.3,1.1) both}#opx.go .p1 .e{animation:oprn .5s 1s cubic-bezier(.2,.9,.3,1.1) both}
@keyframes oprn{from{transform:translateX(calc(var(--k)*-70)) rotate(14deg)}to{transform:none}}
#opx.go .p2 .e{animation:opjp .6s 1.1s cubic-bezier(.2,.9,.3,1.1) both}
@keyframes opjp{from{transform:translate(calc(var(--k)*-60),calc(var(--k)*-40)) rotate(-60deg) scale(.6)}to{transform:none}}
#opx.go .su .e{animation:opsu .62s .92s cubic-bezier(.2,.9,.3,1.1) both}
@keyframes opsu{from{transform:translate(calc(var(--k)*-80),calc(var(--k)*-34)) rotate(-26deg) scale(1.2)}70%{transform:translate(0,calc(var(--k)*1)) scale(1.05,.94)}to{transform:none}}
#opx.go .ti{animation:opti .6s .3s cubic-bezier(.3,.7,.2,1) both}
@keyframes opti{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 -10% 0 0)}}
#opx.go .nm{animation:opnm .35s 1.05s cubic-bezier(.2,1.7,.4,1) both}
@keyframes opnm{from{transform:scale(0)}to{transform:none}}
#opx.go .fl{animation:opflh .5s ease-out both}
#opx .fl{position:absolute;inset:0;z-index:14;background:#fff8e0;opacity:0;pointer-events:none}
@keyframes opflh{from{opacity:.95}to{opacity:0}}
#opx:not(.go) .a,#opx:not(.go) .ti,#opx:not(.go) .nm{visibility:hidden}
#opx.off *,#opx.off *::before{animation-play-state:paused!important}
/* 出發：一筆墨刷過整個畫面 */
#opwp{position:fixed;inset:0;z-index:85;pointer-events:none;overflow:hidden}
#opwp i{position:absolute;left:-60%;top:-10%;width:130%;height:120%;background:#120c14;clip-path:polygon(6% 0,92% 0,99% 9%,93% 17%,100% 28%,94% 39%,99% 52%,92% 61%,98% 74%,93% 85%,97% 100%,3% 100%,8% 88%,0 76%,7% 63%,1% 50%,8% 37%,2% 24%,9% 12%);animation:opwp .62s cubic-bezier(.5,.1,.5,.9) both}
#opwp i:first-child{background:#ffcf3f;animation-delay:.03s}
@keyframes opwp{from{transform:translateX(-75%)}to{transform:translateX(150%)}}
/* 答題畫面用同一隻橡皮怪 */
#monster.op2{width:178px;height:178px;right:-22px;bottom:-9px}.stage.boss #monster.op2{width:226px;height:226px;right:-26px;bottom:-14px}
@media(min-width:660px){#monster.op2{width:212px;height:212px;right:4px}}
`;
css+=kf('opl-su',TL.su)+kf('opl-mo',TL.mo)+THROW.map((t,j)=>kf('opl-p'+j,TL.pet(t))+kf('opl-b'+j,TL.bu(t+HIT,.62))+(q=>kf('opl-g'+j,TL.gl(t,+(MC[0]-q[0]).toFixed(1),+(q[1]-MC[1]).toFixed(1))))(plaq(POS.p[j]))).join('')+kf('opl-b3',TL.bu(SL+.05,1.35))+kf('opl-ink',TL.ink)+kf('opl-ln',TL.lines)+kf('opl-cg',TL.chg)+kf('opl-rg',TL.ring)+kf('opl-sk',TL.shk)
 +sw('ops-su0',SW.su,0)+sw('ops-su1',SW.su,1)+sw('ops-mo0',SW.mo,0)+sw('ops-mo1',SW.mo,1)
 +'@keyframes opl-w{0%,'+pc(SL-.06)+'{stroke-dashoffset:330;animation-timing-function:cubic-bezier(.4,0,.3,1)}'+pc(SL+.2)+',100%{stroke-dashoffset:0}}';
const lo=(s,n,e)=>'#opx.go '+s+'{animation:'+n+' '+LP+'s '+(e||'ease-in-out')+' '+D0+'s infinite}';
css+=lo('.su .l','opl-su')+lo('.mo .l','opl-mo')+[0,1,2].map(j=>lo('.p'+j+' .l','opl-p'+j)+lo('.g'+j,'opl-g'+j,'linear')+lo('.b'+j,'opl-b'+j)).join('')+lo('.b3','opl-b3')+lo('.opi','opl-ink','linear')+lo('.opw','opl-w','linear')+lo('.ln','opl-ln','linear')+lo('.cg','opl-cg')+lo('.rg','opl-rg')+lo('.sk','opl-sk','linear')
 +lo('.su img.r','ops-su0','step-end')+lo('.su img.b','ops-su1','step-end')+lo('.mo img.r','ops-mo0','step-end')+lo('.mo img.b','ops-mo1','step-end')
 +'@media (prefers-reduced-motion:reduce){#opx *,#opx *::before{animation:none!important}#opx .fl{display:none}}';
[['mo',POS.mo],['su',POS.su],['p0',POS.p[0]],['p1',POS.p[1]],['p2',POS.p[2]]].forEach(([c,q])=>{css+='#opx .'+c+'{'+bz(q)+';--o:'+q.o+'}';});
const st=document.createElement('style');st.id='opcss';st.textContent=css;document.head.appendChild(st);

/* ---------- 擺出場面 ---------- */
let KEEP=null;
const fit=()=>{const b=$('opx');if(b&&b.clientWidth)b.style.setProperty('--k',Math.min(b.clientWidth/100,5.2,Math.max(2.9,innerHeight*.42/HT)).toFixed(3)+'px');};
window.addEventListener('resize',fit);
const drop=()=>{const b=$('opx');if(b)b.remove();$('prep').classList.remove('opon');if(KEEP){KEEP.disconnect();KEEP=null;}};
const load=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(1);i.onerror=no;i.src=u;});
const actor=(c,srcs,extra)=>'<div class="a '+c+'"><div class="e"><div class="l"><div class="sh"></div><div class="y"><img class="r" src="'+srcs[0]+'" alt="" draggable="false">'+(srcs[1]?'<img class="b" src="'+srcs[1]+'" alt="" draggable="false">':'')+'</div></div></div></div>';
const build=(i,pets,small,big,say)=>{drop();const m=MON[i],b=document.createElement('div');b.id='opx';b.setAttribute('role','img');b.setAttribute('aria-label','蘇寶帶著小夥伴對戰'+m[1]);b.style.cssText='--au:'+m[2]+';--bg:url('+new URL('lx/b'+(i>5?1:i)+'.webp',document.baseURI).href+')';
  const su=[suSrc('rdy'),suSrc('atk')],mo=[monSrc(i,'roar'),monSrc(i,'ouch')],ps=pets.map(petSrc);
  let em='';if(!RM)for(let k=0;k<14;k++)em+='<b style="left:'+(Math.random()*100).toFixed(1)+'%;scale:'+(.6+Math.random()*1.2).toFixed(2)+';--dx:'+Math.round(Math.random()*80-40)+'px;animation-duration:'+(4+Math.random()*4).toFixed(1)+'s;animation-delay:-'+(Math.random()*8).toFixed(1)+'s"></b>';
  b.innerHTML='<div class="sc"><div class="sk0"><div class="sk"><div class="bg"></div><div class="dk"></div><div class="ry"></div><div class="ln"></div><div class="rg"></div>'+actor('mo',mo)+actor('p0',[ps[0]])+'<div class="cg"></div>'+actor('p2 fly',[ps[2]])+actor('su',su)+actor('p1',[ps[1]])
   +pets.map((t,j)=>{const q=plaq(POS.p[j]);return '<div class="gl g'+j+'" style="left:calc(50% + var(--k)*'+(q[0]-7).toFixed(1)+');bottom:calc(var(--k)*'+(q[1]-7).toFixed(1)+')">'+PC[t]+'</div>';}).join('')
   +[0,1,2,3].map(j=>'<div class="bu b'+j+'">'+burst+'</div>').join('')+inkSVG+'</div></div><div class="em">'+em+'</div><div class="ti"><small>'+small+'</small><b>'+big+'</b></div><div class="nm">'+m[0]+'・'+m[1]+'</div><div class="fl"></div></div><div class="sy">'+say+'</div>';
  $('prep').insertBefore(b,$('prepBox'));$('prep').classList.add('opon');fit();
  let on=false;const go=()=>{if(on||!b.isConnected)return;on=true;fit();b.classList.add('go');if(!RM&&$('prep').classList.contains('on')){tone(70,.35,'sine',.22,.74);tone(48,.5,'triangle',.18,.76);tone(660,.12,'triangle',.05,1.5);tone(990,.2,'triangle',.05,1.6);}};
  Promise.all(su.slice(0,1).concat(mo.slice(0,1),ps).map(load)).then(go,()=>{if($('opx')===b)drop();});setTimeout(go,2500);su.concat(mo).slice(1).forEach(u=>load(u).catch(()=>{}));
  if(window.IntersectionObserver){KEEP=new IntersectionObserver(e=>b.classList.toggle('off',!e[e.length-1].isIntersecting));KEEP.observe(b);}
  $('pGo').addEventListener('click',()=>{if(RM)return;const w=document.createElement('div');w.id='opwp';w.innerHTML='<i></i><i></i>';document.body.appendChild(w);tone(240,.18,'sawtooth',.03);setTimeout(()=>w.remove(),760);});};

/* ---------- 接到原本的程式 ---------- */
const _sm=setMode;setMode=function(i){_sm(i);if(!$('prep').classList.contains('on')||!$('pGo'))return;if(window.LUX)LUX.scene(Math.min(5,i));build(i,[0,1,2].map(k=>i*3+k),'第 '+(i+1)+' 關',LVS[i][0],'記住 3 句口訣，幫蘇寶打倒'+MON[i][1]+'！');};
const _sb=startBoss;startBoss=function(){const lv=GAS?Math.min(REC?REC.lv.cleared:0,NL):NL;if(!USER||lv<2||!$('map').classList.contains('on'))return _sb();
  clearTimers();show('prep');$('prepBox').innerHTML='<div class="small" style="font-size:16px;margin:2px 0 12px">把學過的關卡混在一起考，算出你的預估段考分數。<br>這是自我檢測，不會上傳成績。</div><button class="btn big red" id="pGo">開戰！</button>';$('pGo').onclick=_sb;
  if(window.LUX)LUX.scene(1);build(6,shuf([...Array(lv*3).keys()]).slice(0,3),'20 題混合模擬考','段考魔王','全部小夥伴集合，跟蘇寶一起打魔王！');};
/* 答題時站在對面的，就是開頭那一隻 */
const mi=()=>G.boss?6:G.cur.q.L,put=m=>{const e=$('monster');if(!e||!G||!G.cur)return;const u=monSrc(mi(),m),old=e.src;e.onerror=()=>{e.onerror=null;e.classList.remove('op2');e.src=old;};e.classList.add('op2');e.src=u;};
const _nx=nextFill;nextFill=function(){_nx();if(PLAYING&&G&&G.cur&&$('opts')&&!G.locked){put('roar');load(monSrc(mi(),'ouch')).catch(()=>{});}};
const _an=answerFill;answerFill=function(i){if(!G||G.locked)return;const ok=i>=0&&G.opts[i]===G.cur.q.a;_an(i);if(ok)put('ouch');};
/* 先把下一關的圖載好，點進去就能馬上開演 */
const _gm=goMap;goMap=function(){_gm();if(!$('map').classList.contains('on')||!REC)return;setTimeout(()=>{const i=Math.min(NL-1,REC.lv.cleared);[suSrc('rdy'),suSrc('atk'),monSrc(i,'roar'),monSrc(i,'ouch')].concat([0,1,2].map(k=>petSrc(i*3+k))).forEach(u=>load(u).catch(()=>{}));},2500);};
window.OP={TL,SW,POS,THROW,HIT,SL,ROAR,LP,D0,HT,MC,plaq,MON,inkSVG,INK,burst,PC,CH};
}
