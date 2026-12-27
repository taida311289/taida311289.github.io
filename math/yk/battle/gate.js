/* 斬妖隊 共用的登入檢查（二段、三段每一個遊戲都由 battle.js 帶進來）
   1. 只有補習班名單上的學生能進：打姓 → 點自己的名字，不用密碼。名單跟國社自英同一份，這個檔案裡沒有任何學生名字。
   2. 金湖的學生可以玩，成績只留在他自己的手機，不送出、不排名。
   3. 老師的測試帳號「陳刀」：打完整名字就進，每一關都打開，成績不送出。
   名單檢查不到登入畫面時什麼都不動；其他學生的成績照原樣送出。 */
(function(){
'use strict';
if(window.__ykGate)return;window.__ykGate=1;
var D=document,T='陳刀',API='https://script.google.com/macros/s/AKfycbw4zcJ-BVaxeMGRfrmUQafKK5TgLCVjMinRKdgnLYJz45-9-DrynPVpubtdmRwZCf2bgQ/exec';
var IN='#nm,#inName,#iName',GO='#goBtn,#go,#btnStart,#bLogin,button[onclick="doLogin()"]',BOX='#clsg,#clsgrid,#clsGrid,#clsBox,.classes,.schools',OUT='#swapBtn,#swap,#swBtn,#sw,#btnSwap,#bSwitch,button[onclick="logout()"]';
var me=D.currentScript||D.querySelector('script[src*="gate.js"]'),id=window.__ykId||((me&&me.src||'').match(/[?&]b=(\w+)/)||[])[1]||'',G=id.charAt(1);
if(!/^[789]$/.test(G))return;
/* 數學在金城上課、英文在金湖上課的學生，數學要算金城（只放代碼，不放名字） */
var KEEP={sdnpir9:1,sm0k2eg:1};
function hash(s){var h=2166136261;for(var i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0;}return 's'+h.toString(36);}
function get(k){try{return JSON.parse(localStorage.getItem(k));}catch(e){return null;}}
function put(k,v){try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v));}catch(e){}}
/* 同一個人名單上有兩種寫法時，用他一直在用的那個（只放代碼） */
function clean(s){s=clean0(s);return hash(s)==='s1e5ccpi'?s.replace('誠','成'):s;}
function clean0(s){return String(s||'').replace(/\s/g,'').replace(/\(/g,'（').replace(/\)/g,'）').replace(/宷/g,'寀').replace(/陈/g,'陳');}
/* 遊戲自己的變數（每個遊戲叫法不同） */
function who(){var u=null;try{if(typeof USER!=='undefined')u=USER;}catch(e){}try{if(!u&&typeof ME!=='undefined')u=ME;}catch(e){}return u&&typeof u.name==='string'?u:null;}
function rec(){try{return typeof REC!=='undefined'?REC:null;}catch(e){return null;}}
function busy(){try{return typeof PLAYING!=='undefined'&&!!PLAYING;}catch(e){return false;}}
function classes(){try{return CLASSES;}catch(e){return null;}}
var pend='',H='',own=false;   /* H＝這個遊戲的金湖班名；own＝遊戲本來就有金湖班 */

/* ---------- 名單 ---------- */
var cache={};
function ask(c,g,q){return Promise.race([new Promise(function(_,no){setTimeout(function(){no(new Error('slow'));},15000);}),ask0(c,g,q)]);}
function ask0(c,g,q){return fetch(API,{method:'POST',body:JSON.stringify({fn:'find',arg:{campus:c,grade:g,q:q}})}).then(function(r){return r.json();}).then(function(j){if(!j.ok)throw new Error(j.error);return j.data.list;});}
function list(g,q){var k=g+q;return cache[k]||(cache[k]=Promise.all([ask('金城',g,q),ask('金湖',g,q)]).then(function(a){
  var o=[],m={},add=function(x,h){var n=clean(x.n),t=clean(x.t||x.n);if(n===T)return;if(!m[n]){m[n]={n:n,t:t,g:g,h:false};o.push(m[n]);}if(h&&!KEEP[hash(g+n)])m[n].h=true;};
  a[0].forEach(function(x){add(x,false);});a[1].forEach(function(x){add(x,true);});return o;}).catch(function(e){delete cache[k];throw e;}));}
