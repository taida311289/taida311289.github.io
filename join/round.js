/* 國文蘇軾圈、自然阿米寶、社會史帝寶共用：選段考。
   用法：<script src="../join/round.js?v=1" data-key="gwGrade"></script> 放在遊戲主程式前面。
   a3＝上學期第三次段考（題目在 index.html 裡，原本的存檔和成績都沒變）
   b1＝下學期第一次段考（題目在各遊戲的 r2/年級.js，存檔和成績另外算）
   b2＝下學期第二次段考（題目在各遊戲的 r3/年級.js，存檔和成績另外算）
   b3＝下學期第三次段考（題目在各遊戲的 r4/年級.js，只有 7、8 年級；9 年級選到會停在上學期第三次段考並出現說明）
   以後再加一次段考：LIST 加一行（gr＝有這次段考的年級，不寫就是全部；dir＝題目資料夾、tag＝錯題本課名前面的記號），題目放進那個資料夾
   ★ 開學以後要讓學生一進來就看到下學期：把 DEF 改成 'b1'（第二次段考前改成 'b2'，第三次段考前改成 'b3'） */
(function(){
var DEF='a3',LIST=[{k:'a3',id:'115上-3',nm:'第三次段考',full:'上學期第三次段考'},{k:'b1',id:'115下-1',nm:'下學期第一次段考',full:'下學期第一次段考',dir:'r2',tag:'【下學期一段】'},{k:'b2',id:'115下-2',nm:'下學期第二次段考',full:'下學期第二次段考',dir:'r3',tag:'【下學期二段】'},{k:'b3',id:'115下-3',nm:'下學期第三次段考',full:'下學期第三次段考',dir:'r4',tag:'【下學期三段】',gr:'78'}];
var me=document.currentScript,q=new URLSearchParams(location.search),t=q.get('t'),g=q.get('g'),ss=function(v){try{if(v)sessionStorage.setItem('rdPick',v);return sessionStorage.getItem('rdPick');}catch(e){return v||null;}};
var has=function(k){return LIST.some(function(x){return x.k===k;});},of=function(k){return LIST.filter(function(x){return x.k===k;})[0];};
if(has(t))ss(t);else{t=ss();if(!has(t))t=DEF;}
if(!/^[789]$/.test(g||''))try{g=JSON.parse(localStorage.getItem(me.dataset.key)||'null');}catch(e){}
if(!/^[789]$/.test(g||''))g='7';
/* 這個年級沒有這次段考：留在沒有限制的那一次，按鈕旁邊說明（記住的選擇不改，換回別的年級還在） */
var lack=function(k){var x=of(k);return !!(x&&x.gr&&x.gr.indexOf(g)<0);},no='';
if(lack(t)){no=t;t=lack(DEF)?'a3':DEF;}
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
var bar=function(big){var d=document.createElement('div');d.className='rdbar'+(big?' big':'');d.setAttribute('role','group');d.setAttribute('aria-label','選段考');
 d.innerHTML='<div class="rdt">'+(big?'先選你要練哪一次段考':'現在練的段考')+'</div><div class="rdb">'+LIST.map(function(x){var on=x.k===RD.k;return '<button type="button" data-t="'+x.k+'" class="'+(on?'on':'')+(lack(x.k)?' lack':'')+'" aria-pressed="'+on+'"><small>'+x.full.slice(0,3)+'</small><b>'+x.full.slice(3)+'</b>'+(lack(x.k)?'<i>'+g+' 年級沒有</i>':'')+'</button>';}).join('')+'</div><div class="rdx" role="status"'+(no?'':' hidden')+'>'+(no?say(no)+'現在先放'+RD.cur.full+'。':'')+'</div>'+(big?'':'<div class="rdn">每次段考的寶寶、獎品、排行榜分開算，換來換去都不會不見</div>');
 d.querySelectorAll('button').forEach(function(b){b.onclick=function(){var k=b.dataset.t;if(lack(k)){var m=d.querySelector('.rdx');m.hidden=false;m.textContent=say(k);}else if(k!==RD.k||no)go(k);};});return d;};
var RD=window.RD={k:t,list:LIST,H:H,go:go,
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
var CSS='.rdbar{margin:12px auto;padding:10px 12px 12px;border:3px solid #1d1b3a;border-radius:18px;background:#fff7e0;color:#1d1b3a;max-width:640px;box-sizing:border-box;position:relative;z-index:2}.rdbar .rdt{text-align:center;font-weight:900;font-size:16px;margin-bottom:8px}.rdbar .rdb{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}@media(max-width:560px){.rdbar .rdb{grid-template-columns:repeat(2,minmax(0,1fr))}}'
 +'.rdbar button{min-width:0;padding:8px 2px 9px;border:3px solid #1d1b3a;border-radius:14px;background:#fff;color:#1d1b3a;font:inherit;font-weight:900;cursor:pointer;line-height:1.25}.rdbar button small{display:block;font-size:13px;font-weight:700;opacity:.8}.rdbar button b{font-size:clamp(12px,3.7vw,17px);white-space:nowrap}.rdbar button.on{background:#ff5a4f;color:#fff;box-shadow:0 4px 0 #1d1b3a}.rdbar button.on small{opacity:1}.rdbar button.lack{background:#e6e3ee;color:#5b5872;border-style:dashed}.rdbar button i{display:block;font-style:normal;font-size:12px;font-weight:700}.rdbar .rdx{margin-top:10px;padding:8px 10px;border-radius:10px;background:#ffd84d;color:#1d1b3a;text-align:center;font-size:15px;font-weight:900}.rdbar .rdx[hidden]{display:none}.rdbar .rdn{text-align:center;font-size:13px;font-weight:700;margin-top:10px;color:#565a78}';
document.addEventListener('DOMContentLoaded',function(){if(!RD.cur)RD.data();RD.mount();});
if(of(t).dir)document.write('<script src="'+of(t).dir+'/'+g+'.js?v=1"><\/script>');
})();
