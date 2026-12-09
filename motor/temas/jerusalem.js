/* ===== Vídeo: E se você vivesse em Jerusalém no tempo de Jesus? — Marcus carpinteiro do séc. 1 ===== */
const atmo=earth.tilt.children[1];
const CAR={shirt:'#d9c49a',pants:'#f2b27a',tunic:true,headcloth:'#efe4cc',band:'#8a4a2a',sandals:true,stripe:'#8a4a2a'};
function marcus(x,y,sc,o){bean(x,y,sc,Object.assign({},CAR,o))}
function canvasTex(w,h,fn,rx=1,ry=1){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=4;return t}
function ashlar(base,line,rows,seed,drafted){return(q,w,h)=>{q.fillStyle=base;q.fillRect(0,0,w,h);const r=R(seed);const rh=h/rows;
  for(let j=0;j<rows;j++){let x=-r()*120;while(x<w){const bw=rh*(1.4+r()*2.2);const sh=['#00000010','#ffffff18','#00000020','#ffffff08'][(r()*4)|0];
    q.fillStyle=sh;q.fillRect(x,j*rh,bw,rh);q.strokeStyle=line;q.lineWidth=5;q.strokeRect(x+2,j*rh+2,bw-4,rh-4);
    if(drafted){q.strokeStyle='#00000022';q.lineWidth=3;q.strokeRect(x+14,j*rh+14,bw-28,rh-28)}x+=bw}}}}
/* ---------- mundo 3D ---------- */
const jr=new THREE.Scene();
const jAmb=new THREE.AmbientLight('#ffffff',1.2);jr.add(jAmb);const jDir=new THREE.DirectionalLight('#fff0d8',2.2);jDir.position.set(-6,10,7);jr.add(jDir);
const jCam=new THREE.PerspectiveCamera(46,W/H,.1,700);
const JS={day:skyTex([[0,'#3f8fd2'],[.6,'#a9dcf4'],[1,'#fbe9c4']]),gold:skyTex([[0,'#3a4f9a'],[.45,'#e98a5a'],[.8,'#ffc46a'],[1,'#ffe6a8']]),dusk:skyTex([[0,'#20194a'],[.5,'#7a3f74'],[.82,'#f08a5a'],[1,'#ffc078']])};
const JG={};['city','shop','mount','tunnel','pave'].forEach(k=>{JG[k]=new THREE.Group();jr.add(JG[k])});
const lime=['#eadfc4','#e2d2ae','#d8c59c','#efe6d0','#dccaa4'];
const groundT=canvasTex(512,512,ashlar('#cdb88e','#a8916a',6,5,false),30,30);
function gplane(g,mat,size=400){const m=new THREE.Mesh(new THREE.PlaneGeometry(size,size),mat);m.rotation.x=-Math.PI/2;g.add(m);return m}
const darkM=BM('#3a2a22');
function hs(g,x,z,w,h,d,c){const b=new THREE.Group();b.position.set(x,0,z);g.add(b);
  b.add(mesh(new THREE.BoxGeometry(w,h,d),T(c),[0,h/2,0],.015));b.add(mesh(new THREE.BoxGeometry(w+.2,.35,d+.2),T(mc(c,'#ffffff',.3)),[0,h+.17,0],.02));
  const dr=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.7),darkM);dr.position.set(w*.15,.85,d/2+.01);b.add(dr);
  const wn=new THREE.Mesh(new THREE.PlaneGeometry(.55,.55),darkM);wn.position.set(-w*.25,h*.68,d/2+.01);b.add(wn);
  if(h>4){const w2=wn.clone();w2.position.x=w*.25;b.add(w2)}
  const sd=new THREE.Mesh(new THREE.PlaneGeometry(.55,.55),darkM);sd.rotation.y=Math.sign(-x||1)*Math.PI/2;sd.position.set(Math.sign(-x||1)*(w/2+.01),h*.6,0);b.add(sd);return b}
