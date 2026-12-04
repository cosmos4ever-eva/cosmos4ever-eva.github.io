const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('project-booklet.js','utf8');
const helper=source.slice(source.indexOf('  let sceneTransitionBusy=false;'),source.indexOf('  function open(link, saved)'));
(async()=>{
 for(const reduced of [false,true])for(const returning of [false,true]){
  let created=0,cancelled=0,closed=0,removed=0;const classes=new Set(),keyframes=[];
  const animate=(frames)=>{keyframes.push(frames);created++;return {finished:Promise.resolve(),cancel(){cancelled++}}};
  const laptop={animate,inert:false},dialog={animate,append(){},classList:{add:v=>classes.add(v),remove:v=>classes.delete(v)}};
  const context=vm.createContext({dialog,laptop,reduced:{matches:reduced},document:{createElement:()=>({animate,setAttribute(){},remove(){removed++}})},requestAnimationFrame:()=>1,cancelAnimationFrame(){},finishReturn:()=>closed++});
  vm.runInContext(helper,context);
  await vm.runInContext(`transitionTerminal(${returning})`,context);
  if(!reduced){assert(keyframes[1].some(frame=>frame.opacity===1),'White beam must become visible');assert(keyframes[1].every(frame=>!frame.transform.includes('scale')),'Beam must not grow sideways');assert(new Set(keyframes[1].map(frame=>frame.transform)).size>4,'Beam must jump vertically');assert.equal(keyframes[0][returning?keyframes[0].length-1:0].clipPath,'inset(50% 0 50% 0)');const offsets=keyframes[0].map((frame,i)=>frame.offset??(i===0?0:1));assert(offsets.every((value,i)=>i===0||value>=offsets[i-1]));}
  assert.equal(removed,1);assert.equal(closed,returning?1:0);assert.equal(laptop.inert,false);assert.equal(classes.size,0);assert.equal(created,reduced?0:3);assert.equal(cancelled,created);assert.equal(vm.runInContext('sceneTransitionBusy',context),false);
 }
 console.log('PASS: entry/return cleanup and reduced-motion paths');
})().catch(error=>{console.error(error);process.exitCode=1});
