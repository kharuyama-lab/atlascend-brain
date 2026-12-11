/* Brain Atlas Mode 2A — pedagogical pathways layered over the retained HCP1065 specimens.
   Never confuse newly drawn supplemental centerlines with measured tractography.
   Coordinates are attached to the original spinal-cord local geometry; atlas 3D geometry unchanged.
   Primary references: NCBI Bookshelf NBK535423, NBK507888, NBK556013, NBK545206.
*/
(function(){'use strict';
const PATHWAYS=[
 {id:'Corticopontine tract',ja:'皮質橋路',en:'Corticopontine tract',cat:'小脳関連',color:'#CD9AF1',direction:'下行',
 summary:'前頭橋路の例。前頭葉 → 放線冠 → 内包前脚 → 大脳脚底内側 → 同側の橋核。橋核で中継した後は橋小脳線維として交叉し、対側の中小脳脚から小脳に入る。',cross:'皮質橋路は非交叉。橋核から出る別ニューロンが橋内で交叉。',function:'運動計画などの大脳皮質の情報を橋核を介して小脳へ伝える。'},

 {id:'Corticospinal tract',ja:'外側皮質脊髄路',en:'Lateral corticospinal tract',cat:'運動系',color:'#13BAFF',direction:'下行',source:'HCP1065＋頸髄補完',
 summary:'一次運動野など→放線冠→内包後脚→大脳脚→橋底部→延髄錐体→延髄尾側の錐体交叉（主成分）→対側の側索。本図は交叉する代表経路です。外側の非交叉成分と前皮質脊髄路は区別します。',cross:'延髄尾側の錐体交叉（主要線維）',function:'対側の随意運動、特に遠位部の巧緻運動。'},
 {id:'Uncrossed lateral corticospinal component',ja:'外側皮質脊髄路（非交叉成分）',en:'Uncrossed lateral corticospinal component',cat:'運動系',color:'#79b9fb',direction:'下行',spatialStatus:'regional-locator',displayCaution:'上位頸髄の同側側索に参考マーカーを表示。交叉成分と区別できる独立した境界・線維の連続走行は確認できていません。'},
 {id:'Anterior corticospinal tract',ja:'前皮質脊髄路',en:'Anterior corticospinal tract',cat:'運動系',color:'#90E1ED',direction:'下行',source:'ヒト変性病理に沿う教育用参考位置',spatialStatus:'regional-schematic',displayCaution:'3Dと水平断面では頸髄前索内側の位置を示します。皮質起始の分布と延髄から前索への正確な移行は確認できないため、線でつなぎません。',
 summary:'皮質脊髄路の一部は延髄尾側の錐体交叉では交叉せず、同側の前索内側部を下降する。終止髄節では前白交連を通って交叉する線維もあり、両側性の投射と個体差がある。',cross:'延髄の錐体交叉では非交叉。脊髄髄節で一部が交叉。',function:'体幹・近位筋の運動制御への関与。線維数・下行範囲は個体差が大きい。'},
 {id:'Corticobulbar tract',ja:'皮質核路（皮質延髄路）',spatialStatus:'partial',displayCaution:'3Dは皮質起始側を示す参照メッシュです。中脳の脚底と橋上部腹側に収まる高さでは、同じメッシュの水平断面を表示します。橋下部・延髄での個々の核への接続や交叉は描いていません。',en:'Corticobulbar tract',cat:'運動系',color:'#FF974C',direction:'下行',source:'HCP1065',
 summary:'運動関連皮質から放線冠・内包を経て脳幹の脳神経運動核へ。内包内の位置を一律に膝に限定できず、核によって両側・対側への投射が異なる。',cross:'一律の交叉点は存在しない',function:'顔面・舌・咀嚼・嚥下などの運動制御。'},
 {id:'Reticulospinal tract',ja:'網様体脊髄路',en:'Reticulospinal tract',cat:'運動系',color:'#70D58A',direction:'下行',source:'ヒト変性病理の地域分布',spatialStatus:'regional-locator',displayCaution:'頸髄の前索と側索に代表点を分けて示します。選択は脊髄の表示側です。網様体からの連続した線維走行ではありません。',
 summary:'橋・延髄の網様体から脊髄へ。複数の投射系があり、左右両側性・走行の多様性がある。',cross:'単一の交叉点なし',function:'姿勢制御・筋緊張・歩行調節。'},
 {id:'Lateral vestibulospinal tract',ja:'外側前庭脊髄路',en:'Lateral vestibulospinal tract',cat:'運動系',color:'#71cfa7',direction:'下行',spatialStatus:'regional-locator',displayCaution:'ヒト変性病理に沿う頸髄の各代表断面に、相対位置を示します。高位間や脳幹との接続は描いていません。'},
 {id:'Medial vestibulospinal tract',ja:'内側前庭脊髄路',en:'Medial vestibulospinal tract',cat:'運動系',color:'#a2e995',direction:'下行',spatialStatus:'regional-locator',displayCaution:'上位頸髄前索の参考点です。内側縦束全体と同一ではありません。左右は脊髄での表示側です。'},
 {id:'Dorsal column–medial lemniscus pathway',ja:'後索―内側毛帯路',spatialStatus:'partial',displayCaution:'3Dでは同側の後索と、反対側の内側毛帯の確認用区間を分けています。延髄での中継・交叉の形状と視床内での終点は模式図を参照。',en:'Dorsal column–medial lemniscus (DCML)',cat:'感覚系',color:'#A886FF',direction:'上行',source:'HCP内側毛帯＋後索補完',
 summary:'同側後索（薄束・楔状束）→延髄の薄束核・楔状束核→内弓状線維（感覚交叉）→対側内側毛帯→視床VPL→一次体性感覚野。',cross:'延髄尾側の内弓状線維（感覚交叉）',function:'振動覚・精細触覚・意識的固有感覚。'},
 {id:'Spinothalamic tract',ja:'脊髄視床路',spatialStatus:'regional-schematic',displayCaution:'3Dは頸髄前外側を上行する模式区間です。表示中の髄節で交叉するという意味ではありません。断面の色は脊髄視床路単独ではなく前外側系です。',en:'Spinothalamic tract',cat:'感覚系',color:'#FF6687',direction:'上行',source:'教育用補完',
 summary:'後根神経節→後角でシナプス→脊髄前白交連で交叉（通常数髄節以内）→対側前外側索→視床VPL→一次体性感覚野。',cross:'脊髄の前白交連（入髄レベル付近）',function:'痛覚・温度覚（前外側系）。'},
 {id:'Dorsal spinocerebellar tract',ja:'後脊髄小脳路',spatialStatus:'regional-schematic',displayCaution:'3Dと頸髄断面では同側側索の背外側表層の代表位置を示します。延髄・下小脳脚への接続や束境界は描いていません。',en:'Dorsal spinocerebellar tract',cat:'感覚系',color:'#39C9B4',direction:'上行',source:'教育用補完',
 summary:'下肢・体幹の固有感覚→Clarke柱（概ねC8～L3）→同側外側索→下小脳脚→同側小脳。',cross:'原則として交叉しない',function:'下肢・体幹の無意識的固有感覚。'},
 {id:'Ventral spinocerebellar tract',ja:'前脊髄小脳路',spatialStatus:'regional-schematic',displayCaution:'3Dは最初の交叉後に対側の頸髄を通る模式区間です。腰仙髄の交叉と小脳内の接続はこの3Dに描いていません。',en:'Ventral spinocerebellar tract',cat:'感覚系',color:'#E9B960',direction:'上行',source:'教育用補完',
 summary:'主に腰仙髄脊髄介在ニューロン系→脊髄内交叉→対側前外側索を上行→主に上小脳脚→小脳内で再交叉する線維が多い。',cross:'脊髄内交叉＋小脳内で再交叉する線維が多い',function:'脊髄運動回路の状態を小脳へ伝える。'},
 {id:'Medial lemniscus',ja:'内側毛帯（単独）',spatialStatus:'partial',displayCaution:'単独表示の左右は走行側です。中脳と橋の一部で既存の参照メッシュとその水平断面を表示。延髄の交叉・視床内の終点は描いていません。',en:'Medial lemniscus',cat:'部分経路',color:'#A886FF',direction:'上行',source:'HCP1065',
 summary:'延髄の感覚交叉以降、視床VPLへ向かう線維束。後索全体と同一ではない。',cross:'交叉後の経路',function:'精細触覚・振動覚・意識的固有感覚。'},
 {id:'Superior thalamic radiation',ja:'上視床放線',spatialStatus:'partial',displayCaution:'左右の参照メッシュのうち、大脳白質に収まる切り口を同じ高さで確認できます。視床核ごとの起点や皮質終止は示しません。',en:'Superior thalamic radiation',cat:'部分経路',color:'#E9DA55',direction:'混合',source:'HCP1065',
 summary:'視床と大脳皮質を結ぶ線維群。感覚路の視床皮質投射はこの一部であり、このメッシュ全体をS1投射と同一視しない。',cross:'なし',function:'視床―皮質の情報伝達。'},
 {id:'Optic radiation',ja:'視放線',en:'Optic radiation',cat:'視覚系',color:'#EC66B7',direction:'上行',source:'HCP1065',
 summary:'外側膝状体→側頭葉・頭頂葉の白質（Meyerループ等）→後頭葉の一次視覚野。',cross:'視交叉は視放線より近位',function:'視覚情報伝達。'},
 {id:'Dentatorubrothalamic tract',ja:'歯状核赤核視床路',spatialStatus:'partial',displayCaution:'3Dで選ぶ左右は視床側です。交叉する例では小脳の起始側と逆になります。視床断面は既存メッシュと腹外側核腹側部の重なりを示します。小脳脚交叉の正確な切り口や視床内での終止は表示していません。',en:'Dentato-rubro-thalamic tract',cat:'小脳関連',color:'#589BFF',direction:'上行',source:'HCP1065',
 summary:'小脳歯状核→上小脳脚→中脳で交叉→赤核周辺・視床（VL等）→運動関連皮質。',cross:'上小脳脚交叉',function:'小脳出力・運動調節。'},
 ];
for(const item of PATHWAYS){if(window.Mode1Routes?.[item.id])window.Mode1Routes[item.id].color=item.color;}
for(const [key,id] of Object.entries(window.Mode2Teaching?.ids||{})){
 const row=PATHWAYS.find(p=>p.id===id), note=window.Mode2Teaching.meta[key];
 if(row&&note){row.spatialStatus='teaching';row.source='解剖学・神経科学の教育資料';row.displayCaution=note[0];}
}
const V07C_VERSION="v0.7D specimen-registered smoothed";
const SUPP=new Set(['Anterior corticospinal tract','Corticospinal tract','Reticulospinal tract','Dorsal column–medial lemniscus pathway','Spinothalamic tract','Dorsal spinocerebellar tract','Ventral spinocerebellar tract']);
function create(T,args){
 const {spinal,gltfScene,meshById,nodes,stemStudy,lower}=args;
 const group=new T.Group();group.name='Mode 2A: 伝導路の補完（模式経路）';gltfScene.add(group);
 const perRoute=new Map();const pulses=[];
 const vec=(x,y,z)=>new T.Vector3(x,y,z);
 const section=(t)=>spinal && spinal.getSectionAt(spinal.topY+(spinal.bottomY-spinal.topY)*t);
 const top=section(.06),bottom=section(.92);
 if(!top || !bottom){console.warn('[Mode2] cord sections unavailable; native HCP tracts only');return {setSelection(){},setImpulses(){},update(){},getDiagnostics(){return {supplementalReady:false};}};}
 function centroid(label,side){
   const node=nodes.find(n=>n.label===label && n.side===side);
   const m=node && meshById.get(node.id)?.[0];if(!m) return null;
   if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();
   gltfScene.updateWorldMatrix(true,true);
   const v=m.geometry.boundingBox.getCenter(new T.Vector3());
   return gltfScene.worldToLocal(m.localToWorld(v));
 }
 // X sign depends on the actual hemisphere registration, not on an assumption
 // about GLTF's left-right axis convention.
 const left=centroid('Precentral gyrus','left');
 const right=centroid('Precentral gyrus','right');
 const xsgn = {left:left?Math.sign(left.x-top.x)||-1:-1,
               right:right?Math.sign(right.x-top.x)||1:1};
 function pt(t,side,lateral,anterior){
   const s=section(t);
   // A tube has non-zero thickness.  Limit normalized radial offset so its
   // complete cross-section remains inside the original cervical exterior.
   const r=Math.hypot(lateral,anterior),maxR=.76;
   const k=r>maxR?maxR/r:1;
   return vec(s.x+xsgn[side]*s.rx*lateral*k,s.y,s.z+s.rz*anterior*k);
 }
 function med(side,lateral,anterior,dy){return vec(top.x+xsgn[side]*top.rx*lateral,top.y+dy,top.z+top.rz*anterior);}
 // Use the actual native HCP tract terminal as an anchor; do not falsely assert
 // that the missing segment has been measured or registered.
 function lowEnd(label,side){
   const n=nodes.find(n=>n.label===label&&n.side===side),m=n&&meshById.get(n.id)?.[0];
   if(!m)return null;
   const at=m.geometry?.getAttribute('position');if(!at || !at.count)return null;
   gltfScene.updateWorldMatrix(true,true);
   let min=Infinity, lo=[];
   const v=new T.Vector3();
   for(let i=0;i<at.count;i++){v.fromBufferAttribute(at,i);const p=gltfScene.worldToLocal(m.localToWorld(v.clone()));if(p.y<min)min=p.y;}
   const b=new T.Vector3();let c=0;
   for(let i=0;i<at.count;i++) {v.fromBufferAttribute(at,i);const p=gltfScene.worldToLocal(m.localToWorld(v.clone()));if(p.y<min+.003){b.add(p);c++;}}
   return c?b.multiplyScalar(1/c):null;
 }
 // Produce a SINGLE descending teaching centerline through the existing HCP
 // CST mesh before extending it into the medulla and the atlas-constrained cord.
 // The native vertices are OBSERVED specimens; their median path is an
 // educational visualization, not a tractography-derived stream-line.
 function nativeCSTCenterline(side){
   const node=nodes.find(n=>n.label==='Corticospinal tract'&&n.side===side);
   const meshes=node && meshById.get(node.id)||[];
   const cloud=[];gltfScene.updateMatrixWorld(true);
   const q=new T.Vector3();
   for(const m of meshes){
     const at=m.geometry?.getAttribute('position');if(!at)continue;
     for(let i=0;i<at.count;i++){
       q.fromBufferAttribute(at,i);
       cloud.push(gltfScene.worldToLocal(m.localToWorld(q.clone())));
     }
   }
   if(cloud.length<30)return [];
   const ys=cloud.map(x=>x.y).sort((a,b)=>a-b);
   const low=ys[Math.floor(ys.length*.003)],high=ys[Math.floor(ys.length*.997)];
   if(!(high-low>.003))return [];
   const n=17, step=(high-low)/(n-1), out=[];
   const median=(values)=>{values.sort((a,b)=>a-b);return values[Math.floor(values.length/2)];};
   for(let k=0;k<n;k++){
     const y=high-step*k;
     const band=cloud.filter(v=>Math.abs(v.y-y)<step*.75);
     if(band.length<8)continue;
     out.push(vec(median(band.map(v=>v.x)),y,median(band.map(v=>v.z))));
   }
   // The inferior specimen end is an exact shared anchor with the next section.
   const end=lowEnd('Corticospinal tract',side);
   if(end){
     while(out.length>1&&out[out.length-1].y<=end.y+.00025)out.pop();
     out.push(end);
   }
   return out;
 }
 // Anatomical landmarks originate from the ORIGINAL specimen, not arbitrary stage coordinates.
 function structureBounds(label,side){
   const node=nodes.find(n=>n.label===label && n.side===side),meshes=node&&meshById.get(node.id);
   if(!meshes?.length)return null;
   const mn=vec(Infinity,Infinity,Infinity),mx=vec(-Infinity,-Infinity,-Infinity);
   let low=vec(0,0,0),cnt=0,ys=[];
   gltfScene.updateWorldMatrix(true,true);
   for(const m of meshes){const at=m.geometry?.getAttribute('position');if(!at)continue;
     const v=new T.Vector3();for(let i=0;i<at.count;i++){
       v.fromBufferAttribute(at,i);const q=gltfScene.worldToLocal(m.localToWorld(v.clone()));
       mn.min(q);mx.max(q);ys.push(q);
     }
   }
   if(!ys.length)return null;
   const cap=mn.y+(mx.y-mn.y)*.12;
   for(const q of ys)if(q.y<=cap){low.add(q);cnt++;}
   return {min:mn,max:mx,center:mn.clone().add(mx).multiplyScalar(.5),low:cnt?low.multiplyScalar(1/cnt):mn.clone()};
 }
 const landmarks=[];

 // All reference positions below are computed from ACTUAL BodyParts3D meshes.
 // The original HCP1065 tract endpoint is kept.  Only its missing inferior
 // continuation is reconstructed; no native tract mesh is translated.
 const medullaBounds=structureBounds('Medulla oblongata','left');
 const pontineBounds={left:structureBounds('Pons','left'),right:structureBounds('Pons','right')};
 const medSpan=medullaBounds?medullaBounds.max.y-medullaBounds.min.y:top.rx*5;
 const pyramid={left:structureBounds('Pyramid of medulla oblongata','left'),right:structureBounds('Pyramid of medulla oblongata','right')};
 const audit={version:V07C_VERSION,medullaAnchored:!!medullaBounds,pyramidsAnchored:!!(pyramid.left&&pyramid.right),cordClamps:0,brainstemClamps:0,routeSamples:0,cordOutliers:0,brainstemOutliers:0};
 // Narrow local Y-band samples are used rather than whole-object centroids;
 // the caudal medulla slopes strongly posteriorly as it narrows toward C1.
 const profileCache=new Map(),cloudCache=new Map();
 function specimenBand(label,side,y){
   const snappedY=Math.round(y/.0007)*.0007;
   const key=label+'|'+side+'|'+snappedY.toFixed(5);
   if(profileCache.has(key))return profileCache.get(key);
   const n=nodes.find(q=>q.label===label&&q.side===side);
   const mm=n&&(meshById.get(n.id)||[]);
   if(!mm?.length){profileCache.set(key,null);return null;}
   const cloudKey=label+'|'+side;
   let cloud=cloudCache.get(cloudKey);
   if(!cloud){
     cloud=[];gltfScene.updateWorldMatrix(true,true);
     const q=new T.Vector3();
     for(const m of mm){
       const arr=m.geometry?.getAttribute('position');if(!arr)continue;
       for(let i=0;i<arr.count;i++){
         q.fromBufferAttribute(arr,i);
         cloud.push(gltfScene.worldToLocal(m.localToWorld(q.clone())));
       }
     }
     cloudCache.set(cloudKey,cloud);
   }
   const minY=label==='Medulla oblongata'?medullaBounds?.min.y:label==='Pons'?pontineBounds[side]?.min.y:pyramid[side]?.min.y;
   const maxY=label==='Medulla oblongata'?medullaBounds?.max.y:label==='Pons'?pontineBounds[side]?.max.y:pyramid[side]?.max.y;
   if(minY!=null&&(y<minY-.0022||y>maxY+.0022)){
     profileCache.set(key,null);return null;
   }
   const span=.00145;
   const pos=cloud.filter(v=>Math.abs(v.y-snappedY)<=span);
   if(pos.length<5){profileCache.set(key,null);return null;}
   const bx={minX:Infinity,maxX:-Infinity,minZ:Infinity,maxZ:-Infinity};
   for(const v of pos){bx.minX=Math.min(v.x,bx.minX);bx.maxX=Math.max(v.x,bx.maxX);bx.minZ=Math.min(v.z,bx.minZ);bx.maxZ=Math.max(v.z,bx.maxZ);}
   profileCache.set(key,bx);return bx;
 }
 // Raw mesh bands jump at individual triangles and snapped slice boundaries.
 // Build a *stable, level-dependent envelope* from the original GLB once per
 // structure and use continuous interpolation for every spline point.
 // A moving average of anatomical cross-section limits is preferable to
 // clipping the tract separately against a noisy band at each rendered sample.
 const smoothProfileCache=new Map();
 function smoothSpecimenBand(label,side,y){
   const key=label+'|'+side;
   if(!smoothProfileCache.has(key)){
     const region=label==='Medulla oblongata'?medullaBounds:
        label==='Pons'?pontineBounds[side]:pyramid[side];
     if(!region){smoothProfileCache.set(key,null);}
     else {
       const count=Math.max(20,Math.ceil((region.max.y-region.min.y)/.0013));
       const levels=Array.from({length:count+1},(_,i)=>{
         const h=region.min.y+(region.max.y-region.min.y)*i/count;
         return specimenBand(label,side,h);
       });
       const props=['minX','maxX','minZ','maxZ'];
       const smoothed=levels.map((v,i)=>{
         if(!v)return null;
         const o={};
         for(const k of props){let total=0,weight=0;
           for(let j=Math.max(0,i-3);j<=Math.min(count,i+3);j++){
             if(!levels[j])continue;
             const w=[4,3,2,1][Math.abs(j-i)];
             total+=levels[j][k]*w;weight+=w;
           }
           o[k]=weight?total/weight:v[k];
         }
         return o;
       });
       smoothProfileCache.set(key,{minY:region.min.y,maxY:region.max.y,levels:smoothed});
     }
   }
   const p=smoothProfileCache.get(key);
   if(!p||y<p.minY-.001||y>p.maxY+.001)return null;
   const t=Math.max(0,Math.min(p.levels.length-1,(y-p.minY)/(p.maxY-p.minY)*(p.levels.length-1)));
   let lo=Math.floor(t),hi=Math.min(lo+1,p.levels.length-1);
   // Fallback to neighboring original anatomical samples at mesh tips.
   while(lo>0&&!p.levels[lo])lo--;
   while(hi<p.levels.length-1&&!p.levels[hi])hi++;
   const a=p.levels[lo],b=p.levels[hi];
   if(!a&&!b)return null;
   if(!a)return b;
   if(!b)return a;
   const f=hi===lo?0:(t-lo)/(hi-lo);
   return {minX:a.minX+(b.minX-a.minX)*f,maxX:a.maxX+(b.maxX-a.maxX)*f,
           minZ:a.minZ+(b.minZ-a.minZ)*f,maxZ:a.maxZ+(b.maxZ-a.maxZ)*f};
 }
 function bandAt(y,side){
   let m=null,p=null;
   if(medullaBounds&&y<=medullaBounds.max.y+.0001&&y>=medullaBounds.min.y-.0008){
     const hemi=smoothSpecimenBand('Medulla oblongata','left',y);
     if(hemi)m={minX:-hemi.maxX,maxX:hemi.maxX,minZ:hemi.minZ,maxZ:hemi.maxZ,kind:'medulla'};
   }
   const one=smoothSpecimenBand('Pons',side,y);
   if(one){const other=smoothSpecimenBand('Pons',side==='left'?'right':'left',y);
     p={minX:other?Math.min(one.minX,other.minX):one.minX,
        maxX:other?Math.max(one.maxX,other.maxX):one.maxX,
        minZ:one.minZ,maxZ:one.maxZ,kind:'pons'};
   }
   if(m&&p){
     // The two original specimen segmentations OVERLAP at the pontomedullary
     // junction. Switching envelopes abruptly here generated visible kinks.
     const transitionStart=Math.max(medullaBounds.min.y,Math.max(pontineBounds.left.min.y,pontineBounds.right.min.y));
     const transitionEnd=medullaBounds.max.y;
     const t=Math.max(0,Math.min(1,(y-transitionStart)/Math.max(.001,transitionEnd-transitionStart)));
     const f=t*t*(3-2*t);
     return {minX:m.minX*(1-f)+p.minX*f,maxX:m.maxX*(1-f)+p.maxX*f,
       minZ:m.minZ*(1-f)+p.minZ*f,maxZ:m.maxZ*(1-f)+p.maxZ*f,kind:'pontomedullary-blend'};
   }
   return m||p;
 }
 function pupil(y,side,fraction=.36,depth=.77){
   const b=bandAt(y,side);
   if(!b)return null;
   const hw=Math.max(Math.abs(b.minX),Math.abs(b.maxX));
   return vec(xsgn[side]*hw*fraction,y,b.minZ+(b.maxZ-b.minZ)*depth);
 }
 function pyrAt(y,side){
   const b=smoothSpecimenBand('Pyramid of medulla oblongata',side,y);
   if(!b)return pupil(y,side,.31,.80);
   return vec((b.minX+b.maxX)/2,y,(b.minZ+b.maxZ)/2);
 }
 function decussation(side){
   // caudal fifth of the ACTUAL medulla, not inside the cervical cord and
   // not at the inferior boundary of the segmented pyramids (which end above).
   const y=medullaBounds?medullaBounds.min.y+medSpan*.20:top.y+.006;
   const b=bandAt(y,side);
   const z=b?b.minZ+(b.maxZ-b.minZ)*.51:top.z;
   return vec(top.x,y,z);
 }
 function keepInside(p){
   const out=p.clone();
   const c=spinal.getSectionAt(p.y);
   if(c){
     const u=(p.x-c.x)/c.rx, v=(p.z-c.z)/c.rz;
     const r=Math.hypot(u,v);audit.routeSamples++;
     if(r>.79){audit.cordOutliers++;const k=.75/r;
       out.x=c.x+(p.x-c.x)*k;out.z=c.z+(p.z-c.z)*k;audit.cordClamps++;}
     return out;
   }
   const b=bandAt(p.y,'left');
   if(b){
     const cx=(b.minX+b.maxX)/2,cz=(b.minZ+b.maxZ)/2;
     const rx=Math.max(.001,(b.maxX-b.minX)/2),rz=Math.max(.001,(b.maxZ-b.minZ)/2);
     const u=(p.x-cx)/rx,v=(p.z-cz)/rz,r=Math.hypot(u,v);
     audit.routeSamples++;
     // Conservative elliptical inner envelope; avoids the surface protrusion
     // while preserving correct anterior/posterior and lateral tract ordering.
     if(r>.82){audit.brainstemOutliers++;const k=.79/r;
       out.x=cx+(p.x-cx)*k;out.z=cz+(p.z-cz)*k;audit.brainstemClamps++;}
   }
   return out;
 }
 // The old capsule proxy appeared as opaque ovals over the tracts.
 // It was not segmented anatomy; the separate capsule reviewer shows actual landmarks instead.
 for(const side of ['left','right']){
   const d=decussation(side);
   landmarks.push({ja:'錐体交叉（延髄尾側）',en:'Pyramidal decussation · caudal medulla',side,point:d,color:'#13BAFF',route:'Corticospinal tract'});
 }
 // The terminal T1 motor circuit is a clearly identified pedagogical overlay.
 // This is NOT a segmentation of synapses or alpha-motoneuron somata in PAM50.
 const motorCircuits=[];let motorCircuitMode='direct';let selectedHemisphere='both';
 function neuronTube(sub,points,color,r=.00032){
   const curve=new T.CatmullRomCurve3(points,false,'centripetal',.3);
   const mesh=new T.Mesh(new T.TubeGeometry(curve,32,r,8,false),
      new T.MeshBasicMaterial({color,depthWrite:false,transparent:true,opacity:.98}));
   mesh.renderOrder=18;sub.add(mesh);return mesh;
 }
 function neuronSoma(sub,point,color,r=.00095){
   const m=new T.Mesh(new T.SphereGeometry(r,14,12),new T.MeshBasicMaterial({color,depthWrite:false}));
   m.position.copy(point);m.renderOrder=19;sub.add(m);return m;
 }
 // A monosynaptic corticomotoneuronal example, not all CST fibers.
 // The downstream alpha MN axon runs through the ventral root/peripheral
 // motor nerve to a muscle endplate. Peripheral anatomy is NOT TO SCALE.
 function buildT1Circuit(startSide){
   const target=startSide==='left'?'right':'left';
   const common=new T.Group(),direct=new T.Group();
   const visible=curves.find(x=>x.id==='Corticospinal tract'&&x.side===startSide);
   if(!visible)return;
   const cst=visible.curve.getPoint(1);
   const dendrite=pt(.92,target,.37,.32);
   const alpha=pt(.92,target,.30,.48);
   const exit=pt(.92,target,.80,.67);
   const rootOutside=exit.clone().add(vec(xsgn[target]*top.rx*.28,top.rx*.025,top.rz*.35));
   const peripheral=rootOutside.clone().add(vec(xsgn[target]*top.rx*.45,-top.rx*.055,top.rz*.25));
   const endplate=peripheral.clone().add(vec(xsgn[target]*top.rx*.34,-top.rx*.015,top.rz*.21));
   const cyan=0x13baff,pink=0xff79b5,gold=0xffe37b;
   neuronSoma(common,alpha,pink,Math.max(.00047,top.rx*.12));
   // Dendrite belongs to alpha motoneuron. Synaptic terminal is cyan.
   neuronTube(common,[alpha,dendrite],pink,.00030);
   neuronTube(direct,[cst,pt(.92,target,.41,.09),dendrite],cyan,.00034);
   neuronSoma(direct,dendrite,gold,Math.max(.00020,top.rx*.045));
   // One continuous postsynaptic axon: anterior horn -> ventral root -> peripheral axon.
   neuronTube(common,[alpha,pt(.92,target,.54,.60),exit,rootOutside,peripheral,endplate],pink,.00038);
   neuronSoma(common,endplate,gold,Math.max(.00028,top.rx*.06));
   // Small muscle fiber at the NMJ (explanatory icon, not anatomical distance).
   const muscle=new T.Mesh(new T.SphereGeometry(1,14,12),
      new T.MeshBasicMaterial({color:0xDEA68A,depthWrite:false,transparent:true,opacity:.9}));
   muscle.position.copy(endplate).add(vec(xsgn[target]*top.rx*.14,0,top.rz*.065));
   muscle.scale.set(top.rx*.34,top.rx*.11,top.rx*.12);
   muscle.renderOrder=18;common.add(muscle);
   group.add(common,direct);
   motorCircuits.push({startSide,common,direct,cst,alpha,dendrite,rootOutside,peripheral,endplate});
 }
 function syncMotorCircuits(){
   const active=perRoute.has('Corticospinal tract');
   for(const c of motorCircuits){
     const on=active && motorCircuitMode!=='off' && group.visible &&
       selectedRoutes.has('Corticospinal tract') &&
       (selectedHemisphere==='both'||(selectedHemisphere==='standard'?'left':selectedHemisphere)===c.startSide);
     c.common.visible=on;
     c.direct.visible=on;
   }
 }
 let selectedRoutes=new Set();
 function setMotorCircuit(mode){
   motorCircuitMode=mode==='off'?'off':'direct';
   syncMotorCircuits();
 }
 const curves=[], sharedCST=new Map();
 const majorCST='Corticospinal tract', uncrossedCST='Uncrossed lateral corticospinal component', anteriorCST='Anterior corticospinal tract';
 const cstFamily=[majorCST,uncrossedCST,anteriorCST];
 function cstPart(curve,a,b){
   const part=new T.Curve();
   part.arcLengthDivisions=320;
   part.getPoint=(t,target)=>curve.getPoint(a+(b-a)*t,target);
   return part;
 }
 // Filter only short-scale transverse waviness, not height. Keep the
 // actual branch and crossing anchors exact so the CNS course stays legible.
 function softCST(curve,anchorY){
   const hi=curve.getPoint(0).y,lo=curve.getPoint(1).y,span=hi-lo;
   const refs=[hi,lo,...anchorY];
   const tuned=new T.Curve();
   tuned.arcLengthDivisions=640;
   tuned.getPoint=(t,out=new T.Vector3())=>{
     curve.getPoint(t,out);
     const y=out.y;
     const dist=Math.min(...refs.map(a=>Math.abs(a-y)));
     const limit=Math.max(0,Math.min(1,dist/.0044));
     if(limit<=1e-6||!(span>0))return out;
     const step=.0021/span,weights=[1,3,4,3,1];
     let x=0,z=0;
     for(let i=-2;i<=2;i++){
       const q=curve.getPoint(Math.max(0,Math.min(1,t+i*step)));
       x+=q.x*weights[i+2];z+=q.z*weights[i+2];
     }
     x=x/12-out.x;z=z/12-out.z;
     const d=Math.hypot(x,z),a=d>0?Math.min(1,.00125/d)*limit*limit*(3-2*limit):0;
     out.x+=a*x;out.z+=a*z;
     return out;
   };
   return tuned;
 }
 function buildSharedCST(side,anchors,preCrossY){
   const ordered=anchors.filter((_,i)=>i===0||anchors[i-1].y-anchors[i].y>1e-6);
   const original=descendingCSTCurve(ordered);
   if(!original)return null;
   const curve=softCST(original,[preCrossY,decussation(side).y]);
   const height=curve.getPoint(0).y-curve.getPoint(1).y;
   const t=(curve.getPoint(0).y-preCrossY)/height;
   if(!(t>0&&t<1))return null;
   const junction=curve.getPoint(t);
   sharedCST.set(side,{junction});
   path(majorCST,side,ordered,{reference:true,curve:cstPart(curve,0,t),shared:true});
   path(majorCST,side,ordered,{reference:true,curve:cstPart(curve,t,1)});
   pontineDispersion(curve,side);
   return curve;
 }
 // One C² curve parameterized by anatomical height: no axial fold/backtracking.
 function descendingCSTCurve(points){
   const p=[];
   for(const q of points)if(!p.length||p.at(-1).y-q.y>1e-6)p.push(q);
   if(p.length<3)return null;
   const height=p[0].y-p.at(-1).y;
   const d=p.map(q=>p[0].y-q.y), h=d.slice(1).map((v,i)=>v-d[i]);
   const solve=(k)=>{
     const n=p.length,m=new Float64Array(n),c=new Float64Array(n);
     for(let i=1;i<n-1;i++){
       const a=h[i-1],b=h[i],v=2*(a+b)-a*c[i-1];
       c[i]=b/v;
       m[i]=(6*((p[i+1][k]-p[i][k])/b-(p[i][k]-p[i-1][k])/a)-a*m[i-1])/v;
     }
     for(let i=n-2;i>0;i--)m[i]-=c[i]*m[i+1];
     return m;
   };
   const mx=solve('x'),mz=solve('z');
   const curve=new T.Curve();
   curve.arcLengthDivisions=640;
   curve.getPoint=(t,target=new T.Vector3())=>{
     const v=height*Math.max(0,Math.min(1,t));
     let lo=0,hi=p.length-1;
     while(hi-lo>1){const mid=(lo+hi)>>1;if(d[mid]<=v)lo=mid;else hi=mid;}
     const w=h[lo],b=(v-d[lo])/w,a=1-b;
     const c1=(a*a*a-a)*w*w/6,c2=(b*b*b-b)*w*w/6;
     const f=(k,m)=>a*p[lo][k]+b*p[hi][k]+c1*m[lo]+c2*m[hi];
     return target.set(f('x',mx),p[0].y-v,f('z',mz));
   };
   return curve;
 }
 function smoothHandAnchors(hand){
   const upper=hand.upper,plic=hand.plic;
   const up=upper.map((p,i)=>{
     if(!i)return vec(...p);
     let xx=0,zz=0,w=0;
     for(let k=-8;k<=8;k++){
       const b=upper[Math.max(0,Math.min(upper.length-1,i+k))],a=Math.exp(-k*k/8);
       xx+=a*b[0];zz+=a*b[2];w+=a;
     }
     return vec(xx/w,p[1],zz/w);
   }).filter((_,i)=>i===0||i===upper.length-3||(i>=2&&i<upper.length-3&&(i-2)%3===0));
   const capsule=plic.filter((_,i)=>i%2===0||i===plic.length-1).map(p=>vec(...p));
   return up.concat(capsule);
 }

 // TubeGeometry's uv.x follows its arc-length sampling. Keep the trail on
 // the existing mesh: only its material changes, so no extra draw is needed.
 function pulseMaterial(color,opacity,pulse){
   const mat=new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false});
   mat.onBeforeCompile=shader=>{
     shader.uniforms.mode2Pulse=pulse;
     shader.vertexShader='varying float vMode2Arc;\n'+shader.vertexShader;
     shader.vertexShader=shader.vertexShader.replace('#include <begin_vertex>',
       '#include <begin_vertex>\nvMode2Arc=uv.x;');
     shader.fragmentShader='varying float vMode2Arc;\nuniform float mode2Pulse;\n'+shader.fragmentShader;
     shader.fragmentShader=shader.fragmentShader.replace('#include <color_fragment>',
       `#include <color_fragment>
       // Greater arc position is downstream. A sharp head and a smooth tail
       // signal travel direction without implying physiological conduction speed.
       float accent=0.0;
       for(int i=0;i<3;i++){
         float d=fract(mode2Pulse+float(i)/3.0)-vMode2Arc;
         float trail=smoothstep(-0.012,0.011,d)*(1.0-smoothstep(0.012,0.105,d));
         float head=1.0-smoothstep(0.004,0.030,abs(d));
         accent=max(accent,max(0.65*trail,head));
       }
       accent*=step(0.0,mode2Pulse);
       diffuseColor.rgb=mix(diffuseColor.rgb,vec3(0.88,0.98,1.0),accent);
       diffuseColor.a=mix(diffuseColor.a,1.0,accent);
       `);
   };
   mat.customProgramCacheKey=()=> 'mode2-supplement-impulse-train-v2';
   return mat;
 }
 function path(id,side,pts,opts={}){
   if(pts.length<2)return;
   const color=opts.color||PATHWAYS.find(r=>r.id===id).color;
   let curve=opts.curve;
   if(curve){ /* Shared geometry and impulse. */ }else if(opts.exact){
     curve=new T.CurvePath();
     for(let i=1;i<pts.length;i++)curve.add(new T.LineCurve3(pts[i-1],pts[i]));
   }else{
   const approximate=new T.CatmullRomCurve3(pts.map(p=>p.clone()),false,'centripetal',.4);
   // Densely regularize the complete 3D continuation, not only the anchors.
   // This catches Catmull-Rom overshoot between two otherwise valid anchors.
   const nSteps=Math.max(100,pts.length*22);
   function smoothClamp(q,i){
     const inside=keepInside(q);
     // The native HCP fibre endpoint can be beyond the INNER ellipse even
     // though it is part of the genuine mesh. Bring it into the inner
     // corridor gradually; an immediate projection created a sharp notch.
     if(opts.nativeAnchor&&i<24){
       const t=i/24,f=t*t*(3-2*t);
       return q.clone().lerp(inside,f);
     }
     return inside;
   }
   const constrained=[];
   for(let i=0;i<=nSteps;i++){
     const q=approximate.getPoint(i/nSteps);
     constrained.push(smoothClamp(q,i));
   }
   // After correcting overshoot, low-pass ONLY the transverse x/z track.
   // This removes polygon-by-polygon oscillation while retaining every height
   // and the medullary decussation. Preserve original HCP anchor exactly.
   let regularized=constrained;
   for(let pass=0;pass<3;pass++){
     regularized=regularized.map((p,i)=>{
       if(i===0||i===regularized.length-1)return p.clone();
       let xx=0,zz=0,ww=0;
       for(let k=-6;k<=6;k++){
         const j=Math.min(regularized.length-1,Math.max(0,i+k));
         const w=7-Math.abs(k);
         xx+=regularized[j].x*w;zz+=regularized[j].z*w;ww+=w;
       }
       const q=p.clone();
       // Avoid shifting the HCP specimen endpoint or the terminal endpoint.
       const fade=Math.min(1,i/12,(regularized.length-1-i)/12);
       const a=fade*fade*(3-2*fade);
       q.x+=(xx/ww-q.x)*a;q.z+=(zz/ww-q.z)*a;
       return q;
     });
   }
   // A final, gentle radial check uses the now-continuous specimen envelope.
   // Do not snap an already smoothed path back onto individual raw vertices.
   const finalPoints=regularized;
   curve=new T.CatmullRomCurve3(finalPoints,false,'centripetal',.24);
   }
   const rad=opts.curve?.00058:opts.exact?.00044:Math.max(.00045,Math.min(top.rx*.09,.00105));
   const pulse={value:-1};
   const geo=new T.TubeGeometry(curve,opts.curve?320:opts.exact?Math.max(48,pts.length*3):Math.max(48,pts.length*20),rad,7,false);
   const mat=pulseMaterial(opts.curve?0xffffff:color,id==='Corticospinal tract'?.95:(opts.reference?.57:.95),pulse);
   if(opts.curve){
     const blue=new T.Color(opts.shared?0xffffff:color);
     const position=geo.getAttribute('position'), rgb=new Float32Array(position.count*3);
     for(let i=0;i<position.count;i++){
       blue.toArray(rgb,i*3);
     }
     geo.setAttribute('color',new T.BufferAttribute(rgb,3));mat.vertexColors=true;
   }
   const tube=new T.Mesh(geo,mat);
   tube.userData={mode2Supplement:true,id,side,sharedCST:!!opts.shared,schematic:true,kind:opts.reference?'inferred-connection':'cord-local'};
   tube.renderOrder=12;group.add(tube);
   const info={id,side,mesh:tube,curve,shared:!!opts.shared,reversed:!!opts.reverse};
   curves.push(info);
   if(!perRoute.has(id))perRoute.set(id,[]);
   perRoute.get(id).push(info);
   const tint=new T.Color(color).lerp(new T.Color(0xffffff),.80);
   const dot=new T.InstancedMesh(new T.SphereGeometry(rad*1.70,8,7),new T.MeshBasicMaterial({
     color:tint,transparent:true,opacity:.98,depthWrite:false,toneMapped:false
   }),3);
   dot.visible=false;dot.frustumCulled=false;dot.renderOrder=13;group.add(dot);
   pulses.push({dot,pulse,point:new T.Vector3(),...info});
 }
 const ponsFibres=[];
 function pontineDispersion(curve,side){
   // Separate example strands represent a spatial distribution, not
   // branching axons, fascicle counts, or a subject-level segmentation.
   if(!stemStudy?.contains)return;
   const id=nodes.find(n=>n.label==='Pons'&&n.side===side)?.id;
   if(id==null)return;
   const sample=curve.getPoints(1800);
   const yHi=1.598,yLo=1.580;
   const pos=y=>{
     const i=sample.findIndex(p=>p.y<=y);
     if(i<=0)return null;
     const a=sample[i-1],b=sample[i];
     return a.clone().lerp(b,(y-a.y)/(b.y-a.y));
   };
   const isIn=(q,margin=0)=>{
     const slab=smoothSpecimenBand('Pons',side,q.y);
     return slab&&q.z>=slab.minZ+.50*(slab.maxZ-slab.minZ)&&stemStudy.contains(q,id,margin);
   };
   const n=36;
   for(const lateral of [-1,1]){
     let inserted=false;
     for(const spread of [.0028,.0021,.0015,.00095]){
       const pts=[];
       for(let i=0;i<=n;i++){
         const t=i/n,y=yHi+(yLo-yHi)*t,p=pos(y);
         if(!p)break;
         const shape=Math.sin(Math.PI*t)**1.75;
         p.x+=xsgn[side]*lateral*spread*shape;
         p.z-=.00125*shape;
         if(!isIn(p,.00025))break;
         pts.push(p);
       }
       if(pts.length!==n+1)continue;
       const line=new T.CurvePath();
       for(let i=1;i<pts.length;i++)line.add(new T.LineCurve3(pts[i-1],pts[i]));
       if(line.getPoints(n*2).some(p=>!isIn(p,.00024)))continue;
       const mesh=new T.Mesh(new T.TubeGeometry(line,110,.00023,6,false),new T.MeshBasicMaterial({color:'#13baff',transparent:true,opacity:.83,depthWrite:false}));
       mesh.visible=false;mesh.renderOrder=12;
       mesh.userData={mode2PontineExample:true,side};
       group.add(mesh);ponsFibres.push({side,pts,mesh});inserted=true;break;
     }
   }
 }
 for(const side of ['left','right']){
   const opp=side==='left'?'right':'left';
   // Lateral CST: specimen-anchored sequence from the HCP endpoint in the
   // ventral pons through the actual medullary pyramid, then decussation.
   // This prevents the old spline from bowing outside the pons/medulla.
   const cst=lowEnd('Corticospinal tract',side);
   const dec=decussation(side);
   const pons=pontineBounds[side];
   const pyr=pyramid[side];
   const pontineY=pons?pons.min.y+(pons.max.y-pons.min.y)*.23:dec.y+medSpan;
   const rostralMedY=medullaBounds?medullaBounds.max.y-medSpan*.045:dec.y+medSpan*.70;
   const pyrHiY=pyr?pyr.min.y+(pyr.max.y-pyr.min.y)*.74:dec.y+medSpan*.53;
   const pyrLoY=pyr?pyr.min.y+(pyr.max.y-pyr.min.y)*.17:dec.y+medSpan*.39;
   const caudalMedY=medullaBounds?medullaBounds.min.y+medSpan*.43:dec.y+medSpan*.22;
   const preCrossY=medullaBounds?medullaBounds.min.y+medSpan*.27:dec.y+medSpan*.07;
   const fullTrace=nativeCSTCenterline(side);
   // Construct and QA the contralateral representative against right native
   // compartments as well; this symmetry hypothesis is not a second MRI tracing.
   const nativeHand=window.Mode2NativeHand;
   const reflect=([x,y,z])=>[-x,y,z];
   const hand=side==='left'?nativeHand:nativeHand&&{
     upper:nativeHand.upper.map(reflect),plic:nativeHand.plic.map(reflect)
   };
   const hasHand=!!(hand?.upper?.length&&hand?.plic?.length);
   const nativeTrace=hasHand?fullTrace.filter(p=>p.y<hand.plic.at(-1)[1]-.004):fullTrace;
   const bridge=[
     ...(nativeTrace.length?nativeTrace:(cst?[cst]:[])),
     pupil(pontineY,side,.34,.88),
     pupil(rostralMedY,side,.37,.79),
     pyrAt(pyrHiY,side),
     pyrAt(pyrLoY,side),
     pupil(caudalMedY,side,.31,.69),
     pupil(preCrossY,side,.20,.61),
     dec,
     pt(.018,opp,.20,.06),
     pt(.09,opp,.50,-.22),
     pt(.30,opp,.57,-.24),pt(.58,opp,.55,-.23),pt(.92,opp,.55,-.23)
   ].filter(Boolean);
   if(hasHand){
     const firstLower=bridge.map(p=>p.clone());
     if(firstLower.length>2&&firstLower[0].y>1.61&&firstLower[0].y<1.615){
       // Superior crus landmark in the original specimen, below its thin tip.
       firstLower.unshift(vec(xsgn[side]*.0183,1.6153,.0007));
     }
     for(const q of firstLower){
       if(q.y>1.584&&q.y<1.592)q.z-=.0014; // Ventral pons anchors inside its original hull.
     }
     const anchors=smoothHandAnchors(hand).concat(firstLower);
     const curve=buildSharedCST(side,anchors,preCrossY);
     if(curve){
       const height=curve.getPoint(0).y-curve.getPoint(1).y;
       const addWay=(ja,en,sourcePoint)=>{
         const point=curve.getPoint((anchors[0].y-sourcePoint[1])/height);
         landmarks.push({ja,en,side,point,color:'#13BAFF',route:'Corticospinal tract'});
       };
       addWay('一次運動野（手領域の例）','M1 hand representation · teaching example',hand.upper[0]);
       addWay('橋底部','Basilar pons · approximate CST passage',[0,1.589,0]);
       addWay('放線冠','Corona radiata · representative CST waypoint',hand.upper[Math.floor(hand.upper.length*.58)]);
       addWay('内包後脚','Posterior limb of the internal capsule · representative CST waypoint',hand.plic[Math.floor(hand.plic.length*.48)]);
     }
   }else{
     buildSharedCST(side,bridge,preCrossY);
   }
   // At the terminal T1 representative level, the same CST fiber branches into a motor-neuron example.
   // Do not create an unrelated C5-ending branch.
   buildT1Circuit(side);
   // ACST: regional ventromedial cervical reference only. The human
   // branch-specific cortical and bulbospinal transition are not registered.
   path('Anterior corticospinal tract',side,[
     pt(.018,side,.12,.67),
     pt(.10,side,.11,.72),pt(.34,side,.12,.71),pt(.58,side,.11,.71),pt(.78,side,.10,.71)
   ].filter(Boolean),{reference:true});
   // No invented C6/T1 terminal collateral or reticulospinal bridge.
   // The legacy cortico-pontine geometry is not a reticulospinal tract.
   // Only separate reference regions are used below.
   // Medial gracile / lateral cuneate fasciculi are separated throughout
   // the cervical cord, as in anatomical dorsal-column cross sections.
   path('Dorsal column–medial lemniscus pathway',side,[
     pt(.92,side,.12,-.67),pt(.69,side,.12,-.69),pt(.45,side,.12,-.73),
     pt(.20,side,.12,-.73),pt(.009,side,.12,-.69)
   ]);
   path('Dorsal column–medial lemniscus pathway',side,[
     pt(.92,side,.42,-.60),pt(.69,side,.41,-.65),pt(.45,side,.41,-.66),
     pt(.20,side,.42,-.66),pt(.009,side,.40,-.61)
   ]);
   // The two fragments are intentionally not bridged as an individual axon:
   // DCML relays in a medullary nucleus; native ML is displayed on the other side.
   // STT is already ascending on the opposite side at these representative
   // upper cord levels. The entry level and crossing are not selected here.
   path('Spinothalamic tract',side,[
     pt(.94,opp,.72,.46),pt(.70,opp,.67,.47),pt(.48,opp,.70,.43),
     pt(.25,opp,.70,.40),pt(.058,opp,.67,.38),pt(.009,opp,.56,.28)
   ],{reference:true});
   // Dorsal spinocerebellar: lower limb/trunk afferents relay via Clarke column,
   // then ascend ipsilaterally in dorsolateral funiculus toward inferior peduncle.
   path('Dorsal spinocerebellar tract',side,[
     pt(.92,side,.81,-.35),pt(.68,side,.82,-.34),pt(.44,side,.82,-.35),
     pt(.19,side,.84,-.38),pt(.009,side,.76,-.38)
   ]);
   // Cervical portion only: the first crossing is mostly out of the model
   // (lumbar/lumbosacral region). Do not imply a crossing here.
   path('Ventral spinocerebellar tract',side,[
     pt(.94,opp,.81,.55),pt(.64,opp,.81,.55),pt(.43,opp,.81,.51),
     pt(.19,opp,.79,.53),pt(.009,opp,.69,.52)
   ],{reference:true});
 }
 // Distinct hollow locators show a supported level/region, never a traced
 // continuous line. All share exactly the same canonical sample as the axial view.
 const secondary=window.Mode2Teaching?null:window.Mode2SecondaryDescending;
 const regionalDots=[];
 if(secondary){
   const ringGeo=new T.TorusGeometry(.00073,.00012,6,16);
   for(const id of [secondary.ids.uc,secondary.ids.lv,secondary.ids.mv,secondary.ids.rs]){
     const def=PATHWAYS.find(x=>x.id===id);
     const material=new T.MeshBasicMaterial({color:def.color,depthWrite:false,side:T.DoubleSide});
     for(const side of ['left','right'])for(const level of secondary.levels)for(const a of secondary.at(id,side,level)){
       const s=section(a.t);
       if(!s)continue;
       const dot=new T.Mesh(ringGeo,material);
       dot.position.set(s.x+xsgn[side]*s.rx*a.u,s.y,s.z+s.rz*a.v);
       dot.rotation.x=Math.PI/2;dot.renderOrder=14;dot.visible=false;
       dot.userData={mode2Regional:true,id,level,side};group.add(dot);
       regionalDots.push({id,side,dot});
     }
   }
 }
 const teaching=window.Mode2Teaching?.make(T,group,spinal,lower,xsgn,PATHWAYS,sharedCST);
 let variant=0;
 let impulse=true;
 function setSelection(ids,hemi){
   const chosen=new Set((ids||[]).filter(id=>!PATHWAYS.some(t=>t.id===id&&t.spatialStatus==='notes-only')));
   selectedRoutes=chosen;selectedHemisphere=hemi||'standard';
   const cstSide=hemi==='standard'?'left':hemi;
   group.visible=chosen.size>0;
   teaching?.sync([...chosen],hemi,variant);
   for(const item of curves){
     const picked=item.shared?cstFamily.find(id=>chosen.has(id)):chosen.has(item.id)?item.id:null;
     item.mesh.userData.routeId=picked||item.id;
     if(item.shared&&picked)item.mesh.material.color.set(PATHWAYS.find(r=>r.id===picked).color);
     item.mesh.visible=(!teaching||item.id===majorCST) && !!picked && (cstSide==='both'||cstSide===item.side);
   }
   for(const p of ponsFibres){
     const picked=cstFamily.find(id=>chosen.has(id));
     p.mesh.visible=!!picked&&(cstSide===p.side||cstSide==='both');
     p.mesh.userData.routeId=picked||majorCST;
     if(picked)p.mesh.material.color.set(PATHWAYS.find(r=>r.id===picked).color);
   }
   for(const {id,side,dot} of regionalDots)dot.visible=chosen.has(id)&&(hemi===side||hemi==='both');
   for(const p of pulses){ p.dot.visible=false;p.pulse.value=-1; }
   syncMotorCircuits();
 }
 function setImpulses(v){
   impulse=!!v;
   if(!impulse)teaching?.tick(0,false);
   if(!impulse)for(const p of pulses){p.dot.visible=false;p.pulse.value=-1;}
 }
 function getSectionMarkersAtY(y){
   if(!spinal || !Number.isFinite(y))return [];
   const s=spinal.getSectionAt(y);
   if(!s)return [];
   const hits=[];
   for(const item of curves){
     if(!item.mesh.visible)continue;
     const pts=item.curve.getPoints(240);
     for(let i=1;i<pts.length;i++){
       const a=pts[i-1],b=pts[i];
       if((a.y-y)*(b.y-y)>0 || Math.abs(b.y-a.y)<1e-9)continue;
       const t=(y-a.y)/(b.y-a.y);
       const p=a.clone().add(b.clone().sub(a).multiplyScalar(t));
       const u=(p.x-s.x)/s.rx, v=(p.z-s.z)/s.rz;
       if(Math.abs(u)>.94 || Math.abs(v)>.94)continue;
       const def=PATHWAYS.find(x=>x.id===item.id);
       if(def)hits.push({id:item.id,u,v,color:def.color,ja:def.ja,en:def.en,side:item.side});
       break;
     }
   }
   const native=teaching?.hits(y)||[];
   for(const h of native){
     const u=(h.x-s.x)/s.rx,v=(h.z-s.z)/s.rz;
     if(Math.abs(u)<=.99&&Math.abs(v)<=.99)hits.push({...h,u,v});
   }
   return hits;
 }
 // Mode2 brainstem-to-cord centerline section sampling. The samples come
 // from the SAME 3D spline used to render each schematic continuation.
 // We never produce fabricated histology masks from these line crossings.
 function getBrainstemSectionCrossingsAtY(y){
   if(!Number.isFinite(y))return [];
   const out=[],limits=new Map();
   for(const p of ponsFibres){
     if(!p.mesh.visible||y>p.pts[0].y||y<p.pts.at(-1).y)continue;
     const i=p.pts.findIndex(q=>q.y<=y);
     if(i<=0)continue;
     const a=p.pts[i-1],b=p.pts[i],v=a.clone().lerp(b,(y-a.y)/(b.y-a.y));
     if(Math.hypot(v.x-a.x,v.z-a.z)>.001)continue;
     if(selectedRoutes.has(majorCST))out.push({id:majorCST,x:v.x,z:v.z,ja:'橋底部の縦走束',en:'Longitudinal pontine fascicle',side:p.side,color:'#13baff',pontine:true});
   }
   for(const item of curves){
     if(!item.mesh.visible)continue;
     const pts=item.curve.getPoints(160);
     for(let i=1;i<pts.length;i++){
       const a=pts[i-1],b=pts[i],d=b.y-a.y;
       if(Math.abs(d)<1e-10||(a.y-y)*(b.y-y)>0)continue;
       const p=a.clone().lerp(b,(y-a.y)/d);
       const key=item.id+'|'+item.side+'|'+item.shared;
       const arr=limits.get(key)||[];
       if(arr.some(old=>(old.x-p.x)**2+(old.z-p.z)**2<.000004))continue;
       // A single representative 3D route must not generate two teaching dots
       // at one axial level. Multiple intersections are diagnostic of a fold,
       // not two independent corticospinal tracts.
       if(arr.length>=1)break;
       arr.push(p);limits.set(key,arr);
       for(const id of item.shared?cstFamily.filter(r=>selectedRoutes.has(r)):[item.id]){
         const def=PATHWAYS.find(x=>x.id===id);
         if(def)out.push({id,x:p.x,z:p.z,ja:def.ja,en:def.en,side:item.side,color:def.color,
           sharedCST:item.shared,basis:item.shared?'皮質脊髄路の共通幹（錐体交叉より上）':'3D schematic spline intersection'});
       }
     }
   }
   return [...out, ...(teaching?.hits(y)||[])];
 }
 const offset=new T.Matrix4();
 function update(now){
   teaching?.tick(now,impulse&&group.visible);
   if(!impulse||!group.visible)return;
   for(const p of pulses){
     if(!p.mesh.visible)continue;
     // The modeled polylines are ordered origin -> target for both ascending
     // and descending routes. Three phased heads repeat at the same speed.
     const t=((now+(p.side==='right'?860:0))%3450)/3450;
     p.pulse.value=t;
     p.dot.visible=true;
     for(let i=0;i<3;i++){
       p.curve.getPointAt((t+i/3)%1,p.point);
       offset.makeTranslation(p.point.x,p.point.y,p.point.z);
       p.dot.setMatrixAt(i,offset);
     }
     p.dot.instanceMatrix.needsUpdate=true;
   }
 }
 function anatomyAnchor({id,legacy,target,branch}){
   if(!selectedRoutes.has(id))return null;
   if(cstFamily.includes(id)){
     const shared=curves.find(item=>item.shared&&item.mesh.visible);
     if(shared&&legacy){
       if(legacy==='脊髄前角'){
         const circuit=motorCircuits.find(c=>c.startSide===shared.side&&c.common.visible);
         const tail=curves.find(c=>c.id===majorCST&&!c.shared&&c.mesh.visible&&c.side===shared.side);
         return circuit?.alpha.clone()||tail?.curve.getPoint(1)||null;
       }
       return landmarks.find(a=>a.side===shared.side&&a.ja===legacy)?.point.clone()||null;
     }
     if(shared&&target&&typeof target[0]!=='string'){
       const y=1.5388015508651733+target[1]/1000;
       // The shared corticofugal trunk is parameterized by anatomical height.
       const first=shared.curve.getPoint(0).y,last=shared.curve.getPoint(1).y;
       if(y<=first&&y>=last)return shared.curve.getPoint((first-y)/(first-last));
     }
   }
   return teaching?.anchorFor(id,target,branch)||null;
 }
 return {group,setSelection,setImpulses,setMotorCircuit,update,getSectionMarkersAtY,getBrainstemSectionCrossingsAtY,anatomyAnchor,
    textbookHits:y=>teaching?.hits(y)||[],
    teachingLabels(){
      const labels=teaching?.labels()||[];
      const item=curves.find(p=>p.id===majorCST&&!p.shared&&p.mesh.visible);
      const common=curves.find(p=>p.shared&&p.mesh.visible&&p.side===item?.side);
      if(item&&common){
        const def=PATHWAYS.find(p=>p.id===majorCST);
        labels.unshift({id:majorCST,ja:def.ja,en:def.en,color:def.color,
          point:item.curve.getPoint(.88),alternates:[.7,.6,.95].map(t=>item.curve.getPoint(t)),
          trace:[...common.curve.getPoints(90),...item.curve.getPoints(35)]});
      }
      return labels;
    },
    setVariant(v){variant=Number.isInteger(v)&&v>=0&&v<=2?v:0;teaching?.sync([...selectedRoutes],selectedHemisphere,variant);},
    getLandmarks(){return landmarks.slice();},
    getDiagnostics(){return {supplementalReady:true,curves:curves.length,pontineExamples:ponsFibres.map(p=>p.side),continuousCST:true,motorCircuits:motorCircuits.length,ids:[...new Set([...perRoute.keys(),...(teaching?.bundles.map(x=>x.id)||[])])],teachingPaths:teaching?.bundles?.length||0,internalCapsuleProxy:0,...audit};}};
}
window.Mode2Pathways={PATHWAYS,SUPP,create};
})();
