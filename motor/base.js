<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;background:#000}</style></head><body>
<canvas id="main" width="1080" height="1920"></canvas>
<script src="three.min.js"></script>
<script>
const W=1080,H=1920,FPS=30,TAU=Math.PI*2,INK='#190f26';
const main=document.getElementById('main'),ctx=main.getContext('2d');
const glc=document.createElement('canvas');glc.width=W;glc.height=H;
const renderer=new THREE.WebGLRenderer({canvas:glc,antialias:true,preserveDrawingBuffer:true});
renderer.setPixelRatio(1);renderer.setSize(W,H,false);

/* ---------- helpers ---------- */
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v));
const sst=t=>{t=cl(t);return t*t*t*(t*(t*6-15)+10)};
const eo=t=>1-Math.pow(1-cl(t),3);
const bo=t=>{t=cl(t);const c1=1.70158,c3=c1+1;return 1+c3*Math.pow(t-1,3)+c1*Math.pow(t-1,2)};
const pr=(s,a,b)=>cl((s-a)/(b-a));
const lerp=(a,b,t)=>a+(b-a)*t;
const mod=(a,n)=>((a%n)+n)%n;
function R(seed){let s=seed>>>0;return()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296}}
function mc(a,b,t){const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));const A=p(a),B=p(b);
  return '#'+A.map((v,i)=>Math.round(lerp(v,B[i],cl(t))).toString(16).padStart(2,'0')).join('')}
function rr(x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
const FONT='"DejaVu Sans","Liberation Sans",Arial,sans-serif';

/* ---------- 3D common ---------- */
const gmData=new Uint8Array([105,105,105,255,178,178,178,255,255,255,255,255]);
const gradMap=new THREE.DataTexture(gmData,3,1,THREE.RGBAFormat);gradMap.minFilter=gradMap.magFilter=THREE.NearestFilter;gradMap.needsUpdate=true;
const T=(c,o={})=>new THREE.MeshToonMaterial(Object.assign({color:c,gradientMap:gradMap},o));
const BM=(c,o={})=>new THREE.MeshBasicMaterial(Object.assign({color:c},o));
const inkMat=new THREE.MeshBasicMaterial({color:INK,side:THREE.BackSide});
function mesh(geo,mat,pos,ol){const m=new THREE.Mesh(geo,mat);if(pos)m.position.set(pos[0],pos[1],pos[2]);
  if(ol){const o=new THREE.Mesh(geo,inkMat);o.scale.setScalar(1+ol);m.add(o)}return m}
const SPH=(r,seg=28)=>new THREE.SphereGeometry(r,seg,Math.max(8,seg*.75|0));
function skyTex(stops){const c=document.createElement('canvas');c.width=4;c.height=512;const g=c.getContext('2d');
  const gr=g.createLinearGradient(0,0,0,512);stops.forEach(([p,col])=>gr.addColorStop(p,col));g.fillStyle=gr;g.fillRect(0,0,4,512);
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}

/* ---------- SPACE scene ---------- */
const space=new THREE.Scene();space.background=new THREE.Color('#0b0a26');
(function(){const r=R(11),pos=[];for(let i=0;i<500;i++){const a=r()*TAU,b=Math.acos(2*r()-1),d=32;pos.push(d*Math.sin(b)*Math.cos(a),d*Math.sin(b)*Math.sin(a),d*Math.cos(b))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  space.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.22,sizeAttenuation:true})))})();
const sAmb=new THREE.AmbientLight('#aab4ff',1.1);space.add(sAmb);
const sLight=new THREE.PointLight('#fff2dc',4.2,0,0);space.add(sLight);
const sunGrp=new THREE.Group();space.add(sunGrp);
sunGrp.add(mesh(SPH(1,40),BM('#ffd23f'),null,.035));

const beams=[0,1,2].map(i=>{const m=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1,8),BM('#fff2a0',{transparent:true,opacity:0,blending:THREE.AdditiveBlending,depthWrite:false}));m.rotation.z=Math.PI/2;space.add(m);return m});

function earthTex(kind){
  const c=document.createElement('canvas');c.width=1024;c.height=512;const g=c.getContext('2d');
  g.fillStyle='#2b74c9';g.fillRect(0,0,1024,512);
  g.fillStyle='#3a8ad8';for(let y=60;y<460;y+=70){g.fillRect(0,y,1024,18)}
  const rnd=R(7);
  const blobs=[[160,170,90],[250,270,70],[320,150,60],[560,150,80],[610,270,85],[720,175,95],[820,210,60],[890,340,55],[430,340,50],[100,340,45],[520,390,40],[960,150,50]];
  const shapes=blobs.map(([bx,by,br])=>{const a=[];for(let i=0;i<14;i++)a.push(0.72+0.5*rnd());return a});
  g.lineWidth=7;g.strokeStyle='#e8d28e';g.fillStyle='#46a95a';
  blobs.forEach(([bx,by,br],bi)=>{for(const ox of [-1024,0,1024]){g.beginPath();const n=14;
    for(let i=0;i<=n;i++){const a=(i%n)/n*TAU,rr_=br*shapes[bi][i%n];const x=bx+ox+Math.cos(a)*rr_*1.3,y=by+Math.sin(a)*rr_*.8;i?g.lineTo(x,y):g.moveTo(x,y)}
    g.closePath();g.fill();g.stroke()}});
  g.fillStyle='#f4fbff';g.fillRect(0,0,1024,38);g.fillRect(0,474,1024,38);
  if(kind==='b'){
    const yl=lat=>(90-lat)/180*512;
    g.globalAlpha=.62;g.fillStyle='#ff6a2e';g.fillRect(0,yl(23.4),1024,yl(-23.4)-yl(23.4));
    g.fillStyle='#63e05f';g.fillRect(0,yl(66.6),1024,yl(23.4)-yl(66.6));g.fillRect(0,yl(-23.4),1024,yl(-66.6)-yl(-23.4));
    g.globalAlpha=.9;g.fillStyle='#ffffff';g.fillRect(0,0,1024,yl(66.6));g.fillRect(0,yl(-66.6),1024,512-yl(-66.6));
    g.globalAlpha=1;g.fillStyle='#fff5a8';g.fillRect(0,yl(0)-3,1024,6);
    g.fillStyle='#ffffff';[23.4,-23.4,66.6,-66.6].forEach(l=>g.fillRect(0,yl(l)-2,1024,4));
  }
  const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=4;return t}
