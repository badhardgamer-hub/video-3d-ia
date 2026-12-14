/* ===== Vídeo: E se um meteoro de 1 km caísse no Atlântico? — Marcus surfista =====
   Montar: cat base.js extras.js turbo.js temas/meteoro_atlantico.js > web/index.html
   Fatos (simulação de Ward & Asphaug, UC Santa Cruz, 2003, asteroide 1950 DA de ~1 km): impacto ~600 km da costa leste dos EUA,
   ~17,8 km/s, cavidade de ~19 km até o fundo do mar, ondas de centenas de metros perto do impacto; na costa as primeiras ondas
   chegam pequenas e vão crescendo; ~2 h depois, ondas de ~100 m (Scientific American) a ~120 m (UCSC). Outros cientistas
   (ex.: Jay Melosh) acham que as ondas seriam bem menores — por isso a narração diz "segundo uma simulação". */
const SURF={shirt:'#1fb5c4',pants:'#ff8a2b'};
function prancha(x,y,sc,rot=0,o={}){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc*(o.sx||1),sc*(o.sy||1));ctx.lineJoin='round';ctx.strokeStyle=INK;ctx.lineWidth=8;
  ctx.fillStyle='#3a3a46';ctx.beginPath();ctx.moveTo(-4,120);ctx.lineTo(-4,178);ctx.lineTo(-44,190);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#ffd23f';ctx.beginPath();ctx.ellipse(0,0,48,190,0,0,TAU);ctx.fill();ctx.save();ctx.clip();ctx.fillStyle='#e5483b';ctx.fillRect(-9,-200,18,400);
  ctx.fillStyle='#ffffff';ctx.fillRect(-48,-120,96,10);ctx.restore();ctx.beginPath();ctx.ellipse(0,0,48,190,0,0,TAU);ctx.stroke();ctx.restore()}
function maoDir(x,y,sc,o){const h=armHand(o.arms||'hang',1,o.s||0);const bob=o.run?Math.abs(Math.sin((o.s||0)*o.run*TAU))*22*sc:0;const L=o.lean||0;
  const hx=h[0]*sc*(o.sx||1),hy=h[1]*sc*(o.sy||1);return[x+hx*Math.cos(L)-hy*Math.sin(L),y-bob+hx*Math.sin(L)+hy*Math.cos(L)]}
function marcus(x,y,sc,o){const oo=Object.assign({},SURF,o);
  if(o.surfando)prancha(x,y+14*sc,sc*1.05,Math.PI/2+.06*Math.sin((o.s||0)*2.2),{sy:1});
  bean(x,y,sc,oo);const[hx,hy]=maoDir(x,y,sc,oo);
  if(o.prancha)prancha(hx+34*sc,hy-70*sc,sc*.95,.12);return[hx,hy]}
