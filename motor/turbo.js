/* =====================================================================
   TURBO — visual "cinema 3D" para o motor E se (Marcus continua 2D)
   Montagem: cat base.js extras.js turbo.js temas/<tema>.js > web/index.html
   ---------------------------------------------------------------------
   turboScene(cena,{sol,ceu,chao,nevoa,densidade,sombra,area})  -> luz suave + sombras + névoa + materiais realistas
   turboBlit(cena,cam,{s,bloom,blur,vinheta,cor,tremor,grao})  -> render com brilho, fundo desfocado, cor de cena, tremor
   fumaca(cena,{x,y,z,n,cor,raio,subida}) / .update(s)         -> colunas de fumaça
   poeira(cena,{n,area,cor}) / .update(s)                      -> partículas no ar
   destrocos(cena,{n,origem,cor}) / .update(s,t0)              -> pedaços voando/caindo
   agua(cena,{tam,cor}) / .update(s,nivel)                     -> água subindo/alagando com ondinhas
   onda(cena,{largura,altura,z0,cor}) / .update(s,progresso)   -> paredão de onda que avança
   cidadeBlocos(cena,{n,raio,seed,vazio})                      -> cidade de prédios com janelas (estilo voxel)
   terraReal(raio) / .update(s)                                -> Terra realista (oceano, continentes, nuvens, luzes à noite)
   marcusNoChao(pos3d,cam,sc0)                                 -> posição/escala na tela para o Marcus pisar no chão 3D
   ===================================================================== */
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
renderer.outputColorSpace=THREE.SRGBColorSpace;
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;

/* ---- materiais "realistas" a partir dos Toon antigos ---- */
const TS=(c,o={})=>new THREE.MeshStandardMaterial(Object.assign({color:c,roughness:.82,metalness:0},o));
function turboMats(root){root.traverse(m=>{if(!m.isMesh)return;
  if(m.material===inkMat){m.visible=false;return}           // sem contorno preto no 3D
  const mt=m.material;if(mt&&mt.isMeshToonMaterial){const n=TS(mt.color,{map:mt.map||null,transparent:mt.transparent,opacity:mt.opacity,emissive:mt.emissive||new THREE.Color(0),side:mt.side});m.material=n}
  if(!(m.material&&m.material.isMeshBasicMaterial)){m.castShadow=true;m.receiveShadow=true}})}

function turboScene(sc,o={}){const{sol=[-30,45,25],corSol='#fff1dc',intens=2.6,ceu='#bcd9ff',chao='#a58a6a',hemi=1.1,nevoa='#c9d6e6',densidade=.012,area=60,sombra=true}=o;
  sc.traverse(n=>{if(n.isLight)n.visible=false});
  const h=new THREE.HemisphereLight(ceu,chao,hemi);sc.add(h);
  const d=new THREE.DirectionalLight(corSol,intens);d.position.set(...sol);sc.add(d);sc.add(d.target);
  if(sombra){d.castShadow=true;d.shadow.mapSize.set(2048,2048);const c=d.shadow.camera;c.left=-area;c.right=area;c.top=area;c.bottom=-area;c.near=1;c.far=400;d.shadow.bias=-.0004;d.shadow.normalBias=.03;d.shadow.radius=4}
  if(nevoa)sc.fog=new THREE.FogExp2(nevoa,densidade);
  turboMats(sc);sc.userData.turbo={h,d};return{hemi:h,sol:d}}

