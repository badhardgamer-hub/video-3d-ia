const atmo=earth.tilt.children[1];
const ROM={shirt:'#c0281b',pants:'#8a5a2b',roman:true};
function marcus(x,y,sc,o){bean(x,y,sc,Object.assign({},ROM,o))}
/* ---------- mundo romano 3D ---------- */
const rm=new THREE.Scene();
const rAmb=new THREE.AmbientLight('#ffffff',1.25);rm.add(rAmb);const rDir=new THREE.DirectionalLight('#fff4e0',2.1);rDir.position.set(-5,9,6);rm.add(rDir);
const rCam=new THREE.PerspectiveCamera(46,W/H,.1,600);
const RS={day:skyTex([[0,'#3d8fd6'],[.6,'#a8dcf8'],[1,'#fff0d0']]),dusk:skyTex([[0,'#1a1840'],[.5,'#6a3a6a'],[.8,'#e0785a'],[1,'#ffb070']]),smog:skyTex([[0,'#6a7a90'],[.6,'#c0b6a8'],[1,'#f0d8b0']])};
const G={};['forum','road','aque','ind','lab'].forEach(k=>{G[k]=new THREE.Group();rm.add(G[k])});
function plane(g,col,size=400){const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size),T(col));m.rotation.x=-Math.PI/2;g.add(m);return m}
function col(g,x,z,h,r=.42,c='#f4efe4'){g.add(mesh(new THREE.CylinderGeometry(r,r*1.1,h,14),T(c),[x,h/2,z],.05));g.add(mesh(new THREE.BoxGeometry(r*2.6,.3,r*2.6),T(c),[x,h+.15,z],.05))}
function temple(g,x,z,s=1){const t=new THREE.Group();t.position.set(x,0,z);t.scale.setScalar(s);g.add(t);
  t.add(mesh(new THREE.BoxGeometry(9,1,6),T('#e8e0cc'),[0,.5,0],.02));for(let i=0;i<6;i++)col(t,-3.75+i*1.5,2.4,5,.42);
  t.add(mesh(new THREE.BoxGeometry(8,4.6,4),T('#e2d6b8'),[0,3.3,-.6],.02));t.add(mesh(new THREE.BoxGeometry(9.4,.6,6.2),T('#f0e8d6'),[0,6.3,0],.02));
  const ped=mesh(new THREE.CylinderGeometry(1.6,1.6,9.4,3),T('#c0442c'),[0,7.1,0],.02);ped.rotation.z=Math.PI/2;ped.rotation.x=Math.PI/2*0;ped.scale.set(1,1,1.9);t.add(ped);
  const ped2=ped;ped2.rotation.set(0,0,Math.PI/2);ped2.rotation.y=0}