const earth=(function(){
  const grp=new THREE.Group(),tilt=new THREE.Group(),spin=new THREE.Group();grp.add(tilt);tilt.add(spin);
  const matN=T('#ffffff',{map:earthTex('n')}),matB=T('#ffffff',{map:earthTex('b')});
  const body=mesh(SPH(1,64),matN,null,.03);spin.add(body);
  tilt.add(new THREE.Mesh(SPH(1.09,48),BM('#7fd0ff',{transparent:true,opacity:.2,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false})));
  const axis=new THREE.Group();
  axis.add(new THREE.Mesh(new THREE.CylinderGeometry(.02,.02,3.1,12),BM('#ffe066')));
  axis.add(mesh(SPH(.07,12),BM('#ff5a4d'),[0,1.55,0]));axis.add(mesh(SPH(.07,12),BM('#ffffff'),[0,-1.55,0]));
  tilt.add(axis);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(1.014,.014,8,140),BM('#fff08a',{transparent:true,opacity:0}));ring.rotation.x=Math.PI/2;tilt.add(ring);
  const ref=new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,3.1,8),BM('#ffffff',{transparent:true,opacity:.0}));grp.add(ref);
  space.add(grp);
  return{grp,tilt,spin,body,matN,matB,ring,axis,ref}})();
const sCam=new THREE.PerspectiveCamera(42,W/H,.1,200);

function setSpace(o){
  const e=earth;e.grp.position.set(...o.pos);e.grp.scale.setScalar(o.R);
  e.tilt.rotation.z=-o.tilt*Math.PI/180;e.spin.rotation.y=o.spin||0;
  e.body.material=o.bands?e.matB:e.matN;
  e.ring.material.opacity=o.ring||0;e.ref.material.opacity=o.ref||0;e.axis.visible=o.axis!==false;
  sunGrp.visible=!!o.sun;
  if(o.sun){sunGrp.position.set(...o.sun.pos);sunGrp.scale.setScalar(o.sun.R)}
  sLight.position.set(...(o.light||(o.sun?o.sun.pos:[-8,4,6])));
  const c=o.cam;sCam.fov=c.fov||42;sCam.updateProjectionMatrix();sCam.position.set(...c.pos);sCam.lookAt(...c.look);sCam.updateMatrixWorld();
  const bo_=o.beams||0;beams.forEach((b,i)=>{b.material.opacity=bo_*(.5+.5*Math.sin(o.t*8+i*2));
    if(bo_>0){const a=new THREE.Vector3(...o.sun.pos),b2=new THREE.Vector3(o.pos[0]-o.R*1.05,o.pos[1],o.pos[2]);
      const from=a.clone().add(new THREE.Vector3(o.sun.R*1.1,0,0));const L=from.distanceTo(b2);
      b.scale.set(1,L,1);b.position.set((from.x+b2.x)/2,o.pos[1]+(i-1)*.0,o.pos[2]+(i-1)*.32);}});
}

/* ---------- LAND scene ---------- */
const land=new THREE.Scene();
const lAmb=new THREE.AmbientLight('#ffffff',1.25);land.add(lAmb);
const lDir=new THREE.DirectionalLight('#ffffff',2.1);lDir.position.set(-4,8,6);land.add(lDir);
const lCam=new THREE.PerspectiveCamera(46,W/H,.1,400);
const V={};
function grp(){const g=new THREE.Group();land.add(g);return g}
V.grass=grp();V.tropic=grp();V.polar=grp();V.wheat=grp();
const skies={grass:skyTex([[0,'#4f98d6'],[.55,'#9ed4f5'],[1,'#d8f0ff']]),
  tropic:skyTex([[0,'#2a9de8'],[.6,'#8fdcff'],[1,'#e0f8ff']]),
  polar:skyTex([[0,'#262658'],[.45,'#8a5a94'],[.75,'#f08aa0'],[1,'#ffc079']]),
  wheat:skyTex([[0,'#5aa0d8'],[.6,'#b6e0f7'],[1,'#ffefc8']])};
function ground(g,col,size=220){const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size),T(col));m.rotation.x=-Math.PI/2;g.add(m);return m}
function hill(g,x,z,r,sy,col){const m=mesh(SPH(r,28),T(col),[x,-r*sy*.15,z],.012);m.scale.set(1,sy,1);g.add(m);return m}
function tree(x,z,s,col='#3fa04a'){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);
  g.add(mesh(new THREE.CylinderGeometry(.25,.32,1.7,12),T('#8a5a2b'),[0,.85,0],.07));
  [[0,2.2,0,1.25],[-.75,1.8,.1,.88],[.8,1.85,0,.92],[0,2.9,.1,.8]].forEach(([a,b,c,r])=>g.add(mesh(SPH(r,24),T(col),[a,b,c],.05)));return g}
function palm(x,z,s,lean){const g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);
  let px=0,py=0;for(let i=0;i<7;i++){const a=lean*(i/6);const seg=mesh(new THREE.CylinderGeometry(.2-.012*i,.22-.012*i,.9,10),T('#9b6b3a'),[px,py+.45,0],.08);seg.rotation.z=-a*.5;g.add(seg);px+=Math.sin(a*.5)*.9;py+=Math.cos(a*.5)*.9}
  for(let i=0;i<8;i++){const lf=mesh(SPH(1,16),T(i%2?'#2f9e44':'#3cb54f'),null,.05);lf.scale.set(1.5,.1,.42);
    const h=new THREE.Group();h.position.set(px,py,0);h.rotation.y=i/8*TAU;lf.position.set(1.35,-.15,0);lf.rotation.z=-.35;h.add(lf);g.add(h)}
  g.add(mesh(SPH(.22,12),T('#6b4423'),[px+.1,py-.2,.2],.08));g.add(mesh(SPH(.22,12),T('#6b4423'),[px-.15,py-.25,-.1],.08));return g}
function spike(x,z,s,h){const m=mesh(new THREE.ConeGeometry(.7,h,6),T('#cfefff'),[x,h/2*s,z],.05);m.scale.setScalar(s);return m}
function mount(x,z,r,h,col){const m=mesh(new THREE.ConeGeometry(r,h,6),T(col),[x,h/2-.2,z],.012);return m}
function cloud(x,y,z,s){const g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);
  [[0,0,0,1],[1,-.1,0,.8],[-1,-.15,0,.75],[.4,.55,0,.7],[-.45,.45,0,.6]].forEach(([a,b,c,r])=>g.add(mesh(SPH(r,16),BM('#ffffff',{transparent:true,opacity:.96}),[a,b,c])));return g}
