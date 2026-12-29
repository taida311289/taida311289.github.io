/* 斬妖隊 每一關開頭的對戰橫幅（二段、三段 23 關共用這一支）
   用法：在遊戲的 Index.html 加一行  <script async src="https://taida311289.com/math/yk/battle/battle.js?b=m7d"></script>
   b = 妖怪代號（看下面 BOSS）。圖讀不到或版面對不上時，什麼都不動，維持原本的畫面。 */
(function(){
'use strict';
var BOSS={
  m7a:'括號脫殼妖',m7b:'變號跳跳妖',m7c:'分數疊疊妖',m7d:'等號變身妖',m7e:'謎題卷妖',
  m8a:'雙括歸零妖',m8b:'鑰匙鎖心妖',m8c:'完全平方妖',m8d:'根號公式妖',m8e:'真假雙頭妖',
  m9a:'雙心圓妖',m9b:'十圖幻妖',m9c:'重心獨眼妖',m9e:'八足蛛妖',
  q7a:'分身狐妖',q7b:'雙頭鼎妖',q7c:'秒針雷妖',q7d:'次方塔妖',q7e:'負號翻轉妖',
  q8a:'根鬚樹妖',q8b:'三角石魔',q8c:'斜邊蛇妖',q8d:'括號鉗妖',q8e:'十字叉妖',
  q9a:'月輪鏡妖',q9b:'圓城門妖',q9c:'弧刃鐮妖'
};
var me=document.currentScript||document.querySelector('script[src*="battle.js"]');
var src=me?me.src:'',id=(src.match(/[?&]b=(\w+)/)||[])[1],base=src.replace(/battle\.js.*$/,'');
if(!BOSS[id])return;
var g=id.charAt(1),AURA={7:'255,122,42',8:'47,168,255',9:'198,90,255'}[g],NAME={7:'#ffb27a',8:'#8fdcff',9:'#dcb8ff'}[g];
/* 三位小劍士：k 圖檔、x 離中線多遠、y 站位高低、s 大小、z 前後、t 第幾秒出手、c 刀光顏色、go 衝多遠、a 刀光角度 */
var TEAM=[
  {k:'A',x:-15,y:5.4,s:.90,z:3,t:1.0,c:'#6fd0ff',go:-11,a:-28},
  {k:'C',x:16, y:6.0,s:.88,z:4,t:1.9,c:'#a9e4ff',go:-34,a:24},
  {k:'B',x:.5, y:.4, s:1.06,z:5,t:2.9,c:'#ffd257',go:-22,a:-8}
];
var LOOP=7;
function pc(s){return (s/LOOP*100).toFixed(2)+'%';}
/* 出手：蓄力 → 衝過去砍 → 停一下 → 跳回來 */
function heroKF(h){var t=h.t,g0=h.go,hop={A:-2.5,B:-7,C:-9}[h.k];
  var T=function(x,y,r){return 'transform:translate3d(calc(var(--k)*'+x+'),calc(var(--k)*'+y+'),0) rotate('+r+'deg)';};
  return '@keyframes ykb-go'+h.k+'{0%,'+pc(t-.42)+'{'+T(0,0,0)+'}'+pc(t-.14)+'{'+T(2.6,.4,5)+';animation-timing-function:cubic-bezier(.5,0,.9,.4)}'+
    pc(t-.05)+'{'+T(g0*.55,hop,-4)+'}'+pc(t+.04)+'{'+T(g0,0,-5)+'}'+pc(t+.30)+'{'+T(g0*.96,0,-4)+';animation-timing-function:cubic-bezier(.3,0,.3,1)}'+pc(t+.52)+'{'+T(g0*.45,-4,2)+'}'+pc(t+.74)+'{'+T(0,0,0)+'}100%{'+T(0,0,0)+'}}'+
   '@keyframes ykb-r'+h.k+'{0%,'+pc(t-.05)+'{opacity:1}'+pc(t-.04)+','+pc(t+.34)+'{opacity:0}'+pc(t+.35)+',100%{opacity:1}}'+
   '@keyframes ykb-s'+h.k+'{0%,'+pc(t-.05)+'{opacity:0}'+pc(t-.04)+','+pc(t+.34)+'{opacity:1}'+pc(t+.35)+',100%{opacity:0}}'+
   '@keyframes ykb-c'+h.k+'{0%,'+pc(t-.03)+'{opacity:0;transform:rotate('+h.a+'deg) scale(.35)}'+pc(t+.04)+'{opacity:1;transform:rotate('+h.a+'deg) scale(1)}'+pc(t+.20)+'{opacity:.9;transform:rotate('+h.a+'deg) scale(1.1)}'+pc(t+.42)+',100%{opacity:0;transform:rotate('+h.a+'deg) scale(1.22)}}';}
/* 妖怪：每挨一刀往後震一下，最後一刀震最大，然後站穩再撲一下 */
function bossKF(){var o='0%{transform:none}';TEAM.forEach(function(h){var t=h.t,p=h.k==='B'?1.8:1;
  o+=pc(t-.02)+'{transform:none}'+pc(t+.05)+'{transform:translate3d(calc(var(--k)*'+(-2.2*p)+'),0,0) rotate('+(-4*p)+'deg) scale(.96)}'+pc(t+.15)+'{transform:translate3d(calc(var(--k)*'+(.9*p)+'),0,0) rotate('+(2.4*p)+'deg)}'+pc(t+.26)+'{transform:translate3d(calc(var(--k)*'+(-.7*p)+'),0,0) rotate('+(-1.4*p)+'deg)}'+pc(t+.42)+'{transform:none}';});
  return '@keyframes ykb-hit{'+o+pc(4.5)+'{transform:none}'+pc(4.9)+'{transform:translate3d(calc(var(--k)*-1),0,0) scale(.97)}'+pc(5.15)+'{transform:translate3d(calc(var(--k)*3),0,0) scale(1.09)}'+pc(5.6)+'{transform:translate3d(calc(var(--k)*2),0,0) scale(1.06)}'+pc(6.1)+',100%{transform:none}}';}
function flashKF(){var o='0%{opacity:0}';TEAM.forEach(function(h){o+=pc(h.t)+'{opacity:0}'+pc(h.t+.06)+'{opacity:'+(h.k==='B'?.95:.6)+'}'+pc(h.t+.34)+'{opacity:0}';});return '@keyframes ykb-fl{'+o+'100%{opacity:0}}';}
var css=
'.ykb{--k:min(1vw,4.7px);position:relative;box-sizing:border-box;width:100%;flex:none;grid-column:1/-1;text-align:left;border-radius:16px;overflow:hidden;background:#17122e;box-shadow:0 3px 0 rgba(0,0,0,.18),0 8px 20px rgba(20,16,50,.28);isolation:isolate}'+
'.ykb-sc{position:relative;height:calc(var(--k)*41);overflow:hidden;background:#241a44 center/cover no-repeat}'+
'.ykb-sc:before{content:"";position:absolute;inset:0;background:radial-gradient(55% 80% at 26% 55%,transparent 20%,rgba(12,8,30,.42) 100%),linear-gradient(rgba(12,8,30,.25),transparent 35%,transparent 62%,rgba(12,8,30,.62))}'+
'.ykb-sc>*{position:absolute}'+
'.ykb-aura{left:calc(50% - var(--k)*47);bottom:calc(var(--k)*1);width:calc(var(--k)*46);height:calc(var(--k)*40);background:radial-gradient(closest-side,rgba('+AURA+',.75),rgba('+AURA+',.22) 60%,transparent);animation:ykb-au 2.2s ease-in-out infinite}'+
'.ykb-boss{left:calc(50% - var(--k)*48.5);bottom:calc(var(--k)*.8);width:calc(var(--k)*47);aspect-ratio:4/3;z-index:1;animation:ykb-in 1s cubic-bezier(.2,1.5,.4,1) both}'+
'.ykb-boss .yk-hit{width:100%;height:100%;transform-origin:50% 92%;animation:ykb-hit '+LOOP+'s linear .2s infinite}'+
'.ykb-boss img{display:block;width:100%;height:100%;object-fit:contain;transform-origin:50% 95%;animation:ykb-br 2.6s ease-in-out infinite}'+
'.ykb-fl{left:calc(50% - var(--k)*42);bottom:calc(var(--k)*4);width:calc(var(--k)*36);height:calc(var(--k)*32);z-index:3;background:radial-gradient(closest-side,rgba(255,255,255,.95),rgba(255,240,190,.45) 45%,transparent);opacity:0;animation:ykb-fl '+LOOP+'s linear .2s infinite}'+
'.ykb-cut{left:calc(50% - var(--k)*45);bottom:calc(var(--k)*3);width:calc(var(--k)*42);height:calc(var(--k)*34);z-index:6;overflow:visible;opacity:0}'+
'.ykb-h{width:calc(var(--k)*42);aspect-ratio:50/43}'+
'.ykb-h .yk-e,.ykb-h .yk-g{position:absolute;inset:0}'+
'.ykb-h .yk-g:before{content:"";position:absolute;left:31%;right:27%;bottom:7%;height:7%;border-radius:50%;background:rgba(8,5,22,.5)}'+
'.ykb-h img{position:absolute;inset:0;width:100%;height:100%;display:block}'+
'.ykb-h .yk-s{opacity:0}'+
'.ykb-n{left:8px;top:8px;z-index:7;font:700 14px/1 "LXGW WenKai TC","Kaiti TC","DFKai-SB",serif;color:'+NAME+';background:rgba(14,9,34,.72);border:1px solid '+NAME+'66;border-radius:99px;padding:6px 11px 6px 9px;letter-spacing:.04em}'+
'.ykb-say{position:relative;z-index:6;display:flex;align-items:center;min-height:40px;padding:7px 12px;background:linear-gradient(90deg,#2a1f57,#1b1540);border-top:2px solid '+NAME+'}'+
'.ykb-t{flex:1;min-width:0;color:#fff;font-size:15px;font-weight:700;line-height:1.4;text-align:center}.ykb-t *{color:inherit!important}'+
'.yk-gone{display:none!important}.yk-wait{visibility:hidden!important}'+
'.ykb-say:before{content:"";position:absolute;top:-9px;left:62%;border:8px solid transparent;border-top:0;border-bottom-color:'+NAME+'}'+
'@keyframes ykb-au{50%{transform:scale(1.12);opacity:.7}}'+
'@keyframes ykb-br{50%{transform:scale(1.025,.975)}}'+
'@keyframes ykb-in{0%{opacity:0;transform:translateY(-60%) scale(.6)}100%{opacity:1;transform:none}}'+
'@keyframes ykb-en{0%{transform:translateX(calc(var(--k)*70))}100%{transform:none}}'+
bossKF()+flashKF();
TEAM.forEach(function(h,i){css+=heroKF(h)+
  '.ykb-h.yk'+h.k+'{left:calc(50% + var(--k)*'+h.x+');bottom:calc(var(--k)*'+(h.y-3.2)+');z-index:'+h.z+';transform:scale('+h.s+');transform-origin:50% 92%}'+
  '.ykb-h.yk'+h.k+' .yk-e{animation:ykb-en .55s cubic-bezier(.2,.8,.3,1) '+(.25+i*.12)+'s both}'+
  '.ykb-h.yk'+h.k+' .yk-g{transform-origin:50% 92%;animation:ykb-go'+h.k+' '+LOOP+'s linear .2s infinite}'+
  '.ykb-h.yk'+h.k+' .yk-r{animation:ykb-r'+h.k+' '+LOOP+'s step-end .2s infinite}.ykb-h.yk'+h.k+' .yk-s{animation:ykb-s'+h.k+' '+LOOP+'s step-end .2s infinite}'+
  '.ykb-cut.yk'+h.k+'{animation:ykb-c'+h.k+' '+LOOP+'s ease-out .2s infinite}';});
css+='.ykb.yk-off *{animation-play-state:paused!important}'+
'@media (prefers-reduced-motion:reduce){.ykb *,.ykb *:before{animation:none!important}}';

function cut(h){var big=h.k==='B';return '<svg class="ykb-cut yk'+h.k+'" viewBox="0 0 210 170" aria-hidden="true"><path d="M18 '+(big?150:128)+' Q70 '+(big?18:52)+' 196 '+(big?20:44)+' Q92 '+(big?52:76)+' 18 '+(big?150:128)+'Z" fill="'+h.c+'"/><path d="M34 '+(big?128:114)+' Q82 '+(big?36:62)+' 184 '+(big?26:48)+' Q96 '+(big?54:74)+' 34 '+(big?128:114)+'Z" fill="#fff"/></svg>';}

/* 每一種版面：at＝橫幅放在誰前面；hide＝原本的搭檔那一塊（藏起來，不刪）；say＝原本那句提示；need＝有這個才算是關卡列表畫面 */
var OLD={at:'#mapBud',up:'.card',say:'#mapSay'};
var CFG={
  q7a:{at:'.who',need:'.levels',hide:'.who>svg,.npc',say:'.npc .bubble'},
  q7b:{at:'#v-map>.galaxy',hide:'#v-map>.say',say:'#v-map>.say p'},
  q7c:{at:'#map .hero',say:'#map .hero .bubble'},
  q7d:{at:'#v-map .hero',up:'.card',say:'#v-map .hero .say'},
  q7e:{at:'#sHome .card',hide:''},
  q8a:{at:'.who',need:'.statrow',hide:'.who>svg'},
  q8b:{at:'.buddy-row',need:'.lvmap,.buddy-row+h2',say:'.buddy-row .bubble'},
  q8c:{at:'#map .stage',say:'#map #bubble'},
  q8e:{at:'#vMap .hello',say:'#vMap .hello .bubble'},
  q9a:{at:'.statrow',need:'section.map',hide:''},
  q9b:{at:'#s-map .talk',say:'#mapTalk'},
  q9c:{at:'#pMap .buddyRow',say:'#pMap .buddyRow .bubble'}
};
var C=CFG[id]||OLD,D=document,B=null,T=null,ready=false,dead=false,src0=null,mo=null,q=false;
function find(){
  if(C.need&&!D.querySelector(C.need))return null;
  var a=D.querySelector(C.at);if(!a)return null;
  var at=C.up?a.closest(C.up):a;if(!at||!at.parentNode)return null;
  var say=C.say?D.querySelector(C.say):null;if(C.say&&!say)return null;
  var h=C===OLD?[at]:C.hide===undefined?[a]:C.hide===''?[]:[].slice.call(D.querySelectorAll(C.hide));
  return {at:at,hide:h,say:say};
}
function make(){
  var st=D.createElement('style');st.textContent=css;D.head.appendChild(st);
  B=D.createElement('div');B.className='ykb';
  B.innerHTML='<div class="ykb-sc" role="img" aria-label="'+BOSS[id]+'，三位斬妖隊小劍士正拔刀衝向牠" style="background-image:url('+base+'bg'+g+'.jpg)">'+
    '<div class="ykb-aura"></div><div class="ykb-boss"><div class="yk-hit"><img alt="" src="'+base+id+'.webp"></div></div><div class="ykb-fl"></div>'+
    TEAM.map(function(h){return '<div class="ykb-h yk'+h.k+'"><div class="yk-e"><div class="yk-g"><img class="yk-r" alt="" src="'+base+h.k+'1.webp"><img class="yk-s" alt="" src="'+base+h.k+'2.webp"></div></div></div>'+cut(h);}).join('')+
    '<div class="ykb-n">'+BOSS[id]+'</div></div>'+(C.say?'<div class="ykb-say"><div class="ykb-t"></div></div>':'');
  T=B.querySelector('.ykb-t');
  if('IntersectionObserver' in window)new IntersectionObserver(function(e){B.classList.toggle('yk-off',!e[e.length-1].isIntersecting);}).observe(B);
  if('ResizeObserver' in window)new ResizeObserver(size).observe(B);
}
function size(){var w=B.clientWidth;if(!w)return;if(!B.gapOK&&B.nextElementSibling){B.gapOK=true;gap(B.nextElementSibling);}B.style.setProperty('--k',Math.min(w/94,4.7+Math.max(0,w-560)/94*.3).toFixed(3)+'px');}
/* 原本那句提示照抄過來；遊戲改了它，這裡跟著改 */
function copy(){while(T.firstChild)T.removeChild(T.firstChild);[].forEach.call(src0.childNodes,function(n){T.appendChild(n.cloneNode(true));});}
function gap(at){
  B.style.margin='0';var b=B.getBoundingClientRect(),n=at,p=B.previousElementSibling;
  while(n&&!n.getClientRects().length)n=n.nextElementSibling;
  while(p&&!p.getClientRects().length)p=p.previousElementSibling;
  if(!n||n.getBoundingClientRect().top-b.bottom<10)B.style.marginBottom='12px';
  if(p&&b.top-p.getBoundingClientRect().bottom<8)B.style.marginTop='10px';
}
/* 有些遊戲每次回到列表都會整塊重畫，所以每次都檢查一下橫幅還在不在 */
function ensure(){
  q=false;if(dead)return;var f=find();if(!f)return;
  if(!ready){f.hide.forEach(function(e){e.classList.add('yk-wait');});return;}
  f.hide.forEach(function(e){if(!e.classList.contains('yk-gone')){e.classList.remove('yk-wait');e.classList.add('yk-gone');}});
  if(B.parentNode!==f.at.parentNode||B.nextElementSibling!==f.at){f.at.parentNode.insertBefore(B,f.at);B.gapOK=false;B.style.margin='0 0 12px';size();}
  if(T&&f.say!==src0){src0=f.say;if(mo)mo.disconnect();mo=new MutationObserver(copy);mo.observe(src0,{childList:true,characterData:true,subtree:true});copy();}
}
function soon(){if(!q){q=true;requestAnimationFrame(ensure);}}
/* 圖沒載到或等太久：整個收手，維持原本的畫面 */
function back(){if(ready||dead)return;dead=true;[].forEach.call(D.querySelectorAll('.yk-wait'),function(e){e.classList.remove('yk-wait');});}
function start(){
  if(D.querySelector('.ykb'))return;
  var w=D.createElement('style');w.textContent='.yk-wait{visibility:hidden!important}';D.head.appendChild(w);
  ensure();new MutationObserver(soon).observe(D.body,{childList:true,subtree:true});
  var n=0,tm=setTimeout(back,4000),list=[id+'.webp','bg'+g+'.jpg'];TEAM.forEach(function(h){list.push(h.k+'1.webp',h.k+'2.webp');});
  list.forEach(function(f){var i=new Image();i.onload=function(){if(++n===list.length&&!dead){clearTimeout(tm);make();ready=true;ensure();}};i.onerror=back;i.src=base+f;});
}
/* 登入檢查（只有名單上的學生能進、金湖不排名、陳刀測試帳號）在另一支 gate.js；拿掉下面這行就恢復原樣 */
if(/^(m7[a-e]|m8[a-e]|m9[a-ce]|q7[a-e]|q8[a-e]|q9[a-c])$/.test(id)&&!D.querySelector('script[data-ykgate]')){var gt=D.createElement('script');gt.src=base+'gate.js?b='+id+'&v=5';gt.setAttribute('data-ykgate','1');D.head.appendChild(gt);}
/* 答題和過關的畫面在另一支 play.js */
function more(){if(!/^(m7[a-e]|m8[a-e]|m9[a-ce]|q7[a-e]|q8[a-e]|q9[a-c])$/.test(id)||D.querySelector('script[data-ykplay]'))return;var p=D.createElement('script');p.src=base+'play.js?b='+id+'&v=7';p.setAttribute('data-ykplay','1');D.head.appendChild(p);}
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',function(){start();more();});else{start();more();}
})();
