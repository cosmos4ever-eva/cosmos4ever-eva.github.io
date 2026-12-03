import * as THREE from './vendor/three.module.min.js';
import RAPIER from './vendor/rapier.mjs';
import {route} from './navigation.mjs';
const WORLD_RADIUS=115;
const districts={greenhouse:[-36,-32],rover:[40,-24],camp:[-30,35],rocket:[45,42]};
let placementOffset={x:0,z:0};

await RAPIER.init();
const $=id=>document.getElementById(id),host=$('world');
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
const scene=new THREE.Scene();scene.background=new THREE.Color('#202737');scene.fog=new THREE.Fog('#202737',100,230);
const renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:'high-performance'});
renderer.setPixelRatio(Math.min(devicePixelRatio,1.7));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;host.append(renderer.domElement);
const camera=new THREE.OrthographicCamera(-25,25,18,-18,.1,500);
const cameraTarget=new THREE.Vector3(0,0,1),cameraOffset=new THREE.Vector3(25,31,33);
scene.add(new THREE.HemisphereLight('#dbe8ff','#a58b75',2.4));
const sun=new THREE.DirectionalLight('#ffdeb0',4.5);sun.position.set(-18,28,10);sun.castShadow=true;
sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:80});sun.shadow.normalBias=.035;sun.shadow.bias=-.0002;sun.shadow.radius=4;scene.add(sun);
const rim=new THREE.DirectionalLight('#9fc9e5',1.4);rim.position.set(15,10,-20);scene.add(rim);
const physics=new RAPIER.World({x:0,y:-4,z:0});physics.timestep=1/60;
const obstacles=[],dynamic=[],facilities=[],animated=[];
const mat=(color,extra={})=>new THREE.MeshStandardMaterial({color,roughness:.82,metalness:0,...extra});
const M={sand:mat('#c6b59e'),edge:mat('#8d8076'),cream:mat('#f2e5cd'),orange:mat('#e6a044'),rust:mat('#c57453'),mint:mat('#77a592'),dark:mat('#3b4852'),rubber:mat('#39414a'),gold:mat('#bb8b46',{metalness:.6,roughness:.25}),glass:mat('#95ccd0',{transparent:true,opacity:.38,roughness:.1,metalness:.08,depthWrite:false}),navy:mat('#3b586c'),leaf:mat('#75a279'),soil:mat('#78604c'),light:mat('#ffe4a2',{emissive:'#ffc378',emissiveIntensity:1.2})};
function mesh(geo,material,parent=scene,x=0,y=0,z=0){const m=new THREE.Mesh(geo,material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(parent,x,y,z,w,h,d,m){return mesh(new THREE.BoxGeometry(w,h,d),m,parent,x,y,z);}
function cyl(parent,x,y,z,rt,rb,h,m,segments=16){return mesh(new THREE.CylinderGeometry(rt,rb,h,segments),m,parent,x,y,z);}
function ball(parent,x,y,z,r,m){return mesh(new THREE.SphereGeometry(r,16,12),m,parent,x,y,z);}
function rod(parent,a,b,r,m){const start=new THREE.Vector3(...a),end=new THREE.Vector3(...b),delta=end.clone().sub(start);const o=cyl(parent,0,0,0,r,r,delta.length(),m,8);o.position.copy(start.add(end).multiplyScalar(.5));o.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),delta.normalize());return o;}
function collider(x,z,w,d,h=3){x+=placementOffset.x;z+=placementOffset.z;obstacles.push({x,z,w,d});physics.createCollider(RAPIER.ColliderDesc.cuboid(w/2,h/2,d/2).setTranslation(x,h/2,z));}
function ring(parent,x,y,z,r,tube,m){const o=mesh(new THREE.TorusGeometry(r,tube,6,48),m,parent,x,y,z);o.rotation.x=Math.PI/2;return o;}
let randomState=812;function rand(){randomState=(randomState*1664525+1013904223)>>>0;return randomState/4294967296;}