/* ---- pós-processamento em 2D (não precisa de módulos extras) ---- */
const _pp=document.createElement('canvas');_pp.width=W/4;_pp.height=H/4;const _px=_pp.getContext('2d');
function turboBlit(sc,cam,o={}){const{s=0,bloom=.35,blur=0,vinheta=.45,cor=null,corForca=.18,tremor=0,grao=.035}=o;
  renderer.render(sc,cam);
  const sh=tremor?[tremor*Math.sin(s*71)*14,tremor*Math.cos(s*63)*14]:[0,0];
  ctx.save();if(tremor){const z=1+tremor*.034;ctx.translate(W/2+sh[0],H/2+sh[1]);ctx.scale(z,z);ctx.translate(-W/2,-H/2)}
  ctx.filter=blur?`blur(${blur}px)`:'none';ctx.drawImage(glc,blur?-blur*2:0,blur?-blur*2:0,W+(blur?blur*4:0),H+(blur?blur*4:0));ctx.filter='none';
  if(bloom>0){_px.filter='brightness(1.6) contrast(2.2)';_px.clearRect(0,0,W/4,H/4);_px.drawImage(glc,0,0,W/4,H/4);_px.filter='none';
    ctx.globalCompositeOperation='screen';ctx.globalAlpha=bloom;ctx.filter='blur(14px)';ctx.drawImage(_pp,0,0,W,H);ctx.filter='none';ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}
  ctx.restore();
  if(cor){ctx.save();ctx.globalCompositeOperation='soft-light';ctx.globalAlpha=corForca*2;ctx.fillStyle=cor;ctx.fillRect(0,0,W,H);ctx.restore()}
  if(vinheta>0){const g=ctx.createRadialGradient(W/2,H*.48,H*.28,W/2,H*.5,H*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,`rgba(8,6,18,${vinheta})`);ctx.fillStyle=g;ctx.fillRect(0,0,W,H)}
  if(grao>0){const r=R(Math.floor(s*30)+7);ctx.save();ctx.globalAlpha=grao;for(let i=0;i<500;i++){ctx.fillStyle=r()<.5?'#fff':'#000';ctx.fillRect(r()*W,r()*H,2,2)}ctx.restore()}}
function turboFrente(sc,cam){/* desenha só objetos com userData.frente=true por cima do Marcus */
  const vis=[];sc.traverse(n=>{if(n.isMesh||n.isPoints||n.isSprite){vis.push([n,n.visible]);let f=false,p=n;while(p){if(p.userData&&p.userData.frente){f=true;break}p=p.parent}n.visible=n.visible&&f}});
  const bg=sc.background,fg=sc.fog;sc.background=null;renderer.setClearColor(0,0);renderer.render(sc,cam);sc.background=bg;ctx.drawImage(glc,0,0);
  vis.forEach(([n,v])=>n.visible=v)}

/* ---- texturas simples ---- */
function _puffTex(){const c=document.createElement('canvas');c.width=c.height=128;const g=c.getContext('2d');const gr=g.createRadialGradient(64,64,4,64,64,62);
  gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.5,'rgba(255,255,255,.55)');gr.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=gr;g.fillRect(0,0,128,128);
  const t=new THREE.CanvasTexture(c);return t}
const PUFF=_puffTex();

/* ---- FUMAÇA ---- */
function fumaca(sc,o={}){const{x=0,y=0,z=0,n=40,cor='#5a5560',raio=3,subida=6,tam=5,vel=.18,seed=3}=o;const g=new THREE.Group();g.position.set(x,y,z);sc.add(g);const r=R(seed);const ps=[];
  for(let i=0;i<n;i++){const m=new THREE.SpriteMaterial({map:PUFF,color:cor,transparent:true,depthWrite:false,fog:true});const sp=new THREE.Sprite(m);g.add(sp);ps.push({sp,a:r()*TAU,rr:r()*raio,ph:r(),sz:tam*(.6+r()*.8)})}
  g.update=s=>{ps.forEach(p=>{const k=mod(p.ph+s*vel,1);p.sp.position.set(Math.cos(p.a)*p.rr*(1+k),k*subida*3,Math.sin(p.a)*p.rr*(1+k));const z=p.sz*(.5+k*1.8);p.sp.scale.set(z,z,1);p.sp.material.opacity=Math.sin(k*Math.PI)*.85;p.sp.material.rotation=p.a+s*.2})};g.update(0);return g}