function cypress(g,x,z,h=6){g.add(mesh(new THREE.ConeGeometry(.8,h,10),T('#2f6a3a'),[x,h/2,z],.05))}
function house(g,x,z,w,h,c){g.add(mesh(new THREE.BoxGeometry(w,h,w*.8),T(c),[x,h/2,z],.02));const r=mesh(new THREE.ConeGeometry(w*.75,1.2,4),T('#b8502c'),[x,h+.6,z],.02);r.rotation.y=Math.PI/4;g.add(r)}
function colosseum(g,x,z){const c=new THREE.Group();c.position.set(x,0,z);g.add(c);
  const tex=canvasTex(1024,256,(q,w,h)=>{q.fillStyle='#d8c49a';q.fillRect(0,0,w,h);q.fillStyle='#5a4632';for(let r=0;r<3;r++)for(let i=0;i<32;i++){const x0=i*32+6,y0=20+r*78;q.beginPath();q.moveTo(x0,y0+60);q.lineTo(x0,y0+22);q.arc(x0+10,y0+22,10,Math.PI,0);q.lineTo(x0+20,y0+60);q.fill()}});
  c.add(mesh(new THREE.CylinderGeometry(9,9.5,8,40,1,true),new THREE.MeshToonMaterial({map:tex,gradientMap:gradMap,side:THREE.DoubleSide}),[0,4,0],.01))}
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;return t}
/* forum */
plane(G.forum,'#d6c49e');temple(G.forum,0,-16,1);colosseum(G.forum,-18,-34);
[[-9,-10,3,4,'#e8b088'],[10,-9,3.4,5,'#f0d2a8'],[13,-18,4,6,'#e0a070'],[-12,-20,4,5,'#f0d2a8'],[20,-28,5,7,'#e8b088']].forEach(a=>house(G.forum,...a));
for(let i=0;i<6;i++){cypress(G.forum,-24+i*9.5,-44,7);}cypress(G.forum,-7,-4,5);cypress(G.forum,7.5,-5,5.5);
col(G.forum,-4.5,-2,6,.5);col(G.forum,5,-2.5,6,.5);
const stall=new THREE.Group();stall.position.set(3.6,0,-1.2);G.forum.add(stall);
stall.add(mesh(new THREE.BoxGeometry(3.4,1.2,1.4),T('#8a5a2b'),[0,.6,0],.03));
for(const x of[-1.6,1.6])stall.add(mesh(new THREE.CylinderGeometry(.08,.08,3,8),T('#6b4423'),[x,1.5,-.6],.08));
const awn=canvasTex(256,64,(q,w,h)=>{for(let i=0;i<8;i++){q.fillStyle=i%2?'#ffffff':'#c0281b';q.fillRect(i*32,0,32,h)}});awn.wrapS=THREE.ClampToEdgeWrapping;
stall.add(mesh(new THREE.BoxGeometry(3.8,.15,1.9),T('#ffffff',{map:awn}),[0,3,-.2],.03));
[[-1,.3],[-.4,.25],[.3,.32],[1,.28]].forEach(([x,r],i)=>stall.add(mesh(SPH(r,12),T(i%2?'#d89a4a':'#e8b860'),[x,1.4,.1],.08)));
[-1.2,1.3].forEach(x=>stall.add(mesh(new THREE.CylinderGeometry(.25,.35,.9,12),T('#b8603a'),[x,.45,.9],.06)));
/* estrada */
plane(G.road,'#7ab85a');
const roadT=canvasTex(512,512,(q,w,h)=>{q.fillStyle='#8a8478';q.fillRect(0,0,w,h);const r=R(3);for(let i=0;i<120;i++){const x=r()*w,y=r()*h,s=26+r()*30;q.fillStyle=['#a49e90','#9a9384','#b0aa9c'][i%3];q.beginPath();for(let k=0;k<6;k++){const a=k/6*TAU+r();q.lineTo(x+Math.cos(a)*s,y+Math.sin(a)*s)}q.closePath();q.fill();q.strokeStyle='#5a5448';q.lineWidth=4;q.stroke()}});
roadT.repeat.set(1,40);const road=new THREE.Mesh(new THREE.PlaneGeometry(5,400),T('#ffffff',{map:roadT}));road.rotation.x=-Math.PI/2;road.position.set(0,.02,-190);G.road.add(road);
for(const sd of[-1,1])G.road.add(mesh(new THREE.BoxGeometry(.35,.25,400),T('#c8c0ae'),[sd*2.6,.12,-190],0));
for(let i=0;i<14;i++){const z=-6-i*14;G.road.add(mesh(new THREE.CylinderGeometry(.35,.4,1.6,10),T('#e8e0cc'),[3.6,.8,z],.06));cypress(G.road,-5.5,z-4,6+(i%3));cypress(G.road,6.5,z-9,5.5+(i%2))}
{const a=new THREE.Group();a.position.set(0,0,-70);G.road.add(a);for(const sd of[-1,1])a.add(mesh(new THREE.BoxGeometry(2.2,8,2),T('#e8dcc4'),[sd*4.2,4,0],.02));a.add(mesh(new THREE.BoxGeometry(10.6,2.6,2.2),T('#e8dcc4'),[0,9.2,0],.02));
 a.add(mesh(new THREE.TorusGeometry(3.1,.35,8,24,Math.PI),T('#d8ccb0'),[0,7.6,1.1],.02))}