const rtg=R(21);
function tufts(g,col,n,xr,z0,z1){const geo=new THREE.ConeGeometry(.07,.55,4);geo.translate(0,.27,0);
  const im=new THREE.InstancedMesh(geo,T(col),n),d=new THREE.Object3D();
  for(let i=0;i<n;i++){d.position.set((rtg()*2-1)*xr,0,z0+rtg()*(z1-z0));d.rotation.set(0,rtg()*TAU,(rtg()-.5)*.5);d.scale.setScalar(.35+rtg()*.45);d.updateMatrix();im.setMatrixAt(i,d.matrix)}
  g.add(im)}
// grass
ground(V.grass,'#52b04c');
hill(V.grass,-9,-30,13,.5,'#6cc460');hill(V.grass,10,-34,15,.55,'#5ab852');hill(V.grass,0,-48,22,.5,'#78cc6b');
const treeMain=tree(3.1,-1.5,1.05);V.grass.add(treeMain);V.grass.add(tree(-6,-9,1.3));V.grass.add(tree(-10,-16,1.7,'#37944a'));
tufts(V.grass,'#2f8a3b',200,10,-6,8);
// tropic
ground(V.tropic,'#f0cc80');
hill(V.tropic,-12,-34,14,.45,'#e6bb68');hill(V.tropic,11,-30,12,.4,'#eac272');
[[-9,-22,5],[8,-20,4.5],[-3,-30,6],[14,-26,5],[-15,-28,5.5]].forEach(([x,z,r])=>V.tropic.add(mesh(SPH(r,20),T('#2f9e44'),[x,r*.1,z],.012)));
V.tropic.add(palm(3.4,-1.5,1.5,.5));V.tropic.add(palm(-5.5,-6,1.3,-.55));V.tropic.add(palm(9,-10,1.2,.4));V.tropic.add(palm(-9,-14,1.4,.5));
[[-3,-3],[6.5,1],[-7,2]].forEach(([x,z])=>V.tropic.add(mesh(SPH(.9,14),T('#2f9e44'),[x,.2,z],.04)));
// polar
ground(V.polar,'#f1f7ff');
mount(-14,-34,9,13,'#dff2ff');mount(8,-40,11,17,'#cfe8ff');mount(-2,-55,13,15,'#e4f4ff');mount(22,-34,8,11,'#dff2ff');
hill(V.polar,-8,-14,6,.5,'#ffffff');hill(V.polar,9,-9,5,.45,'#ffffff');
V.polar.add(spike(3.2,-1.5,1.5,2.6));V.polar.add(spike(4.3,-.5,.9,2.2));V.polar.add(spike(2.2,-2.4,1,2.4));V.polar.add(spike(-6,-5,1.4,2.6));V.polar.add(spike(-7.2,-4,.9,2.4));V.polar.add(spike(9,-8,1.6,2.6));
// wheat
ground(V.wheat,'#caa04a');
hill(V.wheat,-10,-32,13,.5,'#d9b25a');hill(V.wheat,11,-36,15,.5,'#e0bd62');
V.wheat.add(tree(-7,-14,1.4,'#4a9a3c'));
const WN=[],rw=R(33);for(let x=-9;x<=9;x+=.3)for(let z=-5;z<=6.5;z+=.36)WN.push([x+(rw()-.5)*.22,z+(rw()-.5)*.22,.95+rw()*.4,rw()*TAU]);
const stGeo=new THREE.CylinderGeometry(.014,.02,1,5);stGeo.translate(0,.5,0);
const hdGeo=new THREE.ConeGeometry(.065,.42,6);hdGeo.translate(0,.21,0);
const stalks=new THREE.InstancedMesh(stGeo,T('#c9a227'),WN.length),heads=new THREE.InstancedMesh(hdGeo,T('#f4cf55'),WN.length);
V.wheat.add(stalks);V.wheat.add(heads);const dm=new THREE.Object3D();
function wheatUpdate(s){WN.forEach(([x,z,h,ph],i)=>{const a=Math.sin(s*2.1+x*.5+ph*.3)*.09;
  dm.position.set(x,0,z);dm.rotation.set(0,0,a);dm.scale.set(1,h,1);dm.updateMatrix();stalks.setMatrixAt(i,dm.matrix);
  dm.position.set(x-Math.sin(a)*h,Math.cos(a)*h,z);dm.rotation.set(0,0,a);dm.scale.set(1,1,1);dm.updateMatrix();heads.setMatrixAt(i,dm.matrix)});
  stalks.instanceMatrix.needsUpdate=true;heads.instanceMatrix.needsUpdate=true}
// sun & clouds (shared)
const lSun=new THREE.Group();land.add(lSun);
const lSunCore=mesh(SPH(1,40),BM('#ffd23f'),null,.04);lSun.add(lSunCore);
const lSunGlow=new THREE.Mesh(SPH(1.18,32),BM('#ffe27a',{transparent:true,opacity:.3,side:THREE.BackSide,blending:THREE.AdditiveBlending,depthWrite:false}));lSun.add(lSunGlow);
const clouds=[[-14,11,-30,2.6],[7,12.5,-30,3.2],[3,8,-34,2.2],[15,9.4,-26,2.4],[-22,8,-36,3]].map(([x,y,z,s])=>{const c=cloud(x,y,z,s);c.userData.x0=x;land.add(c);return c});
const LV={
  grass:{bg:'grass',sun:[-5.6,9.2,-18],R:1.5,col:'#ffd23f',dir:'#ffffff',di:2.1,amb:1.25,clouds:1},
  tropic:{bg:'tropic',sun:[1.5,10.5,-14],R:1.7,col:'#fff2a0',dir:'#fffbe8',di:2.6,amb:1.4,clouds:.4},
  polar:{bg:'polar',sun:[-2,2.2,-70],R:6,col:'#ffb04a',dir:'#ffae78',di:1.7,amb:1.15,clouds:0},
  wheat:{bg:'wheat',sun:[-5.6,9.4,-18],R:1.5,col:'#ffd23f',dir:'#fff0d0',di:2.1,amb:1.25,clouds:.7}};
function setLand(v,s,cam){
  for(const k in V)V[k].visible=(k===v);
  const L=LV[v];land.background=skies[L.bg];lAmb.intensity=L.amb;lDir.color.set(L.dir);lDir.intensity=L.di;
  lSun.position.set(...L.sun);lSun.scale.setScalar(L.R*(1+.015*Math.sin(s*3)));
  lSunCore.material.color.set(L.col);lSunGlow.material.color.set(L.col);
  clouds.forEach(c=>{c.visible=L.clouds>0;c.position.x=mod(c.userData.x0+s*.35+30,60)-30});
  if(v==='wheat')wheatUpdate(s);
  lCam.position.set(...cam.pos);lCam.lookAt(...cam.look);lCam.fov=cam.fov||46;lCam.updateProjectionMatrix();lCam.updateMatrixWorld();
}
function groundPt(sx,sy,cam){const v=new THREE.Vector3(sx/W*2-1,-(sy/H)*2+1,.5).unproject(cam);const d=v.sub(cam.position).normalize();
  const t=-cam.position.y/d.y;const p=cam.position.clone().add(d.multiplyScalar(t));return p}