function texCanvas(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
const RASTRO=texCanvas(64,512,(q,w,h)=>{const g=q.createLinearGradient(0,0,0,h);g.addColorStop(0,'rgba(255,140,40,0)');g.addColorStop(.7,'rgba(255,170,70,.55)');g.addColorStop(.93,'rgba(255,240,200,1)');g.addColorStop(1,'rgba(255,255,255,0)');
  q.fillStyle=g;q.beginPath();q.moveTo(w/2-4,0);q.lineTo(w/2+4,0);q.lineTo(w-6,h*.94);q.lineTo(6,h*.94);q.closePath();q.fill()});
function meteoroCeu(sc){const g=new THREE.Group();sc.add(g);
  const tr=new THREE.Sprite(new THREE.SpriteMaterial({map:RASTRO,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));g.add(tr);
  const gl=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#fff0c8',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));g.add(gl);
  g.set=(pos,tam,ang,s)=>{g.position.set(...pos);const z=tam*(1+.12*Math.sin(s*23));gl.scale.set(z,z,1);tr.scale.set(tam*.9,tam*6,1);tr.material.rotation=ang;
    tr.position.set(-Math.sin(ang)*tam*2.6,Math.cos(ang)*tam*2.6,0)};return g}

/* ================= PRAIA + CIDADE ================= */
const praia=new THREE.Scene();
const CEU={dia:skyTex([[0,'#2f86d8'],[.6,'#9fd6f5'],[1,'#f2f0dc']]),tensao:skyTex([[0,'#3a4f78'],[.55,'#8aa0b4'],[1,'#e8d8b8']]),fim:skyTex([[0,'#2c2f72'],[.45,'#b8607a'],[.78,'#ff9a5a'],[1,'#ffd690']])};
praia.background=CEU.dia;
const mar=agua(praia,{tam:700,cor:'#1f8fb0',seg:150});mar.position.z=-300;
const areiaT=texCanvas(512,512,(q,w,h)=>{q.fillStyle='#e8d29c';q.fillRect(0,0,w,h);const r=R(5);for(let i=0;i<2600;i++){q.fillStyle=r()<.5?'rgba(170,130,80,.16)':'rgba(255,250,230,.22)';q.fillRect(r()*w,r()*h,2+r()*4,2+r()*4)}},40,6);
const areia=new THREE.Mesh(new THREE.PlaneGeometry(700,62),TS('#ffffff',{map:areiaT}));areia.rotation.x=-Math.PI/2;areia.position.set(0,.18,26);praia.add(areia);
const molhada=new THREE.Mesh(new THREE.PlaneGeometry(700,6),TS('#b89a64',{roughness:.3}));molhada.rotation.x=-Math.PI/2;molhada.position.set(0,.19,-2);praia.add(molhada);
const calc=new THREE.Mesh(new THREE.PlaneGeometry(700,400),TS('#b9b2a6'));calc.rotation.x=-Math.PI/2;calc.position.set(0,.2,257);praia.add(calc);
const rua=new THREE.Mesh(new THREE.PlaneGeometry(14,400),TS('#55525a'));rua.rotation.x=-Math.PI/2;rua.position.set(0,.22,257);praia.add(rua);
for(let z=62;z<450;z+=8){const f=new THREE.Mesh(new THREE.PlaneGeometry(.4,3),BM('#f2e9c8'));f.rotation.x=-Math.PI/2;f.position.set(0,.24,z);praia.add(f)}
const cid=cidadeBlocos(praia,{n:150,raio:110,seed:9,rua:10});cid.position.z=175;
/* o prédio mais alto (110 m) */
const torre=new THREE.Group();torre.position.set(20,0,72);praia.add(torre);
{const t=_janelas('#d8d2c4',77);t.repeat.set(3,14);torre.add(mesh(new THREE.BoxGeometry(14,110,14),TS('#ffffff',{map:t}),[0,55,0]));
  torre.add(mesh(new THREE.BoxGeometry(14.8,1.2,14.8),TS('#9a948a'),[0,110.6,0]));
  for(const[x,z,w,d]of[[0,7,14.8,.6],[0,-7,14.8,.6],[7,0,.6,14.8],[-7,0,.6,14.8]])torre.add(mesh(new THREE.BoxGeometry(w,1.4,d),TS('#8a847a'),[x,111.9,z]));
  torre.add(mesh(new THREE.BoxGeometry(3,2.6,3),TS('#c8c2b4'),[3.5,112.5,3]));torre.add(mesh(new THREE.CylinderGeometry(.12,.12,10,6),TS('#555'),[-4,116,-4]));
  torre.add(mesh(SPH(.5,10),BM('#ff3a2a'),[-4,121,-4]))}
/* coqueiros, guarda-sóis, posto de salva-vidas */
{const r=R(12);for(let x=-140;x<=140;x+=11){if(Math.abs(x)<9)continue;praia.add(palm(x+r()*4,44+r()*8,2.0+r()*.8,(r()-.5)*.9))}
  const cores=['#e5483b','#ffd23f','#3f7fd6','#ff8a2b','#3fa04a'];
  for(let i=0;i<14;i++){const x=-70+i*10.5+r()*3,z=14+r()*16;const g=new THREE.Group();g.position.set(x,0,z);praia.add(g);
    g.add(mesh(new THREE.CylinderGeometry(.06,.06,2.6,6),TS('#eeeeee'),[0,1.3,0]));const c=mesh(new THREE.ConeGeometry(1.8,.8,10),TS(cores[i%5]),[0,2.7,0]);g.add(c);
    g.add(mesh(new THREE.BoxGeometry(1.8,.2,.9),TS(cores[(i+2)%5]),[1.6,.35,.6]))}
  const posto=new THREE.Group();posto.position.set(-14,0,10);praia.add(posto);for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1]])posto.add(mesh(new THREE.CylinderGeometry(.1,.1,3,6),TS('#f2f2f2'),[x,1.5,z]));
  posto.add(mesh(new THREE.BoxGeometry(2.8,1.8,2.8),TS('#e5483b'),[0,3.9,0]));posto.add(mesh(new THREE.BoxGeometry(3.4,.3,3.4),TS('#ffffff'),[0,4.95,0]))}
/* paredão do tsunami (perfil com crista curvada pra frente) */
function paredao(o={}){const{larg=760,seg=200,nU=44}=o;const g=new THREE.Group();praia.add(g);
  const geo=new THREE.PlaneGeometry(larg,1,seg,nU);const p=geo.attributes.position;const b=p.array.slice();
  const pts=[[-3.2,0],[-1.6,.42],[-.7,.82],[-.2,.98],[.12,1.0],[.34,.9],[.36,.74],[.22,.6],[.12,.4],[.06,.18],[.04,0]].map(([z,y])=>new THREE.Vector3(0,y,z));
  const curva=new THREE.CatmullRomCurve3(pts);const prof=[];for(let j=0;j<=nU;j++){prof.push(curva.getPoint(j/nU))}
  const cols=new Float32Array(p.count*3);const cA=new THREE.Color('#0a3f5e'),cB=new THREE.Color('#1c8fae'),cC=new THREE.Color('#7fe0e6'),cE=new THREE.Color('#f4fbff');
  for(let i=0;i<p.count;i++){const j=Math.round((.5-b[i*3+1])*nU);const q=prof[j];const u=j/nU;let c;
    if(u>.36&&u<.62)c=cC.clone().lerp(cE,Math.sin(Math.PI*(u-.36)/.26));else c=cA.clone().lerp(cB,cl(q.y*1.3)).lerp(cC,cl((q.y-.6)*1.5));cols.set([c.r,c.g,c.b],i*3)}
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.22,metalness:.05,side:THREE.DoubleSide}));m.castShadow=true;g.add(m);
  const crista=fumaca(g,{n:80,cor:'#f4fbff',raio:larg/2,subida:1,tam:10,vel:.55,seed:4});crista.scale.set(1,.35,.04);
  const base=fumaca(g,{n:60,cor:'#e8f6fa',raio:larg/2,subida:.6,tam:8,vel:.7,seed:6});base.scale.set(1,.3,.04);
  g.update=(H,zf,s)=>{for(let i=0;i<p.count;i++){const x=b[i*3];const j=Math.round((.5-b[i*3+1])*nU);const q=prof[j];const w=1+.06*Math.sin(x*.03+s*1.3)+.03*Math.sin(x*.11-s*2);
      p.array[i*3+1]=q.y*H*w;p.array[i*3+2]=zf+q.z*H+Math.sin(x*.05+s*2)*H*.015}p.needsUpdate=true;geo.computeVertexNormals();
    crista.position.set(0,H*.97,zf+H*.25);crista.scale.set(1,.35*H/30,.04);crista.update(s);base.position.set(0,0,zf+H*.08);base.scale.set(1,.3*Math.max(.3,H/40),.04);base.update(s)};
  g.update(10,-100,0);return g}