function hit(L,n){return L.filter(function(x){return x.t.indexOf(n)===0||x.n.indexOf(n)===0;});}
function bare(s){return s.replace(/（.*$/,'');}
/* 先找這個年級，沒有再找其他國中年級（名字對就能進） */
function look(n){var c=classes()||[],first=[G];if(G!=='9'&&c.some(function(x){return /^9/.test(x);}))first.push('9');
  var rest=['7','8','9'].filter(function(g){return first.indexOf(g)<0;}),all=function(gs){return Promise.all(gs.map(function(g){return list(g,n[0]);})).then(function(a){return [].concat.apply([],a);});};
  return all([G]).then(function(L){var m=hit(L,n);if(m.length)return m;return all(first.slice(1).concat(n.length>1?rest:[])).then(function(L2){return hit(L2,n);});});}
function exact(L,n){if(L.filter(function(x){return bare(x.t)===n;}).length>1)return null;return L.filter(function(x){return x.n===n||x.t===n;})[0]||(function(m){return m.length===1?m[0]:null;})(L.filter(function(x){return bare(x.n)===n;}))||null;}

/* ---------- 登入畫面 ---------- */
var inp=null,box=null,sel=null,seq=0,say='';
function vis(e){return !!(e&&e.isConnected&&e.getClientRects().length);}
function opts(){var b=D.querySelector(BOX);return b?[].slice.call(b.querySelectorAll('button,input[type=radio]')):[];}
function name(o){return o.tagName==='INPUT'?o.value:(o.getAttribute('data-c')||o.textContent.trim());}
function cur(){var o=opts().filter(function(x){return x.tagName==='INPUT'?x.checked:/(^| )(sel|on)( |$)/.test(x.className);})[0];return o?name(o):'';}
function pickCls(f){var o=opts().filter(function(x){return f(name(x));})[0];if(o&&name(o)!==cur())o.click();return !!o;}
function css(){if(D.getElementById('ykgCss'))return;var s=D.createElement('style');s.id='ykgCss';s.textContent=
  '.ykg{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 4px;text-align:left;font-family:inherit}.ykg:empty{display:none}.ykg p{flex:1 0 100%;margin:0;padding:8px 12px;border-radius:10px;background:#fff3c4;color:#5c4300;font-size:15px;font-weight:700;line-height:1.5}'+
  '.ykg p.bad{background:#fde3e0;color:#8f1d12}.ykg button{all:unset;box-sizing:border-box;cursor:pointer;min-height:44px;padding:6px 14px;border-radius:12px;border:2px solid #e07b1a;background:#fff;color:#2b2522;font-size:18px;font-weight:800;line-height:1.5}.ykg button:focus-visible{outline:3px solid #1c6fe0}.ykg button small{font-size:13px;margin-left:5px;color:#7a5a30}'+
  '.ykg-bg{position:fixed;inset:0;z-index:100000;background:rgba(12,10,30,.7);display:flex;align-items:center;justify-content:center;padding:16px}.ykg-c{width:100%;max-width:380px;box-sizing:border-box;background:#fff;color:#2b2522;border-radius:20px;padding:22px 20px 18px;text-align:center;font-family:"Noto Sans TC","PingFang TC","Microsoft JhengHei",sans-serif}.ykg-c b{display:block;margin:0 0 8px;font-size:22px;font-weight:900;color:#b3261e}.ykg-c span{display:block;margin:0 0 16px;font-size:16px;line-height:1.65;color:#4a403a}.ykg-c button{all:unset;box-sizing:border-box;display:block;width:100%;min-height:50px;line-height:50px;border-radius:14px;background:#d9480f;color:#fff;font-size:18px;font-weight:900;cursor:pointer}';D.head.appendChild(s);}
function pop(h,t){css();var o=D.querySelector('.ykg-bg');if(o)o.remove();var b=D.createElement('div');b.className='ykg-bg';b.innerHTML='<div class="ykg-c" role="alertdialog" aria-modal="true"><b></b><span></span><button type="button">我知道了</button></div>';
  b.querySelector('b').textContent=h;b.querySelector('span').textContent=t;b.querySelector('button').onclick=function(){b.remove();if(inp&&vis(inp))inp.focus();};D.body.appendChild(b);b.querySelector('button').focus();}
function no(n){pop('非班內生不能玩','名單裡找不到「'+n+'」。這是補習班學生專屬的遊戲，如果你是班內生，請看看名字有沒有打錯，或找班導幫忙。');}
function tell(t,bad){if(!box)return;box.textContent='';if(t){var p=D.createElement('p');p.textContent=t;if(bad)p.className='bad';box.appendChild(p);}}
function choose(x){sel=x;inp.value=x.n;setCls();tell(x.h?'金湖的同學，歡迎！可以玩，成績不列入排名。':cur()?'':'再選你的班級');}
function setCls(){if(!sel)return;var jh=function(c){return /^金湖/.test(c);},c=cur();
  if(sel.h){pickCls(jh);return;}
  if(sel.g==='9'&&G!=='9'&&pickCls(function(n){return /^9/.test(n);}))return;
  var o=opts().map(name).filter(function(n){return !jh(n);});if(o.length===1)pickCls(function(n){return n===o[0];});}