function olive(g,x,z,s){g.add(tree(x,z,s,'#7f9a5e'))}
function rocky(g,x,z,r,sy,c){const m=mesh(SPH(r,22),T(c),[x,-r*sy*.2,z],.008);m.scale.set(1,sy,1);g.add(m);return m}
/* templo de Herodes */
function temple(g,x,z,s,done){const t=new THREE.Group();t.position.set(x,0,z);t.scale.setScalar(s);g.add(t);
  const platT=canvasTex(512,256,ashlar('#e3d3ac','#b8a27a',5,9,true),6,1);
  t.add(mesh(new THREE.BoxGeometry(44,7,34),T('#ffffff',{map:platT}),[0,3.5,0],.01));
  for(let i=0;i<16;i++){t.add(mesh(new THREE.CylinderGeometry(.35,.4,3.4,10),T('#f4ecda'),[-20+i*2.67,8.7,16],.05))}
  t.add(mesh(new THREE.BoxGeometry(44,.6,3),T('#e8dcc0'),[0,10.6,15.2],.02));
  t.add(mesh(new THREE.BoxGeometry(14,3,12),T('#efe6d0'),[0,8.5,-2],.02));
  t.add(mesh(new THREE.BoxGeometry(7,11,13),T('#f6f0e2'),[0,15.5,-4],.02));
  t.add(mesh(new THREE.BoxGeometry(12,14,2.4),T('#fbf6ea'),[0,17,3],.02));
  t.add(mesh(new THREE.BoxGeometry(12.4,.6,2.8),T('#ffcf4a'),[0,24.2,3],.03));
  t.add(mesh(new THREE.BoxGeometry(7.4,.5,13.4),T('#ffcf4a'),[0,21.2,-4],.03));
  const dr=new THREE.Mesh(new THREE.PlaneGeometry(3.4,7),BM('#5a3a24'));dr.position.set(0,13.5,4.22);t.add(dr);
  const fr=new THREE.Mesh(new THREE.PlaneGeometry(4.2,7.6),BM('#ffcf4a'));fr.position.set(0,13.7,4.215);t.add(fr);
  const sc={g:new THREE.Group(),crane:null};t.add(sc.g);
  if(!done){const wood=T('#9a6a38');
    for(let i=0;i<5;i++)for(const sd of[-1,1]){sc.g.add(mesh(new THREE.CylinderGeometry(.12,.12,16,6),wood,[sd*7.6,15,4.6-i*3.4],.1))}
    for(let k=0;k<4;k++){sc.g.add(mesh(new THREE.BoxGeometry(16,.18,.25),wood,[0,10+k*3.6,4.7],.1));for(const sd of[-1,1])sc.g.add(mesh(new THREE.BoxGeometry(.25,.18,14),wood,[sd*7.6,10+k*3.6,-2],.1))}
    const cr=new THREE.Group();cr.position.set(-13,7,6);t.add(cr);
    for(const sd of[-1,1]){const l=mesh(new THREE.CylinderGeometry(.22,.22,14,8),wood,[sd*1.6,6.5,0],.08);l.rotation.z=-sd*.12;cr.add(l)}
    const arm=mesh(new THREE.CylinderGeometry(.18,.18,10,8),wood,[3.5,13.2,0],.08);arm.rotation.z=-1.25;cr.add(arm);
    const wheel=mesh(new THREE.TorusGeometry(2,.22,6,18),wood,[0,2.2,1.4],.05);cr.add(wheel);
    const rope=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,5,5),BM('#5a3a24'));cr.add(rope);
    const blk=mesh(new THREE.BoxGeometry(2.6,1.3,1.4),T('#e6d6b0'),null,.04);cr.add(blk);sc.crane={cr,rope,blk,wheel}}
  return{t,sc}}
/* cidade */
gplane(JG.city,T('#ffffff',{map:groundT}));
const cityH=[];[-1,1].forEach(sd=>{for(let i=0;i<9;i++){const w=3+((i*7)%3),h=2.6+((i*5+(sd>0?2:0))%4)*.9;cityH.push(hs(JG.city,sd*(4.2+w/2)+sd*((i%2)*.6),-2-i*5.4,w,h,4.4,lime[(i+(sd>0?2:0))%5]))}});
for(let i=0;i<6;i++){olive(JG.city,(i%2?1:-1)*(9.5+i%3),-6-i*8,1.1+.2*(i%2))}
const TC=temple(JG.city,0,-120,1.25,true);
[[-40,-90,26,.45,'#b5a46e'],[42,-100,30,.45,'#c2ad74'],[0,-190,60,.35,'#a8b068']].forEach(a=>rocky(JG.city,...a));
for(let i=0;i<22;i++){const r=R(90+i);olive(JG.city,-60+r()*120,-150-r()*30,2.2)}
/* oficina */
const shopWall=canvasTex(512,512,ashlar('#c9b08a','#8f7756',7,12,false),3,2);
gplane(JG.shop,T('#ffffff',{map:canvasTex(512,512,ashlar('#a88a62','#7a6244',8,4,false),8,8)}),80);
{const b=new THREE.Mesh(new THREE.PlaneGeometry(40,24),T('#ffffff',{map:shopWall}));b.position.set(0,12,-6);JG.shop.add(b);
 const l=b.clone();l.rotation.y=Math.PI/2;l.position.set(-9,12,4);JG.shop.add(l);}