[[-30,-120,30],[35,-140,36],[0,-200,50]].forEach(([x,z,r])=>{const m=mesh(SPH(r,24),T('#6cb45a'),[x,-r*.6,z],.006);G.road.add(m)});
/* aqueduto + trem */
plane(G.aque,'#7ab85a');
const AQ=new THREE.Group();AQ.position.set(0,0,-14);G.aque.add(AQ);
for(let i=-12;i<=12;i++){AQ.add(mesh(new THREE.BoxGeometry(1.1,7,1.6),T('#e0cfa8'),[i*3.4,3.5,0],.02))}
AQ.add(mesh(new THREE.BoxGeometry(90,1.2,1.9),T('#d8c49a'),[0,7.6,0],.01));
for(let i=-12;i<12;i++)AQ.add(mesh(new THREE.TorusGeometry(1.15,.28,6,16,Math.PI),T('#d0bc90'),[i*3.4+1.7,6.0,.8],.02));
[[-20,-40,7],[-8,-46,8],[9,-42,7.5],[24,-48,8]].forEach(([x,z,h])=>cypress(G.aque,x,z,h));
[[-30,-80,30],[30,-90,34]].forEach(([x,z,r])=>G.aque.add(mesh(SPH(r,24),T('#6cb45a'),[x,-r*.6,z],.006)));
function makeTrain(){const t=new THREE.Group();const red=T('#b3261b'),gold=T('#e0b84a'),dark=T('#2a2430');
  const boiler=mesh(new THREE.CylinderGeometry(.75,.75,3.4,20),red,[0,1.35,0],.04);boiler.rotation.z=Math.PI/2;t.add(boiler);
  t.add(mesh(new THREE.TorusGeometry(.76,.08,6,20),gold,[.9,1.35,0],.05).rotateY(Math.PI/2));t.add(mesh(new THREE.TorusGeometry(.76,.08,6,20),gold,[-.4,1.35,0],.05).rotateY(Math.PI/2));
  t.add(mesh(new THREE.CylinderGeometry(.28,.2,1.1,12),dark,[1.2,2.5,0],.06));t.add(mesh(new THREE.CylinderGeometry(.42,.28,.35,12),dark,[1.2,3.1,0],.06));
  t.add(mesh(new THREE.BoxGeometry(1.4,2,1.6),red,[-2.2,1.6,0],.04));t.add(mesh(new THREE.BoxGeometry(1.7,.25,1.9),gold,[-2.2,2.7,0],.04));
  t.add(mesh(new THREE.BoxGeometry(5,.35,1.5),dark,[-.6,.5,0],.04));
  const wheels=[];for(const x of[1.1,0,-1.2,-2.3])for(const z of[-.72,.72]){const w=mesh(new THREE.CylinderGeometry(.42,.42,.18,16),gold,[x,.42,z],.08);w.rotation.x=Math.PI/2;t.add(w);wheels.push(w)}
  const car=(dx)=>{t.add(mesh(new THREE.BoxGeometry(3.6,1.8,1.6),T('#e8dcc4'),[dx,1.5,0],.04));t.add(mesh(new THREE.BoxGeometry(3.8,.25,1.8),red,[dx,2.5,0],.04));
    for(let k=0;k<3;k++)t.add(mesh(new THREE.BoxGeometry(.6,.6,.05),T('#7fd0ff'),[dx-1.1+k*1.1,1.7,.82],.05));for(const x of[dx-1.2,dx+1.2])for(const z of[-.72,.72]){const w=mesh(new THREE.CylinderGeometry(.35,.35,.16,14),dark,[x,.35,z],.08);w.rotation.x=Math.PI/2;t.add(w);wheels.push(w)}};
  car(-5.4);car(-9.4);return{t,wheels}}
