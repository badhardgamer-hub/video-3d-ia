/* ===== Vídeo: E se o asteroide que matou os dinossauros errasse a Terra? — Marcus paleontólogo =====
   Montar: cat base.js extras.js turbo.js temas/dinossauros.js > web/index.html
   Fatos: impacto há 66 milhões de anos, rocha "do tamanho de uma cidade" a até 72.000 km/h (Imperial College);
          T. rex adulto ~7 t e ~20 km/h no máximo (Sellers et al. 2017, National Geographic). Resto = imaginação. */
const PALEO={safari:true,shirt:'#c9b27a',pants:'#6f5f45'};
function sanduiche(x,y,sc,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.lineJoin='round';ctx.strokeStyle=INK;ctx.lineWidth=7;
  ctx.fillStyle='#e9b866';rr(-70,8,140,34,14);ctx.fill();ctx.stroke();
  ctx.fillStyle='#f08aa0';rr(-74,-6,148,18,8);ctx.fill();ctx.stroke();
  ctx.fillStyle='#e5483b';rr(-60,-16,50,14,6);ctx.fill();ctx.stroke();
  ctx.fillStyle='#5fc04a';ctx.beginPath();ctx.moveTo(-78,-14);for(let i=0;i<=8;i++)ctx.lineTo(-78+i*19.5,-14+(i%2?10:-4));ctx.lineTo(78,-26);ctx.lineTo(-78,-26);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#f0c070';ctx.beginPath();ctx.moveTo(-72,-26);ctx.quadraticCurveTo(0,-80,72,-26);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle='#fff3d0';for(const[a,b]of[[-30,-44],[0,-50],[28,-42]]){ctx.beginPath();ctx.ellipse(a,b,6,3,0,0,TAU);ctx.fill()}ctx.restore()}
function pincel(x,y,sc,rot){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.fillStyle='#b07a40';rr(-9,-110,18,90,6);ctx.fill();ctx.stroke();
  ctx.fillStyle='#cfd3da';rr(-14,-30,28,22,4);ctx.fill();ctx.stroke();ctx.fillStyle='#f2e2b0';ctx.beginPath();ctx.moveTo(-16,-8);ctx.lineTo(16,-8);ctx.lineTo(20,40);ctx.lineTo(-20,40);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
function maoDir(x,y,sc,o){const h=armHand(o.arms||'hang',1,o.s||0);const bob=o.run?Math.abs(Math.sin((o.s||0)*o.run*TAU))*22*sc:0;const L=o.lean||0;
  const hx=h[0]*sc*(o.sx||1),hy=h[1]*sc*(o.sy||1);return[x+hx*Math.cos(L)-hy*Math.sin(L),y-bob+hx*Math.sin(L)+hy*Math.cos(L)]}
function marcus(x,y,sc,o){const oo=Object.assign({},PALEO,o);bean(x,y,sc,oo);const[hx,hy]=maoDir(x,y,sc,oo);
  if(o.lanche)sanduiche(hx+10*sc,hy-30*sc,sc*1.05,-.15+(o.arms==='fan'?.1*Math.sin(o.s*17):0));
  if(o.pincel)pincel(hx,hy,sc*1.1,.5+.35*Math.sin(o.s*12));return[hx,hy]}
function bichinho(x,y,sc,s){ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.lineJoin='round';
  ctx.strokeStyle='#8a5a3a';ctx.lineWidth=8;ctx.beginPath();ctx.moveTo(-50,-20);ctx.quadraticCurveTo(-110,-30+10*Math.sin(s*9),-120,-80);ctx.stroke();
  ctx.strokeStyle=INK;ctx.lineWidth=6;ctx.fillStyle='#a8744a';ctx.beginPath();ctx.ellipse(0,-35,58,40,0,0,TAU);ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.arc(45,-62,30,0,TAU);ctx.fill();ctx.stroke();for(const e of[[30,-92],[58,-90]]){ctx.beginPath();ctx.arc(e[0],e[1],13,0,TAU);ctx.fill();ctx.stroke()}
  ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(55,-66,10,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle=INK;ctx.beginPath();ctx.arc(58,-66,5,0,TAU);ctx.fill();
  ctx.fillStyle='#ff8aa0';ctx.beginPath();ctx.arc(76,-58,6,0,TAU);ctx.fill();ctx.restore()}
function mira(x,y,r,s,a=1){ctx.save();ctx.globalAlpha=a;ctx.translate(x,y);ctx.rotate(s*1.5);ctx.strokeStyle='#ff4a3a';ctx.lineWidth=7;ctx.beginPath();ctx.arc(0,0,r,0,TAU);ctx.stroke();
  for(let i=0;i<4;i++){ctx.rotate(Math.PI/2);ctx.beginPath();ctx.moveTo(r-18,0);ctx.lineTo(r+22,0);ctx.stroke()}ctx.restore()}
function farelos(x,y,s,t0){const ls=s-t0;if(ls<0||ls>1.2)return;const r=R(77);for(let i=0;i<16;i++){const a=r()*TAU,v=200+r()*300;ctx.fillStyle=i%3?'#e9b866':'#5fc04a';ctx.strokeStyle=INK;ctx.lineWidth=3;
  const px=x+Math.cos(a)*v*ls,py=y+Math.sin(a)*v*ls*.6+700*ls*ls;ctx.globalAlpha=cl(1-ls/1.2);ctx.beginPath();ctx.arc(px,py,8+r()*8,0,TAU);ctx.fill();ctx.stroke()}ctx.globalAlpha=1}
function texCanvas(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}

/* ================= MUNDO 3D (escavação + selva) ================= */
const mundo=new THREE.Scene();
const CEU={dia:skyTex([[0,'#3f86d0'],[.6,'#9fd0f0'],[1,'#f5dcb4']]),selva:skyTex([[0,'#4f8fc8'],[.55,'#a8d4c8'],[1,'#e6eccc']]),
  tarde:skyTex([[0,'#2c2f72'],[.45,'#b8607a'],[.78,'#ff9a5a'],[1,'#ffd690']])};
const GR={dig:new THREE.Group(),selva:new THREE.Group()};mundo.add(GR.dig);mundo.add(GR.selva);
/* --- escavação (badlands) --- */
const chaoT=texCanvas(512,512,(q,w,h)=>{q.fillStyle='#c99668';q.fillRect(0,0,w,h);const r=R(5);for(let i=0;i<2500;i++){q.fillStyle=r()<.5?'rgba(120,80,50,.18)':'rgba(255,230,190,.18)';q.fillRect(r()*w,r()*h,2+r()*5,2+r()*5)}},60,60);
const chaoD=new THREE.Mesh(new THREE.PlaneGeometry(600,600),TS('#ffffff',{map:chaoT}));chaoD.rotation.x=-Math.PI/2;GR.dig.add(chaoD);
const faixaT=texCanvas(64,256,(q,w,h)=>{const cs=['#b8684a','#d89a6a','#e8c08a','#a85a40','#c98058','#f0d0a0','#b87050'];let y=0,i=0;while(y<h){const hh=10+((i*37)%22);q.fillStyle=cs[i%cs.length];q.fillRect(0,y,w,hh);y+=hh;i++}},1,1);
function mesa(x,z,w,h,d){const t=faixaT.clone();t.needsUpdate=true;t.repeat.set(Math.max(1,w/12),h/30);
  const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),TS('#ffffff',{map:t}));m.position.set(x,h/2-.5,z);GR.dig.add(m);
  const tp=new THREE.Mesh(new THREE.BoxGeometry(w*.9,2,d*.9),TS('#b8684a'));tp.position.set(x,h+.4,z);GR.dig.add(tp);return m}
[[-60,-110,40,26,30],[10,-150,60,34,30],[70,-100,34,22,26],[-110,-60,30,30,40],[110,-40,30,18,40],[-30,-190,70,40,30],[60,-210,50,30,30],[-140,-150,40,36,40]].forEach(a=>mesa(...a));
{const r=R(8);const geo=new THREE.DodecahedronGeometry(1,0);const im=new THREE.InstancedMesh(geo,TS('#a87450',{flatShading:true}),90);const d=new THREE.Object3D();
  for(let i=0;i<90;i++){let x,z;do{x=r()*120-60;z=r()*100-80}while(Math.abs(x)<9&&z>-12);d.position.set(x,0,z);d.scale.set(.3+r()*1.4,.2+r()*.8,.3+r()*1.2);d.rotation.set(r(),r()*6,r());d.updateMatrix();im.setMatrixAt(i,d.matrix)}GR.dig.add(im)}
/* cova + ossos */
const cova=new THREE.Mesh(new THREE.BoxGeometry(7,.12,4.5),TS('#8a6040'));cova.position.set(0,.04,-2);GR.dig.add(cova);
for(let i=0;i<=7;i++){GR.dig.add(mesh(new THREE.BoxGeometry(.04,.04,4.5),BM('#ffffff'),[-3.5+i,.16,-2]))}for(let j=0;j<=4;j++){GR.dig.add(mesh(new THREE.BoxGeometry(7,.04,.04),BM('#ffffff'),[0,.16,-4.25+j*1.125]))}
for(const[x,z]of[[-3.5,.25],[3.5,.25],[-3.5,-4.25],[3.5,-4.25]])GR.dig.add(mesh(new THREE.BoxGeometry(.1,.6,.1),TS('#8a5a2b'),[x,.3,z]));
const OSSO=TS('#efe2c4');const ossos=new THREE.Group();ossos.position.set(0,.12,-2);GR.dig.add(ossos);
ossos.add(mesh(new THREE.BoxGeometry(.7,.35,1.3),OSSO,[2.3,.12,.2]));ossos.add(mesh(new THREE.BoxGeometry(.6,.18,1.1),OSSO,[2.3,.0,.3]));
for(let i=0;i<14;i++){ossos.add(mesh(SPH(.16,10),OSSO,[1.6-i*.33,.08,Math.sin(i*.5)*.2]))}
for(let i=0;i<7;i++){const rb=new THREE.Mesh(new THREE.TorusGeometry(.55,.06,6,14,Math.PI),OSSO);rb.rotation.x=-Math.PI/2;rb.position.set(1.0-i*.32,.06,0);rb.rotation.z=Math.PI/2;ossos.add(rb)}
for(const sd of[-1,1]){const fe=mesh(new THREE.CylinderGeometry(.11,.11,1.4,8),OSSO,[-1.4,.08,sd*.9]);fe.rotation.z=Math.PI/2;fe.rotation.y=sd*.5;ossos.add(fe)}
/* barraca, caixas, pá */
const barr=mesh(new THREE.ConeGeometry(2.4,2.8,4),TS('#d8c08a'),[7,1.4,-7]);barr.rotation.y=.6;GR.dig.add(barr);
[[5,0,-3,.9],[5.8,0,-2.4,.7],[-5.5,0,-4,.8]].forEach(([x,y,z,s])=>GR.dig.add(mesh(new THREE.BoxGeometry(s,s*.7,s),TS('#a8743c'),[x,s*.35,z])));
const guarda=new THREE.Group();guarda.position.set(-6,0,-5);GR.dig.add(guarda);guarda.add(mesh(new THREE.CylinderGeometry(.06,.06,4,6),TS('#5a4a3a'),[0,2,0]));
const lona=mesh(new THREE.BoxGeometry(2.2,.05,1.6),TS('#e5483b'),[.9,3.9,0]);guarda.add(lona);
/* pedra do esconderijo */
const pedra=mesh(new THREE.DodecahedronGeometry(1.9,1),TS('#9a6a48',{flatShading:true}),[-9,1.2,6]);pedra.scale.set(1.5,1.0,1.1);GR.dig.add(pedra);
/* pegada fresca (3 dedos) */
const pegada=new THREE.Group();pegada.position.set(4,0.02,5);pegada.rotation.y=.4;GR.dig.add(pegada);
{const PM=TS('#5e3e26');const heel=mesh(SPH(1,16),PM,[0,0,0]);heel.scale.set(.42,.04,.5);pegada.add(heel);
  [[-.55,1.0,-.35],[0,1.25,0],[.55,1.0,.35]].forEach(([x,z,a])=>{const t=mesh(SPH(1,14),PM,[x,0,z]);t.scale.set(.2,.04,.75);t.rotation.y=a;pegada.add(t)});
  const rim=new THREE.Mesh(new THREE.TorusGeometry(1.25,.08,6,24),TS('#b88a5e'));rim.rotation.x=-Math.PI/2;rim.scale.set(.85,1.25,1);rim.position.set(0,0,.55);pegada.add(rim)}
const poeiraD=poeira(mundo,{n:350,area:30,alt:10,cor:'#f6e2c0',tam:.07,vento:[.8,-.2,0]});
const fumD=fumaca(GR.dig,{x:-4,y:0,z:-14,n:30,cor:'#d8b890',raio:3,subida:1.2,tam:5,vel:.6,seed:8});

/* --- selva do Cretáceo --- */
const chaoS=new THREE.Mesh(new THREE.PlaneGeometry(600,600),TS('#587d36'));chaoS.rotation.x=-Math.PI/2;GR.selva.add(chaoS);
function conifera(g,x,z,s){const t=new THREE.Group();t.position.set(x,0,z);t.scale.setScalar(s);g.add(t);t.add(mesh(new THREE.CylinderGeometry(.25,.35,3,8),TS('#6b4423'),[0,1.5,0]));
  [[2.2,3.2,2.6],[1.7,2.8,4.4],[1.2,2.4,6]].forEach(([r,h,y])=>t.add(mesh(new THREE.ConeGeometry(r,h,9),TS('#2f6a34'),[0,y,0])));return t}
{const r=R(14);for(let i=0;i<70;i++){let x,z;do{x=r()*200-100;z=-15-r()*150}while(Math.abs(x)<10&&z>-40);conifera(GR.selva,x,z,1.4+r()*1.6)}
  for(let i=0;i<14;i++){const x=(r()<.5?-1:1)*(8+r()*25),z=4-r()*40;GR.selva.add(palm(x,z,1.6+r(),(r()-.5)))}
  const fg=new THREE.ConeGeometry(.5,1.4,5);fg.translate(0,.5,0);const im=new THREE.InstancedMesh(fg,TS('#3f8a3a'),260);const d=new THREE.Object3D();
  for(let i=0;i<260;i++){d.position.set(r()*80-40,0,10-r()*70);d.rotation.set((r()-.5)*.8,r()*6,(r()-.5)*.8);d.scale.set(1+r(),.6+r()*.9,1+r());d.updateMatrix();im.setMatrixAt(i,d.matrix)}GR.selva.add(im)}
const vulcao=mesh(new THREE.ConeGeometry(40,46,10),TS('#6e5a4a',{flatShading:true}),[-40,22,-190]);GR.selva.add(vulcao);
const fumV=fumaca(GR.selva,{x:-40,y:44,z:-190,n:40,cor:'#77707a',raio:5,subida:10,tam:16,vel:.12,seed:2});
/* saurópode (pescoço longo) */
function sauropode(col='#7d8a68'){const g=new THREE.Group();const M=TS(col),Mb=TS(mc(col,'#ffffff',.18));
  const corpo=mesh(SPH(1,24),M,[0,6.2,0]);corpo.scale.set(2.3,2.1,4.2);g.add(corpo);
  const pern=[];for(const[x,z]of[[1.3,2.4],[-1.3,2.4],[1.3,-2.4],[-1.3,-2.4]]){const p=new THREE.Group();p.position.set(x,5,z);p.add(mesh(new THREE.CylinderGeometry(.62,.55,5.2,10),M,[0,-2.5,0]));g.add(p);pern.push(p)}
  const pesc=new THREE.Group();pesc.position.set(0,7,3.2);pesc.rotation.x=.75;g.add(pesc);pesc.add(mesh(new THREE.CylinderGeometry(.38,.75,9,12),M,[0,4.5,0]));
  const cab=mesh(SPH(.7,14),Mb,[0,9.2,.3]);cab.scale.set(.8,.7,1.3);pesc.add(cab);
  const cauda=new THREE.Group();cauda.position.set(0,6.3,-3.6);g.add(cauda);const cc=mesh(new THREE.ConeGeometry(1.1,10,12),M,[0,0,-5]);cc.rotation.x=-Math.PI/2+.2;cauda.add(cc);
  g.update=(s,v=1)=>{const ph=s*v*TAU*.45;pern.forEach((p,i)=>p.rotation.x=Math.sin(ph+(i===0||i===3?0:Math.PI))*.3);pesc.rotation.x=.75+.06*Math.sin(s*1.1);pesc.rotation.y=.12*Math.sin(s*.7);cauda.rotation.y=.25*Math.sin(s*1.3);corpo.position.y=6.2+.12*Math.abs(Math.sin(ph))};return g}
const sauros=[[-30,-55,1,'#7d8a68'],[-10,-70,1.2,'#8a7a62'],[22,-48,.9,'#6f8a70']].map(([x,z,s,c])=>{const g=sauropode(c);g.position.set(x,0,z);g.scale.setScalar(s);g.rotation.y=Math.PI/2;GR.selva.add(g);g.userData.x0=x;return g});
const sauroPerto=sauropode('#7a8664');sauroPerto.rotation.y=Math.PI/2;GR.selva.add(sauroPerto);

/* --- o parente do tiranossauro --- */
function terapode(){const g=new THREE.Group();const M=TS('#556e3a'),Mb=TS('#a8a06a'),Mt=TS('#f4f0e0'),Mk=BM('#1a120c');
  const corpo=new THREE.Group();g.add(corpo);
  const tronco=mesh(SPH(1,24),M,[0,3.9,.3]);tronco.scale.set(1.25,1.35,2.6);tronco.rotation.x=-.12;corpo.add(tronco);
  const barriga=mesh(SPH(1,20),Mb,[0,3.55,.5]);barriga.scale.set(1.05,1.05,2.2);corpo.add(barriga);
  for(let i=0;i<7;i++){corpo.add(mesh(new THREE.ConeGeometry(.18,.5,5),TS('#3e5428'),[0,5.25-i*.03,1.8-i*.6]))}
  const cauda=new THREE.Group();cauda.position.set(0,3.9,-1.6);corpo.add(cauda);const ct=mesh(new THREE.ConeGeometry(1.0,6.4,12),M,[0,.2,-3.1]);ct.rotation.x=-Math.PI/2+.08;cauda.add(ct);
  const pesc=mesh(new THREE.CylinderGeometry(.62,.8,1.8,12),M,[0,4.9,2.4]);pesc.rotation.x=.65;corpo.add(pesc);
  const cab=new THREE.Group();cab.position.set(0,5.5,2.9);corpo.add(cab);
  cab.add(mesh(new THREE.BoxGeometry(1.15,1.1,2.3),M,[0,.25,1.0]));cab.add(mesh(new THREE.BoxGeometry(.95,.5,.6),M,[0,.55,2.0]));
  const boca=mesh(new THREE.BoxGeometry(.85,.08,1.9),BM('#9a2a2a'),[0,-.28,1.05]);cab.add(boca);
  for(const sd of[-1,1]){cab.add(mesh(SPH(.17,10),BM('#ffd23f'),[sd*.58,.55,.55]));cab.add(mesh(SPH(.09,8),Mk,[sd*.66,.55,.6]));
    cab.add(mesh(new THREE.BoxGeometry(.3,.1,.5),TS('#3e5428'),[sd*.5,.82,.5]));
    for(let i=0;i<6;i++){const t=mesh(new THREE.ConeGeometry(.07,.28,5),Mt,[sd*.47,-.42,.35+i*.3]);t.rotation.x=Math.PI;cab.add(t)}}
  const mand=new THREE.Group();mand.position.set(0,-.3,.05);cab.add(mand);mand.add(mesh(new THREE.BoxGeometry(1.0,.36,2.1),Mb,[0,-.18,1.05]));
  for(const sd of[-1,1])for(let i=0;i<5;i++)mand.add(mesh(new THREE.ConeGeometry(.06,.22,5),Mt,[sd*.42,.08,.45+i*.3]));
  const pern=[];for(const sd of[-1,1]){const q=new THREE.Group();q.position.set(sd*.95,3.8,0);g.add(q);q.add(mesh(new THREE.CylinderGeometry(.6,.42,2.1,12),M,[0,-1.0,0]));
    const jo=new THREE.Group();jo.position.set(0,-2.0,0);q.add(jo);jo.add(mesh(new THREE.CylinderGeometry(.36,.28,1.8,10),M,[0,-.85,0]));jo.add(mesh(new THREE.BoxGeometry(.7,.28,1.3),M,[0,-1.72,.45]));pern.push([q,jo,sd])}
  for(const sd of[-1,1]){const b=mesh(new THREE.CylinderGeometry(.12,.09,.8,6),M,[sd*.85,3.9,2.2]);b.rotation.x=1.2;corpo.add(b)}
  g.parts={cab,mand,cauda,corpo};
  g.update=(s,o={})=>{const{anda=0,rugido=0,cabY=0,cabX=0,fareja=0}=o;const ph=s*anda*TAU;
    pern.forEach(([q,jo,sd])=>{q.rotation.x=anda?Math.sin(ph+(sd>0?0:Math.PI))*.55:0;jo.rotation.x=anda?.25+.3*Math.sin(ph+(sd>0?0:Math.PI)-1.2):.05});
    corpo.position.y=anda?.18*Math.abs(Math.sin(ph)):0;cauda.rotation.y=.22*Math.sin(s*1.6)+(anda?.12*Math.sin(ph):0);
    mand.rotation.x=rugido*.75+fareja*.08*Math.abs(Math.sin(s*14));cab.rotation.x=cabX-rugido*.35+fareja*.05*Math.sin(s*16);cab.rotation.y=cabY;cab.position.y=5.5+(rugido?.1*Math.sin(s*40)*rugido:0)};
  g.update(0);return g}
const rex=terapode();mundo.add(rex);
const poeiraPes=fumaca(mundo,{x:0,y:0,z:0,n:22,cor:'#d8b890',raio:2,subida:.8,tam:3.5,vel:.9,seed:12});
/* céu: brilho do asteroide (cena de abertura) */
const brilhoAst=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#fff0c8',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,fog:false}));mundo.add(brilhoAst);
const T3=turboScene(mundo,{sol:[-40,60,30],area:60,nevoa:'#ead6b6',densidade:.0075});
const cam=new THREE.PerspectiveCamera(42,W/H,.1,900);
function M3(v,o={}){GR.dig.visible=v!=='selva';GR.selva.visible=v==='selva';
  mundo.background=CEU[o.ceu||(v==='selva'?'selva':'dia')];
  mundo.fog.color.set(o.nevoa||(v==='selva'?'#c4dcc0':(o.ceu==='tarde'?'#e8a880':'#ead6b6')));mundo.fog.density=o.dens||(v==='selva'?.011:.0075);
  T3.sol.color.set(o.ceu==='tarde'?'#ffb070':'#fff1dc');T3.sol.intensity=o.ceu==='tarde'?2.1:2.6;T3.sol.position.set(...(o.ceu==='tarde'?[-60,22,-40]:[-40,60,30]));
  rex.visible=!!o.rex;brilhoAst.visible=!!o.ast;poeiraPes.visible=!!o.pes;sauroPerto.visible=!!o.sauroPerto}
function camSet(p,l,fov=42){cam.position.set(...p);cam.lookAt(...l);cam.fov=fov;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function noChao(x,z,sc0=.64){return marcusNoChao([x,0,z],cam,sc0,10)}

/* ================= ESPAÇO ================= */
const esp=new THREE.Scene();esp.background=new THREE.Color('#04050d');
(function(){const r=R(2),p=[];for(let i=0;i<1800;i++){const a=r()*TAU,b=Math.acos(2*r()-1),d=80;p.push(d*Math.sin(b)*Math.cos(a),d*Math.sin(b)*Math.sin(a),d*Math.cos(b))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));esp.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.14,fog:false})))})();
const terra=terraReal(1.3);esp.add(terra);esp.add(new THREE.AmbientLight('#203050',.3));const solE=new THREE.DirectionalLight('#fff4e6',3.3);solE.position.set(-6,2,5);esp.add(solE);
const astGeo=new THREE.IcosahedronGeometry(1,4);{const p=astGeo.attributes.position,n=_noise2(19);const v=new THREE.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).normalize();
  const k=.78+.45*n(v.x*2+3,v.y*2+v.z*1.3+3,4);v.multiplyScalar(k);v.x*=1.25;p.setXYZ(i,v.x,v.y,v.z)}astGeo.computeVertexNormals()}