const bench=new THREE.Group();bench.position.set(1.2,0,-1.2);JG.shop.add(bench);
bench.add(mesh(new THREE.BoxGeometry(5.6,.35,1.8),T('#a8743c'),[0,1.6,0],.03));
for(const x of[-2.4,2.4])for(const z of[-.7,.7])bench.add(mesh(new THREE.BoxGeometry(.28,1.6,.28),T('#7a4e26'),[x,.8,z],.05));
bench.add(mesh(new THREE.BoxGeometry(3.4,.18,.7),T('#e0b878'),[-.3,1.87,.1],.05));
bench.add(mesh(new THREE.BoxGeometry(1.1,.8,.9),T('#e6d6b0'),[2,2.17,0],.04));
for(let i=0;i<6;i++){const pl=mesh(new THREE.BoxGeometry(.25,4.2,.6),T(i%2?'#c8955a':'#d8a868'),[-5+i*.42,2.1,-5.4],.04);pl.rotation.z=.14;JG.shop.add(pl)}
[[4.6,-4.4,1.6],[6.2,-3.8,1.2],[5.3,-2.2,1.0]].forEach(([x,z,s])=>JG.shop.add(mesh(new THREE.BoxGeometry(1.6*s,1*s,1.1*s),T('#e3d3ac'),[x,.5*s,z],.03)));
for(let i=0;i<4;i++){JG.shop.add(mesh(new THREE.BoxGeometry(.18,1.2,.1),T('#8a5a2b'),[-2+i*.7,5.2,-5.9],.06));JG.shop.add(mesh(new THREE.BoxGeometry(.5,.3,.12),T(i%2?'#8a8f9a':'#8a5a2b'),[-2+i*.7,5.9,-5.88],.06))}
const logs=[];for(let i=0;i<5;i++){const lg=mesh(new THREE.CylinderGeometry(.5,.55,6,14),T('#9a6a38'),[-3.5+(i%3)*1.05,.5+(i>2?.95:0),2.6],.04);lg.rotation.z=Math.PI/2;lg.rotation.y=.3;JG.shop.add(lg);logs.push(lg)}
const lampG=new THREE.PointLight('#ffb060',30,20,1.6);lampG.position.set(2,5,2);JG.shop.add(lampG);
/* monte do templo em obras */
gplane(JG.mount,T('#ffffff',{map:canvasTex(512,512,ashlar('#d2bf94','#ab9670',5,21,false),40,40)}));
const TM=temple(JG.mount,0,-26,1,false);
[[-24,-6,2.6,1.4],[-19,-2,2,1.2],[18,-4,2.6,1.3],[22,2,1.8,1]].forEach(([x,z,w,h])=>JG.mount.add(mesh(new THREE.BoxGeometry(w,h,w*.6),T('#e6d6b0'),[x,h/2,z],.03)));
[[-40,-70,30,.5,'#b5a46e'],[44,-80,34,.5,'#c2ad74']].forEach(a=>rocky(JG.mount,...a));
for(let i=0;i<14;i++){const r=R(200+i);olive(JG.mount,(r()<.5?-1:1)*(28+r()*20),-10-r()*40,1.6)}
/* túnel do muro ocidental (hoje) */
const tunT=canvasTex(1024,512,(q,w,h)=>{ashlar('#c8ae82','#8a7250',4,31,true)(q,w,h)},2,1);
gplane(JG.tunnel,T('#ffffff',{map:canvasTex(512,512,ashlar('#9a8466','#6a5640',6,8,false),10,10)}),120);
{const wl=new THREE.Mesh(new THREE.PlaneGeometry(80,6),T('#ffffff',{map:tunT}));wl.position.set(-3,3,-20);wl.rotation.y=Math.PI/2;JG.tunnel.add(wl);
 const vg_=new THREE.CylinderGeometry(4.2,4.2,80,24,1,true,0,Math.PI);vg_.rotateX(Math.PI/2);vg_.rotateZ(Math.PI/2);const vault=new THREE.Mesh(vg_,T('#8a7458',{side:THREE.DoubleSide}));vault.position.set(1,6,-20);JG.tunnel.add(vault);
 const rw=new THREE.Mesh(new THREE.PlaneGeometry(80,6),T('#9a8466'));rw.position.set(5.2,3,-20);rw.rotation.y=-Math.PI/2;JG.tunnel.add(rw)}
const bigStone=mesh(new THREE.BoxGeometry(.35,3.3,13.55),T('#d8c08e'),[-2.85,2.65,-8],.01);JG.tunnel.add(bigStone);
const tLamps=[];for(let i=0;i<6;i++){const p=new THREE.PointLight('#ffc070',18,14,1.5);p.position.set(3.2,5.8,4-i*9);JG.tunnel.add(p);JG.tunnel.add(mesh(SPH(.22,10),BM('#ffe0a0'),[3.6,6.2,4-i*9]));tLamps.push(p)}
/* rua sendo calçada */
gplane(JG.pave,T('#c9a86e'));
for(const sd of[-1,1])for(let i=0;i<7;i++){const w=3+(i%3),h=3+((i*3+(sd>0?1:0))%4)*.8;hs(JG.pave,sd*(4.4+w/2),-1-i*5.6,w,h,4.6,lime[(i+(sd>0?1:3))%5])}
const PV=[];for(let z=0;z>-40;z-=.82)for(let x=-3.6;x<=3.6;x+=.82)PV.push([x+(Math.abs(z/.82)%2?.41:0)*0,z]);
const pvM=new THREE.InstancedMesh(new THREE.BoxGeometry(.78,.16,.78),T('#fbf8ee'),PV.length);JG.pave.add(pvM);const pd=new THREE.Object3D();
function paveUpd(k){PV.forEach(([x,z],i)=>{const t=cl((k*44-(-z)-((x+3.6)*.4))/2.5);const e=bo(t);pd.position.set(x,.08-(1-cl(t*2))*0,z);pd.scale.setScalar(Math.max(.001,e));pd.rotation.y=(1-t)*.8;pd.updateMatrix();pvM.setMatrixAt(i,pd.matrix)});pvM.instanceMatrix.needsUpdate=true}
const JV={city:{sky:'day',g:'city'},cityDusk:{sky:'dusk',g:'city',amb:.85,dir:1.3,dcol:'#ffb080'},cityGold:{sky:'gold',g:'city',amb:1.05,dir:2.0,dcol:'#ffd090'},
  shop:{sky:null,bg:'#2a1c14',g:'shop',amb:.85,dir:1.3,dcol:'#ffcf90'},mount:{sky:'day',g:'mount'},mountGold:{sky:'gold',g:'mount',amb:1.05,dir:2.1,dcol:'#ffd090'},
  tunnel:{sky:null,bg:'#140c08',g:'tunnel',amb:.6,dir:.25,dcol:'#ffb060'},pave:{sky:'day',g:'pave',amb:1.25,dir:2.2}};
