/* ===== Vídeo: E se os Manuscritos do Mar Morto nunca fossem encontrados? — Marcus pastor =====
   Montar: cat base.js extras.js turbo.js temas/mar_morto.js > web/index.html
   Fatos: em 1947 um jovem pastor beduíno procurava um animal perdido, jogou uma pedra numa caverna em Qumran e ouviu cerâmica
   quebrando (Israel Antiquities Authority). Mais de 900 textos em 11 cavernas. Qumran foi destruída pelos romanos em 68 d.C.
   (World Archaeology), data usada no contador: 1947-68 = 1.879; 2026-68 = 1.958. Os rolos são cerca de mil anos mais antigos que
   as cópias hebraicas conhecidas antes (IAA; EBSCO: textos medievais do séc. 9). Clima seco preservou; umidade acelera o estrago.
   IMAGINAÇÃO: o susto, a fuga, a enchente, o desabamento e o pó. */
const PASTOR={shirt:'#a9663a',pants:'#6b4a33',tunic:1,stripe:'#5b2f1a',headcloth:'#f1e6cf',band:'#20242e',sandals:1};
const ac=new THREE.Vector3();
function maoDir(x,y,sc,o){const h=armHand(o.arms||'hang',1,o.s||0);const bob=o.run?Math.abs(Math.sin((o.s||0)*o.run*TAU))*22*sc:0;const L=o.lean||0;
  const hx=h[0]*sc,hy=h[1]*sc;return[x+hx*Math.cos(L)-hy*Math.sin(L),y-bob+hx*Math.sin(L)+hy*Math.cos(L)]}
function cajado(x,y,sc,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.lineCap='round';
  const p=()=>{ctx.beginPath();ctx.moveTo(0,200);ctx.lineTo(0,-330);ctx.arc(-40,-330,40,0,Math.PI*1.05,true);ctx.stroke()};ctx.strokeStyle=INK;ctx.lineWidth=32;p();ctx.strokeStyle='#8f5f34';ctx.lineWidth=17;p();ctx.restore()}
function marcus(x,y,sc,o){const oo=Object.assign({},PASTOR,o);if(o.velho){oo.shirt='#7d6a58';oo.pants='#4b4038'}
  const[hx,hy]=maoDir(x,y,sc,oo);if(o.cajado)cajado(hx,hy,sc,o.cajRot||.04);bean(x,y,sc,oo);
  if(o.cajado){ctx.save();ctx.fillStyle='#f2b27a';ctx.strokeStyle=INK;ctx.lineWidth=8*sc;ctx.beginPath();ctx.arc(hx,hy,29*sc,0,TAU);ctx.fill();ctx.stroke();ctx.restore()}
  if(o.velho){ctx.save();ctx.translate(x+(o.shake||0)*Math.sin((o.s||0)*95),y);ctx.rotate(o.lean||0);ctx.scale(sc,sc*(1+.012*Math.sin((o.s||0)*2.6)));ctx.lineJoin='round';ctx.fillStyle='#f4f1ea';ctx.strokeStyle=INK;ctx.lineWidth=8;
    const w=5*Math.sin((o.s||0)*3);ctx.beginPath();ctx.moveTo(-118,-470);ctx.quadraticCurveTo(-118,-330,-40,-290);ctx.lineTo(w,-235);ctx.lineTo(40,-290);ctx.quadraticCurveTo(118,-330,118,-470);ctx.quadraticCurveTo(70,-445,44,-470);ctx.quadraticCurveTo(0,-492,-44,-470);ctx.quadraticCurveTo(-70,-445,-118,-470);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle=(o.expr==='shock')?INK:'#8a2230';ctx.lineWidth=6;ctx.beginPath();if(o.expr==='shock')ctx.ellipse(0,-425,20,26,0,0,TAU);else if(o.expr==='grin'||o.expr==='smile')ctx.arc(0,-432,24,0,Math.PI);else ctx.ellipse(0,-425,20,6,0,0,TAU);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.lineWidth=7;ctx.fillStyle='#f4f1ea';for(const g of[-1,1]){ctx.beginPath();ctx.ellipse(g*40,-556,32,10,g*(o.expr==='shock'?-.1:.22),0,TAU);ctx.fill();ctx.stroke()}ctx.restore()}
  return[hx,hy]}
/* CABRA 2D (a piada que volta). x,y = chão; dir=1 olha pra direita */
function cabra(x,y,sc,o={}){const{s=0,run=0,jarro=0,dir=1,boca=0,rot=0,quica=0}=o;ctx.save();ctx.fillStyle='rgba(25,15,38,.28)';ctx.beginPath();ctx.ellipse(x,y+3*sc,150*sc,22*sc,0,0,TAU);ctx.fill();
  const b=run?Math.abs(Math.sin(s*run*TAU))*34:3*Math.sin(s*3);ctx.translate(x,y-b*sc-quica*sc);ctx.scale(sc*dir,sc);ctx.rotate(rot+(run?.07*Math.sin(s*run*TAU*2):0));ctx.lineJoin='round';ctx.lineCap='round';ctx.strokeStyle=INK;
  const perna=(px,f,c)=>{const a=run?Math.sin(s*run*TAU*1+f)*.75:0;ctx.save();ctx.translate(px,-130);ctx.rotate(a);ctx.fillStyle=c;ctx.lineWidth=8;rr(-15,0,30,118,10);ctx.fill();ctx.stroke();ctx.fillStyle='#3a2a24';rr(-17,98,34,30,8);ctx.fill();ctx.stroke();ctx.restore()};
  perna(-78,1.6,'#d8cbb6');perna(62,4.6,'#d8cbb6');
  ctx.fillStyle='#f6efe0';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-120,-215);ctx.quadraticCurveTo(-165,-265+10*Math.sin(s*14),-178,-240);ctx.quadraticCurveTo(-160,-205,-118,-185);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.ellipse(0,-190,135,82,0,0,TAU);ctx.fill();ctx.stroke();ctx.save();ctx.clip();ctx.fillStyle='#a8653a';ctx.beginPath();ctx.ellipse(-50,-225,62,48,.3,0,TAU);ctx.fill();ctx.beginPath();ctx.ellipse(70,-130,40,30,0,0,TAU);ctx.fill();ctx.restore();ctx.beginPath();ctx.ellipse(0,-190,135,82,0,0,TAU);ctx.stroke();
  perna(-50,0,'#f6efe0');perna(88,3.1,'#f6efe0');
  ctx.save();ctx.translate(150,-285);ctx.rotate(.05*Math.sin(s*5));
  ctx.fillStyle='#f6efe0';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-70,60);ctx.lineTo(-38,-20);ctx.lineTo(30,20);ctx.lineTo(-10,100);ctx.closePath();ctx.fill();ctx.stroke();
  if(!jarro){ctx.fillStyle='#8a7a66';ctx.lineWidth=8;for(const g of[0,26]){ctx.beginPath();ctx.moveTo(-22+g,-62);ctx.quadraticCurveTo(-40+g,-140,-92+g,-138);ctx.quadraticCurveTo(-52+g,-116,-46+g,-52);ctx.closePath();ctx.fill();ctx.stroke()}}
  ctx.fillStyle='#e2d3ba';ctx.beginPath();ctx.ellipse(-62,-22+6*Math.sin(s*6),46,17,-.45,0,TAU);ctx.fill();ctx.stroke();
  ctx.fillStyle='#f6efe0';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-50,-40);ctx.quadraticCurveTo(-20,-84,36,-62);ctx.quadraticCurveTo(100,-30,104,12);ctx.quadraticCurveTo(96,48,52,42);ctx.quadraticCurveTo(-10,46,-44,20);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#f4f1ea';ctx.lineWidth=7;ctx.beginPath();ctx.moveTo(34,42);ctx.lineTo(46,96+4*Math.sin(s*9));ctx.lineTo(66,42);ctx.closePath();ctx.fill();ctx.stroke();
  if(boca){ctx.fillStyle='#8a2230';ctx.beginPath();ctx.ellipse(74,30,20,10+8*Math.abs(Math.sin(s*9)),.1,0,TAU);ctx.fill();ctx.stroke()}else{ctx.beginPath();ctx.moveTo(98,20);ctx.quadraticCurveTo(76,32,56,22);ctx.stroke()}
  ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(94,-4,6,4,0,0,TAU);ctx.fill();
  ctx.fillStyle='#fff';ctx.lineWidth=6;ctx.beginPath();ctx.arc(26,-28,24,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(32,-26,9,0,TAU);ctx.fill();
  if(jarro){ctx.save();ctx.translate(-14,-62);ctx.rotate(-.18+.06*Math.sin(s*7));ctx.fillStyle='#c07a4a';ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-62,14);ctx.lineTo(-58,-120);ctx.quadraticCurveTo(-56,-158,-30,-160);ctx.lineTo(34,-160);ctx.quadraticCurveTo(58,-158,60,-120);ctx.lineTo(64,14);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.fillStyle='#d9955f';rr(-74,2,150,28,10);ctx.fill();ctx.stroke();ctx.strokeStyle='rgba(25,15,38,.35)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-58,-40);ctx.lineTo(62,-40);ctx.moveTo(-57,-96);ctx.lineTo(60,-96);ctx.stroke();ctx.strokeStyle=INK;ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(30,-158);ctx.lineTo(16,-128);ctx.lineTo(32,-108);ctx.stroke();ctx.restore()}
  ctx.restore();ctx.restore()}