function projScr(v3,cam){const v=v3.clone().project(cam);return[(v.x*.5+.5)*W,(-v.y*.5+.5)*H]}
function blit(scene,cam){renderer.render(scene,cam);ctx.drawImage(glc,0,0)}

/* ---------- 2D: character ---------- */
function armHand(mode,side,t){
  switch(mode){
    case 'out':return[side*225,-340+6*Math.sin(t*3+side)];
    case 'up':return[side*165,-600+10*Math.sin(t*9+side)];
    case 'wave':return side>0?[185+26*Math.sin(t*13),-575]:[side*128,-200];
    case 'cross':return[-side*48,-262];
    case 'fan':return side>0?[150+42*Math.sin(t*17),-470+8*Math.sin(t*9)]:[side*128,-200];
    case 'shock':return[side*185,-500+8*Math.sin(t*7+side)];
    case 'hips':return[side*150,-245];
    case 'face':return[side*70,-470];
    case 'run':return[side*150,-300-side*Math.sin(t*2.4*TAU)*120];
    case 'cover':return[side*95,-650+6*Math.sin(t*20)];
    case 'point':return side>0?[270,-440]:[side*128,-200];
    case 'swim':return[side*(210+40*Math.sin(t*7)),-480-130*Math.sin(t*7+side*1.6)];
    case 'brace':return[side*230,-140];
    case 'shiver':return[-side*40+4*Math.sin(t*60),-270+3*Math.sin(t*55)];
    default:return[side*128,-200+4*Math.sin(t*2.2+side)];
  }}
function drawArm(side,hand,shirt,skin){
  const S=[side*92,-350],Hd=hand,mid=[(S[0]+Hd[0])/2,(S[1]+Hd[1])/2],d=[Hd[0]-S[0],Hd[1]-S[1]],L=Math.hypot(d[0],d[1])||1;
  const p1=[-d[1]/L,d[0]/L],p2=[d[1]/L,-d[0]/L];
  const sc1=p1[0]*side+p1[1],sc2=p2[0]*side+p2[1];const p=sc1>sc2?p1:p2;
  const E=[mid[0]+p[0]*L*.16,mid[1]+p[1]*L*.16];
  ctx.lineCap='round';ctx.lineJoin='round';
  ctx.strokeStyle=INK;ctx.lineWidth=54;ctx.beginPath();ctx.moveTo(...S);ctx.lineTo(...E);ctx.lineTo(...Hd);ctx.stroke();
  ctx.strokeStyle=shirt;ctx.lineWidth=40;ctx.beginPath();ctx.moveTo(...S);ctx.lineTo(...E);ctx.stroke();
  ctx.strokeStyle=skin;ctx.lineWidth=40;ctx.beginPath();ctx.moveTo(E[0]+(S[0]-E[0])*.0,E[1]);ctx.lineTo(...Hd);ctx.stroke();
  ctx.fillStyle=skin;ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.arc(Hd[0],Hd[1],29,0,TAU);ctx.fill();ctx.stroke();
}
function drop(x,y,sz,col='#8fd8ff'){ctx.fillStyle=col;ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(x,y-sz*1.5);
  ctx.bezierCurveTo(x+sz*1.1,y-sz*.2,x+sz*.9,y+sz,x,y+sz);ctx.bezierCurveTo(x-sz*.9,y+sz,x-sz*1.1,y-sz*.2,x,y-sz*1.5);ctx.fill();ctx.stroke()}