function J(v,s,cam,o={}){const L=JV[v];for(const k in JG)JG[k].visible=k===L.g;jr.background=L.sky?JS[L.sky]:new THREE.Color(L.bg);
  jAmb.intensity=L.amb||1.2;jDir.intensity=L.dir||2.2;jDir.color.set(L.dcol||'#fff0d8');
  if(TM.sc.crane){const c=TM.sc.crane,lift=o.lift??(.5+.5*Math.sin(s*.8));const ty=lerp(1,9,lift);c.blk.position.set(8.2,ty+.2+0*c.blk.position.y,0);c.blk.rotation.y=.2*Math.sin(s*1.3);
    c.rope.scale.y=Math.max(.05,(14.8-ty-.65)/5);c.rope.position.set(8.2,(14.8+ty+.65)/2,0);c.wheel.rotation.z=s*1.5}
  if(v==='pave')paveUpd(o.pave??1);
  jCam.position.set(...cam.pos);jCam.lookAt(...cam.look);jCam.fov=cam.fov||46;jCam.updateProjectionMatrix();jCam.updateMatrixWorld();renderer.render(jr,jCam);ctx.drawImage(glc,0,0)}
function at(wx,wz,wy=0){const g=new THREE.Vector3(wx,wy,wz);const q=projScr(g,jCam);return{x:q[0],y:q[1],sc:9.6/jCam.position.distanceTo(g)}}
/* ---------- 2D extras ---------- */
function backPerson(x,y,sc,col,hood,s,ph=0){ctx.save();ctx.translate(x,y+Math.abs(Math.sin(s*5+ph))*-6*sc);ctx.scale(sc,sc);ctx.lineJoin='round';
  ctx.fillStyle='rgba(25,15,38,.25)';ctx.beginPath();ctx.ellipse(0,0,80,18,0,0,TAU);ctx.fill();
  ctx.fillStyle=col;ctx.strokeStyle=INK;ctx.lineWidth=9;ctx.beginPath();ctx.moveTo(-70,-330);ctx.quadraticCurveTo(-110,-150,-96,0);ctx.lineTo(96,0);ctx.quadraticCurveTo(110,-150,70,-330);ctx.quadraticCurveTo(0,-370,-70,-330);ctx.closePath();ctx.fill();ctx.stroke();
  ctx.fillStyle=hood;ctx.beginPath();ctx.arc(0,-400,92,0,TAU);ctx.fill();ctx.stroke();ctx.beginPath();ctx.moveTo(-90,-400);ctx.quadraticCurveTo(-100,-300,-60,-300);ctx.lineTo(60,-300);ctx.quadraticCurveTo(100,-300,90,-400);ctx.fill();ctx.stroke();
  ctx.strokeStyle='rgba(25,15,38,.3)';ctx.lineWidth=5;ctx.beginPath();ctx.moveTo(-20,-310);ctx.lineTo(-30,-20);ctx.moveTo(25,-310);ctx.lineTo(32,-20);ctx.stroke();ctx.restore()}
function pin(x,y,sc,p){if(p<=0)return;ctx.save();ctx.translate(x,y);const k=bo(p);ctx.scale(sc*k,sc*k);ctx.fillStyle='#e5483b';ctx.strokeStyle=INK;ctx.lineWidth=8;
  ctx.beginPath();ctx.moveTo(0,0);ctx.bezierCurveTo(-40,-60,-60,-90,-60,-120);ctx.arc(0,-120,60,Math.PI,0);ctx.bezierCurveTo(60,-90,40,-60,0,0);ctx.fill();ctx.stroke();ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(0,-120,24,0,TAU);ctx.fill();ctx.stroke();ctx.restore()}