function ovelha(x,y,sc,s,dir=1){ctx.save();ctx.translate(x,y);ctx.scale(sc*dir,sc);ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.lineJoin='round';ctx.fillStyle='rgba(25,15,38,.25)';ctx.beginPath();ctx.ellipse(0,2,120,18,0,0,TAU);ctx.fill();
  ctx.fillStyle='#4a3a3a';for(const p of[-60,-25,30,62]){rr(p-11,-80,22,80,8);ctx.fill();ctx.stroke()}ctx.fillStyle='#fbf7ee';const c=[[-70,-120,46],[-30,-160,52],[25,-162,52],[70,-125,46],[0,-110,60],[-40,-95,44],[42,-95,44]];for(const[a,b,r]of c){ctx.beginPath();ctx.arc(a,b,r,0,TAU);ctx.stroke()}for(const[a,b,r]of c){ctx.beginPath();ctx.arc(a,b,r-3,0,TAU);ctx.fill()}
  const hy=-150+14*Math.sin(s*1.7);ctx.fillStyle='#4a3a3a';ctx.beginPath();ctx.ellipse(112,hy,34,42,-.4,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(118,hy-10,11,0,TAU);ctx.fill();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(121,hy-9,5,0,TAU);ctx.fill();ctx.restore()}

/* ================= TEXTURAS ================= */
function texCanvas(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
const graoT=(rx,ry,e=.16)=>texCanvas(512,512,(q,w,h)=>{q.fillStyle='#ffffff';q.fillRect(0,0,w,h);const r=R(5);for(let i=0;i<5200;i++){q.fillStyle=r()<.6?`rgba(110,70,35,${e})`:'rgba(255,255,255,.5)';const z=1+r()*5;q.fillRect(r()*w,r()*h,z*(1+r()),z)}
  q.strokeStyle='rgba(90,55,30,.16)';for(let i=0;i<46;i++){q.lineWidth=1+r()*2;q.beginPath();let x=r()*w,y=r()*h;q.moveTo(x,y);for(let j=0;j<5;j++){x+=r()*50-25;y+=r()*44-12;q.lineTo(x,y)}q.stroke()}},rx,ry);
const pergT=texCanvas(512,256,(q,w,h)=>{q.fillStyle='#d9b98a';q.fillRect(0,0,w,h);const r=R(8);for(let i=0;i<900;i++){q.fillStyle=`rgba(${r()<.5?'120,78,40':'246,226,184'},.14)`;q.fillRect(r()*w,r()*h,3+r()*18,2+r()*5)}});
const textoT=texCanvas(2048,512,(q,w,h)=>{q.fillStyle='#dcc093';q.fillRect(0,0,w,h);const r=R(18);for(let i=0;i<2600;i++){q.fillStyle=`rgba(${r()<.5?'130,86,44':'248,230,190'},.13)`;q.fillRect(r()*w,r()*h,4+r()*26,2+r()*7)}
  for(let c=0;c<8;c++){const x0=30+c*252;for(let l=0;l<19;l++){let x=x0+r()*8;const y=50+l*22;while(x<x0+205){const L=3+(r()*5|0);for(let k=0;k<L&&x<x0+214;k++){q.strokeStyle='rgba(42,26,16,.85)';q.lineWidth=2.4;q.beginPath();q.moveTo(x,y);q.lineTo(x+7,y+r()*2);if(r()<.75){q.moveTo(x+(r()<.5?1:7),y);q.lineTo(x+(r()<.5?1:7),y+10)}q.stroke();x+=10}x+=8}}
    q.strokeStyle='rgba(110,70,40,.5)';q.lineWidth=2;q.beginPath();q.moveTo(x0+234,0);q.lineTo(x0+234,h);q.stroke()}
  q.fillStyle='rgba(70,42,24,.55)';for(let i=0;i<26;i++){const x=r()*w;q.beginPath();q.ellipse(x,r()<.5?0:h,12+r()*34,6+r()*20,0,0,TAU);q.fill()}});
const CEU={dia:skyTex([[0,'#2f7fd0'],[.6,'#a6d4ee'],[1,'#f6e6c2']]),temp:skyTex([[0,'#1a1c2c'],[.5,'#3c4256'],[1,'#7a7468']]),tarde:skyTex([[0,'#3a3a7a'],[.45,'#c8607a'],[.75,'#ff9a55'],[1,'#ffd690']]),noite:skyTex([[0,'#050616'],[.7,'#141a3c'],[1,'#2c2a4c']])};

/* ================= DESERTO + PENHASCO ================= */
const nz=_noise2(13);const CAV={x:3,y:6.3,z:-19,rx:2.5,ry:2.7};
function altura(x,z){const t=sst(cl((-z-1)/16));let h=4*t+(nz(x*.12+40,z*.12+40)-.5)*1.1*(1-t*.6);h-=14*sst(cl((z-34)/40));
  const d=Math.hypot(x-CAV.x,z+17);return lerp(4,h,cl((d-2.5)/4))}
function falesia(o={}){const{larg=170,alt=46,sx=200,sy=64,seed=3,cav=null,corA='#e0bd8c',corB='#b07c50',rug=12}=o;const n=_noise2(seed);const geo=new THREE.PlaneGeometry(larg,alt,sx,sy);geo.translate(0,alt/2,0);const p=geo.attributes.position;const cols=new Float32Array(p.count*3);const a=new THREE.Color(corA),b=new THREE.Color(corB),k=new THREE.Color('#0c0706');
  for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);const s1=n(x*.07+50,y*.02+9),s2=n(x*.35+70,y*.28+20);let z=(s1-.5)*rug*2+(s2-.5)*2.6+Math.sin(y*.95+s1*5)*.55-y*.22;const est=.5+.5*Math.sin(y*1.3+s1*6+s2*2);const c=a.clone().lerp(b,cl(est*.7+(s2-.45)*.8));
    if(cav){const d=Math.hypot((x-cav.x)/cav.rx,(y-cav.y)/cav.ry);const f=sst(cl((d-1.1)/2.6));z=lerp(-y*.04+(s2-.5)*1.2,z,f);if(d<1.12){const q=sst(cl((1.12-d)/.35));z-=9*q;c.lerp(k,cl(q*1.6))}}
    p.setZ(i,z);cols.set([c.r,c.g,c.b],i*3)}
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3));geo.computeVertexNormals();const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.95,map:graoT(larg/9,alt/9),side:THREE.DoubleSide}));m.castShadow=m.receiveShadow=true;return m}
function pedraGeo(seed){const g=new THREE.IcosahedronGeometry(1,3);const p=g.attributes.position,n=_noise2(seed),v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();const k=.72+.55*n(v.x*1.6+3,v.y*1.6+v.z*1.2+3,3);p.setXYZ(i,v.x*k,v.y*k*.85,v.z*k)}g.computeVertexNormals();return g}
const PG=[21,22,23,24].map(pedraGeo);const pedraT=graoT(2,2,.2);
function pedra(r,i=0,cor='#c39a6c'){const m=new THREE.Mesh(PG[i%4],new THREE.MeshStandardMaterial({color:cor,roughness:.95,map:pedraT,flatShading:true}));m.scale.setScalar(r);m.castShadow=m.receiveShadow=true;return m}
const des=new THREE.Scene();des.background=CEU.dia;
{const g=new THREE.PlaneGeometry(220,150,190,130);g.rotateX(-Math.PI/2);g.translate(0,0,50);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,altura(p.getX(i),p.getZ(i)));g.computeVertexNormals();
  des.add(new THREE.Mesh(g,TS('#dcb684',{map:graoT(26,18)})));
  const fal=falesia({cav:{x:CAV.x,y:CAV.y,rx:CAV.rx,ry:CAV.ry}});fal.position.z=CAV.z;des.add(fal);
  const r=R(6);for(let i=0;i<90;i++){const x=r()*120-60,z=r()*50-15;if(Math.hypot(x-3,z+14)<5||(Math.abs(x-1)<4.5&&z>-12&&z<26))continue;const t=.25+Math.pow(r(),3)*1.7;const q=pedra(t,i,mc('#d0a878','#a87850',r()));q.position.set(x,altura(x,z)+t*.2,z);q.rotation.set(r()*6,r()*6,r()*6);des.add(q)}
  for(let i=0;i<46;i++){const x=r()*90-45,z=r()*42-10;if(Math.abs(x-1)<4&&z>-12)continue;const g2=new THREE.Group();for(let j=0;j<6;j++){const c=new THREE.Mesh(new THREE.ConeGeometry(.07,.7+r()*.5,4),TS(mc('#7f8a4a','#a89a5a',r())));c.rotation.set((r()-.5)*1.2,0,(r()-.5)*1.2);c.position.y=.3;g2.add(c)}g2.position.set(x,altura(x,z),z);des.add(g2)}
  const m1=falesia({larg:520,alt:46,sx:130,sy:20,seed:30,rug:30,corA:'#b79ab0',corB:'#8d7796'});m1.rotation.y=Math.PI;m1.position.set(0,-12,250);des.add(m1)}
