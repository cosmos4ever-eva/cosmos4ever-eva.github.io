const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('project-booklet.js','utf8');
const helper=source.slice(source.indexOf('  let sceneTransitionBusy=false;'),source.indexOf('  function open(link, saved)'));
(async()=>{
 for(const reduced of [false,true])for(const returning of [false,true]){
  let cancelled=0,closed=0;const classes=new Set(),keyframes=[];
  const animate=frames=>{keyframes.push(frames);return {finished:Promise.resolve(),cancel(){cancelled++}}};
  const laptop={animate,inert:false,getBoundingClientRect:()=>({width:960,height:600})};
  const dialog={animate,classList:{add:v=>classes.add(v),remove:v=>classes.delete(v)}};
  const context=vm.createContext({dialog,laptop,reduced:{matches:reduced},pixelNoise:n=>Math.abs(Math.sin(n)*.91),finishReturn:()=>closed++});
  vm.runInContext(helper,context);await vm.runInContext(`transitionTerminal(${returning})`,context);
  if(!reduced){
   const frames=keyframes[0];const ys=frame=>[...frame.clipPath.matchAll(/[\d.]+px ([\d.]+)px/g)].map(m=>Number(m[1]));
   assert(ys(frames[returning?30:0]).every(y=>y===300),'Starts/ends at the center');
   assert.deepEqual([...new Set(ys(frames[returning?0:30]))].sort((a,b)=>a-b),[0,600],'Fully reveals screen');
   assert(new Set(ys(frames[15]).slice(0,160)).size>1,'Upper edge must be staggered');
   assert(ys(frames[15]).every(y=>y%12===0),'Edges must align to pixel grid');
   assert(frames.every((f,i)=>i===0||f.offset>=frames[i-1].offset));
  }
  assert.equal(closed,returning?1:0);assert.equal(laptop.inert,false);assert.equal(classes.size,0);assert.equal(keyframes.length,reduced?0:2);assert.equal(cancelled,keyframes.length);assert.equal(vm.runInContext('sceneTransitionBusy',context),false);
 }
 console.log('PASS: staggered pixel reveal, full coverage, reverse and reduced-motion cleanup');
})().catch(error=>{console.error(error);process.exitCode=1});