function bean(x,y,sc,o={}){
  const{lean=0,expr='smile',look=0,lookY=0,arms='hang',tint=0,hot=0,shake=0,sx=1,sy=1,sweat=0,s=0,alpha=1,shadow=true}=o;
  const tc='#9cc4ff';let skin=mc('#f2b27a',tc,tint*.6),shirt=mc(o.shirt||'#e5483b',tc,tint*.35),pants=mc(o.pants||'#2d4fa5',tc,tint*.3);
  skin=mc(skin,'#ff7a5a',hot*.45);
  const blink=(mod(s,3.2)<.13)||o.blink;
  ctx.save();ctx.globalAlpha=alpha;
  if(shadow){ctx.fillStyle='rgba(25,15,38,.28)';ctx.beginPath();ctx.ellipse(x,y+3*sc,100*sc,24*sc,0,0,TAU);ctx.fill()}
  ctx.translate(x+shake*Math.sin(s*95),y-(o.run?Math.abs(Math.sin(s*o.run*TAU))*22*sc:0));ctx.rotate(lean);ctx.scale(sc*sx,sc*sy*(1+.012*Math.sin(s*2.6)));
  ctx.lineJoin='round';ctx.lineCap='round';
  if(o.roman){ctx.fillStyle='#b3261b';ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-110,-380);ctx.lineTo(110,-380);ctx.lineTo(150,-60+8*Math.sin(s*3));ctx.lineTo(-150,-60-8*Math.sin(s*3));ctx.closePath();ctx.fill();ctx.stroke()}for(const g of[-1,1]){const la=(o.run?g*Math.sin(s*o.run*TAU)*.6:0)+(o.kick&&g>0?-o.kick:0);ctx.save();ctx.translate(g*36,-170);ctx.rotate(la);ctx.fillStyle=pants;ctx.strokeStyle=INK;ctx.lineWidth=9;rr(-23,0,46,150,14);ctx.fill();ctx.stroke();
    ctx.fillStyle='#2b1f33';ctx.beginPath();ctx.ellipse(g*4,154,46,25,0,0,TAU);ctx.fill();ctx.stroke();ctx.restore()}
  if(o.suit){ctx.fillStyle='#b8c2d4';ctx.strokeStyle=INK;ctx.lineWidth=9;rr(-120,-400,240,190,40);ctx.fill();ctx.stroke()}ctx.fillStyle=shirt;ctx.strokeStyle=INK;ctx.lineWidth=9;rr(-100,-388,200,238,92);ctx.fill();ctx.stroke();if(o.tunic){ctx.fillStyle=shirt;ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-98,-300);ctx.lineTo(98,-300);ctx.lineTo(122+6*Math.sin(s*3),-62);ctx.quadraticCurveTo(0,-48,-122-6*Math.sin(s*3),-62);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=shirt;rr(-96,-386,192,236,90);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,-292,96,Math.PI*1.08,Math.PI*1.92);ctx.stroke();ctx.strokeStyle=o.stripe||'#8a4a2a';ctx.lineWidth=14;for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(sd*40,-380);ctx.lineTo(sd*52,-70);ctx.stroke()}ctx.fillStyle='#8a5a2b';ctx.strokeStyle=INK;ctx.lineWidth=6;rr(-104,-232,208,26,10);ctx.fill();ctx.stroke();ctx.strokeStyle='#8a5a2b';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(30,-210);ctx.lineTo(38,-160);ctx.moveTo(44,-210);ctx.lineTo(56,-166);ctx.stroke();ctx.fillStyle='#e6d2a8';ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-34,-372);ctx.lineTo(0,-330);ctx.lineTo(34,-372);ctx.stroke()}if(o.teacher){ctx.fillStyle='#3a6b4a';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-96,-330);ctx.lineTo(0,-250);ctx.lineTo(96,-330);ctx.lineTo(96,-170);ctx.quadraticCurveTo(0,-150,-96,-170);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#c0281b';ctx.beginPath();ctx.moveTo(-14,-372);ctx.lineTo(14,-372);ctx.lineTo(10,-350);ctx.lineTo(22,-268);ctx.lineTo(0,-244);ctx.lineTo(-22,-268);ctx.lineTo(-10,-350);ctx.closePath();ctx.fill();ctx.stroke()}if(o.roman){for(let i=0;i<4;i++){ctx.fillStyle=i%2?'#e0b84a':'#c99a2e';ctx.strokeStyle=INK;ctx.lineWidth=6;rr(-98,-360+i*42,196,40,14);ctx.fill();ctx.stroke()}ctx.fillStyle='#8a5a2b';for(let i=0;i<5;i++){rr(-90+i*38,-195,30,70,8);ctx.fill();ctx.stroke()}}if(o.safari){ctx.strokeStyle='#5a3a1e';ctx.lineWidth=16;ctx.lineCap='round';for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(sd*60,-380);ctx.lineTo(sd*52,-170);ctx.stroke()}ctx.fillStyle='#9aa86a';ctx.strokeStyle=INK;ctx.lineWidth=6;rr(-70,-300,44,40,8);ctx.fill();ctx.stroke();rr(26,-300,44,40,8);ctx.fill();ctx.stroke()}if(o.collar){for(let i=0;i<4;i++){ctx.fillStyle=['#ffcc33','#2f5fb8','#e5483b','#ffcc33'][i];ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,-372,96-i*12,62-i*14,0,0,Math.PI);ctx.fill();ctx.stroke()}}if(o.suit){ctx.fillStyle='#e5483b';ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.ellipse(0,-382,72,22,0,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#3a4660';rr(-46,-320,92,62,12);ctx.fill();ctx.stroke();['#ff5a4d','#ffd23f','#5ee08a'].forEach((c,i)=>{ctx.fillStyle=c;ctx.beginPath();ctx.arc(-26+i*26,-289,9,0,TAU);ctx.fill()});ctx.fillStyle='#e5483b';ctx.fillRect(-100,-210,200,16)}
  const t=s;for(const g of[-1,1])drawArm(g,armHand(arms,g,t),shirt,skin);
  if(o.nemes){for(const sd of[-1,1]){ctx.fillStyle='#2f5fb8';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(sd*100,-560);ctx.lineTo(sd*150,-540);ctx.lineTo(sd*150,-330);ctx.lineTo(sd*92,-330);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='#ffcc33';ctx.lineWidth=9;for(let y=-500;y>-560&&false;y-=30){};for(let y=-505;y<=-345;y+=34){ctx.beginPath();ctx.moveTo(sd*97,y);ctx.lineTo(sd*148,y);ctx.stroke()}}}ctx.fillStyle=skin;ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,-500,125,0,TAU);ctx.fill();ctx.stroke();if(o.nemes){ctx.save();ctx.beginPath();ctx.moveTo(-142,-500);ctx.quadraticCurveTo(-150,-660,0,-668);ctx.quadraticCurveTo(150,-660,142,-500);ctx.lineTo(118,-555);ctx.quadraticCurveTo(0,-600,-118,-555);ctx.closePath();ctx.fillStyle='#2f5fb8';ctx.fill();ctx.clip();ctx.strokeStyle='#ffcc33';ctx.lineWidth=12;for(let x=-150;x<=150;x+=34){ctx.beginPath();ctx.moveTo(x,-700);ctx.lineTo(x*1.1,-520);ctx.stroke()}ctx.restore();ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-142,-500);ctx.quadraticCurveTo(-150,-660,0,-668);ctx.quadraticCurveTo(150,-660,142,-500);ctx.lineTo(118,-555);ctx.quadraticCurveTo(0,-600,-118,-555);ctx.closePath();ctx.stroke();ctx.fillStyle='#ffcc33';ctx.beginPath();ctx.moveTo(0,-632);ctx.lineTo(13,-600);ctx.lineTo(0,-588);ctx.lineTo(-13,-600);ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.strokeStyle=INK;ctx.lineWidth=13;if(!o.nemes&&!o.safari&&!o.roman&&!o.headcloth)for(const dx of[-26,0,26]){ctx.beginPath();ctx.moveTo(dx*.9,-620);ctx.lineTo(dx*1.35,-668);ctx.stroke()}
  const ex=38,ey=-508;
  for(const g of[-1,1]){
    if(blink){ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(g*ex-26,ey);ctx.lineTo(g*ex+26,ey);ctx.stroke()}
    else{const big=expr==='shock'?1.12:1;ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.beginPath();ctx.arc(g*ex,ey,34*big,0,TAU);ctx.fill();ctx.stroke();
      ctx.fillStyle=INK;ctx.beginPath();ctx.arc(g*ex+look*11,ey+lookY*10,expr==='shock'?9:13,0,TAU);ctx.fill();
      ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(g*ex+look*11+4,ey+lookY*10-4,4,0,TAU);ctx.fill()}
  }
  ctx.strokeStyle=INK;ctx.lineWidth=8;
  if(expr==='shock'||expr==='sad'||expr==='hmm'){for(const g of[-1,1]){ctx.beginPath();
    if(expr==='shock'){ctx.moveTo(g*ex-24,-562);ctx.quadraticCurveTo(g*ex,-580,g*ex+24,-562)}
    else if(expr==='sad'){ctx.moveTo(g*ex-24,g>0?-556:-570);ctx.lineTo(g*ex+24,g>0?-570:-556)}
    else{ctx.moveTo(g*ex-22,g>0?-566:-556);ctx.lineTo(g*ex+22,g>0?-556:-566)}ctx.stroke()}}
  const my=-440;ctx.lineWidth=8;
  if(expr==='smile'){ctx.beginPath();ctx.moveTo(-34,my-6);ctx.quadraticCurveTo(0,my+28,34,my-6);ctx.stroke()}
  else if(expr==='grin'){ctx.fillStyle='#fff';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(-44,my-12);ctx.quadraticCurveTo(0,my+60,44,my-12);ctx.closePath();ctx.fill();ctx.stroke()}
  else if(expr==='neutral'){ctx.beginPath();ctx.moveTo(-24,my);ctx.lineTo(24,my);ctx.stroke()}
  else if(expr==='shock'){ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(0,my+4,20,28,0,0,TAU);ctx.fill()}
  else if(expr==='sad'){ctx.beginPath();ctx.moveTo(-30,my+10);ctx.quadraticCurveTo(0,my-22,30,my+10);ctx.stroke()}
  else if(expr==='hmm'){ctx.beginPath();ctx.moveTo(-30,my);ctx.quadraticCurveTo(-12,my-12,0,my);ctx.quadraticCurveTo(12,my+12,30,my);ctx.stroke()}
  else if(expr==='shiver'){ctx.beginPath();for(let i=0;i<=8;i++){const px=-36+i*9;const py=my+(i%2?7:-7);i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke()}
  else if(expr==='pant'){ctx.fillStyle='#8a2230';ctx.beginPath();ctx.ellipse(0,my+6,26,18+6*Math.sin(s*12),0,0,TAU);ctx.fill();ctx.stroke()}
  if(o.teacher){ctx.save();ctx.strokeStyle=INK;ctx.lineWidth=7;for(const sd of[-1,1]){ctx.beginPath();ctx.arc(sd*38,-508,44,0,TAU);ctx.stroke()}ctx.beginPath();ctx.moveTo(-6,-512);ctx.quadraticCurveTo(0,-520,6,-512);ctx.stroke();ctx.beginPath();ctx.moveTo(-82,-512);ctx.lineTo(-122,-520);ctx.moveTo(82,-512);ctx.lineTo(122,-520);ctx.stroke();ctx.restore()}if(o.chalk){const hh=armHand(arms,1,s);ctx.save();ctx.translate(hh[0]+18,hh[1]-20);ctx.rotate(-.6);ctx.fillStyle='#ffffff';ctx.strokeStyle=INK;ctx.lineWidth=5;rr(-9,-40,18,52,5);ctx.fill();ctx.stroke();ctx.restore()}if(o.roman){ctx.save();ctx.lineJoin='round';ctx.fillStyle='#c0281b';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-95,-640);ctx.quadraticCurveTo(0,-800,95,-640);ctx.quadraticCurveTo(0,-690,-95,-640);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(25,15,38,.45)';ctx.lineWidth=4;for(let x=-70;x<=70;x+=20){ctx.beginPath();ctx.moveTo(x,-660);ctx.lineTo(x*1.1,-740+Math.abs(x)*.6);ctx.stroke()}ctx.fillStyle='#aab3c2';ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-135,-520);ctx.quadraticCurveTo(-140,-665,0,-672);ctx.quadraticCurveTo(140,-665,135,-520);ctx.lineTo(118,-560);ctx.quadraticCurveTo(0,-590,-118,-560);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#e0b84a';ctx.beginPath();ctx.moveTo(-122,-560);ctx.quadraticCurveTo(0,-596,122,-560);ctx.lineTo(126,-578);ctx.quadraticCurveTo(0,-612,-126,-578);ctx.closePath();ctx.fill();ctx.stroke();for(const sd of[-1,1]){ctx.fillStyle='#aab3c2';ctx.beginPath();ctx.moveTo(sd*132,-530);ctx.lineTo(sd*140,-440);ctx.lineTo(sd*100,-420);ctx.lineTo(sd*104,-520);ctx.closePath();ctx.fill();ctx.stroke()}ctx.restore()}if(o.shield){const hh=armHand(arms,-1,s);ctx.save();ctx.translate(hh[0]-20,hh[1]+10);ctx.fillStyle='#b3261b';ctx.strokeStyle=INK;ctx.lineWidth=9;rr(-95,-140,190,280,26);ctx.fill();ctx.stroke();ctx.strokeStyle='#e0b84a';ctx.lineWidth=10;rr(-78,-123,156,246,20);ctx.stroke();ctx.fillStyle='#e0b84a';ctx.beginPath();ctx.arc(0,0,34,0,TAU);ctx.fill();ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.stroke();ctx.strokeStyle='#e0b84a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-60,-70);ctx.lineTo(0,-40);ctx.lineTo(60,-70);ctx.moveTo(-60,70);ctx.lineTo(0,40);ctx.lineTo(60,70);ctx.stroke();ctx.restore()}if(o.safari){ctx.save();ctx.fillStyle='#d8c08a';ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.ellipse(0,-588,205,42,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-118,-590);ctx.quadraticCurveTo(-120,-700,0,-705);ctx.quadraticCurveTo(120,-700,118,-590);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle='#6b4423';ctx.beginPath();ctx.moveTo(-118,-600);ctx.lineTo(118,-600);ctx.lineTo(116,-628);ctx.lineTo(-116,-628);ctx.closePath();ctx.fill();ctx.restore()}if(o.mapRoll){const hh=armHand(arms,1,s);ctx.save();ctx.translate(hh[0],hh[1]);ctx.rotate(-.5);ctx.fillStyle='#f0deb0';ctx.strokeStyle=INK;ctx.lineWidth=7;rr(-24,-110,48,170,18);ctx.fill();ctx.stroke();ctx.strokeStyle='#c0442c';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(-24,-30);ctx.lineTo(24,-30);ctx.stroke();ctx.restore()}if(o.crook){const hh=armHand(arms,1,s);ctx.save();ctx.translate(hh[0],hh[1]);ctx.rotate(-.15);ctx.lineCap='round';ctx.strokeStyle=INK;ctx.lineWidth=24;ctx.beginPath();ctx.moveTo(0,170);ctx.lineTo(0,-190);ctx.arc(-34,-190,34,0,Math.PI,true);ctx.stroke();ctx.strokeStyle='#ffcc33';ctx.lineWidth=13;ctx.setLineDash([26,18]);ctx.beginPath();ctx.moveTo(0,170);ctx.lineTo(0,-190);ctx.arc(-34,-190,34,0,Math.PI,true);ctx.stroke();ctx.restore()}if(o.zap){ctx.save();ctx.strokeStyle='#fff36b';ctx.lineWidth=9;ctx.lineJoin='round';const r=R(Math.floor(s*20));for(let k=0;k<6;k++){let a=r()*TAU,x=Math.cos(a)*170,y=-500+Math.sin(a)*170;ctx.beginPath();ctx.moveTo(x,y);for(let j=0;j<4;j++){x+=Math.cos(a)*40+(r()-.5)*50;y+=Math.sin(a)*40+(r()-.5)*50;ctx.lineTo(x,y)}ctx.stroke()}ctx.restore()}if(o.helmet){ctx.fillStyle='rgba(170,220,255,.22)';ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.arc(0,-505,178,0,TAU);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.arc(0,-505,150,-2.6,-1.9);ctx.stroke();ctx.beginPath();ctx.arc(0,-505,150,-1.7,-1.55);ctx.stroke();ctx.fillStyle='#d7dde8';ctx.strokeStyle=INK;ctx.lineWidth=8;rr(-110,-350,220,34,16);ctx.fill();ctx.stroke()}if(o.headcloth){ctx.save();const hcC=o.headcloth===true?'#efe4cc':o.headcloth;ctx.fillStyle=hcC;ctx.strokeStyle=INK;ctx.lineWidth=9;for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(sd*112,-560);ctx.quadraticCurveTo(sd*150,-470,sd*138+4*Math.sin(s*2.4),-372);ctx.lineTo(sd*102,-380);ctx.quadraticCurveTo(sd*116,-470,sd*96,-540);ctx.closePath();ctx.fill();ctx.stroke()}ctx.beginPath();ctx.moveTo(-132,-540);ctx.quadraticCurveTo(-140,-672,0,-678);ctx.quadraticCurveTo(140,-672,132,-540);ctx.quadraticCurveTo(0,-590,-132,-540);ctx.closePath();ctx.fill();ctx.stroke();ctx.fillStyle=o.band||'#8a4a2a';ctx.beginPath();ctx.moveTo(-134,-548);ctx.quadraticCurveTo(0,-600,134,-548);ctx.lineTo(132,-570);ctx.quadraticCurveTo(0,-622,-132,-570);ctx.closePath();ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(25,15,38,.3)';ctx.lineWidth=4;for(const x of[-70,-25,25,70]){ctx.beginPath();ctx.moveTo(x,-615+Math.abs(x)*.2);ctx.lineTo(x*1.25,-668+Math.abs(x)*.5);ctx.stroke()}ctx.restore()}if(o.mallet){const hh=armHand(arms,1,s);ctx.save();ctx.translate(hh[0],hh[1]);ctx.rotate((o.malletRot||-.4)+(arms==='wave'?.3*Math.sin(s*13):0));ctx.fillStyle='#b07a40';ctx.strokeStyle=INK;ctx.lineWidth=7;rr(-11,-150,22,170,8);ctx.fill();ctx.stroke();ctx.fillStyle='#8a5a2b';rr(-55,-205,110,66,14);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(25,15,38,.35)';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(-40,-185);ctx.lineTo(40,-185);ctx.moveTo(-40,-160);ctx.lineTo(40,-160);ctx.stroke();ctx.restore()}if(o.plank){const hh=armHand(arms,-1,s);ctx.save();ctx.translate(hh[0],hh[1]);ctx.rotate(.35);ctx.fillStyle='#d8a868';ctx.strokeStyle=INK;ctx.lineWidth=8;rr(-34,-260,68,420,10);ctx.fill();ctx.stroke();ctx.strokeStyle='#a8743c';ctx.lineWidth=4;for(const x of[-14,6,18]){ctx.beginPath();ctx.moveTo(x,-240);ctx.bezierCurveTo(x+8,-100,x-8,20,x,140);ctx.stroke()}ctx.restore()}if(o.sandals){for(const g of[-1,1]){ctx.fillStyle='#8a5a2b';ctx.strokeStyle=INK;ctx.lineWidth=7;ctx.beginPath();ctx.ellipse(g*40,-6,50,16,0,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle=skin;ctx.beginPath();ctx.ellipse(g*40,-20,42,20,0,Math.PI,TAU);ctx.fill();ctx.stroke();ctx.strokeStyle='#6b4423';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(g*40-30,-34);ctx.lineTo(g*40+30,-20);ctx.moveTo(g*40-30,-20);ctx.lineTo(g*40+30,-34);ctx.stroke()}}if(sweat>0){for(let i=0;i<3;i++){const ph=mod(s*1.6+i*.33,1);const side=i%2?1:-1;drop(side*(128+i*6),-560+ph*150,10+4*(1-ph),'#8fd8ff')}}
  ctx.restore();
}

