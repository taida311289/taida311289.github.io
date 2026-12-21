'use strict';
const $=id=>document.getElementById(id), D=document
const iconPath={
 desk:'<rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M6 3.5h2m3 0h2m3 0h2M6 20.5h2m3 0h2m3 0h2M3 12h18"/>',
 cube:'<path d="m12 2 9 5v10l-9 5-9-5V7zm0 20V12L3 7m9 5 9-5M7.5 4.5l9 5"/>',
 pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>',
 play:'<circle cx="12" cy="12" r="9.5"/><path d="m10 8 6 4-6 4Z"/>',
 map:'<path d="m3 5 6-2 6 2 6-2v16l-6 2-6-2-6 2Zm6-2v16m6-14v16"/>',
 expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',
 close:'<path d="M6 6l12 12M18 6 6 18"/>',plus:'<path d="M4 12h16M12 4v16"/>',minus:'<path d="M4 12h16"/>',
 scope:'<circle cx="12" cy="12" r="7.3"/><circle cx="12" cy="12" r="2"/><path d="M12 2v3m0 14v3M2 12h3m14 0h3"/>',
 help:'<circle cx="12" cy="12" r="9"/><path d="M9 9a3 3 0 1 1 4 2.8c-.9.35-1 1.1-1 1.9M12 17h.01"/>'
}
const ico=n=>'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">'+iconPath[n]+'</svg>'
Object.assign(iconPath,{
  grid:'<rect x="3" y="3" width="7" height="7" rx="1.4"/><rect x="14" y="3" width="7" height="7" rx="1.4"/><rect x="3" y="14" width="7" height="7" rx="1.4"/><rect x="14" y="14" width="7" height="7" rx="1.4"/>',
  route:'<circle cx="5" cy="18.5" r="2.5"/><path d="M7.5 18.5h10a3 3 0 1 0 0-6h-11a3.5 3.5 0 0 1 0-7h3"/><path d="M21 6c0 2.2-3.5 5-3.5 5S14 8.2 14 6a3.5 3.5 0 0 1 7 0Zm-3.52 0h.04"/>',
  arrow:'<path d="M12 20V4m-7 7 7-7 7 7"/>',next:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
  look:'<path d="M5 4v5h5M19 20v-5h-5"/><path d="M5 9a8 8 0 0 1 15 1M4 14a8 8 0 0 0 15 1"/><circle cx="12" cy="12" r="1.5"/>',
  home:'<path d="m2 11 10-8 10 8M5 9v12h5v-7h4v7h5V9"/>',
  see:'<path d="M2 12Q12-3 22 12Q12 27 2 12Z"/><circle cx="12" cy="12" r="3.5"/>',
  hide:'<path d="M2 2l20 20M6 6q-2 2-4 6 6 9 14 6M9 5q8-2 13 7l-3 4M10 10a3 3 0 0 0 4 4"/>',
  pause:'<path d="M9 6v12M15 6v12" stroke-width="3"/>',
  fold:'<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>'
})
D.querySelectorAll('[data-icon]').forEach(el=>el.outerHTML=ico(el.dataset.icon))
const rad=Math.PI/180,clamp=(v,min,max)=>Math.min(max,Math.max(min,v)),delta=a=>Math.atan2(Math.sin(a),Math.cos(a))
const viewport=$('viewport'),pins=$('pins'),panel=$('panel'),content=$('content'),body=D.body
const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
const pos=([x,z,a,h,y=1.546])=>({x,z,a:a*rad,h:h*rad,y})
let cam=pos(places[10][1]),id=10,alt=false,zoom=1,w,h,F,room,nav,tipTimer,lastDraw=0
let redraw=true,fine=true,stillAt=0,eyeAbove=false,ready=false,motion=null,muted=false
let keys={},analog=[0,0],control=null,gestures=new Map(),spread=0,travel=0
const active=(v,duration=1400)=>{clearTimeout(tipTimer);$('tip').textContent=v;$('tip').hidden=!v;if(v)tipTimer=setTimeout(()=>$('tip').hidden=true,duration)}
const change=(walking=false)=>{redraw=true;fine=!walking;stillAt=performance.now()+134}
function size(){
 w=viewport.clientWidth;h=viewport.clientHeight;change()
}
function hash(v){if(location.hash!=='#'+v)try{history.replaceState(null,'','#'+v)}catch{}}
function resetKeys(){keys={};analog=[0,0];control=null;$('stick').lastElementChild.style.transform='';gestures.clear();travel=0;spread=0}
function above(){
 const portrait=w/h<1
 return portrait?pos([21.04,21.545,0,-70,2.73]):pos([22.407,20.42,-90,-56,2.775])
}
function paint(){
 const overhead=w/h<1?Math.min(h*.336,w*.809):Math.min(w*.462,h*.88)
 F=eyeAbove?overhead:Math.max(w*.524,h*(w/h<.85?.54:.665))*zoom
 room.render(eyeAbove?above():cam,w,h,F,!fine)
 if(!motion&&!eyeAbove)layoutPins()
 redraw=false;lastDraw=performance.now()
}
function region(i){
 if(i===10)return '金門本部　／　四樓入口'
 if(i===11||i===12||i===13||i===15)return '電梯左側　／　紅磚走廊'
 if(i===14)return '電梯右側　／　教學空間'
 if(i===4||i===3)return '玻璃門內　／　討論區'
 if([1,0,2].includes(i))return '玻璃門內　／　閱讀空間'
 if([7,8].includes(i))return '玻璃門內　／　教學空間'
 return '玻璃門內　／　公共空間'
}
function describe(i,other=false){
 id=i;alt=other
 $('region').textContent=region(i)
 $('title').textContent=eyeAbove?'長桌俯視':places[i][0]
 const reverse={15:'回到紅磚走廊後，左轉往倪耀教室，右轉回電梯廳。',3:'木紋牆上的門通往張靖教室。',4:'從座位旁回望講台，木門就在黑板右邊。',10:'回頭面向兩部電梯。點「原視角」可再轉向玻璃大門。',11:'長凳前左轉是廁所，走過長凳才是個人 K 書區。',13:'沿走道回到紅磚走廊，旁邊就是倪耀教室。'}
 $('story').textContent=eyeAbove?'兩側各 4 盞小綠燈，一張長桌共 8 盞。':other&&reverse[i]?reverse[i]:places[i][2]
 $('loopGo').hidden=i!==10
 $('desk').hidden=i!==1
 $('desk').lastElementChild.textContent=eyeAbove?'回到桌旁':'俯看長桌'
 $('place').classList.toggle('study',i===1)
 $('switch').lastElementChild.textContent=alt?'原視角':'換視角'
 $('switch').setAttribute('aria-label',alt?'回到原視角':'換視角')
 body.classList.toggle('topview',eyeAbove)
 pins.innerHTML=neighbors[i].map(([j,n])=>'<button class="point" data-walk="'+j+'"><i>'+ico('arrow')+'</i><span>'+n+'</span></button>').join('')
}
function curtain(){
 if(!reduced)$('jump').animate([{opacity:.68},{opacity:0}],{duration:340,easing:'ease-out'})
}
function stop(){
 motion=null;body.classList.remove('iswalking');$('track').hidden=true;change()
}
function teleport(i,other=false,top=false,keepLink=false){
 if(panel.open)panel.close()
 active('');stop();resetKeys()
 if(ready)curtain()
 eyeAbove=top;zoom=1
 cam=pos(other?alternates[i]:places[i][1])
 if(i===10&&other){
  zoom=w/h<.85?.72:.87
  if(w/h<.85){cam.x=24.53;cam.z=27.19;cam.h=-7*rad;zoom=Math.max(.68,Math.min(.91,w/h*1.75))}
 }
 describe(i,other)
 if(!keepLink)hash(top?'lamps':i===10&&other?'elevators':bySlug[i]);change()
}
function freeRoam(){
 if(motion){if(motion.slug==='cats'){cam.y=1.546;zoom=1}stop();hash(bySlug[id])}
 if(eyeAbove){eyeAbove=false;describe(id,alt);hash(bySlug[id])}
}
function walked(){
 const i=at(cam.x,cam.z)
 if(id!==i)describe(i)
 if(!motion&&location.hash!=='#'+bySlug[i])hash(bySlug[i])
}
function portal(i,j){
 const gate={
 '0,3':[13,23.44],'0,1':[22.46,22.51],'0,2':[17.1,24.5],
 '3,4':[10,25.06],'3,0':[13,23.44],'4,3':[10,25.06],
 '5,0':[19.15,23.73],'5,6':[27.47,22.69],'5,10':[23,26],
 '6,7':[32.11,15.68],'6,8':[27,16.95],'7,6':[32.11,15.68],'8,6':[27,16.95],
 '9,10':[23,26.8],'10,5':[23,26],'10,11':[19,27.22],'10,14':[27,27.27],
 '11,15':[16.875,28.21],'15,11':[16.875,28.21],'11,12':[10,27.1],'11,13':[11.22,28.21],'11,10':[19,27.22],'12,11':[10,27.1],'13,11':[11.21,28.21],'14,10':[27,27.27]}
 return gate[i+','+j]||places[j][1]
}
function layoutPins(){
 const compact=w<=650,tiles=[],home=id===10&&Math.abs(delta(cam.a))<.46&&cam.z>27.55
 const limit=compact?57:84
 const floor=Math.min(h*(compact?.56:.675),$('place').getBoundingClientRect().top-56)
 const ceil=Math.min(h*.34,Math.max(94,h*.26))
 let idx=0
 for(let el of pins.children){
  const j=+el.dataset.walk,[tx,tz]=portal(id,j)
  let dx=tx-cam.x,dz=tz-cam.z,angle=delta(Math.atan2(dx,-dz)-cam.a),r=Math.hypot(dx,dz)
  let d=dx*Math.sin(cam.a)-dz*Math.cos(cam.a),dy=.92-cam.y,O=d*Math.cos(cam.h)+dy*Math.sin(cam.h)
  let x=w*.5+F*Math.tan(clamp(angle,-1.14,1.14)),y=O>.2?h*.5-F*(dy*Math.cos(cam.h)-d*Math.sin(cam.h))/O:h*.51
  if(home){
    x=w*(j===11?.157:j===14?.843:.5)
    y=h*(j===5?(compact?.515:.616):(compact?.393:.53))
  }else{
   x=clamp(x,Math.max(limit,w*.118),w-Math.max(limit,w*.118))
   y=clamp(y,ceil,floor)
  }
  const around=Math.abs(angle)>1.69
  const exit=neighbors[id].length===1||id===3&&j===4||id===0&&j===5
  if(!home&&around&&exit){
    x=angle<0?Math.max(w*.12,limit):w-Math.max(w*.12,limit)
    y=clamp(h*.49,ceil,floor)
  }
  const hidden=id===10&&alt&&Math.cos(cam.a)<-.68||!home&&(around&&!exit||r<.33||Math.abs(cam.h)>.76)
  el.hidden=hidden
  if(!hidden)tiles.push({el,x,y,angle,idx,dist:j===15?-1:Math.abs(angle)+.02*r})
  idx++
 }
 const used=[]
 for(let t of tiles.sort((a,b)=>a.dist-b.dist)){
  const {el,angle}=t
  let x=clamp(t.x,limit,w-limit),y=clamp(t.y,ceil,floor),gap=compact?102:145
  if(!home){
   for(let b of used)if(Math.abs(b.x-x)<gap&&Math.abs(b.y-y)<90){
    let sign=b.x<x?1:-1
    if(b.x+sign*gap>limit&&b.x+sign*gap<w-limit)x=b.x+sign*gap
    else y=b.y-93
   }
   if(y<ceil||used.some(b=>Math.abs(b.x-x)<gap-3&&Math.abs(b.y-y)<88)){el.hidden=true;continue}
  }
  el.style.left=x+'px';el.style.top=y+'px'
  el.firstChild.firstChild.style.transform='rotate('+(Math.abs(angle)<.25?0:Math.sign(angle)*(Math.abs(angle)>1.69?145:Math.abs(angle)>.95?90:45))+'deg)'
  used.push({x,y})
 }
}
function pathTo(x,z,X,Z,exact=true){
 const path=nav.route(x,z,X,Z)
 let [u,v]=path.at(-1)||[x,z]
 if(nav.line(u,v,X,Z)&&nav.free(X,Z)){
  if(!path.length||Math.hypot(u-X,v-Z)>.0001)path.push([X,Z])
 }else if(exact)return []
 return path
}
function startPath(label,steps,to,slug,guided=false){
 const actions=[]
 let x=cam.x,z=cam.z,a=cam.a,h=cam.h,total=0,y=cam.y,lens=zoom
 const append=(X,Z,A,H,time,cue,isWalk=false)=>{
  if(time<.002)return
  actions.push({x,z,a,h,X,Z,A:delta(A-a),H,time,t0:total,cue,isWalk,...(slug==='cats'?{y,Y:y,lens,L:lens}:{})})
  total+=time;x=X;z=Z;a=A;h=H
 }
 for(let [X,Z,ang,cue,wait=0,pitch=-7,duration,Y=1.546,L=1] of steps){
   let points=pathTo(x,z,X,Z)
   if(!points.length){active('前方有家具，請改點旁邊的走道。');return}
   if(duration&&nav.line(x,z,X,Z)){
    append(X,Z,ang*rad,pitch*rad,duration,cue,true)
    const step=actions.at(-1)
    step.glide=true
    if(slug==='cats'){
     Object.assign(step,{y,Y,lens,L});y=Y;lens=L
    }
    if(wait)append(X,Z,ang*rad,pitch*rad,wait,cue)
    continue
   }
   for(let [u,v] of points){
    const bearing=Math.atan2(u-x,z-v),length=Math.hypot(u-x,v-z),turn=Math.abs(delta(bearing-a))
    if(length<.002)continue
    if(length>.24&&turn>.32)append(x,z,bearing,-6*rad,turn/(guided?2.28:3.4)+.09,cue)
    append(u,v,length<.3?a:bearing,-7*rad,length/(guided?1.72:2.36),cue,true)
   }
   if(ang!==null){
    const A=ang*rad,H=pitch*rad,d=Math.abs(delta(A-a))
    if(d>.02||Math.abs(H-h)>.01)append(x,z,A,H,.17+d/(guided?2.6:3.4),cue)
    if(wait)append(x,z,A,H,wait,cue)
   }
 }
 // Ease the start/end of each pan while keeping a smooth turn through intermediate angles.
 for(let i=0;i<actions.length;i++){
  const cur=actions[i]
  if(!cur.glide)continue
  const slope=adj=>adj?.glide&&adj.A*cur.A>0?2/(1+cur.A*adj.time/(adj.A*cur.time)):0
  cur.m0=slope(actions[i-1]);cur.m1=slope(actions[i+1])
 }
 if(!actions.length)return
 motion={actions,label,total,t:0,index:0,to,slug,paused:false}
 if(slug)hash(slug)
 body.classList.add('iswalking')
 $('track').hidden=false;$('going').textContent=label
 setPause(false);animate(0)
}
function setPause(value){
 if(!motion)return
 motion.paused=value
 $('pause').innerHTML=ico(value?'play':'pause')
 $('pause').setAttribute('aria-label',value?'繼續導覽':'暫停導覽')
}
function animate(dt){
 const run=motion
 if(!run||run.paused||panel.open)return
 run.t=Math.min(run.total,run.t+dt)
 while(run.index<run.actions.length-1&&run.actions[run.index+1].t0<=run.t)run.index++
 const v=run.actions[run.index],q=clamp((run.t-v.t0)/v.time,0,1),f=v.isWalk?q:q*q*(3-2*q)
 const smooth=q*q*(3-2*q)
 const look=v.glide?smooth+q*(1-q)*((1-q)*v.m0-q*v.m1):v.isWalk?Math.min(1,q*2):f
 if(v.Y!==undefined){cam.y=v.y+(v.Y-v.y)*smooth;zoom=v.lens+(v.L-v.lens)*smooth}
 cam.x=v.x+(v.X-v.x)*f;cam.z=v.z+(v.Z-v.z)*f;cam.a=v.a+look*v.A;cam.h=v.h+look*(v.H-v.h)
 if($('step').textContent!==v.cue)$('step').textContent=v.cue
 if(run.slug==='loop'){
  const seconds=Math.ceil(run.total-run.t),label=loopTitle+' · 剩餘 '+Math.floor(seconds/60)+':'+String(seconds%60).padStart(2,'0')
  if($('going').textContent!==label)$('going').textContent=label
 }
 $('bar').firstElementChild.style.transform='scaleX('+run.t/run.total+')'
 walked();change(true)
 if(run.t>=run.total){
  const dest=run.to??at(cam.x,cam.z)
  const back=run.slug==='zhang'||run.slug==='to-restroom'
  stop();describe(dest,back);hash(bySlug[dest])
  if(run.slug==='loop')active('已走完一圈，回到電梯廳。',2600)
 }
}
function tour(trip){
 teleport(10,false,false,true)
 startPath(trip[0]==='loop'?loopTitle:trip[0]==='cats'?'找三隻貓':'前往'+places[trip[3]][0],trip[4],trip[3],trip[0],true)
}
function walkTo(j){
 if(!ready)return
 freeRoam()
 const [x,z,a,p]=places[j][1],points=[]
 if(id===10&&[11,14].includes(j)&&cam.z>27.49)points.push([23,27.24,j===11?-90:90,j===11?'走出電梯後左轉':'走出電梯後右轉'])
 if(id===10&&j===5&&cam.z>26.6)points.push([23,26.49,0,'靠近玻璃門，向前走'])
 if(id===0&&j===3)points.push([13.55,23.48,-90,'順著黃牆直走'])
 if(id===11&&j===15)points.push([16.875,27.27,180,'從長凳前轉進短走道',.44])
 if(id===15&&j===11)points.push([16.875,27.27,90,'回到紅磚走廊'])
 if(id===11&&j===13)points.push([11.19,27.19,180,'走到長凳盡頭，左轉進側門'])
 if(id===3&&j===4)points.push([11.54,25.06,-90,'轉向討論區旁的木門'])
 if(id===6&&j===8){
  if(cam.z>20.4)points.push(...sprintEntry)
  else if(cam.z>17.95)points.push([28.92,16.95,-90,'電視前左轉，面向六角門',.6],...sprintEntry.slice(-3))
  else points.push([27.65,16.95,-90,'面向六角門'],...sprintEntry.slice(-2))
 }else{
  if(id===8&&j===6)points.push([28.52,16.95,90,'從六角門走回沙發區'])
  points.push([x,z,a,'前往'+places[j][0],0,p])
 }
 startPath('自由漫遊',points,j,null)
}
function floorWalk(X,Y){
 const a=(X-w/2)/F,b=(h/2-Y)/F,dy=b*Math.cos(cam.h)+Math.sin(cam.h)
 if(dy>-.033){active('點選地面移動，或拖曳畫面環顧。');return}
 const range=Math.min(-cam.y/dy,5.3/Math.hypot(a,1)),d=Math.cos(cam.h)-b*Math.sin(cam.h)
 const dx=(a*Math.cos(cam.a)+d*Math.sin(cam.a))*range,dz=(a*Math.sin(cam.a)-d*Math.cos(cam.a))*range
 let frac=1
 while(frac>.06&&!nav.line(cam.x,cam.z,cam.x+dx*frac,cam.z+dz*frac))frac-=.04
 if(frac<.07||Math.hypot(dx,dz)*frac<.16){active('前方有障礙物，請點選走道。');return}
 startPath('自由漫遊',[[cam.x+dx*frac,cam.z+dz*frac,null,'點一下畫面即可停下']],null,null)
}

