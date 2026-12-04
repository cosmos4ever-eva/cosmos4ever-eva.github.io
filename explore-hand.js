// Foreground EVA glove sampled from a transparent photographic asset.
window.createExploreHand=function(){
  let lift=0,tapAt=null,pending=null,last=0,pixels=[],tip={x:.46,y:.1};
  const image=new Image();image.src='assets/explore-glove-left.png';
  image.decode().then(()=>{
    const size=112,c=document.createElement('canvas');c.width=c.height=size;
    const ink=c.getContext('2d',{willReadFrequently:true});ink.drawImage(image,0,0,size,size);
    const data=ink.getImageData(0,0,size,size).data;
    for(let y=0;y<size;y++)for(let x=0;x<size;x++){
      const k=(y*size+x)*4;if(data[k+3]<120)continue;
      pixels.push({x:x/size,y:y/size,rgb:[data[k],data[k+1],data[k+2]],seed:(x*17+y*31)%101/101});
    }
    // The tallest finger is the contact point; no artificial pointing silhouette.
    const top=pixels.filter(p=>p.x>.25&&p.x<.7).sort((a,b)=>a.y-b.y)[0];
    if(top)tip={x:top.x,y:top.y};
  }).catch(()=>{});
  const smooth=t=>{t=Math.max(0,Math.min(1,t));return t*t*(3-2*t);};
  return {
    get busy(){return tapAt!==null;},
    tap(now,done){if(tapAt!==null)return;tapAt=now;pending=done;},
    cancel(){tapAt=null;pending=null;},
    draw(ctx,b,pointer,w,h,now,progress,focus,reduced){
      if(!b)return;
      const dt=Math.min(70,Math.max(0,now-last));last=now;
      const near=pointer.active&&pointer.x>b.x-85&&pointer.x<b.x+b.w+100&&pointer.y>b.y-90&&pointer.y<b.y+b.h+100;
      const desired=progress===0&&(near||focus||tapAt!==null)?1:0;
      lift=reduced?0:lift+(desired-lift)*(1-Math.exp(-dt/260));
      const age=tapAt===null?-1:now-tapAt;
      const touch=age<0?0:smooth((age-250)/300);
      const fade=lift*(1-smooth(progress*4));
      const contact={x:b.x+b.w*.90,y:b.y+b.h*.72};
      if(fade>.005&&pixels.length){
        const reach=smooth(lift);
        // Keep only the open glove, upright on the left; no shoulder or sleeve warp.
        const scale=Math.min(w*.34,h*.66)*1.20;
        const wrist={x:.63,y:.72};
        const angle=-Math.PI/2-Math.atan2(tip.y-wrist.y,tip.x-wrist.x);
        const cs=Math.cos(angle),sn=Math.sin(angle);
        const finger={x:contact.x,y:contact.y+(1-reach)*h*.48+(1-touch)*18};
        const cell=Math.max(4,Math.round(w/210));
        const palette=[[35,39,51],[55,61,78],[79,87,107],[111,121,143],
          [149,157,172],[186,188,187],[218,217,205],[247,239,215],[255,245,221]];
        // Accumulate onto the same screen-space grid as the portrait. This removes
        // the fine diagonal stippling caused by rotating individual source pixels.
        const grid=new Map();
        for(const p of pixels){
          // Follow the diagonal palm/cuff boundary in the source asset.
          const palmEdge=p.y+.55*p.x;
          if(palmEdge>=1.0)continue;
          const x=finger.x+((p.x-tip.x)*cs-(p.y-tip.y)*sn)*scale;
          const y=finger.y+((p.x-tip.x)*sn+(p.y-tip.y)*cs)*scale;
          const gx=Math.round(x/cell),gy=Math.round(y/cell),key=gx+','+gy;
          const l=(p.rgb[0]*.2126+p.rgb[1]*.7152+p.rgb[2]*.0722)/255;
          const tone=Math.round(255*Math.pow(l,.64));
          const bucket=grid.get(key)||{x:gx*cell,y:gy*cell,sum:0,n:0,seam:0,seed:p.seed};
          bucket.sum+=tone;bucket.n++;bucket.seam+=1-smooth((palmEdge-.98)/.02);
          grid.set(key,bucket);
        }
        ctx.save();
        for(const p of grid.values()){
          const tone=p.sum/p.n;
          const color=palette.reduce((best,c)=>Math.abs(c[1]-tone)<Math.abs(best[1]-tone)?c:best);
          const wave=.5+.5*Math.sin(now*.001*(1.1+p.seed*.85)+p.seed*Math.PI*2);
          const shimmer=.40+.60*Math.pow(wave,.65);
          ctx.globalAlpha=fade*p.seam/p.n;
          ctx.fillStyle=`rgb(${color.map(v=>Math.round(v*shimmer)).join(',')})`;
          ctx.fillRect(p.x,p.y,cell,cell);
        }
        ctx.restore();
      }
      if(age>=620){const done=pending;tapAt=null;pending=null;if(done)done(contact);}
    }
  };
};