/* ---------- 2D: UI bits ---------- */
/* ---------- CONTADOR fixo no topo (estilo "Distância da Lua: 384.400 km") ----------
   hud(s,{label,from,to,t0,t1,unit,dec,status,color,ease})
   - label: texto pequeno em cima ("DISTÂNCIA DA LUA")
   - valor anima de 'from' até 'to' entre os segundos t0 e t1 (pode chamar várias vezes por etapa)
   - status: texto embaixo ("NORMAL", "CAINDO", "IMPACTO"); color: cor do número
   Fica visível do 1º ao último quadro. */
function fmtNum(v,dec=0){const n=Math.abs(v).toFixed(dec).split('.');n[0]=n[0].replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(v<0?'-':'')+n.join(',')}
function hud(s,o){const{label='',from=0,to=0,t0=0,t1=1,unit='',dec=0,status='',color='#5fe08a',ease=x=>x,value=null,y=170}=o;
  const k=ease(cl((s-t0)/Math.max(.001,t1-t0)));const v=value!==null?value:from+(to-from)*k;
  const num=(typeof v==='string')?v:fmtNum(v,dec)+(unit?' '+unit:'');
  ctx.save();ctx.font=`900 78px ${FONT}`;const w=Math.max(560,ctx.measureText(num).width+120),h=196;
  ctx.fillStyle='rgba(20,24,36,.82)';rr(540-w/2,y-80,w,h,26);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.16)';ctx.lineWidth=4;ctx.stroke();ctx.restore();
  txt(label,540,y-50,{size:28,sw:0,fill:'#c9d2e6',weight:800});
  const pulse=(color!=='#5fe08a')?1+.03*Math.sin(s*14):1;ctx.save();ctx.translate(540,y+10);ctx.scale(pulse,pulse);txt(num,0,0,{size:78,sw:10,fill:color,weight:900});ctx.restore();
  if(status)txt(status,540,y+80,{size:30,sw:8,fill:color==='#5fe08a'?'#ffffff':color,weight:900});}
