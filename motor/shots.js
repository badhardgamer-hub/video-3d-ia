const atmo=earth.tilt.children[1];
const TCH={shirt:'#cfe3f5',pants:'#4a4a5a',teacher:true};
function prof(x,y,sc,o){bean(x,y,sc,Object.assign({},TCH,o))}
function canvasTex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;return t}
/* ---------- sala de aula ---------- */
const cls=new THREE.Scene();const cAmb=new THREE.AmbientLight('#ffffff',1.2);cls.add(cAmb);const cDir=new THREE.DirectionalLight('#fff4e0',1.8);cDir.position.set(6,9,8);cls.add(cDir);
const cCam=new THREE.PerspectiveCamera(46,W/H,.1,300);
const CG={room:new THREE.Group(),india:new THREE.Group()};cls.add(CG.room);cls.add(CG.india);
{const fl=canvasTex(512,512,(q,w,h)=>{for(let i=0;i<8;i++){q.fillStyle=i%2?'#b07a48':'#a06c3c';q.fillRect(0,i*64,w,64);q.strokeStyle='#7a4e2a';q.lineWidth=3;q.strokeRect(0,i*64,w,64)}});fl.wrapS=fl.wrapT=THREE.RepeatWrapping;fl.repeat.set(6,6);
 const f=new THREE.Mesh(new THREE.PlaneGeometry(60,60),T('#ffffff',{map:fl}));f.rotation.x=-Math.PI/2;CG.room.add(f);
 CG.room.add(mesh(new THREE.BoxGeometry(60,24,.4),T('#f2e6c8'),[0,12,-7],0));
 CG.room.add(mesh(new THREE.BoxGeometry(60,1.6,.5),T('#8a5a2b'),[0,.8,-6.8],0));
 for(const x of[-14,14]){CG.room.add(mesh(new THREE.BoxGeometry(5,6,.3),T('#bfe6ff'),[x,9,-6.7],.02));CG.room.add(mesh(new THREE.BoxGeometry(.25,6,.35),T('#ffffff'),[x,9,-6.6],0));CG.room.add(mesh(new THREE.BoxGeometry(5,.25,.35),T('#ffffff'),[x,9,-6.6],0))}
 const clock=mesh(new THREE.CylinderGeometry(.9,.9,.2,24),T('#ffffff'),[8.5,13.2,-6.7],.06);clock.rotation.x=Math.PI/2;CG.room.add(clock)}
const boardC=document.createElement('canvas');boardC.width=1600;boardC.height=800;const bg_=boardC.getContext('2d');const boardT=new THREE.CanvasTexture(boardC);boardT.colorSpace=THREE.SRGBColorSpace;
CG.room.add(mesh(new THREE.BoxGeometry(17,8.6,.3),T('#6b4423'),[0,8.4,-6.7],.01));
const board=new THREE.Mesh(new THREE.PlaneGeometry(16,8),new THREE.MeshBasicMaterial({map:boardT}));board.position.set(0,8.4,-6.5);CG.room.add(board);
function drawBoard(fn){bg_.fillStyle='#2f5a42';bg_.fillRect(0,0,1600,800);bg_.globalAlpha=.08;bg_.fillStyle='#fff';for(let i=0;i<40;i++)bg_.fillRect((i*197)%1600,(i*83)%800,160,6);bg_.globalAlpha=1;
  bg_.fillStyle='#f4f4ee';bg_.strokeStyle='#f4f4ee';bg_.textAlign='center';bg_.textBaseline='middle';bg_.lineCap='round';fn(bg_);boardT.needsUpdate=true}
