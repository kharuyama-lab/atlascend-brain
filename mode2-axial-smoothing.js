/* Mode 2 display reconstruction. Work on label coverage, never blur the RGB
   image across structures. Source masks, tract overlays and picking stay in
   the original coordinate system. Only recently viewed slices are cached. */
(function(root){'use strict';
  const palette=['#131d2a','#778fa9','#b4c6d9','#829bad','#c59f77','#6398c0','#a58ebc','#c3a16b','#ca827f','#9b7cbb','#67b4a6','#32618c'];
  const colors=palette.map(h=>{const n=parseInt(h.slice(1),16);return [(n>>16)&255,(n>>8)&255,n&255];});
  const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  function render(ids,sz){
    if(!ids || ids.length!==sz*sz)return null;
    let left=sz,top=sz,right=-1,bottom=-1;
    for(let i=0;i<ids.length;i++)if(ids[i]){
      const x=i%sz,y=(i/sz)|0;
      if(x<left)left=x;if(x>right)right=x;if(y<top)top=y;if(y>bottom)bottom=y;
    }
    if(right<0)return null;
    // Two source pixels around the extent are enough for the display AA.
    const x0=Math.max(0,left-2),y0=Math.max(0,top-2);
    const w=Math.min(sz,right+3)-x0,h=Math.min(sz,bottom+3)-y0;
    const factor=3,W=w*factor,H=h*factor;
    const canvas=document.createElement('canvas');canvas.width=W;canvas.height=H;
    const ctx=canvas.getContext('2d');if(!ctx)return null;
    const image=ctx.createImageData(W,H),pixels=image.data, count=new Float32Array(colors.length);
    // The narrow coverage kernel rounds voxel stairs. Dominant labels are
    // sharpened after reconstruction, so the result is not a soft-focus blur.
    const axis=(start,len)=>Array.from({length:len},(_,i)=>{
      const p=start+(i+.5)/factor-.5,b=Math.floor(p)-1;
      const index=[],weight=[];
      for(let k=0;k<4;k++){
        index[k]=clamp(b+k,0,sz-1);
        weight[k]=Math.exp(-((b+k-p)**2)/1.12);
      }
      const sum=weight.reduce((a,b)=>a+b,0);
      return {index,weight:weight.map(x=>x/sum),nearest:clamp(Math.round(p),0,sz-1),dist:p-Math.round(p)};
    });
    const ax=axis(x0,W),ay=axis(y0,H);
    let p=0;
    for(const Y of ay){
      const r0=Y.index[0]*sz,r1=Y.index[1]*sz,r2=Y.index[2]*sz,r3=Y.index[3]*sz;
      for(const X of ax){
        const [a,b,c,d]=X.index;
        const first=ids[r1+b];
        let color=colors[first]||colors[0],R=color[0],G=color[1],B=color[2];
        if(!(ids[r0+a]===first&&ids[r0+b]===first&&ids[r0+c]===first&&ids[r0+d]===first&&
             ids[r1+a]===first&&ids[r1+c]===first&&ids[r1+d]===first&&
             ids[r2+a]===first&&ids[r2+b]===first&&ids[r2+c]===first&&ids[r2+d]===first&&
             ids[r3+a]===first&&ids[r3+b]===first&&ids[r3+c]===first&&ids[r3+d]===first)){
          count.fill(0);
          for(let j=0;j<4;j++){
            const row=Y.index[j]*sz,yw=Y.weight[j];
            for(let k=0;k<4;k++)count[ids[row+X.index[k]]]+=yw*X.weight[k];
          }
          // Preserve a thin labelled structure's core, notably small CSF
          // spaces, without restoring its full rectangular voxel outline.
          const raw=ids[Y.nearest*sz+X.nearest];
          if(raw && Math.max(Math.abs(X.dist),Math.abs(Y.dist))<.25 && count[raw]<.42)count[raw]=.42;
          let best=0;
          for(let id=0;id<count.length;id++)if(count[id]>best)best=count[id];
          R=G=B=0;let sum=0;
          for(let id=0;id<count.length;id++){
            const q=clamp((count[id]-best+.39)/.39,0,1), alpha=q*q*(3-2*q);
            if(!alpha)continue;
            const col=colors[id];
            R+=alpha*col[0];G+=alpha*col[1];B+=alpha*col[2];sum+=alpha;
          }
          R/=sum;G/=sum;B/=sum;
        }
        pixels[p++]=R;pixels[p++]=G;pixels[p++]=B;pixels[p++]=255;
      }
    }
    ctx.putImageData(image,0,0);
    return {canvas,x0,y0,w,h};
  }
  function fit(box,sz,width,height){
    const mx=23,my=24;
    const w=Math.max(76,box.w+8),h=Math.max(76,box.h+8);
    const scale=Math.min(Math.max(1,width-2*mx)/w,Math.max(1,height-2*my)/h);
    return {dx:width/2-(box.x0+box.w/2)*scale,dy:height/2-(box.y0+box.h/2)*scale,size:sz*scale,scale};
  }
  root.Mode2AxialSmooth={render,fit,palette};
})(window);