const marM=agua(des,{tam:420,cor:'#2c86ad',seg:70});marM.position.set(0,0,250);
const boulders=[];{const r=R(17);for(let i=0;i<30;i++){const t=.75+r()*.85;const m=pedra(t,i,mc('#cda273','#9c6f48',r()));const a=r()*TAU,q=Math.sqrt(r());const fx=CAV.x+Math.cos(a)*q*2.5,fy=4.2+Math.pow(r(),.8)*4.6;des.add(m);boulders.push({m,f:[fx,fy,-17.4+r()*1.8-(fy-4)*.12],d:r()*1.1*(fy/8.8),w:[r()*5,r()*5,r()*5],h:20+r()*12})}boulders.sort((a,b)=>a.f[1]-b.f[1])}
function desaba(t){boulders.forEach(b=>{const k=t-b.d;const y=Math.max(b.f[1],b.f[1]+b.h-9.8*k*k*1.6);b.m.visible=k>0;const q=Math.max(0,(y-b.f[1])/b.h);b.m.position.set(b.f[0],y,b.f[2]+q*-1.5);b.m.rotation.set(b.w[0]+q*6,b.w[1]+q*4,b.w[2])})}
const poD=fumaca(des,{x:3,y:3.6,z:-15,n:44,cor:'#d8b98c',raio:6,subida:1.6,tam:6,vel:.42,seed:8});
const areiaAr=poeira(des,{n:260,area:26,alt:14,cor:'#fff0cf',tam:.07,vento:[1.2,-.1,0]});
const TD=turboScene(des,{sol:[-34,52,40],area:48,nevoa:'#ecd9b8',densidade:.0055,intens:2.7});
const chuvaG=(()=>{const n=1500,pos=new Float32Array(n*6),r=R(3),b=[];for(let i=0;i<n;i++)b.push([r()*44-22,r()*26,r()*44-30]);const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(pos,3));const l=new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:'#cfe0ee',transparent:true,opacity:.5}));l.frustumCulled=false;
  l.update=(s,c)=>{b.forEach((q,i)=>{const y=mod(q[1]-s*34,26)-5;pos.set([q[0]+c[0],y+c[1]-4,q[2]+c[2],q[0]+c[0]-.12,y+c[1]-3.1,q[2]+c[2]],i*6)});g.attributes.position.needsUpdate=true};return l})();

const cam=new THREE.PerspectiveCamera(44,W/H,.1,900);
function camSet(p,l,fov=44){cam.position.set(...p);cam.lookAt(...l);cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function no3(x,y,z,sc0=.64){const m=marcusNoChao([x,y,z],cam,sc0,10);m.sc*=Math.tan(22*Math.PI/180)/Math.tan(cam.fov*Math.PI/360);return m}
const noChao=(x,z,k)=>no3(x,altura(x,z),z,k);
const P2=(x,y,z)=>projScr(new THREE.Vector3(x,y,z),cam);
function D3(o={}){const c=o.ceu||'dia';des.background=CEU[c];des.fog.color.set({dia:'#ecd9b8',temp:'#585c68',tarde:'#e8a47c',noite:'#1a1e3a'}[c]);des.fog.density=c==='temp'?.011:.0055;
  TD.sol.color.set({dia:'#fff1dc',temp:'#a8b4cc',tarde:'#ffab68',noite:'#8fa4e0'}[c]);TD.sol.intensity={dia:2.7,temp:1.1,tarde:2.5,noite:.8}[c];TD.hemi.intensity={dia:1.1,temp:.9,tarde:.85,noite:.45}[c];
  TD.sol.position.set(...(o.sol||(c==='tarde'?[-50,24,36]:[-34,52,40])));const b=o.queda!==undefined;boulders.forEach(q=>{q.m.visible=false});if(b)desaba(o.queda);poD.visible=!!o.po;if(chuvaG.parent)chuvaG.parent.remove(chuvaG);if(o.chuva)des.add(chuvaG);areiaAr.visible=c!=='temp'}

/* ================= VALE (wadi) COM ENCHENTE ================= */
const vale=new THREE.Scene();vale.background=CEU.temp;
{const a=falesia({larg:200,alt:34,seed:41,rug:7,corA:'#c8a074',corB:'#946542'});a.rotation.y=Math.PI/2;a.position.set(-13,-2,-40);vale.add(a);const b=falesia({larg:200,alt:34,seed:52,rug:7,corA:'#c8a074',corB:'#946542'});b.rotation.y=-Math.PI/2;b.position.set(13,-2,-40);vale.add(b);
  const g=new THREE.PlaneGeometry(40,200,40,160);g.rotateX(-Math.PI/2);g.translate(0,0,-40);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setY(i,(nz(p.getX(i)*.2+9,p.getZ(i)*.2+60)-.5)*.8+Math.pow(Math.abs(p.getX(i))/13,3)*2.2);g.computeVertexNormals();vale.add(new THREE.Mesh(g,TS('#b98f62',{map:graoT(8,40)})));
  const r=R(61);for(let i=0;i<60;i++){const x=(r()<.5?-1:1)*(4+r()*7),z=r()*130-110,t=.3+r()*1.3;const q=pedra(t,i,'#a67c54');q.position.set(x,Math.pow(Math.abs(x)/13,3)*2.2+t*.2,z);q.rotation.set(r()*6,r()*6,0);vale.add(q)}}
const lama=agua(vale,{tam:200,cor:'#a87a45',seg:110});lama.position.z=-50;lama.material.opacity=.97;lama.material.roughness=.3;
/* frente da enchente: língua de água barrenta com espuma */
const frente=new THREE.Group();vale.add(frente);const fgeo=new THREE.PlaneGeometry(34,90,70,90);fgeo.rotateX(-Math.PI/2);fgeo.translate(0,0,-45);const fb=fgeo.attributes.position.array.slice();{const c=new Float32Array(fb.length),a=new THREE.Color('#7a4a20'),b=new THREE.Color('#e2c79a');for(let i=0;i<fb.length/3;i++){const z=-fb[i*3+2];const q=a.clone().lerp(b,cl(z<.8?.75:(Math.abs(z-4.8)<1.3?.8:.05+.12*Math.sin(fb[i*3]*2.3+z*2))));c.set([q.r,q.g,q.b],i*3)}fgeo.setAttribute('color',new THREE.BufferAttribute(c,3))}
frente.add(new THREE.Mesh(fgeo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.75,side:THREE.DoubleSide})));
const esp=fumaca(frente,{x:0,y:.5,z:-1,n:60,cor:'#d9bd92',raio:13,subida:.3,tam:1.5,vel:.9,seed:14});esp.scale.set(1,1,.1);
frente.set=(z,H,s)=>{frente.position.z=z;const p=fgeo.attributes.position.array;for(let i=0;i<p.length/3;i++){const x=fb[i*3],d=-fb[i*3+2];p[i*3+1]=H*Math.pow(cl(d/4.5),.45)*(1+.12*Math.sin(x*.7+s*6)+.1*Math.sin(d*.8+s*9))-.1;p[i*3+2]=-d+.8*Math.sin(x*.6+s*4)+.5*Math.sin(x*1.7-s*7)}fgeo.attributes.position.needsUpdate=true;fgeo.computeVertexNormals();esp.update(s);esp.position.y=H*.62+.1};
const espL=[];{const r=R(72);for(let i=0;i<46;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:PUFF,color:'#f0dfbf',transparent:true,opacity:.6,depthWrite:false}));m.rotation.x=-Math.PI/2;m.scale.set(.6+r()*1.4,2+r()*5,1);vale.add(m);espL.push({m,x:r()*22-11,z:r()*60})}}
const troncos=[];{const r=R(71);for(let i=0;i<16;i++){const m=i%2?pedra(.4+r()*.5,i,'#8a6642'):new THREE.Mesh(new THREE.CylinderGeometry(.16,.22,2.4+r()*2,7),TS('#5d4028'));m.castShadow=true;vale.add(m);troncos.push({m,x:r()*18-9,z:r()*60,p:r()*9})}}
const TV=turboScene(vale,{sol:[-12,50,20],corSol:'#b8c4dc',intens:1.5,hemi:1.15,ceu:'#a8b4cc',chao:'#6a5440',area:50,nevoa:'#5c5e68',densidade:.016});

