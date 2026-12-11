/* Anatomical worksheet for the rendered cervical sections. Matches landmarks
 * and PAM50 reference zones without pretending that GLB tubes are registered
 * to PAM50. A separate branch label controls true gray-matter/commissural hits. */
(function(root){
'use strict';
const REGION={
 lCST:'側索（外側皮質脊髄路の参照範囲）',aCST:'前索内側',gracilis:'薄束',cuneatus:'楔状束',
 anterolateral:'前外側系',spinocerebellar:'側索腹外側',dorsolateral:'側索の背外側表層',
 ventralFuniculus:'前索',anterolateralSurface:'前外側の表層',lateralFuniculus:'側索',
 dorsalHorn:'後角',commissure:'前白交連付近',input:'後角への入力',uncrossedTerminal:'同側灰白質への終末枝',
};
const MID=215;
function make(seg){
 const data=(root.SpinePAM50StudyContours||root.SpinePAM50Contours)?.segments?.[seg];if(!data)return null;
 const poly=data.cord.flat(),raw=seg.split('-'),level=(s)=>s==='T1'?9:Number(s.slice(1));
 const lev=raw.reduce((a,p)=>a+level(p),0)/raw.length;
 const l=Math.min(...poly.map(p=>p[0])),r=Math.max(...poly.map(p=>p[0])),top=Math.min(...poly.map(p=>p[1])),bottom=Math.max(...poly.map(p=>p[1]));
 // The commissure sits ventral to the grey bridge. Find its local midline,
 // independently of rough 3D proportions or the cord bounding-box center.
 const midYs=[];
 const inside=(key,x,y)=>!!data[key]?.some(p=>root.Mode2CordRoots.inside(p,[x,y]));
 for(let y=Math.ceil(top);y<bottom;y++)if(inside('gm',MID,y))midYs.push(y);
 const cy=midYs.length?midYs.at(0)+(midYs.at(-1)-midYs.at(0))/2:(top+bottom)/2;
 return {data,l,r,top,bottom,cy,lev,inside};
}
const cache=new Map(),placement=new Map();
function category(a,s){
 const k=a.id,label=a.routeLabel||'',dorsal=a.y>s.cy,dx=Math.abs(a.x-MID);
 switch(k){
  case 'Uncrossed lateral corticospinal component':
    return s.lev>=7&&dx<53?'uncrossedTerminal':'lCST';
  case 'Anterior corticospinal tract':return 'aCST';
  case 'Dorsal column–medial lemniscus pathway':
    if(label.startsWith('下肢から'))return 'gracilis';
    if(label.startsWith('上肢から'))return 'cuneatus';
    return null;
  case 'Spinothalamic tract':
    if(label.startsWith('上肢からの入力'))return 'dorsalHorn';
    if(label.startsWith('頸髄の前白交連')){
      if(dx<18)return 'commissure';
      if(a.x<MID)return dorsal?'dorsalHorn':'input';
    }
    return 'anterolateral';
  case 'Dorsal spinocerebellar tract':return 'dorsolateral';
  case 'Ventral spinocerebellar tract':return 'spinocerebellar';
  case 'Reticulospinal tract':return label.startsWith('橋網様体')?'ventralFuniculus':'lateralFuniculus';
  case 'Lateral vestibulospinal tract':return s.lev<=3?'anterolateralSurface':'ventralFuniculus';
  case 'Medial vestibulospinal tract':return 'ventralFuniculus';
  default:return null;
 }
}
function mask(s,key,sign,x,y){
 const d=Math.abs(x-MID),rx=sign<0?MID-s.l:s.r-MID,dir=sign<0?-1:1;
 if(!s.inside('cord',x,y))return false;
 if(key!=='commissure'&&(x-MID)*sign<1)return false;
 const gm=s.inside('gm',x,y);
 if(key==='dorsalHorn')return gm&&s.inside('dorsalHorn',x,y);
 if(key==='input')return gm&&(s.inside('dorsalHorn',x,y)||s.inside('intermediate',x,y));
 if(key==='uncrossedTerminal')return gm&&(s.inside('intermediate',x,y)||s.inside('ventralHorn',x,y));
 if(gm)return false;
 if(key==='commissure')return d<=18&&y<s.cy-2&&y>s.cy-23;
 if(key==='dorsolateral')return y>s.cy+5&&d>.59*rx&&s.inside('lateralFuniculus',x,y)&&!s.inside('cord',x+dir*.18*rx,y);
 if(key==='anterolateralSurface')return y<s.cy&&d>.56*rx&&s.inside('lateralFuniculus',x,y)&&!s.inside('cord',x+dir*.22*rx,y);
 if(key==='lateralFuniculus')return y<s.cy+5&&s.inside(key,x,y);
 if(key==='ventralFuniculus')return y<s.cy&&s.inside(key,x,y);
 return s.inside(key,x,y);
}
function fix(a,seg){
 if(!cache.has(seg))cache.set(seg,make(seg));
 const s=cache.get(seg);if(!s||!Number.isFinite(a.x)||!Number.isFinite(a.y))return null;
 const key=category(a,s),sign=a.x<MID?-1:1;
 if(!key)return null;
 const valid=(x,y)=>mask(s,key,sign,x,y);
 const relay=key==='dorsalHorn'&&a.routeLabel?.startsWith('上肢からの入力')?root.Mode2CordRoots.anatomy(seg)?.sensory:null;
 const target=relay||[a.x,key==='commissure'?Math.min(a.y,s.cy-9):a.y];
 const id=seg+'|'+key+'|'+sign+'|'+a.x.toFixed(3)+'|'+a.y.toFixed(3);
 let chosen=placement.get(id),best=Infinity;
 // Place within the same cross-section, local side and defined anatomical zone.
 // A modest buffer prevents a representative marker from visually anchoring
 // to the opposite horn at interpolated levels. Do not shift across the midline.
 const margin=key==='commissure'?.9:1.2;
 if(!placement.has(id)){
 for(let x=Math.ceil(s.l);x<=s.r;x++)for(let y=Math.ceil(s.top);y<=s.bottom;y++){
   const d=(x-target[0])**2+(y-target[1])**2;
   if(d>=best||!valid(x,y)||!valid(x+margin,y)||!valid(x-margin,y)||!valid(x,y+margin)||!valid(x,y-margin))continue;
   best=d;chosen=[x,y];
 }
   if(placement.size>1800)placement.clear();
   placement.set(id,chosen);
 }
 if(!chosen||Math.hypot(chosen[0]-a.x,chosen[1]-a.y)>32)return null;
 const region=REGION[key],branch=a.routeLabel||'';
 return {...a,x:chosen[0],y:chosen[1],zone:key,region,description:region+'の代表位置。'+(branch?branch+'。':'')+'個々の線維束の境界ではありません。'};
}
root.Mode2CordSectionReview={make,mask,fix,category};
})(typeof window==='undefined'?globalThis:window);