const ast=new THREE.Mesh(astGeo,new THREE.MeshStandardMaterial({color:'#7a6e64',roughness:.95,flatShading:true}));esp.add(ast);
const camE=new THREE.PerspectiveCamera(38,W/H,.01,300);
function espRender(s,o={}){terra.update(s+8,.0);ast.rotation.set(s*.35,s*.5,s*.2);turboBlit(esp,camE,Object.assign({s,bloom:.4,vinheta:.55,grao:.02},o))}

/* ================= LEGENDAS (tempos reais da voz) ================= */
const VZ=[["E",0,.093],["se",.174,.232],["o",.279,.302],["asteroide",.337,.778],["que",.813,.882],["matou",.929,1.196],["os",1.242,1.289],["dinossauros",1.312,1.892],["errasse",1.95,2.252],["a",2.276,2.299],["Terra?",2.368,2.833],
["Hoje,",3.216,3.599],["você",3.622,3.831],["é",3.913,3.936],["Marcus,",4.017,4.528],["um",4.563,4.609],["paleontólogo,",4.656,5.457],["comendo",5.48,5.805],["seu",5.84,5.979],["sanduíche.",6.026,6.78],
["Há",7.105,7.21],["66",7.256,7.918],["milhões",7.976,8.266],["de",8.301,8.371],["anos,",8.406,8.626],["uma",8.661,8.8],["rocha",8.847,9.079],["do",9.114,9.183],["tamanho",9.23,9.52],["de",9.555,9.601],["uma",9.636,9.741],["cidade",9.776,10.147],
["vinha",10.205,10.414],["a",10.472,10.507],["72",10.565,11.401],["mil",11.459,11.575],["km",11.621,12.086],["por",12.144,12.295],["hora.",12.341,12.689],["E...",13.293,13.723],["passou",13.966,14.408],["reto!",14.477,14.965],
["Sem",15.29,15.545],["a",15.569,15.592],["extinção,",15.638,16.451],["os",16.66,16.776],["dinossauros",16.799,17.391],["continuam",17.438,17.833],["mandando",17.879,18.262],["no",18.297,18.367],["planeta.",18.401,19.075],
["Os",19.4,19.551],["mamíferos",19.597,20.039],["talvez",20.085,20.34],["continuassem",20.387,20.944],["pequenos,",21.002,21.664],["e",21.78,21.908],["a",21.954,21.977],["gente",22.024,22.186],["talvez",22.221,22.523],["nem",22.569,22.662],["existisse.",22.697,23.394],
["Mas",23.638,23.789],["digamos",23.812,24.137],["que",24.183,24.253],["você",24.299,24.532],["exista.",24.624,25.182],["Você",25.391,25.611],["procura",25.681,26.029],["fósseis...",26.122,26.923],["e",27.097,27.213],["acha",27.283,27.457],["uma",27.48,27.585],["pegada",27.631,27.968],["fresca.",28.037,28.688],
["AAAAI!",29.291,30.139],["Um",30.29,30.406],["parente",30.452,30.812],["do",30.859,30.917],["tiranossauro,",30.951,31.636],["de",31.66,31.729],["sete",31.787,32.008],["toneladas,",32.054,32.554],["vem",32.577,32.67],["atrás",32.716,32.948],["de",32.972,33.018],["você!",33.064,33.575],
["Você",33.958,34.202],["corre.",34.284,34.841],["Ele",35.166,35.34],["não",35.386,35.503],["é",35.549,35.572],["tão",35.619,35.781],["rápido,",35.828,36.269],["uns",36.443,36.559],["20",36.617,36.803],["km",36.838,37.29],["por",37.349,37.499],["hora,",37.546,37.825],["mas",37.848,37.987],["é",38.057,38.092],["enorme.",38.138,38.765],
["Você",38.974,39.206],["se",39.276,39.322],["esconde",39.345,39.671],["atrás",39.705,39.938],["de",39.961,40.019],["uma",40.042,40.181],["pedra.",40.239,40.727],["Ele",40.843,41.017],["chega",41.052,41.307],["perto,",41.377,41.784],["cheira...",41.818,42.352],["e",42.503,42.619],["come",42.701,42.921],["o",42.945,42.968],["seu",43.003,43.107],["sanduíche.",43.153,43.722],
["Socorro!",43.966,44.779],["E",45.058,45.139],["você:",45.208,45.719],["corria",45.998,46.335],["ou",46.358,46.404],["se",46.451,46.509],["escondia?",46.532,47.229],["Comenta",47.554,47.925],["aí,",47.948,48.204],["e",48.227,48.343],["segue",48.401,48.645],["a",48.668,48.691],["página",48.749,49.098],["pro",49.133,49.249],["próximo",49.284,49.702],["E",49.91,50.027],["se!",50.178,50.712]];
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
function contador(s){
  if(s<13.3){const k=sst(pr(s,0,13.3));const v=lerp(1000000,8000,Math.pow(k,.8));
    const[st,c]=s<3.05?['NORMAL',VERDE]:s<10.2?['APROXIMANDO',AMAR]:['RISCO DE IMPACTO',LARA];
    hud(s,{label:'DISTÂNCIA DO ASTEROIDE',value:fmtNum(Math.round(v/1000)*1000)+' km',status:st,color:c})}
  else if(s<15.25){const v=lerp(8000,90000,eo(pr(s,13.75,15.25)));hud(s,{label:'DISTÂNCIA DO ASTEROIDE',value:fmtNum(Math.round(v/1000)*1000)+' km',status:s<13.75?'RISCO DE IMPACTO':'ERROU! PASSOU RETO',color:s<13.75?LARA:VERDE})}
  else if(s<26.95){const v=66000000*sst(pr(s,15.4,19.2));hud(s,{label:'ANOS SEM EXTINÇÃO',value:fmtNum(Math.round(v/10000)*10000),status:s<23.55?'DINOSSAUROS NO PODER':'HOJE',color:LARA})}
  else{let v,st,c;
    if(s<29.2){v=300;st='PEGADA FRESCA';c=AMAR}
    else if(s<33.8){v=lerp(300,120,sst(pr(s,29.2,33.8)));st='ELE TE VIU';c=LARA}
    else if(s<38.9){v=lerp(120,35,pr(s,33.8,38.9));st='CORRE!';c=LARA}
    else if(s<41.8){v=lerp(35,6,sst(pr(s,38.9,41.8)));st='PERIGO';c=VERM}
    else if(s<45){v=lerp(6,2,sst(pr(s,41.8,43)));st='PERIGO!!!';c=VERM}
    else{v=lerp(2,150,sst(pr(s,45,50)));st='FUGINDO…';c=AMAR}
    hud(s,{label:'DISTÂNCIA DO DINOSSAURO',value:fmtNum(Math.round(v))+' m',status:st,color:c})}}

