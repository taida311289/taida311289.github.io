{
// LIST：[編號, 學期, 章節, 章節名稱, 標題]，在 list.js
const $=id=>document.getElementById(id),SEM=['七上','七下','八上','八下','九上','九下'],KEY=['g7a','g7b','g8a','g8b','g9a','g9b'],NAME=['七年級','八年級','九年級'];
const gc=s=>'g'+(7+(SEM.indexOf(s)>>1)),pad=n=>String(n).padStart(3,'0'),cache={};let sem=0,mode=1,cur=0,ready=0;
try{sem=+localStorage.kpSem||0}catch{}
$('lines').innerHTML=NAME.map((n,i)=>`<div class="gl g${7+i}"><b>${n}</b>${[0,1].map(k=>`<a href="#${KEY[i*2+k]}">${k?'下':'上'}學期</a>`).join('')}</div>`).join('');
function draw(rows,title){
  const box=$('list');box.textContent='';const h=document.createElement('h2');h.textContent=title;box.append(h);
  if(!rows.length){const p=document.createElement('p');p.className='none';p.textContent='沒有找到，試試看別的字。';box.append(p);return}
  const ss=document.createElement('div');ss.className='ss';let key='',ul;
  for(const [no,s,sec,name,t] of rows){
    if(key!==s+sec){key=s+sec;const d=document.createElement('section');d.className='sec '+gc(s);d.innerHTML='<b></b><h3></h3><ul></ul>';d.children[0].textContent=sec;d.children[1].textContent=(title.startsWith('找到')?s+' ':'')+name;ul=d.children[2];ss.append(d)}
    const li=document.createElement('li'),a=document.createElement('a');a.href='#p'+pad(no);a.textContent=t;li.append(a);ul.append(li)}
  box.append(ss)}
function home(){
  $('home').hidden=false;$('pt').hidden=true;document.title='陳刀數學 國中數學路線圖';
  const q=$('q').value.trim();document.querySelectorAll('#lines a').forEach((a,i)=>i===sem&&!q?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  if(q){const r=LIST.filter(x=>(x[4]+x[3]).toLowerCase().includes(q.toLowerCase()));draw(r,`找到 ${r.length} 個`)}
  else{const r=LIST.filter(x=>x[1]===SEM[sem]);draw(r,`${SEM[sem]}　${r.length} 個知識點`)}}
async function get(k,i,no){try{return(await(cache[k+i]??=fetch(`${k}${i+1}.json`).then(r=>r.json()))).find(z=>z[0]===no)[1]}catch{delete cache[k+i];return''}}
// A4 版：先照原尺寸排好，再縮成螢幕寬
async function paper(){const no=cur,box=$('a4'),sh=$('sh');if(!box.offsetWidth||ready!==no)return;if(sh.dataset.no!=no||!sh.firstChild){const h=await get('a',sem,no);if(cur!==no)return;sh.style.transform='';sh.innerHTML=h;sh.dataset.no=no;if(h)sheet(sh.firstElementChild)}const z=box.clientWidth/794;sh.style.transform=`scale(${z})`;box.style.height=1122*z+'px'}
async function point(no){
  const x=LIST[no-1],i=SEM.indexOf(x[1]);cur=no;sem=i;try{localStorage.kpSem=i}catch{}
  $('home').hidden=true;const pt=$('pt');pt.hidden=false;pt.className=gc(x[1]);document.title=x[4]+'｜陳刀數學';
  $('back').href='#'+KEY[i];if($('pdf')){$('pdf').href=`a4/${pad(no)}.pdf`;$('pdf').download=`${pad(no)} ${x[4]}.pdf`}
  for(const [id,n,w] of [['prev',no-1,'上一個'],['next',no+1,'下一個']]){const a=$(id),y=LIST[n-1];a.style.visibility=y?'':'hidden';if(y){a.href='#p'+pad(n);a.innerHTML=`<small>${w}</small><span></span>`;a.lastChild.textContent=y[4]}}
  $('web').textContent=$('sh').textContent='';setMode(mode);scrollTo(0,0);
  const h=await get('d',i,no);if(cur!==no)return;if(!h){$('web').textContent='這一頁沒有載入，請重新整理再試一次。';return}$('web').innerHTML=h;
  await Promise.all(['500 17px "Chiron GoRound TC"','700 17px "Chiron GoRound TC"','900 17px "Chiron GoRound TC"','600 17px "STIX Two Text"','italic 600 17px "STIX Two Text"'].map(f=>document.fonts.load(f,'數x1').catch(()=>{})));
  ready=no;fit();paper()}
function fit(){const O=document.querySelector('#web .O');if(O&&O.clientWidth&&!O.dataset.w){O.dataset.w=O.clientWidth;one(O)}}
function setMode(m){mode=m;document.querySelector('.two').dataset.m=m;$('m1').setAttribute('aria-pressed',m===1);$('m2').setAttribute('aria-pressed',m===2);if(ready===cur){fit();paper()}}
$('m1').onclick=()=>setMode(1);$('m2').onclick=()=>setMode(2);
$('q').oninput=home;
function route(){const h=location.hash.slice(1),m=h.match(/^p(\d{3})$/),k=KEY.indexOf(h);if(m&&LIST[+m[1]-1])return point(+m[1]);const was=!$('pt').hidden;if(k>=0){sem=k;$('q').value='';try{localStorage.kpSem=k}catch{}}home();if(was){const a=document.querySelector(`#list a[href="#p${pad(cur)}"]`);a?a.scrollIntoView({block:'center'}):scrollTo(0,0)}}
addEventListener('hashchange',route);
let rw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==rw){rw=innerWidth;if(!$('pt').hidden)point(cur)}});
const hot=window.claude?.hot;hot?.snapshot?.(()=>({q:$('q').value}));
const start=d=>{if(d?.q)$('q').value=d.q;route()};hot?.ready?hot.ready(start):start();
}
