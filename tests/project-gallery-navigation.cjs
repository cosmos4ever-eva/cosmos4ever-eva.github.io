const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
class Element{
 constructor(){this.children=[];this.attrs={};this.handlers={};this.scrollLeft=0;this.clientWidth=500;this.scrollWidth=1000;this.classList={add(){},remove(){}};}
 setAttribute(k,v){this.attrs[k]=v;} append(...items){this.children.push(...items);} replaceChildren(){this.children=[];}
 addEventListener(k,f){this.handlers[k]=f;} remove(){nodes['.dossier-image-controls']=null;}
 after(el){nodes['.dossier-image-controls']=el;} scrollBy({left}){this.scrollLeft=Math.max(0,Math.min(this.scrollWidth-this.clientWidth,this.scrollLeft+left));this.onscroll?.();}
 querySelector(s){return nodes[s]||null;}
}
const nodes={};for(const k of ['.dossier-image','.dossier-full-image','.dossier-preview-pending','.dossier-preview-tabs','.dossier-tab-nav','.dossier-tab-prev','.dossier-tab-next','.dossier-caption'])nodes[k]=new Element();
const source=fs.readFileSync('landing.js','utf8');const snippet=source.slice(source.indexOf("    const preview=dossier.querySelector"),source.indexOf("    const demo=dossier.querySelector('.project-demo-link');"));
const context={dossier:new Element(),activeProject:0,document:{createElement:()=>new Element()},matchMedia:()=>({matches:true}),ResizeObserver:class{observe(){}},requestAnimationFrame:f=>f()};
vm.runInNewContext('{'+snippet+'}',context);
const tabs=nodes['.dossier-preview-tabs'];assert.equal(tabs.children.length,8);assert.equal(nodes['.dossier-tab-prev'].disabled,true);
nodes['.dossier-tab-next'].onclick();nodes['.dossier-tab-next'].onclick();assert.equal(tabs.scrollLeft,500);assert.equal(nodes['.dossier-tab-next'].disabled,true);
tabs.children[7].handlers.click();let controls=nodes['.dossier-image-controls'];assert.match(controls.children[1].textContent,/1 \/ 3/);
controls.children[2].handlers.click();assert.match(nodes['.dossier-image'].src,/report-profile/);
controls.children[2].handlers.click();assert.match(nodes['.dossier-image'].src,/report-plan/);
controls.children[2].handlers.click();assert.match(nodes['.dossier-image'].src,/report-overview/);
controls.children[0].handlers.click();assert.match(nodes['.dossier-image'].src,/report-plan/);
context.activeProject=1;vm.runInNewContext('{'+snippet+'}',context);assert.equal(tabs.children.length,5);assert.equal(tabs.scrollLeft,0);
context.activeProject=2;vm.runInNewContext('{'+snippet+'}',context);assert.equal(tabs.children.length,1);assert.match(nodes['.dossier-image'].src,/echo-atlas-planet-original/);
console.log('PASS: eight tabs, navigation scroll bounds, three-slide cycling, FitMind reset, Echo Atlas preview');