/* ================= PLANOS ================= */
const DUR=50.756;
const SH=[['A',0,3.05],['B',3.05,6.95],['C',6.95,10.18],['C2',10.18,13.2],['D',13.2,15.25],['E',15.25,19.35],['F',19.35,23.55],['G',23.55,26.95],['H',26.95,29.2],
  ['I',29.2,33.8],['J',33.8,36.35],['J2',36.35,38.9],['K',38.9,41.8],['L',41.8,45.0],['M',45.0,47.5],['N',47.5,DUR+1]];
function shotAt(s){for(const x of SH)if(s<x[2])return x;return SH[SH.length-1]}
let capY=1780;
const P={};
P.A=(s,ls,p)=>{M3('dig',{ast:1});camSet([lerp(5,2,p),lerp(3.6,2.6,p),lerp(12,9,p)],[0,lerp(3.8,3.2,p),-10]);
  brilhoAst.position.set(-14,30,-60);const z=4+p*7+.6*Math.sin(s*20);brilhoAst.scale.set(z,z,1);fumD.update(s);poeiraD.update(s);
  turboBlit(mundo,cam,{s,bloom:.3});const m=noChao(3.2,3.2);marcus(m.x,m.y,m.sc,{s,expr:ls>1.6?'hmm':'smile',look:-.3,lookY:ls>1.6?-1:0,arms:'fan',lanche:true});
  const ap=projScr(brilhoAst.position,cam);mira(ap[0],ap[1],60+10*Math.sin(s*6),s,pr(ls,1.4,1.8));
  frase('E se o asteroide','ERRASSE A TERRA?',s,0,3.04)};
