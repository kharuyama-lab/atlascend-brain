/* Screen-space labels: every connector shares the label center Y and
 * does not tilt with the model. The anchor always lies on the displayed
 * object. Can choose another real point along the same tract if crowded. */
(function(root){
'use strict';
function place(r,anchors,w,h,others,preferred,stagger=false){
 const indexes=anchors.map((_,i)=>i);
 if(preferred&&indexes.includes(preferred.index)){
   indexes.splice(indexes.indexOf(preferred.index),1);indexes.unshift(preferred.index);
 }
 const inset=9,gap=r.right-r.left<360?14:34;
 const passes=stagger?[0,9,-9,18,-18,27,-27,40,-40,54,-54,70,-70,90,-90,110,-110,145,-145]:[0];
 for(const shift of passes)for(const index of indexes){
  const a=anchors[index];if(!a)continue;
  const y=a.y+shift-h/2;
  if(y<r.top+42||y+h>r.bottom-inset)continue;
  const near=a.x<r.left+(r.right-r.left)/2?-1:1;
  const first=preferred?.side??near;
  for(const side of [first,-first]){
   const x=side>0?Math.max(a.x+gap,r.right-inset-w):Math.min(a.x-gap-w,r.left+inset);
   if(x<r.left+inset||x+w>r.right-inset)continue;
   if(others.some(b=>x<b.x+b.width+4&&x+w+4>b.x&&y<b.y+b.height+3&&y+h+3>b.y))continue;
   const end=side>0?x:x+w;
   const start=a.x+side*2.5;
   return {x,y,width:w,height:h,index,side,anchorX:a.x,centerY:a.y+shift,anchorY:a.y,startX:start,lineX:Math.min(start,end),lineW:Math.abs(end-start)};
  }
 }
 return null;
}
root.Mode2Callouts={place};
})(typeof window==='undefined'?globalThis:window);
