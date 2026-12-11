(function(root){
'use strict';
const zones={medulla:[2,8,'延髄',4],pons:[9,17,'橋',12],midbrain:[18,21,'中脳',19]};
const ids={cst:'Corticospinal tract',ml:'Dorsal column–medial lemniscus pathway',stt:'Spinothalamic tract'};
const labels={cst:'皮質脊髄線維',ml:'内側毛帯',stt:'脊髄視床路',px:'錐体交叉',olive:'下オリーブ核・主核',
  ventricle:'第四脳室',aqueduct:'中脳水道',trigeminal:'三叉神経（V）',abducens:'外転神経（VI）',
  facial:'顔面神経（VII）',hypoglossal:'舌下神経核（XII）',gracile:'薄束核（左右の区分なし）',cuneate:'楔状束核'};
function zone(i){return Object.keys(zones).find(k=>i>=zones[k][0]&&i<=zones[k][1]);}
function hit(lines,x,y){for(let j=0;j<lines.length;j+=3){if(lines[j]>y)break;if(lines[j]===y&&x>=lines[j+1]&&x<lines[j+2])return true;}return false;}
if(typeof module!=='undefined'&&module.exports){module.exports={zones,zone,hit,ids,labels};return;}
const get=x=>document.getElementById(x),slider=get('level'),status=get('state'),canvas=get('axial');
const ctx=canvas.getContext('2d'), current=get('current'), tray=get('tracts');
const routeButtons=Object.keys(ids).map(k=>{
 const b=document.createElement('button'),sw=document.createElement('span');b.type='button';b.dataset.tract=k;b.setAttribute('aria-pressed','true');
 sw.className='swatch';sw.style.background=root.Mode2Pathways.PATHWAYS.find(r=>r.id===ids[k]).color;
 b.append(sw,labels[k]);tray.append(b);return [k,b,sw.style.background];
});
const active=new Set(Object.keys(ids)), zoneButtons=[...document.querySelectorAll('[data-zone]')];
const tissueColors={outline:'#34475a',olive:'#697c8f',ventricle:'#172130',aqueduct:'#172130',
 trigeminal:'#a9b8c8',abducens:'#a9b8c8',facial:'#a9b8c8',hypoglossal:'#a9b8c8',gracile:'#cabbf2',cuneate:'#e3d6ff'};
const colors={...tissueColors,...Object.fromEntries(routeButtons.map(([k,,c])=>[k,c]))};
colors.px=colors.cst;
let data,view,visible=[];
function draw(){
 if(!data)return;
 const i=+slider.value,b=zone(i),s=data.sections[i];
 const box=data.crop, scale=Math.min(510/box[2],306/box[3]), x=(600-box[2]*scale)/2, y=(380-box[3]*scale)/2;
 view={x,y,scale};
 ctx.fillStyle='#111c2b';ctx.fillRect(0,0,600,380);
 ctx.save();ctx.translate(x,y);
 function plot(lines,color){
   ctx.fillStyle=color;
   for(let j=0;j<lines.length;j+=3){
     const top=Math.round(lines[j]*scale),bottom=Math.round((lines[j]+1)*scale);
     const left=Math.round(lines[j+1]*scale),right=Math.round(lines[j+2]*scale);
     ctx.fillRect(left,top,right-left,bottom-top);
   }
 }
 plot(s.outline,colors.outline);
 visible=[];
 for(const [key,lines] of Object.entries(s.labels)){
   const route=key.split(':')[0];if((route==='gracile'||route==='cuneate')&&!active.has('ml'))continue;if((ids[route]||route==='px')&&!active.has(route==='px'?'cst':route))continue;
   plot(lines,colors[route]);visible.push([key,lines]);
 }
 ctx.restore();
 ctx.fillStyle='#dce8f6';ctx.font='bold 15px system-ui';ctx.textAlign='center';
 for(const [t,xx,yy] of [['A / 腹側',300,22],['P / 背側',300,365],['R',20,195],['L',580,195]])ctx.fillText(t,xx,yy);
 zoneButtons.forEach(n=>n.setAttribute('aria-pressed',String(b===n.dataset.zone)));
 const absent=[...active].filter(k=>!Object.keys(s.labels).some(x=>x.startsWith(k+':')||(k==='cst'&&x==='px')));
 status.textContent=zones[b][2]+'　'+(i-1)+' / 20'+(absent.length?'　未区分：'+absent.map(k=>labels[k]).join('・'):'')+(active.has('ml')&&(s.labels.gracile||s.labels['cuneate:L'])?'　後索の中継核を表示':'');
 slider.setAttribute('aria-valuetext',status.textContent);
 current.textContent='断面を指すと名称を表示します。';
}
canvas.addEventListener('pointermove',e=>{
 if(!view)return;const r=canvas.getBoundingClientRect(), x=(e.clientX-r.left)*600/r.width, y=(e.clientY-r.top)*380/r.height;
 const u=Math.round((x-view.x)/view.scale-.5),v=Math.round((y-view.y)/view.scale-.5);
 const k=[...visible].reverse().find(([,lines])=>hit(lines,u,v))?.[0], [id,side]=k?k.split(':'):[];
 current.textContent=k?(side==='L'?'左 ':side==='R'?'右 ':'')+labels[id]:'断面を指すと名称を表示します。';
});
canvas.addEventListener('pointerleave',()=>current.textContent='断面を指すと名称を表示します。');
for(const [k,b] of routeButtons)b.addEventListener('click',()=>{if(active.has(k))active.delete(k);else active.add(k);b.setAttribute('aria-pressed',String(active.has(k)));draw();});
for(const b of zoneButtons)b.addEventListener('click',()=>{slider.value=zones[b.dataset.zone][3];draw();});
slider.addEventListener('input',draw);
const requested=new URLSearchParams(location.search).get('level');
if(zones[requested])slider.value=zones[requested][3];
fetch('./mode2_reference_assets/duke-brainstem-contours.json?v=42').then(r=>{if(!r.ok)throw new Error(r.status);return r.json();}).then(d=>{data=d;slider.disabled=false;draw();}).catch(()=>status.textContent='断面データを読み込めませんでした。');
})(typeof window!=='undefined'?window:globalThis);