const TR=makeTrain();rm.add(TR.t);
/* indústria */
plane(G.ind,'#b8a888');temple(G.ind,-6,-22,.8);
[[6,-18,6,4],[14,-26,8,5],[-16,-30,7,4.5],[22,-36,9,6]].forEach(([x,z,w,h])=>{G.ind.add(mesh(new THREE.BoxGeometry(w,h,w*.7),T('#b8603a'),[x,h/2,z],.02));for(let k=0;k<3;k++){const r=mesh(new THREE.CylinderGeometry(.9,.9,w*.7,3),T('#7a3a24'),[x-w/3+k*w/3,h+.4,z],.02);r.rotation.x=Math.PI/2;G.ind.add(r)}});
const CH=[[4,-20,12],[9,-22,15],[17,-30,17],[-14,-32,13],[24,-40,18]];CH.forEach(([x,z,h])=>{G.ind.add(mesh(new THREE.CylinderGeometry(.7,1,h,14),T('#9a4a30'),[x,h/2,z],.02));G.ind.add(mesh(new THREE.CylinderGeometry(.9,.9,.5,14),T('#2a2430'),[x,h,z],.03))});
/* laboratório (eolípila) */
const labBack=new THREE.Mesh(new THREE.PlaneGeometry(60,40),T('#3a2a20'));labBack.position.set(0,10,-8);G.lab.add(labBack);plane(G.lab,'#4a3628',80);
const EO=new THREE.Group();EO.position.set(0,0,0);G.lab.add(EO);const bronze=T('#c88a3a');
EO.add(mesh(new THREE.CylinderGeometry(1.6,1.2,1.6,24),bronze,[0,1.4,0],.04));EO.add(mesh(new THREE.CylinderGeometry(1.7,1.7,.2,24),bronze,[0,2.25,0],.04));
for(const sd of[-1,1]){EO.add(mesh(new THREE.CylinderGeometry(.12,.12,2.4,10),bronze,[sd*1.2,3.4,0],.06));EO.add(mesh(new THREE.CylinderGeometry(.12,.12,.5,10),bronze,[sd*1.0,4.6,0],.06).rotateZ(Math.PI/2))}
const ball=new THREE.Group();ball.position.set(0,4.6,0);EO.add(ball);ball.add(mesh(SPH(.75,28),T('#d89a48'),null,.05));
for(const sd of[-1,1]){const n=mesh(new THREE.CylinderGeometry(.09,.09,.7,8),bronze,[0,sd*.75,0],.08);ball.add(n);const tip=mesh(new THREE.CylinderGeometry(.09,.09,.45,8),bronze,[sd*.0,sd*1.05,sd*.2],.08);tip.rotation.x=Math.PI/2;ball.add(tip)}
ball.rotation.z=Math.PI/2;
const fireM=[BM('#ff5a1f'),BM('#ffb020')];for(let i=0;i<5;i++){const f=mesh(new THREE.ConeGeometry(.35,1,8),fireM[i%2],[-.8+i*.4,.3,.6],.05);f.userData.k=i;EO.add(f)}
const RV={forum:{sky:'day',g:'forum'},road:{sky:'day',g:'road'},roadDusk:{sky:'dusk',g:'road',amb:.7,dir:1.0,dcol:'#ffb080'},aque:{sky:'day',g:'aque'},ind:{sky:'smog',g:'ind',amb:1.05,dir:1.6},lab:{sky:null,g:'lab',amb:.8,dir:1.4,dcol:'#ffb070'}};
function roma(v,s,cam,o={}){const L=RV[v];for(const k in G)G[k].visible=k===L.g;rm.background=L.sky?RS[L.sky]:new THREE.Color('#1e1410');
  rAmb.intensity=L.amb||1.25;rDir.intensity=L.dir||2.1;rDir.color.set(L.dcol||'#fff4e0');
  TR.t.visible=!!o.train;if(o.train){TR.t.position.set(...o.train);TR.t.rotation.y=o.flip?Math.PI:0;TR.wheels.forEach(w=>w.rotation.y=s*6)}
  ball.rotation.x=s*(o.spin||0);EO.children.forEach(c=>{if(c.userData.k!==undefined)c.scale.set(1,1+.35*Math.sin(s*14+c.userData.k*2),1)});
  rCam.position.set(...cam.pos);rCam.lookAt(...cam.look);rCam.fov=cam.fov||46;rCam.updateProjectionMatrix();rCam.updateMatrixWorld();renderer.render(rm,rCam);ctx.drawImage(glc,0,0)}
const CAM0={pos:[0,2.2,10],look:[0,3,0],fov:46};
rCam.position.set(...CAM0.pos);rCam.lookAt(...CAM0.look);rCam.updateProjectionMatrix();rCam.updateMatrixWorld();
const BG=groundPt(540,1560,rCam);
function beanW(dx=0,dz=0){const g=BG.clone();g.x+=dx;g.z+=dz;const q=projScr(g,rCam);return{x:q[0],y:q[1],sc:9.6/rCam.position.distanceTo(g)}}
function puffs(x,y,s,n,amt,seed=1,col='rgba(240,240,240,'){const r=R(seed);for(let i=0;i<n;i++){const ph=mod(s*.45+i/n,1);const px=x+ph*160+Math.sin(s+i)*20,py=y-ph*380;ctx.fillStyle=col+(amt*(1-ph)*.9)+')';ctx.beginPath();ctx.arc(px,py,30+ph*90,0,TAU);ctx.fill()}}
/* ---------- legendas ---------- */
const SEGS=[[0.15,2.44,'E se o Império Romano nunca tivesse caído…'],[2.72,3.72,'e você nascesse lá?'],[4.66,5.68,'Você é Marcus,'],[6.00,6.70,'legionário.'],[7.64,9.14,'O ano é 2026,'],[9.37,10.86,'escrito em números romanos.'],
 [11.83,12.53,'Sua missão:'],[12.85,14.51,'cruzar o império até a Britânia.'],[15.52,15.93,'Fácil:'],[16.24,19.75,'Roma construiu mais de 400 mil quilômetros de estradas.'],[20.69,21.82,'O problema é o troco.'],
 [22.78,23.50,'Sem o zero,'],[23.77,25.32,'qualquer conta vira um pesadelo.'],[26.27,27.88,'Mas aí você ouve um apito…'],[28.14,29.08,'um trem a vapor?'],[29.97,32.25,'Os romanos já conheciam uma máquina a vapor,'],
 [32.50,33.52,'a eolípila de Heron,'],[33.83,35.49,'e nunca a usaram para trabalhar.'],[36.37,37.16,'Neste mundo,'],[37.44,37.93,'usaram.'],[38.89,42.42,'E a Revolução Industrial chegou mil e setecentos anos antes.'],
 [43.36,43.87,'E você:'],[44.33,46.13,'seria legionário ou gladiador?']];
