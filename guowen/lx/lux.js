/* 國文蘇軾圈 華麗版：接在原本遊戲程式後面，只換畫面和演出。
   原程式的題目、計分、登入、進度、排行榜、後台完全沒動。圖都是自製。 */
{
const R2=window.RD&&RD.R2||null;
const LX='lx/',CH='沈文趣農船排琦晨聽燈點龍音形成修量節濂蓮君雅羽籠椅嵐樹飯籬拆襯虛吳碧山張衣舟墉造鏡星洞石義讀';
const PC=R2?R2.PET.map(p=>p[2]):{'7':'沈文趣農船排琦晨聽燈點龍音形成修量節','8':'濂蓮君雅羽籠椅嵐樹飯籬拆音形成修襯虛','9':'吳碧山張衣舟墉造鏡星洞石音形成修義讀'}[GR];
/* 六個地方：蘇軾一生走過的路 */
const PLACE=[['眉山','蘇軾的家鄉，小時候在這裡長大。'],['汴京','來京城考上進士，主考官是歐陽脩。'],['密州','中秋想念弟弟子由，寫下〈水調歌頭〉。'],['黃州','被貶到這裡，開墾東坡、夜遊赤壁。'],['惠州','被貶到嶺南，愛上這裡的荔枝。'],['儋州','到了海南島，還在教人讀書。']];
const DRIFT=[['leaf',0],['lamp',1],['osm',0],['spark',1],['petal',0],['spark',1]];
const RM=!!(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches);
const LK=l=>lkObj(l)||{x:'m',k:1,b:''};
const src=(st,look,m)=>{const L=LK(look);return LX+'s'+Math.max(0,Math.min(6,+st||0))+L.x+L.k+'_'+m+'.webp';};
const my=()=>REC?Math.min(6,Math.max(babyNow().stage,+REC.gs||0)):3;
const poses=(st,look)=>'<span class="breath">'+['idle','ok','no'].map(m=>'<img class="pose '+m+'" src="'+src(st,look,m)+'" alt="" draggable="false">').join('')+'</span>';
const here=()=>Math.min(5,(REC&&REC.lv.cleared)||0);
const abs=f=>new URL(LX+f,document.baseURI).href;   /* 放進 CSS 變數的網址要用完整的，不然會跟著樣式檔跑 */
const scene=n=>document.body.style.setProperty('--scene','url('+abs('b'+n+'.webp')+')');
const mood=(el,m,ms)=>{if(!el)return;el.classList.remove('is-ok','is-no');if(m)el.classList.add('is-'+m);clearTimeout(el._t);if(ms)el._t=setTimeout(()=>el.classList.remove('is-ok','is-no'),ms);};
const hop=el=>{if(!el)return;el.classList.remove('hop');void el.offsetWidth;el.classList.add('hop');};

/* ---------- 圖換成新的 ---------- */
ITEMS.forEach((x,i)=>{x[1]='<img class="pi" src="'+LX+'i'+i+'.webp" alt="" loading="lazy">';});
petSVG=function(i,id){const a=id?' id="'+id+'"':'';if(i>=N)return '<img class="pet"'+a+' src="'+src(my(),REC&&REC.look,'ok')+'" alt="蘇寶" draggable="false">';
  return '<img class="pet"'+a+' src="'+(R2?RD.dir+'/p/'+GR+'_'+i:LX+'p'+CH.indexOf(PC[i]))+'.webp" alt="" draggable="false">';};
face=function(id,m,an){const s=$(id);if(!s)return;s.classList.remove('jump','shake','droop','idle');void s.offsetWidth;s.classList.add(an||'idle');};
THIEF='<img id="monster" src="'+LX+'m_idle.webp" alt="忘光光橡皮怪" draggable="false">';
babySVG=function(stage,items,cls,look){return '<div class="steve" style="width:128px;aspect-ratio:3/4;--p:url('+abs('b5.webp')+')"><img class="who3" src="'+src(stage-1,look,'idle')+'" alt=""></div>';};
steveSVG=function(stage,pts,cls,look){const L=lkObj(look),c=L&&CONT.find(x=>x[0]===L.b),mini=cls==='mini',n=owned(pts);
  return '<div class="steve'+(cls?' '+cls:'')+'" style="--p:url('+abs('b'+Math.min(5,Math.max(0,+stage||0))+'.webp')+')" role="img" aria-label="蘇寶：'+AGES[Math.max(0,Math.min(6,+stage||0))]+'，獎品 '+n+' 個">'+(c&&!mini?'<span class="cn">'+c[1]+' '+c[0]+'出生</span>':'')+'<img class="who3" src="'+src(stage,look,mini?'ok':'idle')+'" alt="" loading="lazy">'+(mini?'<span class="cnt">🎁'+n+'</span>':'')+'</div>';};

/* ---------- 主畫面 ---------- */
let first=true,autoT=0,talkT=0;
const SLOT=[['5%','226px',1],['77%','222px',1],['-2%','272px',0],['19%','206px',1]];
const drift=n=>{const [c,up]=DRIFT[n];if(RM)return '';let h='';for(let i=0;i<16;i++){const s=.6+Math.random()*.9;h+='<b class="'+c+'" style="left:'+(Math.random()*104-2).toFixed(1)+'%;scale:'+s.toFixed(2)+';--dx:'+Math.round(Math.random()*160-60)+'px;--r:'+Math.round(300+Math.random()*700)+'deg;animation-duration:'+(up?9+Math.random()*9:7+Math.random()*8).toFixed(1)+'s;animation-delay:-'+(Math.random()*16).toFixed(1)+'s"></b>';}return '<div class="drift'+(up?' up':'')+'">'+h+'</div>';};
const next=()=>{const c=REC.lv.cleared;return c<NL?{i:c,t:'第 '+(c+1)+' 關　'+LVS[c][0]}:null;};
renderBaby=function(){const b=babyNow(),bx=$('babyBox');if(!bx)return;const pl=here(),nx=next(),n=b.items.length,it=ITEMS[n],left=it?STEP-(b.pts-n*STEP):0;scene(pl);
  const show4=b.items.slice(-4).reverse();
  bx.innerHTML='<div class="hall'+(first&&!RM?' arrive':'')+'" id="hall"><img class="bg" src="'+LX+'b'+pl+'.webp" alt=""><div class="rays"></div><img class="desk" src="'+LX+'desk.webp" alt="">'
   +show4.map((t,j)=>'<img class="gift'+(SLOT[j][2]?' f':'')+'" style="--i:'+j+';left:'+SLOT[j][0]+';bottom:'+SLOT[j][1]+'" src="'+LX+'i'+t+'.webp" alt="'+ITEMS[t][0]+'">').join('')
   +'<button class="me'+(first?' entrance':'')+'" id="me" aria-label="摸摸蘇寶"><u></u><i></i><span class="hopper" id="hopper">'+poses(b.stage,REC.look)+'</span></button>'
   +'<img class="fg" src="'+LX+'f'+pl+'.webp" alt="">'+drift(pl)+'<div class="shade"></div><img class="logo" src="'+LX+'logo.webp" alt="國文蘇軾圈"><div class="place">'+PLACE[pl][0]+'</div><div class="talk" id="talk"></div>'
   +'<div class="dock"><div class="stat3"><span>'+AGES[b.stage]+'</span><span>獎品 '+n+' / '+ITEMS.length+'</span><span>養成分 '+b.pts+'</span></div>'
   +(it?'<button class="next3" id="toShelf">'+it[1]+'<div><span>下一個獎品</span><b>'+it[0]+'</b><div class="nbar"><i style="width:'+Math.round((STEP-left)/STEP*100)+'%"></i></div></div><em>還差<strong>'+left+' 分</strong></em></button>':'<div class="next3">'+ITEMS[23][1]+'<div><b>'+ITEMS.length+' 個獎品全部到手！</b><span>蘇寶成家立業，太厲害了</span></div><em></em></div>')
   +'<button class="btn big red go" id="goNow">'+(nx?'出發闖關<small>'+nx.t+'</small>':'挑戰段考魔王<small>20 題混合模擬考</small>')+'</button></div></div>'
   +'<div class="grow3">'+'<div class="bgoal">'+babyGoal(b)+'</div></div>';
  first=false;setTimeout(()=>{const m=$('me');if(m)m.classList.remove('entrance');},1700);
  $('goNow').onclick=()=>nx?setMode(nx.i):startBoss();if($('toShelf'))$('toShelf').onclick=()=>$('shelfBox').scrollIntoView({behavior:'smooth',block:'center'});
  const lines=[()=>$('mapSay').textContent||PLACE[pl][1],PLACE[pl][0]+'：'+PLACE[pl][1],it?'再拿 '+left+' 分，'+it[0]+'就到手！':'獎品收齊了，去打魔王！','隔天還記得，我才會長大喔！'];let k=0;
  const talk=()=>{const t=$('talk');const x=lines[k++%lines.length];if(t)t.textContent=typeof x==='function'?x():x;};talk();
  $('me').onclick=()=>{mood($('me'),'ok',900);hop($('hopper'));talk();SFX.ok();};
  clearInterval(autoT);clearInterval(talkT);if(!RM){autoT=setInterval(()=>{if(document.hidden||!$('map').classList.contains('on'))return;mood($('me'),'ok',1000);hop($('hopper'));},6500);talkT=setInterval(()=>{if(!document.hidden)talk();},6500);}
  /* 獎品櫃 */
  let sh=$('shelfBox');if(!sh){sh=document.createElement('div');sh.id='shelfBox';$('levels').after(sh);}
  sh.innerHTML='<div class="sech">蘇寶的獎品櫃 <span class="small">'+n+' / '+ITEMS.length+'</span></div><div class="shelf3" id="shelf3" tabindex="0">'+ITEMS.map((x,t)=>'<div class="'+(t<n?'':t===n?'nx':'lock')+'"><span class="bx">'+x[1]+'</span>'+x[0]+'<br>'+(t<n?'到手了':(t+1)*STEP+' 分')+'</div>').join('')+'</div>';
  const s3=$('shelf3'),cur=s3.children[Math.min(n,ITEMS.length-1)];if(cur)s3.scrollLeft=Math.max(0,cur.offsetLeft-120);
};
const _goMap=goMap;goMap=function(){_goMap();if(!$('map').classList.contains('on'))return;
  const t=$('talk');if(t&&$('mapSay').textContent)t.textContent=$('mapSay').textContent;
  $('levels').querySelectorAll('.lv[data-i]').forEach(b=>{const i=+b.dataset.i;b.querySelector('.t').insertAdjacentHTML('beforebegin','<span class="at">'+PLACE[i][0]+'</span>');});
  const bb=$('bossBtn');if(bb)bb.querySelector('.no').innerHTML='<img src="'+LX+'m_boss.webp" alt="">';};

/* ---------- 答題 ---------- */
const _next=nextFill;nextFill=function(){_next();if(!PLAYING||!G||!G.cur||!$('playArea').querySelector('#opts'))return;const s=$('stage'),q=G.cur.q;scene(G.boss?1:Math.min(5,q.L));s.classList.toggle('boss',!!G.boss);s.classList.toggle('fever',G.combo>=3);
  if(G.boss)$('monster').src=LX+'m_boss.webp';
  let u=$('su');if(!u){u=document.createElement('div');u.id='su';u.className='su';s.appendChild(u);}const key=src(my(),REC.look,'');if(u.dataset.k!==key){u.dataset.k=key;u.innerHTML='<u></u><span class="hopper">'+poses(my(),REC.look)+'</span>';}mood(u,'');};
/* 毛筆一揮：沿著曲線算出有粗細、有飛白的墨跡，再用遮罩一筆刷出來 */
const INKS=[[20,190,90,20,210,40,336,96],[10,70,130,10,250,190,344,90],[26,150,80,215,200,-10,340,120]];
const brush=a=>{const at=(t,k)=>{const u=1-t;return u*u*u*a[k]+3*u*u*t*a[k+2]+3*u*t*t*a[k+4]+t*t*t*a[k+6];},L=[],R=[],n=26,ph=Math.random()*6;
  for(let i=0;i<=n;i++){const t=i/n,x=at(t,0),y=at(t,1),e=.01,dx=at(Math.min(1,t+e),0)-at(Math.max(0,t-e),0),dy=at(Math.min(1,t+e),1)-at(Math.max(0,t-e),1),l=Math.hypot(dx,dy)||1,w=(t<.12?11+t*90:22*(1-Math.pow(t,3)*.86))+Math.sin(i*1.9+ph)*1.3;L.push((x-dy/l*w).toFixed(1)+' '+(y+dx/l*w).toFixed(1));R.unshift((x+dy/l*w).toFixed(1)+' '+(y-dx/l*w).toFixed(1));}
  const mid='M'+a[0]+' '+a[1]+' C'+a.slice(2).join(' ');let dry='';for(let j=-3;j<=3;j++){const o=j*5.2,q=.38+Math.random()*.34;dry+='<path d="'+Array.from({length:9},(_,i)=>{const t=q+i/8*(1-q);return (i?'L':'M')+at(t,0).toFixed(1)+' '+(at(t,1)+o*(1-t*t*.7)).toFixed(1);}).join(' ')+'" fill="none" stroke="#000" stroke-width="'+(.8+Math.random()*2).toFixed(1)+'" stroke-dasharray="'+Math.round(20+Math.random()*50)+' '+Math.round(4+Math.random()*16)+'" stroke-linecap="round"/>';}
  return {shape:'M'+L.join(' L')+' L'+R.join(' L')+'Z',mid,dry};};
let INKN=0;
const slash=()=>{const s=$('stage'),k=brush(pick(INKS)),id='ink'+(++INKN),e=document.createElement('div');e.innerHTML='<svg class="stroke" viewBox="0 0 360 226" preserveAspectRatio="none"><mask id="'+id+'" maskUnits="userSpaceOnUse" x="-20" y="-20" width="400" height="270"><path class="wipe" d="'+k.mid+'" fill="none" stroke="#fff" stroke-width="64"/>'+k.dry+'</mask><path d="'+k.shape+'" fill="#ffd65a" stroke="#ffd65a" stroke-width="9" opacity=".6" mask="url(#'+id+')"/><path d="'+k.shape+'" fill="#17100f" mask="url(#'+id+')"/></svg><div class="burst">'+Array.from({length:14},(_,i)=>{const a=i/14*6.28,r=60+Math.random()*50;return '<i style="--x:'+Math.round(Math.cos(a)*r)+'px;--y:'+Math.round(Math.sin(a)*r)+'px;--c:'+['#17100f','#ffd24a','#ff7a3c'][i%3]+'"></i>';}).join('')+'</div>';s.appendChild(e);setTimeout(()=>e.remove(),1100);};
const _ans=answerFill;answerFill=function(i){if(!G||G.locked)return;const ok=i>=0&&G.opts[i]===G.cur.q.a;_ans(i);const u=$('su'),m=$('monster');
  if(ok){mood(u,'ok');hop(u&&u.querySelector('.hopper'));if(!RM)slash();if(m){m.src=LX+(G.boss?'m_bosshit':'m_hit')+'.webp';m.classList.add('hitted');}$('stage').classList.toggle('fever',G.combo>=3);tone(180,.16,'triangle',.12);}
  else{$('stage').querySelectorAll('.stroke,.burst').forEach(x=>x.remove());mood(u,'no');$('stage').classList.remove('fever');}};

/* ---------- 結算 ---------- */
const resPic=(ok,extra)=>{const t=$('resBox').querySelector('.trio');if(!t)return;t.innerHTML=(ok?'<div class="rays2"></div>':'')+'<div class="su '+(ok?'is-ok':'is-no')+'"><span class="hopper">'+poses(my(),REC.look)+'</span></div>'+extra;};
const _fin=finish;finish=function(g){const i=G.L,rev=G.rev;_fin(g);if(!rev)scene(Math.min(5,i));const ok=rev||g==='S'||g==='A'||!!G.rescueOk;resPic(ok,rev?'':petSVG(i*3+(i%3),'rb'));hop($('resBox').querySelector('.hopper'));};
const _fb=finishBoss;finishBoss=function(){_fb();const ok=G.r/G.total>=.7;resPic(ok,'<img class="mon" src="'+LX+(ok?'m_bosshit':'m_boss')+'.webp" alt="">');};

/* ---------- 長大、領獎的演出 ---------- */
const CQ=[];let CB=false;
const cere=()=>{if(CB||!CQ.length)return;const c=CQ.shift();CB=true;const d=document.createElement('div');d.className='cere';d.innerHTML='<div class="r2"></div>'+c.html+'<button class="btn big red">'+(CQ.length?'下一個':'太棒了！')+'</button>';document.body.appendChild(d);SFX.badge();setTimeout(()=>{SFX.win();confetti(120);},c.grew&&!RM?1450:250);
  const go=()=>{d.remove();CB=false;if(CQ.length)cere();else setTimeout(flushBadges,150);};d.querySelector('.btn').onclick=go;d.querySelector('.btn').focus({preventScroll:true});};
const _news=babyNews;babyNews=function(){const r=_news();if(!r)return r;
  if(r.grew)CQ.push({grew:1,html:'<h2>蘇寶長大了！</h2><div class="show">'+(RM?'':'<img class="was" src="'+src(r.from,REC.look,'idle')+'" alt="">')+'<img class="now" src="'+src(r.stage,REC.look,'ok')+'" alt=""></div><p>'+AGES[r.from]+' ➜ <b>'+AGES[r.stage]+'</b></p><p>隔天還記得，才會長大。你做到了！</p>'});
  r.items.slice(-3).forEach(t=>{const nx=ITEMS[t+1];CQ.push({html:'<h2>領到新獎品</h2><div class="show" style="height:min(36vh,290px)"><img class="prize" src="'+LX+'i'+t+'.webp" alt=""></div><p><b>'+ITEMS[t][0]+'</b></p>'+(nx?'<p>下一個：'+nx[0]+'</p>':'')});});
  setTimeout(cere,700);return r;};
const _fl=flushBadges;flushBadges=function(){if(CB||CQ.length)return;_fl();};

/* 先把自己這一階段的三個表情載好 */
const warm=()=>{if(!REC)return;['idle','ok','no'].forEach(m=>{new Image().src=src(my(),REC.look,m);});['m_idle','m_hit'].forEach(m=>{new Image().src=LX+m+'.webp';});};
setTimeout(warm,1500);
/* 開場動畫一收掉，主畫面重新登場一次，兩段接在一起 */
const root=document.documentElement;
if(root.classList.contains('intro-on')&&window.MutationObserver)new MutationObserver((_,o)=>{if(root.classList.contains('intro-on'))return;o.disconnect();if($('map').classList.contains('on')&&REC){first=true;renderBaby();}}).observe(root,{attributes:true,attributeFilter:['class']});
window.LUX={cere,CQ,scene,src,again:()=>{first=true;}};
}
