/* Teaching locators for the independent ICBM/CerebrA reference. These are not
 * registered tractography, and do not change any reference pixels or meshes.
 * Route selection and height come from the synchronised 3D teaching path. */
(function(root){
'use strict';
const ids={cst:'Corticospinal tract',uc:'Uncrossed lateral corticospinal component',ac:'Anterior corticospinal tract',
 cp:'Corticopontine tract',cb:'Corticobulbar tract',rs:'Reticulospinal tract',lv:'Lateral vestibulospinal tract',
 mv:'Medial vestibulospinal tract',dc:'Dorsal column–medial lemniscus pathway',st:'Spinothalamic tract',
 ds:'Dorsal spinocerebellar tract',vs:'Ventral spinocerebellar tract',dt:'Dentatorubrothalamic tract',
 str:'Superior thalamic radiation',or:'Optic radiation'};
const pyramidal=new Set([ids.cst,ids.uc,ids.ac,ids.cb]);
const smallBrain=new Set([ids.ds,ids.vs,ids.dt,ids.cp]);
const sensory=new Set([ids.dc,ids.st,ids.str]);
const centerX=127.5;
const px=(x,y)=>y*256+x;
function bbox(mask,kind){
 let x0=256,x1=-1,y0=256,y1=-1;
 for(let i=0;i<mask.length;i++){
   if(mask[i]!==kind)continue;
   const x=i%256,y=i>>8;
   x0=Math.min(x,x0);x1=Math.max(x,x1);y0=Math.min(y,y0);y1=Math.max(y,y1);
 }
 return x1>x0&&y1>y0?{x0,x1,y0,y1}:null;
}
function locate(x,y,side,limit,allowed){
 let best=null,score=Infinity;
 for(let iy=Math.max(0,Math.round(y)-limit);iy<=Math.min(255,Math.round(y)+limit);iy++){
  for(let ix=Math.max(0,Math.round(x)-limit);ix<=Math.min(255,Math.round(x)+limit);ix++){
   if(side&&(ix-centerX)*side<0)continue;
   const d=(ix-x)**2+(iy-y)**2;
   if(d>limit**2||d>=score||!allowed(ix,iy,px(ix,iy)))continue;
   best={x:ix,y:iy};score=d;
  }
 }
 return best;
}
// The thalamus label is the whole thalamus, not a VPL segmentation.
 // Calibrate the example against the posterolateral portion of that label.
 const RELAY_Z=10;
 const body=new Set([ids.dc,ids.st]);
 function stage(a){
   const route=a.routeLabel||a.description||'';
   return a.id===ids.str||route.startsWith('視床から一次体性感覚野')?'third':body.has(a.id)?'second':null;
 }
 function clearance(x,y,allowed,limit=5){
   const ix=Math.round(x),iy=Math.round(y);
   if(!allowed(ix,iy,px(ix,iy)))return 0;
   let fit=limit;
   for(let j=-limit;j<=limit;j++)for(let i=-limit;i<=limit;i++){
     const d=Math.hypot(ix+i-x,iy+j-y);
     if(d<fit&&!allowed(ix+i,iy+j,px(ix+i,iy+j)))fit=d;
   }
   return fit;
 }
 function reviewedSensory(a,z,side,tissue,wm,result){
   const st=stage(a);
   if(!st||z<-20)return undefined;
   const th=(x,y,i)=>tissue[i]===7;
   const approach=(x,y,i)=>tissue[i]===6||tissue[i]===16;
   const white=(x,y,i)=>tissue[i]===2;
   const capsule=(x,y,i)=>white(x,y,i)&&wm?.[i]===20;
   const relay=z===RELAY_Z;
   if(!side) return null;
   if(relay){
     const x=centerX+side*17.5,y=132;
     const b=locate(x,y,side,7,(x,y,i)=>th(x,y,i)&&clearance(x,y,th)>=1.05);
     return b?{...b,relay,group:'VPL:'+side,clearance:clearance(b.x,b.y,th),
       ja:'視床VPL相当（中継）',basis:'第2ニューロンは視床VPLで終わり、ここから第3ニューロンが皮質へ向かいます。この点は視床の後外側に置いた学習用の代表位置で、VPLの輪郭ではありません。'}:null;
   }
   if(st==='third'&&z<RELAY_Z||st==='second'&&z>RELAY_Z)return null;
   if(st==='second'){
     const y=z<=-6?135:133.7;
     const x=centerX+side*((z<=-12?8+(z+20)*.375:z<=-1?11+(z+12)*.42:15+(z+1)*.28)+(a.id===ids.st?1.8:0));
     const allowed=z<-4?approach:z<=-1?(x,y,i)=>th(x,y,i)||approach(x,y,i):th;
     const b=locate(x,y,side,8,(x,y,i)=>allowed(x,y,i)&&clearance(x,y,allowed)>=1.05&&
       !result.some(q=>body.has(q.id)&&q.id!==a.id&&Math.hypot(q.x-x,q.y-y)<1.8));
     return b?{...b,clearance:clearance(b.x,b.y,allowed),
       basis:(a.id===ids.dc?'内側毛帯':'脊髄視床路')+'（第2ニューロン）：内包に入らず、視床VPLへ向かいます。'}:null;
   }
   const inCapsule=z<=17;
   const allowed=inCapsule?capsule:z>=33?(x,y,i)=>tissue[i]===2||tissue[i]===1:white;
   // One representative common thalamocortical course, not three
   // independent measured locations. Mark it as common when also selected.
   const targetX=inCapsule?centerX+side*(21+(z-11)*.48):centerX+1260*a.x;
   const targetY=inCapsule?130-(z-11)*.16:109.5-1260*a.z;
   const b=locate(targetX,targetY,side,inCapsule?8:10,(x,y,i)=>allowed(x,y,i)&&clearance(x,y,allowed)>=1.05);
   return b?{...b,group:inCapsule?'thalamocortical:'+side:undefined,clearance:clearance(b.x,b.y,allowed),
     ja:a.ja+'：第3ニューロン',basis:'視床VPLで中継した第3ニューロン。'+(inCapsule?'内包後脚':'大脳白質を経て一次体性感覚野へ')+'。内側毛帯や脊髄視床路そのものではありません。'}:null;
 }
// Anatomical corridors for the original horizontal stack. Fractional positions
// guide representative points, not voxel labels of the named tracts. Cortex
// fibres and sensory lemnisci use different admissible corridors. Peduncular
// geometry informs the local corridor only where the actual cut contains it.
function guidedStem(a,z,side,tissue,hull,mesh,CST,result){
 if(!hull||z<-54||z>-9)return undefined;
 const id=a.id, label=a.routeLabel||a.description||'';
 const pons=z>=-46&&z<-22, mid=z>=-22, rostral=z>=-32;
 const lateral=a.x>=0?1:-1;
 const width=Math.max(5,lateral>0?hull.x1-centerX:centerX-hull.x0),height=hull.y1-hull.y0;
 const xFrom=u=>centerX+u*width*lateral;
 const yFrom=v=>hull.y0+v*height;
 const tissueAt=(xx,yy,i)=>tissue[i];
 // Reject isolated anterior fourth-ventricle label fragments, which
 // otherwise move every tegmental route or erase one whole axial slice.
 let posteriorFloor=hull.y1;
 for(let yy=Math.round(yFrom(.66));yy<=hull.y1;yy++){
   let count=0;
   for(let xx=122;xx<=133;xx++)if(tissue[px(xx,yy)]===13)count++;
   if(count>=3){posteriorFloor=yy;break;}
 }
 const brainstem=(_x,_y,i)=>tissue[i]===6;
 const pedWhite=(_x,_y,i)=>tissue[i]===5;
 const supraTeg=(_x,_y,i)=>tissue[i]===6||(z>=-20&&tissue[i]===16);
 const transCP=id===ids.cp&&label.includes('橋核 → 橋底部で交叉');
 const modelWidth=Math.max(.007,lateral>0?(mesh?.x1??0):-(mesh?.x0??0));
 const modelSpan=(mesh?.z1??0)-(mesh?.z0??0);
 const knownPed=(name,maxGap=.006)=>{
   const relevant=(mesh?.peduncle?.[name]||[]).filter(path=>path.some(p=>p[0]*lateral>0));
   return relevant.some(path=>{
     const distance=path.reduce((d,p)=>p[0]*lateral>=0?Math.min(d,Math.hypot(p[0]-a.x,p[1]-a.z)):d,Infinity);
     const mx=path.reduce((m,p)=>Math.max(m,p[0]*lateral),-Infinity);
     const mn=path.reduce((m,p)=>Math.min(m,p[0]*lateral),Infinity);
     const z0=path.reduce((m,p)=>Math.min(m,p[1]),Infinity),z1=path.reduce((m,p)=>Math.max(m,p[1]),-Infinity);
     return distance<=maxGap||a.x*lateral>=mn&&a.x*lateral<=mx&&a.z>=z0&&a.z<=z1;
   });
 };
 let x=centerX+1260*a.x,y=109.5-1260*a.z,allowed, zone,note,subtitle,relay=false,limit=6;
 const set=(k,n)=>{zone=k;note=n;};
 if(id===ids.cb&&pons&&label.includes('顔面神経核')&&z<=-33&&z>=-34){
   // Facial motor nucleus level, not the dorsal facial colliculus.
   x=xFrom(z===-34?.44:.26);y=yFrom(z===-34?.67:.55);
   allowed=(xx,yy,i)=>brainstem(xx,yy,i)&&yy>=yFrom(.52)&&yy<=posteriorFloor-2;
   set('facial-tegmentum','橋下部の顔面神経核領域へ向かう代表枝。顔面神経の末梢線維や、核内の個別の終止は示していません。');
   subtitle=z===-34?'顔面神経核付近（橋被蓋）':'顔面神経核領域へ向かう枝';
 }else if(id===ids.cb&&label.includes('舌下神経核')&&z<=-48&&z>=-52){
   x=xFrom(.16);y=yFrom(Math.abs(a.x)<.0015?.69:.60);
   allowed=(xx,yy,i)=>brainstem(xx,yy,i)&&yy>=yFrom(.53)&&yy<=posteriorFloor-.8&&Math.abs(xx-centerX)<=width*.34;
   set('hypoglossal-tegmentum','舌下神経核領域へ向かう皮質核線維の一例。延髄背側の正中寄り。舌下神経の末梢線維ではありません。');
   subtitle='舌下神経核領域へ向かう枝';
 }else if(transCP){
   if(!Number.isFinite(a.x))return null;
   const bend=knownPed('mcp',.004);
   if(Math.abs(a.x)<modelWidth*.75&&!bend&&a.z>-.016&&z>=-40){
     // A nearly horizontal bundle must stay in the basilar pons as it
     // crosses before entering the opposite lateral peduncular region.
     x=centerX+Math.max(-1,Math.min(1,a.x/modelWidth))*width;
     y=CST?.y??yFrom(.4);
     allowed=(xx,yy,i)=>brainstem(xx,yy,i)&&yy<=yFrom(.56);
     set('pontocerebellar-basis','橋核で中継した橋小脳線維：橋底部を横走・交叉。');
   }else{
     // At the lateral turn the coarse atlas labels change from brainstem
     // to cerebellar white matter. Do not snap to cerebellar cortex.
     const insideTurn=(z>=-39&&z<=-30)&&(bend||Math.abs(a.x)<modelWidth*1.35)&&a.z>-.030;
     if(insideTurn){
       if(Math.abs(a.x)<modelWidth*1.14){x=xFrom(.91);y=yFrom(.52);}
       allowed=(xx,yy,i)=>pedWhite(xx,yy,i)||(brainstem(xx,yy,i)&&Math.abs(xx-centerX)>=width*.67&&yy<=yFrom(.70));
       set('mcp','橋小脳線維：対側の橋底部外側から中小脳脚へ。');
     }else{
       allowed=pedWhite;limit=16;
       set('mcp-white','橋小脳線維：中小脳脚から続く小脳白質内の代表点。');
     }
   }
 }else if(id===ids.ds&&a.z<-.027&&(z<=-34||knownPed('icp'))){
   if(a.z<-.042){
     allowed=(xx,yy,i)=>pedWhite(xx,yy,i)||tissueAt(xx,yy,i)===4;limit=10;
     set('icp-cerebellum','後脊髄小脳路：下小脳脚を経た後の小脳内。');
   }else{
     if(z<=-41){x=xFrom(.75);y=yFrom(.82);}
     allowed=(xx,yy,i)=>pedWhite(xx,yy,i)||(brainstem(xx,yy,i)&&Math.abs(xx-centerX)>=width*.53&&yy>=yFrom(.63));
     set('icp','後脊髄小脳路：同側の背外側から下小脳脚へ。');
   }
 }else if(id===ids.vs||id===ids.dt){
   const posterior=a.z<-.031;
   const scp=knownPed('scp',.005);
   if(posterior){
     allowed=pedWhite;limit=10;
     set(id===ids.vs?'vs-cerebellum':'dt-cerebellum',id===ids.vs?'前脊髄小脳路：上小脳脚を経た小脳内。再交叉の例。':'歯状核赤核視床路：歯状核から小脳白質を経て上小脳脚へ。');
   }else if(id===ids.dt&&mid&&z>=-18&&z<=-13){
     // Real crossing of the superior cerebellar efferents near the
     // inferior colliculus; not the cerebellar recrossing of VSCT.
     x=centerX+Math.max(-9,Math.min(9,a.x*1260));
     y=Math.min(posteriorFloor-3.5,(CST?.y??yFrom(.4))+7);
     allowed=(xx,yy,i)=>supraTeg(xx,yy,i)&&yy>=(CST?.y??yFrom(.4))+3&&yy<=posteriorFloor-2;
     set('scp-decussation','歯状核からの線維：中脳尾側の上小脳脚交叉から赤核周辺へ。');
   }else if(id===ids.dt&&z>=-12){
     x=centerX+Math.max(-11,Math.min(11,a.x*1260));y=Math.min(posteriorFloor-3.5,(CST?.y??yFrom(.4))+7);
     allowed=(xx,yy,i)=>supraTeg(xx,yy,i)&&yy>=(CST?.y??yFrom(.4))+3&&yy<=posteriorFloor-2;
     set('dt-midbrain-output','上小脳脚交叉後、赤核周辺から運動視床に向かう線維。赤核を必ず中継するという意味ではありません。');
   }else if(id===ids.dt||z>=-27&&a.z<-.014&&(scp||a.z<-.020)){
     x=xFrom(Math.min(.81,Math.max(.32,Math.abs(a.x)/modelWidth)));
     y=Math.max(yFrom(.63),Math.min(posteriorFloor-2.5,modelSpan?yFrom(1-(a.z-mesh.z0)/modelSpan):yFrom(.73)));
     allowed=(xx,yy,i)=>supraTeg(xx,yy,i)&&yy>=yFrom(.59)&&yy<=posteriorFloor+1&&Math.abs(xx-centerX)>=width*.24;
     set('scp','上小脳脚内・その脳幹寄りの代表位置。前脊髄小脳路と小脳出力は同じ脚を利用しますが、別の経路です。');
   }else{
     x=xFrom(.76);y=yFrom(.48);
     allowed=(xx,yy,i)=>brainstem(xx,yy,i)&&yy>=yFrom(.29)&&yy<=yFrom(.73)&&Math.abs(xx-centerX)>=width*.56;
     set('vs-ascent','前脊髄小脳路：上小脳脚へ向かう、脳幹外側の上行区間。');
   }
 }else if(pons&&(id===ids.dc||id===ids.st)){
   const st=id===ids.st;
   const travel=Math.max(0,Math.min(1,(z+46)/24));
   x=xFrom(st?.68+.10*travel:.28+.21*travel);
   y=yFrom(st?.64-.10*travel:.51-.04*travel);
   y=Math.max(y,(CST?.y??yFrom(.37))+(st?5:2.5));
   allowed=(xx,yy,i)=>brainstem(xx,yy,i)&&yy>=(CST?.y??yFrom(.34))+2&&yy<=posteriorFloor-1&&
      (st?Math.abs(xx-centerX)>=width*.52:Math.abs(xx-centerX)<=width*.64);
   set(st?'pons-stt':'pons-ml',st?'脊髄視床路：橋被蓋で内側毛帯の外側。':'内側毛帯：橋底部の背側、橋被蓋の腹側。');
 }else if(pons&&[ids.rs,ids.lv,ids.mv].includes(id)){
   if(id!==ids.rs&&z>-25)return null;
   const f=id===ids.mv?.84:id===ids.lv?.76:.63;
   x=xFrom(id===ids.mv?.14:id===ids.lv?.47:.28);
   y=Math.max(yFrom(f), (CST?.y??yFrom(.35))+4.5);
   allowed=(xx,yy,i)=>brainstem(xx,yy,i)&&yy>=(CST?.y??yFrom(.35))+3&&yy<=posteriorFloor-.7;
   if(id===ids.lv&&z===-29){subtitle='外側前庭神経核付近（起始）';}
   if(id===ids.mv&&z===-31){subtitle='内側前庭神経核付近（起始）';}
   if(id===ids.rs&&z===-27){subtitle='橋網様体（起始）';}
   set('pontine-tegmentum',id===ids.rs?'橋被蓋の網様体に置いた代表位置。':'橋下部・延髄上部の前庭神経核領域とその下行成分。');
 }else if(z>=-46&&z<=-9&&(pyramidal.has(id)||id===ids.cp)&&CST&&side===Math.sign(CST.x-centerX)){
   if(id===ids.cst||id===ids.ac||id===ids.uc)return undefined; // common CST corridor handled below
   x=CST.x-lateral*(id===ids.cp?4.2:2.3);y=CST.y+(id===ids.cb&&pons?-.5:0);
   allowed=(xx,yy,i)=>[2,6,16].includes(tissueAt(xx,yy,i))&&
     Math.abs(yy-CST.y)<=3.0&&Math.abs(xx-centerX)<Math.abs(CST.x-centerX)+.4;
   if(id===ids.cp&&z===-32){
     set('pontine-relay','同側の橋核で皮質橋線維が中継します。そこから別のニューロンの軸索が横走し、反対側の中小脳脚に入ります。');
     subtitle='左橋核（中継）';relay=true;
   }else set(mid?'crus':'pontine-basis',mid?'中脳腹側の大脳脚底にある下行皮質線維の代表位置。':'橋底部にある下行皮質線維の代表位置。橋被蓋には置きません。');
 }else return undefined;
 // Keep neighboring distinct teaching routes visually distinguishable without
 // moving a route across a tissue boundary. Common origin/termination points
 // are identified by group earlier, not pushed apart here.
 const separate=(xx,yy)=>!result.some(q=>q.id!==id&&Math.hypot(q.x-xx,q.y-yy)<1.75)
   &&(!CST||Math.hypot(CST.x-xx,CST.y-yy)>=1.75);
 const b=locate(x,y,(zone==='scp-decussation'||zone==='vs-cerebellum'||zone==='pontocerebellar-basis')?side:lateral,limit,
   (xx,yy,i)=>allowed(xx,yy,i)&&clearance(xx,yy,allowed)>=.9&&separate(xx,yy));
 return b?{...b,zone,subtitle,pointRelay:relay,clearance:clearance(b.x,b.y,allowed),basis:note+' 白質・脳幹の区画に合わせた教育用の代表点で、束の境界ではありません。'}:null;
}

const CRUS={ja:'大脳脚底',en:'Crus cerebri · ventral midbrain',color:'#d0ae75',
  basis:'皮質脊髄路は中脳腹側の大脳脚底を通り、橋底部へ向かいます。黒質は脚底の背側です。薄い金色は、白質アトラスを用いた脚底の参照範囲です。'};
 const medullaInsetAt=z=>Number.isFinite(z)&&z<=-53;
 function crusPosition(plane,z,side=1){
   if(!plane?.ids||z<-22||z>-9||!Number.isFinite(z))return null;
   const rows=root.Mode2CSTBrainstem||{};
   const lo=[-22,-21,-20,-18,-17,-15,-14,-12,-9].filter(h=>h<=z&&rows[h]).at(-1);
   const hi=[-22,-21,-20,-18,-17,-15,-14,-12,-9].find(h=>h>=z&&rows[h]);
   if(lo==null||hi==null)return null;
   const a=rows[lo],b=rows[hi],t=hi===lo?0:(z-lo)/(hi-lo);
   const q={x:centerX+side*(a.x+(b.x-a.x)*t-centerX),y:a.y+(b.y-a.y)*t};
   const tissue=root.Mode2CrusAtlas?.plane(z);
   if(tissue){
     const id=side>0?16:15,allowed=(_x,_y,i)=>tissue[i]===id;
     const b=locate(q.x,q.y,side,8,(x,y,i)=>allowed(x,y,i)&&clearance(x,y,allowed)>=1.05);
     return b?{...b,clearance:clearance(b.x,b.y,allowed)}:null;
   }
   return cstPoint(plane,z,q);
 }
 // Definitive compartments are derived from the same slice, not drawn
 // at the nearest arbitrary white-matter pixel. JHU supplies the limbs,
 // not the genu itself: the junction is identified by proximity to both.
 function cerebralLandmark(a,z,side,plane){
   const {ids:tissue,wmIds:wm}=plane;
   if(!side)return undefined;
   if(a.id===ids.cb&&z>=-1&&z<=15&&wm){
     const al=side>0?18:17,pl=al+2;
     const near=(x,y,q)=>locate(x,y,side,4,(_u,_v,i)=>wm[i]===q);
     const allowed=(x,y,i)=>tissue[i]===2&&(wm[i]===al||wm[i]===pl||!wm[i])&&
       !!near(x,y,al)&&!!near(x,y,pl);
     const b=locate(centerX+1260*a.x,109.5-1260*a.z,side,17,allowed);
     if(b)return {...b,zone:'capsular-genu-junction',
       basis:'皮質核路の代表位置：内包前脚と後脚が接する膝付近。すべての皮質核路線維が膝だけを通ることを意味しません。'};
   }
   if(a.id===ids.dt&&z>=-6&&z<=6){
     const mask=root.Mode2DeepNuclei?.plane(z);
     if(z===-6){
       const allowed=(_x,_y,i)=>[2,6,16].includes(tissue[i])&&!(wm?.[i]>=17&&wm?.[i]<=22)&&(!mask||mask[i]!==2);
       const b=locate(centerX+side*11,126,side,8,(x,y,i)=>allowed(x,y,i)&&clearance(x,y,allowed)>=1.05);
       return b?{...b,zone:'rubral-approach',
         basis:'赤核周辺を通って運動視床へ上行する代表位置。赤核で一律に中継するとは限りません。'}:null;
     }
     const allowed=(_x,_y,i)=>tissue[i]===7;
     const b=locate(centerX+side*(12+Math.max(0,z)*.36),z===-4?122:120,side,8,(x,y,i)=>allowed(x,y,i)&&clearance(x,y,allowed)>=1.4);
     return b?{...b,zone:'motor-thalamus',
       basis:'運動視床側の代表位置。内包ではなく視床内に表示し、視床腹外側核の輪郭とは区別します。'}:null;
   }
   return undefined;
 }
 const opticLabels={
   lgn:['外側膝状体（起始）','外側膝状体で中継した線維が、同じ側の一次視覚野に向かいます。'],
   'temporal-roof':['側脳室側頭角の上方','視放線の下方線維が、側頭角の上方を前方へ向かいます。'],
   meyer:['マイヤーループ','下方線維が側頭葉で前方へ回り、向きを変えます。'],
   'temporal-wall':['側頭角の外側','マイヤーループを回った線維が、側頭角の外側を後方へ向かいます。'],
   'sagittal-stratum':['側頭葉後部の白質','下方線維が側頭葉後部から後頭葉に向かいます。'],
   dorsal:['視放線の上方線維','側脳室の外側白質を通り、後頭葉へ向かう上方線維です。'],
   occipital:['後頭葉白質','側脳室後方の白質を通り、鳥距溝周囲に向かいます。'],
   v1l:['鳥距溝下方（一次視覚野付近）','マイヤーループを経た線維の、同側鳥距溝下側への終止例です。'],
   v1u:['鳥距溝上方（一次視覚野付近）','上方線維の、同側鳥距溝上側への終止例です。'],
 };
 function namedOptic(plane,z){
   const a=root.Mode2OpticTeaching?.[z]||[];
   return a.flatMap(([x,y,zone,clearance,branch])=>{
      const b=opticLabels[zone],tissue=plane.ids[px(x,y)];
      if(!b||x<=centerX||
        (zone==='lgn'?![7,16].includes(tissue):zone.startsWith('v1')?tissue!==1:tissue!==2))return [];
      return [{id:ids.or,x,y,ja:'視放線',en:'Optic radiation',color:'#EC66B7',
         zone:'optic-'+zone,subtitle:b[0],basis:b[1]+' この断面の代表位置です。',branch,clearance}];
   });
 }
 function namedCortical(a,z,side,plane){
   if(side!==1)return undefined;
   const guide=root.Mode2CorticalTeaching?.[z];
   const sensory=stage(a)==='third';
   const point=sensory?guide?.sensory:a.id===ids.cp?guide?.frontopontine:null;
   if(!point)return undefined;
   const [x,y,zone,clearance]=point;
   const gm=zone==='postcentral'||zone==='frontal-origin';
   if(plane.ids[px(x,y)]!==(gm?1:2))return null;
   const subtitle=zone==='postcentral'?'中心後回（一次体性感覚野付近）':
     zone==='frontal-origin'?'前頭葉皮質の起始例':zone==='posterior-corona'?'視床から中心後回へ向かう放線冠':'前頭葉側の放線冠';
   return {x,y,zone,clearance,subtitle,group:sensory?'thalamocortical:'+side:undefined,
     basis:sensory?'視床で中継した後、同側の中心後回へ向かう第3ニューロンの代表位置です。内側毛帯や脊髄視床路そのものではありません。':
       '前頭葉皮質から同側の橋核へ向かう皮質橋線維の代表位置です。前頭葉だけが起始ではありません。'};
 }
 function positions(plane,referenceZ,markers,stem,referenceCST,selection){
 if(!plane?.ids||!Number.isFinite(referenceZ))return [];
 const {ids:tissue,wmIds}=plane;
 const activeOptic=selection?selection.includes(ids.or):markers.some(q=>q.id===ids.or);
 const hasOpticGuide=!!root.Mode2OpticTeaching;
 const result=hasOpticGuide&&activeOptic?namedOptic(plane,referenceZ):[], bboxStem=referenceZ<=-9?bbox(tissue,6):null;
 const primary=[ids.cst,ids.ac,ids.uc,ids.cp,ids.cb,ids.dc,ids.st,ids.dt,ids.ds,ids.vs,ids.rs,ids.lv,ids.mv];
 const inspectStem=referenceZ>=-54&&referenceZ<=-9&&!!stem?.peduncle;
 const candidates=inspectStem?[...markers].sort((a,b)=>primary.indexOf(a.id)-primary.indexOf(b.id)):markers;
 for(const a of candidates){
  const {id}=a;
  if(!Number.isFinite(a.x+a.z))continue;
  const side=Math.abs(a.x)<.0011?0:Math.sign(a.x);
  let x=centerX+1260*a.x, y=109.5-1260*a.z;
  if(id===ids.or&&hasOpticGuide)continue;
  const cortical=namedCortical(a,referenceZ,side,plane);
  if(cortical!==undefined){
    if(cortical&&!result.some(q=>q.id===id&&q.x===cortical.x&&q.y===cortical.y))result.push({...a,...cortical});
    continue;
  }
  const reviewed=reviewedSensory(a,referenceZ,side,tissue,wmIds,result);
  if(reviewed!==undefined){
    if(reviewed&&!result.some(q=>q.id===id&&q.x===reviewed.x&&q.y===reviewed.y))result.push({...a,...reviewed});
    continue;
  }
  const cerebral=cerebralLandmark(a,referenceZ,side,plane);
  if(cerebral!==undefined){
    if(cerebral&&!result.some(q=>q.id===id&&q.x===cerebral.x&&q.y===cerebral.y))result.push({...a,...cerebral});
    continue;
  }
  const family=[ids.cst,ids.uc,ids.ac].includes(id);
  const crus=family?crusPosition(plane,referenceZ,side||1):null;
  if(crus){
    if(!result.some(q=>q.id===id&&q.x===crus.x&&q.y===crus.y))
      result.push({...a,...crus,group:'predecussation-cst:'+side,zone:'crus',basis:CRUS.basis});
    continue;
  }
  if(a.sharedCST){
    const mirror=referenceCST&&{...referenceCST,x:centerX+side*Math.abs(referenceCST.x-centerX)};
    const shared=cstPoint(plane,referenceZ,mirror);
    if(shared){
      if(!result.some(q=>q.id===id&&q.group==='predecussation-cst:'+side))
        result.push({...a,...shared,group:'predecussation-cst:'+side,
          basis:'錐体交叉までは同側を通る皮質脊髄路の共通区間。束の境界ではありません。'});
      continue;
    }
  }
  const guided=inspectStem?guidedStem(a,referenceZ,side,tissue,bboxStem,stem,referenceCST,result):undefined;
  if(guided!==undefined){
    if(guided&&!result.some(q=>q.id===id&&Math.hypot(q.x-guided.x,q.y-guided.y)<1.5))result.push({...a,...guided});
    continue;
  }
  let b, allowedAt, how='大脳白質・深部構造の位置を参照した模式点';
  if(id===ids.cst&&referenceCST){
    // The reviewed atlas point supplies the hand example. Do not add a
    // second candidate for this same bundle on the independent MRI.
    if(result.some(q=>q.id===id))continue;
    const reviewedCST=cstPoint(plane,referenceZ,referenceCST);
    if(!reviewedCST)continue;
    result.push({...a,...reviewedCST,group:referenceZ<=-9&&referenceZ>-65?'predecussation-cst:'+Math.sign(reviewedCST.x-centerX):undefined,
      ja:'外側皮質脊髄路',basis:'標準MRI側で独立に照合した代表位置。線維束の境界ではありません。'});
    continue;
  }
  const len=bboxStem&&stem?stem.z1-stem.z0:0;
  const qz=len>0?(a.z-stem.z0)/len:null;
  const outsideStem=len>0&&Math.abs(a.x)>(a.x<0?-stem.x0:stem.x1)*.93;
  const pontocerebellar=id===ids.cp&&(/橋核 → 橋底部で交叉/.test(a.description||''));
  const cerebellar=smallBrain.has(id)&&
    ((outsideStem&&a.z<stem.z0+.48*len&&(pontocerebellar||id!==ids.cp))||
      ((id===ids.ds||id===ids.vs||id===ids.dt)&&a.z<-.032&&referenceZ<-8));
  const capsule=referenceZ>=0&&referenceZ<=13;
  if(cerebellar){
    allowedAt=(_x,_y,i)=>tissue[i]===4||tissue[i]===5;
    b=locate(x,y,side,14,allowedAt);
    how='小脳脚周辺・小脳内の位置を参照した模式点';
  }else if(referenceCST&&referenceZ>=-20&&referenceZ<=-9&&
    (pyramidal.has(id)||id===ids.cp)&&!pontocerebellar){
    // CerebrA's coarse Brainstem parcel excludes part of the ventral
    // peduncular transition in this range. Use the reviewed CST locator
    // as an independent landmark rather than forcing other descending
    // fibers backwards into midbrain tegmentum.
    const offset=id===ids.cp?-3.2:id===ids.cb?-1.8:id===ids.ac?-.8:.8;
    allowedAt=(_x,_y,i)=>[2,6,16].includes(tissue[i]);
    b=locate(referenceCST.x+offset,referenceCST.y,side,6,allowedAt);
    how='中脳腹側・大脳脚底付近の模式点';
  }else if(bboxStem&&id!==ids.or&&id!==ids.str&&!(referenceZ>=-16&&sensory.has(id)&&Math.abs(a.x)>.019)){
    let u=Math.abs(a.x)/Math.max(.007,a.x<0?-(stem?.x0??0):stem?.x1??0);
    let ventral=qz??((pyramidal.has(id)||id===ids.cp)?.76:.44);
    // Keep descending cortical bundles in the ventral part of this
    // anatomical section. Tegmental routes are not moved into the basis.
    if(pyramidal.has(id)||id===ids.cp){
      if(referenceZ>-72&&!pontocerebellar)ventral=Math.max(.62,ventral);
    }else if(id===ids.dc||id===ids.st||id===ids.rs||id===ids.lv||id===ids.mv){
      if(referenceZ>=-40)ventral=Math.max(.12,Math.min(.58,ventral));
    }
    const dx=a.x<0?centerX-bboxStem.x0:bboxStem.x1-centerX;
    x=centerX+(a.x<0?-1:1)*Math.min(.92,Math.max(0,u))*Math.max(3,dx);
    y=bboxStem.y1-Math.min(.93,Math.max(.07,ventral))*(bboxStem.y1-bboxStem.y0);
    const medulla=referenceZ<=-47;
    const width=Math.max(3,dx),height=bboxStem.y1-bboxStem.y0;
    const dorsal=id===ids.dc&&/薄束核|楔状束核/.test(a.routeLabel||'')&&!/内弓状/.test(a.routeLabel||'');
    const medial=id===ids.dc&&!dorsal&&!/内弓状線維（代表枝）/.test(a.routeLabel||'')&&referenceZ>=-59;
    if(medulla&&id===ids.st){x=centerX+side*width*.65;y=bboxStem.y0+.52*height;}
    if(medial&&medulla){x=centerX+side*width*.22;y=bboxStem.y0+.48*height;}
    if(dorsal&&medulla)y=Math.max(y,bboxStem.y0+.60*height);
    allowedAt=(xx,yy,i)=>{
      if(tissue[i]!==6)return false;
      const ap=(yy-bboxStem.y0)/height,ml=Math.abs(xx-centerX)/width;
      if(referenceZ>-72&&(pyramidal.has(id)||id===ids.cp)&&!pontocerebellar)return ap<=.54;
      if(medulla&&id===ids.st)return ap>=.31&&ap<=.76&&ml>=.40;
      if(medulla&&medial)return ap>=.28&&ap<=.72&&ml<=.48;
      if(medulla&&dorsal)return ap>=.56;
      return true;
    };
    b=locate(x,y,side,10,(xx,yy,i)=>allowedAt(xx,yy,i)&&clearance(xx,yy,allowedAt)>=1.05&&
      (!medulla||!result.some(q=>q.id!==id&&!(pyramidal.has(id)&&pyramidal.has(q.id))&&Math.hypot(q.x-xx,q.y-yy)<1.6)));
    how='脳幹の腹背・内外側を照合した模式点';
  }else{
    const extra=id===ids.or?[16]:sensory.has(id)||id===ids.dt?[7,16]:[];
    const allowed=(_x,_y,i)=>tissue[i]===2||extra.includes(tissue[i])||
      (referenceZ>=29&&tissue[i]===1);
    const lane=capsule?(id===ids.cp?[18]:[ids.cst,ids.ac,ids.uc,ids.str].includes(id)?[20]:[]):[];
    if(lane.length){
      if(id===ids.str&&referenceCST){x=referenceCST.x-1;y=referenceCST.y+5;}
      allowedAt=(_x,_y,i)=>lane.includes(wmIds?.[i])&&tissue[i]===2;
      b=locate(x,y,side,16,allowedAt);
      if(b)how=id===ids.cp?'内包前脚の位置を照合した模式点':'内包後脚の位置を照合した模式点';
    }
    if(!b&&!lane.length||!b&&lane.length===1&&referenceZ>10){allowedAt=allowed;b=locate(x,y,side,lane.length?9:12,allowedAt);}
  }
  if(referenceZ<=-9&&referenceZ>-65&&[ids.ac,ids.uc].includes(id)&&referenceCST&&side===Math.sign(referenceCST.x-centerX)){
    const shared=cstPoint(plane,referenceZ,referenceCST);
    if(shared){
      result.push({...a,...shared,group:'predecussation-cst:'+side,
        basis:'錐体交叉より上では共通の皮質脊髄線維の領域を下ります。この図で各成分の境界は分けていません。'});
      continue;
    }
  }
  if(b&&!result.some(q=>q.id===id&&Math.hypot(q.x-b.x,q.y-b.y)<2.2)){
    result.push({...a,...b,...(id===ids.rs&&referenceZ===-47&&(a.routeLabel||'').startsWith('延髄網様体')?{subtitle:'延髄網様体（起始）'}:{}),...(a.sharedCST?{group:'predecussation-cst:'+side}:{}),clearance:clearance(b.x,b.y,allowedAt),basis:how+'。別標本なので3Dの座標をそのまま重ねていません。'});
  }
 }
 return result;
}
function cstPoint(plane,z,q){
 if(!plane?.ids||!q)return null;
 const side=Math.sign(q.x-centerX);
 const allowed=(x,y,i)=>z<=-47?plane.ids[i]===6:[1,2,6,16].includes(plane.ids[i]);
 const b=locate(q.x,q.y,side,2,(x,y,i)=>allowed(x,y,i)&&clearance(x,y,allowed)>=1.05);
 return b?{...b,clearance:clearance(b.x,b.y,allowed)}:null;
}
root.Mode2BrainRouteOverlay={positions,bbox,ids,RELAY_Z,cstPoint,crusPosition,CRUS,medullaInsetAt};
})(typeof window==='undefined'?globalThis:window);
