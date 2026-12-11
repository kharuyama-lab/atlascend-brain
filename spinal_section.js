/*
 * Spinal cord cross-sectional teaching view, v0.10B.
 * Source: user's PAM50-master.zip, PAM50 atlas and template masks.
 * Geometry: smoothed contour sampling from representative C1..T1 spinal segments.
 * NO claim of patient-specific segmentation, exact in-vivo boundaries, or
 * coordinate registration to the Brain Project 3D schematic spinal cylinder.
 * The atlas is used as a reference; the bundled dataset contains only a small
 * set of simplified derived educational polygon contours, not the NIfTI volumes.
 */
(function(root){
 'use strict';
 const data=root.SpinePAM50Contours?.segments;
 const dataFor=(study)=>study?(root.SpinePAM50StudyContours?.segments||data):data;
 const segments=['C1','C2','C3','C4','C5','C6','C7','C8','T1'];
 // Match the neutral blue-grey tissue colors of the ICBM brain sections.
 // Nearby tints still distinguish horn/funiculus subregions; tract colors stay fixed.
 const colors={cord:'#b4c5d9',whiteMatter:'#b4c5d9',gm:'#7693ae',ventralHorn:'#819db8',dorsalHorn:'#64819d',intermediate:'#7693ae',
   dorsalFuniculus:'#9aafc8',lateralFuniculus:'#b4c5d9',ventralFuniculus:'#d0dbe8',
   centralCanal:'#258acd',anteriorFissure:'#596f85',posteriorSulcus:'#596f85',grayCommissure:'#7693ae',
   lCST:'#13BAFF',aCST:'#90E1ED',gracilis:'#A886FF',cuneatus:'#A886FF',
   anterolateral:'#c86b8c',spinocerebellar:'#E9B960'};
 const terms={
  cord:['脊髄全体','Spinal cord','白質と灰白質からなる中枢神経組織です。','外周はPAM50脊髄マスクを基にしています。'],
  tractOverlap:['伝導路の参照範囲が重なる領域','Overlap of atlas tract territories','複数の参照マスクが同じ位置を含みます。どちらか一方に属すると描き分けられないため、斜線で示します。','マスクは白質内の模式的な分布の参考で、線維束の個別境界ではありません。'],
  whiteMatter:['白質','White matter','脊髄灰白質の外側に位置し、上行・下行線維を含みます。','脊髄白質は前索、側索、後索に大別されます。'],
  gm:['灰白質','Gray matter','神経細胞体、樹状突起、シナプスなどが多い領域です。','前角・後角・中間部を区別して観察します。'],
  ventralHorn:['前角','Anterior (ventral) horn','骨格筋を支配する下位運動ニューロン群が主に存在します。頸膨大では上肢筋、C8〜T1では手内在筋を含む遠位上肢筋の運動制御に関係します。内側の運動ニューロン群は軸筋、外側は四肢筋に対応する傾向があります。','前角細胞障害では弛緩性筋力低下、筋萎縮、腱反射低下、線維束性収縮などが起こりえます。上位運動ニューロン障害による痙性麻痺と区別します。'],
  dorsalHorn:['後角','Posterior (dorsal) horn','後根から入る一次感覚ニューロンの入力を受けます。侵害受容・温度覚などの処理には後角表層が重要で、脊髄視床路へ投射する二次ニューロンや介在ニューロンが関わります。','一次線維の一部は入髄後に隣接髄節へ分枝します。後角で中継した線維は前白交連を通って対側の前外側系を上行します。入髄高位と交叉高位の差は一定ではありません。'],
  intermediate:['中間灰白質','Intermediate gray matter','前角と後角の間の灰白質で、局所介在ニューロンと自律神経系の神経核を含みます。T1では中間外側核（側角）の交感神経節前ニューロンが重要です。','T1付近では側角（交感神経節前ニューロン）も重要です。'],
  ventralFuniculus:['前索','Anterior funiculus','前正中裂と前根出口の間にある白質領域です。前皮質脊髄路、前庭脊髄路、網様体脊髄路など姿勢や体幹・近位筋に関係する下行路、および一部の上行線維があります。','前正中裂そのものとは異なる領域です。'],
  lateralFuniculus:['側索','Lateral funiculus','前根・後根の間に位置する白質です。背外側部に外側皮質脊髄路、前外側部に脊髄視床路を含む前外側系、外側辺縁には脊髄小脳路などが近接します。各束の境界は個人差があります。','運動・感覚両方の経路が近接します。'],
  dorsalFuniculus:['後索','Posterior funiculus','後根入口から後正中中隔にかけての白質です。薄束は内側で下肢・体幹下部、楔状束は外側で上肢・体幹上部の識別性触覚、振動覚、意識的固有感覚を延髄まで同側で運びます。','識別性触覚、振動覚、意識的固有感覚に関与します。'],
  lCST:['外側皮質脊髄路','Lateral corticospinal tract','一次運動野などからの下行線維が放線冠・内包後脚・大脳脚・橋底部・延髄錐体を通り、延髄尾側で大部分が交叉します。脊髄では対側の側索後方寄りを下降し、前角運動回路へ投射します。','左大脳皮質由来の代表線維は錐体交叉後、右脊髄側索に位置します。損傷高位と交叉の上下によって麻痺側が異なります。青色面は多数の線維が占める束の領域、白縁の小円は選択した1本の代表位置です。'],
  aCST:['前皮質脊髄路','Anterior corticospinal tract','錐体交叉で交叉しない一部の線維が前索を下降し、髄節レベルで交叉・両側投射するものがあります。','外側皮質脊髄路と混同しないでください。'],
  gracilis:['薄束','Fasciculus gracilis','後索の内側を上行し、主として下肢・体幹下部からの識別性触覚・振動覚・意識的固有感覚を延髄の薄束核へ運びます。脊髄内では交叉せず、薄束核で中継した後、内側毛帯へ進む線維が交叉します。','延髄の薄束核に達します。'],
  cuneatus:['楔状束','Fasciculus cuneatus','上位胸髄以上で後索の外側に位置し、主として上肢・体幹上部の識別性触覚・振動覚・意識的固有感覚を延髄の楔状束核へ運びます。後索内では同側を上行します。','延髄の楔状束核に達します。'],
  anterolateral:['前外側系（脊髄毛帯領域）','Anterolateral system / spinal lemniscus','痛覚・温度覚などの感覚情報に関わる前外側系です。一次求心線維は後角でシナプスし、二次線維は前白交連を通って交叉し、対側を上行します。入髄から交叉までの髄節差は一定ではありません。PAM50のこのマスクには脊髄視床路以外の線維も含まれます。','脊髄視床路単独の正確な境界を示したものではありません。'],
  spinocerebellar:['前脊髄小脳路','Ventral spinocerebellar tract','脊髄内の運動関連情報を小脳へ伝える上行系。小脳への経路途中で交叉を伴います。','PAM50の領域は前脊髄小脳路であり、後脊髄小脳路を代表しません。'],
  representativeFiber:['代表皮質脊髄線維（横断位置・模式）','Representative corticospinal fiber cross-section','選択した3D皮質脊髄路の中心線がこの横断面を通過する位置を、一本の代表線維の切断面として表したものです。','青いPAM50領域は多数の線維束が占める領域で、この小円はその中の一例です。GLBとPAM50は厳密に登録されていないため位置対応は模式的です。'],
  centralCanal:['中心管','Central canal','灰白交連付近の中央に位置する、脳室系に連なる細い管です。','成人では狭小化・閉塞する場合があります。ここは位置マーカーです。'],
  anteriorFissure:['前正中裂','Anterior median fissure','脊髄前面の正中にある比較的深い裂溝です。','前索とは異なる解剖学的構造です。裂の幅と深さは模式的に示しています。'],
  posteriorSulcus:['後正中溝','Posterior median sulcus','脊髄後面の正中にある浅い溝で、後正中中隔に連続します。','前正中裂と深さが異なります。'],
  grayCommissure:['灰白交連','Gray commissure','左右の脊髄灰白質を中央で連絡します。','中心管はこの付近に存在します。'],
  alphaMotorNeuron:['α運動ニューロン','Alpha motor neuron','前角の運動ニューロン。軸索は前根を通り骨格筋の錘外筋線維を支配します。','障害では筋力低下・筋萎縮・線維束性収縮など下位運動ニューロン徴候がみられます。'],
  cstCollateral:['皮質脊髄路の側枝（模式）','Corticospinal collateral (schematic)','外側皮質脊髄路から灰白質内の運動関連回路に向かう側枝です。','側枝の細部はPAM50のマスクから直接同定されたものではありません。'],
  synapseDirect:['皮質運動ニューロンの直接連絡','Direct corticomotoneuronal connection','皮質脊髄路の一部の軸索がα運動ニューロンの樹状突起や細胞体に直接シナプスを形成します。','霊長類の手指の巧緻運動に重要な結合。すべての皮質脊髄線維がこの形式ではありません。'],
  ventralRootAxon:['α運動ニューロンの軸索・前根','Alpha motoneuron axon / ventral root','α運動ニューロンの単一軸索が前根を通って脊髄外へ出ます。','前根と末梢運動神経は連続する同一ニューロンの軸索を含みます。'],
  peripheralMotorAxon:['末梢運動神経の軸索','Peripheral motor axon','前根から出たα運動ニューロンの軸索は脊髄神経・前枝を介して末梢神経内を走り、筋へ到達します。','図では全経路を簡略化し、特定の末梢神経名や筋支配高位を断定しません。'],
  neuromuscularJunction:['神経筋接合部','Neuromuscular junction','α運動ニューロンの軸索終末が筋線維の運動終板にアセチルコリンを放出する部位です。','脊髄内の皮質脊髄路―α運動ニューロン間シナプスとは異なる接合部です。'],
  muscleFiber:['骨格筋線維（模式）','Skeletal muscle fiber · schematic','運動単位に属する錘外筋線維を表す教育用模式図です。','実際の手内在筋がT1脊髄直近に存在するという意味ではありません。']
 };
 const OPTIONS={lCST:true,aCST:false,gracilis:false,cuneatus:false,anterolateral:false,spinocerebellar:false};
 const settings={...OPTIONS};
 // The terminal T1 motor-circuit layer is a schematic cellular teaching overlay,
 // NOT a synapse segmentation from PAM50. It is enabled only in Mode 2.
 let circuitMode='off';
 let cstOriginSide='left'; // origin hemisphere (crosses at caudal medulla)
 let activeStudyTracks=new Set();
 let focusUnilateralCST=false; // only in Mode 2 selected-tract view
 function setMode2CSTFocus(active){focusUnilateralCST=!!active;}
 function setStudyTracks(ids){activeStudyTracks=new Set(ids||[]);}
 // Display convention: axial viewed from inferior, image-left is patient's RIGHT.
 // Here 'left'/'right' variables below describe the IMAGE side, not patient side.
 const CIRCUIT_MODES=['off','direct'];
 let lastFiberMarkers={};
 function setCircuitMode(value){circuitMode=CIRCUIT_MODES.includes(value)?value:'off';}
 function getCircuitMode(){return circuitMode;}
 function setCSTOriginSide(side){cstOriginSide=['left','right','both'].includes(side)?side:'both';}
 function setTractOptions(changes){
   for(const k of Object.keys(OPTIONS)) if(k in changes) settings[k]=!!changes[k];
 }
 function getSectionAt(progress){
   const p=Math.max(0,Math.min(1,Number(progress)||0));
   const idx=Math.max(0,Math.min(8,Math.round(p*8)));
   return {segment:segments[idx],index:idx,progress:p,mode:'PAM50-derived representative slice'};
 }
 const entry=(key)=>{const t=terms[key];return t?{ja:t[0],en:t[1],description:t[2],clinical:t[3],color:colors[key]||'#b9d9e7',region:key}:null;};
 function softenLegacyOutline(vertices){
   // The original extraction had uneven vertex spacing. A bounded low-pass
   // on equally-spaced boundary samples removes short stair steps without
   // replacing the cord by an ellipse or distorting its A/P:L/R proportions.
   const ends=[0];
   for(let i=0;i<vertices.length;i++){
     const a=vertices[i],b=vertices[(i+1)%vertices.length];
     ends.push(ends[i]+Math.hypot(b[0]-a[0],b[1]-a[1]));
   }
   const len=ends[ends.length-1],n=Math.max(8,Math.round(len/4));
   if(len<10)return vertices;
   let e=0;
   const p=Array.from({length:n},(_,i)=>{
     const d=i*len/n;
     while(ends[e+1]<d)e++;
     const a=vertices[e],b=vertices[(e+1)%vertices.length],t=(d-ends[e])/(ends[e+1]-ends[e]);
     return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
   });
   const w=[1,4,7,10,7,4,1];
   return p.map(([x,y],i)=>{
     let u=0,v=0;
     for(let j=0;j<w.length;j++){const [a,b]=p[(i+j-3+n)%n];u+=a*w[j];v+=b*w[j];}
     u=u/34-x;v=v/34-y;
     const k=Math.min(1,2.5/Math.max(.001,Math.hypot(u,v)));
     return [x+u*k,y+v*k];
   });
 }
 function toPath(polygons,round=false,silhouette=false){
   const path=new Path2D();
   for(const sourcePoly of polygons||[]){
     if(sourcePoly.length<3)continue;
     const poly=round&&silhouette?softenLegacyOutline(sourcePoly):sourcePoly;
     if(!round){
       path.moveTo(...poly[0]);for(let i=1;i<poly.length;i++)path.lineTo(...poly[i]);
     }else if(silhouette){
       // Smooth tangent through each sampled anchor rather than laying an
       // ellipse over the atlas, or retaining straight runs between corners.
       // Cap tangent length by the shortest neighboring edge to avoid ringing
       // where the simplified (especially interpolated) contour is sparse.
       const n=poly.length;
       const tangents=poly.map((a,i)=>{
         const b=poly[(i+n-1)%n],c=poly[(i+1)%n];
         const max=.38*Math.min(Math.hypot(a[0]-b[0],a[1]-b[1]),Math.hypot(c[0]-a[0],c[1]-a[1]),26);
         const dx=c[0]-b[0],dy=c[1]-b[1],m=Math.max(.01,Math.hypot(dx,dy));
         return [max*dx/m,max*dy/m];
       });
       path.moveTo(...poly[0]);
       for(let i=0;i<n;i++){
         const j=(i+1)%n,a=poly[i],b=poly[j],u=tangents[i],v=tangents[j];
         path.bezierCurveTo(a[0]+u[0],a[1]+u[1],b[0]-v[0],b[1]-v[1],...b);
       }
     }else{
       // Round polygon corners locally without stretching the atlas. Preserve
       // intersections and thin regions by trimming only a fraction of an edge.
       const n=poly.length;
       const toward=(a,b)=>{const f=Math.min(.25,2.5/Math.max(.01,Math.hypot(b[0]-a[0],b[1]-a[1])));
         return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f];};
       path.moveTo(...toward(poly[n-1],poly[0]));
       for(let i=0;i<n;i++){
         const a=poly[i],before=toward(a,poly[(i+n-1)%n]),after=toward(a,poly[(i+1)%n]);
         path.lineTo(...before);path.quadraticCurveTo(a[0],a[1],...after);
       }
     }
     path.closePath();
   }
   return path;
 }
 const cache=new Map(),boundsCache=new Map();
 function boundsOfCord(level,study=false){
   const id=level+'/'+study;
   if(boundsCache.has(id))return boundsCache.get(id);
   const points=(dataFor(study)?.[level]?.cord||[]).flat();
   if(!points.length)return {top:125,bottom:238,left:116,right:314};
   const box={top:Math.min(...points.map(p=>p[1])),bottom:Math.max(...points.map(p=>p[1])),
     left:Math.min(...points.map(p=>p[0])),right:Math.max(...points.map(p=>p[0]))};
   boundsCache.set(id,box);return box;
 }
 const canalCache=new Map();
 function canalPosition(level,study){
   if(!study)return 160;
   if(canalCache.has(level))return canalCache.get(level);
   const intervals=[];
   for(const poly of dataFor(true)?.[level]?.gm||[]){
     const crossings=[];
     for(let i=0;i<poly.length;i++){
       const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%poly.length];
       if((ax<=215)===(bx<=215))continue;
       crossings.push(ay+(by-ay)*(215-ax)/(bx-ax));
     }
     crossings.sort((a,b)=>a-b);
     for(let i=0;i+1<crossings.length;i+=2)if(crossings[i+1]-crossings[i]>=1.5)intervals.push((crossings[i]+crossings[i+1])/2);
   }
   intervals.sort((a,b)=>Math.abs(a-160)-Math.abs(b-160));
   const cy=intervals[0]??160;
   canalCache.set(level,cy);
   return cy;
 }
 const midlineCache=new Map();
 function anteriorLandmark(level,b){
   if(midlineCache.has(level))return midlineCache.get(level);
   const x=215;
   let y=Infinity;
   for(const poly of dataFor(true)?.[level]?.cord||[]){
     for(let i=0;i<poly.length;i++){
       const [ax,ay]=poly[i],[bx,by]=poly[(i+1)%poly.length];
       if(x<Math.min(ax,bx)||x>Math.max(ax,bx))continue;
       y=Math.min(y,ax===bx?Math.min(ay,by):ay+(by-ay)*(x-ax)/(bx-ax));
     }
   }
   const top=Number.isFinite(y)?y:b.top;
   // PAM50 does not resolve the fissure depth. This surface-open notch is a
   // teaching landmark, not a segmentation; it stops short of the commissure.
   const bottom=top+Math.min(24,(canalPosition(level,true)-top)*.46);
   const mark={x,top,bottom,width:5};
   midlineCache.set(level,mark);
   return mark;
 }
 function paintAnteriorLandmark(ctx,mark){
   const {x,top,bottom,width}=mark,depth=bottom-top;
   ctx.fillStyle='#131d2a'; // Same canvas backdrop as the section renderer.
   ctx.beginPath();ctx.moveTo(x-width,top-5);
   ctx.bezierCurveTo(x-width,top+1,x-2.9,top+depth*.65,x,bottom);
   ctx.bezierCurveTo(x+2.9,top+depth*.65,x+width,top+1,x+width,top-5);
   ctx.closePath();ctx.fill();
 }
 // Some source masks straddle the midline as one connected polygon.
 // Split their geometry at the sagittal plane (not by polygon centroid),
 // so unilateral fill, hatching and hit-testing always use the same side.
 function clipAxialHalf(poly,side){
   if(side==='both'||poly.length<3)return poly;
   const mid=215,inside=p=>side==='left'?p[0]<=mid:p[0]>=mid;
   const result=[];
   let prev=poly.at(-1),prevIn=inside(prev);
   for(const cur of poly){
     const curIn=inside(cur);
     if(curIn!==prevIn){
       const t=(mid-prev[0])/(cur[0]-prev[0]);
       result.push([mid,prev[1]+t*(cur[1]-prev[1])]);
     }
     if(curIn)result.push(cur);
     prev=cur;prevIn=curIn;
   }
   return result;
 }
 function getPath(level,key,round=false,side='both'){
   const id=level+'/'+key+(round?'/round':'')+'/'+side;
   if(!cache.has(id)){
     const polygons=(dataFor(round)?.[level]?.[key]||[]).map(poly=>clipAxialHalf(poly,side));
     cache.set(id,toPath(polygons,round&&!root.SpinePAM50StudyContours, key==='cord'));
   }
   return cache.get(id);
 }
 const TRACTS=Object.keys(OPTIONS);
 const WHITE=['ventralFuniculus','lateralFuniculus','dorsalFuniculus'];
 const GRAY=['intermediate','dorsalHorn','ventralHorn'];
 const anatomyLegendCache=new Map();
 function getAnatomyLegend(level){
   if(anatomyLegendCache.has(level))return anatomyLegendCache.get(level);
   const actual=!!root.SpinePAM50StudyContours?.segments?.[level];
   const intermediate=!!level?.includes('-');
   const interpolated=intermediate&&!actual;
   const legend={tissues:[...WHITE,...GRAY,'centralCanal','anteriorFissure','posteriorSulcus'].map(entry),
      tracts:TRACTS.filter(k=>available(level,k,true)).map(entry), interpolated,
      anatomySource:interpolated?'PAM50由来の代表断面間の補間':actual&&intermediate?'PAM50テンプレート参照断面（髄節中点間）':'PAM50由来の髄節代表断面'};
   if(data?.[level])anatomyLegendCache.set(level,legend);
   return legend;
 }
 function tractSide(key){
   if(cstOriginSide==='both')return 'both';
   // getPath uses IMAGE sides; a crossed tract from body-left belongs to
   // body-right / image-left, so the image key equals its selected origin.
   if(key==='lCST'&&focusUnilateralCST)return cstOriginSide;
   if(key==='anterolateral'&&activeStudyTracks.has('Spinothalamic tract'))return cstOriginSide;
   if(key==='spinocerebellar'&&activeStudyTracks.has('Ventral spinocerebellar tract'))return cstOriginSide;
   if((key==='aCST'&&activeStudyTracks.has('Anterior corticospinal tract'))||
      ((key==='gracilis'||key==='cuneatus')&&activeStudyTracks.has('Dorsal column–medial lemniscus pathway')))
     return cstOriginSide==='left'?'right':'left';
   return 'both';
 }
 const whiteClipCache=new Map();
 function getWhiteClip(level){
   if(!whiteClipCache.has(level)){
     const p=new Path2D(getPath(level,'cord',true));
     p.addPath(getPath(level,'gm',true));
     whiteClipCache.set(level,p);
   }
   return whiteClipCache.get(level);
 }
 // Path2D hit coordinates are in the local atlas space, irrespective of DPR
 // and the preview's auto-fit/pan transform.
 function localContains(ctx,path,x,y){
   ctx.save();ctx.resetTransform();
   const hit=ctx.isPointInPath(path,x,y);
   ctx.restore();return hit;
 }
 function available(level,key,study=false){return !!dataFor(study)?.[level]?.[key]?.length;}
 // T1 reference geometry (430 x 318 coordinates):
 // In T1: lateral CST ~ (284,185), intermediate gray ~ (249,165), ventral horn ~ (252,150).
 // Representative circuit shifted from C8 to T1; neuron placement remains SCHEMATIC.
 // Synaptic locations, neuronal shapes and ventral root extension are SCHEMATIC.
 const CIRCUIT={cst:[294,187],alpha:[258,140],directSynapse:[265,151],
   rootExit:[323,111],peripheral:[364,103],nmj:[380,91],muscle:[392,83]};
 const CIRCUIT_COLORS={cst:'#13BAFF',alpha:'#ed70b1',synapse:'#ffe37b',muscle:'#dba68d'};
 function drawCurve(ctx,points,color,width=3,dash=[]){
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.setLineDash(dash);
   ctx.beginPath();ctx.moveTo(points[0][0],points[0][1]);
   // Smooth quadratic interpolation between ANATOMY-CHECKED anchors.
   for(let i=1;i<points.length-1;i++){
     ctx.quadraticCurveTo(points[i][0],points[i][1],
       (points[i][0]+points[i+1][0])/2,(points[i][1]+points[i+1][1])/2);
   }
   ctx.lineTo(...points[points.length-1]);ctx.stroke();ctx.setLineDash([]);
 }
 function soma(ctx,x,y,color,r=6){
   ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
   ctx.lineWidth=1.5;ctx.strokeStyle='#122337';ctx.stroke();
   ctx.beginPath();ctx.arc(x-1,y-1,2,0,Math.PI*2);ctx.fillStyle='#352b4b';ctx.fill();
 }
 function terminal(ctx,x,y){
   ctx.beginPath();ctx.arc(x,y,3,0,Math.PI*2);ctx.fillStyle='#ffffff';ctx.fill();
   ctx.strokeStyle='#293952';ctx.lineWidth=.9;ctx.stroke();
 }
 // The PAM50 mask is a tract TERRITORY, not a single axon. The exemplar
 // 3D spline is sampled at the very same 3D guide height by scene.js.
 // With no measured GLB-to-PAM50 registration, map its relative transverse
 // change to a small offset around the corresponding PAM50 region centroid.
 // Always constrain the small marker to the anatomical lCST polygon.
 function representativeFiberMarkers(ctx,segment,hits,study=false,markersOnly=false){
   const all=dataFor(study)?.[segment]?.lCST||[];
   const result={};
   for(const hit of hits||[]){
     if(hit.id!=='Corticospinal tract'||!Number.isFinite(hit.u)||!Number.isFinite(hit.v))continue;
     // Left M1 -> right spinal CST -> image LEFT (radiological orientation).
     const targetSide=hit.side==='left'?'left':'right';
     const poly=all.filter(p=>p.length>=3).find(p=>{
       const x=p.reduce((v,q)=>v+q[0],0)/p.length;
       return targetSide==='right'?x>215:x<215;
     });
     if(!poly)continue;
     const cx=poly.reduce((v,q)=>v+q[0],0)/poly.length;
     const cy=poly.reduce((v,q)=>v+q[1],0)/poly.length;
     const displacementX=Math.max(-5,Math.min(5,(Math.abs(hit.u)-.53)*22));
     const displacementY=Math.max(-5,Math.min(5,(hit.v+.22)*20));
     const candidateX=cx+(targetSide==='right'?displacementX:-displacementX);
     const candidateY=cy-displacementY;
     const shape=toPath([poly]);
     const gray=study?getPath(segment,'gm',true):null, cord=study?getPath(segment,'cord',true):null;
     const valid=(x,y)=>localContains(ctx,shape,x,y)&&(!gray||!localContains(ctx,gray,x,y))&&(!cord||localContains(ctx,cord,x,y));
     let x=candidateX,y=candidateY;
     if(!valid(x,y)){
       x=cx;y=cy;
       if(!valid(x,y)){
         let point=null;
         for(let r=1;r<=12&&!point;r++)for(let a=0;a<8&&!point;a++){
           const tx=cx+Math.cos(a*Math.PI/4)*r,ty=cy+Math.sin(a*Math.PI/4)*r;
           if(valid(tx,ty))point=[tx,ty];
         }
         if(!point)continue;
         [x,y]=point;
       }
     }
     result[targetSide]=[x,y];
     if(markersOnly)continue;
     // white ring = exemplar 3D axon; blue region underneath = whole tract mask
     ctx.save();ctx.lineWidth=2;ctx.strokeStyle='#ffffff';ctx.fillStyle='#13BAFF';
     ctx.beginPath();ctx.arc(x,y,4.25,0,2*Math.PI);ctx.fill();ctx.stroke();
     ctx.restore();
   }
   return result;
 }
 const studyCorrespondence={
   'Anterior corticospinal tract':{key:()=> 'aCST',crossed:false},
   'Dorsal column–medial lemniscus pathway':{key:h=>Math.abs(h.u)<.28?'gracilis':'cuneatus',crossed:false},
   'Spinothalamic tract':{key:()=> 'anterolateral',crossed:true},
   'Ventral spinocerebellar tract':{key:()=> 'spinocerebellar',crossed:true},
   'Dorsal spinocerebellar tract':{key:()=> 'lateralFuniculus',crossed:false,posterolateral:true}
 };
 // Qualitative 3D-to-2D anatomical correspondence. We do not force a point
 // into an unrelated tissue or across midline, and never claim registration.
 function studyRouteSections(ctx,seg,hits,bounds,cy){
   const out=[];
   for(const hit of hits||[]){
     const model=studyCorrespondence[hit.id];
     if(!model||!Number.isFinite(hit.u)||!Number.isFinite(hit.v))continue;
     const key=model.key(hit),side=(hit.side==='left')!==model.crossed?'right':'left';
     if((side==='right')!==(hit.u>0)||!available(seg,key,true)||(!model.posterolateral&&!settings[key]))continue;
     const x0=215+hit.u*(side==='right'?bounds.right-215:215-bounds.left);
     const y0=cy-hit.v*(hit.v>0?cy-bounds.top:bounds.bottom-cy);
     const path=getPath(seg,key,true,side),cord=getPath(seg,'cord',true),gm=getPath(seg,'gm',true);
     const valid=(x,y)=>(side==='right'?x>215:x<215)&&localContains(ctx,path,x,y)&&
       localContains(ctx,cord,x,y)&&!localContains(ctx,gm,x,y)&&
       (!model.posterolateral||(y>cy&&Math.abs(x-215)>.55*(side==='right'?bounds.right-215:215-bounds.left)&&
          !localContains(ctx,cord,x+(side==='right'?1:-1)*.20*(side==='right'?bounds.right-215:215-bounds.left),y)));
     let spot=valid(x0,y0)?[x0,y0]:null;
     // Match the named atlas territory within the same region. If no nearby
     // valid location exists, keep the territory and omit the point.
     for(let r=2;r<=28&&!spot;r+=2)for(let i=0;i<20&&!spot;i++){
       const a=i*Math.PI/10,x=x0+Math.cos(a)*r,y=y0+Math.sin(a)*r;
       if(valid(x,y))spot=[x,y];
     }
     if(!spot)continue;
     const [x,y]=spot;
     const rec=entry(key);
     const travel=side==='right'?'左':'右';
     const marker={x,y,routeId:hit.id,ja:travel+(model.posterolateral?'後脊髄小脳路・側索背外側表層':rec.ja)+'（代表位置）',
       en:(model.posterolateral?'Dorsal spinocerebellar tract · dorsolateral periphery':rec.en)+' · teaching position',
       color:hit.color||rec.color,region:key,
       description:'同期した3Dの代表経路を、断面の同じ側・対応する白質領域で示します。座標登録された線維位置や束の境界ではありません。',
       ...(model.posterolateral?{source:'https://pubmed.ncbi.nlm.nih.gov/6220851/'}:{})};
     out.push(marker);
     ctx.save();ctx.lineWidth=1.45;ctx.strokeStyle='#fff';ctx.fillStyle=marker.color;
     ctx.beginPath();ctx.arc(x,y,3.5,0,Math.PI*2);ctx.fill();ctx.stroke();ctx.restore();
   }
   return out;
 }
 function drawRegionalDescending(ctx,seg){
   const a=root.Mode2SecondaryDescending;
   if(!a||!a.levels.includes(seg))return [];
   const sides=cstOriginSide==='both'?['left','right']:[cstOriginSide], out=[];
   for(const id of [a.ids.uc,a.ids.lv,a.ids.mv,a.ids.rs]){
     if(!activeStudyTracks.has(id))continue;
     const meta=root.Mode2Pathways?.PATHWAYS.find(x=>x.id===id);
     for(const origin of sides)for(const p of a.at(id,origin,seg)){
       const marker={x:p.x,y:p.y,routeId:id,ja:(origin==='left'?'左':'右')+meta?.ja+'（分布の目安）',
         en:meta?.en,color:meta?.color||'#fff',description:p.note,region:p.region,source:p.source};
       out.push(marker);
       ctx.save();ctx.lineWidth=1.7;ctx.strokeStyle=marker.color;
       ctx.beginPath();ctx.arc(p.x,p.y,5,0,Math.PI*2);ctx.stroke();ctx.restore();
     }
   }
   return out;
 }
 // Direct corticomotoneuronal (CM) example at T1 only.
 // Histological axons and individual synapses are NOT resolved in PAM50:
 // soma, collateral, ventral root, peripheral axon and motor endplate are schematic.
 // All elements belong to ONE selected CST exemplar and its postsynaptic alpha MN.
 function renderC8MotorCircuitSide(ctx,targetSide,fiberPoint){
   if(circuitMode==='off')return;
   ctx.save();
   // Work in right-image-side coordinates, then mirror for the image-left side.
   if(targetSide==='left'){ctx.translate(430,0);ctx.scale(-1,1);}
   ctx.translate(-8,5);
   ctx.lineCap='round';ctx.lineJoin='round';
   const start=fiberPoint ? [targetSide==='left'?430-fiberPoint[0]+8:fiberPoint[0]+8,fiberPoint[1]-5] : [294,187];
   // One CST collateral reaches one alpha MN dendrite: no intermediate neuron.
   const branch=[start,[284,182],[275,166],[265,151]];
   drawCurve(ctx,branch,'#142238',6.0);
   drawCurve(ctx,branch,CIRCUIT_COLORS.cst,3.5);
   // A synapse onto an alpha MN dendrite, rather than an invented direct
   // corticospinal-peripheral-nerve junction.
   drawCurve(ctx,[[258,140],[261,145],[265,151]],CIRCUIT_COLORS.alpha,2.5);
   drawCurve(ctx,[[258,140],[246,134]],CIRCUIT_COLORS.alpha,1.4);
   drawCurve(ctx,[[258,140],[250,126]],CIRCUIT_COLORS.alpha,1.4);
   drawCurve(ctx,[[258,140],[266,127]],CIRCUIT_COLORS.alpha,1.4);
   soma(ctx,258,140,CIRCUIT_COLORS.alpha,6.5);
   terminal(ctx,265,151);
   // Same alpha MN axon exits anterolaterally in a ventral rootlet,
   // continues in a peripheral motor nerve and reaches a muscle endplate.
   const motorAxon=[[264,139],[280,132],[300,121],[323,111],[342,107],[362,102],[379,91]];
   drawCurve(ctx,motorAxon,'#172637',6.2);
   drawCurve(ctx,motorAxon,CIRCUIT_COLORS.alpha,3.1);
   // The motor end plate is spatially far from the cord in the real body.
   // Small extracord muscle icon here is a deliberately NOT-TO-SCALE inset.
   ctx.save();
   ctx.translate(394,83);ctx.rotate(-.27);
   ctx.beginPath();ctx.ellipse(0,0,16,7.5,0,0,Math.PI*2);
   ctx.fillStyle='rgba(221,162,137,.91)';ctx.fill();
   ctx.strokeStyle='#ffe4cb';ctx.lineWidth=1.1;ctx.stroke();
   ctx.strokeStyle='rgba(255,231,218,.58)';ctx.lineWidth=.7;
   for(const xx of [-9,-3,3,9]){ctx.beginPath();ctx.moveTo(xx,-5);ctx.lineTo(xx,5);ctx.stroke();}
   ctx.restore();
   ctx.beginPath();ctx.arc(379,91,3.8,0,Math.PI*2);
   ctx.fillStyle=CIRCUIT_COLORS.synapse;ctx.fill();
   ctx.strokeStyle='#604b33';ctx.lineWidth=1.1;ctx.stroke();
   ctx.restore();
 }
 function renderC8MotorCircuit(ctx,markers){
   if(circuitMode==='off')return;
   if(cstOriginSide==='left'||cstOriginSide==='both')renderC8MotorCircuitSide(ctx,'left',markers?.left);
   if(cstOriginSide==='right'||cstOriginSide==='both')renderC8MotorCircuitSide(ctx,'right',markers?.right);
 }
 function circuitHitOnRight(x,y){
   if(circuitMode==='off')return null;
   const near=(p,r)=>Math.hypot(x-p[0],y-p[1])<=r;
   if(near([265,151],5.4))return entry('synapseDirect');
   if(near([258,140],10))return entry('alphaMotorNeuron');
   if(near([379,91],8.5))return entry('neuromuscularJunction');
   if(near([394,83],14))return entry('muscleFiber');
   if(x>337&&x<378&&Math.abs(y-(108-(x-337)*.36))<12)return entry('peripheralMotorAxon');
   if(x>290&&x<341&&y>99&&y<139)return entry('ventralRootAxon');
   if(near([284,181],10))return entry('cstCollateral');
   return null;
 }
 function circuitHit(x,y){
   if(circuitMode==='off')return null;
   if(cstOriginSide==='right'||cstOriginSide==='both'){
     const h=circuitHitOnRight(x+8,y-5);if(h)return h;
   }
   if(cstOriginSide==='left'||cstOriginSide==='both')return circuitHitOnRight(430-x+8,y-5);
   return null;
 }
 const tractCutouts=new WeakMap();
 function outsideMask(path){
   if(!tractCutouts.has(path)){
     const inv=new Path2D();
     inv.rect(-20,-20,470,360);
     inv.addPath(path);
     tractCutouts.set(path,inv);
   }
   return tractCutouts.get(path);
 }
 let overlapHatch=null;
 function drawStudyTracts(ctx,active){
   if(active.length>1&&!overlapHatch){
     overlapHatch=new Path2D();
     for(let t=-190;t<395;t+=3.9){overlapHatch.moveTo(t,62);overlapHatch.lineTo(t+200,262);}
   }
   // Exclusive colors, then a distinct, non-additive hatch where multiple
   // atlas masks apply. Never let paint order imply anatomical ownership.
   for(const {key,path} of active){
     ctx.save();
     for(const other of active)if(other.key!==key)ctx.clip(outsideMask(other.path),'evenodd');
     ctx.fillStyle=colors[key];ctx.fill(path);
     ctx.restore();
   }
   for(let i=0;i<active.length;i++)for(let j=i+1;j<active.length;j++){
     ctx.save();ctx.clip(active[i].path);ctx.clip(active[j].path);
     ctx.fillStyle='#ddd7e8';ctx.fillRect(75,62,280,200);
     ctx.lineWidth=1.1;ctx.strokeStyle='#665675';ctx.stroke(overlapHatch);
     ctx.restore();
   }
 }
 function renderCanvas(ctx,width,height,progress,explicitSegment,options={}){
   const selected=getSectionAt(progress);
   const seg=data?.[explicitSegment]?explicitSegment:selected.segment;
   const section=seg===selected.segment?selected:{...selected,segment:seg,index:segments.indexOf(seg),interpolated:seg.includes('-')};
   const study=!!options.study;
   const b=boundsOfCord(seg,study);
   // One field for the largest sampled cervical contour, with fixed framing.
   // The T1 circuit is an independent inset, so reaching T1 does not shrink
   // the anatomical section. Fall back to the full illustration on short panes.
   const t1Active=seg==='T1'&&circuitMode!=='off'&&!options.frame;
   // Bounds across all 17 contours with room for smoothing and A/P/R/L.
   const frame=root.SpinePAM50StudyContours?{left:92,right:338,top:74,bottom:246}:{left:98,right:340,top:87,bottom:247};
   const fit=(l,r,t,b,padX,padY)=>Math.min(Math.max(1,width-padX)/(r-l),Math.max(1,height-padY)/(b-t));
   const compactScale=fit(frame.left,frame.right,frame.top,frame.bottom,36,34);
   const openTop=(height-(frame.bottom-frame.top)*compactScale)/2;
   const insetWidth=Math.min(218,width*.56,(openTop-33)*2.33);
   const insetT1=study&&t1Active&&insetWidth>=104;
   const compact=study&&(!t1Active||insetT1);
   const left=compact?frame.left:study?18:0,right=compact?frame.right:study?412:430;
   const top=compact?frame.top:study?62:0,bottom=compact?frame.bottom:study?258:318;
   const frameOpts=options.frame;
   const scale=frameOpts?frameOpts.displayWidth/Math.max(1,b.right-b.left):compact?compactScale:fit(left,right,top,bottom,study?36:4,study?34:4);
   const offsetX=frameOpts?frameOpts.cx-(b.left+b.right)*scale/2:width/2-(left+right)*scale/2;
   const scaleY=frameOpts?.displayHeight?frameOpts.displayHeight/Math.max(1,b.bottom-b.top):scale;
   const offsetY=frameOpts?frameOpts.cy-(b.top+b.bottom)*scaleY/2:height/2-(top+bottom)*scale/2;
   const path=(key)=>getPath(seg,key,study);
   const view={section,offsetX,offsetY,scale,scaleY,screenOutline:frameOpts?.outline||null,cx:215,cy:canalPosition(seg,study),source:'PAM50',spinal:true,study};
   if(!data?.[seg]){
     ctx.fillStyle='#f0baa1';ctx.font='12px system-ui';ctx.fillText('PAM50断面データを読み込めません',12,height/2);
     return view;
   }
   if(study)view.anatomyLegend=getAnatomyLegend(seg);
   ctx.save();
   if(view.screenOutline){
     ctx.fillStyle=colors.cord;ctx.fill(view.screenOutline);ctx.clip(view.screenOutline);
   }
   ctx.translate(offsetX,offsetY);ctx.scale(scale,scaleY);
   ctx.lineJoin='round';ctx.lineCap='round';
   ctx.fillStyle=colors.cord;
   ctx.fill(path('cord'));
   if(!study){ctx.strokeStyle='#798fa8';ctx.lineWidth=1.5;ctx.stroke(path('cord'));}
   ctx.save();ctx.clip(path('cord'));
   // Funiculi = teaching compartment zones inferred from the PAM50 grouped soft masks.
   for(const key of WHITE){
     ctx.globalAlpha=.70;ctx.fillStyle=colors[key];ctx.fill(path(key));
   }
   ctx.globalAlpha=1;
   ctx.fillStyle=colors.gm;ctx.fill(path('gm'));
   if(study){ctx.save();ctx.clip(path('gm'));}
   for(const key of GRAY){
     ctx.fillStyle=colors[key];ctx.fill(path(key));
   }
   if(study){ctx.restore();ctx.save();ctx.clip(getWhiteClip(seg),'evenodd');}
   const active=TRACTS.filter(key=>settings[key]&&available(seg,key,study))
     .map(key=>({key,path:getPath(seg,key,study,tractSide(key))}));
   if(study){
     ctx.save();if(options.uniformMarkers)ctx.globalAlpha=.32;drawStudyTracts(ctx,active);ctx.restore();
   }
   else for(const {key,path:tract} of active){
     ctx.globalAlpha=.83;ctx.fillStyle=colors[key];ctx.fill(tract);
     ctx.globalAlpha=1;ctx.lineWidth=1.1;ctx.strokeStyle='#20374f';ctx.stroke(tract);
   }
   if(study)ctx.restore();
   if(study){
     view.anteriorLandmark=anteriorLandmark(seg,b);
     paintAnteriorLandmark(ctx,view.anteriorLandmark);
   }
   ctx.restore();
   // Keep the posterior sulcus distinct: it is shallower than the anterior fissure.
   ctx.lineCap='round';ctx.strokeStyle=colors.anteriorFissure;
   if(!study){ctx.lineWidth=1.6;ctx.beginPath();ctx.moveTo(215,b.top+1);ctx.lineTo(215,b.top+13);ctx.stroke();}
   ctx.setLineDash([2,2]);ctx.lineWidth=1;
   ctx.beginPath();ctx.moveTo(215,b.bottom-1);ctx.lineTo(215,b.bottom-8);ctx.stroke();ctx.setLineDash([]);
   const markers=representativeFiberMarkers(ctx,seg,options.fiberHits,study,options.uniformMarkers);
   lastFiberMarkers=(options.fiberHits!==undefined)?markers:lastFiberMarkers;
   view.fiberMarkers=markers;
   view.studyRouteSections=study&&!options.uniformMarkers?[...studyRouteSections(ctx,seg,options.fiberHits,b,view.cy),...drawRegionalDescending(ctx,seg)]:[];
   if(t1Active&&!insetT1)renderC8MotorCircuit(ctx,markers);
   ctx.beginPath();ctx.arc(215,view.cy,2.7,0,2*Math.PI);
   ctx.fillStyle=colors.centralCanal;ctx.fill();ctx.strokeStyle='#cbd9e7';ctx.lineWidth=.8;ctx.stroke();
   if(!study){
     ctx.fillStyle='#b7cde0';ctx.textAlign='center';ctx.font='12px system-ui';
     ctx.fillText('前方',215,19);ctx.fillText('後方',215,305);
     ctx.font='bold 17px system-ui';ctx.fillStyle='#f0f8ff';
     ctx.fillText('R',40,162);ctx.fillText('L',390,162);
   }
   ctx.restore();
   if(insetT1){
     const x=width-insetWidth-9,y=8,iscale=(insetWidth-10)/400,ih=22+175*iscale;
     const ix=x+5-15*iscale,iy=y+18-63*iscale;
     view.circuitInset={left:x,top:y,width:insetWidth,height:ih,offsetX:ix,offsetY:iy,scale:iscale};
     ctx.save();
     ctx.fillStyle='#131d2a';ctx.fillRect(x,y,insetWidth,ih);
     ctx.strokeStyle='#344b63';ctx.lineWidth=1;ctx.strokeRect(x+.5,y+.5,insetWidth-1,ih-1);
     ctx.fillStyle='#b7cde0';ctx.font='600 10px system-ui';ctx.textAlign='left';
     ctx.fillText('T1 運動回路（模式）',x+7,y+12);
     ctx.translate(ix,iy);ctx.scale(iscale,iscale);
     ctx.fillStyle=colors.cord;ctx.fill(path('cord'));
     ctx.fillStyle=colors.gm;ctx.fill(path('gm'));
     renderC8MotorCircuit(ctx,markers);
     ctx.restore();
   }
   if(study&&!options.hideOrientation){
     ctx.save();ctx.fillStyle='#e8f3fc';ctx.font='700 12px system-ui';ctx.textAlign='center';
     ctx.fillText('A',offsetX+215*scale,Math.max(15,offsetY+(frameOpts?b.top:top)*scale-8));
     ctx.fillText('P',offsetX+215*scale,Math.min(height-6,offsetY+(frameOpts?b.bottom:bottom)*scale+16));
     ctx.font='bold 14px system-ui';
     const y=offsetY+160*scale+4;
     ctx.fillText('R',Math.max(10,offsetX+(frameOpts?b.left:left)*scale-14),y);
     ctx.fillText('L',Math.min(width-10,offsetX+(frameOpts?b.right:right)*scale+14),y);
     if(!options.hideScale&&root.SpinePAM50StudyContours?.segments?.[seg]&&width>=330&&height>=310){
       const sx=width-19-95*scale,ex=width-19,sy=height-23;
       ctx.beginPath();ctx.moveTo(sx,sy-3);ctx.lineTo(sx,sy);ctx.lineTo(ex,sy);ctx.lineTo(ex,sy-3);
       ctx.strokeStyle='#9eb2c7';ctx.lineWidth=1;ctx.stroke();
       ctx.font='10px system-ui';ctx.fillStyle='#b7cde0';ctx.fillText('5 mm',(sx+ex)/2,sy+12);
     }
     ctx.restore();
   }
   return view;
 }
 function hitCanvas(ctx,localX,localY,view){
   if(!view?.section||!data?.[view.section.segment])return null;
   if(view.screenOutline){ctx.save();ctx.resetTransform();const inside=ctx.isPointInPath(view.screenOutline,localX,localY);ctx.restore();if(!inside)return null;}
   const seg=view.section.segment,x=(localX-view.offsetX)/view.scale,y=(localY-view.offsetY)/(view.scaleY||view.scale);
   if(!Number.isFinite(x)||!Number.isFinite(y))return null;
   // The 3D exemplar marker is independent of the lCST territory and
   // should not be captured by the adjacent collateral/synapse hit zones.
   for(const point of Object.values(view.fiberMarkers||{})){
     if(Math.hypot(x-point[0],y-point[1])<7)return entry('representativeFiber');
   }
   for(const marker of view.studyRouteSections||[])if(Math.hypot(x-marker.x,y-marker.y)<5.5)return marker;
   if(seg==='T1'){
     const i=view.circuitInset;
     if(i){
       if(localX>=i.left&&localX<=i.left+i.width&&localY>=i.top&&localY<=i.top+i.height){
         return circuitHit((localX-i.offsetX)/i.scale,(localY-i.offsetY)/i.scale);
       }
     }else{
       const hit=circuitHit(x,y);if(hit)return hit;
     }
   }
   const path=(key,side='both')=>localContains(ctx,getPath(seg,key,view.study,side),x,y);
   const b=boundsOfCord(seg,view.study);
   const mark=view.anteriorLandmark;
   if(mark){
     const depth=(y-mark.top)/(mark.bottom-mark.top);
     const touchWidth=Math.max(2.5,mark.width*(1-Math.max(0,depth)))+1;
     if(Math.abs(x-mark.x)<touchWidth&&y>=mark.top-2&&y<=mark.bottom+1)return entry('anteriorFissure');
   }else if(Math.abs(x-215)<3.3&&y>=b.top-3&&y<=b.top+14)return entry('anteriorFissure');
   if(Math.abs(x-215)<3.3&&y>=b.bottom-9&&y<=b.bottom+3)return entry('posteriorSulcus');
   if(Math.hypot(x-215,y-view.cy)<4.5)return entry('centralCanal');
   if(!path('cord')){
     return null;
   }
   const gray=path('gm');
   if(!view.study||!gray){
     const hits=TRACTS.filter(key=>settings[key]&&path(key,tractSide(key)));
     if(hits.length>1&&view.study){
       return {...entry('tractOverlap'),color:'#ddd7e8', en:hits.map(key=>entry(key).ja).join(' / '), tractRegions:hits};
     }
     if(hits.length)return entry(hits.at(-1));
   }
   if(!view.study||gray){
     for(const key of [...GRAY].reverse())if(path(key))return entry(key);
     if(gray)return entry(view.study?'gm':'grayCommissure');
   }
   for(const key of [...WHITE].reverse())if(path(key))return entry(key);
   return entry(view.study?'whiteMatter':'cord');
 }
 function svgFor(progress){
   const seg=getSectionAt(progress).segment;
   if(!data?.[seg])return '<svg viewBox="0 0 430 318"></svg>';
   let parts=[];
   for(const key of ['cord','ventralFuniculus','lateralFuniculus','dorsalFuniculus','gm','intermediate','dorsalHorn','ventralHorn',...Object.keys(OPTIONS).filter(k=>settings[k])]){
     for(const poly of data[seg][key]||[]){if(poly.length<3)continue;
       parts.push(`<polygon points="${poly.map(p=>p.join(',')).join(' ')}" fill="${colors[key]}" stroke="#536c83" stroke-width=".65"><title>${terms[key]?.[0]||key}</title></polygon>`);}
   }
   return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 318" role="img" aria-label="${seg}髄節横断面">${parts.join('')}</svg>`;
 }
 function render(container,progress){if(!container)return;container.innerHTML=svgFor(progress);return getSectionAt(progress);}
 const api={isPAM50:true,SEGMENTS:segments,colors,terms,getRegionInfo:entry,getAnatomyLegend,options:settings,setCircuitMode,getCircuitMode,setCSTOriginSide,setMode2CSTFocus,setStudyTracks,CIRCUIT,CIRCUIT_COLORS,setTractOptions,getSectionAt,renderCanvas,hitCanvas,svgFor,render};
 if(root)root.SpineAtlasSection=api;
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
})(typeof window!=='undefined'?window:globalThis);