const tsu=paredao();
const ondinha=paredao({larg:500,seg:120,nU:30});
const enchente=agua(praia,{tam:700,cor:'#1d6f8c',seg:80});enchente.position.z=200;
const spray=fumaca(praia,{x:20,y:0,z:62,n:50,cor:'#eef8fb',raio:26,subida:4,tam:22,vel:.5,seed:13});
const metC=meteoroCeu(praia);
const nuvens=[];{const r=R(31);for(let i=0;i<10;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#ffffff',transparent:true,opacity:.75,depthWrite:false,fog:false}));
  sp.position.set(-400+r()*800,120+r()*120,-500-r()*200);const z=120+r()*160;sp.scale.set(z,z*.35,1);praia.add(sp);nuvens.push(sp)}}
const T3=turboScene(praia,{sol:[-60,90,40],area:90,nevoa:'#d8e6ee',densidade:.0035});
const cam=new THREE.PerspectiveCamera(44,W/H,.1,2500);
function P3(o={}){praia.background=CEU[o.ceu||'dia'];praia.fog.color.set(o.ceu==='tensao'?'#a8b4bc':o.ceu==='fim'?'#e8a880':'#d8e6ee');
  praia.fog.density=o.dens||.0035;T3.sol.color.set(o.ceu==='fim'?'#ffb070':o.ceu==='tensao'?'#e8eef4':'#fff1dc');T3.sol.intensity=o.ceu==='tensao'?1.8:2.5;
  tsu.visible=!!o.tsu;ondinha.visible=!!o.ondinha;enchente.visible=!!o.enchente;spray.visible=!!o.spray;metC.visible=!!o.met}
function camSet(p,l,fov=44){cam.position.set(...p);cam.lookAt(...l);cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function noChao(x,z,sc0=.64,y=0){return marcusNoChao([x,y,z],cam,sc0,10)}

/* ================= OCEANO ABERTO (impacto) — 1 unidade = 100 m ================= */
const alto=new THREE.Scene();alto.background=skyTex([[0,'#163f86'],[.55,'#6ea8e0'],[1,'#dcecf6']]);
const oc=agua(alto,{tam:5000,cor:'#16668f',seg:170});
{const r=R(44);for(let i=0;i<26;i++){const sp=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#ffffff',transparent:true,opacity:.8,depthWrite:false}));
  sp.position.set(-2000+r()*4000,60+r()*90,-2400+r()*3600);const z=200+r()*260;sp.scale.set(z,z*.3,1);alto.add(sp)}}
const astGeo=new THREE.IcosahedronGeometry(1,4);{const p=astGeo.attributes.position,n=_noise2(19);const v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();
  const k=.8+.4*n(v.x*2+3,v.y*2+v.z*1.3+3,4);v.multiplyScalar(k);p.setXYZ(i,v.x,v.y,v.z)}astGeo.computeVertexNormals()}
const met=new THREE.Group();alto.add(met);const rocha=new THREE.Mesh(astGeo,new THREE.MeshStandardMaterial({color:'#6a5a50',roughness:.95,flatShading:true,emissive:'#ff5a1a',emissiveIntensity:.35}));rocha.scale.setScalar(5);met.add(rocha);
const fogo=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#ffb050',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));fogo.scale.set(40,40,1);met.add(fogo);
const cauda=[];for(let i=0;i<3;i++){const c=new THREE.Mesh(new THREE.ConeGeometry(7+i*5,260+i*80,20,1,true),new THREE.MeshBasicMaterial({color:i?'#ff8a30':'#fff0c0',transparent:true,opacity:.5-i*.13,blending:THREE.AdditiveBlending,depthWrite:false,side:THREE.DoubleSide,fog:false}));
  c.geometry.translate(0,-(130+i*40),0);met.add(c);cauda.push(c)}