function worker(x,y,s,c){ctx.fillStyle=c;ctx.strokeStyle=INK;ctx.lineWidth=3;ctx.beginPath();ctx.arc(x,y-24,10*s,0,TAU);ctx.fill();ctx.stroke();rr(x-11*s,y-12*s,22*s,26*s,8*s);ctx.fill();ctx.stroke()}
function arrowUp(x,y,sc,s){ctx.save();ctx.translate(x,y+18*Math.sin(s*7));ctx.scale(sc,sc);ctx.fillStyle='#ffd23f';ctx.strokeStyle=INK;ctx.lineWidth=12;ctx.lineJoin='round';
  ctx.beginPath();ctx.moveTo(0,-150);ctx.lineTo(110,-30);ctx.lineTo(45,-30);ctx.lineTo(45,120);ctx.lineTo(-45,120);ctx.lineTo(-45,-30);ctx.lineTo(-110,-30);ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}
function measure(x1,y1,x2,y2,label,p){if(p<=0)return;const e=eo(p);const xm=lerp(x1,x2,.5);ctx.save();ctx.strokeStyle='#ffd23f';ctx.lineWidth=10;ctx.lineCap='round';
  const a=lerp(xm,x1,e),b=lerp(xm,x2,e),ya=lerp((y1+y2)/2,y1,e),yb=lerp((y1+y2)/2,y2,e);ctx.beginPath();ctx.moveTo(a,ya);ctx.lineTo(b,yb);ctx.stroke();
  for(const[px,py]of[[a,ya],[b,yb]]){ctx.beginPath();ctx.moveTo(px,py-34);ctx.lineTo(px,py+34);ctx.stroke()}ctx.restore();pill(label,xm,(y1+y2)/2-80,pr(p,.5,1),{size:64,bg:'#e5483b',pad:80})}
/* ---------- legendas ---------- */
const SEGS=[[0.05,2.49,'E se você vivesse em Jerusalém no tempo de Jesus?'],[2.96,4.20,'Hoje, você é Marcus,'],[4.54,5.86,'um carpinteiro do século um.'],
 [6.34,8.43,'Aqui, carpinteiro também trabalha com pedra.'],[8.98,10.79,'O Templo de Herodes está em obras,'],[10.95,12.34,'e as pedras são gigantes.'],
 [12.65,13.91,'Madeira é rara e cara.'],[14.27,15.34,'E pelas mesmas ruas,'],[15.51,17.58,'um carpinteiro de Nazaré ensina multidões.'],
 [18.16,18.68,'Décadas depois,'],[18.83,20.08,'o Templo fica pronto…'],[20.57,23.18,'e mais de dezoito mil trabalhadores ficam sem serviço.'],
 [23.70,24.49,'Sabe o que fizeram?'],[25.02,27.08,'Pediram pra calçar a cidade com pedra branca.'],[27.44,28.34,'E uma pedra do muro,'],
 [28.44,30.55,'com mais de treze metros, está lá até hoje.'],[31.13,32.37,'Você trabalharia nessa obra?'],[32.79,34.68,'Segue a página pro próximo E se!']];
const WORDS=[],CHUNKS=[];
SEGS.forEach(([a,b,t])=>{const ws=t.split(' ');const wt=ws.map(w=>/\d/.test(w)?4:(w.match(/[aeiouáéíóúâêôãõ]/gi)||[]).length+.6);const tot=wt.reduce((x,y)=>x+y,0);let c=a;const idx=[];
  ws.forEach((w,i)=>{const d=(b-a)*wt[i]/tot;WORDS.push({w:w.toUpperCase(),a:c,b:c+d});idx.push(WORDS.length-1);c+=d});for(let i=0;i<idx.length;i+=3)CHUNKS.push(idx.slice(i,i+3))});
CHUNKS.forEach(ch=>{ch.end=WORDS[ch[ch.length-1]].b;ch.start=WORDS[ch[0]].a});
function captions(s,y){let ch=null;for(const c of CHUNKS){if(s>=c.start-.05&&s<c.end+.25)ch=c}if(!ch)return;
  ctx.save();ctx.font=`900 72px ${FONT}`;ctx.textBaseline='middle';ctx.lineJoin='round';const sp=40;const ws=ch.map(i=>WORDS[i]);const wd=ws.map(o=>ctx.measureText(o.w).width);
  const total=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);const sc=Math.min(1,960/total);let x=540-total*sc/2;
  ws.forEach((o,i)=>{const on=s>=o.a&&s<o.b+.02;const k=on?1+.12*Math.sin(Math.PI*cl((s-o.a)/.18)):1;ctx.save();ctx.translate(x+wd[i]*sc/2,y);ctx.scale(sc*k,sc*k);ctx.textAlign='center';
    ctx.strokeStyle='#000';ctx.lineWidth=16;ctx.strokeText(o.w,0,0);ctx.fillStyle=on?'#ffd23f':'#ffffff';ctx.fillText(o.w,0,0);ctx.restore();x+=(wd[i]+sp)*sc});ctx.restore()}
/* ---------- planos ---------- */
const DUR=34.951;
const SH=[['A',0,2.72,1480],['B',2.72,6.1,1780],['C',6.1,8.7,1780],['D',8.7,12.5,1780],['E',12.5,14.1,1780],['F',14.1,17.9,1780],['G',17.9,20.3,1780],
  ['H',20.3,23.45,1780],['I',23.45,24.8,1780],['J',24.8,27.3,1780],['K',27.3,30.85,1780],['L',30.85,32.6,1480],['M',32.6,DUR,1780]];