function mapRoute(value){
 const run=trips.find(t=>t[0]===value)
 const line=$('walkline')
 if(!line)return
 $('mapgo').disabled=!run
 if(!run){line.innerHTML='';return}
 const nodes=[[23,29.06]]
 for(const [x,z] of run[4])nodes.push(...pathTo(...nodes.at(-1),x,z))
 const path=nodes.map(([x,z],i)=>(i?'L':'M')+x+' '+z).join(' ')
 const [x,z]=nodes.at(-1)
 line.innerHTML='<path d="'+path+'" stroke="white" stroke-width=".41"/><path d="'+path+'" stroke="#9e451e" stroke-width=".245"/>'+
  nodes.map(([x,z])=>'<circle cx="'+x+'" cy="'+z+'" r=".21" fill="#ffe3a5" stroke="#9e451e" stroke-width=".1"/>').join('')+
  '<circle cx="'+x+'" cy="'+z+'" r=".43" fill="#9e451e" stroke="white" stroke-width=".14"/>'
}
function mapTools(){
 return '<div class="mapbar"><label for="selectTrip">從電梯廳出發</label><select id="selectTrip"><option value="">在圖上查看路線</option>'+
 trips.map(([slug,,,j])=>'<option value="'+slug+'">'+(slug==='loop'?loopTitle:slug==='cats'?'找三隻貓':'往'+places[j][0])+'</option>').join('')+
 '</select><button id="mapgo" disabled>'+ico('play')+'開始導覽</button></div>'
}