function chalkTxt(t,x,y,size,a=1){bg_.save();bg_.globalAlpha=a;bg_.font=`700 ${size}px "DejaVu Sans",sans-serif`;bg_.fillText(t,x,y);bg_.restore()}
const DESK=[];for(let r=0;r<3;r++)for(let c=-2;c<=2;c++){if(r===0&&Math.abs(c)<1)continue;const g=new THREE.Group();g.position.set(c*3.4,0,2.5+r*3.2);
  g.add(mesh(new THREE.BoxGeometry(2.2,.15,1.3),T('#c89058'),[0,1.6,0],.04));for(const a of[-.95,.95])for(const b of[-.5,.5])g.add(mesh(new THREE.BoxGeometry(.12,1.6,.12),T('#5a5a66'),[a,.8,b],.08));
  g.add(mesh(new THREE.BoxGeometry(.9,.06,1.1),T('#ffffff'),[.3,1.71,0],.04));CG.room.add(g);DESK.push(g)}
const tdesk=new THREE.Group();tdesk.position.set(5.2,0,-3.4);CG.room.add(tdesk);tdesk.add(mesh(new THREE.BoxGeometry(3.6,1.8,1.6),T('#8a5a2b'),[0,.9,0],.03));
for(let i=0;i<5;i++)tdesk.add(mesh(new THREE.BoxGeometry(1.1,.05,1.4),T('#ffffff'),[-.6,1.83+i*.06,0],.02));tdesk.add(mesh(SPH(.32,14),T('#e5483b'),[1,2.1,0],.06));
/* Índia antiga */
{const g=new THREE.Mesh(new THREE.PlaneGeometry(300,300),T('#e2b874'));g.rotation.x=-Math.PI/2;CG.india.add(g);
 const st=new THREE.Group();st.position.set(0,0,-22);CG.india.add(st);st.add(mesh(new THREE.CylinderGeometry(9,9.5,1.6,32),T('#e8d8b8'),[0,.8,0],.01));
 const dome=mesh(new THREE.SphereGeometry(7,32,16,0,TAU,0,Math.PI/2),T('#f4ead4'),[0,1.6,0],.01);st.add(dome);st.add(mesh(new THREE.BoxGeometry(2,1,2),T('#d8b878'),[0,9.1,0],.03));
 for(let i=0;i<3;i++)st.add(mesh(new THREE.CylinderGeometry(1.4-i*.4,1.4-i*.4,.3,16),T('#e0b84a'),[0,9.9+i*.6,0],.04));st.add(mesh(new THREE.CylinderGeometry(.1,.1,2,8),T('#8a5a2b'),[0,11.8,0],.06));
 for(let i=-3;i<=3;i++)if(i)CG.india.add(mesh(new THREE.CylinderGeometry(.45,.5,6,12),T('#c98a4a'),[i*3.2,3,-8],.04));
 CG.india.add(mesh(new THREE.BoxGeometry(22,.8,1.6),T('#b8603a'),[0,6.4,-8],.02));
 CG.india.add(palm(-9,-3,1.4,-.4));CG.india.add(palm(10,-4,1.5,.4));CG.india.add(palm(-15,-14,1.7,.3));CG.india.add(palm(16,-16,1.6,-.3))}
const SKY={room:new THREE.Color('#f2e6c8'),india:skyTex([[0,'#e07a3a'],[.5,'#ffb35a'],[1,'#ffe0a0']])};
function scene(v,s,cam,o={}){CG.room.visible=v==='room';CG.india.visible=v==='india';cls.background=SKY[v];cAmb.intensity=o.amb??1.2;cDir.intensity=o.dir??1.8;
  cCam.position.set(...cam.pos);cCam.lookAt(...cam.look);cCam.fov=cam.fov||46;cCam.updateProjectionMatrix();cCam.updateMatrixWorld();renderer.render(cls,cCam);ctx.drawImage(glc,0,0)}
