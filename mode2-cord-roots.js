/* Right-sided segmental teaching paths, anchored to the same horn contours
   as the drawn PAM50 section. The roots outside the outline are schematic. */
(function(root){
'use strict';
const MID=215;
const COLORS={sensory:'#f5ca67',motor:'#ff8fc0',cst:'#13baff'};
const INFO={
 cstTerminal:{ja:'外側皮質脊髄路の終末枝',en:'Lateral corticospinal tract · terminal collateral',color:COLORS.cst,
  description:'T1で、右側索の外側皮質脊髄路から右前角の運動回路へ入る代表例です。手指の運動に関わる直接結合を示し、すべての線維が直接つながるという意味ではありません。'},
 cstSynapse:{ja:'皮質脊髄線維とα運動ニューロンのシナプス',en:'Corticomotoneuronal synapse · teaching example',color:'#ffe37b',
  description:'水色の終末とピンクのα運動ニューロンは別の細胞です。α運動ニューロン自身の軸索が前根を通って出ます。'},

 dorsalRoot:{ja:'後根（感覚入力）',en:'Dorsal root · sensory input',color:COLORS.sensory,
  description:'末梢からの感覚線維が後根を通って脊髄に入ります。ここでは痛覚・温度覚の一次線維が後角で中継する例を示します。識別性触覚などの主線維は同側の後索へ進みます。'},
 ventralRoot:{ja:'前根（運動出力）',en:'Ventral root · motor output',color:COLORS.motor,
  description:'前角にあるα運動ニューロンの軸索が前根を通って脊髄を出て、骨格筋へ向かいます。'},
 alphaMotorNeuron:{ja:'α運動ニューロン（前角）',en:'Alpha motor neuron · ventral horn',color:COLORS.motor,
  description:'細胞体は前角にあり、軸索は前根から出ます。下行路の線維とは別のニューロンです。'},
 dorsalHornRelay:{ja:'後角での感覚中継',en:'Sensory relay · dorsal horn',color:COLORS.sensory,
  description:'痛覚・温度覚の一次線維は後角で中継します。脊髄視床路へ向かう二次線維は前白交連で交叉します。'}
};
const inside=(p,[x,y])=>p.reduce((v,a,i)=>{
 const b=p[(i+1)%p.length];
 return ((a[1]>y)!==(b[1]>y))&&(x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])?!v:v;
},false);
const inSet=(ps,p)=>(ps||[]).some(q=>inside(q,p));
function anchor(horn,gm,aim){
 const points=horn.flat(), min=Math.min(...points.map(q=>q[0])),max=Math.min(MID,Math.max(...points.map(q=>q[0])));
 const top=Math.min(...points.map(q=>q[1])),bot=Math.max(...points.map(q=>q[1]));
 let chosen=null,best=Infinity;
 for(let x=Math.ceil(min)+2;x<max-1;x++)for(let y=Math.ceil(top)+2;y<bot-1;y++){
  if(![[0,0],[-2,0],[2,0],[0,-2],[0,2]].every(([dx,dy])=>inSet(horn,[x+dx,y+dy])&&inSet(gm,[x+dx,y+dy])))continue;
  const score=(x-aim[0])**2+(y-aim[1])**2;
  if(score<best){best=score;chosen=[x,y];}
 }
 return chosen;
}
const cache=new Map();
function anatomy(seg){
 if(cache.has(seg))return cache.get(seg);
 const d=root.SpinePAM50StudyContours?.segments?.[seg]||root.SpinePAM50Contours?.segments?.[seg];
 if(!d)return null;
 const pts=d.cord.flat(), left=Math.min(...pts.map(q=>q[0])), top=Math.min(...pts.map(q=>q[1])), bottom=Math.max(...pts.map(q=>q[1]));
 const dh=d.dorsalHorn.filter(p=>p.some(q=>q[0]<MID));
 const vh=d.ventralHorn.filter(p=>p.some(q=>q[0]<MID));
 const target=(p,frac)=>{const q=p.flat();const a=Math.min(...q.map(v=>v[0])),b=Math.max(...q.map(v=>v[0]));const h=Math.min(...q.map(v=>v[1])),l=Math.max(...q.map(v=>v[1]));return [a+(b-a)*.43,h+(l-h)*frac];};
 const sensory=anchor(dh,d.gm,target(dh,.68)), motor=anchor(vh,d.gm,target(vh,.40));
 if(!sensory||!motor)return null;
 const a={sensory,motor,left,top,bottom};cache.set(seg,a);return a;
}
const smooth=(p0,p1,p2,p3,t)=>p0.map((v,i)=>v*(1-t)**3+3*p1[i]*t*(1-t)**2+3*p2[i]*t*t*(1-t)+p3[i]*t**3);
function layout(view,width,height,showCST=false){
 const a=anatomy(view.section.segment);if(!a)return null;
 const x=v=>view.offsetX+v*view.scale,y=v=>view.offsetY+v*view.scaleY;
 const S=[x(a.sensory[0]),y(a.sensory[1])],M=[x(a.motor[0]),y(a.motor[1])];
 const left=x(a.left), X=Math.min(left-9,Math.max(8,left-33));
 const margin=6, clip=n=>Math.max(margin,Math.min(height-margin,n));
 if(X<5||X>width-5||S[0]<=X+6||M[0]<=X+6)return null;
 const se=[X,clip(Math.max(S[1]+8,y(a.bottom)-1))],me=[X,clip(Math.min(M[1]-8,y(a.top)+1))];
 const s=[se,[X+11,se[1]],[S[0]-13,S[1]+13],S];
 const m=[M,[M[0]-13,M[1]-7],[X+12,me[1]],me];
 let cst=null, synapse=null;
 const from=view.fiberMarkers?.left;
 if(showCST&&view.section.segment==='T1'&&from){
  const d=root.SpinePAM50Contours.segments.T1;
  const valid=P=>inSet(d.cord,P);
  const start=[x(from[0]),y(from[1])];
  // Stop at a distinct presynaptic button close to, not in the alpha soma.
  const raw=[[a.motor[0]-3,a.motor[1]+4],[a.motor[0]-4,a.motor[1]+3],[a.motor[0]-3,a.motor[1]+3]]
   .find(P=>inSet(d.ventralHorn,P)&&inSet(d.gm,P));
  if(raw){
    const [j,k]=raw;const F=[x(j),y(k)];
    const P=[from,[from[0]+12,from[1]-1],[j-10,k+8],raw];
    if(Array.from({length:25},(_,i)=>smooth(...P,i/24)).every(valid)){
      cst=[start,...P.slice(1).map(([x0,y0])=>[x(x0),y(y0)])];synapse=F;
    }
  }
 }
 return {s:view.section.segment==='C1'||view.section.segment==='C1-C2'?null:s,m,S,M,cst,synapse};
}
function paint(ctx,view,width,height,phase,showCST=false){
 const g=layout(view,width,height,showCST);if(!g)return null;
 ctx.save();
 const draw=(p,color,sensory)=>{
   const [a,b,c,d]=p;
   ctx.beginPath();ctx.moveTo(...a);ctx.bezierCurveTo(...b,...c,...d);
   ctx.lineCap='round';ctx.strokeStyle='#253446';ctx.lineWidth=4.1;ctx.stroke();
   ctx.strokeStyle=color;ctx.lineWidth=2;ctx.setLineDash(sensory?[4,3]:[]);ctx.stroke();ctx.setLineDash([]);
   const t=.65,u=smooth(...p,t),v=smooth(...p,t-.025),ang=Math.atan2(u[1]-v[1],u[0]-v[0]);
   ctx.beginPath();ctx.moveTo(...u);
   for(const d of [-.55,.55])ctx.lineTo(u[0]-6*Math.cos(ang+d),u[1]-6*Math.sin(ang+d));
   ctx.closePath();ctx.fillStyle=color;ctx.fill();
   if(phase!=null)for(const t0 of [phase,(phase+.55)%1]){
     const p2=smooth(...p,.06+.88*t0);
     ctx.beginPath();ctx.arc(...p2,2.2,0,2*Math.PI);ctx.fillStyle='#fff8e7';ctx.fill();
   }
 };
 if(g.s)draw(g.s,COLORS.sensory,true);draw(g.m,COLORS.motor,false);
 if(g.cst)draw(g.cst,COLORS.cst,false);
 if(g.synapse){
   ctx.beginPath();ctx.arc(...g.synapse,2.5,0,2*Math.PI);ctx.fillStyle=INFO.cstSynapse.color;ctx.fill();
   ctx.lineWidth=.85;ctx.strokeStyle='#263952';ctx.stroke();
 }
 for(const [pos,col,r] of [[g.S,COLORS.sensory,2.7],[g.M,COLORS.motor,4.2]]){
   if(col===COLORS.sensory&&!g.s)continue;
   ctx.beginPath();ctx.arc(...pos,r,0,2*Math.PI);ctx.fillStyle=col;ctx.fill();
   ctx.lineWidth=1;ctx.strokeStyle='#253446';ctx.stroke();
 }
 ctx.restore();return g;
}
function hit(g,x,y){
 if(!g)return null;
 const dist=p=>Math.hypot(x-p[0],y-p[1]);
 if(g.synapse&&dist(g.synapse)<4.5&&dist(g.synapse)<dist(g.M))return {...INFO.cstSynapse,region:'cstSynapse'};
 if(dist(g.M)<5.8)return {...INFO.alphaMotorNeuron,region:'alphaMotorNeuron'};
 if(g.s&&dist(g.S)<5)return {...INFO.dorsalHornRelay,region:'dorsalHornRelay'};
 const min=p=>Math.min(...Array.from({length:25},(_,i)=>dist(smooth(...p,i/24))));
 const [s,m]=[g.s?min(g.s):Infinity,min(g.m)];
 const c=g.cst?min(g.cst):Infinity;
 if(c<4.5&&c<Math.min(s,m))return {...INFO.cstTerminal,region:'cstTerminal'};
 if(Math.min(s,m)>4.5)return null;
 const region=s<m?'dorsalRoot':'ventralRoot';return {...INFO[region],region};
}
root.Mode2CordRoots={COLORS,INFO,anatomy,layout,paint,hit,inside};
})(typeof window==='undefined'?globalThis:window);