/* ---- POEIRA / CINZAS / FAÍSCAS no ar ---- */
function poeira(sc,o={}){const{n=400,area=40,alt=20,cor='#ffffff',tam=.12,vento=[.6,-.4,0],seed=5}=o;const r=R(seed);const pos=new Float32Array(n*3),base=[];
  for(let i=0;i<n;i++){base.push([r()*area*2-area,r()*alt,r()*area*2-area,r()])}
  const geo=new THREE.BufferGeometry();geo.setAttribute('position',new THREE.BufferAttribute(pos,3));
  const pt=new THREE.Points(geo,new THREE.PointsMaterial({color:cor,size:tam,transparent:true,opacity:.8,depthWrite:false}));sc.add(pt);
  pt.update=s=>{for(let i=0;i<n;i++){const b=base[i];pos[i*3]=mod(b[0]+vento[0]*s*(1+b[3])+area,area*2)-area;pos[i*3+1]=mod(b[1]+vento[1]*s*(1+b[3]),alt);pos[i*3+2]=b[2]+Math.sin(s+b[3]*9)*.5}geo.attributes.position.needsUpdate=true};pt.update(0);return pt}
/* ---- DESTROÇOS (pedaços que voam e caem com gravidade) ---- */
function destrocos(sc,o={}){const{n=40,origem=[0,0,0],cor='#7a6a5e',forca=14,tam=.6,seed=9,ceu=false}=o;const r=R(seed);const g=new THREE.Group();sc.add(g);const ps=[];
  for(let i=0;i<n;i++){const s0=tam*(.4+r());const m=new THREE.Mesh(new THREE.BoxGeometry(s0,s0*(.6+r()*.6),s0*(.7+r()*.5)),TS(mc(cor,'#000000',r()*.35)));m.castShadow=true;g.add(m);
    const a=r()*TAU,up=ceu?-(.3+r()):(.6+r());ps.push({m,v:[Math.cos(a)*forca*(.3+r()),up*forca,Math.sin(a)*forca*(.3+r())],p0:ceu?[origem[0]+r()*60-30,origem[1]+r()*30,origem[2]+r()*60-30]:origem.slice(),w:[r()*6,r()*6,r()*6],d:r()*.6})}
  g.update=(s,t0=0)=>{ps.forEach(p=>{const t=Math.max(0,s-t0-p.d);let y=p.p0[1]+p.v[1]*t-4.9*t*t;const yy=Math.max(y,s0floor(p));p.m.visible=s>=t0+p.d;
    p.m.position.set(p.p0[0]+p.v[0]*t*(y>0?1:.98),yy,p.p0[2]+p.v[2]*t);if(y>0)p.m.rotation.set(p.w[0]*t,p.w[1]*t,p.w[2]*t)})};
  function s0floor(p){return .25}g.update(-1);return g}
/* ---- ÁGUA que sobe ---- */
function agua(sc,o={}){const{tam=400,cor='#2f8fb8',seg=120}=o;const geo=new THREE.PlaneGeometry(tam,tam,seg,seg);geo.rotateX(-Math.PI/2);
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:cor,roughness:.15,metalness:.1,transparent:true,opacity:.92}));m.receiveShadow=true;sc.add(m);const p=geo.attributes.position;const b=p.array.slice();
  m.update=(s,nivel=0,agit=.35)=>{m.position.y=nivel;for(let i=0;i<p.count;i++){const x=b[i*3],z=b[i*3+2];p.array[i*3+1]=agit*(Math.sin(x*.35+s*2.2)+Math.sin(z*.28-s*1.7)*.8+Math.sin((x+z)*.9+s*3.1)*.25)}p.needsUpdate=true;geo.computeVertexNormals()};m.update(0,-1);return m}