// Continuous terrain extends beyond the playable survey perimeter.
const ground=cyl(scene,0,-.2,0,320,320,.4,M.sand,128);
physics.createCollider(RAPIER.ColliderDesc.cuboid(150,.3,150).setTranslation(0,-.3,0));
const padMat=mat('#d9c9ad'),craterMat=mat('#a99987');
ring(scene,0,.035,1,4,.08,padMat);ring(scene,0,.04,1,3.3,.04,M.cream);
const rockGeo=new THREE.IcosahedronGeometry(1,0),rocks=new THREE.InstancedMesh(rockGeo,M.edge,650),dummy=new THREE.Object3D();
for(let i=0;i<650;i++){
  const a=rand()*Math.PI*2,r=18+rand()*245,x=Math.cos(a)*r,z=Math.sin(a)*r;
  const size=.2+rand()*1.1;dummy.position.set(x,size*.12,z);dummy.scale.set(size,size*.35,size);dummy.rotation.set(0,rand()*6,.1);dummy.updateMatrix();rocks.setMatrixAt(i,dummy.matrix);
}
rocks.receiveShadow=true;scene.add(rocks);
// Distant mountain silhouettes frame the landscape without blocking the walking routes.
for(let i=0;i<45;i++){const a=i/45*Math.PI*2,r=150+rand()*35,h=8+rand()*20;const hill=mesh(new THREE.IcosahedronGeometry(1,0),M.edge,scene,Math.cos(a)*r,h*.25,Math.sin(a)*r);hill.scale.set(12+rand()*15,h,12+rand()*15);}
for(const [x,z,r] of [[-65,-5,8],[10,-64,11],[-60,55,9],[65,0,7],[8,65,6]]){cyl(scene,x,.014,z,r,r,.025,craterMat,48);ring(scene,x,.035,z,r,.16,padMat);}
// Broad radial tracks, trail lights and signposts connect distinct neighborhoods.
for(const [id,[x,z]] of Object.entries(districts)){
  const distance=Math.hypot(x,z),road=box(scene,x/2,.012,z/2,3,.02,distance,padMat);road.rotation.y=Math.atan2(x,z);
  for(let i=7;i<distance-4;i+=7){const t=i/distance,px=x*t,pz=z*t;for(const side of [-1,1]){const bx=px+side*z/distance*2.1,bz=pz-side*x/distance*2.1;cyl(scene,bx,.32,bz,.045,.045,.64,M.dark,6);ball(scene,bx,.68,bz,.1,M.light);}}
  cyl(scene,x,.025,z,9,9,.04,padMat,48);
  const board=new THREE.Group();board.position.set(x*.22+2,0,z*.22);scene.add(board);rod(board,[0,0,0],[0,1.9,0],.055,M.dark);sign(board,({greenhouse:'GROW LAB',rover:'WORKSHOP',camp:'CAMP',rocket:'LAUNCH'})[id],0,1.75,0);
}
// Survey lights make the exploration boundary visible before movement stops.
for(let i=0;i<90;i++){const a=i/90*Math.PI*2;cyl(scene,Math.cos(a)*114,.25,Math.sin(a)*114,.07,.1,.5,M.rust,6);}

function sign(parent,text,x,y,z,color='#384b51'){
  const c=document.createElement('canvas');c.width=512;c.height=128;const ink=c.getContext('2d');ink.fillStyle='#f4e7cd';ink.fillRect(0,0,512,128);ink.fillStyle=color;ink.font='bold 54px Arial';ink.textAlign='center';ink.textBaseline='middle';ink.fillText(text,256,67);
  const texture=new THREE.CanvasTexture(c);texture.colorSpace=THREE.SRGBColorSpace;
  const plane=mesh(new THREE.PlaneGeometry(2.2,.55),new THREE.MeshBasicMaterial({map:texture}),parent,x,y,z);plane.castShadow=false;return plane;
}
function place(id,name,x,z,height,front,create){
  const original={x,z};[x,z]=districts[id];placementOffset={x:x-original.x,z:z-original.z};front=[front[0]+placementOffset.x,front[1]+placementOffset.z];
  const group=new THREE.Group();group.position.set(x,0,z);scene.add(group);create(group);placementOffset={x:0,z:0};
  group.traverse(o=>{o.userData.facility=id;});
  const label=document.createElement('div');label.className='place-label';label.textContent=name;$('labels').append(label);
  facilities.push({id,name,group,x,z,height,front:{x:front[0],z:front[1]},label});return group;
}