const fumRastro=fumaca(alto,{x:0,y:0,z:0,n:40,cor:'#8a8078',raio:10,subida:0,tam:40,vel:.3,seed:3});
const IMP=new THREE.Vector3(0,0,0);const DIRM=new THREE.Vector3(.55,1,-.35).normalize();
function metPos(k){/* k=1 no impacto */return IMP.clone().add(DIRM.clone().multiplyScalar((1-k)*1600))}
const flash=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#ffffff',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));alto.add(flash);
const coroa=new THREE.Mesh(new THREE.CylinderGeometry(1,1.25,1,64,6,true),new THREE.MeshStandardMaterial({color:'#cfeef6',transparent:true,opacity:.85,side:THREE.DoubleSide,roughness:.4}));coroa.geometry.translate(0,.5,0);alto.add(coroa);
const buraco=new THREE.Mesh(new THREE.CircleGeometry(1,64),new THREE.MeshBasicMaterial({color:'#04202e'}));buraco.rotation.x=-Math.PI/2;buraco.position.y=1.2;alto.add(buraco);
const coluna=fumaca(alto,{x:0,y:0,z:0,n:50,cor:'#f2f6f8',raio:25,subida:35,tam:45,vel:.35,seed:21});
const vapor=fumaca(alto,{x:0,y:0,z:0,n:40,cor:'#c8ccd0',raio:80,subida:8,tam:50,vel:.2,seed:22});
const aneis=[0,1,2,3].map(i=>{const t=new THREE.Mesh(new THREE.TorusGeometry(1,.035,10,180),new THREE.MeshStandardMaterial({color:i%2?'#bfeef4':'#ffffff',roughness:.3,transparent:true,opacity:.9}));t.rotation.x=-Math.PI/2;alto.add(t);return t});
const TA=turboScene(alto,{sol:[-600,900,500],area:900,nevoa:'#cfe2ee',densidade:.00028,sombra:false});
const camA=new THREE.PerspectiveCamera(42,W/H,1,12000);
function camA_(p,l,fov=42){camA.position.set(...p);camA.lookAt(...l);camA.fov=fov;camA.updateProjectionMatrix();camA.updateMatrixWorld()}
function altoSet(s,o){met.visible=!!o.met;fumRastro.visible=!!o.met;flash.visible=!!o.flash;coroa.visible=buraco.visible=coluna.visible=!!o.imp;vapor.visible=!!o.vapor;aneis.forEach(a=>a.visible=!!o.aneis);oc.update(s,0,1.2)}

/* ================= LEGENDAS (tempos da voz, ElevenLabs) ================= */
const VZ=[["E",0,.081],["se",.151,.209],["um",.232,.279],["meteoro",.302,.789],["de",.813,.871],["um",.906,.964],["quilômetro",1.01,1.474],["caísse",1.509,1.881],["no",1.916,1.985],["Atlântico?",2.032,2.67],
["Hoje,",2.995,3.379],["você",3.402,3.622],["é",3.669,3.692],["Marcus,",3.762,4.307],["um",4.377,4.458],["surfista,",4.516,5.364],["esperando",5.538,6.06],["a",6.084,6.107],["onda",6.165,6.351],["perfeita.",6.397,7.117],
["A",7.442,7.5],["600",7.593,8.046],["km",8.092,8.545],["da",8.58,8.673],["praia,",8.742,9.23],["a",9.439,9.497],["rocha",9.555,9.822],["cai",9.88,10.077],["a",10.101,10.124],["17",10.17,10.693],["km",10.728,11.215],["por",11.273,11.389],["segundo.",11.424,12.063],
["Ela",12.388,12.655],["abre",12.713,12.899],["um",12.922,12.968],["buraco",13.003,13.363],["de",13.41,13.456],["19",13.514,13.967],["km",13.99,14.501],["no",14.548,14.617],["mar,",14.675,15.024],["até",15.233,15.477],["o",15.535,15.569],["fundo.",15.628,16.092],
["Ondas",16.371,16.661],["gigantes",16.684,17.195],["saem",17.218,17.532],["em",17.578,17.636],["todas",17.706,18.031],["as",18.089,18.147],["direções.",18.182,19.018],
["Na",19.192,19.319],["praia,",19.378,19.9],["as",20.016,20.155],["primeiras",20.202,20.585],["ondas",20.666,20.91],["chegam",20.945,21.224],["pequenas.",21.27,22.001],["Você",22.117,22.326],["acha",22.396,22.617],["ótimo.",22.744,23.209],
["Mas",23.383,23.534],["elas",23.58,23.766],["crescem.",23.824,24.428],["Vinte",24.579,24.985],["metros.",25.055,25.647],["Cinquenta!",25.821,26.843],["AAAAI!",27.087,28.375],
["Você",28.549,28.793],["larga",28.874,29.142],["a",29.165,29.188],["prancha",29.246,29.687],["e",29.757,29.873],["corre",29.966,30.209],["pra",30.256,30.372],["cidade.",30.407,31.08],
["Duas",31.359,31.66],["horas",31.719,31.904],["depois",31.951,32.299],["do",32.334,32.38],["impacto,",32.415,32.938],["segundo",32.961,33.309],["uma",33.332,33.437],["simulação,",33.483,34.157],["chega",34.191,34.505],["a",34.54,34.563],["maior:",34.621,35.167],
["cem",35.376,35.654],["metros",35.712,36.061],["de",36.084,36.13],["altura!",36.177,36.78],["Você",36.955,37.187],["sobe",37.256,37.489],["no",37.524,37.593],["prédio",37.64,37.918],["mais",37.941,38.139],["alto...",38.255,38.65],
["e",38.893,38.963],["lá",39.021,39.114],["de",39.161,39.207],["cima",39.23,39.52],["vê",39.567,39.66],["sua",39.718,39.88],["prancha",39.938,40.217],["surfando",40.263,40.751],["a",40.774,40.798],["onda",40.856,41.053],["perfeita.",41.099,41.738],
["Sem",41.947,42.121],["você.",42.167,42.725],["Socorro!",42.969,43.793],["E",44.118,44.199],["você:",44.269,44.884],["subia",45.128,45.407],["no",45.441,45.522],["prédio",45.58,45.917],["ou",45.964,46.01],["corria",46.056,46.312],["pro",46.347,46.463],["morro?",46.509,47.078],
["Comenta",47.357,47.74],["aí,",47.763,47.984],["e",48.007,48.123],["segue",48.181,48.425],["pra",48.448,48.553],["ver",48.599,48.704],["o",48.75,48.773],["próximo:",48.808,49.342],["os",49.516,49.621],["Manuscritos",49.667,50.201],["do",50.236,50.294],["Mar",50.352,50.503],["Morto.",50.55,51.223]];
const WORDS=VZ.map(([w,a,b])=>({w:w.toUpperCase(),a,b}));const CHUNKS=[];{let cur=[];WORDS.forEach((o,i)=>{cur.push(i);const fim=/[.?!,:…]$/.test(o.w);const prox=WORDS[i+1];
  if(cur.length===3||fim||!prox||prox.a-o.b>.3){CHUNKS.push(cur);cur=[]}})}
