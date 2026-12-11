'use strict';
const slider=document.getElementById('level'),height=document.getElementById('height'),state=document.getElementById('state');
const orbit=document.getElementById('orbit'),axial=document.getElementById('axial');
const C={L:'#7ee3da',R:'#ffb47e'};
let data,side='both',yaw=.10,drag=null;
function intersect(p,z){
 const hits=[];
 for(let i=0;i+5<p.length;i+=3){
   const az=p[i+2],bz=p[i+5];
   if((az>z)===(bz>z))continue;
   const t=(z-az)/(bz-az);
   hits.push([p[i]+t*(p[i+3]-p[i]),p[i+1]+t*(p[i+4]-p[i+1])]);
 }
 return hits;
}
function draw(){
 if(!data)return;
 const z=+slider.value;document.getElementById('level-zone').textContent=z<=-47?'延髄を確認できる高さ':z>=-22?'中脳を含む高さ':'橋を含む高さ';const list=side==='both'?['L','R']:[side];
 height.value='z = '+String(z).replace('-','−')+' mm';
 const a=orbit.getContext('2d'), b=axial.getContext('2d');
 const F=(x,y,z)=>[260+(Math.cos(yaw)*x+Math.sin(yaw)*(y+28))*7.05,210-(z+31)*7.05+(-Math.sin(yaw)*x+Math.cos(yaw)*(y+28))*1.65];
 const G=(x,y)=>[260-x*8.75,217-(y+28)*8.75];
 const path=(g,A)=>{g.beginPath();A.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();};
 const outline=(g,ar,f,k)=>{g.beginPath();for(let i=0;i<ar.length;i+=4){const q=f(ar[i],ar[i+1],k),r=f(ar[i+2],ar[i+3],k);g.moveTo(...q);g.lineTo(...r);}g.stroke();};
 for(const g of [a,b]){g.clearRect(0,0,520,422);g.lineWidth=1;}
 a.strokeStyle='#5c748b';a.globalAlpha=.42;
 for(let k=data.low;k<=data.high;k+=4)outline(a,data.bands[k]||[],F,k);
 a.globalAlpha=1;a.strokeStyle='#7dd4eb';
 path(a,[[-25,-51],[25,-51],[25,-8],[-25,-8],[-25,-51]].map(p=>F(...p,z)));
 b.strokeStyle='#9db6c9';outline(b,data.bands[z]||[],G,z);
 b.font='bold 14px system-ui';b.fillStyle='#ddeaf4';b.textAlign='center';
 for(const [s,x,y] of [['A',260,24],['P',260,407],['R',23,221],['L',497,221]])b.fillText(s,x,y);
 let any=false;
 for(const k of list){
   a.strokeStyle=C[k];a.lineWidth=1.1;a.globalAlpha=.62;
   for(const s of data[k]){
     const pts=[];for(let i=0;i<s.length;i+=3)pts.push(F(s[i],s[i+1],s[i+2]));
     path(a,pts);
   }
   a.globalAlpha=1;a.fillStyle=b.fillStyle=C[k];
   for(const s of data[k])for(const p of intersect(s,z)){
     any=true;
     for(const [g,q] of [[a,F(...p,z)],[b,G(...p)]]){
       g.beginPath();g.arc(...q,g===a?2:2.4,0,Math.PI*2);g.fill();
     }
   }
 }
 state.textContent=any?'表示中の参照線と、選んだ高さの交点を表示しています。':'この高さには、選択した側の参照線の交点がありません。';
}
slider.addEventListener('input',draw);
for(const x of document.querySelectorAll('button[data-side]'))x.onclick=()=>{
 side=x.dataset.side;for(const y of document.querySelectorAll('button[data-side]'))y.setAttribute('aria-pressed',String(y===x));draw();
};
document.getElementById('rotate').onclick=()=>{yaw+=Math.PI;draw();};
orbit.onpointerdown=e=>{drag=e.clientX;orbit.setPointerCapture(e.pointerId);};
orbit.onpointermove=e=>{if(drag===null)return;yaw+=(e.clientX-drag)*.012;drag=e.clientX;draw();};
orbit.onpointerup=orbit.onpointercancel=()=>{drag=null;};
fetch('./mode2_reference_assets/stt-medulla-paired.json').then(r=>{if(!r.ok)throw Error('asset');return r.json()}).then(v=>{data=v;slider.min=v.low;slider.max=v.high;slider.disabled=false;draw();}).catch(()=>{state.textContent='参照データを読み込めませんでした。';});
