// A4：路線在中間，站點一左一右，自動算字級和位置
const log=[];
function sheet(A){Q(A,'.fig').forEach(crop);
 const fit=(e,mx,mn)=>{let z=mx;e.style.fontSize=z+'px';while(e.scrollWidth>e.clientWidth+1&&z>mn)e.style.fontSize=--z+'px'};fit(A.querySelector('h1'),44,28);fit(A.querySelector('.hd p'),19,14);
 {const t=A.querySelector('.tk'),b=t.querySelector('.big');let z=parseFloat(getComputedStyle(b).fontSize);while((t.scrollWidth>t.clientWidth||b.offsetHeight>61)&&z>16)b.style.fontSize=--z+'px'}
 const q=A.querySelector('.q');let T,Bt,FH;const mode=t=>{A.classList.toggle('tight',t);FH=t?60:78;T=q.offsetTop+q.offsetHeight+(t?11:16);Bt=1122-FH-(t?10:14)};mode(false);const I=Q(A,'.it'),F=Q(A,'.fig'),nd=I.filter(e=>e.matches('.d')).length;
 const alt=[],any=[];for(let m=0;m<1<<I.length;m++){if(m&1)continue;const S=I.map((e,j)=>e.matches('.s')?[+e.dataset.i,(m>>j)&1]:0).filter(Boolean);if(S.every(x=>x[0]%2==x[1]))alt.push(m);else any.push(m)}
 const lay=(H,m,ga,gb)=>{const c=[T,T],P=[];let last=T-40;for(let j=0;j<I.length;j++){const s=I[j].matches('.s'),side=(m>>j)&1;const off=s?26:H[j]/2;const y=Math.max(c[side],last+(s?62:36)-off);P.push([side,y]);c[side]=y+H[j]+(side?gb:ga);last=y+off}return{P,c:[c[0]-ga,c[1]-gb]}};
 let best=null;
 // 先守住圖裡的字 12.5px，放不下才慢慢放寬
 for(const [mf,z1,z0,Ms,t] of [[12.5,1.3,.94,alt,0],[12.5,1.1,.9,alt,1],[12.5,1.1,.88,any,1],[11.5,1.04,.86,alt,1],[11.5,1.04,.84,any,1],[10.5,1,.8,any,1],[10.5,.8,.7,any,1],[9.5,.95,.68,any,1]]){mode(!!t);for(let z=z1;z>=z0&&!best;z-=.02){A.style.setProperty('--z',z);
  for(const m of [1.6,1.45,1.3,1.15,1,.9,.8]){F.forEach(g=>size(g,150*Math.min(z,1.1)*(m<.9?.85:1),mf,Math.max(m,.9)==.9&&m<.9?1:m,1.3));Q(A,'.eq').forEach(e=>{e.style.fontSize='';const s=parseFloat(getComputedStyle(e).fontSize);let k=s;const W=e.parentElement.getBoundingClientRect().right-13;const o=()=>Math.max(...Q(e,'span,.one').map(x=>x.getBoundingClientRect().right));while(o()>W&&k>14){k-=.5;e.style.fontSize=k+'px'}});
   const H=I.map(e=>e.offsetHeight);for(const c of Ms){const L=lay(H,c,t?10:12,t?10:12),h=Math.max(...L.c);if(h<=Bt&&(!best||h>best.h))best={z,m,mf,c,h,H,L,un:Ms==any}}if(best)break}}if(best)break}
 if(!best){log.push(A.id+' 放不下');return}
 // 剩下的空白平均分給間距
 const g0=best.un||A.matches('.tight')?10:12;let ga=g0,gb=g0;for(let r=0;r<2;r++)for(const s of [0,1]){let lo=g0,hi=70;for(let t=0;t<14;t++){const g=(lo+hi)/2,L=lay(best.H,best.c,s?ga:g,s?g:gb);if(Math.max(...L.c)<=Bt)lo=g;else hi=g}s?gb=lo:ga=lo}
 const L=lay(best.H,best.c,ga,gb),wn=A.querySelector('.wn');
 // 短的那一邊：放得下就放「什麼時候用」，放不下就把最後一格往中間移
 A.style.setProperty('--z',Math.min(best.z,1.15));const side=L.c[0]<=L.c[1]?0:1,gap=Bt-L.c[side],wh=wn.offsetHeight;let w=0;for(const z of [Math.min(best.z,1.2),1,.92]){wn.style.setProperty('--z',z);if(wn.offsetHeight+12<=gap){w=1;break}}A.style.setProperty('--z',best.z);
 const rest=gap-(w?wn.offsetHeight+12:0);if(w){wn.style.left=(side?442:18)+'px';wn.style.top=Bt-wn.offsetHeight+'px'}else wn.remove();
 const J=I.map((e,j)=>j).filter(j=>L.P[j][0]==side).pop();if(rest>14&&J===I.length-1)L.P[J][1]+=rest/2;
 I.forEach((e,j)=>{const [s,y]=L.P[j];e.classList.add(s?'R':'L');e.style.top=y+'px';const i=e.dataset.i,add=(c,x,w,Y)=>{const d=document.createElement('div');d.className=c;d.style.cssText=`left:${x}px;top:${Y}px;`+(w?`width:${w}px`:'');A.insertBefore(d,A.querySelector('.q'))};
  if(e.matches('.s')){A.querySelector(`.nx[data-i="${i}"]`).style.top=y+'px';add('br',s?404:352,s?38:38,y+23.5)}else{const Y=y+best.H[j]/2;add('bd0',s?400:366,28,Y-4);add('be',s?426:362,0,Y-14)}});
 const l=A.querySelector('.ln0');l.style.top=(q.offsetTop+q.offsetHeight-3)+'px';l.style.height=(1122-FH-q.offsetTop-q.offsetHeight+3)+'px';
 log.push(`${A.id.slice(1)}:字${best.z.toFixed(2)}/${best.mf}${best.un?'自由':''} 圖${best.m} 空${Math.round(rest)}${w?'用':''}`)}