function shotAt(s){for(const x of SH)if(s<x[2])return x;return SH[SH.length-1]}
function earthShot(s,ls,e,R0){setSpace({pos:[0,-.2,0],R:R0,tilt:23.4,spin:-1.2+s*.1,t:s,axis:false,cam:{pos:[0,lerp(.1,.5,e),lerp(9.4,5.0,e)],look:[0,lerp(0,.4,e),0],fov:40},light:[-7,5,8]});atmo.material.opacity=.3;blit(space,sCam);
  const pp=projScr(earth.grp.localToWorld(new THREE.Vector3(.25,.5,.83).normalize()),sCam);return pp}
function shotA(s,ls,p){const e=sst(pr(ls,0,2.72));const pp=earthShot(s,ls,e,1.36);pin(pp[0],pp[1],.9,pr(ls,.9,1.4));
  if(ls>1.3)pill('JERUSALÉM',pp[0],pp[1]+60,pr(ls,1.3,1.6),{size:44,bg:'#0f1426',pad:60});
  const pulse=1+.03*Math.sin(s*6);ctx.save();ctx.translate(540,0);ctx.scale(pulse,pulse);txt('E SE VOCÊ VIVESSE',0,250,{size:80,sw:18});txt('EM JERUSALÉM',0,375,{size:110,sw:22,fill:'#ffd23f'});txt('NO TEMPO DE JESUS?',0,500,{size:80,sw:18});ctx.restore();
  marcus(540,lerp(2300,2150,eo(pr(ls,0,.6))),.74,{s,expr:'smile',lookY:-1,arms:'hang'})}
function shotB(s,ls,p){J('city',s,{pos:[lerp(-1.2,1.2,p),2.4,lerp(12,10.5,p)],look:[0,3.6,-20]});
  marcus(560,lerp(2520,2470,p),2.05+.12*p,{s,expr:ls>1.6?'grin':'smile',look:-.3,arms:ls>1.8?'out':'hang',mallet:true,shadow:false});
  pill('MARCUS',540,250,pr(ls,.15,.45),{size:82,bg:'#8a4a2a',pad:100});pill('CARPINTEIRO · SÉC. I',540,400,pr(ls,1.8,2.1),{size:54,bg:'#e0b84a',fg:'#190f26'})}
function shotC(s,ls,p){J('shop',s,{pos:[lerp(1.6,.4,p),3.4,lerp(10,8.6,p)],look:[.6,2.4,-1.5]});
  const b=at(-.5,1.8);const hit=Math.max(0,Math.sin(s*9));marcus(b.x,b.y,b.sc,{s,expr:'grin',look:1,lookY:.2,arms:'out',mallet:true,malletRot:-.9+hit*.7});
  pill('MADEIRA',300,260,pr(ls,.2,.5),{size:56,bg:'#8a5a2b'});pill('+ PEDRA',760,260,pr(ls,1.2,1.5),{size:56,bg:'#9a8a6a'});pill('"TÉKTON" = CONSTRUTOR',540,400,pr(ls,1.6,1.9),{size:44,bg:'#0f1426'})}
function shotD(s,ls,p){J('mount',s,{pos:[lerp(-14,10,sst(p)),lerp(7,10,p),lerp(26,22,p)],look:[0,11,-26]},{lift:sst(pr(ls,.2,3.6))});
  pill('TEMPLO DE HERODES',540,250,pr(ls,.2,.5),{size:58,bg:'#c0281b'});pill('EM OBRAS',540,390,pr(ls,1.0,1.3),{size:56,bg:'#e0b84a',fg:'#190f26'});
  if(ls>2.2)pill('PEDRAS GIGANTES',540,1560,pr(ls,2.3,2.6),{size:52,bg:'#0f1426'});
  const b=at(6,12);marcus(b.x,b.y,b.sc*1.4,{s,expr:ls>2.2?'shock':'smile',look:-.6,lookY:-1,arms:ls>2.2?'shock':'hang',mallet:ls<=2.2})}
function shotE(s,ls,p){J('shop',s,{pos:[lerp(-1,-2.4,p),2.0,lerp(8,7,p)],look:[-3,1,2]});
  pill('MADEIRA RARA',540,260,pr(ls,.05,.3),{size:66,bg:'#8a5a2b',pad:90});pill('E CARA',540,410,pr(ls,.7,.95),{size:60,bg:'#c0281b'});
  for(let i=0;i<3;i++){const a=pr(ls,.8+i*.15,1.0+i*.15);if(a>0){ctx.save();ctx.translate(800+i*60,900-i*30);ctx.scale(bo(a),bo(a));ctx.fillStyle='#ffcc33';ctx.strokeStyle=INK;ctx.lineWidth=8;ctx.beginPath();ctx.arc(0,0,48,0,TAU);ctx.fill();ctx.stroke();ctx.lineWidth=5;ctx.beginPath();ctx.arc(0,0,30,0,TAU);ctx.stroke();ctx.restore()}}
  marcus(300,2380,1.6,{s,expr:'hmm',look:1,lookY:-.4,arms:'cross',shadow:false})}
