import {createRequire} from 'module';
const require=createRequire(import.meta.url);
const {chromium}=require('playwright');
import fs from 'fs';
const [,,outDir,range,listArg]=process.argv;
fs.mkdirSync(outDir,{recursive:true});
let frames=[];
if(listArg){frames=listArg.split(',').map(Number)}
else{const [a,b]=range.split('-').map(Number);for(let f=a;f<=b;f++)frames.push(f)}
const Q=Number(process.env.Q||0.92);
const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('PAGEERR',e.message));
p.on('console',m=>{const t=m.text();if(/error|Error/.test(t))console.log('C:',t)});
await p.goto('file://'+(process.env.PAGE||process.cwd()+'/web/index.html'));
await p.waitForFunction(()=>window.ready===true&&!(window._pend>0),{timeout:120000});
const t0=Date.now();let n=0;
for(const f of frames){
  const fn=`${outDir}/f${String(f).padStart(5,'0')}.jpg`;
  if(process.env.RESUME&&fs.existsSync(fn))continue;
  const d=await p.evaluate(({f,q})=>window.renderFrame(f,q),{f,q:Q});
  fs.writeFileSync(fn,Buffer.from(d.split(',')[1],'base64'));n++;
}
console.log('done',n,'frames',((Date.now()-t0)/1000).toFixed(1),'s');
await b.close();
