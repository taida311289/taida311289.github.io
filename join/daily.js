/* 國文蘇軾圈、自然阿米寶、社會史帝寶共用：登入後第一眼的「今天要做的事」
   用法：放在遊戲所有程式的最後面  <script src="../join/daily.js?v=1" data-g="guowen"></script>
   第 1 件＝複習前幾天的題目（最多 5 題；沒有要複習的那天不會出現），第 2 件＝打下一關（10 題答對 6 題就算，不一定要過關）。
   兩件都做完，當天領 1 個「今日限定」。一天只有 1 個，不加養成分、不進排行榜，所以重打也刷不到。
   紀錄跟著原本的進度一起存：REC.dy＝今天做到哪裡、REC.ds＝哪幾天做完。原本的題目、分數、寶寶、獎品、錯題本都沒有改。 */
(function(){'use strict';
var me=document.currentScript,K=me.dataset.g,ROOT=me.src.replace(/join\/daily\.js.*$/,''),NEED=6,REV=5;
var C={
 guowen:{n:'蘇寶',grow:1,it:[['一杯好茶','1f375'],['一卷詩稿','1f4dc'],['紅燈籠','1f3ee'],['西湖荷花','1fab7'],['一條鮮魚','1f41f'],['夜讀燭火','1f56f'],['老水牛','1f402'],['赤壁小船','1f6f6'],['東坡好菜','1f372'],['一匹駿馬','1f40e'],['一幅名畫','1f5bc'],['中秋明月','1f319']]},
 bio:{n:'寶寶',grow:0,it:[['向日葵','1f33b'],['海螺','1f41a'],['小瓢蟲','1f41e'],['紅楓葉','1f341'],['熱帶魚','1f420'],['藍蝴蝶','1f98b'],['小企鵝','1f427'],['梅花鹿','1f98c'],['海豚','1f42c'],['藍寶石','1f48e'],['望遠鏡','1f52d'],['彩虹','1f308']]},
 steve:{n:'史帝寶',grow:1,it:[['古陶罐','1f3fa'],['弓箭','1f3f9'],['大帆船','26f5'],['沙漠駱駝','1f42a'],['和平鴿','1f54a'],['大象','1f418'],['蒸汽火車','1f682'],['跨海大橋','1f309'],['歐洲城堡','1f3f0'],['自由女神','1f5fd'],['大郵輪','1f6a2'],['國王皇冠','1f451']]}}[K];
if(!C||typeof goMap!=='function')return;
var IT=C.it,MAX=IT.length,pic=function(i,c){return '<img class="dyi'+(i>=MAX?' au':'')+(c?' '+c:'')+'" src="'+ROOT+'steve/m/i/'+IT[i%MAX][1]+'.webp" alt="">';},nm=function(i){return (i>=MAX?'金色':'')+IT[i%MAX][0];};
var $$=function(i){return document.getElementById(i);};
/* ---------- 今天的紀錄 ---------- */
function dy(){var t=today();if(!REC.dy||REC.dy.d!==t)REC.dy={d:t,n:0,l:0,b:0,o:0};if(!Array.isArray(REC.ds))REC.ds=[];return REC.dy;}
var POOL=ALL.flat().concat(BOSSQ);
/* 前幾天留下來、今天該複習的題目：答錯還沒救回來的，或隔天（隔幾天）該再答一次的 */
function old(q){var s=streak(q.id),g=today()-(REC.qd[q.id]||0);return s>=0&&g>=1&&(s===0||(q.boss?accGame.wset.has(String(q.id)):g>=GAP[s]));}
function pickRev(n){var L=shuf(POOL.filter(old)),out=[],has=function(q){return out.indexOf(q)>=0;},grow=false;
  /* 先挑「答對就會長大」的那幾題：同一關 3 個觀念都隔天還記得，寶寶就長大 */
  if(C.grow)for(var l=0;l<NL&&!grow;l++){var ts=[0,1,2].map(function(k){return l*3+k;}).filter(function(t){return REC.st[t]<2;});if(!ts.length)continue;
    var c=ts.map(function(t){return L.filter(function(q){return !q.boss&&q.t===t&&streak(q.id)>=1;})[0];});if(c.every(Boolean)&&c.length<=n){out=c;grow=true;}}
  var w=function(q){return (streak(q.id)===0?0:2)+(accGame.wset.has(String(q.id))?0:1);};
  L.sort(function(a,b){return w(a)-w(b)||(REC.qd[a.id]||0)-(REC.qd[b.id]||0);}).forEach(function(q){if(out.length<n&&!has(q))out.push(q);});
  var g=0;for(var i=0;i<NL;i++)if([0,1,2].every(function(k){return REC.st[i*3+k]>=2;}))g++;
  return {list:out,grow:grow&&g+1>(+REC.gs||0)&&g+1<AGES.length,bad:out.some(function(q){return streak(q.id)===0;})};}
var passed=function(i){return typeof passedL==='function'?passedL(i):i<(REC.lv.cleared||0);};
/* 下一關：第一個還沒過的；全部過了就打段考魔王，魔王也打過就練最不熟的那一關 */
function target(){for(var i=0;i<NL;i++)if(!passed(i))return {L:i};if((REC.boss||0)<60)return {boss:1};
  var b=0,m=9;for(i=0;i<NL;i++){var f=memo(i)/ALL[i].length;if(f<m){m=f;b=i;}}return {L:b,again:1};}
function plan(){var d=dy(),left=Math.min(REV-Math.min(REV,d.n),POOL.filter(old).length),T=[];
  if(d.n||left)T.push({k:'rev',left:left,ok:!left});T.push({k:'lv',ok:!!d.l});
  return {T:T,done:T.filter(function(x){return x.ok;}).length,all:T.every(function(x){return x.ok;})};}
/* 兩件都做完：今天記一格（同一天只會記一次） */
function stamp(){var d=dy();if(plan().all&&REC.ds.indexOf(d.d)<0){REC.ds.push(d.d);return true;}return false;}
var today1=function(){return REC.ds.indexOf(today())>=0;},idx=function(){return today1()?REC.ds.length-1:REC.ds.length;};
var tmr=function(){var t=today()+1;return POOL.filter(function(q){var s=streak(q.id);return s>=0&&(s===0||(!q.boss&&t-(REC.qd[q.id]||0)>=GAP[s]));}).length;};
/* ---------- 畫面 ---------- */
function text(x){if(x.k==='rev'){var d=dy(),p=pickRev(x.left||REV);return x.ok?{b:'複習 '+d.n+' 題',s:''}:{b:d.n?'再複習 '+x.left+' 題':'複習 '+x.left+' 題',s:p.grow?'全部答對，'+C.n+'就會長大！':p.bad?'先把之前答錯的救回來':'隔天還記得，才算真的記牢'};}
  var t=target(),d2=dy();if(x.ok)return {b:d2.m||'打一關',s:''};
  if(t.boss)return {b:'打段考魔王',s:d2.b?'今天最好答對 '+d2.b+' 題，12 題就算完成':'20 題答對 12 題就算完成'};
  return {b:(t.again?'再練第 ':'打第 ')+(t.L+1)+' 關',s:d2.b?'今天最好答對 '+d2.b+' 題，'+NEED+' 題就算完成':LVS[t.L][0]+'・答對 '+NEED+' 題就算完成'};}
function go(k){if(k==='rev'){var p=plan().T.filter(function(x){return x.k==='rev';})[0];if(!p||!p.left)return goMap();begin(shuf(pickRev(p.left).list),{L:-1,rev:true});return;}
  var t=target();t.boss?startBoss():setMode(t.L);}
function bag(){var n=REC.ds.length,m=n>MAX||(n===MAX&&!today1())?MAX:0;return '<div class="dybag">'+IT.map(function(x,i){var j=i+m,on=j<n;return '<span class="'+(on?'':'off')+'">'+pic(j)+'<b>'+(on||j===n?nm(j):'？')+'</b></span>';}).join('')+'</div>';}
function card(){var p=plan(),d=dy(),i=idx(),h='',nx=p.T.filter(function(x){return !x.ok;})[0];
  if(today1()){var tm=tmr();h='<div class="dyh"><b>今天的事做完了！</b></div><div class="dyp big">'+(d.o?pic(i):'<img class="dyi sh" src="'+ROOT+'steve/m/i/1f381.webp" alt="">')+'<div><small>今日限定</small><b>'+nm(i)+'</b></div></div>'
    +(d.o?'<p class="dym">明天回來'+(tm?'複習 '+Math.min(REV,tm)+' 題':'打下一關')+'，<br>再領「'+nm(i+1)+'」！</p>':'<button type="button" class="btn big red" data-a="open">打開今日限定</button>');}
  else{h='<div class="dyh"><b>今天要做的事</b>'+(p.T.length>1?'<em>'+p.done+' / '+p.T.length+'</em>':'')+'</div>'
    +p.T.map(function(x,k){var t=text(x);return '<button type="button" class="dyr'+(x.ok?' ok':x===nx?' nx':'')+'" data-a="'+x.k+'"'+(x.ok?' disabled':'')+'><i>'+(x.ok?'✓':p.T.length>1?k+1:'➜')+'</i><span><b>'+t.b+'</b>'+(t.s?'<small>'+t.s+'</small>':'')+'</span></button>';}).join('')
    +'<div class="dyp">'+pic(i)+'<div><small>做完就領今日限定</small><b>'+nm(i)+'</b></div></div>'
    +'<button type="button" class="btn big red" data-a="'+nx.k+'">'+(p.done||d.n?'繼續：':'開始：')+text(nx).b+'</button>';}
  return h+'<button type="button" class="dyb" data-a="bag">限定收藏 '+Math.min(REC.ds.length,MAX*2)+' / '+(REC.ds.length>MAX?MAX*2:MAX)+' ▾</button><div class="dybg" hidden>'+bag()+'</div>';}
function wire(e){e.querySelectorAll('[data-a]').forEach(function(b){b.onclick=function(){var a=b.dataset.a;if(a==='bag'){var g=e.querySelector('.dybg');g.hidden=!g.hidden;b.textContent=b.textContent.replace(/[▾▴]/,g.hidden?'▾':'▴');}else if(a==='open')open();else go(a);};});}
function render(){var m=$$('map');if(!m||!USER||!REC||!m.classList.contains('on'))return;if(stamp()){saveRec();syncSave();}var e=$$('daily');if(!e){e=document.createElement('section');e.id='daily';e.className='dy t-'+K;e.setAttribute('aria-label','今天要做的事');m.prepend(e);}
  e.innerHTML=card();m.classList.toggle('dyon',!today1());wire(e);}
/* 打開今日限定 */
function open(){var d=dy(),i=idx(),tm=tmr(),o=document.createElement('div');d.o=1;saveRec();syncSave();o.className='dyov';
  o.innerHTML='<div class="dypop" role="dialog" aria-label="今日限定"><i class="dyray"></i><small>今日限定</small>'+pic(i,'lg')+'<h3>'+nm(i)+'</h3><p>明天回來'+(tm?'複習 '+Math.min(REV,tm)+' 題':'打下一關')+'，<br>再領「'+nm(i+1)+'」！</p><button type="button" class="btn big red">收下</button></div>';
  document.body.appendChild(o);SFX.badge();setTimeout(function(){confetti(110);},180);o.querySelector('.btn').onclick=function(){o.remove();goMap();if(WAIT){WAIT=0;setTimeout(function(){ASK.call(accGame);},900);}};}
/* 結算畫面：這一輪有做到今天的事，才出現 */
function result(was){var b=$$('resBox'),r=b&&b.querySelector('.rbtns');if(!r||!USER)return;var d=dy(),p=plan(),e=document.createElement('div');e.className='dy res t-'+K;
  if(was.all)return;
  var L=b.querySelectorAll('.rmsg,.gain'),at=L[L.length-1],put=function(){at&&at.parentNode===b?at.after(e):r.before(e);};   /* 放在分數下面，不用往下滑就看得到 */
  if(p.all){e.innerHTML='<div class="dyh"><b>今天的事做完了！</b>'+(p.T.length>1?'<em>'+p.done+' / '+p.T.length+'</em>':'')+'</div><button type="button" class="btn big red" data-a="open">打開今日限定</button>';}
  else{var nx=p.T.filter(function(x){return !x.ok;})[0],t=text(nx);if(p.done>was.done)e.innerHTML='<div class="dyh"><b>今天要做的事</b><em>'+p.done+' / '+p.T.length+'</em></div><button type="button" class="btn big red" data-a="'+nx.k+'">下一件：'+t.b+'</button>';
    else if(was.try){e.innerHTML='<div class="dyh one"><b>今天要做的事</b><span>'+t.s+'</span></div>';put();return;}else return;}
  r.querySelectorAll('.btn.red').forEach(function(x){x.classList.remove('red');x.classList.add('ghost');});put();wire(e);}
/* 「寫 50 字心得送 10 天」的視窗會蓋住今天要做的事：今天的事還沒做完先不跳，領完今日限定再跳 */
var WAIT=0,ASK=accGame.askReview;accGame.askReview=function(){if(USER&&REC&&!today1()){WAIT=1;return;}ASK.call(accGame);};
/* ---------- 接到原本的遊戲 ---------- */
var _mk=mark;mark=function(q,ok,soft){var w=old(q),r=_mk(q,ok,soft);if(w&&!old(q))dy().n++;return r;};
var wrapF=function(f,boss){return function(g){var d=dy(),t=target(),hit=boss?!!t.boss:!G.rev&&!t.boss&&t.L===G.L,was={done:G.dy0||0,all:!!G.dyA,try:false};   /* dy0、dyA＝這一輪開始時做完幾件 */
  if(!d.l&&hit){d.b=Math.max(d.b||0,G.r);if(G.r>=(boss?12:NEED)){d.l=1;d.m=boss?'打段考魔王':(t.again?'再練第 ':'打第 ')+(t.L+1)+' 關';}else was.try=true;}
  stamp();f(g);result(was);};};
finish=wrapF(finish,false);finishBoss=wrapF(finishBoss,true);
var _bg=begin;begin=function(l,o){var p=plan();_bg(l,o);if(PLAYING&&G){G.dy0=p.done;G.dyA=p.all;}};
var _gm=goMap;goMap=function(){_gm.apply(this,arguments);render();};
/* 換手機：兩邊的紀錄合在一起 */
var _mr=mergeRec;mergeRec=function(r){var k=_mr(r);if(k&&r){if(Array.isArray(r.ds)){if(!Array.isArray(REC.ds))REC.ds=[];r.ds.forEach(function(x){x=Math.floor(+x);if(x>0&&REC.ds.indexOf(x)<0)REC.ds.push(x);});REC.ds.sort(function(a,b){return a-b;});}
  var a=r.dy;if(a&&typeof a==='object'&&a.d===today()){var d=dy();['n','l','b','o'].forEach(function(x){d[x]=Math.max(+d[x]||0,+a[x]||0);});if(!d.m&&a.m)d.m=String(a.m).slice(0,12).replace(/[<>&"]/g,'');}}return k;};
var st=document.createElement('style');st.textContent=
'.dy{--a:#c8321f;--ln:#d9a94e;--bg:#fffaf0;--tx:#33190f;--sb:#7d5b46;--sf:#fff1cf;position:relative;z-index:5;box-sizing:border-box;margin:8px 0 14px;padding:16px 16px 10px;border-radius:22px;background:var(--bg);color:var(--tx);box-shadow:0 0 0 2px var(--ln),0 12px 24px -10px rgba(40,20,0,.5);text-align:left;word-break:keep-all;overflow-wrap:anywhere}'
+'.dy.t-bio{--a:#3f9a1f;--ln:#9fcf66;--bg:#fffff8;--tx:#24361f;--sb:#55694b;--sf:#eef8dc}.dy.t-steve{--a:#e0650f;--ln:#e3bf80;--bg:#fffdf5;--tx:#3b2411;--sb:#7b5b38;--sf:#fff1cd}'
+'.dyh{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:0 2px 10px}.dyh b{font-size:21px;font-weight:900;line-height:1.3}.dyh em{flex:none;font-style:normal;font-weight:900;font-size:16px;padding:2px 12px;border-radius:99px;background:var(--a);color:#fff}'
+'.dyr{display:flex;align-items:center;gap:12px;width:100%;min-height:62px;margin:0 0 8px;padding:8px 12px;border:0;border-radius:16px;background:var(--sf);color:inherit;font:inherit;text-align:left;cursor:pointer}.dyr i{flex:none;width:32px;height:32px;border-radius:50%;display:grid;place-items:center;background:#fff;box-shadow:inset 0 0 0 2px var(--ln);font-style:normal;font-weight:900;font-size:17px}.dyr.nx i{background:var(--a);color:#fff;box-shadow:none}'
+'.dyr b{display:block;font-size:19px;font-weight:900;line-height:1.3}.dyr small{display:block;font-size:14px;font-weight:700;color:var(--sb);line-height:1.4}.dyr.ok{min-height:46px;cursor:default;background:none}.dyr.ok b{font-size:17px;color:var(--sb)}.dyr.ok i{background:#2f9d55;color:#fff;box-shadow:none}'
+'.dyp{display:flex;align-items:center;gap:12px;margin:10px 4px 12px}.dyi{flex:none;width:50px;height:50px;object-fit:contain;filter:drop-shadow(0 4px 4px rgba(60,30,0,.25))}.dyi.au{filter:sepia(1) saturate(3.4) hue-rotate(-8deg) brightness(1.05) drop-shadow(0 4px 4px rgba(60,30,0,.25))}.dyp small{display:block;font-size:14px;font-weight:700;color:var(--sb)}.dyp b{font-size:18px;font-weight:900}.dyp.big .dyi{width:72px;height:72px}.dyp.big b{font-size:21px}'
+'.dy .btn{display:block;width:100%;margin:0}.dym{margin:0 4px 4px;font-size:16px;font-weight:700;line-height:1.6}.dyb{display:block;margin:8px auto 0;padding:6px 10px;border:0;background:none;color:var(--sb);font:inherit;font-size:14px;font-weight:700;cursor:pointer}'
+'.dybag{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px 6px;padding:8px 0 10px}.dybag span{text-align:center}.dybag .dyi{display:block;margin:0 auto 4px;width:46px;height:46px}.dybag b{display:block;font-size:13px;font-weight:700;line-height:1.3}.dybag .off .dyi{filter:grayscale(1) brightness(.55);opacity:.28}.dybag .off b{color:var(--sb)}'
+'.dy.res{margin:14px 0;box-shadow:0 0 0 2px var(--ln);padding:14px}.dy.res .dyh b{font-size:19px}.dyh.one{display:block;margin:0 2px}.dyh.one span{display:block;font-size:15px;font-weight:700;color:var(--sb)}'
+'.dyi.sh{animation:dysh 1.5s ease-in-out infinite}@keyframes dysh{0%,60%,100%{transform:none}68%,84%{transform:rotate(-9deg) scale(1.06)}76%,92%{transform:rotate(9deg) scale(1.06)}}'
+'.dyov{position:fixed;inset:0;z-index:230;display:grid;place-items:center;padding:18px;background:rgba(30,16,10,.72)}.dypop{position:relative;width:100%;max-width:350px;box-sizing:border-box;padding:26px 20px 22px;border-radius:28px;background:#fffdf4;color:#3b2411;text-align:center;overflow:hidden;animation:dyin .45s cubic-bezier(.2,1.5,.4,1) both;word-break:keep-all}.dypop>*{position:relative}.dypop small{font-size:16px;font-weight:900;color:#a35a00}.dypop h3{margin:6px 0 8px;font-size:28px;font-weight:900}.dypop p{margin:0 0 18px;font-size:17px;font-weight:700;line-height:1.6}.dypop .btn{width:100%}'
+'.dyi.lg{display:block;width:150px;height:150px;margin:14px auto 0;animation:dyin .6s .15s cubic-bezier(.2,1.6,.4,1) both}.dypop .dyray{position:absolute;left:50%;top:136px;width:520px;height:520px;margin:-260px;background:repeating-conic-gradient(#ffe9a6 0 12deg,transparent 12deg 24deg);-webkit-mask:radial-gradient(#000 10%,transparent 62%);mask:radial-gradient(#000 10%,transparent 62%);animation:dyrt 24s linear infinite}@keyframes dyin{from{transform:scale(.6);opacity:0}}@keyframes dyrt{to{transform:rotate(1turn)}}'
+'#map.dyon #goNow{display:none}html.lux #map #daily+#babyBox{margin-top:0!important}'
+'@media(min-width:660px){#daily{max-width:560px;margin-left:auto;margin-right:auto}}'
+'@media(min-width:960px){#map.on>#daily.t-steve{grid-column:1;grid-row:1;width:100%;max-width:none}#map.on>#daily.t-steve~#babyBox{grid-row:2!important}#map.on>#daily.t-steve~#heroBox{grid-row:3!important}#map.on>#daily.t-steve~#levels{grid-row:1/5!important}}'
+'@media(prefers-reduced-motion:reduce){.dyi,.dypop,.dyray{animation:none!important}}';
document.head.appendChild(st);
render();
window.DAILY={plan:plan,render:render,old:old};
})();
