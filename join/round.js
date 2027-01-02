/* 國文蘇軾圈、自然阿米寶、社會史帝寶共用：選段考。
   用法：<script src="../join/open.js"></script><script src="../join/round.js?v=6" data-key="gwGrade"></script> 放在遊戲主程式前面。
   a1＝上學期第一次段考（題目在各遊戲的 r5/年級.js，存檔和成績另外算）
   a2＝上學期第二次段考（題目在各遊戲的 r6/年級.js，存檔和成績另外算）
   a3＝上學期第三次段考（題目在 index.html 裡，原本的存檔和成績都沒變）
   b1＝下學期第一次段考（題目在各遊戲的 r2/年級.js，存檔和成績另外算）
   b2＝下學期第二次段考（題目在各遊戲的 r3/年級.js，存檔和成績另外算）
   b3＝下學期第三次段考（題目在各遊戲的 r4/年級.js，只有 7、8 年級；9 年級選到會停在上學期第三次段考並出現說明）
   以後再加一次段考：LIST 加一行（gr＝有這次段考的年級，不寫就是全部；dir＝題目資料夾、tag＝錯題本課名前面的記號），題目放進那個資料夾
   ★ 開放哪幾次給學生、一進來看到哪一次：改 join/open.js 那一行，這個檔案不用動 */
