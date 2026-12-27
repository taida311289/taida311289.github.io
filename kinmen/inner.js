/* ===== 關卡裡面的寫實場景：背景、答對答錯、過關演出 ===== */
{const el=(t,c,p)=>{const e=document.createElement(t);e.className=c;(p||document.body).appendChild(e);return e},calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const box=el('div','scn');box.setAttribute('aria-hidden','true');const L=[el('i','im',box),el('i','im',box)],cold=el('i','cold',box),veil=el('i','veil',box),cv=calm?null:el('canvas','emb',box);
/* 每個場景裡，鏡頭往哪一點推進（百分比） */
const O={tower:'50% 62%',tunnel:'66% 50%',shan:'50% 58%',bridge:'50% 50%',citi:'47% 38%',mud:'55% 70%',acacia:'60% 72%',rock:'46% 50%',oyster:'30% 58%'};let cur='',n=0;
/* scn(場景, 走了多遠 0–1, 收復多少 0–1) */
self.scn=(name,p=0,lit=1,tint)=>{if(name!==cur){cur=name;n^=1;const a=L[n],b=L[n^1];a.style.transition='none';a.style.backgroundImage=`url(m/s/${name}.jpg)`;a.style.transformOrigin=O[name];a.style.transform='scale(1)';a.offsetWidth;a.style.transition='';a.style.opacity=1;b.style.opacity=0;b.style.transform='scale(1.5)'}
 L[n].style.transform=`scale(${1.04+.5*p})`;cold.style.opacity=.86*(1-lit);veil.className='veil'+(tint?' '+tint:'')};
self.SCN=['tower','citi','rock','shan','bridge'];
/* 火星和海風裡的沙 */
const cx=cv&&cv.getContext('2d');if(cx){const c=cx,W=270,H=480;cv.width=W;cv.height=H;const P=[...Array(26)].map(()=>({x:Math.random()*W,y:Math.random()*H,v:6+Math.random()*16,r:.5+Math.random()*1.1,f:Math.random()*6}));let t0=0;const f=t=>{requestAnimationFrame(f);if(document.hidden||t-t0<40||!cur)return;const d=Math.min(.1,(t-t0)/1e3);t0=t;c.clearRect(0,0,W,H);for(const q of P){q.y-=q.v*d;q.x+=(8+6*Math.sin(t/900+q.f))*d;if(q.y<-4){q.y=H+4;q.x=Math.random()*W}if(q.x>W+4)q.x=-4;c.globalAlpha=.35+.35*Math.sin(t/260+q.f*3);c.fillStyle='#ffc979';c.beginPath();c.arc(q.x,q.y,q.r,0,7);c.fill()}};requestAnimationFrame(f)}
/* 答對：金光掃過、蓋章；答錯：風沙一陣 */
self.fxA=ok=>{const c=document.querySelector('#app .card');if(!c)return;const s=el('b','stamp '+(ok?'y':'n'),c);s.textContent=ok?'答對':'再練';if(calm)return;const w=el('i',ok?'sweep':'dust');setTimeout(()=>w.remove(),1100);if(!ok){c.classList.remove('shk');c.offsetWidth;c.classList.add('shk')}};
/* 攻下一個村莊：整個畫面從藍夜變金色，石獅變成你的隊友 */
self.fxWin=(scene,town,sub,stone,real,done)=>{if(calm)return done();const d=el('div','winx');d.setAttribute('role','status');d.innerHTML=`<i class="a" style="background-image:url(m/s/${scene}.jpg);transform-origin:${O[scene]}"></i><i class="n"></i><i class="g"></i><div class="w"><span class="md"><img src="m/l/${stone}.webp" alt=""><img class="r" src="m/l/${real}.webp" alt=""><u></u></span><h2></h2><p></p><em>攻下</em></div>`;d.querySelector('h2').textContent=town;d.querySelector('p').textContent=sub;let k=0;const end=()=>{if(k++)return;done();d.classList.add('o');setTimeout(()=>d.remove(),450)};d.onclick=end;setTimeout(end,3000);let m=null;try{if(localStorage.getItem('kmSound')!=='0'){m=new Audio('m/win.mp3');m.volume=.7;m.play().catch(()=>{})}}catch(e){}};
}