/* ================= DENTRO DA CAVERNA ================= */
const cav=new THREE.Scene();cav.background=new THREE.Color('#0b0706');
{const g=new THREE.SphereGeometry(10,90,60);const p=g.attributes.position,n=_noise2(77),v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const u=v.clone().normalize();const k=.8+.5*n(u.x*3+5,u.y*3+u.z*2.2+5,4);let x=v.x*k*1.05,y=v.y*k*.62+1.2,z=v.z*k;p.setXYZ(i,x,y,z)}g.computeVertexNormals();
  const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({color:'#7d583c',roughness:1,map:graoT(6,4,.22),side:THREE.BackSide}));cav.add(m);
  const f=new THREE.PlaneGeometry(26,26,70,70);f.rotateX(-Math.PI/2);const q=f.attributes.position;for(let i=0;i<q.count;i++)q.setY(i,(nz(q.getX(i)*.5+30,q.getZ(i)*.5+30)-.5)*.5);f.computeVertexNormals();cav.add(new THREE.Mesh(f,TS('#a87e56',{map:graoT(5,5,.22)})));
  const r=R(81);for(let i=0;i<34;i++){const a=r()*TAU,d=4.5+r()*3.5,t=.2+r()*.7;const s=pedra(t,i,'#8f6846');s.position.set(Math.cos(a)*d,t*.2,Math.sin(a)*d);s.rotation.set(r()*6,r()*6,0);cav.add(s)}}
const boca=new THREE.Group();cav.add(boca);{const s=new THREE.Shape();for(let i=0;i<=26;i++){const a=i/26*TAU,r=1+.16*Math.sin(a*3+1)+.1*Math.sin(a*7);const x=Math.cos(a)*1.7*r,y=3.4+Math.sin(a)*1.5*r;i?s.lineTo(x,y):s.moveTo(x,y)}const m=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshBasicMaterial({color:'#fff3d2',fog:false}));m.position.z=-6.7;boca.add(m);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#ffdf9e',transparent:true,opacity:.42,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));gl.position.set(0,3.4,-6.4);gl.scale.set(9,8,1);boca.add(gl);
  for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.CylinderGeometry(.9+i*.3,2+i*.6,10,24,1,true),new THREE.MeshBasicMaterial({color:'#ffe2a6',transparent:true,opacity:.075,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));c.position.set(0,2,-2.6);c.rotation.x=-1.15;boca.add(c)}}
const jarG=new THREE.LatheGeometry([[0,0],[.42,0],[.52,.1],[.56,.5],[.56,1.15],[.52,1.34],[.4,1.44],[.42,1.56],[.36,1.56],[.34,1.42],[.46,1.28],[.48,.4],[.3,.12],[0,.1]].map(([x,y])=>new THREE.Vector2(x,y)),30);
const tampaG=new THREE.LatheGeometry([[.5,0],[.5,.06],[.34,.2],[.16,.24],[.15,.34],[0,.35]].map(([x,y])=>new THREE.Vector2(x,y)),26);const barroT=graoT(2,2,.2);
function jarro(x,z,o={}){const g=new THREE.Group();const c=o.cor||'#c98a58';const m=new THREE.Mesh(jarG,TS(c,{map:barroT,side:THREE.DoubleSide,roughness:.75}));m.castShadow=m.receiveShadow=true;g.add(m);const t=new THREE.Mesh(tampaG,TS(mc(c,'#ffffff',.12),{map:barroT,side:THREE.DoubleSide}));t.position.y=1.53;t.castShadow=true;g.add(t);g.tampa=t;g.position.set(x,o.y||.02,z);g.scale.setScalar(o.sc||1);g.rotation.y=x*7;return g}
const espT=texCanvas(128,128,(q,w,h)=>{q.fillStyle='#b8905c';q.fillRect(0,0,w,h);q.strokeStyle='#4e3018';q.lineWidth=4;q.beginPath();for(let a=0;a<TAU*6;a+=.1){const r=4+a*1.5;q.lineTo(64+Math.cos(a)*r,64+Math.sin(a)*r)}q.stroke()});
const roloMat=TS('#ffffff',{map:pergT}),roloEsp=TS('#ffffff',{map:espT});
function rolo(x,y,z,o={}){const{L=1.15,r=.17,ry=0,mats=null}=o;const m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,L,20),mats||[roloMat,roloEsp,roloEsp]);m.rotation.set(0,0,Math.PI/2);m.castShadow=m.receiveShadow=true;const g=new THREE.Group();g.add(m);const f=new THREE.Mesh(new THREE.CylinderGeometry(r*1.06,r*1.06,.05,20),TS('#7a3b22'));f.rotation.z=Math.PI/2;g.add(f);g.position.set(x,y,z);g.rotation.y=ry;return g}
const jarros=[[-2.6,-1.2],[-3.5,-.2],[2.5,-1.8],[3.4,-.6],[1.5,-3],[-1.6,-3.1],[3.1,-2.9]].map(([x,z],i)=>{const j=jarro(x,z,{sc:.92+.2*((i*37%10)/10),cor:['#c98a58','#bb7a4a','#d49a68'][i%3]});cav.add(j);return j});
const alvo=jarro(0,0,{sc:1.12});cav.add(alvo);const cacosD=destrocos(cav,{n:46,origem:[0,1,0],cor:'#c98a58',forca:3.2,tam:.3,seed:12});{let i=0;cacosD.traverse(m=>{if(m.isMesh){m.geometry=new THREE.CylinderGeometry(.5,.54,.22+.09*(i%4),8,1,true,0,.5+.2*(i%3));m.geometry.translate(-.1,0,-.45);m.material=TS(i%3?'#c98a58':'#b5774a',{side:THREE.DoubleSide,map:barroT});i++}})}
const monte=new THREE.Group();cav.add(monte);[[0,.17,.1,.25],[.1,.17,.52,-.2],[-.15,.17,-.3,.1],[.02,.47,.3,.05],[.05,.47,-.1,.35],[0,.75,.12,-.1]].forEach(([x,y,z,a])=>monte.add(rolo(x,y,z,{ry:a})));
const aguaC=agua(cav,{tam:24,cor:'#3b5a5e',seg:60});aguaC.material.opacity=.8;
const poC=poeira(cav,{n:260,area:5,alt:5,cor:'#ffe6b0',tam:.045,vento:[.1,-.06,0]});
const TC=turboScene(cav,{sol:[0,8,-16],corSol:'#ffe2b0',intens:1.3,hemi:.5,ceu:'#8a7a90',chao:'#5a3a26',area:10,nevoa:'#1a100b',densidade:.02});
const luzB=new THREE.PointLight('#fff0d0',26,22,1.7);luzB.position.set(0,3.6,-5);cav.add(luzB);const luzF=new THREE.PointLight('#ffe8cc',16,16,1.7);luzF.position.set(2,3.2,5);cav.add(luzF);
function C3(o={}){boca.visible=!o.fechada;luzB.intensity=o.fechada?0:26;TC.sol.intensity=o.fechada?.15:.8;TC.hemi.intensity=o.fechada?.5:.32;luzF.color.set(o.fechada?'#a8c4d8':'#ffdcae');luzF.intensity=o.frenteF||16;alvo.visible=!!o.inteiro;cacosD.visible=!!o.cacos;monte.visible=!!o.monte;aguaC.visible=!!o.agua;
  const k=o.podre||0;roloMat.color.set(mc('#ffffff','#77724c',k));roloEsp.color.set(mc('#ffffff','#77724c',k))}

/* ================= VAZIO: 900 ROLOS + ISAÍAS ================= */
const vaz=new THREE.Scene();vaz.background=skyTex([[0,'#140c1e'],[.6,'#3a1c22'],[1,'#7a3a24']]);const rolosV=[];{const r=R(91);for(let i=0;i<230;i++){const a=r()*TAU,d=3+Math.sqrt(r())*13;const g=rolo(0,0,0,{L:1.3,r:.19,mats:[TS('#ffffff',{map:pergT,transparent:true}),TS('#ffffff',{map:espT,transparent:true}),TS('#ffffff',{map:espT,transparent:true})]});vaz.add(g);rolosV.push({g,p:[Math.cos(a)*d,r()*22-9,Math.sin(a)*d-6],w:[r()*2,r()*2,r()*2],d:r()*1.5})}}
const poV=poeira(vaz,{n:1600,area:14,alt:24,cor:'#e8bd80',tam:.11,vento:[.5,.5,0]});poV.position.y=-10;
turboScene(vaz,{sol:[-10,20,14],corSol:'#ffd9a0',intens:2.6,hemi:1.0,nevoa:'#2a1620',densidade:.03,sombra:false});
const isa=new THREE.Scene();isa.background=skyTex([[0,'#1b1420'],[.6,'#3a2a2c'],[1,'#5c4030']]);
const folha=new THREE.Group();isa.add(folha);{const g=new THREE.PlaneGeometry(18,3.4,120,8);const p=g.attributes.position;for(let i=0;i<p.count;i++)p.setZ(i,.1*Math.sin(p.getX(i)*1.3)+.05*Math.sin(p.getY(i)*2+p.getX(i)));g.computeVertexNormals();const m=new THREE.Mesh(g,TS('#ffffff',{map:textoT,side:THREE.DoubleSide}));m.receiveShadow=m.castShadow=true;folha.add(m);
  for(const sd of[-1,1]){const c=new THREE.Mesh(new THREE.CylinderGeometry(.5,.5,3.5,30),[TS('#e6cda0',{map:pergT}),roloEsp,roloEsp]);c.position.set(sd*9.2,0,.35);c.castShadow=true;folha.add(c)}}