function mapHtml(){
 const rect=(x,z,w,h,c)=>'<rect x="'+x+'" y="'+z+'" width="'+w+'" height="'+h+'" fill="'+c+'"/>'
 const diagram=footprint.map(([x,z,w,h],i)=>rect(x,z,w,h,i===5||i===6?'#b1ac8f':i===3||i===4||i===10?'#e3d3b4':'#c9cbbd')).join('')+
 room.space.solids.map(([x,z,X,Z])=>rect(x,z,X-x,Z-z,X-x>3||Z-z>3||X-x<.14||Z-z<.14?'#40574c':'#7f9181')).join('')+
 '<g id="walkline" fill="none" stroke-linecap="round" stroke-linejoin="round"></g><g transform="translate('+cam.x+' '+cam.z+') rotate('+cam.a/rad+')"><path d="M0 0 -1.4 -2.43Q0 -3 1.4 -2.43Z" fill="#0b8957" opacity=".65"/><circle r=".45" fill="#0b8957" stroke="white" stroke-width=".13"/></g>'
 const anchors=[[19.13,23.68],[17.82,20.34],[15.61,24.71],[11.51,21.91],[5,21.96],[24.6,20.2],[30.1,22],[30.22,10.65],[23.06,10.92],[23,24.43],[23,27.34],[15.74,27.14],[5.08,30],[11.59,31.3],[30.4,30.41],[16.88,29.36]]
 const badge=(n,i)=>'<button class="'+(n===id?'active':'')+'" data-to="'+n+'" aria-label="'+places[n][0]+'" title="'+places[n][0]+'" style="left:'+((anchors[n][0]+1)/35.5*100)+'%;top:'+((anchors[n][1]-3)/32*100)+'%">'+(i+1)+'</button>'
 return '<p>點選編號或名稱可直接前往。綠點是你的位置，橘線是選定的導覽路線。</p>'+mapTools()+'<div class="mapgrid"><div class="plan"><svg viewBox="-1 3 35.5 32" role="img" aria-label="台金大門文理補習班四樓動線示意">'+diagram+'</svg>'+order.map(badge).join('')+'</div><div class="maplist">'+order.map((n,i)=>'<button class="'+(n===id?'active':'')+'" data-to="'+n+'"><b>'+String(i+1).padStart(2,'0')+'</b>'+places[n][0]+'</button>').join('')+'</div></div>'
}
function show(name){
 if(!ready||panel.open)return
 resetKeys();active('')
 panel.dataset.page=name
 $('label').textContent=({routes:'從電梯廳出發',directory:'空間一覽',map:'四樓平面示意圖',help:'漫遊操作'})[name]
 const image=n=>'<img src="stops/'+n+'.webp?v=10" alt="">'
 if(name==='directory'){
  content.innerHTML='<p>選擇一個空間，直接移到室內。</p><div class="grid">'+order.map((n,i)=>'<button data-to="'+n+'" class="tile '+(n===id?'active':'')+'">'+image(n)+'<div class="caption">'+places[n][0]+'</div></button>').join('')+'</div>'
 }else if(name==='routes'){
  content.innerHTML='<p>選「自動走一圈」參觀全區，或選一個目的地。途中可暫停，也能隨時接手漫遊。</p><div class="grid">'+trips.map(([slug,title,txt,n],i)=>'<button class="tile trip" data-trip="'+i+'">'+image(slug==='cats'?places.length:n)+'<span class="over">'+title+'</span><div class="caption">'+(slug==='loop'?loopTitle:slug==='cats'?'找三隻貓':places[n][0])+'<small>'+txt+'</small>'+ico('next')+'</div></button>').join('')+'</div>'
 }else if(name==='map'){
  content.innerHTML=mapHtml()
  let choice=$('selectTrip')
  choice.value=motion?.slug||trips.find(t=>t[3]===id)?.[0]||''
  mapRoute(choice.value)
  choice.onchange=()=>mapRoute(choice.value)
  $('mapgo').onclick=()=>{let route=trips.find(t=>t[0]===choice.value);if(route)tour(route)}
 }
 else content.innerHTML=[
 ['look','環顧四周','用滑鼠或手指拖曳，看向不同方向。用滾輪或雙指縮放。'],
 ['route','沿著路線走','選「路線導覽」從電梯廳出發，或點金色箭頭走到下一處。接近玻璃門時，門會自動打開。'],
 ['scope','自由移動','點地面走近，點一下即可停下。手機可拖動左下方圓鈕，電腦可用 W、A、S、D 移動，方向鍵前進、後退或轉身。'],
 ['desk','換個角度','點「換視角」看同一空間的另一側。在小綠燈自習區可選「俯看長桌」。'],
 ['hide','只看空間','按右上角眼睛，或在鍵盤按 H，隱藏與顯示按鈕。點左上角「台金大門」回到電梯廳。']
 ].map(([ic,t,s])=>'<div class="how">'+ico(ic)+'<div><b>'+t+'</b><p>'+s+'</p></div></div>').join('')
 panel.showModal();content.scrollTop=0
}
function cleaner(){
 muted=!muted
 body.classList.toggle('clear',muted)
 let txt=muted?'顯示介面':'隱藏介面'
 $('clean').title=txt;$('clean').setAttribute('aria-label',txt)
 $('clean').setAttribute('aria-pressed',String(muted));$('clean').innerHTML=ico(muted?'see':'hide')
 if(muted&&motion)freeRoam()
}
function setZoom(v){if(!eyeAbove){zoom=clamp(v,.68,2.25);change(true)}}
$('plus').onclick=()=>setZoom(zoom*1.16)
$('minus').onclick=()=>setZoom(zoom/1.16)
$('home').onclick=$('brand').onclick=()=>teleport(10)
$('clean').onclick=cleaner
$('switch').onclick=()=>teleport(id,!alt)
$('loopGo').onclick=()=>tour(trips[0])
$('desk').onclick=()=>teleport(1,false,!eyeAbove)
$('pause').onclick=()=>{if(motion)setPause(!motion.paused)}
$('end').onclick=freeRoam
$('close').onclick=()=>panel.close()
panel.onclick=e=>{if(e.target===panel){
 const r=panel.getBoundingClientRect()
 if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)panel.close()
}}
content.onclick=e=>{
 const el=e.target.closest('button')
 if(el?.hasAttribute('data-to'))teleport(+el.dataset.to)
 if(el?.hasAttribute('data-trip'))tour(trips[+el.dataset.trip])
}
pins.onclick=e=>{
 const el=e.target.closest('button');if(el)walkTo(+el.dataset.walk)
}
D.querySelectorAll('[data-open]').forEach(el=>el.onclick=()=>show(el.dataset.open))
if(!D.fullscreenEnabled&&!D.webkitFullscreenEnabled)$('expand').hidden=true
$('expand').onclick=async()=>{
 try{
  if(D.fullscreenElement||D.webkitFullscreenElement)await (D.exitFullscreen||D.webkitExitFullscreen).call(D)
  else await (D.documentElement.requestFullscreen||D.documentElement.webkitRequestFullscreen).call(D.documentElement)
 }catch{active('這個瀏覽器暫時無法切換全螢幕。')}
}
function full(){
 const on=D.fullscreenElement||D.webkitFullscreenElement
 $('expand').title=on?'離開全螢幕':'全螢幕';$('expand').setAttribute('aria-label',$('expand').title)
 $('expand').innerHTML=ico(on?'fold':'expand');size()
}
D.addEventListener('fullscreenchange',full);D.addEventListener('webkitfullscreenchange',full)
const stick=$('stick')
function joystick(e){
 const b=stick.getBoundingClientRect(),x=e.clientX-b.x-b.width/2,y=e.clientY-b.y-b.height/2,d=Math.max(Math.hypot(x,y),b.width*.31)
 analog=[x/d,-y/d];stick.lastElementChild.style.transform='translate('+x/d*23+'px,'+y/d*23+'px)'
}
stick.onpointerdown=e=>{if(control!==null)return;freeRoam();stick.setPointerCapture(e.pointerId);control=e.pointerId;joystick(e)}
stick.onpointermove=e=>{if(control===e.pointerId)joystick(e)}
stick.onpointerup=stick.onpointercancel=stick.onlostpointercapture=e=>{
 if(control!==e.pointerId)return
 analog=[0,0];stick.lastElementChild.style.transform='';control=null;change()
}
function pinch(){
 let [one,two]=gestures.values()
 return two?Math.hypot(one.x-two.x,one.y-two.y):0
}
function bindScene(){
 let scene=$('scene')
 scene.oncontextmenu=e=>e.preventDefault()
 scene.onwheel=e=>{e.preventDefault();setZoom(zoom*Math.exp(-.0011*clamp(e.deltaY,-240,240)))}
 scene.onpointerdown=e=>{
  if(e.button!==0)return
  if(!gestures.size)travel=motion||eyeAbove?100:0
  if(eyeAbove){teleport(1);return}
  freeRoam();scene.setPointerCapture(e.pointerId)
  gestures.set(e.pointerId,{x:e.clientX,y:e.clientY})
  if(gestures.size>=2){travel=100;spread=pinch()}
 }
 scene.onpointermove=e=>{
  if(!gestures.has(e.pointerId))return
  let pt=gestures.get(e.pointerId),dx=e.clientX-pt.x,dy=e.clientY-pt.y
  pt.x=e.clientX;pt.y=e.clientY;travel+=Math.hypot(dx,dy)
  if(gestures.size>=2){const d=pinch();if(spread>2)setZoom(zoom*d/spread);spread=d;return}
  const factor=(e.pointerType==='touch'?1.66:1.4)/Math.max(275,F)
  cam.a-=dx*factor;cam.h=clamp(cam.h+dy*factor,-1.29,1.15);change(true)
 }
 scene.onpointerup=e=>{
  if(!gestures.delete(e.pointerId))return
  if(!gestures.size&&travel<6)floorWalk(e.clientX,e.clientY)
  change()
 }
 scene.onpointercancel=scene.onlostpointercapture=e=>{gestures.delete(e.pointerId);travel=100}
 scene.addEventListener('webglcontextlost',e=>{e.preventDefault();active('正在恢復畫面…',3000)})
 scene.addEventListener('webglcontextrestored',()=>location.reload())
}
const walkKeys=['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowRight','ArrowLeft','KeyQ','KeyE']
addEventListener('keydown',e=>{
 if(!ready||panel.open||e.ctrlKey||e.metaKey||e.altKey)return
 if(walkKeys.includes(e.code)){e.preventDefault();freeRoam();keys[e.code]=true;return}
 if(e.repeat)return
 if(e.code==='KeyH')cleaner()
 if(e.code==='KeyM')show('map')
 if(e.code==='Escape'){if(muted)cleaner();else if(eyeAbove)teleport(1);else if(motion)freeRoam()}
 if(e.code==='Space'&&motion&&D.activeElement?.tagName!=='BUTTON'){e.preventDefault();setPause(!motion.paused)}
})
addEventListener('keyup',e=>{delete keys[e.code]})
addEventListener('blur',resetKeys);addEventListener('resize',size)
function move(dt){
 let u=analog[1]+(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0)
 let v=analog[0]+(keys.KeyD?1:0)-(keys.KeyA?1:0)
 let spin=(keys.ArrowRight||keys.KeyE?1:0)-(keys.ArrowLeft||keys.KeyQ?1:0)
 if(!u&&!v&&!spin)return
 cam.a+=spin*dt*1.6
 const s=dt*1.76/Math.max(1,Math.hypot(u,v)),x=s*(u*Math.sin(cam.a)+v*Math.cos(cam.a)),z=s*(v*Math.sin(cam.a)-u*Math.cos(cam.a))
 if(nav.line(cam.x,cam.z,cam.x+x,cam.z))cam.x+=x
 if(nav.line(cam.x,cam.z,cam.x,cam.z+z))cam.z+=z
 if(u||v)walked();change(true)
}
let before=0
function tick(now){
 let dt=before===0?0:Math.min(room.accel?.102:.26,(now-before)/1000)
 before=now
 if(!panel.open){
  if(motion)animate(dt);else if(!eyeAbove)move(Math.min(dt,.115))
  if(!fine&&now>stillAt){fine=true;redraw=true}
  if(redraw)paint()
 }
 requestAnimationFrame(tick)
}
function deep(){
 const key=location.hash.slice(1),index=bySlug.indexOf(key),trip=trips.find(t=>t[0]===key)
 if(trip)tour(trip)
 else if(key==='elevators')teleport(10,true)
 else if(key==='notice')teleport(10,true) // A previously shared link now opens the uncluttered lobby.
 else if(key==='lamps')teleport(1,false,true)
 else if(index!==-1)teleport(index)
 else teleport(10,false,false,true)
}
async function init(){
 try{
  size()
  room=await Interior.init($('scene'))
  nav=navigation(room.space.solids)
  bindScene();deep();paint();ready=true
  $('loading').style.opacity=0;$('loading').style.pointerEvents='none'
  setTimeout(()=>$('loading').hidden=true,470)
  addEventListener('hashchange',deep)
  requestAnimationFrame(tick)
 }catch(e){
  console.error(e);$('note').textContent='空間載入未完成，請再試一次。'
  $('retry').hidden=false;$('retry').onclick=()=>location.reload()
 }
}
init()
