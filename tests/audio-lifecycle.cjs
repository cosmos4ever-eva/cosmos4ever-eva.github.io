const {readFileSync}=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const code=readFileSync('campfire-audio.js','utf8'),windows=[],contexts=[],store=new Map();let held=false;
const tick=()=>new Promise(r=>setTimeout(r,10));
function tab(){
 const events={},button={dataset:{},addEventListener(n,f){(events[n]??=[]).push(f)},setAttribute(){}};
 const winEvents={};const window={addEventListener(n,f){(winEvents[n]??=[]).push(f)}};
 class AudioContext {constructor(){this.state='suspended';this.currentTime=0;contexts.push(this)}createGain(){return {gain:{value:0,cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}},connect(){}}}createBufferSource(){return {connect(){return {connect(){}}},start(){},stop(){},disconnect(){}}}decodeAudioData(){return Promise.resolve({duration:100})}resume(){this.state='running';return Promise.resolve()}suspend(){this.state='suspended';return Promise.resolve()}addEventListener(){}}
 window.AudioContext=AudioContext;
 const localStorage={getItem:k=>store.get(k)??null,setItem(k,v){store.set(k,v);for(const w of windows)if(w!==window)for(const f of w.e?.storage??[])f({key:k,newValue:v})}};window.e=winEvents;windows.push(window);
 const c=vm.createContext({window,document:{hidden:false,getElementById:id=>id==='campfire-toggle'?button:id==='campfire-status'?{}:null,addEventListener(){}},navigator:{locks:{async request(n,o,fn){if(held)return fn(null);held=true;try{await fn({})}finally{held=false}}}},localStorage,sessionStorage:{getItem(){return null},setItem(){}},setInterval(){},fetch:async()=>({ok:true,arrayBuffer:async()=>new ArrayBuffer(0)}),Element:class{},console});
 vm.runInContext(code,c);return {button,click(){events.click.forEach(f=>f())},reloadScript(){vm.runInContext(code,c)}};
}
(async()=>{const a=tab();await tick();const b=tab();await tick();assert.equal(contexts.filter(c=>c.state==='running').length,1,'multiple pages play simultaneously');a.reloadScript();await tick();assert.equal(contexts.filter(c=>c.state==='running').length,1,'duplicate script creates another player');b.click();await tick();assert.equal(contexts.filter(c=>c.state==='running').length,0,'off must silence every player');console.log('PASS: single audio owner, duplicate initialization, cross-tab off');})().catch(e=>{console.error(e.message);process.exitCode=1});