function show(m){box.textContent='';var p=D.createElement('p');p.textContent='點你的名字';box.appendChild(p);m.slice(0,60).forEach(function(x){var b=D.createElement('button');b.type='button';b.textContent=x.t;if(x.g!==G){var s=D.createElement('small');s.textContent=x.g+' 年級';b.appendChild(s);}b.onclick=function(){choose(x);};box.appendChild(b);});}
/* 打字就找名字；done＝按了開始才檢查 */
function check(done){
  var n=clean(inp.value),my=++seq;sel=null;
  if(!n||!/[\u3400-\u9fff]/.test(n[0])){tell(done&&n?'請打中文名字':'',1);return;}
  if(n===T){tell('');if(!cur()){var a=opts()[0];if(a)a.click();}return;}   /* 沒選班級就幫他選第一個，有的遊戲沒選班級按鈕是灰的 */
  if(!box.querySelector('button'))tell('找名字中…');
  look(n).then(function(m){if(my!==seq)return;var e=exact(m,n);
    if(e&&(done||m.length===1||n.length>2)){choose(e);if(done)press();return;}
    if(m.length){show(m);return;}
    tell('名單裡找不到這個名字，請看看有沒有打錯。',1);if(done||n.length>2)no(n);
  }).catch(function(){if(my!==seq)return;
    var k=(get('ykKnow')||{})[n];if(k){choose(k);if(done)press();return;}   /* 這支手機以前對過的名字，名單讀不到也能進 */
    tell('名單現在讀不到，不是你的名字有問題。看一下網路，等一下再按一次開始；一直不行請跟班導說。',1);});
}
/* 開始鈕：先認代號，認不得就找登入框後面寫著「開始…」的那一顆 */
var ADM=/管理|老師/;   /* 有的遊戲「管理員登入」用的代號跟別的遊戲的開始鈕一樣，要排除 */
var ST=/^\W*(開始|出發|進入|登入)/;
function isGo(b){return !!b&&b.tagName==='BUTTON'&&vis(b)&&!ADM.test(b.textContent)&&!!inp&&!!(inp.compareDocumentPosition(b)&4)&&(b.matches(GO)||ST.test(b.textContent)||(!!inp.form&&b.form===inp.form&&b.type==='submit'));}
function go(){var L=[].slice.call(D.querySelectorAll('button')).filter(isGo);return L.filter(function(b){return b.matches(GO)&&ST.test(b.textContent);})[0]||L.filter(function(b){return b.matches(GO);})[0]||L[0]||null;}
function isOut(b){return b.matches(OUT)||(!!who()&&/^\W*換人\W*$/.test(b.textContent));}
function press(){var b=go();if(b&&cur())b.click();}
function stop(e){e.preventDefault();e.stopImmediatePropagation();}
/* 按開始：名字對了才放行，後面全部是遊戲原本的登入 */
function guard(e){
  if(!inp||!vis(inp))return;var n=clean(inp.value);if(!n)return;
  if(n===T){inp.value=T;if(!cur()){var a=opts()[0];if(a)a.click();}ready(T,cur(),null);return;}
  if(!sel||sel.n!==n){stop(e);check(true);return;}
  inp.value=sel.n;setCls();var c=cur();if(!c)return;   /* 沒選班級：讓遊戲自己提醒 */
  if(!sel.h&&/^金湖/.test(c)){stop(e);tell('你在金城的名單，請選金城的班級。',1);return;}
  ready(sel.n,c,sel);
}
function ready(n,c,x){pend=n;if(x){carry(n,c);var kn=get('ykKnow')||{};kn[n]={n:n,t:x.t,g:x.g,h:x.h};put('ykKnow',kn);}put('ykOk',{n:n,c:c});setTimeout(after,0);setTimeout(after,400);setTimeout(function(){after();pend='';},1500);}
function attach(){
  var i=D.querySelector(IN);if(!i||i===inp||i.type==='password')return;inp=i;css();sel=null;
  box=D.createElement('div');box.className='ykg';box.setAttribute('aria-live','polite');var p=i.closest('label')||i;p.parentNode.insertBefore(box,p.nextSibling);
  i.placeholder='打你的姓，再點名字';i.addEventListener('input',function(){check(false);});
  addJH();if(say){tell(say,1);say='';}else if(clean(i.value)&&!who())check(false);
}
/* 班級多一個「金湖」 */
function addJH(){var b=D.querySelector(BOX);if(!b||!H)return;var o=opts();if(!o.length||o.some(function(x){return name(x)===H;}))return;
  var l=o[o.length-1],w=l.tagName==='INPUT'?l.closest('label'):l,k=w.cloneNode(true),r=k.tagName==='INPUT'?k:k.querySelector('input');
  if(r){r.value=H;r.checked=false;if(r.id)r.id+='j';(k.querySelector('span')||k).textContent=H;}else{k.textContent=H;if(k.hasAttribute('data-c'))k.setAttribute('data-c',H);k.className=k.className.replace(/(^| )(sel|on)(?= |$)/g,'');}
  w.parentNode.appendChild(k);}
