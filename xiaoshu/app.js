{
const $=i=>document.getElementById(i),N='一二三四五六七八九十',HUE=['#ffd9c2','#ffe9a8','#cfe8cf','#cbe3f0','#dfd7f3','#f7d3dc'];
const fr=s=>s.replace(/\{([^/{}]+)\/([^{}]+)\}/g,'<span class="f" role="img" aria-label="$2 分之 $1"><i>$1</i><i>$2</i></span>');
const ALL=UNITS.flatMap((u,g)=>u[0].map((_,i)=>`g${g+1}a${i+1}`));
const ink={};let cur='g1a1';
const show=()=>{
 const m=cur.match(/^g(\d)([ab])(\d+)$/),g=+m[1],s=m[2],n=+m[3];
 $('gr').innerHTML=HUE.map((c,i)=>`<button id="gr${i+1}" style="--g:${c}" data-g="${i+1}" aria-pressed="${i+1===g}">${N[i]}年級</button>`).join('');
 $('un').innerHTML=`<h2>${N[g-1]}年級上學期</h2><div>${UNITS[g-1][0].map((u,i)=>{const id=`g${g}a${i+1}`;return`<button data-u="${id}" aria-pressed="${id===cur}">${i+1}. ${u}</button>`}).join('')}</div>`;
 const at=ALL.indexOf(cur),lk=(k,t)=>k?`<button data-u="${k}">${t}</button>`:'';$('pn').innerHTML=lk(ALL[at-1],'上一單元')+lk(ALL[at+1],'下一單元');
 $('ti').textContent=`${N[g-1]}${s==='a'?'上':'下'}第${N[n-1]}單元　${UNITS[g-1][s==='a'?0:1][n-1]}`;
 $('out').innerHTML=DATA[cur].map((d,i)=>`<article><h3>題型${N[i]}：${d.t}</h3><p class="say">${fr(d.c)}</p><div class="two"><div class="box"><b class="l">看例題</b><p>${fr(d.e)}</p>${d.f}<ol>${d.s.map(x=>`<li>${fr(x)}</li>`).join('')}</ol></div><div class="box"><b class="l">換你算</b><p>${fr(d.q)}</p>${d.qf||''}<div class="pad" data-k="${cur}-${i}"><canvas></canvas><span>計算區：點一下就能用手指或滑鼠寫</span></div><div class="row"><button class="w" data-a="pen">開始寫</button><button data-a="undo">上一筆</button><button data-a="clr">清除</button><button data-a="ans" aria-expanded="false">看答案</button></div><p class="ans" hidden>答：${fr(d.a)}</p></div></div></article>`).join('');
 document.querySelectorAll('.pad').forEach(setup);
};
const paint=p=>{const c=p.firstChild,w=p.clientWidth,h=p.clientHeight,r=devicePixelRatio||1;c.width=w*r;c.height=h*r;const x=c.getContext('2d');x.scale(r,r);x.lineWidth=2.8;x.lineCap=x.lineJoin='round';x.strokeStyle='#2f4a7a';
 const st=ink[p.dataset.k]||[];for(const s of st){x.beginPath();s.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));if(s.length===1)x.lineTo(s[0][0]+.1,s[0][1]);x.stroke()}
 p.nextElementSibling.querySelectorAll('[data-a=undo],[data-a=clr]').forEach(b=>b.disabled=!st.length)};
const pen=(p,on)=>{p.classList.toggle('on',on);p.nextElementSibling.firstChild.textContent=on?'寫好了':'開始寫'};
const setup=p=>{const c=p.firstChild;let s=null;const at=e=>{const b=c.getBoundingClientRect();return[e.clientX-b.left,e.clientY-b.top]};
 c.onclick=()=>{if(!p.classList.contains('on'))pen(p,true)};
 c.onpointerdown=e=>{if(!p.classList.contains('on')&&e.pointerType==='touch')return;pen(p,true);c.setPointerCapture(e.pointerId);(ink[p.dataset.k]??=[]).push(s=[at(e)]);paint(p)};
 c.onpointermove=e=>{if(s){s.push(at(e));paint(p)}};c.onpointerup=c.onpointercancel=()=>s=null;
 if(ink[p.dataset.k]?.length)p.lastChild.hidden=true;ro.observe(p)};
const ro=new ResizeObserver(es=>es.forEach(e=>paint(e.target)));
const go=(id,jump)=>{cur=id;ro.disconnect();show();history.replaceState(null,'','#'+id);if(jump)$('ti').scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
$('gr').onclick=e=>{const b=e.target.closest('button');if(b){const g=b.dataset.g;go(`g${g}a1`);$('gr'+g).focus()}};
$('pn').onclick=$('un').onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.u,true)};
$('out').onclick=e=>{const b=e.target.closest('.row button');if(!b)return;const p=b.parentNode.previousElementSibling,k=p.dataset.k,a=b.dataset.a;
 if(a==='pen')pen(p,!p.classList.contains('on'));
 if(a==='undo'){ink[k]?.pop();paint(p)}
 if(a==='clr'){ink[k]=[];paint(p)}
 if(a==='ans'){const t=b.parentNode.nextElementSibling;t.hidden=!t.hidden;b.textContent=t.hidden?'看答案':'蓋住答案';b.setAttribute('aria-expanded',!t.hidden)}};
const route=()=>{const h=location.hash.slice(1);if(DATA[h]&&h!==cur){cur=h;ro.disconnect();show()}};
$('pr').onclick=e=>{if(e.target.closest('button'))print()};
addEventListener('hashchange',route);if(DATA[location.hash.slice(1)])cur=location.hash.slice(1);show();
}