P.B=(s,ls,p)=>{M3('dig',{ast:1});camSet([lerp(2.2,.4,p),1.7,lerp(5.4,4.6,p)],[1,1.6,0],34);brilhoAst.position.set(-14,30,-60);brilhoAst.scale.set(12,12,1);poeiraD.update(s);
  turboBlit(mundo,cam,{s,bloom:.25,blur:6});
  marcus(560,lerp(2330,2290,p),2.1,{s,expr:ls<2.4?'grin':'smile',look:-.2,arms:ls>2.4?'fan':'hang',lanche:true,shadow:false});
  if(ls>2.4&&Math.sin(s*17)>.6)txt('nhac',800,720,{size:54,sw:10,fill:'#ffd23f'});
  pill('MARCUS',540,560,pr(ls,.95,1.25),{size:80,bg:'#8a5a2b',pad:100});pill('PALEONTÓLOGO',540,700,pr(ls,1.6,1.9),{size:56,bg:'#e0b84a',fg:'#190f26'});
  frase('Hoje, você é','MARCUS',s,3.1,4.6)};
P.C=(s,ls,p)=>{capY=1480;const e=sst(p);camE.position.set(lerp(2.6,1.6,e),lerp(.6,.2,e),lerp(9,7,e));camE.lookAt(0,0,0);camE.fov=38;camE.updateProjectionMatrix();
  terra.position.set(-1.2,-1.6,-14);ast.scale.setScalar(.9);ast.position.set(lerp(1.3,.3,e),lerp(1.4,.6,e),lerp(2.4,3.0,e));espRender(s);
  frase('Uma rocha do tamanho','DE UMA CIDADE',s,6.98,10.16)};
