(function(root){
'use strict';
/* Same polylines in both panels. Coordinates are source-scan RAS, not MNI/GLB. */
const C={crossed:'#ffd681',uncrossed:'#79e8ec'};
function intersections(p,z){
  const hits=[];
  for(let i=0;i+5<p.length;i+=3){
    const a=p[i+2],b=p[i+5];
    if((a>z)===(b>z))continue;
    const t=(z-a)/(b-a);
    hits.push([p[i]+t*(p[i+3]-p[i]),p[i+1]+t*(p[i+4]-p[i+1]),z]);
  }
  return hits;
}
function displayed(d,side,part){
  const sides=side==='both'?['left','right']:[side];
  const parts=part==='all'?['crossed','uncrossed']:[part];
  return parts.flatMap(kind=>sides.map(s=>({kind,side:s,lines:d.lines[kind][s]})));
}
if(typeof module!=='undefined'&&module.exports){module.exports={intersections,displayed};return;}
const get=x=>document.getElementById(x);
const level=get('level'),height=get('height'),state=get('state'),orbit=get('orbit'),axial=get('axial');
const sideButton=get('side'),partButton=get('part'),reset=get('reset'),jumps=[...document.querySelectorAll('button[data-z]')];
let data,tiles,side='left',part='all',yaw=.20,pitch=.38,drag=null,pending=0;
const sides={left:'左',right:'右',both:'両側'},sideNext={left:'right',right:'both',both:'left'};
const parts={all:'交叉・非交叉',crossed:'交叉のみ',uncrossed:'非交叉のみ'},partNext={all:'crossed',crossed:'uncrossed',uncrossed:'all'};
const width=540,ht=372;
function prepare(canvas){
  const dpr=Math.min(window.devicePixelRatio||1,2);
  if(canvas.width!==width*dpr||canvas.height!==ht*dpr){canvas.width=width*dpr;canvas.height=ht*dpr;}
  const g=canvas.getContext('2d');
  g.setTransform(dpr,0,0,dpr,0,0);
  g.clearRect(0,0,width,ht);g.fillStyle='#111b29';g.fillRect(0,0,width,ht);
  return g;
}
function dot(g,x,y,r,fill){
  g.beginPath();g.arc(x,y,r,0,2*Math.PI);g.fillStyle=fill;g.fill();
  g.lineWidth=.8;g.strokeStyle='#101b29';g.stroke();
}
function line(g,rgba,p,w=1){
  if(p.length<2)return;
  g.beginPath();g.moveTo(p[0][0],p[0][1]);for(let i=1;i<p.length;i++)g.lineTo(p[i][0],p[i][1]);
  g.strokeStyle=rgba;g.lineWidth=w;g.stroke();
}
function label(g,s,x,y){g.fillStyle='#dcecf7';g.font='700 13px system-ui';g.textAlign='center';g.fillText(s,x,y);}
function draw(){
  pending=0;if(!data)return;
  const z=Number(level.value);
  const [x0,x1,y0,y1,z0]=data.fov,[pw,ph,cols]=data.tile;
  const idx=z-z0,sx=(idx%cols)*pw,sy=Math.floor(idx/cols)*ph;
  const a=prepare(orbit),b=prepare(axial);
  const groups=displayed(data,side,part);
  const marks=groups.flatMap(q=>q.lines.flatMap(line=>intersections(line,z).map(pt=>({pt,color:C[q.kind]}))));
  const fit=4.25, x=(width-(x1-x0)*fit)/2, y=(ht-(y1-y0)*fit)/2;
  const G=(xx,yy)=>[x+(x1-xx)*fit,y+(y1-yy)*fit];
  b.imageSmoothingEnabled=true;
  b.drawImage(tiles,sx,sy,pw,ph,x,y,(x1-x0)*fit,(y1-y0)*fit);
  for(const [s,u,v] of [['A',width/2,y-8],['P',width/2,ht-y+19],['R',x-19,ht/2+4],['L',width-x+19,ht/2+4]])label(b,s,u,v);
  for(const {pt,color} of marks)dot(b,...G(...pt),3.1,color);

  // Rotate around SI; oblique view elevates the horizontal plane but never changes the slice.
  const F=(x,y,z)=>{
    const cy=y+6,cz=z+15,cos=Math.cos(yaw),sin=Math.sin(yaw);
    const depth=Math.sin(yaw)*x+Math.cos(yaw)*cy;
    return [width/2+(-Math.cos(yaw)*x+Math.sin(yaw)*cy)*5.25,
            ht/2-cz*Math.cos(pitch)*5.25+depth*Math.sin(pitch)*5.25];
  };
  function drawGroup(front){
    for(const q of groups){
      a.globalAlpha=q.side===side||side!=='both'?.76:.68;
      for(const wire of q.lines){
        const segs=[];let linePts=[];
        for(let i=0;i+5<wire.length;i+=3){
          const p=[wire[i],wire[i+1],wire[i+2]],r=[wire[i+3],wire[i+4],wire[i+5]];
          const inside=(v)=>front?v[2]>=z:v[2]<=z;
          if(inside(p)&&linePts.length===0)linePts.push(F(...p));
          if(inside(p)!==inside(r)){
            const t=(z-p[2])/(r[2]-p[2]);
            const cut=F(p[0]+t*(r[0]-p[0]),p[1]+t*(r[1]-p[1]),z);
            linePts.push(cut);
            if(inside(p)){segs.push(linePts);linePts=[];}
          }
          if(inside(r))linePts.push(F(...r));
        }
        if(linePts.length)segs.push(linePts);
        for(const seg of segs)line(a,C[q.kind],seg,1.22);
      }
    }
    a.globalAlpha=1;
  }
  drawGroup(false);
  const [u,v]=F(x1,y1,z),[r,s]=F(x0,y1,z),[c,d]=F(x1,y0,z);
  a.save();
  a.transform((r-u)/pw,(s-v)/pw,(c-u)/ph,(d-v)/ph,u,v);
  a.globalAlpha=.34;
  a.drawImage(tiles,sx,sy,pw,ph,0,0,pw,ph);
  a.restore();
  line(a,'#88b3cf',[F(x1,y1,z),F(x0,y1,z),F(x0,y0,z),F(x1,y0,z),F(x1,y1,z)]);
  drawGroup(true);
  for(const {pt,color} of marks)dot(a,...F(...pt),2.4,color);
  label(a,'頭側',39,25);label(a,'尾側',39,ht-15);
  const za=z>=0?String(z):'−'+Math.abs(z);
  height.value='参照座標 '+za+' mm';
  level.setAttribute('aria-valuetext',height.value+'、同一撮像の水平断面');
  sideButton.textContent='小脳の起始：'+sides[side];sideButton.title='押すと'+sides[sideNext[side]]+'を表示';
  partButton.textContent=parts[part];partButton.title='押すと'+parts[partNext[part]]+'を表示';
  for(const e of jumps)e.setAttribute('aria-current',String(Number(e.dataset.z)===z));
  const hasCross=groups.some(q=>q.kind==='crossed'&&q.lines.some(p=>intersections(p,z).length));
  const hasUncross=groups.some(q=>q.kind==='uncrossed'&&q.lines.some(p=>intersections(p,z).length));
  const hits=hasCross&&hasUncross?'交叉・非交叉成分':hasCross?'交叉成分':hasUncross?'非交叉成分':'';
  state.textContent=hits?hits+'の参照線と、この断面が交わる位置を表示しています。':'この高さには、選択中の参照線がありません。';
}
function update(){if(!pending)pending=requestAnimationFrame(draw);}
level.addEventListener('input',update);
sideButton.onclick=()=>{side=sideNext[side];update();};
partButton.onclick=()=>{part=partNext[part];update();};
reset.onclick=()=>{yaw=.20;pitch=.38;update();};
for(const e of jumps)e.onclick=()=>{level.value=e.dataset.z;update();};
orbit.onpointerdown=e=>{drag=[e.clientX,e.clientY];orbit.setPointerCapture(e.pointerId);orbit.dataset.dragging='true';};
orbit.onpointermove=e=>{if(!drag)return;yaw+=(e.clientX-drag[0])*.01;pitch=Math.max(.19,Math.min(.68,pitch+(e.clientY-drag[1])*.002));drag=[e.clientX,e.clientY];update();};
orbit.onpointerup=orbit.onpointercancel=()=>{drag=null;orbit.dataset.dragging='false';};
orbit.onkeydown=e=>{
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){yaw+=(e.key==='ArrowLeft'?-.16:.16);e.preventDefault();update();}
  if(e.key==='ArrowUp'||e.key==='ArrowDown'){pitch=Math.max(.19,Math.min(.68,pitch+(e.key==='ArrowUp'?.08:-.08)));e.preventDefault();update();}
};
const dir='./mode2_reference_assets/';
function acquireImage(){
  return new Promise((resolve,reject)=>{
    const i=new Image();i.onload=()=>resolve(i);i.onerror=reject;i.src=dir+'drtt-paired-b0.png?v=1';
  });
}
Promise.all([fetch(dir+'drtt-paired.json?v=1').then(r=>{if(!r.ok)throw Error(r.status);return r.json();}),acquireImage()]).then(([d,i])=>{
  if(d.schema!==1||!d.lines||d.tile[0]*d.tile[2]!==i.width||d.tile[1]*d.tile[3]!==i.height)throw Error('Invalid view data');
  data=d;tiles=i;level.min=data.fov[4];level.max=data.fov[5];
  for(const e of [level,sideButton,partButton,reset,...jumps])e.disabled=false;
  draw();
}).catch(()=>{state.textContent='拡散MRIの参照データを読み込めませんでした。';});
})(typeof window!=='undefined'?window:globalThis);