CHUNKS.forEach(ch=>{ch.start=WORDS[ch[0]].a;ch.end=WORDS[ch[ch.length-1]].b});
function captions(s,y){let ch=null;for(let i=0;i<CHUNKS.length;i++){const c=CHUNKS[i],nx=CHUNKS[i+1];const fim=nx?Math.min(c.end+.35,nx.start-.02):c.end+.6;if(s>=c.start-.06&&s<fim)ch=c}if(!ch)return;
  ctx.save();ctx.font=`900 72px ${FONT}`;ctx.textBaseline='middle';ctx.lineJoin='round';const sp=36;const ws=ch.map(i=>WORDS[i]);const wd=ws.map(o=>ctx.measureText(o.w).width);
  const total=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);const sc=Math.min(1,960/total);let x=540-total*sc/2;
  ws.forEach((o,i)=>{const on=s>=o.a-.03&&s<o.b+.05;const k=on?1+.12*Math.sin(Math.PI*cl((s-o.a)/.18)):1;ctx.save();ctx.translate(x+wd[i]*sc/2,y);ctx.scale(sc*k,sc*k);ctx.textAlign='center';
    ctx.strokeStyle='#000';ctx.lineWidth=16;ctx.strokeText(o.w,0,0);ctx.fillStyle=on?'#ffd23f':'#ffffff';ctx.fillText(o.w,0,0);ctx.restore();x+=(wd[i]+sp)*sc});ctx.restore()}

/* ================= CONTADOR ================= */
const VERDE='#5fe08a',AMAR='#ffd23f',LARA='#ffb03a',VERM='#ff5a4a';
function altOnda(s){if(s<19.2)return 1.5;if(s<23.3)return lerp(1.5,4,pr(s,19.2,23.3));if(s<24.6)return lerp(4,20,sst(pr(s,23.4,24.6)));if(s<25.8)return 20;
  if(s<27)return lerp(20,50,sst(pr(s,25.8,26.8)));if(s<31.3)return lerp(50,70,pr(s,27,31.3));if(s<36.8)return lerp(70,100,sst(pr(s,33,36.2)));return 100}
function contador(s){const v=altOnda(s);let st,c;
  if(s<1.4){st='NORMAL';c=VERDE}else if(s<12.3){st='METEORO CAINDO!';c=AMAR}else if(s<16.3){st='IMPACTO A 600 km';c=LARA}else if(s<19.2){st='ONDAS A CAMINHO';c=LARA}
  else if(s<23.3){st='ONDAS CHEGANDO';c=LARA}else if(s<27){st='PERIGO!';c=VERM}else if(s<31.3){st='CORRE!';c=VERM}else if(s<44.1){st='2 h APÓS O IMPACTO';c=VERM}else{st='ONDA MÁXIMA';c=VERM}
  hud(s,{label:'ALTURA DA ONDA NA PRAIA',value:(v<10?fmtNum(v,1):fmtNum(Math.round(v)))+' m',status:st,color:c})}

/* ================= PLANOS ================= */
const DUR=51.252;
const SH=[['A',0,2.9],['B',2.9,7.3],['C',7.3,12.3],['D',12.3,16.3],['E',16.3,19.15],['F',19.15,23.3],['G',23.3,27.0],['H',27.0,31.25],
  ['I',31.25,34.2],['I2',34.2,36.9],['J',36.9,39.5],['J2',39.5,42.9],['K',42.9,44.1],['L',44.1,47.3],['M',47.3,DUR+1]];
function shotAt(s){for(const x of SH)if(s<x[2])return x;return SH[SH.length-1]}
let capY=1780;
const P={};
function metNoCeu(s,k){/* meteoro riscando o céu visto da praia */metC.set([lerp(-160,40,k),lerp(260,120,k),-700],lerp(14,30,k),.75,s)}
P.A=(s,ls,p)=>{P3({met:s>1.3});camSet([lerp(4,1.5,p),lerp(1.6,1.9,p),lerp(14,11.5,p)],[0,lerp(3,3.6,p),-30]);mar.update(s,0,.3);metNoCeu(s,pr(s,1.3,7.3));
  turboBlit(praia,cam,{s,bloom:.3});const m=noChao(1.6,4.5);marcus(m.x,m.y,m.sc,{s,expr:s>1.8?'hmm':'smile',look:-.4,lookY:s>1.8?-1:0,arms:'hang',prancha:true});
  frase('E se um meteoro de 1 km','CAÍSSE NO ATLÂNTICO?',s,0,2.88)};