function redraw(){['goLogin','showLogin','renderLogin','loginScreen'].some(function(f){if(typeof window[f]!=='function')return false;try{window[f]();}catch(e){}return true;});}

/* ---------- 以前打錯字、只打名字、或選金城班的進度，接到現在的名字 ---------- */
function carry(n,c){
  var L=[],cs=(classes()||[]).slice();
  var same=function(o){o=clean(o);return o===n||o===bare(n)||(!roster(o)&&((o.length>1&&(n.indexOf(o)===0||n.slice(-o.length)===o||o.indexOf(n)>=0))||(o.length===n.length&&n.length>2&&o[0]===n[0]&&diff(o,n)===1)));};
  try{for(var i=0;i<localStorage.length;i++)L.push(localStorage.key(i));}catch(e){return;}
  L.forEach(function(k){cs.some(function(oc){var p=k.indexOf(oc+'|');if(p<0)return false;var m=k.slice(p+oc.length+1).match(/^(.*?)(-best|-badges)?$/);if(!m||!same(m[1])||(oc===c&&m[1]===n))return true;
    var nk=k.slice(0,p)+c+'|'+n+(m[2]||'');try{if(localStorage.getItem(nk)==null)localStorage.setItem(nk,localStorage.getItem(k));}catch(e){}return true;});});
  if(id==='q8b')try{var o=get(MEKEY);if(o&&same(o.name)){var a=RKEY+hsh(o.cls+'|'+o.name),b=RKEY+hsh(c+'|'+n);if(localStorage.getItem(b)==null&&localStorage.getItem(a)!=null)localStorage.setItem(b,localStorage.getItem(a));}}catch(e){}
}
var seen={};function roster(o){return !!seen[o];}
function diff(a,b){var d=0;for(var i=0;i<a.length;i++)if(a[i]!==b[i])d++;return d;}

/* ---------- 陳刀：每一關都打開 ---------- */
function isT(){var u=who();return pend?pend===T:!!u&&u.name===T;}
function full(r){if(!r)return false;var o=r.lv&&typeof r.lv==='object'?r.lv:r,n=Math.max(o.best&&typeof o.best==='object'?Object.keys(o.best).length:0,1);if(typeof o.cleared!=='number'||o.cleared>=n)return false;o.cleared=n;return true;}
function wrap(f,after){var a=window[f];if(typeof a!=='function')return;window[f]=function(){var r=a.apply(this,arguments);try{if(isT())after(r,arguments);}catch(e){}return r;};}
function best(){var ch=false;try{LEVELS.forEach(function(_,i){if(!BEST[i]||!(BEST[i].stars>=2)){BEST[i]=Object.assign({score:0},BEST[i],{stars:3});ch=true;}});}catch(e){}return ch;}
function openAll(){var a=full(rec()),b=id==='q9a'?false:best();return a||b;}
function after(){if(!isT())return;if(openAll()&&!busy()){if(id==='q8b'){try{setMode('map');}catch(e){}return;}['goMap','mapScreen','renderMap'].some(function(f){if(typeof window[f]!=='function')return false;try{window[f]();}catch(e){}return true;});}}