folha.rotation.x=-.95;folha.position.y=1.2;
const livro=new THREE.Group();isa.add(livro);livro.add(mesh(new THREE.BoxGeometry(2.8,.5,3.6),TS('#e9d8b0')));for(const y of[-.3,.3])livro.add(mesh(new THREE.BoxGeometry(3.05,.14,3.85),TS('#6e2418'),[0,y,0]));livro.add(mesh(new THREE.BoxGeometry(.2,.72,3.85),TS('#5a1c12'),[-1.5,0,0]));livro.add(mesh(new THREE.BoxGeometry(.9,.04,1.3),TS('#e0b84a',{metalness:.6,roughness:.35}),[0,.38,0]));
{const m=new THREE.Mesh(new THREE.PlaneGeometry(80,60),TS('#6b4a34',{map:graoT(8,6,.25)}));m.rotation.x=-Math.PI/2;m.position.y=-.4;isa.add(m)}
const poI=poeira(isa,{n:200,area:9,alt:8,cor:'#ffe2b0',tam:.05,vento:[.15,.1,0]});
turboScene(isa,{sol:[-8,16,10],corSol:'#ffe0ac',intens:3,hemi:.8,area:14,nevoa:'#2c1e1c',densidade:.018});

/* ================= LEGENDAS (tempos da voz, ElevenLabs/Scribe) ================= */
const VZ=[["E",0,0.07],["se",0.151,0.209],["os",0.232,0.302],["Manuscritos",0.36,0.952],["do",0.998,1.057],["Mar",1.115,1.265],["Morto",1.335,1.602],["nunca",1.649,1.858],["fossem",1.927,2.218],["encontrados?",2.252,3.135],["Hoje,",3.518,3.831],["você",3.855,4.087],["é",4.18,4.203],["Marcus,",4.272,4.702],["um",4.725,4.772],["pastor,",4.83,5.352],["em",5.526,5.677],["1947.",5.7,7.43],["Sua",7.581,7.755],["cabra",7.802,8.057],["fugiu!",8.104,8.696],["Você",8.847,9.067],["joga",9.137,9.323],["uma",9.346,9.474],["pedra",9.555,9.834],["na",9.88,9.95],["caverna",9.996,10.344],["escura...",10.368,10.983],["Crac!",11.157,11.738],["Algo",12.063,12.318],["quebrou",12.376,12.666],["lá",12.701,12.783],["dentro.",12.841,13.328],["São",13.607,13.839],["jarros,",13.886,14.303],["com",14.326,14.466],["rolos",14.524,14.791],["de",14.825,14.883],["quase",14.942,15.185],["dois",15.232,15.429],["mil",15.487,15.627],["anos.",15.65,16.207],["Mas",16.532,16.671],["você",16.706,16.892],["acha",16.985,17.136],["que",17.182,17.252],["é",17.275,17.298],["um",17.345,17.391],["fantasma.",17.449,18.134],["AAAAI!",18.204,19.04],["Você",19.249,19.481],["corre,",19.574,20.108],["e",20.236,20.317],["nunca",20.363,20.572],["conta",20.619,20.828],["pra",20.874,20.956],["ninguém.",20.99,21.548],["Aí",21.722,21.919],["vem",21.954,22.07],["a",22.105,22.128],["tempestade,",22.175,22.976],["e",23.022,23.138],["o",23.185,23.208],["vale",23.266,23.463],["vira",23.51,23.661],["um",23.695,23.742],["rio!",23.8,24.183],["Socorro!",24.357,25.158],["O",25.309,25.379],["barranco",25.46,25.843],["desaba",25.89,26.401],["e",26.459,26.552],["tranca",26.61,26.923],["a",26.946,26.981],["caverna.",27.028,27.62],["Os",27.898,28.061],["anos",28.142,28.351],["passam.",28.432,28.932],["A",29.141,29.199],["água",29.291,29.559],["entra",29.605,29.814],["nos",29.861,29.988],["jarros,",30.023,30.569],["e",30.662,30.778],["tudo",30.848,31.126],["apodrece.",31.149,31.881],["Hoje,",32.09,32.45],["velhinho,",32.473,32.984],["você",33.077,33.32],["volta.",33.437,33.866],["Abre",34.191,34.4],["o",34.423,34.447],["jarro...",34.493,35.132],["e",35.41,35.503],["só",35.561,35.654],["tem",35.701,35.828],["pó!",35.898,36.293],["Mais",36.618,36.838],["de",36.862,36.908],["900",36.966,37.477],["textos,",37.558,37.976],["perdidos.",38.022,38.731],["E",39.056,39.137],["a",39.207,39.23],["cópia",39.288,39.601],["mais",39.636,39.81],["antiga",39.857,40.217],["de",40.263,40.321],["Isaías",40.344,40.797],["em",40.855,40.925],["hebraico",40.948,41.401],["seria",41.447,41.68],["uns",41.703,41.831],["mil",41.889,42.028],["anos",42.063,42.237],["mais",42.295,42.469],["nova.",42.527,42.945],["E",43.224,43.34],["a",43.41,43.433],["cabra?",43.514,44.095],["Tava",44.373,44.605],["atrás",44.629,44.861],["de",44.884,44.942],["você,",44.988,45.302],["com",45.337,45.441],["um",45.464,45.511],["jarro",45.58,45.824],["na",45.859,45.917],["cabeça.",45.964,46.59],["E",46.765,46.846],["você:",46.904,47.45],["entrava",47.659,48.018],["na",48.053,48.111],["caverna,",48.158,48.727],["ou",48.796,48.878],["fugia?",48.936,49.563],["Comenta",49.888,50.306],["aí,",50.329,50.573],["e",50.596,50.712],["segue",50.758,50.979],["pra",51.025,51.13],["ver",51.176,51.292],["o",51.339,51.362],["próximo:",51.397,52.001],["o",52.326,52.384],["supervulcão",52.43,53.046],["de",53.092,53.173],["Yellowstone.",53.243,54.241]];
const WORDS=VZ.map(([w,a,b])=>({w:w.toUpperCase(),a,b}));const CHUNKS=[];{let cur=[];WORDS.forEach((o,i)=>{cur.push(i);const fim=/[.?!,:…]$/.test(o.w);const prox=WORDS[i+1];
  if(cur.length===3||fim||!prox||prox.a-o.b>.3){CHUNKS.push(cur);cur=[]}})}
CHUNKS.forEach(ch=>{ch.start=WORDS[ch[0]].a;ch.end=WORDS[ch[ch.length-1]].b});
function captions(s,y){let ch=null;for(let i=0;i<CHUNKS.length;i++){const c=CHUNKS[i],nx=CHUNKS[i+1];const fim=nx?Math.min(c.end+.35,nx.start-.02):c.end+.6;if(s>=c.start-.06&&s<fim)ch=c}if(!ch)return;
  ctx.save();ctx.font=`900 72px ${FONT}`;ctx.textBaseline='middle';ctx.lineJoin='round';const sp=36;const ws=ch.map(i=>WORDS[i]);const wd=ws.map(o=>ctx.measureText(o.w).width);
  const total=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);const sc=Math.min(1,960/total);let x=540-total*sc/2;
  ws.forEach((o,i)=>{const on=s>=o.a-.03&&s<o.b+.05;const k=on?1+.12*Math.sin(Math.PI*cl((s-o.a)/.18)):1;ctx.save();ctx.translate(x+wd[i]*sc/2,y);ctx.scale(sc*k,sc*k);ctx.textAlign='center';
    ctx.strokeStyle='#000';ctx.lineWidth=16;ctx.strokeText(o.w,0,0);ctx.fillStyle=on?'#ffd23f':'#ffffff';ctx.fillText(o.w,0,0);ctx.restore();x+=(wd[i]+sp)*sc});ctx.restore()}