let labMode=false,labYaw=.65,labZoom=1,labBlend=0;
const labShell=[];
// 01 / Greenhouse: frame, translucent glazing, raised beds and little plants.
const greenhouse=place('greenhouse','01 / 温室小屋',-8,-7,4.6,[-8,-3.5],g=>{
  box(g,0,.18,0,5,.36,4,M.cream);labShell.push(box(g,0,1.6,0,4.6,2.8,3.6,M.glass.clone()));
  for(const x of [-2.3,0,2.3])for(const z of [-1.8,1.8]){
    box(g,x,1.6,z,.13,2.8,.13,M.mint);rod(g,[x,3,z],[x,4.25,0],.075,M.mint);
  }
  for(const z of [-1.8,1.8])box(g,0,3,z,4.7,.12,.12,M.mint);
  rod(g,[-2.4,4.25,0],[2.4,4.25,0],.09,M.mint);
  for(const side of [-1,1]){const roof=box(g,0,3.62,side*.9,4.6,.06,2.2,M.glass);roof.material=roof.material.clone();labShell.push(roof);roof.rotation.x=side*.61;}
  for(const x of [-1.4,1.4]){box(g,x,.55,0,1.15,.5,2.7,M.rust);box(g,x,.82,0,1.02,.05,2.5,M.soil);for(const z of [-.8,0,.8]){cyl(g,x,1.1,z,.045,.045,.65,M.leaf,6);for(const a of [-1,1]){const leaf=ball(g,x+a*.18,1.3,z,.24,M.leaf);leaf.scale.set(1,.45,.65);leaf.rotation.z=a*.5;}}}
  box(g,0,1.15,1.85,1.05,2.1,.07,M.mint);box(g,0,1.35,1.9,.8,1.2,.02,M.glass);sign(g,'GROW LAB',0,3.3,1.91);
  // Rear potting bench, tools, seed trays, irrigation and a small terminal.
  box(g,0,1.05,-1.35,1.65,.12,.65,M.cream);
  for(const x of [-.7,.7])for(const z of [-1.6,-1.1])box(g,x,.65,z,.08,.8,.08,M.mint);
  box(g,0,1.4,-1.5,.65,.5,.09,M.navy);box(g,0,1.4,-1.44,.53,.36,.02,M.light);
  box(g,.5,1.17,-1.25,.25,.1,.3,M.orange);
  for(let i=0;i<6;i++){const x=-1.6+i*.65;cyl(g,x,.51,-1.65,.16,.12,.28,M.rust,10);const leaf=ball(g,x,.79,-1.65,.21,M.leaf);leaf.scale.set(.7,1.5,.7);}
  for(const x of [-1.4,1.4])rod(g,[x,.88,-1.2],[x,.88,1.2],.035,M.navy);
  for(let i=0;i<5;i++)box(g,0,.38,-.7+i*.45,.7,.025,.32,M.mint);
  const watering=cyl(g,.65,.6,1.2,.17,.17,.35,M.orange,12);rod(g,[.7,.65,1.2],[.98,.85,1.2],.045,M.orange);
  collider(-8,-7,5,4,3.8);
});

// 02 / Construction rover: chunky wheels, cabin, loader arms and scoop.
const rover=place('rover','02 / 施工车',8,-6,3.5,[8,-1],g=>{
  box(g,0,.85,0,3.2,.65,4.1,M.orange);box(g,0,1.7,-.6,2.5,1.35,2,M.orange);box(g,0,1.95,.43,2.05,.9,.08,M.navy);box(g,0,2.5,-.6,2.8,.2,2.3,M.cream);
  for(const x of [-1.72,1.72])for(const z of [-1.35,1.25]){const wheel=cyl(g,x,.68,z,.66,.66,.48,M.rubber,12);wheel.rotation.z=Math.PI/2;const hub=cyl(g,x*1.15,.68,z,.3,.3,.03,M.cream,12);hub.rotation.z=Math.PI/2;}
  for(const x of [-1.18,1.18]){rod(g,[x,.9,.8],[x,1.5,2.5],.12,M.orange);rod(g,[x,1.5,2.5],[x,.45,3.1],.12,M.cream);}
  box(g,0,.32,3.1,3.1,.26,1.1,M.orange);box(g,0,.65,3.53,3.1,.7,.15,M.orange);
  for(const x of [-1.5,1.5])box(g,x,.62,3.1,.14,.6,1.1,M.orange);
  for(const x of [-.85,.85])ball(g,x,1.05,2.08,.16,M.light);
  const beacon=cyl(g,0,2.8,-.6,.15,.15,.35,M.light,10);animated.push(t=>{beacon.material.emissiveIntensity=.7+Math.sin(t*2)*.25;});
  collider(8,-6,4,6.9,2.5);
});