P.C2=(s,ls,p)=>{capY=1480;const e=sst(p);camE.position.set(lerp(.4,-.2,e),lerp(.3,.1,e),lerp(7.4,6.2,e));camE.lookAt(0,0,0);camE.fov=38;camE.updateProjectionMatrix();
  terra.position.set(0,-.2,0);ast.scale.setScalar(.06);ast.position.set(lerp(.9,.6,e),lerp(1.6,1.25,e),lerp(-1,.4,e));espRender(s,{cor:'#ff5a3a',corForca:.05*p});
  const ap=projScr(ast.position,camE);mira(ap[0],ap[1],55,s,pr(ls,.1,.4));pill('72.000 km/h',ap[0]-40,ap[1]+115,pr(ls,.4,.7),{size:44,bg:'#c0281b'});
  frase('Indo direto','PARA A TERRA',s,10.2,13.18)};
P.D=(s,ls,p)=>{capY=1480;const e=pr(ls,.5,2.05);camE.position.set(lerp(-.3,-.6,p),.1,lerp(6.2,5.6,p));camE.lookAt(0,0,0);camE.updateProjectionMatrix();terra.position.set(0,-.2,0);
  ast.scale.setScalar(lerp(.06,.5,eo(e)*eo(e)));ast.position.set(lerp(.6,-1.6,e),lerp(1.3,.9,e),lerp(.4,4.0,eo(e)));espRender(s,{tremor:e>.6&&e<.95?.5:0});
  if(ls<.5)mira(...projScr(ast.position,camE),55,s,1);
  frase('E...','PASSOU RETO!',s,13.3,15.23);shout('UFA!',760,1150,s,14.4,.8,{size:110,fill:'#5fe08a'})};
