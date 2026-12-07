/* ---------- extras vídeo 8 ---------- */
const dynC=document.createElement('canvas');dynC.width=4;dynC.height=512;const dynG=dynC.getContext('2d');
const dynSky=new THREE.CanvasTexture(dynC);dynSky.colorSpace=THREE.SRGBColorSpace;
function setSky(k){const g=dynG.createLinearGradient(0,0,0,512);
  g.addColorStop(0,mc('#4f98d6','#03030c',k));g.addColorStop(.55,mc('#9ed4f5','#060714',k));g.addColorStop(1,mc('#d8f0ff','#111225',k));
  dynG.fillStyle=g;dynG.fillRect(0,0,4,512);dynSky.needsUpdate=true;land.background=dynSky;
  clouds.forEach(c=>{c.visible=k<.98;c.children.forEach(m=>{m.material.opacity=.96*(1-k)})});
  lSunCore.material.color.set(mc('#ffd23f','#fffbe8',k));lSunGlow.material.opacity=.3*(1-k);stars.material.opacity=k;
  lAmb.intensity=1.25-.25*k;}
const stars=(function(){const r=R(41),pos=[];for(let i=0;i<700;i++){const a=r()*TAU,b=Math.acos(r()*.95),d=150;pos.push(d*Math.sin(b)*Math.cos(a),d*Math.cos(b)-5,d*Math.sin(b)*Math.sin(a))}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(pos,3));
  const p=new THREE.Points(g,new THREE.PointsMaterial({color:'#ffffff',size:.9,transparent:true,opacity:0,depthWrite:false}));land.add(p);return p})();