// 03 / A-frame tent with doorway, camp light and a little table.
place('camp','03 / 营地帐篷',-8,7,3.7,[-8,10.3],g=>{
  box(g,0,.16,0,5,.3,4.7,M.cream);
  const triangle=new THREE.Shape();triangle.moveTo(-2.1,0);triangle.lineTo(2.1,0);triangle.lineTo(0,3);triangle.closePath();
  const tent=mesh(new THREE.ExtrudeGeometry(triangle,{depth:3.8,bevelEnabled:false}),M.rust,g,0,.3,-1.9);
  const door=new THREE.Shape();door.moveTo(-1.1,0);door.lineTo(1.1,0);door.lineTo(0,2.25);door.closePath();mesh(new THREE.ShapeGeometry(door),M.dark,g,0,.32,1.92);
  for(const z of [-2,2]){rod(g,[-2.2,.3,z],[0,3.35,z],.055,M.cream);rod(g,[0,3.35,z],[2.2,.3,z],.055,M.cream);}
  rod(g,[0,3.35,-2],[0,3.35,2],.06,M.cream);
  cyl(g,3,.45,1.2,.65,.65,.14,M.cream);for(const x of [2.6,3.4])rod(g,[x,0,1.2],[x,.4,1.2],.07,M.dark);
  cyl(g,3,.7,1.2,.12,.14,.4,M.light,8);collider(-8,7,5,4.7,3.4);
});

// 04 / Rocket pad. The rocket can lift off and land again.
let rocketBody,flame,launchTime=-100;
place('rocket','04 / 火箭发射台',8,7,6.8,[8,11],g=>{
  cyl(g,0,.12,0,3.1,3.2,.24,M.navy,48);ring(g,0,.26,0,2.6,.07,M.cream);
  rocketBody=new THREE.Group();g.add(rocketBody);
  cyl(rocketBody,0,2.65,0,.9,.9,3.7,M.cream,20);cyl(rocketBody,0,4.95,0,0,.9,1.2,M.rust,20);cyl(rocketBody,0,1.05,0,.72,1,.5,M.rust,20);
  const window=ball(rocketBody,0,3.2,.81,.4,M.navy);window.scale.z=.3;
  const trim=mesh(new THREE.TorusGeometry(.41,.065,8,24),M.gold,rocketBody,0,3.2,.83);
  for(let i=0;i<3;i++){const a=i*Math.PI*2/3;const fin=box(rocketBody,Math.sin(a)*1.05,.95,Math.cos(a)*1.05,.2,1.5,1.2,M.rust);fin.rotation.y=a;}
  flame=mesh(new THREE.ConeGeometry(.6,2,12),M.light,rocketBody,0,.1,0);flame.rotation.z=Math.PI;flame.visible=false;
  collider(8,7,3.5,3.5,6);
});

// Supporting details: solar arrays, beacons, flags and a rotating dish.
for(const x of [-3,2]){const panel=box(scene,x,.9,-12,3,.12,2.4,M.navy);panel.rotation.x=-.3;rod(scene,[x,0,-12],[x,.9,-12],.07,M.cream);for(let i=-1;i<=1;i++){const line=box(scene,x+i*.85,1,-12,.03,.025,2.35,M.cream);line.rotation.x=-.3;}}
const dishGroup=new THREE.Group();dishGroup.position.set(14,0,-3);scene.add(dishGroup);cyl(dishGroup,0,1.5,0,.13,.23,3,M.cream);const dish=mesh(new THREE.SphereGeometry(1.2,16,8,0,Math.PI*2,0,Math.PI*.45),mat('#e6d7bd',{side:THREE.DoubleSide}),dishGroup,0,3.1,0);dish.rotation.z=.6;animated.push(t=>{dishGroup.rotation.y=Math.sin(t*.2)*.5;});
for(const [x,z] of [[-3,-3],[3,-3],[-3,5],[3,5],[-12,2],[12,1]]){cyl(scene,x,.55,z,.06,.06,1.1,M.dark,8);ball(scene,x,1.15,z,.14,M.light);}
rod(scene,[-2,0,1],[-2,3.1,1],.035,M.cream);const flag=box(scene,-1.4,2.7,1,1.15,.65,.025,M.orange);animated.push(t=>{flag.rotation.y=Math.sin(t*1.5)*.06;});
for(let i=0;i<8;i++){
  const x=-1.5+(i%4)*1.05,z=-6-Math.floor(i/4)*1.05,size=.65;
  const o=box(scene,x,1,z,size,size,size,i%2?M.mint:M.orange);
  const body=physics.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(x,1,z).setLinearDamping(.8));physics.createCollider(RAPIER.ColliderDesc.cuboid(size/2,size/2,size/2).setDensity(.3).setFriction(.8),body);dynamic.push({o,body,start:{x,y:1,z}});
}
const farPlanet=mesh(new THREE.IcosahedronGeometry(6,3),mat('#ca9b8d',{flatShading:true,fog:false}),scene,-85,55,-155);farPlanet.castShadow=false;
const planetRing=mesh(new THREE.TorusGeometry(8,.16,5,80),mat('#e0bba7',{fog:false}),scene,-85,55,-155);planetRing.rotation.set(1.1,.3,.25);planetRing.castShadow=false;
const starsGeo=new THREE.BufferGeometry(),starPositions=[];for(let i=0;i<220;i++)starPositions.push((rand()-.5)*150,12+rand()*65,-35-rand()*55);starsGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));scene.add(new THREE.Points(starsGeo,new THREE.PointsMaterial({color:'#e9dfcf',size:.12,sizeAttenuation:true,fog:false})));

