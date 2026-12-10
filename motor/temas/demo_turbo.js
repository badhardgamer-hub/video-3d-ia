/* ===== DEMO do motor turbinado: "E se o mar subisse 60 metros?" (9 s) ===== */
const city=new THREE.Scene();city.background=skyTex([[0,'#4f8fd6'],[.6,'#a8d2f2'],[1,'#e8f1f6']]);
const chaoC=new THREE.Mesh(new THREE.PlaneGeometry(600,600),TS('#b9b2a6'));chaoC.rotation.x=-Math.PI/2;city.add(chaoC);
const rua=new THREE.Mesh(new THREE.PlaneGeometry(14,600),TS('#5d5a5e'));rua.rotation.x=-Math.PI/2;rua.position.y=.02;city.add(rua);
for(let z=-290;z<290;z+=8){const f=new THREE.Mesh(new THREE.PlaneGeometry(.4,3),BM('#f2e9c8'));f.rotation.x=-Math.PI/2;f.position.set(0,.03,z);city.add(f)}
cidadeBlocos(city,{n:170,raio:120,seed:4,rua:11});
const carros=new THREE.Group();city.add(carros);{const r=R(3);for(let i=0;i<14;i++){const c=new THREE.Group();const col=['#e5483b','#ffd23f','#3f7fd6','#f2f2f2','#3fa04a'][i%5];
  c.add(mesh(new THREE.BoxGeometry(2,1,4.2),TS(col),[0,.75,0]));c.add(mesh(new THREE.BoxGeometry(1.8,.8,2.2),TS('#2c3a52'),[0,1.6,-.2]));c.position.set(r()<.5?-3.5:3.5,0,-200+r()*220);carros.add(c)}}
const fum=fumaca(city,{x:-22,y:20,z:-40,n:46,cor:'#4c4650',raio:4,tam:9});
const ar=poeira(city,{n:500,area:30,alt:14,cor:'#ffffff',tam:.09});
const mar=agua(city,{cor:'#2b87b4'});
const tsu=onda(city,{largura:60,altura:6,z0:-140,z1:-4,cor:'#1f6f96'});
const caco=destrocos(city,{n:40,origem:[-12,18,-25],cor:'#b98a62',forca:10,tam:.9});
turboScene(city,{sol:[-40,60,30],area:70,nevoa:'#cfe0ef',densidade:.009});
const camC=new THREE.PerspectiveCamera(42,W/H,.1,800);

const esp=new THREE.Scene();esp.background=new THREE.Color('#05060f');
(function(){const r=R(2),p=[];for(let i=0;i<1500;i++){const a=r()*TAU,b=Math.acos(2*r()-1),d=60;p.push(d*Math.sin(b)*Math.cos(a),d*Math.sin(b)*Math.sin(a),d*Math.cos(b))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));esp.add(new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.12})))})();
const terra=terraReal(1.3);esp.add(terra);esp.add(new THREE.AmbientLight('#203050',.25));const solE=new THREE.DirectionalLight('#fff4e6',3.2);solE.position.set(-6,2,4);esp.add(solE);
const camE=new THREE.PerspectiveCamera(36,W/H,.1,200);

const NIV=[[0,0],[3.5,0],[6.5,60]];
function contador(s){const v=s<3.5?0:Math.min(60,(s-3.5)/3*60);const st=v<1?'NORMAL':v<55?'SUBINDO':'CIDADE SUBMERSA';const c=v<1?'#5fe08a':v<55?'#ffb03a':'#ff5a4a';
  hud(s,{label:'NÍVEL DO MAR',value:'+'+fmtNum(v,0)+' m',status:st,color:c})}
const MAR={shirt:'#3f7fd6',pants:'#2d3548'};
window.renderFrame=(f,q)=>{const s=f/FPS;ctx.clearRect(0,0,W,H);
  if(s<3.5){const k=s/3.5;camC.position.set(3-k*2,2.2+k*.6,16-k*3);camC.lookAt(0,6-k*2,-40);camC.fov=46;camC.updateProjectionMatrix();
    fum.update(s);ar.update(s);mar.update(s,-2);tsu.update(s,0);tsu.visible=false;caco.update(s,99);carros.children.forEach((c,i)=>c.position.z+=0);
    turboBlit(city,camC,{s,bloom:.25});
    const m=marcusNoChao([1.5,0,6-k*1.5],camC,.5,10);bean(m.x,m.y,m.sc,Object.assign({s,expr:'smile',arms:'hang',look:.2},MAR));
    frase('E se o mar subisse','60 metros?',s,0,3.4)}
  else if(s<6.5){const ls=s-3.5,k=ls/3,lv=-2+k*5;camC.position.set(-1+Math.sin(ls*2)*.3,1.6+k*.8,12-ls*1.5);camC.lookAt(0,3,-40);camC.fov=50;camC.updateProjectionMatrix();
    fum.update(s);ar.update(s);tsu.visible=true;tsu.update(s,eo(k));mar.position.z=0;mar.update(s,-.2+k*.4,.25);mar.visible=k>.85;caco.update(s,3.6);
    turboBlit(city,camC,{s,bloom:.3,tremor:ls<1.2?.9*(1-ls/1.2):.15,cor:'#2a6fb0',corForca:.12});
    const m=marcusNoChao([0,0,4-ls*1.6],camC,.55,10);bean(m.x,m.y,m.sc,Object.assign({s,expr:'shock',arms:'run',run:2.4,lean:-.08,sweat:1},MAR));
    shout('SOCORRO!',540,700,s,3.7,1.1);frase('A água chega','em minutos.',s,4.9,6.45)}
  else{const ls=s-6.5;camE.position.set(0,.2,8.2-ls*.5);camE.lookAt(0,0,0);camE.updateProjectionMatrix();terra.update(s+20,0);
    turboBlit(esp,camE,{s,bloom:.45,vinheta:.5,grao:.02});frase('Cidades do litoral','somem do mapa.',s,6.55,9)}
  contador(s);
  if(s>3.5&&s<3.62||s>6.5&&s<6.62){ctx.fillStyle='rgba(255,255,255,.45)';ctx.fillRect(0,0,W,H)}
  return main.toDataURL('image/jpeg',q||.92)};
window.ready=true;
</script></body></html>