const WORDS=[],CHUNKS=[];
SEGS.forEach(([a,b,t])=>{const ws=t.split(' ');const wt=ws.map(w=>/\d/.test(w)?4:(w.match(/[aeiouáéíóúâêôãõ]/gi)||[]).length+.6);const tot=wt.reduce((x,y)=>x+y,0);let c=a;const idx=[];
  ws.forEach((w,i)=>{const d=(b-a)*wt[i]/tot;WORDS.push({w:w.toUpperCase(),a:c,b:c+d});idx.push(WORDS.length-1);c+=d});for(let i=0;i<idx.length;i+=3)CHUNKS.push(idx.slice(i,i+3))});
CHUNKS.forEach(ch=>{ch.end=WORDS[ch[ch.length-1]].b;ch.start=WORDS[ch[0]].a});
function captions(s,y){let ch=null;for(const c of CHUNKS){if(s>=c.start-.05&&s<c.end+.25)ch=c}if(!ch)return;
  ctx.save();ctx.font=`900 72px ${FONT}`;ctx.textBaseline='middle';ctx.lineJoin='round';const sp=40;const ws=ch.map(i=>WORDS[i]);const wd=ws.map(o=>ctx.measureText(o.w).width);
  const total=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);const sc=Math.min(1,960/total);let x=540-total*sc/2;
  ws.forEach((o,i)=>{const on=s>=o.a&&s<o.b+.02;const k=on?1+.12*Math.sin(Math.PI*cl((s-o.a)/.18)):1;ctx.save();ctx.translate(x+wd[i]*sc/2,y);ctx.scale(sc*k,sc*k);ctx.textAlign='center';
    ctx.strokeStyle='#000';ctx.lineWidth=16;ctx.strokeText(o.w,0,0);ctx.fillStyle=on?'#ffd23f':'#ffffff';ctx.fillText(o.w,0,0);ctx.restore();x+=(wd[i]+sp)*sc});ctx.restore()}