/* ================= CONTADOR (desde 68 d.C.) ================= */
const VERDE='#5fe08a',AMAR='#ffd23f',LARA='#ffb03a',VERM='#ff5a4a';
function anos(s){if(s<1.5)return Math.round(1879*eo(s/1.5));if(s<27.9)return 1879;return Math.round(lerp(1879,1958,pr(s,27.9,32.0)))}
function contador(s){let st,c;if(s<2){st='NORMAL';c=VERDE}else if(s<11.15){st='A CABRA SUMIU!';c=AMAR}else if(s<18.15){st='ALGO QUEBROU…';c=AMAR}else if(s<21.65){st='SEGREDO GUARDADO';c=LARA}else if(s<25.25){st='ENCHENTE!';c=VERM}
  else if(s<29.1){st='CAVERNA FECHADA';c=VERM}else if(s<35.4){st='APODRECENDO';c=VERM}else if(s<46.7){st='VIRARAM PÓ';c=VERM}else{st='PERDIDOS PRA SEMPRE';c=VERM}
  hud(s,{label:'ANOS ESCONDIDOS',value:fmtNum(anos(s)),status:st,color:c})}

/* ================= PLANOS ================= */
const DUR=54.28;
const SH=[['A',0,3.42],['B',3.42,7.5],['C',7.5,8.78],['C2',8.78,11.1],['D',11.1,13.5],['E',13.5,16.42],['F',16.42,18.15],['G',18.15,21.65],['H',21.65,24.27],['I',24.27,25.25],['J',25.25,27.8],
  ['K',27.8,29.15],['K2',29.15,32.0],['L',32.0,34.1],['M',34.1,36.55],['N',36.55,38.98],['O',38.98,43.12],['Q',43.12,46.72],['R',46.72,49.82],['S',49.82,DUR+1]];
function shotAt(s){for(const x of SH)if(s<x[2])return x;return SH[SH.length-1]}
const P={};
P.A=(s,ls,p)=>{D3();camSet([lerp(2.2,2.8,p),lerp(2.6,3,p),lerp(9.4,8.2,p)],[lerp(2.1,1.5,p),lerp(3.6,3.9,p),-19],50);areiaAr.update(s);turboBlit(des,cam,{s,bloom:.25});
  const o1=noChao(5.2,-3);ovelha(o1.x,o1.y,o1.sc*.9,s,-1);const o2=noChao(-1.2,-6);ovelha(o2.x,o2.y,o2.sc*.9,s+2,1);
  const m=noChao(1.2,1.6);const k=pr(s,1.9,3.4);const gx=lerp(2.9,4.6,sst(k)),gz=lerp(1.2,-12,k);const g=noChao(gx,gz);
  if(k>.3)cabra(g.x,g.y,g.sc*1.05,{s,run:3,dir:1});
  marcus(m.x,m.y,m.sc,{s,expr:s>2.1?'shock':'smile',look:s>2.1?.9:-.1,arms:s>2.2?'shock':'hang',cajado:s<2.2});
  if(k<=.3)cabra(g.x,g.y,g.sc*1.05,{s,run:k>0?3:0,boca:s>1.3,dir:1});
  if(s>1.3&&s<2.5)txt('MÉÉÉ!',Math.min(880,g.x+90),g.y-430*g.sc,{size:62,sw:12,alpha:pr(s,1.3,1.45)*(1-pr(s,2.3,2.5))});
  frase('E se os Manuscritos do Mar Morto','NUNCA FOSSEM ACHADOS?',s,-1,3.4)};
P.B=(s,ls,p)=>{D3();camSet([lerp(-2,1.5,p),3.6,lerp(-9,-8,p)],[lerp(2,0,p),1.2,60],40);marM.update(s,-7.2,.12);turboBlit(des,cam,{s,bloom:.3,blur:5});
  marcus(540,lerp(2260,2220,p),2.0,{s,expr:ls<2.6?'grin':'hmm',look:ls<2.4?.1:-.9,arms:'hang',cajado:1,shadow:false});
  pill('MARCUS',540,560,pr(ls,.8,1.1),{size:80,bg:'#8a4a2a',pad:100});pill('PASTOR · 1947',540,700,pr(ls,1.4,1.7),{size:56,bg:'#ffd23f',fg:'#190f26'});
  frase('Hoje, você é','MARCUS',s,3.45,7.48)};
P.C=(s,ls,p)=>{D3();camSet([lerp(-3,-2,p),lerp(6,6.6,p),lerp(-5,-7,p)],[3,6,-18],46);turboBlit(des,cam,{s,bloom:.25,tremor:.1});
  const k=cl(ls/1.15);const x=lerp(-2.2,2.6,k),z=lerp(-11,-17.2,k);const g=noChao(x,z);const en=k>.85?1-(k-.85)/.15:1;ctx.save();ctx.globalAlpha=cl(en);cabra(g.x,g.y,g.sc*1.05,{s,run:3.2,dir:1,boca:1});ctx.restore();
  frase('Sua cabra','FUGIU!',s,7.52,8.76)};