function shotF(s,ls,p){J('city',s,{pos:[lerp(2,.5,p),3.2,lerp(5,2.5,p)],look:[0,2.6,-30]});
  const cols=[['#b8604a','#e8d8b8'],['#5a7aa8','#d8c8a0'],['#8a9a5a','#efe4cc'],['#a87a4a','#e0d0b0'],['#7a5a8a','#efe4cc'],['#c08a4a','#d8c8a0']];
  const lead=at(.2,-24+ls*.6);backPerson(lead.x,lead.y,lead.sc*.9,'#f4efe4','#3f6fb0',s,0);
  const crowd=[];for(let i=0;i<14;i++){const r=R(300+i);crowd.push([-2.8+r()*5.6,-6-r()*15+ls*.6,i])}crowd.sort((a,b)=>a[1]-b[1]);crowd.forEach(([wx,wz,i])=>{const q=at(wx,wz);const c=cols[i%6];backPerson(q.x,q.y,q.sc*.85,c[0],c[1],s,i)})
  pill('NAZARÉ ➜ JERUSALÉM',540,250,pr(ls,1.4,1.7),{size:52,bg:'#0f1426'});pill('MULTIDÕES',540,390,pr(ls,2.6,2.9),{size:60,bg:'#3f6fb0'});
  marcus(870,lerp(2240,2200,p),1.35,{s,expr:'smile',look:-1,lookY:-.4,arms:'hang',plank:true,shadow:false})}
function shotG(s,ls,p){J('cityGold',s,{pos:[0,lerp(2.6,6,sst(p)),lerp(14,4,p)],look:[0,lerp(6,14,p),-120]});
  ctx.fillStyle=`rgba(10,5,25,${.25*p})`;ctx.fillRect(0,0,W,H);
  pill('DÉCADAS DEPOIS…',540,250,pr(ls,.1,.4),{size:58,bg:'#0f1426'});pill('TEMPLO PRONTO',540,390,pr(ls,1.1,1.4),{size:62,bg:'#e0b84a',fg:'#190f26'});
  const v=ctx.createRadialGradient(540,960,300,540,960,1100);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,`rgba(0,0,0,${.3+.3*p})`);ctx.fillStyle=v;ctx.fillRect(0,0,W,H)}
function shotH(s,ls,p){J('mountGold',s,{pos:[lerp(8,-6,p),6,lerp(30,26,p)],look:[0,9,-26]});ctx.fillStyle='rgba(15,10,30,.5)';ctx.fillRect(0,0,W,H);
  const n=Math.round(18000*sst(pr(ls,.2,2.4)));txt(n.toLocaleString('pt-BR'),540,300,{size:150,sw:22,fill:'#ffd23f'});pill('TRABALHADORES',540,450,pr(ls,.3,.6),{size:54,bg:'#0f1426'});
  const shown=Math.round(150*sst(pr(ls,.2,2.4)));for(let i=0;i<shown;i++){const cx=150+(i%15)*56,cy=600+Math.floor(i/15)*62;const gone=ls>2.5&&((i*37)%150)/150<pr(ls,2.5,3.1);worker(cx,cy-(gone?20*pr(ls,2.5,3.1):0),1,gone?'#7a7a88':'#e0b84a')}
  pill('SEM SERVIÇO',540,1300,pr(ls,2.4,2.7),{size:64,bg:'#c0281b',pad:90});
  marcus(820,2280,1.3,{s,expr:'sad',look:-.6,lookY:-.6,arms:'hang',mallet:true,malletRot:.9,shadow:false})}
function shotI(s,ls,p){J('cityDusk',s,{pos:[lerp(.8,-.6,p),2.4,9],look:[0,3.4,-20]});
  const z=1+.12*sst(p);marcus(540,2700,2.6*z,{s,expr:'hmm',look:.8,lookY:-.4,arms:'face',shadow:false});
  pill('?',540,330,pr(ls,.2,.5),{size:130,bg:'#2a1d5e',pad:80})}
function shotJ(s,ls,p){J('pave',s,{pos:[lerp(-.6,.6,p),lerp(3.2,4.2,p),lerp(9,6.5,p)],look:[0,.5,-14]},{pave:sst(pr(ls,.1,2.3))});
  pill('RUAS DE',540,250,pr(ls,.6,.9),{size:56,bg:'#0f1426'});pill('PEDRA BRANCA',540,390,pr(ls,1.0,1.3),{size:70,bg:'#f4efe4',fg:'#190f26',pad:90});
  const b=at(-1.0,-.8);marcus(b.x,b.y,b.sc,{s,expr:'grin',look:-.4,lookY:.4,arms:'hips',mallet:false})}