/* ---- PAREDÃO DE ONDA ---- */
function onda(sc,o={}){const{largura=300,altura=40,z0=-150,z1=20,cor='#2a86b0',espuma='#eaf6ff'}=o;const g=new THREE.Group();sc.add(g);
  const geo=new THREE.PlaneGeometry(largura,altura*1.4,160,40);const p=geo.attributes.position;const b=p.array.slice();
  const cols=new Float32Array(p.count*3);const c0=new THREE.Color(cor).multiplyScalar(.55),c1=new THREE.Color(cor),c2=new THREE.Color(espuma);
  for(let i=0;i<p.count;i++){const t=(b[i*3+1]+altura*.7)/(altura*1.4);const c=t<.75?c0.clone().lerp(c1,t/.75):c1.clone().lerp(c2,(t-.75)/.25);cols.set([c.r,c.g,c.b],i*3)}
  geo.setAttribute('color',new THREE.BufferAttribute(cols,3));
  const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({vertexColors:true,roughness:.25,side:THREE.DoubleSide,transparent:true,opacity:.96}));g.add(m);
  const crista=fumaca(g,{n:60,cor:espuma,raio:largura/2,subida:1.5,tam:8,vel:.5,seed:4});crista.scale.set(1,.4,.05);
  g.update=(s,k)=>{g.position.z=z0+(z1-z0)*k;for(let i=0;i<p.count;i++){const x=b[i*3],y=b[i*3+1]+altura*.7;const t=y/(altura*1.4);
    p.array[i*3+1]=y;p.array[i*3+2]=-Math.pow(t,2.2)*altura*.55*(1+.15*Math.sin(x*.08+s*2))+Math.sin(x*.2+s*3)*.6}p.needsUpdate=true;geo.computeVertexNormals();
    crista.position.set(0,altura*1.35,altura*.55);crista.update(s)};g.update(0,0);return g}
/* ---- CIDADE em blocos com janelas ---- */
function _janelas(base,seed){const c=document.createElement('canvas');c.width=128;c.height=256;const q=c.getContext('2d');const r=R(seed);q.fillStyle=base;q.fillRect(0,0,128,256);
  for(let y=8;y<256;y+=16)for(let x=8;x<128;x+=16){q.fillStyle=r()<.25?'#ffe6a8':mc('#2c3a52',base,.25);q.fillRect(x,y,9,10)}const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
function cidadeBlocos(sc,o={}){const{n=90,raio=90,seed=21,vazio=14,rua=0,cores=['#d9874a','#c4453a','#e0b37a','#8aa6c8','#b9b4ac','#d26a4e']}=o;const r=R(seed);const g=new THREE.Group();sc.add(g);
  const texs=cores.map((c,i)=>_janelas(c,seed+i));
  for(let i=0;i<n;i++){let x,z;do{x=r()*raio*2-raio;z=r()*raio*2-raio}while(rua?Math.abs(x)<rua:Math.hypot(x,z)<vazio);const w=3+r()*6,d=3+r()*6,h=6+Math.pow(r(),1.6)*42;const ci=(r()*cores.length)|0;
    const t=texs[ci].clone();t.needsUpdate=true;t.repeat.set(Math.max(1,w/4),Math.max(1,h/8));
    const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),TS('#ffffff',{map:t}));m.position.set(x,h/2,z);m.castShadow=m.receiveShadow=true;g.add(m);
    const top=new THREE.Mesh(new THREE.BoxGeometry(w*1.04,.5,d*1.04),TS(mc(cores[ci],'#ffffff',.3)));top.position.set(x,h+.25,z);top.castShadow=true;g.add(top)}
  return g}
/* ---- TERRA REALISTA (textura procedural) ---- */
function _noise2(seed){const r=R(seed);const P=[];for(let i=0;i<512;i++)P.push(r());const f=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=x-xi,yf=y-yi;const h=(a,b)=>P[(mod(a,23)*23+mod(b,22)+a*7)&511];const u=xf*xf*(3-2*xf),v=yf*yf*(3-2*yf);
  return lerp(lerp(h(xi,yi),h(xi+1,yi),u),lerp(h(xi,yi+1),h(xi+1,yi+1),u),v)};return(x,y,o=5)=>{let s=0,a=.5,k=1;for(let i=0;i<o;i++){s+=a*f(x*k,y*k);a*=.5;k*=2}return s}}
