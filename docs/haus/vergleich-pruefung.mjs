// Run from the project root with node docs/haus/vergleich-pruefung.mjs.
// Reproject the saved 3D controls using only Three.js. The photographs,
// fitting software and raw test renders are not required.
import * as T from 'three';
import fs from 'node:fs/promises';

const root=new URL('./',import.meta.url);
const read=async n=>JSON.parse(await fs.readFile(new URL(n,root)));
const shots=await read('vergleich.json'), points=await read('vergleich-punkte.json');
let log={},fail=false;
const round=n=>+n.toFixed(3);
function stats(v){
 const a=v.slice().sort((x,y)=>x-y),n=a.length;
 const quantile=q=>{const m=(n-1)*q,j=Math.trunc(m);return a[j]+((a[j+1]??a[j])-a[j])*(m-j)};
 return {n,medianPx:round(quantile(.5)),rmsPx:round(Math.sqrt(a.reduce((s,x)=>s+x*x,0)/n)),p95Px:round(quantile(.95)),maxPx:round(quantile(1))}
}
for(const [id,s] of Object.entries(shots)){
 const frame=points[id], [w,h]=s.referencePixels;
 for(const adjusted of [false,true]){
  const shot=adjusted?s.alternative:s;
  const [x,y,z,tx,ty,tz,f]=shot.pose;
  const c=new T.PerspectiveCamera(f,w/h,s.comparison.nearM??.075,2050);
  c.rotation.order='YXZ';
  c.position.set(x,y,z);
  c.lookAt(tx,ty,tz);
  c.rotateZ(shot.rollZ);
  const [dx,dy]=shot.shiftPx;
  if(dx||dy)c.setViewOffset(w,h,-dx*w/960,-dy*w/960,w,h);
  c.updateProjectionMatrix();c.updateMatrixWorld(true);
  let errs=[],delta=[];
  for(const p of frame.controls){
    const q=new T.Vector3(...p.worldXYZ).project(c),u=(q.x+1)*w/2,v=(1-q.y)*h/2;
    const [a,b]=adjusted?p.alternativeXY:p.modelXY;
    const [pu,pv]=p.photoXY;
    delta.push(Math.hypot(u-a,v-b));errs.push(Math.hypot(u-pu,v-pv));
    if(q.z>=1||q.z< -1)throw Error(id+' outside camera view '+p.label)
  }
  let m=stats(errs),max=Math.max(...delta);
  log[shot.draftView]={renderedSize:[w,h],...m,projectionDifferencePx:round(max)};
  if(max>.4||m.n!==shot.accuracy.n||Math.abs(m.rmsPx-shot.accuracy.rmsPx)>.4)fail=true
 }
}
console.table(log);
await fs.writeFile(new URL('vergleich-pruefung.json',root),JSON.stringify(log,null,2)+'\n');
if(fail)process.exitCode=1;