/* ---------- extras 2D ---------- */
function eagle(x,y,sc,rot=0){ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.scale(sc,sc);ctx.fillStyle='#e0b84a';ctx.strokeStyle=INK;ctx.lineWidth=7;ctx.lineJoin='round';
  for(const sd of[-1,1]){ctx.beginPath();ctx.moveTo(0,-10);ctx.quadraticCurveTo(sd*60,-90,sd*140,-70);ctx.lineTo(sd*120,-40);ctx.lineTo(sd*130,-20);ctx.lineTo(sd*100,0);ctx.lineTo(sd*105,20);ctx.quadraticCurveTo(sd*50,20,0,30);ctx.closePath();ctx.fill();ctx.stroke()}
  ctx.beginPath();ctx.ellipse(0,20,26,50,0,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.arc(0,-40,22,0,TAU);ctx.fill();ctx.stroke();ctx.fillStyle='#ff9a1a';ctx.beginPath();ctx.moveTo(18,-42);ctx.lineTo(38,-34);ctx.lineTo(18,-30);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
function tablet(x,y,txtS,p){if(p<=0)return;ctx.save();ctx.translate(x,y);const k=bo(p);ctx.scale(k,k);ctx.fillStyle='#e8dcc4';ctx.strokeStyle=INK;ctx.lineWidth=10;rr(-330,-150,660,300,26);ctx.fill();ctx.stroke();
  ctx.strokeStyle='#b8a888';ctx.lineWidth=6;rr(-300,-120,600,240,18);ctx.stroke();ctx.fillStyle='#5a3a2a';ctx.font=`900 150px serif`;ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(txtS,0,10);ctx.restore()}
/* ---------- planos ---------- */
const DUR=46.944;
const SH=[['A',0,4.19,1480],['B',4.19,7.17,1780],['C',7.17,11.35,1780],['D',11.35,15.0,1780],['E',15.0,20.22,1780],['F',20.22,25.8,1780],['G',25.8,29.52,1780],['H',29.52,35.93,1780],['I',35.93,38.41,1780],['J',38.41,42.9,1780],['K',42.9,DUR,1780]];
function shotAt(s){for(const x of SH)if(s<x[2])return x;return SH[SH.length-1]}
function shotA(s,ls,p){
  const e=sst(pr(ls,.8,4.2));setSpace({pos:[0,-.2,0],R:1.36,tilt:23.4,spin:-2.0+ls*.12,t:s,axis:false,cam:{pos:[0,lerp(.1,.6,e),lerp(9.4,4.6,e)],look:[0,lerp(0,.5,e),0],fov:40},light:[-7,5,8]});atmo.material.opacity=.3;blit(space,sCam);
  const ep=projScr(earth.grp.localToWorld(new THREE.Vector3(.35,.62,.72).normalize()),sCam);eagle(ep[0],ep[1],.55*(1+.08*Math.sin(s*5))*bo(pr(ls,.2,.7)),Math.sin(s*2)*.05);
  const pulse=1+.03*Math.sin(s*6);ctx.save();ctx.translate(540,0);ctx.scale(pulse,pulse);txt('E SE ROMA',0,250,{size:120,sw:22});txt('NUNCA TIVESSE',0,385,{size:100,sw:22});txt('CAÍDO?',0,520,{size:136,sw:22,fill:'#ffd23f'});ctx.restore();
  marcus(540,lerp(2300,2140,eo(pr(ls,0,.6))),.74,{s,expr:ls>2.5?'grin':'smile',look:0,lookY:-1,arms:'hang'});
}
function shotB(s,ls,p){
  roma('forum',s,{pos:[lerp(-1,1,p),3.2,13],look:[0,4,-10]});
  const sc=2.0+.15*p;marcus(560,2480,sc,{s,expr:'smile',look:-.3,lookY:0,arms:'hang',shadow:false});
  pill('MARCUS',540,250,pr(ls,.1,.4),{size:82,bg:'#b3261b',pad:100});pill('LEGIONÁRIO',540,400,pr(ls,1.4,1.7),{size:56,bg:'#e0b84a',fg:'#190f26'});
}
function shotC(s,ls,p){
  roma('forum',s,{pos:[lerp(2,-1,p),2.4,lerp(11,9.5,p)],look:[0,3.6,-6]});
  tablet(540,620,'MMXXVI',pr(ls,.4,.8));pill('2026',540,880,pr(ls,1.6,1.9),{size:60,bg:'#0f1426'});
  const b=beanW(-.6);marcus(b.x,b.y,b.sc,{s,expr:'grin',look:.2,lookY:-.8,arms:'hips'});
}
function shotD(s,ls,p){
  const zoom=1+.08*p;ctx.save();ctx.translate(540,960);ctx.scale(zoom,zoom);ctx.translate(-540,-960);
  ctx.fillStyle='#e9d6a8';ctx.fillRect(-100,-100,W+200,H+200);ctx.fillStyle='#7fb8d8';
  ctx.beginPath();ctx.moveTo(-100,1500);ctx.bezierCurveTo(300,1300,700,1450,1180,1250);ctx.lineTo(1180,2100);ctx.lineTo(-100,2100);ctx.fill();
  ctx.fillStyle='#d8c08a';ctx.strokeStyle='#8a6a3a';ctx.lineWidth=6;
  ctx.beginPath();ctx.moveTo(380,560);ctx.lineTo(470,470);ctx.lineTo(520,560);ctx.lineTo(470,700);ctx.lineTo(400,690);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(-100,880);ctx.lineTo(500,840);ctx.lineTo(900,900);ctx.lineTo(1180,860);ctx.lineTo(1180,1250);ctx.bezierCurveTo(700,1450,300,1300,-100,1500);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.beginPath();ctx.moveTo(680,1290);ctx.lineTo(760,1250);ctx.lineTo(800,1380);ctx.lineTo(720,1480);ctx.lineTo(690,1380);ctx.closePath();ctx.fill();ctx.stroke();
  txt('ROMA',700,1210,{size:46,sw:8,fill:'#b3261b'});txt('BRITÂNIA',450,450,{size:46,sw:8,fill:'#2f5fb8'});
  const P=[[720,1260],[640,1060],[560,880],[480,700],[460,600]];const w=eo(pr(ls,.4,3.2));
  ctx.save();ctx.setLineDash([24,18]);ctx.strokeStyle='#b3261b';ctx.lineWidth=12;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(...P[0]);const n=w*(P.length-1);let hx=P[0][0],hy=P[0][1];
  for(let i=1;i<P.length;i++){if(i<=n){ctx.lineTo(...P[i]);[hx,hy]=P[i]}else{const f=n-(i-1);if(f>0){hx=lerp(P[i-1][0],P[i][0],f);hy=lerp(P[i-1][1],P[i][1],f);ctx.lineTo(hx,hy)}break}}ctx.stroke();ctx.restore();
  eagle(hx,hy-40,.4,Math.sin(s*3)*.1);ctx.restore();
  pill('MISSÃO',540,250,pr(ls,.1,.4),{size:70,bg:'#b3261b',pad:90});pill('ATÉ A BRITÂNIA',540,390,pr(ls,1.3,1.6),{size:54,bg:'#2f5fb8'});
  marcus(880,1780,.6,{s,expr:'hmm',look:-1,lookY:-.6,arms:'cross'});
}
function shotE(s,ls,p){
  roma('road',s,{pos:[.6*Math.sin(s*.6),2.0+.08*Math.abs(Math.sin(s*5)),12-ls*1.6],look:[0,2.6,-30-ls*1.6]});
  const b=beanW(0,-ls*1.6);const step=Math.abs(Math.sin(s*6));
  marcus(b.x,b.y-step*30*b.sc,b.sc,{s,expr:'grin',look:0,arms:'hang',shield:true,lean:.05*Math.sin(s*6)});
  const km=Math.round(400000*sst(pr(ls,1.2,4.6)));pill(km.toLocaleString('pt-BR')+' km',540,250,pr(ls,1.0,1.3),{size:78,bg:'#0f1426',pad:100});pill('DE ESTRADAS',540,400,pr(ls,1.6,1.9),{size:52});
}
function shotF(s,ls,p){
  roma('forum',s,{pos:[lerp(6.5,5.5,p),2.6,lerp(6.5,5.2,p)],look:[3.2,2.4,-1.2]});
  const nums=['XLVII','+ CCCLXXXVIII','+ MCMXCIX','= ???'];
  ctx.save();ctx.fillStyle='rgba(15,20,38,.82)';const h=lerp(200,620,sst(pr(ls,.4,3.6)));rr(90,300,900,h,40);ctx.fill();ctx.restore();
  nums.forEach((t,i)=>{const a=pr(ls,.5+i*.7,.8+i*.7);if(a>0)txt(t,540,380+i*130,{size:lerp(70,96,sst(pr(ls,2,4))),sw:10,fill:i==3?'#ff5a4d':'#ffd23f',alpha:a})});
  const z=pr(ls,2.4,2.8);if(z>0){ctx.save();ctx.translate(860,1060);ctx.scale(bo(z),bo(z));ctx.fillStyle='#fff';ctx.strokeStyle=INK;ctx.lineWidth=10;ctx.beginPath();ctx.arc(0,0,90,0,TAU);ctx.fill();ctx.stroke();txt('0',0,6,{size:120,sw:0,fill:INK});
    ctx.strokeStyle='#ff3b3b';ctx.lineWidth=18;ctx.beginPath();ctx.moveTo(-70,70);ctx.lineTo(70,-70);ctx.stroke();ctx.restore()}
  pill('SEM O ZERO',540,210,pr(ls,2.4,2.7),{size:60,bg:'#c0281b'});
  marcus(330,2420,1.75,{s,expr:ls>3?'shock':'hmm',look:1,lookY:-.6,arms:'face',sweat:ls>3?1:0,shadow:false});
}
function shotG(s,ls,p){
  const turn=sst(pr(ls,.4,3.4));roma('roadDusk',s,{pos:[0,2.2,9],look:[lerp(0,7,turn),2.6,lerp(-30,-8,turn)]},{train:ls>2.2?[lerp(30,9,sst(pr(ls,2.2,3.6))),0,-6]:null,flip:true});
  ctx.fillStyle=`rgba(5,3,15,${.35*(1-turn*.4)})`;ctx.fillRect(0,0,W,H);
  const hz=projScr(new THREE.Vector3(30,2,-10),rCam);puffs(hz[0]-120,hz[1],s,7,pr(ls,1.0,1.8),3);
  pill('?',540,320,pr(ls,1.6,1.9),{size:120,bg:'#2a1d5e',pad:80});
  const b=beanW(-1.4);marcus(b.x,b.y,b.sc,{s,expr:ls>2.8?'shock':'hmm',look:1,lookY:-.3,arms:ls>2.8?'shock':'hang'});
  const v=ctx.createRadialGradient(540,960,300,540,960,1100);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');ctx.fillStyle=v;ctx.fillRect(0,0,W,H);
}
function shotH(s,ls,p){
  roma('lab',s,{pos:[lerp(-2.5,2.5,p),4.4,lerp(15,13,p)],look:[0,3.2,0]},{spin:lerp(2,9,sst(pr(ls,0,3)))});
  const q1=projScr(new THREE.Vector3(.2,5.6,0),rCam),q2=projScr(new THREE.Vector3(-.2,3.6,0),rCam);
  ctx.save();for(let i=0;i<10;i++){const ph=mod(s*2+i/10,1);ctx.fillStyle=`rgba(255,255,255,${.7*(1-ph)})`;ctx.beginPath();ctx.arc(q1[0]+ph*160,q1[1]-ph*120,14+ph*40,0,TAU);ctx.fill();ctx.beginPath();ctx.arc(q2[0]-ph*160,q2[1]+ph*40,14+ph*40,0,TAU);ctx.fill()}ctx.restore();
  pill('EOLÍPILA DE HERON',540,250,pr(ls,2.5,2.8),{size:56,bg:'#8a5a2b'});pill('SÉCULO I',540,390,pr(ls,2.9,3.2),{size:50,bg:'#0f1426'});
  pill('NUNCA USADA PARA TRABALHAR',540,1600,pr(ls,4.3,4.6),{size:42,bg:'#c0281b'});
}
function shotI(s,ls,p){
  const tx=lerp(-12,24,ls/2.5);roma('aque',s,{pos:[lerp(-2,3,p),5,16],look:[0,6.5,-14]},{train:[tx,8.2,-14]});
  const ch=projScr(new THREE.Vector3(tx+1.2,11.4,-14),rCam);puffs(ch[0],ch[1],s*1.5,8,1,5);
  pill('NESTE MUNDO…',540,250,pr(ls,.05,.35),{size:66,pad:90});pill('USARAM!',540,400,pr(ls,1.1,1.4),{size:84,bg:'#e0b84a',fg:'#190f26',pad:100});
  const b=beanW(-1.8);marcus(b.x,b.y,b.sc,{s,expr:'grin',look:1,lookY:-.8,arms:'up',shield:false});
}
function shotJ(s,ls,p){
  roma('ind',s,{pos:[lerp(3,-3,p),3,13],look:[2,7,-20]},{train:[lerp(-20,20,p),0,-8]});
  CH.forEach(([x,z,h],i)=>{const q=projScr(new THREE.Vector3(x,h+.5,z),rCam);puffs(q[0],q[1],s+i,6,.9,10+i,'rgba(90,85,95,')});
  pill('REVOLUÇÃO INDUSTRIAL',540,250,pr(ls,.2,.5),{size:54,bg:'#3a2a20'});pill('1.700 ANOS ANTES',540,400,pr(ls,2.0,2.3),{size:68,bg:'#c0281b',pad:90});
  const b=beanW(-1.2);marcus(b.x,b.y,b.sc,{s,expr:'shock',look:.5,lookY:-1,arms:'hang',shield:true});
}
function shotK(s,ls,p){
  roma('forum',s,{pos:[lerp(1.5,-1,p),2.6,lerp(10,8.2,p)],look:[0,3.4,-4]});
  pill('LEGIONÁRIO',540,250,pr(ls,.5,.8),{size:62,bg:'#b3261b'});pill('OU',540,370,pr(ls,.9,1.2),{size:50});pill('GLADIADOR?',540,490,pr(ls,1.4,1.7),{size:62,bg:'#e0b84a',fg:'#190f26'});
  const b=beanW(-.2);marcus(b.x,b.y,b.sc,{s,expr:ls>1.6?'grin':'hmm',look:Math.sin(s*1.5),lookY:-.3,arms:'hang',shield:true});
}
const SHF={A:shotA,B:shotB,C:shotC,D:shotD,E:shotE,F:shotF,G:shotG,H:shotH,I:shotI,J:shotJ,K:shotK};
window.renderFrame=(f,q)=>{
  const s=f/FPS;const sh=shotAt(s);const ls=s-sh[1],p=cl(ls/(sh[2]-sh[1]));
  ctx.clearRect(0,0,W,H);SHF[sh[0]](s,ls,p);
  const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,5,25,.28)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  captions(s,sh[3]);
  if(sh[1]>0&&ls<.12){ctx.fillStyle=`rgba(255,255,255,${.5*(1-ls/.12)})`;ctx.fillRect(0,0,W,H)}
  return main.toDataURL('image/jpeg',q||.92);
};
window.ready=true;
</script></body></html>