P.B=(s,ls,p)=>{P3({met:1});camSet([lerp(2,.3,p),1.5,lerp(5.2,4.4,p)],[0,lerp(2.2,2.6,p),-30],36);mar.update(s,0,.3);metNoCeu(s,pr(s,1.3,7.3));
  turboBlit(praia,cam,{s,bloom:.3,blur:6});
  marcus(560,lerp(2330,2290,p),2.1,{s,expr:ls<2.6?'grin':'hmm',look:ls<2.6?.2:-.6,lookY:ls<2.6?0:-1,arms:'hang',prancha:true,shadow:false});
  pill('MARCUS',540,560,pr(ls,.85,1.15),{size:80,bg:'#127c8a',pad:100});pill('SURFISTA',540,700,pr(ls,1.6,1.9),{size:56,bg:'#ffd23f',fg:'#190f26'});
  frase('Hoje, você é','MARCUS',s,2.95,4.5);frase('Esperando a','ONDA PERFEITA',s,5.5,7.28)};
P.C=(s,ls,p)=>{altoSet(s,{met:1});const k=pr(ls,0,5.0);const mp=metPos(lerp(.25,.985,Math.pow(k,1.6)));met.position.copy(mp);
  met.quaternion.setFromUnitVectors(new THREE.Vector3(0,-1,0),DIRM.clone().negate());rocha.rotation.set(s*.6,s*.8,0);fogo.scale.setScalar(40+6*Math.sin(s*30));
  fumRastro.position.copy(mp);fumRastro.update(s);
  camA_([lerp(-700,-560,p),lerp(140,90,p),lerp(900,760,p)],[mp.x*.6,lerp(500,120,sst(p)),mp.z*.6],46);
  turboBlit(alto,camA,{s,bloom:.5,tremor:.1+.3*p,cor:'#ff8a3a',corForca:.05+.06*p});
  const sp=projScr(mp,camA);pill('17 km/s',sp[0]+(sp[0]>700?-170:170),sp[1]+120,pr(ls,2.8,3.1),{size:46,bg:'#c0281b'});
  frase('A 600 km da praia…','17 KM POR SEGUNDO',s,7.35,12.28)};
P.D=(s,ls,p)=>{altoSet(s,{imp:1,flash:ls<1.4,vapor:1});const e=eo(pr(ls,0,2.2));
  flash.position.set(0,40,0);const fz=ls<1.4?2400*Math.sin(Math.PI*pr(ls,0,1.4)):0;flash.scale.set(fz,fz,1);
  coroa.scale.set(lerp(5,95,e),lerp(10,180,Math.sin(Math.PI*.5*pr(ls,0,1.3)))*(1-.35*pr(ls,2,4)),lerp(5,95,e));coroa.material.opacity=.85-.25*pr(ls,2,4);
  buraco.scale.setScalar(lerp(4,90,e));coluna.update(s*.8);coluna.scale.setScalar(.3+.7*e);vapor.update(s);vapor.scale.setScalar(.4+.8*e);
  camA_([lerp(-900,-780,p),lerp(330,380,p),lerp(1000,880,p)],[0,lerp(40,70,p),0],44);
  turboBlit(alto,camA,{s,bloom:.5,tremor:ls<1.6?1.2*(1-ls/1.6)+.15:.15,cor:'#ff6a2a',corForca:.08*(1-p)});
  if(ls>1.4){const a=projScr(new THREE.Vector3(-95,0,0),camA),b=projScr(new THREE.Vector3(95,0,0),camA);const yy=Math.max(a[1],b[1])+80;ctx.save();ctx.globalAlpha=pr(ls,1.4,1.7);
    ctx.strokeStyle='#ffd23f';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(a[0],yy);ctx.lineTo(b[0],yy);ctx.stroke();for(const q of[a,b]){ctx.beginPath();ctx.moveTo(q[0],yy-22);ctx.lineTo(q[0],yy+22);ctx.stroke()}ctx.restore();
    pill('19 km',(a[0]+b[0])/2,yy+70,pr(ls,1.5,1.8),{size:48,bg:'#0f1426'})}
  shout('BUUUM!',540,820,s,12.35,1.1,{size:150,fill:'#ff8a3a'});frase('Um buraco de','19 KM NO MAR',s,12.4,16.28)};
P.E=(s,ls,p)=>{altoSet(s,{imp:1,aneis:1,vapor:1});coroa.scale.set(95,lerp(110,40,p),95);coroa.material.opacity=.5;buraco.scale.setScalar(lerp(90,60,p));coluna.update(s*.8);vapor.update(s);vapor.scale.setScalar(1.2);
  aneis.forEach((a,i)=>{const r=180+((ls*260+i*240)%1100);a.scale.set(r,r,lerp(14,4,r/1300)*(1/.035)*.035*25);a.position.y=2;a.material.opacity=.9*(1-r/1400)});
  camA_([lerp(-300,300,p),lerp(1500,1300,p),lerp(1300,1100,p)],[0,0,-100],46);
  turboBlit(alto,camA,{s,bloom:.4,tremor:.08});
  frase('Ondas gigantes','PRA TODO LADO',s,16.35,19.13)};