const CAM0={pos:[0,2.2,10],look:[0,3,0],fov:46};
cCam.position.set(...CAM0.pos);cCam.lookAt(...CAM0.look);cCam.updateProjectionMatrix();cCam.updateMatrixWorld();
function beanAt(wx,wz){const g=new THREE.Vector3(wx,0,wz);const q=projScr(g,cCam);return{x:q[0],y:q[1],sc:9.6/cCam.position.distanceTo(g)}}
/* ---------- legendas ---------- */
const SEGS=[[0.15,2.43,'E se o zero nunca tivesse sido inventado?'],[3.36,3.71,'Hoje,'],[4.01,5.97,'você vai ser professor de matemática.'],[6.88,7.81,'É dia de prova.'],
 [8.74,10.56,'Você vai escrever o ano na lousa…'],[10.77,11.93,'dois mil e vinte e seis.'],[12.88,13.55,'Mas como,'],[13.81,14.47,'sem o zero?'],[15.40,15.67,'Mil,'],[15.93,16.26,'cem,'],
 [16.52,18.00,'dez e um ficariam iguais:'],[18.26,18.96,'só um "1".'],[19.94,21.50,'Seu salário de mil reais?'],[22.42,23.21,'Vira um real.'],[24.15,25.05,'E o seu celular?'],
 [25.91,27.51,'Ele pensa em zeros e uns.'],[28.46,29.20,'Sem o zero…'],[29.45,30.27,'a tela apaga.'],[31.22,32.60,'Mas um homem mudou tudo…'],[32.84,34.64,'e quase ninguém lembra o nome dele.'],
 [35.59,36.34,'Brahmagupta,'],[36.65,37.18,'na Índia,'],[37.45,39.04,'no ano 628,'],[39.33,40.91,'escreveu as regras do zero.'],[41.86,42.38,'E você:'],[42.74,43.88,'viveria sem o zero?']];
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
function bigZero(x,y,r,s,brk){ctx.save();ctx.translate(x,y);ctx.lineWidth=60;ctx.lineCap='round';
  if(brk<=0){ctx.rotate(Math.sin(s*2)*.15);ctx.strokeStyle=INK;ctx.lineWidth=86;ctx.beginPath();ctx.ellipse(0,0,r*.7,r,0,0,TAU);ctx.stroke();ctx.strokeStyle='#ffd23f';ctx.lineWidth=60;ctx.stroke()}
  else{const rn=R(4);for(let i=0;i<10;i++){const a0=i/10*TAU,a1=a0+TAU/10-.08;const d=brk*(200+rn()*300),ang=(a0+a1)/2;ctx.save();ctx.translate(Math.cos(ang)*d,Math.sin(ang)*d+brk*brk*500);ctx.rotate(brk*(rn()-.5)*6);
    ctx.globalAlpha=1-brk*.7;ctx.strokeStyle=INK;ctx.lineWidth=86;ctx.beginPath();ctx.ellipse(0,0,r*.7,r,0,a0,a1);ctx.stroke();ctx.strokeStyle='#ffd23f';ctx.lineWidth=60;ctx.stroke();ctx.restore()}}ctx.restore()}
function phone(x,y,sc,s,stage){ctx.save();ctx.translate(x,y);ctx.scale(sc,sc);ctx.fillStyle='#1a1d2a';ctx.strokeStyle=INK;ctx.lineWidth=10;rr(-230,-440,460,880,60);ctx.fill();ctx.stroke();
  ctx.save();rr(-200,-390,400,760,30);ctx.clip();
  if(stage<1){ctx.fillStyle='#0a2a1a';ctx.fillRect(-200,-390,400,760);ctx.font=`800 40px "DejaVu Sans Mono",monospace`;ctx.textAlign='center';const r=R(7);
    for(let row=0;row<16;row++)for(let c=0;c<8;c++){const bit=r()<.5?'0':'1';const gone=bit==='0'&&r()<stage*1.4;if(!gone){ctx.fillStyle=bit==='1'?'#7fffa0':'#3fd070';ctx.fillText(bit,-175+c*50,-350+row*46+((s*80)%46))}}}
  if(stage>=.6){const g=cl((stage-.6)/.4);const r=R(Math.floor(s*30));for(let i=0;i<220;i++){ctx.fillStyle=`hsla(${r()*360},80%,${40+r()*40}%,${g})`;ctx.fillRect(-200+r()*400,-390+r()*760,8+r()*40,4+r()*10)}
    ctx.fillStyle=`rgba(255,255,255,${.25*g*(.5+.5*Math.sin(s*50))})`;ctx.fillRect(-200,-390+((s*600)%760),400,30)}
  ctx.restore();ctx.restore()}