(function(){
var LIST=[{k:'a1',id:'115上-1',nm:'上學期第一次段考',full:'上學期第一次段考',dir:'r5',tag:'【上學期一段】'},{k:'a2',id:'115上-2',nm:'上學期第二次段考',full:'上學期第二次段考',dir:'r6',tag:'【上學期二段】'},{k:'a3',id:'115上-3',nm:'第三次段考',full:'上學期第三次段考'},{k:'b1',id:'115下-1',nm:'下學期第一次段考',full:'下學期第一次段考',dir:'r2',tag:'【下學期一段】'},{k:'b2',id:'115下-2',nm:'下學期第二次段考',full:'下學期第二次段考',dir:'r3',tag:'【下學期二段】'},{k:'b3',id:'115下-3',nm:'下學期第三次段考',full:'下學期第三次段考',dir:'r4',tag:'【下學期三段】',gr:'78'}];
var me=document.currentScript,q=new URLSearchParams(location.search),t=q.get('t'),g=q.get('g'),ss=function(v){try{if(v)sessionStorage.setItem('rdPick',v);return sessionStorage.getItem('rdPick');}catch(e){return v||null;}};
var has=function(k){return LIST.some(function(x){return x.k===k;});},of=function(k){return LIST.filter(function(x){return x.k===k;})[0];};
if(!/^[789]$/.test(g||''))try{g=JSON.parse(localStorage.getItem(me.dataset.key)||'null');}catch(e){}
if(!/^[789]$/.test(g||''))g='7';
/* 開放的段考（join/open.js）；「陳刀」或遊戲裡的老師後台登入後，全部都能選 */
var OPEN=(window.RD_OPEN||[]).filter(has);if(!OPEN.length)OPEN=['a3'];
var KEY={amyGrade:['zbUser'+(g==='7'?'':g),'zbPw'],gwGrade:['gw'+g+'User','gwPw'],sdGrade:['sd'+g+'User','sdPw']}[me.dataset.key]||[],TEST=window.ACC_TEST||'陳刀';
var isT=function(u,a){return !!(a||(u&&u.name===TEST));},tch=false;
try{tch=isT(JSON.parse(localStorage.getItem(KEY[0])||'null'),sessionStorage.getItem(KEY[1]));}catch(e){}
var can=function(k){return tch||OPEN.indexOf(k)>=0;};
/* 這個年級沒有這次段考：留在沒有限制的那一次，按鈕旁邊說明（記住的選擇不改，換回別的年級還在） */
var lack=function(k){var x=of(k);return !!(x&&x.gr&&x.gr.indexOf(g)<0);},no='';
var DEF=OPEN.filter(function(k){return !lack(k);})[0]||'a3',shut='',clean=function(){try{sessionStorage.removeItem('rdPick');var u=new URL(location.href);if(u.searchParams.has('t')){u.searchParams.delete('t');history.replaceState(null,'',u.toString());}}catch(e){}};
if(has(t)&&can(t))ss(t);else{if(!has(t))t=ss();if(!has(t))t=DEF;}
/* 網址或這支手機記著還沒開放的段考：回到現在開放的那一次 */
if(lack(t)){no=t;t=DEF;}
if(t!==DEF&&!can(t)){shut=t;t=DEF;clean();}
var K='#1d1b3a',O=' stroke="'+K+'" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"',H={
Tx:function(x,y,t,s,c,a){return '<text x="'+x+'" y="'+y+'" text-anchor="'+(a||'middle')+'" font-size="'+(s||15)+'" font-weight="900" fill="'+(c||K)+'">'+t+'</text>';},
Em:function(x,y,e,s){return '<text x="'+x+'" y="'+y+'" text-anchor="middle" font-size="'+(s||26)+'">'+e+'</text>';},
Ln:function(d,w,c,da){return '<path d="'+d+'" fill="none" stroke="'+(c||K)+'" stroke-width="'+(w||3)+'" stroke-linecap="round" stroke-linejoin="round"'+(da?' stroke-dasharray="'+da+'"':'')+'/>';},
Ar:function(x1,y1,x2,y2,c,w){var a=Math.atan2(y2-y1,x2-x1),h=10,p=function(t){return (x2-h*Math.cos(a+t)).toFixed(1)+' '+(y2-h*Math.sin(a+t)).toFixed(1);};return H.Ln('M'+x1+' '+y1+' L'+x2+' '+y2+' M'+p(.5)+' L'+x2+' '+y2+' L'+p(-.5),w||3,c);},
Rc:function(x,y,w,h,r,f){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(r||0)+'" fill="'+(f||'none')+'"'+O+'/>';},
Ci:function(x,y,r,f){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+(f||'none')+'"'+O+'/>';},
El:function(x,y,a,b,f){return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+a+'" ry="'+b+'" fill="'+(f||'none')+'"'+O+'/>';},
Pa:function(d,f){return '<path d="'+d+'" fill="'+(f||'none')+'"'+O+'/>';}};
var PAN=['#fff1bf','#e9f6ff','#ffe3ea'],tw=function(s){return Array.from(String(s)).reduce(function(a,c){return a+(c.charCodeAt(0)<256?.56:1);},0);},fsz=function(s,w,m){return Math.max(9,Math.min(m,Math.floor(w/Math.max(1,tw(s)))));};
var go=function(k){ss(k);var u=new URL(location.href);u.searchParams.set('t',k);u.searchParams.delete('wrong');location.href=u.toString();};
var say=function(k){return g+' 年級沒有'+of(k).full+'，請選別次段考。';};
/* 學生：開放的那一次放最大；沒開放的排成小小的灰色標籤，點了說明怎麼申請（私訊誰在 join/open.js 設定）。陳刀和老師後台：六次都能按 */
var ASK=window.RD_ASK||{name:'陳力老師',url:'https://www.facebook.com/grandpaskitchen'};
var ask=function(k){return k?'<b>'+of(k).full+'還沒開放</b><span>想先挑戰，很棒！私訊時寫上</span><span>名字、年級、想玩哪一次，就能申請。</span>':'<b>想先挑戰？</b><span>認真的你可以申請</span>';};
var btn=function(x,sub){var on=x.k===RD.k;return '<button type="button" data-t="'+x.k+'" class="'+(on?'on':'')+(lack(x.k)?' lack':'')+'" aria-pressed="'+on+'"><small>'+x.full.slice(0,3)+'</small><b>'+x.full.slice(3)+'</b>'+(sub?'<i>'+sub+'</i>':'')+'</button>';};
var bar=function(big){var d=document.createElement('div'),me=LIST.filter(function(x){return !lack(x.k);}),op=me.filter(function(x){return can(x.k);}),cl=me.filter(function(x){return !can(x.k);}),one=op.length===1,h='';
 d.className='rdbar'+(big?' big':'');d.setAttribute('role','group');d.setAttribute('aria-label','選段考');
 if(no)h+='<div class="rdx" role="status">'+say(no)+'</div>';
 if(one)h+='<div class="rdone"><small>現在開放</small><b>'+op[0].full+'</b></div>';
 else h+='<div class="rdt">'+(big?'先選你要練哪一次段考':'現在練的段考')+'</div><div class="rdb" style="grid-template-columns:repeat('+Math.min(3,op.length)+',minmax(0,1fr))">'+op.map(function(x){return btn(x,OPEN.indexOf(x.k)<0?'學生未開放':'');}).join('')+'</div>';
 if(cl.length)h+='<div class="rdoff"><div class="rdoh">🔒 還沒開放</div>'+['上學期','下學期'].map(function(t){var L=cl.filter(function(x){return x.full.indexOf(t)===0;});return L.length?'<div class="rdor"><span>'+t+'</span>'+L.map(function(x){return '<button type="button" data-t="'+x.k+'" aria-label="'+x.full+'，還沒開放"'+(x.k===shut?' class="pk"':'')+'>'+x.full.slice(3,6)+'</button>';}).join('')+'</div>':'';}).join('')
  +'<div class="rdask'+(shut?' hot':'')+'"><p role="status">'+ask(shut)+'</p><a href="'+ASK.url+'" target="_blank" rel="noopener">💬 私訊'+ASK.name+'</a></div></div>';
 if(!big&&!one)h+='<div class="rdn">每次段考的寶寶、獎品、排行榜分開算，換來換去都不會不見</div>';
 d.innerHTML=h;
 d.querySelectorAll('button').forEach(function(b){b.onclick=function(){var k=b.dataset.t;if(can(k)){if(k!==RD.k||no)go(k);return;}var q=d.querySelector('.rdask');d.querySelectorAll('.rdor button').forEach(function(e){e.classList.toggle('pk',e===b);});q.querySelector('p').innerHTML=ask(k);q.classList.add('hot');};});return d;};
var RD=window.RD={k:t,list:LIST,H:H,go:go,
 /* 登入、換人、老師後台登入登出時呼叫：重畫按鈕；學生停在沒開放的段考就帶回開放的那一次 */
 sync:function(u,a){var n=isT(u,a);if(n===tch)return;tch=n;if(!can(RD.k)){clean();location.reload();return;}document.querySelectorAll('.rdbar').forEach(function(e){e.replaceWith(bar(e.classList.contains('big')));});},
 /* 題目檔讀到了才回傳；讀不到就留在上學期第三次段考，不會開天窗 */
 data:function(){var d=of(t).dir?window.R2Q:null;if(!d||!d.BANK){RD.k='a3';d=null;}RD.cur=of(RD.k);RD.dir=RD.cur.dir||'';RD.tag=RD.cur.tag||'';RD.R2=d;return d;},
 fig:function(k){var f=(window.R2Q.FIGS||{})[k.slice(2)];return f?'<svg class="fig" viewBox="0 0 320 170" role="img" aria-label="題目的圖">'+f()+'</svg>':'';},
 /* 觀念卡（阿米寶用）：三格小圖＋一句口訣 */
 cc:function(cd){var n=cd.p.length,w=320/n,s='';cd.p.forEach(function(p,i){var x=i*w,ne=Array.from(p[0]).filter(function(c){return c.charCodeAt(0)>255&&c!=='\uFE0F'&&c!=='\u200D';}).length;
   s+='<rect x="'+(x+5)+'" y="6" width="'+(w-10)+'" height="112" rx="14" fill="'+PAN[i%3]+'" stroke="'+K+'" stroke-width="3"/><text x="'+(x+w/2)+'" y="54" text-anchor="middle" dominant-baseline="central" font-size="'+(ne>=3?28:ne===2?34:42)+'" fill="'+K+'" font-weight="900">'+p[0]+'</text><text x="'+(x+w/2)+'" y="102" text-anchor="middle" font-size="'+fsz(p[1],w-18,16)+'" font-weight="900" fill="'+K+'">'+p[1]+'</text>';});
  return s+'<rect x="5" y="126" width="310" height="38" rx="12" fill="'+K+'"/><text x="160" y="151" text-anchor="middle" font-size="'+fsz(cd.k,296,17)+'" font-weight="900" fill="#ffd33d">'+cd.k+'</text>';},
 /* 登入頁和關卡頁各放一組按鈕 */
 mount:function(){var a=document.getElementById('grg'),l=document.getElementById('levels');if(!document.getElementById('rdCss')){var c=document.createElement('style');c.id='rdCss';c.textContent=CSS;document.head.append(c);}
  var bl=document.getElementById('brandLine');if(bl&&RD.R2&&bl.textContent.indexOf(RD.cur.nm)<0)bl.textContent=g+'年級'+bl.textContent.replace(/^.年級/,'').replace('第三次段考',RD.cur.nm);['rdName','rdName2'].forEach(function(i){var e=document.getElementById(i);if(e&&!e.textContent)e.textContent=RD.cur.nm;});
  if(a&&!document.querySelector('.rdbar.big'))a.before(bar(true));if(l&&!document.querySelector('.rdbar:not(.big)'))l.before(bar(false));}};
var CSS='.rdbar{margin:14px auto;padding:12px;border:2px solid #e9dcc0;border-radius:18px;background:#fffdf6;color:#1d1b3a;max-width:640px;box-sizing:border-box;position:relative;z-index:2;word-break:keep-all;overflow-wrap:anywhere}.rdbar .rdt{text-align:center;font-weight:900;font-size:16px;margin-bottom:8px}.rdbar .rdb{display:grid;gap:8px}'
 +'.rdb button{min-width:0;padding:8px 2px 9px;border:3px solid #1d1b3a;border-radius:14px;background:#fff;color:#1d1b3a;font:inherit;font-weight:900;cursor:pointer;line-height:1.25}.rdb button small{display:block;font-size:13px;font-weight:700;opacity:.8}.rdb button b{font-size:clamp(12px,3.7vw,17px);white-space:nowrap}.rdb button i{display:block;font-style:normal;font-size:12px;font-weight:700}.rdb button.on{background:#e5483c;color:#fff;box-shadow:0 4px 0 #1d1b3a}.rdb button.on small{opacity:1}'
 +'.rdone{display:flex;align-items:center;justify-content:center;gap:10px;padding:13px 10px;border-radius:14px;background:#e5483c;color:#fff;line-height:1.3}.rdone small{flex:none;padding:2px 9px;border-radius:99px;background:#fff;color:#c4382d;font-size:13px;font-weight:900}.rdone b{font-size:clamp(15px,4.9vw,19px);font-weight:900;white-space:nowrap}'
 +'.rdoff{margin-top:12px;color:#5b5872}.rdoh{font-size:14px;font-weight:700;margin-bottom:6px}.rdor{display:grid;grid-template-columns:3.4em repeat(3,minmax(0,1fr));gap:6px;align-items:center;margin-top:6px;font-size:14px;font-weight:700}.rdor button{min-height:38px;padding:0;border:0;border-radius:10px;background:#efedf3;color:#5b5872;font:inherit;cursor:pointer}.rdor button.pk{background:#1d1b3a;color:#fff}'
 +'.rdask{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 10px;margin-top:12px;padding-top:12px;border-top:1px solid #e9dcc0;color:#1d1b3a;font-size:14px;line-height:1.5}.rdask p{margin:0}.rdask p b,.rdask p span{display:block}.rdask p b{font-size:16px;font-weight:900}.rdask a{flex:none;padding:9px 16px;border-radius:99px;background:#1467d6;color:#fff;font-weight:900;font-size:15px;text-decoration:none;white-space:nowrap}.rdask.hot{justify-content:center;text-align:center}.rdask.hot p{flex:1 0 100%}'
 +'.rdbar .rdx{margin-bottom:10px;padding:8px 10px;border-radius:10px;background:#ffe9a8;text-align:center;font-size:15px;font-weight:900}.rdbar .rdn{text-align:center;font-size:13px;font-weight:700;margin-top:10px;color:#565a78}';
document.addEventListener('DOMContentLoaded',function(){if(!RD.cur)RD.data();RD.mount();});
if(of(t).dir)document.write('<script src="'+of(t).dir+'/'+g+'.js?v=1"><\/script>');
})();