// A round astronaut, built as a rig so arms and boots animate while walking.
const astronaut=new THREE.Group();scene.add(astronaut);const suit=new THREE.Group();astronaut.add(suit);
const bodyMesh=mesh(new THREE.CapsuleGeometry(.42,.5,6,12),M.cream,suit,0,1,0);
box(suit,0,1,-.39,.62,.85,.3,M.navy);box(suit,0,1.12,.41,.45,.32,.06,M.mint);
for(const x of [-.12,.08])ball(suit,x,1.15,.46,.035,M.orange);
ball(suit,0,1.8,0,.59,M.cream);const visor=ball(suit,0,1.81,.33,.46,M.gold);visor.scale.set(1,.77,.56);
const visorDark=ball(suit,0,1.82,.46,.34,M.navy);visorDark.scale.set(1,.72,.3);
const glint=ball(suit,-.13,1.94,.55,.08,M.cream);glint.scale.set(1.5,.35,.12);
const arms=[],legs=[];for(const side of [-1,1]){
  const arm=new THREE.Group();arm.position.set(side*.47,1.3,0);suit.add(arm);mesh(new THREE.CapsuleGeometry(.14,.35,4,8),M.cream,arm,side*.07,-.22,0);ball(arm,side*.07,-.5,.02,.16,M.rust);arms.push(arm);
  const leg=new THREE.Group();leg.position.set(side*.22,.65,0);astronaut.add(leg);mesh(new THREE.CapsuleGeometry(.17,.3,4,8),M.cream,leg,0,-.22,0);box(leg,0,-.46,.1,.37,.25,.52,M.rust);legs.push(leg);
}
const player=physics.createRigidBody(RAPIER.RigidBodyDesc.dynamic().setTranslation(0,.9,5).lockRotations().setLinearDamping(2).setCcdEnabled(true));
physics.createCollider(RAPIER.ColliderDesc.capsule(.5,.38).setMass(1).setFriction(.1).setRestitution(0),player);
const targetMarker=ring(scene,0,.06,0,.3,.035,M.cream);targetMarker.visible=false;
let path=[],keys=new Set(),nearest=null,elapsed=0,walkPhase=0,lastTime=performance.now(),accumulator=0,sound=false,audioContext;
let lastStep=0,toastTimer;
const dialog=$('facility-dialog');
const info={
  greenhouse:{kicker:'01 / THE GROW LAB',title:'NLP 课程学习助手',copy:'像照顾一株植物一样，让知识慢慢生长。课程问答、概念辨析、学习计划与练习反馈，都从这间小温室出发。',links:[['查看项目设计','../nlp-learning-agent.html'],['打开 Demo','https://nlp-rag-learning-assistant.streamlit.app/']]},
  rover:{kicker:'02 / THE MOVEMENT WORKSHOP',title:'FitMind · 居家训练复盘',copy:'在月球上也要保持运动。这里记录一次次居家训练：观察动作、分析视频，并把复盘变成下一次训练的起点。',links:[['查看项目设计','../fitmind.html'],['打开 FitMind','https://cosmos4ever-eva.github.io/fitmind/fitmind-demo.html']]},
  camp:{kicker:'03 / CAMP COSMOS',title:'给好奇心安一个家。',copy:'我是 cosmos4ever。这座基地收集我的 AI 产品、交互实验，以及还在慢慢长大的想法。你可以四处走走，推动箱子，或者去看看那枚火箭。',links:[['关于我','../index.html#about']]},
  rocket:{kicker:'04 / NEXT STOP: SOMEWHERE NEW',title:'准备好，去远一点的地方。',copy:'每一个新项目，都是一次小小的发射。现在先点燃引擎，看看我们的火箭能飞多高。',launch:true}
};
function beep(frequency=280,duration=.08,volume=.035){if(!sound)return;audioContext??=new AudioContext();audioContext.resume();const oscillator=audioContext.createOscillator(),gain=audioContext.createGain();oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,audioContext.currentTime);gain.gain.setValueAtTime(volume,audioContext.currentTime);gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime+duration);oscillator.connect(gain);gain.connect(audioContext.destination);oscillator.start();oscillator.stop(audioContext.currentTime+duration);}
function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{$('toast').hidden=true;},3000);}
let opening=false,openTimer;
function cancelOpening(){clearTimeout(openTimer);opening=false;$('interact').classList.remove('opening');}
function openFacility(){if(!nearest||dialog.open||opening)return;const selectedId=nearest.id;const data=info[selectedId];keys.clear();path=[];targetMarker.visible=false;$('dialog-kicker').textContent=data.kicker;$('dialog-title').textContent=data.title;$('dialog-copy').textContent=data.copy;const actions=$('dialog-actions');actions.replaceChildren();for(const [title,url] of data.links??[]){const a=document.createElement('a');a.textContent=title;a.href=url;actions.append(a);}if(data.launch){const b=document.createElement('button');b.textContent='点火，出发！ ↗';b.addEventListener('click',()=>{dialog.close();launchTime=elapsed;beep(100,.5,.07);toast('下一站，未知的好风景。');});actions.append(b);}opening=true;$('interact').classList.add('opening');beep(520);openTimer=setTimeout(()=>{opening=false;$('interact').classList.remove('opening');if(selectedId==='greenhouse')enterLab();else dialog.showModal();},reduced?0:240);}
$('dialog-close').addEventListener('click',()=>dialog.close());dialog.addEventListener('close',()=>host.focus({preventScroll:true}));$('interact').addEventListener('click',openFacility);
function enterLab(){labMode=true;keys.clear();path=[];targetMarker.visible=false;toggleMap(false);document.body.classList.add('in-lab');$('lab-panel').hidden=false;$('lab-back').focus();}
function leaveLab(){labMode=false;keys.clear();document.body.classList.remove('in-lab');$('lab-panel').hidden=true;host.focus({preventScroll:true});}
$('lab-back').addEventListener('click',leaveLab);
$('lab-left').addEventListener('click',()=>labYaw-=.35);$('lab-right').addEventListener('click',()=>labYaw+=.35);
$('lab-in').addEventListener('click',()=>labZoom=Math.min(1.5,labZoom+.15));$('lab-out').addEventListener('click',()=>labZoom=Math.max(.75,labZoom-.15));
function toggleMap(open){$('base-map').hidden=!open;$('map-toggle').setAttribute('aria-expanded',String(open));}
$('map-toggle').addEventListener('click',()=>toggleMap($('base-map').hidden));$('map-close').addEventListener('click',()=>toggleMap(false));
function walkTo(goal){if(opening||labMode)return;const p=player.translation();path=route(p,goal,obstacles,WORLD_RADIUS);if(path.length){targetMarker.position.set(goal.x,.06,goal.z);targetMarker.visible=true;}else toast('这边暂时走不过去，换个落脚点试试。');}
document.querySelectorAll('[data-place]').forEach(button=>button.addEventListener('click',()=>{const place=facilities.find(p=>p.id===button.dataset.place);walkTo(place.front);toggleMap(false);host.focus({preventScroll:true});}));
function reset(){leaveLab();cancelOpening();player.setTranslation({x:0,y:.9,z:5},true);player.setLinvel({x:0,y:0,z:0},true);path=[];keys.clear();targetMarker.visible=false;for(const item of dynamic){item.body.setTranslation(item.start,true);item.body.setLinvel({x:0,y:0,z:0},true);item.body.setAngvel({x:0,y:0,z:0},true);}toast('欢迎回到着陆点。');}
$('reset').addEventListener('click',reset);
$('sound').addEventListener('click',()=>{sound=!sound;$('sound').setAttribute('aria-pressed',String(sound));$('sound').textContent=sound?'声音 ON':'声音 OFF';if(sound)beep(480,.12);});
function jump(){if(dialog.open||labMode)return;const p=player.translation(),v=player.linvel();if(p.y<1.04&&Math.abs(v.y)<.2){player.setLinvel({x:v.x,y:3.1,z:v.z},true);beep(360,.15);}}
const movement=new Set(['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight']);
window.addEventListener('keydown',e=>{if(labMode){if(e.code==='Escape'){e.preventDefault();leaveLab();}return;}if(opening){if(e.code==='Escape')cancelOpening();return;}if(dialog.open)return;if(e.target.closest('button,a,input,textarea')&&['Space','Enter'].includes(e.code))return;if(movement.has(e.code)){e.preventDefault();keys.add(e.code);path=[];targetMarker.visible=false;}if(e.code==='Space'){e.preventDefault();if(!e.repeat)jump();}if(['KeyE','Enter','NumpadEnter'].includes(e.code)&&!e.repeat){e.preventDefault();openFacility();}if(e.code==='Escape')toggleMap(false);});
window.addEventListener('keyup',e=>keys.delete(e.code));window.addEventListener('blur',()=>keys.clear());
document.addEventListener('visibilitychange',()=>{keys.clear();lastTime=performance.now();accumulator=0;});
const touchCodes={up:'KeyW',left:'KeyA',down:'KeyS',right:'KeyD'};
document.querySelectorAll('[data-move]').forEach(b=>{b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);keys.add(touchCodes[b.dataset.move]);path=[];});for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,()=>keys.delete(touchCodes[b.dataset.move]));});$('jump').addEventListener('click',jump);
const raycaster=new THREE.Raycaster(),pointer=new THREE.Vector2();let pointerDown;
host.addEventListener('pointerdown',e=>{if(labMode)host.setPointerCapture(e.pointerId);pointerDown={x:e.clientX,y:e.clientY};});
host.addEventListener('pointermove',e=>{if(labMode&&pointerDown&&e.buttons){labYaw+=(e.clientX-pointerDown.x)*.008;pointerDown={x:e.clientX,y:e.clientY};}});
host.addEventListener('wheel',e=>{if(labMode){e.preventDefault();labZoom=Math.max(.75,Math.min(1.5,labZoom-e.deltaY*.001));}},{passive:false});
host.addEventListener('pointerup',e=>{if(labMode){pointerDown=null;return;}if(!pointerDown||dialog.open||Math.hypot(e.clientX-pointerDown.x,e.clientY-pointerDown.y)>10)return;pointer.set(e.clientX/innerWidth*2-1,1-e.clientY/innerHeight*2);raycaster.setFromCamera(pointer,camera);const hits=raycaster.intersectObjects([ground,...facilities.map(p=>p.group)],true);if(!hits.length)return;const hit=hits[0],facility=facilities.find(p=>p.id===hit.object.userData.facility);if(facility){if(nearest?.id===facility.id)openFacility();else walkTo(facility.front);}else if(Math.hypot(hit.point.x,hit.point.z)<WORLD_RADIUS-1)walkTo(hit.point);host.focus({preventScroll:true});});

