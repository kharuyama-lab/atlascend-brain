/* Stable numbering and one marker style for the Mode 2 reference sections.
 * Number badges are labels with leaders, not shifted anatomical points. */
(function(root){
 'use strict';
 const numbers=['Corticospinal tract','Uncrossed lateral corticospinal component','Anterior corticospinal tract','Corticobulbar tract',
   'Dorsal column–medial lemniscus pathway','Spinothalamic tract','Dorsal spinocerebellar tract','Ventral spinocerebellar tract',
   'Reticulospinal tract','Lateral vestibulospinal tract','Medial vestibulospinal tract','Corticopontine tract',
   'Dentatorubrothalamic tract','Superior thalamic radiation','Optic radiation'];
 const number=id=>numbers.indexOf(id)+1;
 function dot(ctx,x,y,r,colors){
   if(r<=0||!colors.length)return;
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=colors[0];ctx.fill();
   if(colors.length>1)colors.forEach((color,i)=>{
     ctx.beginPath();ctx.moveTo(x,y);
     ctx.arc(x,y,r,-Math.PI/2+i*2*Math.PI/colors.length,-Math.PI/2+(i+1)*2*Math.PI/colors.length);
     ctx.closePath();ctx.fillStyle=color;ctx.fill();
   });
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.strokeStyle='#182638';ctx.lineWidth=1;ctx.stroke();
 }
 function labels(points,w,h){
   const lanes=[[],[]],slots=Math.max(1,Math.floor((h-24)/18));
   const order=[...points].sort((a,b)=>a.y-b.y||a.number-b.number);
   const groups=[];
   for(const p of order){
     const prev=groups.find(q=>q.number===p.number&&Math.hypot(q.x-p.x,q.y-p.y)<6);
     if(!prev)groups.push(p);
   }
   for(const q of groups){
     const lane=Number(q.x>=w/2),arr=lanes[lane];
     if(arr.length<slots)arr.push(q);
     else if(lanes[1-lane].length<slots)lanes[1-lane].push(q);
   }
   return lanes.flatMap((arr,lane)=>{
     arr.sort((a,b)=>a.y-b.y);
     let last=-4;
     return arr.map((p,i)=>{
       const labelY=Math.max(last+18,Math.min(p.y,h-12-(arr.length-1-i)*18));
       last=labelY;
       return {...p,labelX:lane?w-15:15,labelY};
     });
   });
 }
 function draw(ctx,points,w,h,numbered){
   const labeled=numbered?labels(points,w,h):[];
   for(const a of labeled){
     ctx.beginPath();ctx.moveTo(a.x,a.y);
     ctx.lineTo(a.labelX+(a.labelX>w/2?-13:13),a.labelY);ctx.lineTo(a.labelX,a.labelY);
     ctx.strokeStyle='#9bafc4';ctx.lineWidth=.75;ctx.stroke();
   }
   points.forEach(a=>dot(ctx,a.x,a.y,a.r||3.8,[a.color]));
   for(const a of labeled){
     dot(ctx,a.labelX,a.labelY,7.5,[a.color]);
     ctx.fillStyle='#101926';ctx.font='700 9px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
     ctx.fillText(a.number,a.labelX,a.labelY+.4);
   }
   ctx.textAlign='left';ctx.textBaseline='alphabetic';
   return [...labeled.map(a=>({...a,x:a.labelX,y:a.labelY,radius:9})),...points];
 }
 root.Mode2SliceSymbols={number,dot,labels,draw};
})(typeof window==='undefined'?globalThis:window);