function paycheck(x,y,v,p){if(p<=0)return;ctx.save();ctx.translate(x,y);const k=bo(p);ctx.scale(k,k);ctx.rotate(-.04);ctx.fillStyle='#fffbe8';ctx.strokeStyle=INK;ctx.lineWidth=9;rr(-400,-180,800,360,24);ctx.fill();ctx.stroke();
  ctx.fillStyle='#2f7a3a';rr(-400,-180,800,70,24);ctx.fill();txt('CONTRACHEQUE',0,-145,{size:40,sw:0});txt('SALÁRIO:',-200,-30,{size:46,sw:0,fill:INK});txt(v,120,70,{size:100,sw:10,fill:'#c0281b'});ctx.restore()}
/* ---------- planos ---------- */
const DUR=44.76;
const SH=[['A',0,2.9,1480],['B',2.9,6.42,1780],['C',6.42,8.28,1780],['D',8.28,12.4,1780],['E',12.4,14.94,1780],['F',14.94,19.45,1780],['G',19.45,23.68,1780],['H',23.68,30.75,1780],['I',30.75,35.12,1780],['J',35.12,41.38,1780],['K',41.38,DUR,1780]];
function shotAt(s){for(const x of SH)if(s<x[2])return x;return SH[SH.length-1]}
function room(s,cam,board,o){drawBoard(board);scene('room',s,cam,o)}
function shotA(s,ls,p){
  setSpace({pos:[0,-.3,0],R:1.36,tilt:23.4,spin:s*.6,t:s,axis:false,cam:{pos:[0,0,9.6-1.2*p],look:[0,0,0],fov:40},light:[-7,5,8]});atmo.material.opacity=.3;blit(space,sCam);
  bigZero(540,1080,300*(1+.04*Math.sin(s*5)),s,sst(pr(ls,1.6,2.8)));
  const pulse=1+.03*Math.sin(s*6);ctx.save();ctx.translate(540,0);ctx.scale(pulse,pulse);txt('E SE O ZERO',0,250,{size:118,sw:22});txt('NÃO',0,385,{size:118,sw:22});txt('EXISTISSE?',0,520,{size:132,sw:22,fill:'#ffd23f'});ctx.restore();
}
function shotB(s,ls,p){
  room(s,{pos:[lerp(-2,1,p),3.6,lerp(13,11,p)],look:[0,4.6,-4]},g=>{chalkTxt('MATEMÁTICA',800,300,80);chalkTxt('2 + 2 = 4',800,470,90)});
  prof(560,2470,2.0,{s,expr:ls>1.2?'grin':'smile',look:-.2,arms:'hang',shadow:false});
  pill('HOJE VOCÊ É…',540,250,pr(ls,.15,.45),{size:66,pad:90});pill('PROFESSOR DE MATEMÁTICA',540,400,pr(ls,1.2,1.5),{size:48,bg:'#3a6b4a'});
}
function shotC(s,ls,p){
  room(s,{pos:[lerp(6,3,p),6.5,17],look:[0,3,0]},g=>{chalkTxt('PROVA',800,330,130);chalkTxt('BOA SORTE!',800,520,70)});
  const b=beanAt(2.6,-3.2);prof(b.x,b.y,b.sc,{s,expr:'grin',arms:'up',chalk:true});
  pill('DIA DE PROVA',540,250,pr(ls,.1,.4),{size:72,bg:'#c0281b',pad:90});
}
function shotD(s,ls,p){
  const w=pr(ls,2.4,3.6);room(s,{pos:[lerp(-.6,.6,p),5.0,10.5],look:[0,6.8,-6]},g=>{chalkTxt('ANO:',800,230,90);
    const xs=[650,750,850,950];['2','?','2','6'].forEach((d,i)=>{const a=pr(ls,2.5+i*.25,2.7+i*.25);if(a>0){if(d==='?'){g.save();g.setLineDash([16,16]);g.lineWidth=10;g.strokeRect(xs[i]-42,320,84,130);g.restore()}else chalkTxt(d,xs[i],390,160,a)}})});
  const b={x:270,y:2060,sc:1.0};prof(b.x,b.y,b.sc,{shadow:false,s,expr:ls>3.4?'hmm':'smile',look:1,lookY:-.6,arms:ls>2.3?'up':'hang',chalk:true});
}
function shotE(s,ls,p){
  room(s,{pos:[0,5.2,7],look:[0,6.5,-6]},g=>{['2','','2','6'].forEach((d,i)=>{if(d)chalkTxt(d,650+i*100,390,160);else{g.save();g.setLineDash([16,16]);g.lineWidth=10;g.strokeRect(708,320,84,130);g.restore()}})});
  prof(540,2520+20*Math.sin(ls*2),2.2+.25*p,{s,expr:'shock',look:0,lookY:-.4,arms:'face',sweat:1,shadow:false});
  pill('SEM O ZERO?',540,250,pr(ls,.9,1.2),{size:78,bg:'#c0281b',pad:90});
}
function shotF(s,ls,p){
  room(s,{pos:[lerp(1.5,-1.5,p),5.6,10],look:[0,7.6,-6]},g=>{const k=[pr(ls,.2,.5),pr(ls,.8,1.1),pr(ls,1.4,1.8)];
    const vals=[['1000','100','10','1'],['1','1','1','1']];const m=sst(pr(ls,2.0,3.2));
    vals[0].forEach((v,i)=>{const t=m>.5?'1':v;chalkTxt(t,[620,980,620,980][i],[300,300,520,520][i],lerp(130,170,m),i===0||k[Math.min(i-1,2)]>0?1:0)})});
  const b=beanAt(5.5,-3);prof(b.x,b.y,b.sc,{s,expr:ls>2.6?'shock':'hmm',look:-1,lookY:-.6,arms:'cross'});
  pill('TODOS IGUAIS',540,250,pr(ls,2.9,3.2),{size:70,bg:'#c0281b',pad:90});
}
function shotG(s,ls,p){
  room(s,{pos:[lerp(7,6,p),4.2,lerp(5,3,p)],look:[5.2,1.8,-3.4]},g=>{chalkTxt('2 6',800,400,150)});
  const drop=sst(pr(ls,2.6,3.2));paycheck(540,700,drop>.5?'R$ 1':'R$ 1000',pr(ls,.3,.7));
  if(drop>0&&drop<1){ctx.save();ctx.globalAlpha=1-drop;txt('000',720,740,{size:110,fill:'#c0281b',sw:10});ctx.restore()}
  prof(330,2440,1.7,{s,expr:drop>.5?'shock':'smile',look:1,lookY:-.6,arms:drop>.5?'face':'hang',shadow:false,sweat:drop>.5?1:0});
}
function shotH(s,ls,p){
  room(s,{pos:[Math.sin(ls*.6)*1.5,3.6,12-ls*.4],look:[0,4,-4]},g=>{chalkTxt('0 1 0 1',800,400,140)},{amb:.9});
  ctx.fillStyle='rgba(10,10,30,.35)';ctx.fillRect(0,0,W,H);
  const st=cl((ls-3.0)/3.6);const shake=st>.5?Math.sin(s*80)*6:0;phone(540+shake,900,1.15+.04*Math.sin(s*2),s,st);
  pill('ZEROS E UNS',540,250,pr(ls,2.3,2.6)*(1-pr(ls,4.6,4.8)),{size:66,bg:'#0f6b3a',pad:90});pill('ERRO!',540,250,pr(ls,5.6,5.9),{size:90,bg:'#c0281b',pad:110});
  prof(860,2150,1.1,{s,expr:st>.6?'shock':'hmm',look:-1,lookY:-.4,arms:'hang',shadow:false});
}
function shotI(s,ls,p){
  room(s,{pos:[lerp(-1,1,p),3.4,lerp(12,10,p)],look:[0,4.4,-4]},g=>{},{amb:.35,dir:.3});
  const sx=540+Math.sin(ls*1.3)*60;const grd=ctx.createRadialGradient(sx,1100,40,sx,1100,520);grd.addColorStop(0,'rgba(0,0,0,0)');grd.addColorStop(1,'rgba(8,6,20,.55)');ctx.fillStyle=grd;ctx.fillRect(0,0,W,H);
  ctx.save();ctx.globalAlpha=.25;const cone=ctx.createLinearGradient(sx,0,sx,1500);cone.addColorStop(0,'#fff8d0');cone.addColorStop(1,'rgba(255,248,208,0)');ctx.fillStyle=cone;ctx.beginPath();ctx.moveTo(sx-60,0);ctx.lineTo(sx+60,0);ctx.lineTo(sx+330,1500);ctx.lineTo(sx-330,1500);ctx.closePath();ctx.fill();ctx.restore();
  const sil=pr(ls,1.4,2.2);if(sil>0){ctx.save();ctx.globalAlpha=sil;ctx.fillStyle='#1a1426';ctx.translate(sx,1500);ctx.beginPath();ctx.arc(0,-480,110,0,TAU);ctx.fill();rr(-95,-370,190,250,80);ctx.fill();rr(-80,-130,160,130,30);ctx.fill();
    ctx.beginPath();ctx.ellipse(0,-560,130,60,0,Math.PI,0);ctx.fill();ctx.restore()}
  pill('QUEM?',540,300,pr(ls,2.4,2.7),{size:100,bg:'#2a1d5e',pad:110});
}
function shotJ(s,ls,p){
  scene('india',s,{pos:[lerp(-3,2,p),3.2,lerp(16,12,p)],look:[0,5,-10]});
  ctx.save();const k=bo(pr(ls,.2,.7));ctx.translate(540,900);ctx.scale(k,k);ctx.fillStyle='#f4e2b0';ctx.strokeStyle=INK;ctx.lineWidth=9;rr(-380,-300,760,600,20);ctx.fill();ctx.stroke();
  for(const sd of[-1,1]){ctx.fillStyle='#c89a5a';rr(sd*380-30,-320,60,640,26);ctx.fill();ctx.stroke()}
  txt('BRAHMAGUPTA',0,-220,{size:62,sw:0,fill:'#8a2a1a'});txt('ÍNDIA · ANO 628',0,-140,{size:44,sw:0,fill:'#5a3a2a',alpha:pr(ls,1.2,1.6)});
  ['a + 0 = a','a − 0 = a','a × 0 = 0'].forEach((t,i)=>txt(t,0,-20+i*100,{size:70,sw:0,fill:'#2a1a10',alpha:pr(ls,3.8+i*.45,4.1+i*.45)}));ctx.restore();
  pill('AS REGRAS DO ZERO',540,250,pr(ls,4.0,4.3),{size:60,bg:'#e0b84a',fg:'#190f26'});
  ctx.save();ctx.globalAlpha=.6*(1-pr(ls,0,.8));ctx.fillStyle='#fff8d0';ctx.fillRect(0,0,W,H);ctx.restore();
}
function shotK(s,ls,p){
  room(s,{pos:[lerp(1,-1,p),4.4,lerp(13,11.5,p)],look:[0,5.6,-5]},g=>{['2','0','2','6'].forEach((d,i)=>chalkTxt(d,650+i*100,390,160));g.strokeStyle='#ffd23f';g.lineWidth=8;g.beginPath();g.ellipse(750,390,55,85,0,0,TAU);g.stroke()});
  const b=beanAt(-2.2,-3.4);prof(b.x,b.y,b.sc,{s,expr:'grin',look:1,lookY:-.6,arms:'hips',chalk:true});
  pill('VOCÊ VIVERIA',540,250,pr(ls,.3,.6),{size:72,pad:90});pill('SEM O ZERO?',540,400,pr(ls,1.4,1.7),{size:80,bg:'#e5483b',pad:100});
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