P.E=(s,ls,p)=>{M3('selva');const e=sst(p);camSet([lerp(-12,6,e),lerp(5,7,e),lerp(14,10,e)],[lerp(-14,4,e),6,-50],46);
  sauros.forEach((g,i)=>{g.position.x=g.userData.x0+s*1.2;g.update(s+i)});fumV.update(s);turboBlit(mundo,cam,{s,bloom:.3,cor:'#7fbf6a',corForca:.08});
  frase('Os dinossauros','CONTINUAM NO PODER',s,15.3,19.33)};
P.F=(s,ls,p)=>{M3('selva',{sauroPerto:1});camSet([lerp(-1,1,p),.7,6],[0,lerp(2.6,3.4,p),-4],52);
  sauroPerto.position.set(lerp(-14,8,p),0,-5.5);sauroPerto.update(s,1.3);fumV.update(s);sauros.forEach((g,i)=>{g.position.x=g.userData.x0+s*1.2;g.update(s+i)});
  const pisa=Math.abs(Math.sin(s*1.3*TAU*.45));turboBlit(mundo,cam,{s,bloom:.25,tremor:pisa>.97?.35:.05});
  const m=noChao(-1.2,-1.0,.6);const fl=ls>1.8?(.35+.35*Math.abs(Math.sin(s*23))):1;
  marcus(m.x,m.y,m.sc,{s,expr:ls>1.8?'shock':'hmm',look:.6,lookY:.4,arms:ls>1.8?'out':'hang',alpha:fl,shake:ls>1.8?.6:0});
  bichinho(lerp(700,760,p),1560,1.3,s);
  if(ls>1.8)pill('HUMANOS?',540,1260,pr(ls,1.9,2.2),{size:58,bg:'#c0281b'});
  frase('Mamíferos pequenos…','E A GENTE?',s,19.4,23.53)};