function shotK(s,ls,p){J('tunnel',s,{pos:[lerp(2.6,1.6,p),2.6,lerp(10,4,sst(p))],look:[-2.8,2.8,lerp(-8,-9,p)],fov:lerp(58,50,p)});
  tLamps.forEach((l,i)=>l.intensity=18*(1+.06*Math.sin(s*9+i)));
  pill('HOJE',540,250,pr(ls,.1,.4),{size:66,bg:'#e5483b',pad:90});pill('TÚNEL DO MURO OCIDENTAL',540,390,pr(ls,.5,.8),{size:44,bg:'#0f1426'});
  const a=projScr(new THREE.Vector3(-2.65,4.35,-1.25),jCam),b=projScr(new THREE.Vector3(-2.65,4.35,-14.75),jCam);
  {const P=[[-2.66,1.0,-1.225],[-2.66,4.3,-1.225],[-2.66,4.3,-14.775],[-2.66,1.0,-14.775]].map(v=>projScr(new THREE.Vector3(...v),jCam));const gl=pr(ls,.9,1.4)*(.75+.25*Math.sin(s*8));if(gl>0){ctx.save();ctx.globalAlpha=gl;ctx.fillStyle='rgba(255,210,63,.28)';ctx.strokeStyle='#ffd23f';ctx.lineWidth=8;ctx.beginPath();P.forEach((q,i)=>i?ctx.lineTo(...q):ctx.moveTo(...q));ctx.closePath();ctx.fill();ctx.stroke();ctx.restore()}}
  measure(a[0],a[1]-20,b[0],b[1]-20,'13,5 METROS',pr(ls,1.0,2.0));
  const m=at(-1.3,-.6);marcus(m.x,m.y,m.sc,{s,expr:ls>1.6?'shock':'smile',look:-1,lookY:-1,arms:ls>1.6?'shock':'hang'})}
function shotL(s,ls,p){const e=.4+.6*sst(p);const pp=earthShot(s,ls,e,1.36);pin(pp[0],pp[1],.9,1);
  txt('VOCÊ TRABALHARIA',540,280,{size:84,sw:18,alpha:pr(ls,0,.3)});txt('NESSA OBRA?',540,400,{size:110,sw:22,fill:'#ffd23f',alpha:pr(ls,.2,.5)});
  marcus(540,lerp(2150,2120,p),.74,{s,expr:'hmm',look:Math.sin(s*2),lookY:-.6,arms:'cross'})}
function shotM(s,ls,p){J('cityDusk',s,{pos:[lerp(-1,1,p),2.6,lerp(11,9.5,p)],look:[0,3.8,-20]});
  const k=bo(pr(ls,.05,.4));ctx.save();ctx.translate(540,470);ctx.scale(k,k);ctx.rotate(-.04);ctx.fillStyle='#e5483b';ctx.strokeStyle=INK;ctx.lineWidth=12;rr(-430,-170,860,340,48);ctx.fill();ctx.stroke();
  txt('SEGUE PRO',0,-60,{size:96,sw:16});txt('PRÓXIMO E SE',0,70,{size:100,sw:16,fill:'#ffd23f'});ctx.restore();
  if(ls>.3)arrowUp(540,860,.8,s);
  const b=at(0,1.5);marcus(b.x,b.y,b.sc*1.25,{s,expr:'grin',look:0,arms:'wave'})}
const SHF={A:shotA,B:shotB,C:shotC,D:shotD,E:shotE,F:shotF,G:shotG,H:shotH,I:shotI,J:shotJ,K:shotK,L:shotL,M:shotM};
window.renderFrame=(f,q)=>{
  const s=f/FPS;const sh=shotAt(s);const ls=s-sh[1],p=cl(ls/(sh[2]-sh[1]));
  ctx.clearRect(0,0,W,H);SHF[sh[0]](s,ls,p);
  const vg=ctx.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,H*.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(10,5,25,.28)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  captions(s,sh[3]);
  if(sh[1]>0&&ls<.12){ctx.fillStyle=`rgba(255,255,255,${.5*(1-ls/.12)})`;ctx.fillRect(0,0,W,H)}
  return main.toDataURL('image/jpeg',q||.92);
};
/* capa: quadro limpo + título */
window.renderCover=()=>{const s=2.0;ctx.clearRect(0,0,W,H);
  J('mountGold',s,{pos:[-8,6,44],look:[0,14,-26],fov:50},{lift:.7});
  const g=ctx.createLinearGradient(0,0,0,700);g.addColorStop(0,'rgba(20,10,30,.55)');g.addColorStop(1,'rgba(20,10,30,0)');ctx.fillStyle=g;ctx.fillRect(0,0,W,700);
  marcus(600,1670,1.15,{s,expr:'grin',look:-.3,lookY:-.3,arms:'out',mallet:true,shadow:true});
  pill('E SE…?',540,330,1,{size:70,bg:'#e5483b',pad:90});
  txt('JERUSALÉM NO',540,490,{size:104,sw:24});txt('TEMPO DE JESUS?',540,615,{size:94,sw:24,fill:'#ffd23f'});
  return main.toDataURL('image/jpeg',.95)};
window.ready=true;
</script></body></html>
