const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const source=fs.readFileSync('project-booklet.js','utf8');
const code=source.slice(source.indexOf('  function pixelNoise'),source.indexOf('  function shimmerObject'))+source.slice(source.indexOf('  function paintCampfire'),source.indexOf('  function animateTerrain'));
let calls=[];const ctx={clip(){},save(){},restore(){},translate(){},scale(){},clearRect(){calls=[]},beginPath(){},lineTo(){},moveTo(){},closePath(){},fill(){},fillRect(...rect){calls.push({rect,alpha:this.globalAlpha,color:this.fillStyle})}};
const reduced={matches:false};const scope=vm.createContext({document:{},dialog:{querySelector(){return {getContext(){return ctx}}}},reduced});vm.runInContext(code,scope);
vm.runInContext('paintCampfire(1000)',scope);const first=JSON.stringify(calls),shape=calls.map(x=>x.rect.join()).join('|');
vm.runInContext('paintCampfire(1800)',scope);assert.notEqual(JSON.stringify(calls),first);assert.notEqual(calls.map(x=>x.rect.join()).join('|'),shape);assert(new Set(calls.map(x=>x.alpha)).size>10);
reduced.matches=true;vm.runInContext('paintCampfire(1000)',scope);const still=JSON.stringify(calls);vm.runInContext('paintCampfire(1800)',scope);assert.equal(JSON.stringify(calls),still);
console.log('PASS: flame silhouette changes, independently varying cells, reduced-motion stays static');