P.G=(s,ls,p)=>{M3('dig');camSet([lerp(-2,1,p),3.0,lerp(7,5.5,p)],[0,0,-2],46);poeiraD.update(s);fumD.update(s);turboBlit(mundo,cam,{s,bloom:.25});
  const m=noChao(-1.2,0.3);marcus(m.x,m.y,m.sc,{s,expr:'smile',look:.4,lookY:.6,arms:'out',pincel:true,lanche:false});
  const b=noChao(2.2,.6);sanduiche(b.x,b.y-10,b.sc*.9,0);
  frase('Digamos que','VOCÊ EXISTA',s,23.6,26.93)};
P.H=(s,ls,p)=>{M3('dig');camSet([lerp(4.6,3.4,p),lerp(5.2,3.6,p),lerp(9.4,8.2,p)],[4,0,5.2],44);poeiraD.update(s);turboBlit(mundo,cam,{s,bloom:.2});
  const m=noChao(2.0,7.4,.62);marcus(m.x,m.y,m.sc,{s,expr:ls>1.0?'shock':'hmm',look:.6,lookY:.9,arms:ls>1.0?'shock':'hang',pincel:ls<=1.0,sweat:ls>1.0?1:0});
  const pg=projScr(new THREE.Vector3(4,0,5.6),cam);if(ls>.4){ctx.save();ctx.globalAlpha=pr(ls,.4,.7);ctx.strokeStyle='#ffd23f';ctx.lineWidth=10;ctx.setLineDash([26,16]);ctx.lineDashOffset=-s*60;ctx.beginPath();ctx.ellipse(pg[0],pg[1],240,170,0,0,TAU);ctx.stroke();ctx.restore()}
  frase('Uma pegada…','FRESCA!',s,27.0,29.18)};
P.I=(s,ls,p)=>{M3('dig',{rex:1,pes:1});const e=sst(p);camSet([lerp(3,1,e),lerp(1.6,1.9,e),lerp(14,12,e)],[0,lerp(4,4.6,e),-6],46);
  rex.position.set(lerp(-5,-1.5,e),0,lerp(-15,-7.5,e));rex.rotation.y=lerp(.6,.25,e);rex.update(s,{anda:ls<.2||ls>1.3?.75:0,rugido:ls<1.3?Math.sin(Math.PI*pr(ls,0,1.3)):0});
  poeiraPes.position.copy(rex.position);poeiraPes.update(s);poeiraD.update(s);
  turboBlit(mundo,cam,{s,bloom:.25,tremor:ls<1.2?.8*(1-ls/1.2):.15*Math.abs(Math.sin(s*5)),cor:'#ff6a3a',corForca:.05});
  const m=noChao(1.2,6.5,.64);marcus(m.x,m.y,m.sc,{s,expr:'shock',look:-.7,lookY:-.6,arms:ls<1.4?'up':'shock',lanche:true,shake:ls<1.2?.8:0,sweat:1});
  shout('AAAAI!',560,640,s,29.25,1.0,{size:150});frase('7 toneladas','ATRÁS DE VOCÊ!',s,30.3,33.78)};
P.J=(s,ls,p)=>{M3('dig',{rex:1,pes:1});const run=(s-33.8)*5.5;camSet([lerp(.6,-.6,p),1.3,6-run],[0,2.6,-6-run],50);
  rex.position.set(Math.sin(s*1.5)*.6,0,-13-run+p*2);rex.rotation.y=0;rex.update(s,{anda:1.6,rugido:.35+.25*Math.sin(s*4)});poeiraPes.position.copy(rex.position);poeiraPes.update(s);poeiraD.update(s);
  turboBlit(mundo,cam,{s,bloom:.25,tremor:.25*Math.abs(Math.sin(s*1.6*TAU)),blur:0});
  const m=noChao(0,1.8-run,.66);marcus(m.x,m.y,m.sc*1.05,{s,expr:'shock',arms:'run',run:2.6,lean:.05,sweat:1,lanche:true});
  frase('Você','CORRE!',s,33.85,36.33)};
P.J2=(s,ls,p)=>{M3('dig',{rex:1,pes:1});const run=(s-36.35)*5.5;const cx=-run;camSet([cx+1.5,1.5,33],[cx+.8,3.0,20],44);
  rex.position.set(cx+5.2-p*1.6,0,19.5);rex.rotation.y=-Math.PI/2;rex.update(s,{anda:1.6,rugido:.3+.3*Math.sin(s*3)});poeiraPes.position.copy(rex.position);poeiraPes.update(s);poeiraD.update(s);
  turboBlit(mundo,cam,{s,bloom:.25,tremor:.25*Math.abs(Math.sin(s*1.6*TAU))});
  const m=noChao(cx-.5,22,.64);ctx.save();ctx.translate(m.x,0);ctx.scale(-1,1);ctx.translate(-m.x,0);marcus(m.x,m.y,m.sc,{s,expr:'shock',arms:'run',run:2.6,lean:.12,sweat:1,lanche:true});ctx.restore();
  pill('~20 km/h',760,1250,pr(ls,.2,.5),{size:52,bg:'#0f1426'});frase('Não é rápido…','MAS É ENORME',s,36.4,38.88)};