P.F=(s,ls,p)=>{P3({ondinha:1});const zf=lerp(-70,-12,mod(ls/2.1,1));ondinha.update(3,zf,s);mar.update(s,0,.35);
  camSet([lerp(-4,-1,p),lerp(1.4,1.8,p),lerp(-2,-4,p)],[0,lerp(1.2,1.6,p),-40],48);turboBlit(praia,cam,{s,bloom:.3,cor:'#2a8fb8',corForca:.06});
  const bob=Math.sin(s*2.4)*.25;const m=noChao(.6,-14,.64,.2+bob);
  marcus(m.x,m.y,m.sc,{s,expr:ls>2.9?'grin':'smile',look:-.3,arms:'out',surfando:true,lean:.08*Math.sin(s*2.4)});
  if(ls>2.9)txt('UHUU!',m.x+160,m.y-560*m.sc,{size:60,sw:12,fill:'#ffd23f',alpha:pr(ls,2.9,3.1)});
  frase('As primeiras ondas','CHEGAM PEQUENAS',s,19.2,22.05);frase('Você acha','ÓTIMO',s,22.1,23.28)};
P.G=(s,ls,p)=>{P3({tsu:1,ceu:'tensao'});const H=altOnda(s);tsu.update(H,lerp(-115,-95,p),s);mar.update(s,0,.5);
  camSet([lerp(6,4,p),lerp(1.7,1.4,p),lerp(16,14,p)],[-2,lerp(10,24,p),-100],46);turboBlit(praia,cam,{s,bloom:.25,tremor:.1+.25*p,cor:'#3a5a8a',corForca:.06});
  const m=noChao(1.2,6);marcus(m.x,m.y,m.sc,{s,expr:ls<1.2?'hmm':'shock',look:-.5,lookY:-1,arms:ls<2.4?'hang':'shock',prancha:true,sweat:ls>1.2?1:0,shake:ls>2.4?.5:0});
  pill(fmtNum(Math.round(H))+' m',540,1330,pr(ls,1.2,1.4),{size:64,bg:'#c0281b'});
  frase('Mas elas','CRESCEM',s,23.35,24.5);frase('Vinte metros…','CINQUENTA!',s,24.55,26.98)};
P.H=(s,ls,p)=>{P3({tsu:1,ceu:'tensao'});const H=altOnda(s);tsu.update(H,lerp(-140,-110,p),s);mar.update(s,0,.6);
  const zM=lerp(8,30,p);camSet([lerp(2.5,1.5,p),2.4,zM+9],[0,lerp(4,10,p),zM-60],50);
  turboBlit(praia,cam,{s,bloom:.25,tremor:ls<1.2?.7:.25*Math.abs(Math.sin(s*5)),cor:'#3a5a8a',corForca:.06});
  const pb=projScr(new THREE.Vector3(-1.6,.25,7),cam);const db=cam.position.distanceTo(new THREE.Vector3(-1.6,0,7));prancha(pb[0],pb[1],6.4/db,Math.PI/2+.2,{sx:.35});
  const m=noChao(lerp(2.0,1.1,p),zM);marcus(m.x,m.y,m.sc,{s,expr:'shock',arms:'run',run:2.6,lean:.05,sweat:1});
  shout('AAAAI!',540,700,s,27.1,1.2,{size:160});frase('Larga a prancha','E CORRE!',s,28.5,31.2)};
P.I=(s,ls,p)=>{P3({tsu:1,ceu:'tensao'});const H=altOnda(s);tsu.update(H,lerp(-40,-5,p),s);mar.update(s,0,.8);
  const zM=lerp(96,104,p);camSet([lerp(1.5,-.5,p),lerp(2.6,3.2,p),zM+15],[0,lerp(18,40,p),-40],52);
  turboBlit(praia,cam,{s,bloom:.25,tremor:.2+.2*p,cor:'#2a4a7a',corForca:.08});
  const m=noChao(0,zM);marcus(m.x,m.y,m.sc,{s,expr:'shock',arms:'run',run:2.8,lean:.06,sweat:1});
  frase('Duas horas depois…','CHEGA A MAIOR',s,31.3,34.18)};
P.I2=(s,ls,p)=>{P3({tsu:1,ceu:'tensao'});const H=altOnda(s);tsu.update(H,lerp(-5,15,p),s);mar.update(s,0,.8);
  camSet([lerp(-4,-2.5,p),1.1,108],[lerp(0,4,p),lerp(45,70,p),0],64);
  turboBlit(praia,cam,{s,bloom:.3,tremor:.45,cor:'#2a4a7a',corForca:.1});
  marcus(lerp(420,470,p),2140,1.75,{s,expr:'shock',look:-.3,lookY:-1,arms:'up',sweat:1,shadow:false,shake:.6});
  shout('100 METROS?!',540,980,s,35.4,1.4,{size:110,fill:'#ffffff'});frase('Cem metros','DE ALTURA!',s,34.25,36.88)};
P.J=(s,ls,p)=>{P3({tsu:1,ceu:'tensao'});tsu.update(100,lerp(18,26,p),s);mar.update(s,0,.8);const a=lerp(-.6,.5,sst(p));
  camSet([20+Math.sin(a)*22,lerp(122,118,p),72+Math.cos(a)*22],[20,110,72],50);turboBlit(praia,cam,{s,bloom:.3,cor:'#2a4a7a',corForca:.06});
  const m=noChao(lerp(16,19,p),lerp(74,72,p),.64,111.2);marcus(m.x,m.y,m.sc,{s,expr:ls<1.8?'pant':'hmm',look:-.6,arms:ls<1.8?'run':'hang',run:ls<1.8?2.2:0,sweat:1});
  frase('Sobe no prédio','MAIS ALTO…',s,36.95,39.48)};