/* GRITO / onomatopeia grande ("AAAII!", "SOCORRO!") com estalo */
function shout(t,x,y,s,t0,dur=.9,o={}){const ls=s-t0;if(ls<0||ls>dur)return;const k=bo(cl(ls/.18));const a=cl((dur-ls)/.15);
  ctx.save();ctx.globalAlpha=a;ctx.translate(x+R(Math.floor(ls*30))()*8-4,y);ctx.rotate(o.rot??-.08);ctx.scale(k,k);
  txt(t,0,0,{size:o.size||120,fill:o.fill||'#ffd23f',sw:22,weight:900});ctx.restore()}
/* FRASE curta no centro-alto (uma ideia por cena; palavra-chave em amarelo na 2ª linha) */
function frase(l1,l2,s,t0,t1,y=370){if(s<t0||s>t1)return;const a=cl((s-t0)/.12)*cl((t1-s)/.12);
  txt(l1,540,y,{size:58,alpha:a,sw:12,max:980});if(l2)txt(l2,540,y+70,{size:58,alpha:a,fill:'#ffd23f',sw:12,max:980})}
/* FINAL com escolha: pergunta de duas opções + "COMENTA ↓" + "Segue @ofc_e_se" */
function escolha(pergunta1,pergunta2,s,t0,proximo){const ls=s-t0;if(ls<0)return;const k=bo(cl(ls/.35));
  ctx.save();ctx.translate(540,330);ctx.scale(k,k);txt(pergunta1,0,0,{size:70,sw:14});txt(pergunta2,0,84,{size:70,fill:'#ffd23f',sw:14});ctx.restore();
  if(ls>.6){const b=1+.06*Math.sin(ls*8);ctx.save();ctx.translate(540,1560);ctx.scale(b,b);txt('COMENTA ↓',0,0,{size:72,fill:'#ffd23f',sw:14,weight:900});ctx.restore();
    if(proximo){txt('SEGUE PRA VER O PRÓXIMO:',540,1650,{size:40,sw:9});txt(proximo,540,1712,{size:48,sw:11,fill:'#ffd23f'})}else txt('Segue @ofc_e_se pro próximo E se',540,1650,{size:40,sw:9})}}