function step(dt){
  const p=player.translation();let vx=0,vz=0;
  if(!dialog.open&&!opening&&!labMode){
    const forward=Number(keys.has('KeyW')||keys.has('ArrowUp'))-Number(keys.has('KeyS')||keys.has('ArrowDown'));
    const sideways=Number(keys.has('KeyD')||keys.has('ArrowRight'))-Number(keys.has('KeyA')||keys.has('ArrowLeft'));
    vx=sideways*.8-forward*.6;vz=-sideways*.6-forward*.8;
    if(path.length){const next=path[0],dx=next.x-p.x,dz=next.z-p.z,distance=Math.hypot(dx,dz);if(distance<.25){path.shift();if(!path.length)targetMarker.visible=false;}else{vx=dx/distance;vz=dz/distance;}}
  }
  const length=Math.hypot(vx,vz);if(length>1){vx/=length;vz/=length;}
  const speed=keys.has('ShiftLeft')||keys.has('ShiftRight')?9:5.5;let velocity=player.linvel();if(Math.hypot(p.x+vx*.3,p.z+vz*.3)>WORLD_RADIUS-.5){vx=0;vz=0;path=[];}
  player.setLinvel({x:vx*speed,y:velocity.y,z:vz*speed},true);physics.step();
  const after=player.translation();astronaut.position.set(after.x,after.y-.88,after.z);
  if(length>.05){const yaw=Math.atan2(vx,vz),delta=Math.atan2(Math.sin(yaw-astronaut.rotation.y),Math.cos(yaw-astronaut.rotation.y));astronaut.rotation.y+=delta*.18;walkPhase+=dt*9;}
  const swing=length>.05?Math.sin(walkPhase)*.42:0;arms[0].rotation.x=swing;arms[1].rotation.x=-swing;legs[0].rotation.x=-swing;legs[1].rotation.x=swing;suit.position.y=length>.05?Math.abs(Math.sin(walkPhase))*.035:Math.sin(elapsed*2)*.012;
  if(length>.1&&elapsed-lastStep>.32&&after.y<1.1){lastStep=elapsed;beep(120+Math.random()*30,.035,.015);}
  for(const item of dynamic){const pos=item.body.translation(),q=item.body.rotation();item.o.position.copy(pos);item.o.quaternion.copy(q);if(pos.y<-4)item.body.setTranslation(item.start,true);}
  if(after.y<-4)reset();
}
const projected=new THREE.Vector3();
function updateUI(){
  const p=player.translation();nearest=null;let distance=Infinity;
  for(const place of facilities){const d=Math.hypot(p.x-place.front.x,p.z-place.front.z);if(d<5&&d<distance){nearest=place;distance=d;}
    projected.set(place.x,place.height,place.z).project(camera);const x=(projected.x+1)*innerWidth/2,y=(1-projected.y)*innerHeight/2;
    place.label.style.transform=`translate(${x}px,${y}px) translate(-50%,-100%)`;place.label.style.opacity=d>27||projected.z>1||x<0||x>innerWidth||y<65||y>innerHeight-70?'0':'1';place.label.style.visibility=d<5?'hidden':'visible';
  }
  $('position-readout').textContent=`${Math.round(p.x)} / ${Math.round(p.z)} · ${nearest?nearest.name.slice(5):'月面探索中'}`;
  $('map-player').setAttribute('cx',String(p.x));$('map-player').setAttribute('cy',String(p.z));
  const trigger=$('interact');trigger.hidden=!nearest||dialog.open||labMode;
  if(nearest){
    trigger.querySelector('.sign-title').textContent=({greenhouse:'GROW LAB',rover:'FITMIND',camp:'ABOUT ME',rocket:'LIFT OFF'})[nearest.id];
    trigger.setAttribute('aria-label',`${nearest.name.slice(5)}，按 Enter 或点击打开`);
    projected.set(nearest.x,nearest.height+.65,nearest.z).project(camera);
    trigger.style.left=`${Math.max(Math.min(260,innerWidth-45),Math.min(innerWidth-45,(projected.x+1)*innerWidth/2))}px`;
    trigger.style.top=`${Math.max(100,Math.min(innerHeight-155,(1-projected.y)*innerHeight/2))}px`;
  }
}
function resize(){const aspect=innerWidth/innerHeight,half=innerWidth<750?12:11;camera.left=-half*aspect;camera.right=half*aspect;camera.top=half;camera.bottom=-half;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);}
addEventListener('resize',resize);resize();
function frame(now){requestAnimationFrame(frame);if(document.hidden){lastTime=now;return;}const dt=Math.min((now-lastTime)/1000,.06);lastTime=now;elapsed+=dt;accumulator+=dt;while(accumulator>=1/60){step(1/60);accumulator-=1/60;}
  const p=player.translation();labBlend=THREE.MathUtils.lerp(labBlend,labMode?1:0,reduced?1:1-Math.exp(-dt*3));
  const look=new THREE.Vector3(p.x,0,p.z).lerp(new THREE.Vector3(-36,1.3,-32),labBlend);
  cameraTarget.lerp(look,reduced?1:1-Math.exp(-dt*4));
  const labOffset=new THREE.Vector3(Math.sin(labYaw)*25,24,Math.cos(labYaw)*25);
  camera.position.copy(cameraTarget).add(cameraOffset.clone().lerp(labOffset,labBlend));
  const desiredZoom=THREE.MathUtils.lerp(1,(innerWidth<750?3:3.2)*labZoom,labBlend);
  camera.zoom=desiredZoom;camera.updateProjectionMatrix();
  for(const shell of labShell){shell.material.opacity=.38*(1-labBlend);shell.visible=labBlend<.99;}
camera.lookAt(cameraTarget);sun.position.set(p.x-18,28,p.z+10);sun.target.position.set(p.x,0,p.z);sun.target.updateMatrixWorld();
  if(!reduced)for(const update of animated)update(elapsed);
  const launch=elapsed-launchTime;if(launch<12){const height=launch<5?Math.pow(launch/5,2)*18:Math.max(0,(12-launch)/7)*18;rocketBody.position.y=height;flame.visible=true;flame.scale.y=.7+Math.sin(elapsed*24)*.15;}else{rocketBody.position.y=0;flame.visible=false;}
  updateUI();renderer.render(scene,camera);
}
renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();toast('画面暂时休息了，请刷新重新着陆。');});
$('loading').hidden=true;requestAnimationFrame(frame);