P.C2=(s,ls,p)=>{D3();camSet([lerp(-1.4,-.8,p),lerp(6.6,6.4,p),lerp(-1.6,-2.8,p)],[2.5,4.2,-19],48);turboBlit(des,cam,{s,bloom:.25});
  const m=noChao(.3,-10.6);const lan=ls>.75;marcus(m.x,m.y,m.sc,{s,expr:lan?'hmm':'smile',look:.8,lookY:-.5,arms:lan?'point':(ls>.3?'up':'hang'),lean:lan?.1:-.08});
  const k=pr(ls,.72,1.75);if(k<1){let x,y,r;if(k<=0){const h=armHand(ls>.3?'up':'hang',1,s);x=m.x+h[0]*m.sc;y=m.y+h[1]*m.sc-12;r=22}else{const q=P2(lerp(1,CAV.x,k),lerp(7.2,6.2,k)+Math.sin(Math.PI*k)*2.2,lerp(-10.6,-20,k));x=q[0];y=q[1];r=lerp(22,8,k)}
    ctx.save();ctx.translate(x,y);ctx.rotate(s*12);ctx.fillStyle='#8c7a6a';ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.beginPath();for(let i=0;i<7;i++){const a=i/7*TAU,q=r*(.8+.35*((i*5)%3)/2);ctx.lineTo(Math.cos(a)*q,Math.sin(a)*q)}ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
  frase('Você joga uma pedra','NA CAVERNA ESCURA',s,8.82,11.08)};
P.D=(s,ls,p)=>{const hit=.16;C3({inteiro:ls<hit,cacos:ls>=hit,monte:ls>=hit});cacosD.update(s,11.1+hit-.35);poC.update(s);
  camSet([lerp(1.6,.9,p),lerp(1.7,1.4,p),lerp(6.2,4.6,eo(p))],[0,lerp(1.5,1,p),-.6],46);turboBlit(cav,cam,{s,bloom:.4,tremor:ls>hit?.9*Math.max(0,1-ls/.8)+.05:.1});
  if(ls<hit){const q=P2(lerp(.2,0,ls/hit),lerp(3.2,1.2,ls/hit),lerp(-5,.4,ls/hit));ctx.fillStyle='#6a5a4c';ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.beginPath();ctx.arc(q[0],q[1],24,0,TAU);ctx.fill();ctx.stroke()}
  shout('CRAAAC!',540,760,s,11.2,1.1,{size:150,fill:'#ff8a3a'});frase('Algo quebrou','LÁ DENTRO',s,12.05,13.48)};
P.E=(s,ls,p)=>{C3({cacos:1,monte:1});cacosD.update(s,9);poC.update(s);const a=lerp(-.5,.45,p);camSet([Math.sin(a)*4.1,lerp(1.5,2.1,p),Math.cos(a)*4.1],[0,lerp(.5,.8,p),-.2],lerp(40,34,p));turboBlit(cav,cam,{s,bloom:.5});
  frase('Rolos de quase','2.000 ANOS',s,13.6,16.4)};
P.F=(s,ls,p)=>{D3();camSet([lerp(4.6,4.1,p),lerp(6.4,6.2,p),lerp(-9.6,-11.4,p)],[2.8,6.1,-19],42);turboBlit(des,cam,{s,bloom:.2,cor:'#2a2a6a',corForca:.16});
  const q=P2(CAV.x,5.9,-19.5);const ab=mod(s,1.1)<.1?.1:1;const k=bo(pr(ls,.15,.4));for(const g of[-1,1]){ctx.save();ctx.translate(q[0]+g*44,q[1]);ctx.shadowColor='#ffe27a';ctx.shadowBlur=40;ctx.fillStyle='#ffe98a';ctx.beginPath();ctx.ellipse(0,0,25*k,31*k*ab,0,0,TAU);ctx.fill();ctx.shadowBlur=0;ctx.fillStyle=INK;ctx.beginPath();ctx.ellipse(-4,2,15*k,6*k*ab,0,0,TAU);ctx.fill();ctx.restore()}
  txt('uuuuu…',q[0]+20,q[1]-210,{size:60,sw:12,fill:'#dfe6ff',alpha:pr(ls,.4,.7)});
  marcus(lerp(250,235,p),2080,1.35,{s,expr:'shock',look:.8,lookY:-.4,arms:'shiver',sweat:1,shake:1.4,shadow:false});
  frase('Você acha que é','UM FANTASMA',s,16.5,18.13)};
function corrida(s,ls,p,jar){const z=lerp(-11,3,p);camSet([lerp(2.4,.6,p),altura(0,z+7)+2.2,z+8.2],[1.6,altura(1,z)+2.4,z-6],50);poD.position.set(1.6,altura(1.4,z)-.2,z-1.5);poD.scale.setScalar(.28);poD.update(s);
  turboBlit(des,cam,{s,bloom:.25,tremor:.22});return z}
P.G=(s,ls,p)=>{D3({po:1});const z=corrida(s,ls,p);
  if(ls>1){const gz=lerp(-16.5,z-8,pr(ls,1,3.4)),g=noChao(lerp(3,2.9,p),gz);cabra(g.x,g.y,g.sc*1.05,{s,run:3,dir:-1,jarro:1})}
  const m=noChao(1+.35*Math.sin(s*2.2),z);marcus(m.x,m.y,m.sc,{s,expr:'shock',arms:ls<1.1?'up':'run',run:2.8,lean:.07*Math.sin(s*5),sweat:1});
  shout('AAAAAI!',540,700,s,18.18,1.05,{size:165});frase('E nunca conta','PRA NINGUÉM',s,20.2,21.63)};
P.H=(s,ls,p)=>{const zM=lerp(-2,9,p);lama.visible=false;frente.visible=true;espL.forEach(e=>e.m.visible=false);vale.add(chuvaG);const zf=zM-lerp(26,5.5,Math.pow(p,.8));frente.set(zf,lerp(3.2,4.6,p),s);troncos.forEach((t,i)=>{t.m.position.set(t.x,lerp(3,4.5,p)+.4*Math.sin(s*5+t.p),zf-4-t.z*.5);t.m.rotation.set(s*2+t.p,t.p,1.3)});
  camSet([lerp(1.6,-.8,p),2.5,zM+9],[0,lerp(2.8,3.2,p),zM-14],50);chuvaG.update(s,[cam.position.x,8,cam.position.z-12]);const raio=mod(ls,1.5)<.09;vale.background=CEU.temp;
  turboBlit(vale,cam,{s,bloom:.25,tremor:.25+.3*p,cor:'#2a3a5a',corForca:.08});if(raio){ctx.fillStyle='rgba(225,232,255,.4)';ctx.fillRect(0,0,W,H)}
  const m=no3(.2,.15,zM);marcus(m.x,m.y,m.sc,{s,expr:'shock',arms:'run',run:3,lean:.06*Math.sin(s*6),sweat:1,look:-.4});
  if(ls>1.35)frase('O vale vira','UM RIO!',s,23.0,24.25);else frase('Vem a','TEMPESTADE',s,21.7,22.98)};
P.I=(s,ls,p)=>{frente.visible=false;lama.visible=true;espL.forEach(e=>{e.m.visible=true;e.m.position.set(e.x+.4*Math.sin(s*3+e.z),4.15,mod(e.z+s*11,60)-44)});lama.update(s*1.8,3.6,.42);vale.add(chuvaG);troncos.forEach((t,i)=>{const z=mod(t.z+s*9,60)-44;t.m.position.set(t.x,3.8+.4*Math.sin(s*5+t.p),z);t.m.rotation.set(s+t.p,t.p,1.4)});
  const z=lerp(-4,-1,p);camSet([lerp(2,1,p),6.2,z+9.5],[0,4.4,z-3],48);chuvaG.update(s,[0,8,0]);turboBlit(vale,cam,{s,bloom:.3,tremor:.6,cor:'#2a3a5a',corForca:.08});
  const q=P2(.2+.5*Math.sin(s*4),3.9+.3*Math.sin(s*6),z);const sc=.64*10/cam.position.distanceTo(ac.set(0,4,z))*1.15;
  ctx.save();ctx.beginPath();ctx.rect(0,0,W,q[1]+6);ctx.clip();marcus(q[0],q[1]+270*sc,sc,{s,expr:'shock',arms:'up',sweat:1,lean:.16*Math.sin(s*7),shadow:false});ctx.restore();
  ctx.save();ctx.strokeStyle='rgba(240,225,195,.9)';ctx.lineWidth=12;for(let i=0;i<3;i++){ctx.globalAlpha=.9-.28*i;ctx.beginPath();ctx.ellipse(q[0],q[1]+6+i*8,(130+i*52+10*Math.sin(s*9+i))*sc/.6,(16+i*9)*sc/.6,0,0,TAU);ctx.stroke()}ctx.restore();
  shout('SOCORRO!',540,700,s,24.3,.95,{size:145})};
P.J=(s,ls,p)=>{D3({ceu:'temp',queda:ls*1.15-.1,po:ls>.45&&ls<1.9,chuva:1});poD.position.set(3,3.2,-14.6);poD.scale.set(.5+.5*p,.22,.2);poD.update(s);camSet([lerp(.5,1.4,p),lerp(6.6,6.2,p),lerp(-3.5,-5,p)],[3,6.6,-19],48);chuvaG.update(s,[2,10,-8]);
  turboBlit(des,cam,{s,bloom:.25,tremor:ls<1.9?1.1:.3*(1-p),cor:'#2a3a5a',corForca:.06});if(ls>.9&&ls<1.0){ctx.fillStyle='rgba(225,232,255,.35)';ctx.fillRect(0,0,W,H)}
  marcus(240,2150,1.2,{s,expr:'shock',look:.8,lookY:-.4,arms:'cover',shake:1,sweat:1,shadow:false});
  shout('BUUUM!',560,800,s,25.45,1.0,{size:150,fill:'#ff8a3a'});frase('As pedras','TRANCAM A CAVERNA',s,26.4,27.78)};
P.K=(s,ls,p)=>{const f=mod(ls*2.6,1);const dia=f<.55;const a=(f/.55)*Math.PI;D3({ceu:dia?(f<.1||f>.45?'tarde':'dia'):'noite',queda:9,sol:dia?[-Math.cos(a)*60,14+Math.sin(a)*46,34]:[10,50,40]});camSet([lerp(-1.5,2,p),lerp(6.8,7.4,p),lerp(-2,1,p)],[3,6.3,-19],46);
  turboBlit(des,cam,{s,bloom:.25});pill(String(Math.round(lerp(1947,1974,p))),540,1400,1,{size:110,bg:'#0f1426',fg:'#ffd23f',pad:100});
  frase('Os anos','PASSAM…',s,27.85,29.13)};
P.K2=(s,ls,p)=>{C3({fechada:1,agua:1,cacos:1,monte:1,podre:sst(pr(p,.2,.95)),frenteF:75});cacosD.update(s,9);aguaC.update(s,lerp(-.1,.62,sst(p)),.05);poC.visible=false;
  camSet([lerp(-2.4,-1.2,p),lerp(2.4,2.0,p),lerp(5,4.2,p)],[0,.7,-.5],44);turboBlit(cav,cam,{s,bloom:.25,cor:'#3a7a6a',corForca:.12});poC.visible=true;
  ctx.strokeStyle='rgba(190,225,240,.75)';ctx.lineWidth=5;ctx.lineCap='round';for(let i=0;i<14;i++){const x=(i*211+90)%1080,y=mod(i*317+s*1500,1500)+250;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+44);ctx.stroke()}
  pill(String(Math.round(lerp(1974,2026,p))),540,1400,1,{size:110,bg:'#0f1426',fg:'#ffd23f',pad:100});
  frase('A água entra…','E TUDO APODRECE',s,29.2,31.98)};
P.L=(s,ls,p)=>{D3({ceu:'tarde',queda:9});camSet([lerp(-1.6,-.4,p),lerp(6.8,6.9,p),lerp(-1.6,-2.8,p)],[1.6,4.4,-19],48);areiaAr.update(s);turboBlit(des,cam,{s,bloom:.35,cor:'#ff9a5a',corForca:.06});
  const x=lerp(-1.2,1.1,p),z=lerp(-9.5,-12.4,p);const m=noChao(x,z);marcus(m.x,m.y+3*Math.sin(s*9),m.sc*1.1,{s,velho:1,expr:'smile',look:.8,arms:'hang',cajado:1,cajRot:.04+.1*Math.sin(s*6),lean:.06+.03*Math.sin(s*6)});
  pill('2026',540,570,pr(ls,.2,.5),{size:84,bg:'#0f1426',fg:'#ffd23f',pad:90});frase('Hoje, velhinho,','VOCÊ VOLTA',s,32.05,34.08)};