P.J2=(s,ls,p)=>{P3({tsu:1,ceu:'tensao',dens:.0015});const zf=lerp(26,46,p);tsu.update(100,zf,s);mar.update(s,0,.8);
  camSet([lerp(27,25,p),124,lerp(86,84,p)],[lerp(6,2,p),97,lerp(14,24,p)],52);turboBlit(praia,cam,{s,bloom:.3,tremor:.12,cor:'#2a4a7a',corForca:.06});
  const cr=[lerp(560,880,p),790+18*Math.sin(s*3)];
  prancha(cr[0],cr[1]-30,.5,Math.PI/2-.25+.15*Math.sin(s*3));
  if(ls>.6){ctx.save();ctx.globalAlpha=pr(ls,.6,.9);ctx.strokeStyle='#ffd23f';ctx.lineWidth=9;ctx.setLineDash([24,14]);ctx.lineDashOffset=-s*60;ctx.beginPath();ctx.arc(cr[0],cr[1]-30,110,0,TAU);ctx.stroke();ctx.restore()}
  const m={x:250,y:2080,sc:1.45};marcus(m.x,m.y,m.sc,{s,expr:ls<2.4?'shock':'sad',look:.9,lookY:-.2,arms:ls<2.4?'point':'hang',sweat:1,shadow:false});
  frase('Sua prancha surfando','A ONDA PERFEITA',s,39.55,41.9);frase('Sem','VOCÊ.',s,41.95,42.88)};
P.K=(s,ls,p)=>{P3({tsu:1,enchente:1,spray:1,ceu:'tensao',dens:.0012});tsu.update(100,lerp(46,56,p),s);mar.update(s,0,.8);enchente.update(s,lerp(10,40,p),1.2);spray.update(s);spray.scale.setScalar(1+p);
  camSet([30,lerp(116,117,p),88],[18,lerp(100,95,p),60],56);turboBlit(praia,cam,{s,bloom:.35,tremor:.9,cor:'#2a6a9a',corForca:.1});
  const m=noChao(22,74,.64,111.2);marcus(m.x,m.y,m.sc*1.1,{s,expr:'shock',arms:'up',sweat:1,shake:.8});
  shout('SOCORRO!',540,760,s,42.95,1.15,{size:150})};
P.L=(s,ls,p)=>{P3({enchente:1,spray:1,ceu:'tensao',dens:.0012});enchente.update(s,lerp(40,48,p),1.0);mar.update(s,0,.8);spray.update(s);spray.scale.setScalar(2-p);
  const a=lerp(.9,.4,sst(p));camSet([20+Math.sin(a)*70,lerp(150,140,p),72+Math.cos(a)*70],[18,100,60],48);turboBlit(praia,cam,{s,bloom:.3});
  const m=noChao(20,72,.64,111.2);marcus(m.x,m.y,m.sc,{s,expr:'pant',look:.3,arms:'hips',sweat:1});
  escolha('Subia no prédio','ou corria pro morro?',s,44.1,'MANUSCRITOS DO MAR MORTO')};
P.M=(s,ls,p)=>{P3({enchente:1,ceu:'fim',dens:.0012});enchente.update(s,lerp(48,44,p),.6);mar.update(s,0,.6);
  camSet([lerp(25,23,p),lerp(114,113.5,p),lerp(81,79,p)],[19,112.4,72],46);turboBlit(praia,cam,{s,bloom:.35,cor:'#ff9a5a',corForca:.08});
  const m=noChao(19,72.5,.64,111.2);marcus(m.x,m.y,m.sc,{s,expr:'grin',look:-.1,arms:'wave'});
  escolha('Subia no prédio','ou corria pro morro?',s,44.1,'MANUSCRITOS DO MAR MORTO')};
window.renderFrame=(f,q)=>{const s=f/FPS;const sh=shotAt(s);const ls=s-sh[1],p=cl(ls/(sh[2]-sh[1]));capY=1780;
  ctx.clearRect(0,0,W,H);P[sh[0]](s,ls,p);
  captions(s,s>=44.1?1850:capY);
  contador(s);
  if(sh[1]>0&&ls<.1){ctx.fillStyle=`rgba(255,255,255,${.45*(1-ls/.1)})`;ctx.fillRect(0,0,W,H)}
  return main.toDataURL('image/jpeg',q||.92)};
/* CAPA: quadro limpo + título */
window.renderCover=()=>{const s=35.0;ctx.clearRect(0,0,W,H);P3({tsu:1,ceu:'tensao'});tsu.update(100,-95,s);mar.update(s,0,.8);
  camSet([2,2.2,46],[0,40,-60],68);turboBlit(praia,cam,{s,bloom:.3,grao:0,cor:'#2a4a7a',corForca:.06});
  const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'rgba(10,20,40,.65)');g.addColorStop(1,'rgba(10,20,40,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,900);
  marcus(560,1660,.95,{s:1.3,expr:'shock',look:-.5,lookY:-1,arms:'shock',prancha:true,sweat:1});
  pill('E SE…?',540,320,1,{size:70,bg:'#e5483b',pad:90});
  txt('UM METEORO NO',540,470,{size:100,sw:24});txt('ATLÂNTICO?',540,600,{size:130,sw:26,fill:'#ffd23f'});
  hud(s,{label:'ALTURA DA ONDA NA PRAIA',value:'100 m',status:'ONDA MÁXIMA',color:VERM,y:800});
  return main.toDataURL('image/jpeg',.95)};
window.ready=true;
</script></body></html>