function terraReal(raio=1.25){const Wt=1024,Ht=512;const n=_noise2(7),nc=_noise2(31);const c=document.createElement('canvas');c.width=Wt;c.height=Ht;const q=c.getContext('2d');const img=q.createImageData(Wt,Ht);
  const cl2=document.createElement('canvas');cl2.width=Wt;cl2.height=Ht;const qc=cl2.getContext('2d');const ic=qc.createImageData(Wt,Ht);
  const nl=document.createElement('canvas');nl.width=Wt;nl.height=Ht;const qn=nl.getContext('2d');const inl=qn.createImageData(Wt,Ht);
  for(let y=0;y<Ht;y++)for(let x=0;x<Wt;x++){const lat=Math.abs(y/Ht-.5)*2;const u=x/Wt*8,v=y/Ht*4;const e=n(u,v)+.12*Math.sin(u*.8);const i=(y*Wt+x)*4;let R0,G0,B0;
    if(lat>.88){R0=G0=B0=235}else if(e>.52){const d=cl((e-.52)*4);const des=cl(1-Math.abs(lat-.35)*4)*cl((n(u*2+9,v*2)-.45)*3);R0=lerp(58,120,d)+des*70;G0=lerp(98,104,d)+des*30;B0=lerp(48,62,d);inl.data[i]=255;inl.data[i+1]=200;inl.data[i+2]=120;inl.data[i+3]=(nc(u*6,v*6)>.62&&lat<.7)?255:0}
    else{const d=cl((.52-e)*3);R0=lerp(30,10,d);G0=lerp(110,50,d);B0=lerp(170,120,d)}
    img.data[i]=R0;img.data[i+1]=G0;img.data[i+2]=B0;img.data[i+3]=255;
    const cv=nc(u*1.6+3,v*2.4);ic.data[i]=ic.data[i+1]=ic.data[i+2]=255;ic.data[i+3]=cv>.55?Math.min(255,(cv-.55)*900):0}
  q.putImageData(img,0,0);qc.putImageData(ic,0,0);qn.putImageData(inl,0,0);
  const tx=t=>{const k=new THREE.CanvasTexture(t);k.colorSpace=THREE.SRGBColorSpace;return k};
  const g=new THREE.Group();const geo=SPH(raio,96);
  const terra=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({map:tx(c),roughness:.75,emissive:'#ffffff',emissiveMap:tx(nl),emissiveIntensity:0}));g.add(terra);
  const nuv=new THREE.Mesh(SPH(raio*1.012,96),new THREE.MeshStandardMaterial({map:tx(cl2),transparent:true,depthWrite:false,roughness:1}));g.add(nuv);
  const atm=new THREE.Sprite(new THREE.SpriteMaterial({map:PUFF,color:'#4f9dff',transparent:true,opacity:.55,depthWrite:false,blending:THREE.AdditiveBlending}));atm.scale.set(raio*2.9,raio*2.9,1);atm.renderOrder=-1;g.add(atm);
  /* FOTO REAL da Terra (preferida): coloque motor/web/terra.jpg (NASA Blue Marble, domínio público, equiretangular 2:1)
     e, se quiser, motor/web/terra_nuvens.png / terra_noite.jpg. Se não existir, fica a versão desenhada por código. */
  window._pend=(window._pend||0)+1;new THREE.TextureLoader().load('terra.jpg',t=>{t.colorSpace=THREE.SRGBColorSpace;t.anisotropy=8;terra.material.map=t;terra.material.needsUpdate=true;
      nuv.visible=false;window._pend--;
      window._pend++;new THREE.TextureLoader().load('terra_nuvens.png',c=>{nuv.material.map=c;nuv.material.needsUpdate=true;nuv.visible=true;window._pend--},undefined,()=>{window._pend--});
      window._pend++;new THREE.TextureLoader().load('terra_noite.jpg',n=>{n.colorSpace=THREE.SRGBColorSpace;terra.material.emissiveMap=n;terra.material.needsUpdate=true;window._pend--},undefined,()=>{window._pend--})},
    undefined,()=>{window._pend--});
  g.rotation.z=23.4*Math.PI/180;g.update=(s,luzesNoite=.0)=>{terra.rotation.y=s*.15;nuv.rotation.y=s*.19;terra.material.emissiveIntensity=luzesNoite};return g}
/* ---- Marcus pisando no chão 3D ---- */
function marcusNoChao(p3,cam,sc0=1,dist0=10){const v=new THREE.Vector3(...p3);const [x,y]=projScr(v,cam);const d=cam.position.distanceTo(v);return{x,y,sc:sc0*dist0/Math.max(.5,d)}}