const jarM=jarro(0,1.2,{sc:1.25});cav.add(jarM);jarM.visible=false;turboMats(jarM);const poJ=fumaca(cav,{x:0,y:1.9,z:1.2,n:60,cor:'#c9a878',raio:.45,subida:.75,tam:1.0,vel:.5,seed:15});poJ.visible=false;
P.M=(s,ls,p)=>{const ab=pr(ls,.55,1.15);C3({});jarM.visible=true;jarM.tampa.position.set(ab*1.1,1.53+Math.sin(ab*Math.PI*.6)*.9,0);jarM.tampa.rotation.z=-ab*1.6;poJ.visible=ls>1.1;poJ.scale.setScalar(lerp(.3,1.15,eo(pr(ls,1.1,2))));poJ.update(ls);poC.update(s);
  camSet([lerp(-.5,.4,p),lerp(2.7,2.5,p),lerp(6.4,5.4,p)],[.35,1.75,0],44);turboBlit(cav,cam,{s,bloom:.4,tremor:ls>1.3?.35*(1-p):0});jarM.visible=false;poJ.visible=false;
  marcus(lerp(830,815,p),2110,1.42,{s,velho:1,expr:ls<1.2?'smile':'shock',look:-.8,lookY:ls<1.2?.3:-.2,arms:ls<1.2?'out':'shock',shake:ls>1.25?1:0,shadow:false});
  shout('SÓ PÓ?!',430,760,s,35.45,1.1,{size:165});if(ls<1.25)frase('Abre','O JARRO…',s,34.15,35.4)};
P.N=(s,ls,p)=>{rolosV.forEach(r=>{const k=cl((ls-.35-r.d)/.8);r.g.position.set(r.p[0]+k*2.2,r.p[1]+Math.sin(s*.8+r.w[0]*3)*.3+k*1.6,r.p[2]);r.g.rotation.set(r.w[0]*s*.5,r.w[1]*s*.4+r.w[2],r.w[2]);r.g.scale.setScalar(Math.max(.001,1-k*.5));r.g.traverse(m=>{if(m.isMesh){(Array.isArray(m.material)?m.material:[m.material]).forEach(x=>{x.transparent=true;x.opacity=1-k})}});r.g.visible=k<1});
  poV.material.opacity=.25+.75*pr(ls,.4,1.6);poV.update(s*1.5);camSet([lerp(-3,3,p),lerp(-1,2,p),lerp(17,12,p)],[0,1,-4],54);turboBlit(vaz,cam,{s,bloom:.4});
  pill('+900 TEXTOS',540,960,pr(ls,.15,.45),{size:92,bg:'#c0281b',pad:100});frase('Mais de 900 textos','PERDIDOS',s,36.6,38.96)};
P.O=(s,ls,p)=>{poI.update(s);const q=sst(pr(ls,1.5,2.5));folha.position.set(lerp(2.5,-2.5,p),1.2+q*.7,-q*1.2);livro.visible=ls>1.4;livro.position.set(0,lerp(9,.35,bo(pr(ls,1.5,2.1))),4.2);livro.rotation.set(.25,lerp(-.8,.35,p),0);
  camSet([lerp(-1.6,1.4,p),lerp(6.4,7,p),lerp(8.8,11,q)],[0,lerp(1.3,1.5,q),lerp(0,1,q)],46);turboBlit(isa,cam,{s,bloom:.3,tremor:ls>1.75&&ls<2.1?.4:0});
  pill('ROLO ACHADO: ~100 a.C.',540,720,pr(ls,.5,.8),{size:50,bg:'#8a4a2a'});pill('SEM ELE: séc. 9 ou 10 d.C.',540,1470,pr(ls,2.1,2.4),{size:50,bg:'#c0281b'});
  frase(ls<2.3?'A cópia mais antiga':'Seria uns','',s,39.0,43.1);txt(ls<2.3?'DE ISAÍAS EM HEBRAICO':'MIL ANOS MAIS NOVA',540,440,{size:58,fill:'#ffd23f',sw:12,alpha:pr(ls,0,.12)*(1-pr(ls,4.02,4.14))})};
P.Q=(s,ls,p)=>{D3({po:1});const z=lerp(-9,3,p);const t=eo(pr(ls,1.1,1.7));camSet([lerp(4.4,4.8,p),altura(2,z)+2.5,z+lerp(6.8,5.4,t)],[lerp(1.2,1.6,t),altura(1,z)+1.9,z-lerp(0,2.4,t)],48);poD.position.set(1.4,altura(1.4,z)-.2,z-1);poD.scale.setScalar(.26);poD.update(s);turboBlit(des,cam,{s,bloom:.25,tremor:.15});
  const g=noChao(1.7,z-4.2);if(ls>.9)cabra(g.x,g.y,g.sc*1.45,{s,run:3,dir:1,jarro:1,boca:1,quica:60*Math.max(0,Math.sin(pr(ls,.95,1.35)*Math.PI))});
  const m=noChao(1.2,z);marcus(m.x,m.y,m.sc,{s,expr:'shock',look:.4,arms:'run',run:2.8,sweat:1});
  pill('1947',540,1500,pr(ls,.15,.45),{size:72,bg:'#0f1426',fg:'#ffd23f',pad:80});if(ls>1.25)txt('MÉÉÉ!',g.x-60,g.y-660*g.sc,{size:70,sw:14});
  if(ls<1.2)frase('E a','CABRA?',s,43.16,44.3);else frase('Tava atrás de você','COM UM JARRO NA CABEÇA',s,44.33,46.7)};
const ESC=['Entrava na caverna','ou fugia correndo?'];
P.R=(s,ls,p)=>{D3();camSet([lerp(-2.4,1.2,sst(p)),lerp(6.8,6.2,p),lerp(0,-1.4,p)],[lerp(3.2,2.8,p),4.2,-19],48);areiaAr.update(s);turboBlit(des,cam,{s,bloom:.25});
  marcus(380,1470,1.0,{s,expr:'hmm',look:Math.sin(s*2.4),arms:'face'});cabra(770,1480,.95,{s,jarro:1,dir:-1,boca:ls>1.6});
  escolha(...ESC,s,46.72,'SUPERVULCÃO DE YELLOWSTONE')};
P.S=(s,ls,p)=>{D3({ceu:'tarde'});camSet([lerp(-1.6,1.2,p),lerp(4.4,4.0,p),-9.5],[lerp(2,0,p),1.7,60],42);marM.update(s,-7.2,.12);turboBlit(des,cam,{s,bloom:.35,blur:2,cor:'#ff9a5a',corForca:.06});
  ovelha(880,1330,.8,s,-1);marcus(400,1490,1.15,{s,expr:'grin',look:.1,arms:'wave'});cabra(780,1500,.95,{s,jarro:1,dir:-1,boca:mod(s,1.6)<.6});
  escolha(...ESC,s,46.72,'SUPERVULCÃO DE YELLOWSTONE')};
window.renderFrame=(f,q)=>{const s=f/FPS;const sh=shotAt(s);const ls=s-sh[1],p=cl(ls/(Math.min(sh[2],DUR)-sh[1]));ctx.clearRect(0,0,W,H);P[sh[0]](s,ls,p);
  captions(s,s>=46.72?1850:1780);contador(s);
  if(sh[1]>0&&ls<.1){ctx.fillStyle=`rgba(255,255,255,${.4*(1-ls/.1)})`;ctx.fillRect(0,0,W,H)}
  return main.toDataURL('image/jpeg',q||.92)};
/* CAPA */
window.renderCover=()=>{const s=14.6;ctx.clearRect(0,0,W,H);C3({cacos:1,monte:1});cacosD.update(s,9);poC.update(s);camSet([.5,2.5,7.2],[.1,2.5,-2],50);turboBlit(cav,cam,{s,bloom:.45,grao:0});
  const g=ctx.createLinearGradient(0,0,0,950);g.addColorStop(0,'rgba(20,8,4,.72)');g.addColorStop(1,'rgba(20,8,4,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,950);
  marcus(330,1660,.98,{s:1.3,expr:'shock',look:.7,lookY:.2,arms:'shock',sweat:1});cabra(800,1650,.95,{s:1.2,jarro:1,dir:-1});
  pill('E SE…?',540,320,1,{size:70,bg:'#e5483b',pad:90});txt('MANUSCRITOS',540,470,{size:118,sw:24});txt('NUNCA ACHADOS?',540,596,{size:92,sw:24,fill:'#ffd23f'});
  hud(0,{label:'ANOS ESCONDIDOS',value:'1.958',status:'VIRARAM PÓ',color:VERM,y:800});return main.toDataURL('image/jpeg',.95)};
window.ready=true;
</script></body></html>