function txt(t,x,y,o={}){const{size=64,fill='#fff',stroke=INK,sw=12,align='center',weight=800,alpha=1,max=0}=o;
  ctx.save();ctx.globalAlpha=alpha;ctx.font=`${weight} ${size}px ${FONT}`;if(max){const w=ctx.measureText(t).width;if(w>max)ctx.font=`${weight} ${size*max/w}px ${FONT}`}ctx.textAlign=align;ctx.textBaseline='middle';ctx.lineJoin='round';
  if(sw){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.strokeText(t,x,y)}ctx.fillStyle=fill;ctx.fillText(t,x,y);ctx.restore()}
function pill(t,x,y,p,o={}){if(p<=0)return;const{size=52,bg='#0f1426',fg='#fff',dot=null,pad=64,alpha=1}=o;
  ctx.save();ctx.font=`800 ${size}px ${FONT}`;const tw=ctx.measureText(t).width+(dot?size*.9:0);const w=tw+pad,h=size*1.8;
  const k=bo(p);ctx.translate(x,y);ctx.scale(k,k);ctx.globalAlpha=alpha*cl(p*4);
  ctx.fillStyle=bg;rr(-w/2,-h/2,w,h,h/2);ctx.fill();ctx.strokeStyle='rgba(255,255,255,.18)';ctx.lineWidth=4;ctx.stroke();
  ctx.textBaseline='middle';ctx.textAlign='left';let tx=-tw/2;
  if(dot){ctx.fillStyle=dot;ctx.beginPath();ctx.arc(tx+size*.28,0,size*.28,0,TAU);ctx.fill();tx+=size*.9}
  ctx.fillStyle=fg;ctx.fillText(t,tx,2);ctx.restore();return w}
function strike(x,y,w,h,p){if(p<=0)return;ctx.save();ctx.strokeStyle='#ff3b3b';ctx.lineWidth=14;ctx.lineCap='round';
  const q=eo(p);ctx.beginPath();ctx.moveTo(x-w/2,y+h/2);ctx.lineTo(x-w/2+w*q,y+h/2-h*q);ctx.stroke();
  const q2=eo((p-.35)/.65);if(q2>0){ctx.beginPath();ctx.moveTo(x-w/2,y-h/2);ctx.lineTo(x-w/2+w*q2,y-h/2+h*q2);ctx.stroke()}ctx.restore()}
const SEAS=[['PRIMAVERA','#ff8fc7'],['VERÃO','#ffd23f'],['OUTONO','#ff8a2b'],['INVERNO','#7fd0ff']];
function chip(i,x,y,p,ps,size=44){const w=pill(SEAS[i][0],x,y,p,{size,dot:SEAS[i][1],pad:56});if(ps>0&&w)strike(x,y,w*.95,size*1.8,ps);return w}
function thermo(x,y,h,lvl,col){ctx.save();ctx.lineJoin='round';ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=9;
  rr(x-28,y-h/2,56,h,28);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(x,y+h/2+22,48,0,TAU);ctx.fill();ctx.stroke();
  ctx.fillStyle=col;ctx.beginPath();ctx.arc(x,y+h/2+22,34,0,TAU);ctx.fill();
  const mh=(h-30)*lvl;rr(x-13,y+h/2-mh,26,mh+14,13);ctx.fill();
  ctx.strokeStyle='rgba(25,15,38,.55)';ctx.lineWidth=4;for(let i=0;i<6;i++){const yy=y-h/2+30+i*(h-60)/5;ctx.beginPath();ctx.moveTo(x+28,yy);ctx.lineTo(x+(i%2?40:52),yy);ctx.stroke()}ctx.restore()}
function sunIcon(x,y,r,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.fillStyle='#ffd23f';
  for(let i=0;i<10;i++){ctx.save();ctx.rotate(i/10*TAU);ctx.beginPath();ctx.moveTo(r*1.15,0);ctx.lineTo(r*1.6,-r*.15);ctx.lineTo(r*1.6,r*.15);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.fill();ctx.stroke();ctx.restore()}
function leaf(x,y,sz,rot,col='#ff8a2b'){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.fillStyle=col;ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(0,-sz);ctx.bezierCurveTo(sz*.9,-sz*.5,sz*.8,sz*.6,0,sz);ctx.bezierCurveTo(-sz*.8,sz*.6,-sz*.9,-sz*.5,0,-sz);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(0,-sz*.8);ctx.lineTo(0,sz*1.25);ctx.stroke();ctx.restore()}
function flake(x,y,r,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle='rgba(255,255,255,.95)';ctx.lineWidth=5;ctx.lineCap='round';
  for(let i=0;i<3;i++){ctx.rotate(Math.PI/3);ctx.beginPath();ctx.moveTo(-r,0);ctx.lineTo(r,0);ctx.stroke()}ctx.restore()}

