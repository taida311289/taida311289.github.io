/* Metric model with precomputed illumination. The same mesh drives WebGL and Canvas. */
(function(root){
const near=.052
function decode(bin){
 const packed=new Uint16Array(bin), count=packed.length/16
 const data=new Float32Array(count*4*8)
 for(let i=0,k=0;i<packed.length;i+=16){
  const w=packed[i+14],h=packed[i+15],u=packed[i+12],v=packed[i+13]
  for(let j=0;j<4;j++){
   for(let t=0;t<3;t++)data[k++]=(packed[i+j*3+t]-1000)/1800
   data[k++]=h?(u+(j===1||j===2?w-.5:.5)):-1
   data[k++]=h?(v+(j>=2?h-.5:.5)):0
   data[k++]=h?255:u;data[k++]=h?255:v;data[k++]=h?255:w
  }
 }
 return {data,count}
}
function sections(x,z){
 if(z<15.68||z<18&&x<27)return x<27?[4,0,7]:[7,0,4]
 if(z>26.05){
  if(x<9.95||x<18.95&&z>28.18)return [6,8,3,2,5]
  if(x<19.05)return[3,6,8,2,0,9,5]
  if(x>27.1)return[9,2,3,0,6]
  return[2,0,3,9,1,6,4,7]
 }
 if(x<10)return [5,1,0,3]
 if(x<13)return [1,5,0,2,7]
 return [0,1,2,4,7,5,3,9]
}
function zones(x,z){
 const a=sections(x,z)
 if(a.includes(0))a.push(15,18)
 if(a.includes(1)||a.includes(5))a.push(12)
 if(a.includes(2))a.push(10,11,13,14,16,17)
 return a
}
function door(id,c){
 const ease=x=>{x=Math.min(1,Math.max(0,x));return x*x*(3-2*x)}
 if(id===15){
  const X=27,Z=17.52
  const d=Math.hypot(c.x-Math.max(25.9,Math.min(X,c.x)),c.z-16.95)
  const a=-1.558*ease((1.89-d)/.98)
  const co=Math.cos(a),si=Math.sin(a)
  return [co,si,X-X*co+Z*si,Z-Z*co-X*si]
 }
 if(id===18)return [1,0,-1.23*ease((1.74-Math.hypot(c.x-32.11,c.z-15.68))/.92),0]
 if(id===10||id===11||id===16||id===17){
 const f=ease((1.91-Math.hypot(c.x-23,c.z-26))/.94)
 return [1,0,(id%2?1:-1)*1.023*f,0]
 }
 if(id===12||id===13||id===14){
 const sign=id===14?1:-1,X=id===12?10:27,Z=id===12?25.648:27.27+sign*.844
 const a=1.552*sign*ease((1.84-Math.hypot(c.x-X,c.z-(id===12?25.06:27.27)))/.992)
 const b=Math.cos(a),d=Math.sin(a)
 return [b,d,X-X*b+Z*d,Z-Z*b-X*d]
 }
 return [1,0,0,0]
}
const glVertex=`
attribute vec3 a;
attribute vec2 uv;
attribute vec3 col;
varying highp vec2 tex;
varying vec3 tint;
uniform vec3 eye;
uniform vec4 door;
varying highp vec3 pt;
uniform vec4 tilt;
uniform vec2 focal;
void main(){
 pt=vec3(a.x*door.x-a.z*door.y+door.z,a.y,a.x*door.y+a.z*door.x+door.w);
 vec3 v=pt-eye;
 float d=v.x*tilt.x-v.z*tilt.y;
 float z=d*tilt.w+v.y*tilt.z;
 vec2 pos=vec2(v.x*tilt.y+v.z*tilt.x, v.y*tilt.w-d*tilt.z);
 gl_Position=vec4(pos*focal,z-0.104,z);
 tex=uv/4096.;
 tint=col/255.;
}`
const glPixel=`
precision highp float;
uniform sampler2D atlas;
uniform vec3 eye;
uniform float glass;
varying highp vec3 pt;
varying highp vec2 tex;
varying vec3 tint;
void main(){
 vec3 c=tex.x<0.?tint:texture2D(atlas,tex).rgb;
 if(glass>0.5){
   float sheen=pow(1.-abs(normalize(eye-pt).z),2.);
   float stripe=smoothstep(.9,1.,sin(pt.x*5.3-pt.y*2.13));
   gl_FragColor=vec4(.52,.66,.69,.115+.26*sheen+.046*stripe);return;
 }
 if(pt.y<.002&&tex.x>=0.){
    vec2 d=pt.xz-eye.xz;
    vec2 f=pt.xz+d*1.62;
    float r=length(d);
    float a=pow(.5+.5*cos(f.x*1.37),11.)*pow(.5+.5*cos(f.y*1.63),6.);
    float k=pow(.5+.5*sin(pt.x*337.2+sin(pt.z*9.1)),4.);
    c+=vec3(.11,.095,.069)*smoothstep(1.,6.,r)*(.28+a)*(.66+.34*k);
 }
 gl_FragColor=vec4(c,1.);
}`
function hardware(g,atlas,mesh,groups){
 const P=g.createProgram()
 for(let [type,code] of [[g.VERTEX_SHADER,glVertex],[g.FRAGMENT_SHADER,glPixel]]){
  let sh=g.createShader(type);g.shaderSource(sh,code);g.compileShader(sh)
  if(!g.getShaderParameter(sh,g.COMPILE_STATUS))throw new Error(g.getShaderInfoLog(sh))
  g.attachShader(P,sh)
 }
 g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error(g.getProgramInfoLog(P))
 g.useProgram(P)
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,mesh.data,g.STATIC_DRAW)
 for(let [n,sz,d] of [['a',3,0],['uv',2,12],['col',3,20]]){
  const slot=g.getAttribLocation(P,n);g.enableVertexAttribArray(slot);g.vertexAttribPointer(slot,sz,g.FLOAT,false,32,d)
 }
 let index=new Uint32Array(mesh.count*6)
 for(let i=0,j=0;i<mesh.count*4;i+=4){index[j++]=i;index[j++]=i+1;index[j++]=i+2;index[j++]=i;index[j++]=i+2;index[j++]=i+3}
 g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ELEMENT_ARRAY_BUFFER,index,g.STATIC_DRAW)
 g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,g.createTexture())
 g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,atlas)
 g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR)
 if(g.TEXTURE_MAX_LEVEL){
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAX_LEVEL,2);g.generateMipmap(g.TEXTURE_2D)
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)
 }else g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR)
 const loc=n=>g.getUniformLocation(P,n),eye=loc('eye'),tilt=loc('tilt'),focal=loc('focal')
 const model=loc("door"),pane=loc("glass")
 g.blendFunc(g.SRC_ALPHA,g.ONE_MINUS_SRC_ALPHA);g.enable(g.DEPTH_TEST);g.clearColor(.32,.3,.29,1)
 return (W,H,F,c)=>{
  g.viewport(0,0,W,H);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT)
  g.uniform3f(eye,c.x,c.y,c.z);g.uniform2f(focal,2*F/W,2*F/H)
  g.uniform4f(tilt,Math.sin(c.a),Math.cos(c.a),Math.sin(c.h),Math.cos(c.h))
  for(let id of zones(c.x,c.z))for(let [i,start,len] of groups)if(i===id){
   let windowpane=id===16||id===17
   if(windowpane)g.enable(g.BLEND)
   g.uniform4fv(model,door(id,c));g.uniform1f(pane,windowpane?1:0)
   g.drawElements(g.TRIANGLES,len*6,g.UNSIGNED_INT,start*24)
   if(windowpane)g.disable(g.BLEND)
  }
 }
}
// Inverse-depth scanline rasterizer for browsers without hardware acceleration.
function raster(atlas,mesh,groups){
 const src=mesh.data, v=new Float64Array(20),clipped=new Float64Array(35),idx=[0,5,10,15]
 let depth,px,W,H,F,ink
 function triangle(A,B,C){
  let a=A,b=B,c=C,T=clipped
  if(T[a+1]>T[b+1]){let k=a;a=b;b=k}
  if(T[b+1]>T[c+1]){let k=b;b=c;c=k}
  if(T[a+1]>T[b+1]){let k=a;a=b;b=k}
  const xa=T[a],xb=T[b],xc=T[c],ya=T[a+1],yb=T[b+1],yc=T[c+1]
  const top=Math.max(0,Math.ceil(ya)),end=Math.min(H,Math.ceil(yc))
  if(top>=end)return
  let d1=xb-xa,d2=xc-xa,e1=yb-ya,e2=yc-ya,A2=d1*e2-d2*e1
  if(Math.abs(A2)<.0002)return
  let inv=1/A2,D=T[a+2],dB=T[b+2]-D,dC=T[c+2]-D,dx=(dB*e2-dC*e1)*inv,dy=(d1*dC-d2*dB)*inv
  let U=T[a+3],uB=T[b+3]-U,uC=T[c+3]-U,ux=(uB*e2-uC*e1)*inv,uy=(d1*uC-d2*uB)*inv
  let V=T[a+4],vB=T[b+4]-V,vC=T[c+4]-V,vx=(vB*e2-vC*e1)*inv,vy=(d1*vC-d2*vB)*inv
  let ab=d1/e1,bc=(xc-xb)/(yc-yb),ac=d2/e2
  for(let y=top;y<end;y++){
   let A=xa+(y-ya)*ac,B=y<yb?xa+(y-ya)*ab:xb+(y-yb)*bc
   let left=Math.max(0,Math.ceil(Math.min(A,B))),right=Math.min(W,Math.ceil(Math.max(A,B)))
   if(left>=right)continue
   let d=D+(y-ya)*dy+(left-xa)*dx,u=U+(y-ya)*uy+(left-xa)*ux,b=V+(y-ya)*vy+(left-xa)*vx
   let off=y*W
   for(let x=left;x<right;x++){
    let ix=off+x
    if(d>depth[ix]){
     depth[ix]=d
     if(ink)px[ix]=ink
     else if(W<=490&&H<=490)px[ix]=atlas[(u/d|0)+(b/d|0)*4096]
     else {const s=u/d-.5,t=b/d-.5,j=s|0,k=t|0,z=k*4096+j
      const tx=((s-j)*16)|0,ty=((t-k)*16)|0
      let col1=atlas[z],col2=atlas[z+1],col3=atlas[z+4096],col4=atlas[z+4097]
      const mask=0x00ff00ff
      let lo=(((col1&mask)*(16-tx)+(col2&mask)*tx)*(16-ty)+((col3&mask)*(16-tx)+(col4&mask)*tx)*ty)>>>8
      let hi=(((col1&65280)*(16-tx)+(col2&65280)*tx)*(16-ty)+((col3&65280)*(16-tx)+(col4&65280)*tx)*ty)>>>8
      px[ix]=0xff000000|(lo&mask)|(hi&65280)
     }
    }
    d+=dx;u+=ux;b+=vx
   }
  }
 }
 // Clusters share a bounding volume. Cull them before transforming individual
 // vertices, including furniture behind the walls separating the main rooms.
 const cells=[]
 for(const [n,start,len] of groups){
  if(n===16||n===17)continue
  for(let b=start*32;b<(start+len)*32;){
   let x=1e5,y=1e5,z=1e5,X=-1e5,Y=-1e5,Z=-1e5,end=b
   while(end<(start+len)*32 && end<b+32*24){
    let t=end
    for(let k=end;k<end+32;k+=8){
     x=Math.min(x,src[k]);X=Math.max(X,src[k])
     y=Math.min(y,src[k+1]);Y=Math.max(Y,src[k+1])
     z=Math.min(z,src[k+2]);Z=Math.max(Z,src[k+2])
    }
    end=t+32
    if(X-x+Z-z>4.2)break
   }
   cells.push({b,end,n,x,y,z,X,Y,Z,mx:(x+X)/2,my:(y+Y)/2,mz:(z+Z)/2,rx:(X-x)/2,ry:(Y-y)/2,rz:(Z-z)/2})
   b=end
  }
 }
 function visibility(cam,s,c,k,p,ex,ey){
  const x=cam.x,y=cam.y,z=cam.z,allowed=new Uint8Array(19),doors=[]
  for(let i of zones(x,z)){allowed[i]=1;if(i>=10)doors[i]=door(i,cam)}
  const planes=[[s*k,p,-c*k],[c+s*k*ex,p*ex,s-c*k*ex],[-c+s*k*ex,p*ex,-s-c*k*ex],
  [s*(k*ey-p),k+p*ey,c*(p-k*ey)],[s*(k*ey+p),p*ey-k,-c*(p+k*ey)]]
  const gates=[]
  // Each boundary is checked only for groups wholly across it.
  function gate(vertical,wall,left,right){
   let a=vertical?x:z,b=vertical?z:x
   let r=a-wall
   if(Math.abs(r)<.14)return
   let lo=(left-b)/r,hi=(right-b)/r
   gates.push({vertical,wall,r,b,lo,hi})
  }
  if(x>19&&x<27&&z>=26||z>18&&z<26&&x>13)gate(false,26,21.78,24.22)
  if(x>19&&z>26&&x<27)gate(true,19,26.18,28.29)
  if(x<10&&z>18)gate(true,10,z>26?26.15:24.32,z>26?28.02:25.86)
  if(x<13&&z>18&&z<26)gate(true,13,22.46,24.426)
  if(x>27&&z>26)gate(true,27,26.17,28.36)
  if(z>28.21&&x>10&&x<13.17)gate(false,28.21,10.462,11.936)
  if(x<19&&x>10&&z>26&&z<28.2)gate(true,19,26.12,28.3)
  let out=[]
  outer:for(let cl of cells){
   if(!allowed[cl.n])continue
   if(cl.n>=10){out.push(cl);continue}
   let dx=cl.mx-x,dy=cl.my-y,dz=cl.mz-z
   for(let j=0;j<5;j++){
    let pl=planes[j],a=pl[0],b=pl[1],c=pl[2]
    if(dx*a+dy*b+dz*c+cl.rx*Math.abs(a)+cl.ry*Math.abs(b)+cl.rz*Math.abs(c)<-.001)continue outer
   }
   for(let j=0;j<gates.length;j++){
    const g=gates[j],v=g.vertical,L=v?cl.x:cl.z,R=v?cl.X:cl.Z
    if(g.wall===19&&cl.z<26)continue
    if(g.r>0?R>g.wall-.112:L<g.wall+.112)continue
    let dl=(v?x:z)-L,dr=(v?x:z)-R
    if((v?cl.Z:cl.X)-g.b<Math.min(dl*g.lo,dr*g.lo)||(v?cl.z:cl.x)-g.b>Math.max(dl*g.hi,dr*g.hi))continue outer
   }
   out.push(cl)
  }
  return [out,doors]
 }
 return function(w,h,f,cam,out){
  W=w;H=h;F=f;px=out
  if(!depth||depth.length!==W*H)depth=new Float32Array(W*H)
  depth.fill(0);px.fill(0xff4b4944)
  const s=Math.sin(cam.a),c=Math.cos(cam.a),k=Math.cos(cam.h),p=Math.sin(cam.h),edgeX=W/(2*F),edgeY=H/(2*F)
  const [queue,doors]=visibility(cam,s,c,k,p,edgeX,edgeY)
  for(let cl of queue){
   const n=cl.n,tr=doors[n],m=tr?tr[0]:1,t0=tr?tr[1]:0,dx=tr?tr[2]:0,dz=tr?tr[3]:0
   for(let i=cl.b,last=cl.end;i<last;i+=32){
    let mask=31,clip=false
    for(let l=0;l<4;l++){
     let q=i+8*l,off=l*5,x=src[q]-cam.x,y=src[q+1]-cam.y,z=src[q+2]-cam.z
     if(n>=10){x=src[q]*m-src[q+2]*t0+dx-cam.x;z=src[q]*t0+src[q+2]*m+dz-cam.z}
     let a=c*x+s*z,d=s*x-c*z,b=k*y-p*d,t=k*d+p*y
     v[off]=a;v[off+1]=b;v[off+2]=t;v[off+3]=src[q+3];v[off+4]=src[q+4]
     mask&=(a< -t*edgeX?1:0)|(a>t*edgeX?2:0)|(b< -t*edgeY?4:0)|(b>t*edgeY?8:0)|(t<near?16:0)
     if(t<near)clip=true
    }
    if(mask)continue
    let count=0
    if(!clip){clipped.set(v);count=20}
    else for(let q of idx){
     let l=q?q-5:15,A=v[l+2],B=v[q+2]
     if((A<near)!==(B<near)){let t=(near-A)/(B-A);for(let m=0;m<5;m++)clipped[count++]=v[l+m]+t*(v[q+m]-v[l+m])}
     if(B>=near)for(let m=0;m<5;m++)clipped[count++]=v[q+m]
    }
    ink=src[i+3]<0?(0xff000000|(src[i+7]<<16)|(src[i+6]<<8)|src[i+5]):0
    for(let j=0;j<count;j+=5){
     let d=1/clipped[j+2]
     clipped[j]=W*.5+F*clipped[j]*d-.5;clipped[j+1]=H*.5-F*clipped[j+1]*d-.5
     clipped[j+2]=d;clipped[j+3]*=d;clipped[j+4]*=d
    }
    for(let j=10;j<count;j+=5)triangle(0,j-5,j)
   }
  }
 }
}
async function init(canvas){
 const img=new Image();img.src='interior.webp?v=10'
 const [space,bin]=await Promise.all([fetch('space.json?v=10').then(r=>r.json()),fetch('atrium.dat?v=10').then(r=>r.arrayBuffer()),img.decode()])
 const mesh=decode(bin), opts={antialias:true,alpha:false,powerPreference:'high-performance'}
 let g=canvas.getContext('webgl2',opts)||canvas.getContext('webgl',opts),draw
 if(g&&g.getParameter(g.MAX_TEXTURE_SIZE)>=4096&&(g.TEXTURE_MAX_LEVEL||g.getExtension('OES_element_index_uint'))){
  try{draw=hardware(g,img,mesh,space.groups)}catch(e){console.warn(e)}
 }
 const accel=!!draw
 if(!accel){
  if(g){const next=canvas.cloneNode();canvas.replaceWith(next);canvas=next}
  let temp=document.createElement('canvas');temp.width=temp.height=4096
  let cx=temp.getContext('2d');cx.drawImage(img,0,0)
  const buf=new Uint32Array(cx.getImageData(0,0,4096,4096).data.buffer);temp.width=1
  const software=raster(buf,mesh,space.groups),ctx=canvas.getContext('2d',{alpha:false});let frame
  draw=(w,h,f,c)=>{
   if(frame?.width!==w||frame.height!==h)frame=ctx.createImageData(w,h)
   software(w,h,f,c,new Uint32Array(frame.data.buffer));ctx.putImageData(frame,0,0)
  }
 }
 return {space,accel,render(c,w,h,f,moving){
  const sc=Math.min(devicePixelRatio||1,(accel?2200:moving?490:1420)/Math.max(w,h))
  const W=Math.round(sc*w),H=Math.round(sc*h)
  if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
  draw(W,H,sc*f,c)
 }}
}
root.Interior={door,init,raster,decode,zones}
})(globalThis)