/* ---------- 不送出的成績 ---------- */
function mute(){var u=who();return !u?false:u.name===T?1:!own&&H&&u.cls===H?2:0;}
function note(w){var t=w===1?'測試帳號：這次分數不會記錄':'金湖的同學：成績只存在這台手機，不列入排名';[60,500].forEach(function(ms){setTimeout(function(){var k=D.createTreeWalker(D.body,4),n;while(n=k.nextNode())if(/已上傳給老師|成績上傳中/.test(n.data))n.data=t;},ms);});}
function trim(d){try{var f=function(x){return !(x&&typeof x==='object'&&(/^金湖/.test(x.cls||'')||x.name===T));};if(Array.isArray(d))return d.filter(f);if(d&&Array.isArray(d.rows))return Object.assign({},d,{rows:d.rows.filter(f)});}catch(e){}return d;}
function hook(){var g=window.google;if(!g||!g.script||!g.script.run||g.script.run.__yk)return;var real=g.script.run;
  var mk=function(s,f,u,hu){var o={__yk:1,withSuccessHandler:function(h){return mk(h,f,u,hu);},withFailureHandler:function(h){return mk(s,h,u,hu);},withUserObject:function(x){return mk(s,f,x,true);}};
    Object.keys(real).forEach(function(k){if(/^with/.test(k)||typeof real[k]!=='function')return;o[k]=function(){
      var w=/^(saveRound|submitRun)$/.test(k)?mute():0;if(w){note(w);setTimeout(function(){if(s)s(k==='submitRun'?{}:null,u);},40);return;}
      var r=real,h=s;if(s&&k==='getLeaderboard')h=function(d,x){return s(trim(d),x);};
      if(h)r=r.withSuccessHandler(h);if(f)r=r.withFailureHandler(f);if(hu)r=r.withUserObject(u);return r[k].apply(r,arguments);};});return o;};
  g.script.run=mk(null,null,undefined,false);}

/* ---------- 已經登入過的手機：在背景再對一次名單 ---------- */
function again(){var u=who();if(!u||!u.name||u.name==='老師'||u.teacher||u.admin)return;
  if(u.name===T){after();return;}
  var ok=get('ykOk');if(ok&&ok.n===u.name&&ok.c===u.cls)return;
  look(clean(u.name)).then(function(m){var x=m.filter(function(y){return y.n===u.name;})[0]||exact(m,clean(u.name)),v=who();if(!v||v.name!==u.name)return;
    if(x&&x.n===u.name&&(x.h===/^金湖/.test(u.cls))){put('ykOk',{n:u.name,c:u.cls});return;}
    if(busy()){setTimeout(again,20000);return;}
    say=x?(x.h?'你是金湖的同學，請重新按一次開始。':'請重新選你的名字和班級。'):'名單裡找不到「'+u.name+'」。打你的姓，再點自己的名字，以前的進度會接上。';
    var b=[].slice.call(D.querySelectorAll(OUT))[0]||[].slice.call(D.querySelectorAll('button')).filter(isOut)[0];if(!b)return;var msg=say;b.click();setTimeout(function(){attach();if(!inp)return;inp.value=x?x.n:'';if(x){sel=x;setCls();}tell(msg,1);say='';},50);
  }).catch(function(){});}

function start(){
  var c=classes();if(Array.isArray(c)){H=c.filter(function(x){return /^金湖/.test(x);})[0]||'';own=!!H;if(!H){H='金湖'+G+(G==='9'?'年級':'數');c.push(H);}}
  wrap('loadRec',function(){full(rec());});['newRec','blankRec'].forEach(function(f){wrap(f,function(r){full(r);});});wrap('loadLocal',best);
  if(typeof window.useRec==='function'){var ur=window.useRec;window.useRec=function(r){try{if(isT())full(r);}catch(e){}return ur.apply(this,arguments);};}
  hook();
  D.addEventListener('click',function(e){var t=e.target.closest&&e.target.closest('button');if(!t)return;if(isOut(t)){put('ykOk',null);sel=null;setTimeout(attach,0);return;}if(inp&&vis(inp)&&isGo(t))guard(e);},true);
  D.addEventListener('submit',function(e){if(inp&&inp.form===e.target)guard(e);},true);
  D.addEventListener('keydown',function(e){if(e.key!=='Enter'||e.target!==inp||e.isComposing||inp.form)return;stop(e);var b=go();if(b)b.click();},true);
  var i0=D.querySelector(IN);if(!who()&&vis(i0)){var v=i0.value;redraw();i0=D.querySelector(IN);if(v&&i0&&!i0.value)i0.value=v;}
  attach();
  new MutationObserver(function(){if(!inp||!inp.isConnected||!D.querySelector('.ykg'))attach();else if(vis(inp))addJH();}).observe(D.body,{childList:true,subtree:true});
  again();
  /* 萬一有遊戲繞過上面的檢查就登入，補查一次 */
  var last=(who()||{}).name||'';setInterval(function(){var u=who(),n=u&&u.name||'';if(n!==last){last=n;if(n)again();}},1500);
}
var l0=list;list=function(g,q){return l0(g,q).then(function(L){L.forEach(function(x){seen[x.n]=1;});return L;});};
if(D.readyState==='loading')D.addEventListener('DOMContentLoaded',start);else start();
})();
