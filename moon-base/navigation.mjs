// Small grid planner for click-to-walk. Physics remains the final collision authority.
export function route(start, goal, obstacles, radius=20) {
  const valid=(x,z)=>Math.hypot(x,z)<radius-1 && !obstacles.some(o=>Math.abs(x-o.x)<o.w/2+.65&&Math.abs(z-o.z)<o.d/2+.65);
  const key=(x,z)=>`${x},${z}`;
  let gx=Math.round(goal.x),gz=Math.round(goal.z);
  if(!valid(gx,gz))return [];
  const sx=Math.round(start.x),sz=Math.round(start.z),first=key(sx,sz),last=key(gx,gz);
  const open=[{x:sx,z:sz,g:0,f:Math.hypot(gx-sx,gz-sz)}],cost=new Map([[first,0]]),parent=new Map();
  for(let n=0;open.length&&n<5000;n++){
    open.sort((a,b)=>a.f-b.f);const p=open.shift(),pk=key(p.x,p.z);
    if(pk===last){const path=[{x:gx,z:gz}];let k=last;while(parent.has(k)){k=parent.get(k);const [x,z]=k.split(',').map(Number);path.push({x,z});}return path.reverse().slice(1);}
    for(const [dx,dz] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){
      const x=p.x+dx,z=p.z+dz;if(!valid(x,z)||!valid(p.x+dx,p.z)||!valid(p.x,p.z+dz))continue;
      const g=p.g+Math.hypot(dx,dz),k=key(x,z);if(g>=(cost.get(k)??Infinity))continue;
      cost.set(k,g);parent.set(k,pk);open.push({x,z,g,f:g+Math.hypot(gx-x,gz-z)});
    }
  }
  return [];
}