P.K=(s,ls,p)=>{M3('dig',{rex:1,pes:1});camSet([lerp(-8.2,-9.4,p),1.5,lerp(13.4,12.2,p)],[-9,2.6,0],48);
  const e=sst(pr(ls,0,2.6));rex.position.set(lerp(-4,-8.4,e),0,lerp(-6,1.2,e));rex.rotation.y=lerp(-.6,.15,e);rex.update(s,{anda:ls<2.4?.6:0,fareja:ls>1.8?1:0,cabX:ls>1.8?.35:0});
  poeiraPes.position.copy(rex.position);poeiraPes.update(s);poeiraD.update(s);turboBlit(mundo,cam,{s,bloom:.2,vinheta:.7,tremor:ls<2.4?.12*Math.abs(Math.sin(s*.6*TAU)):0,cor:'#3a2a5a',corForca:.08});
  const m=noChao(-8.8,8.6,.64);marcus(m.x,m.y,m.sc,{s,expr:'shiver',look:-.3,lookY:-.4,arms:'cover',sy:.86,lanche:true,sweat:1});
  frase('Se esconde','ATRÁS DA PEDRA',s,38.95,41.78)};
P.L=(s,ls,p)=>{M3('dig',{rex:1});camSet([lerp(-5.8,-6.3,p),3.6,lerp(9.6,9.0,p)],[-8,4.4,3.5],40);
  rex.position.set(-8.6,0,1.8);rex.rotation.y=.2;const come=pr(ls,.85,1.25);rex.update(s,{fareja:ls<.8?1:0,cabX:ls<.8?.45:.2+.15*Math.sin(s*9),rugido:ls>1.0&&ls<2.0?.35*Math.abs(Math.sin(s*9)):0});poeiraD.update(s);
  turboBlit(mundo,cam,{s,bloom:.25,blur:ls>.8?3:0,tremor:ls>2.1?.5:0,cor:'#ff3a2a',corForca:.06+.06*pr(ls,2,2.4)});
  const bocaP=projScr(rex.parts.cab.localToWorld(new THREE.Vector3(0,-.2,1.9)),cam);
  const m={x:760,y:2050,sc:1.55};const[hx,hy]=marcus(m.x,m.y,m.sc,{s,expr:ls<1.2?'hmm':'shock',look:-.8,lookY:-.8,arms:ls<1.2?'out':'up',lanche:false,sweat:1,shadow:false,shake:ls>2.1?.6:0});
  if(come<1){const sx=lerp(hx-60,bocaP[0],eo(come)),sy=lerp(hy-40,bocaP[1],eo(come));sanduiche(sx,sy,m.sc*lerp(1.05,.6,come),-come*2)}
  farelos(bocaP[0],bocaP[1],s,42.95);if(ls>1.1&&ls<2.0)txt('NHAC!',300,1000,{size:84,sw:14,fill:'#ffd23f',alpha:pr(ls,1.1,1.25)});
  shout('MEU LANCHE!',540,1120,s,43.0,.95,{size:100,fill:'#ffffff'});shout('SOCORRO!',540,1250,s,43.97,1.0,{size:140});
  frase('Ele cheira…','E COME SEU SANDUÍCHE',s,41.85,43.95)};
P.M=(s,ls,p)=>{M3('dig',{rex:1});camSet([lerp(-2,-6,p),lerp(2.4,3.2,p),lerp(16,14,p)],[-6,2.6,0],46);
  rex.position.set(-9,0,0);rex.rotation.y=.5;rex.update(s,{rugido:.25*Math.abs(Math.sin(s*8)),cabX:.1});poeiraD.update(s);turboBlit(mundo,cam,{s,bloom:.25});
  const m=noChao(lerp(-8,-5.6,p),8,.64);marcus(m.x,m.y,m.sc,{s,expr:'pant',arms:'run',run:2.4,lean:.08,sweat:1});
  escolha('E você, corria','ou se escondia?',s,45.0)};
P.N=(s,ls,p)=>{M3('dig',{rex:1,ceu:'tarde'});camSet([lerp(1.5,-.5,p),lerp(2.2,2.6,p),lerp(11,9.6,p)],[0,2.8,-6],46);
  rex.position.set(-5,0,-16);rex.rotation.y=.5;rex.update(s,{rugido:.2*Math.abs(Math.sin(s*7)),cabX:.15});poeiraD.update(s);fumD.update(s);turboBlit(mundo,cam,{s,bloom:.35,cor:'#ff9a5a',corForca:.08});
  const m=noChao(.2,3.6,.66);marcus(m.x,m.y,m.sc,{s,expr:'grin',look:-.2,arms:'wave'});
  escolha('E você, corria','ou se escondia?',s,45.0)};
window.renderFrame=(f,q)=>{const s=f/FPS;const sh=shotAt(s);const ls=s-sh[1],p=cl(ls/(sh[2]-sh[1]));capY=1780;
  ctx.clearRect(0,0,W,H);P[sh[0]](s,ls,p);
  if(s<45||sh[0]!=='M'&&sh[0]!=='N')captions(s,capY);else captions(s,1780);
  contador(s);
  if(sh[1]>0&&ls<.1){ctx.fillStyle=`rgba(255,255,255,${.45*(1-ls/.1)})`;ctx.fillRect(0,0,W,H)}
  return main.toDataURL('image/jpeg',q||.92)};
/* CAPA: quadro limpo + título */
window.renderCover=()=>{const s=30.0;ctx.clearRect(0,0,W,H);M3('dig',{rex:1});camSet([2,1.4,14],[-1,6.6,-6],46);
  rex.position.set(-3.2,0,-5);rex.rotation.y=1.0;rex.update(s,{rugido:.85});poeiraD.update(s);turboBlit(mundo,cam,{s,bloom:.3,grao:0,cor:'#ff6a3a',corForca:.06});
  const g=ctx.createLinearGradient(0,0,0,900);g.addColorStop(0,'rgba(20,10,30,.6)');g.addColorStop(1,'rgba(20,10,30,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,900);
  const m=noChao(1.4,6.4,.64);marcus(m.x,m.y,m.sc*1.1,{s:1.3,expr:'shock',look:-.7,lookY:-.6,arms:'up',lanche:true,sweat:1});
  pill('E SE…?',540,320,1,{size:70,bg:'#e5483b',pad:90});
  txt('O ASTEROIDE',540,470,{size:110,sw:24});txt('ERROU?',540,600,{size:130,sw:26,fill:'#ffd23f'});
  hud(s,{label:'ANOS SEM EXTINÇÃO',value:'66.000.000',status:'DINOSSAUROS NO PODER',color:LARA,y:800});
  return main.toDataURL('image/jpeg',.95)};
window.ready=true;
</script></body></html>
