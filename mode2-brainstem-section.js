/* Model-native brainstem cut. Intersects existing credited GLB meshes at the
 * very same plane as the guide; neither these meshes nor this view are MRI. */
(function(root){
'use strict';
const regions=[
 [[201,202],'中脳','Midbrain','#c3a16b','間脳と橋の間の脳幹。腹側の大脳脚を皮質からの下行線維が通ります。'],
 [[312,313],'橋','Pons','#c3a16b','腹側の橋底部では、皮質脊髄路の線維が橋核や横走する橋小脳線維の間を通ります。この図では橋底と被蓋の境界は独立描画していません。'],
 [[196],'延髄','Medulla oblongata','#c3a16b','橋と頸髄の間。腹側に錐体とオリーブが位置します。'],
 [[352,353],'大脳脚底（脚底）','Crus cerebri / base of cerebral peduncle','#e5c690','中脳の腹側。皮質脊髄路などが通過する白質部分です。大脳脚全体ではなく、モデルの脚底を表示しています。'],
 [[344,345],'黒質','Substantia nigra','#a58ebc','中脳にあり、脚底の背側に隣接します。表示は既存モデルの区分です。'],
 [[354,355,356],'上小脳脚','Superior cerebellar peduncle','#6398c0','小脳から出る線維を主に含みます。正中の区画は上小脳脚の正中部のモデルです。'],
 [[24,25],'視床前核群','Anterior thalamic nuclei','#82949f','視床の前方の核群です。'],
 [[153,154],'視床髄板内核・外側後核群','Intralaminar and lateral posterior nuclei','#687f8d','既存モデルでは複数の核をひとつの区画として扱っています。'],
 [[194,195],'視床背内側核','Mediodorsal nucleus','#8ca0ad','視床の内側に位置する核です。'],
 [[290,291],'視床枕','Pulvinar','#78939f','視床の後方に位置する核群です。'],
 [[421,422],'視床腹前核','Ventral anterior nucleus','#809da4','視床前方・腹側に位置する核です。'],
 [[423,424],'視床腹外側核・背側部','Ventral laterodorsal nucleus','#879ba8','既存モデルの視床腹外側核の背側部です。'],
 [[425,426],'視床腹外側核・腹側部','Ventral lateroventral nucleus','#8aadc0','既存モデルの視床腹外側核の腹側部。小脳出力の投射候補領域で、重なりから個々の線維の終点を断定できません。'],
 [[433,434],'大脳白質','Cerebral white matter','#8ca7b9','既存モデルの大脳白質。伝導路の境界を測定したものではありません。'],
 [[173,174],'側脳室','Lateral ventricle','#32618c','大脳半球の脳室です。'],
 [[396],'第三脳室','Third ventricle','#32618c','左右の視床などの間に位置する髄液腔です。'],
 [[292,293],'赤核','Red nucleus','#ca827f','中脳被蓋にある核です。'],
 [[130,131],'下丘','Inferior colliculus','#779c8d','中脳背側にある聴覚系の構造です。'],
 [[357,358],'上丘','Superior colliculus','#789da2','中脳背側の構造。視覚刺激に対する定位などに関わります。'],
 [[327,328],'延髄錐体','Medullary pyramid','#e5c690','延髄腹側。皮質脊髄線維がここを下り、尾側で主成分が交叉します。'],
 [[235,236],'オリーブ','Olive','#c68775','錐体の外側にある隆起です。下オリーブ核の位置と関係しますが、このモデルは核の独立した輪郭ではありません。'],
 [[34],'中脳水道','Cerebral aqueduct','#32618c','第三脳室と第四脳室を連絡する髄液腔です。'],
 [[109],'第四脳室','Fourth ventricle','#32618c','橋・上部延髄の背側にある髄液腔です。'],
 [[214,215],'顔面神経核（VII）','Facial motor nucleus','#b2bce9','橋下部の運動核。核と脳幹外の神経の間を、未確認の線でつないでいません。'],
 [[222,223],'外転神経核（VI）','Abducens nucleus','#b2bce9','尾側橋の背側にある外転神経核。脳幹内を走る線維そのものではありません。'],
 [[224,225],'動眼神経核（III）','Oculomotor nucleus','#b2bce9','中脳被蓋の動眼神経核。見えているのはモデルの核の断面です。'],
 [[431,432],'前庭神経核群','Vestibular nuclei','#b2bce9','橋下部から延髄上部の背外側にある核群。個々の核や起始する前庭脊髄路の線維はこの形からは区別できません。'],
 [[231,232],'動眼神経（III）','Oculomotor nerve','#e5e892','中脳腹側から出る動眼神経。この色面は既存モデルの神経部分の切り口で、核からの脳幹内線維は追っていません。'],
 [[411,412],'滑車神経（IV）','Trochlear nerve','#e5e892','中脳背側から出る滑車神経。この色面はモデルの切り口で、脳幹内の交叉は示しません。'],
 [[216,217],'三叉神経運動根（V）','Motor root of trigeminal nerve','#e5e892','橋外側から出る運動根。モデルにある神経部分の切り口です。'],
 [[330,331],'三叉神経感覚根（V）','Sensory root of trigeminal nerve','#e5e892','橋外側に入る感覚根。モデルにある神経部分の切り口です。'],
 [[2,3],'外転神経（VI）','Abducens nerve','#e5e892','橋延髄境界の前面・正中寄りに現れる外転神経。この高さで切れた神経モデルの部分を示します。'],
 [[101,102],'顔面神経（VII）','Facial nerve','#e5e892','顔面神経は橋延髄境界の外側に出ます。この図ではモデルにある脳幹外の区間を示し、核からの脳幹内走行は示しません。'],
 [[429,430],'前庭神経（VIIIの一部）','Vestibular nerve','#e5e892','第VIII脳神経の前庭成分。この切り口は蝸牛神経を含む第VIII脳神経全体ではありません。'],
 [[419,420],'迷走神経（X）','Vagus nerve','#e5e892','延髄オリーブの後外側に出入りする迷走神経。断面に現れる脳幹外の部分で、核とつなぐ脳幹内線維は表示していません。'],
 [[4,5],'副神経（XI）','Accessory nerve','#e5e892','延髄・上位頸髄付近で見える副神経モデルの脳幹外の切り口です。副神経を延髄内で追跡した図ではなく、切れて見える高さが根の起始部とは限りません。'],
 [[124,125],'舌下神経（XII）','Hypoglossal nerve','#e5e892','延髄錐体とオリーブの間に出る舌下神経。切り口は脳幹外のモデル部分で、内部の神経核や線維の軌跡は示しません。']
];
regions.push(
 [[161,162],'外側膝状体','Lateral geniculate body','#9f88b3','視放線の起点。'],
 [[325,326],'被殻','Putamen','#a99cbd','内包の外側に位置する大脳基底核。'],
 [[116,117],'淡蒼球内節','Globus pallidus internus','#8d87a7','内包の外側の目印。'],
 [[284,285],'中心前回','Precentral gyrus','#b79d94','一次運動野を含みます。'],
 [[269,270],'中心後回','Postcentral gyrus','#b799ab','一次体性感覚野を含みます。'],
 [[45,46],'鳥距溝','Calcarine sulcus','#b7a1b9','周囲は一次視覚野の位置の目印です。'],
 [[203],'中小脳脚','Middle cerebellar peduncle','#6398c0','橋核を出た橋小脳線維が反対側の橋底部外側から小脳へ入る経路です。'],
 [[128,129],'下小脳脚','Inferior cerebellar peduncle','#638eaf','後脊髄小脳路の入口。'],
 [[397,398,435,436,377,378,317,318,141,142,41,42,28,29,329,93,96,413,418],'小脳皮質','Cerebellar cortex','#b3938b','小脳の周辺組織。個々の投射境界を示しません。']
);
const cerebralIds=[433,434,173,174,161,162,325,326,116,117,284,285,269,270,45,46];
const cerebellarIds=[397,398,435,436,377,378,317,318,141,142,41,42,28,29,329,93,96,413,418,128,129,203];
const overlayIds=new Set([196,201,202,312,313,352,353,327,328,354,355,356,203,128,129]);
const thalamusIds=[24,25,153,154,194,195,290,291,421,422,423,424,425,426,396];
function segments(xyz,ix,y){
 const out=[];
 for(let i=0;i<ix.length;i+=3){
   const tri=[ix[i]*3,ix[i+1]*3,ix[i+2]*3]; const p=[];
   for(let j=0;j<3;j++){
     const a=tri[j],b=tri[(j+1)%3],u=xyz[a+1],v=xyz[b+1];
     if((u>y)===(v>y))continue;
     const t=(y-u)/(v-u);
     p.push([xyz[a]+(xyz[b]-xyz[a])*t,xyz[a+2]+(xyz[b+2]-xyz[a+2])*t]);
   }
   if(p.length===2&&Math.hypot(p[0][0]-p[1][0],p[0][1]-p[1][1])>1e-8)out.push(p);
 }
 return out;
}
function join(edges){
 const hash=([x,z])=>Math.round(x*1e6)+':'+Math.round(z*1e6);
 const adj=new Map(),remaining=new Set(),points=new Map();
 const edgekey=(u,v)=>u<v?u+'|'+v:v+'|'+u;
 for(const [p,q] of edges){
   const u=hash(p),v=hash(q);
   if(u===v)continue;
   points.set(u,p);points.set(v,q);
   if(!adj.has(u))adj.set(u,new Set());if(!adj.has(v))adj.set(v,new Set());
   adj.get(u).add(v);adj.get(v).add(u);remaining.add(edgekey(u,v));
 }
 const out=[];
 function walk(u,v){
   const start=u,path=[points.get(u)];
   while(v!==undefined){
     remaining.delete(edgekey(u,v));path.push(points.get(v));u=v;
     if(u===start)break;
     v=[...adj.get(u)].find(w=>remaining.has(edgekey(u,w)));
   }
   out.push({path,closed:u===start&&path.length>=4});
 }
 for(const [u,list] of adj)if(list.size!==2)for(const v of list)if(remaining.has(edgekey(u,v)))walk(u,v);
 while(remaining.size){const [u,v]=remaining.values().next().value.split('|');walk(u,v);}
 return out;
}
// Point-in-polygon and true edge clearance in specimen coordinates. Do
// not treat the artificial midsagittal join as an exterior surface.
function outlineRelation(paths,x,z,skipSeam=true){
 let inside=false,minD=Infinity;
 for(const pp of paths){
   let inPath=false;
   for(let j=0,k=pp.length-1;j<pp.length;k=j++){
     const [ax,az]=pp[j],[bx,bz]=pp[k],dx=bx-ax,dz=bz-az;
     if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax)inPath=!inPath;
     if(!skipSeam||Math.abs(ax)+Math.abs(bx)>1e-6){
       const t=Math.max(0,Math.min(1,((x-ax)*dx+(z-az)*dz)/(dx*dx+dz*dz||1)));
       minD=Math.min(minD,Math.hypot(x-ax-t*dx,z-az-t*dz));
     }
   }
   inside=inside||inPath;
 }
 if(!inside&&skipSeam&&Math.abs(x)<1e-7)inside=[-1e-7,1e-7].some(v=>outlineRelation(paths,v,z,false).inside);
 return {inside,minD};
}
const candidateOffsets=[];
for(let j=-13;j<=13;j++)for(let i=-13;i<=13;i++)if(i*i+j*j<=169)candidateOffsets.push([i,j]);
candidateOffsets.sort(([i,j],[u,v])=>i*i+j*j-u*u-v*v);
function medialSensoryStage(route,y,x){
 const gracile=route.startsWith('下肢からの入力');
 const cuneate=route.startsWith('上肢からの入力')||route.startsWith('楔状束核から');
 const arcuate=route.startsWith('内弓状線維の感覚交叉');
 // Model-local teaching heights, not empirical MNI heights for a nucleus.
 if(y>=1.559&&y<=1.56225&&x<0&&Math.abs(x)<.0038&&(gracile||arcuate))
   return ['gracile-relay','薄束核付近（中継）'];
 if(y>=1.5609&&y<=1.56245&&x<-.0038&&cuneate)
   return ['cuneate-relay','楔状束核付近（中継）'];
 if(arcuate&&y>=1.565&&y<1.5661&&Math.abs(x)<.0015)
   return ['sensory-crossing','感覚交叉（内弓状線維）'];
 if(arcuate&&y>=1.5661&&x>0)return ['medial-lemniscus','対側内側毛帯'];
 if(arcuate||route.startsWith('楔状束核から'))return ['arcuate','内弓状線維'];
 if(gracile)return ['gracile','薄束'];
 if(cuneate)return ['cuneate','楔状束'];
 return [];
}
function reviewMedulla(pieces,markers,y){
 const shapes=ids=>pieces.filter(n=>ids.includes(n.id)).flatMap(n=>n.shapes.filter(s=>s.closed).map(s=>s.path));
 const med=shapes([196]),olive=shapes([235,236]),fourth=shapes([109]),pyramids=shapes([327,328]);
 const peduncle=shapes([128,129]);
 if(!med.length)return [];
 const all=med.flat(),front=Math.max(...all.map(p=>p[1])),back=Math.min(...all.map(p=>p[1]));
 const span=front-back;
 if(!(span>0))return [];
 const result=[];
 for(const a of markers){
   if(!a.teaching&&!a.sharedCST){result.push(a);continue;}
   const id=a.id, route=a.routeLabel||a.description||'';
   // In medulla-only views, the end of a cerebellar route may not be
   // reassigned from the cerebellar hemisphere back to the medulla.
   const ds=id==='Dorsal spinocerebellar tract', dt=id==='Dentatorubrothalamic tract', vs=id==='Ventral spinocerebellar tract';
   if(dt||(vs&&a.z<back-.002)||(ds&&a.z<back-.002&&!outlineRelation(peduncle,a.x,a.z).inside)||
      id==='Corticopontine tract'||id==='Optic radiation'||id==='Superior thalamic radiation')continue;
   const cst=/corticospinal/i.test(id);
   const hypoglossal=id==='Corticobulbar tract'&&route.includes('舌下神経核');
   const sensoryDorsal=/薄束核|楔状束核/.test(route)&&!route.includes('感覚交叉')&&!route.includes('内弓状');
   const dl=id==='Dorsal column–medial lemniscus pathway';
   const st=id==='Spinothalamic tract';
   const ascendingLemniscus=dl&&!sensoryDorsal&&!route.includes('内弓状線維（代表枝）')&&y>=1.566;
   const pyrSide=shapes([a.x>=0?327:328]);
   const lanes=cst&&pyrSide.length?pyrSide:ds?[...med,...peduncle]:med;
   const excludes=[...fourth,...(cst?olive:[...olive,...pyramids])];
   const side=Math.abs(a.x)<.0005?0:Math.sign(a.x);
   const valid=(x,z)=>{
     if(side*x<0)return null;
     const v=outlineRelation(lanes,x,z);
     if(!v.inside||v.minD<.00035)return null;
     const avoid=outlineRelation(excludes,x,z,false);
     if(avoid.inside||avoid.minD<.00030)return null;
     const ventral=(z-back)/span;
     if(sensoryDorsal&&ventral>.38)return null;
     if(hypoglossal&&y>=1.5681&&(ventral>.43||Math.abs(x)>.0037))return null;
     if(st&&(ventral<.21||ventral>.69||Math.abs(x)<.0024))return null;
     if(ascendingLemniscus&&(ventral<.28||ventral>.74||Math.abs(x)>.0048))return null;
     return Math.min(v.minD,avoid.minD);
   };
   let best=null;
   const step=.00025;
   for(const [dx,dz] of candidateOffsets){
     const x=a.x+dx*step,z=a.z+dz*step,clearance=valid(x,z);
     if(!clearance)continue;
     // Prevent exact coincidence of distinct sensory routes, without
     // asserting a fixed distance between tracts or separating CST subdivisions.
     if((dl||st)&&result.some(b=>b.teaching&&
       b.id===(dl?'Spinothalamic tract':'Dorsal column–medial lemniscus pathway')&&
       Math.hypot(x-b.x,z-b.z)<.0007))continue;
     const [stage,subtitle]=dl?medialSensoryStage(route,y,x):
       hypoglossal&&y>=1.5681?['hypoglossal-approach','舌下神経核付近（皮質核路）']:[];
     best={...a,x,z,clearance,stage,subtitle,axialBasis:route+'。'+
        (stage?.endsWith('relay')?'延髄背側の中継部付近の代表位置で、核を個別抽出した輪郭ではありません。':'この高さの延髄組織と照合した代表位置。束の境界ではありません。')};
     break;
   }
   if(best)result.push(best);
 }
 return result;
}
function create(T,model,meshById,nodes){
 const vectors=new Map(),frames=new Map();
 function geometry(id){
   if(vectors.has(id))return vectors.get(id);
   model.updateWorldMatrix(true,true);
   const inv=model.matrixWorld.clone().invert(),v=new T.Vector3();
   const result=(meshById.get(id)||[]).flatMap(m=>{
     const at=m.geometry?.attributes.position;
     if(!at)return [];
     const t=inv.clone().multiply(m.matrixWorld),xyz=new Float32Array(at.count*3);
     for(let i=0;i<at.count;i++)v.fromBufferAttribute(at,i).applyMatrix4(t).toArray(xyz,i*3);
     return [{xyz,ix:m.geometry.index?.array||Uint32Array.from({length:at.count},(_,i)=>i)}];
   });
   vectors.set(id,result);return result;
 }
 function frame(y,study='stem'){
   const key=study+':'+y.toFixed(7);
   if(frames.has(key))return frames.get(key);
   const result=[];
   for(const [ids,ja,en,color,description] of regions) for(const id of ids){
     const matches=study==='overlay'?overlayIds.has(id):study==='whole'?!cerebellarIds.includes(id):study==='cerebrum'?cerebralIds.includes(id):study==='thalamus'?thalamusIds.includes(id):!cerebralIds.includes(id)&&!thalamusIds.includes(id)&&(study==='posterior'||!cerebellarIds.includes(id));
     if(!matches)continue;
     const node=nodes.find(n=>n.id===id),side=node?.side;
     const bilateralName=ids.length>1&&['left','right'].includes(side);
     const shapes=geometry(id).flatMap(({xyz,ix})=>join(segments(xyz,ix,y)));
     // The released right hemimedulla complement is an open mesh clipped at
     // sagittal x=0. Only close sections whose two actual ends are on that seam.
     if(id===196)for(const shape of shapes){
       if(shape.path.length>3&&Math.abs(shape.path[0][0])<1e-6&&Math.abs(shape.path.at(-1)[0])<1e-6)shape.closed=true;
     }
     if(shapes.length)result.push({id,side,ja:(bilateralName?(side==='left'?'左':'右'):'')+ja,
       en:(bilateralName?(side==='left'?'Left ':'Right '):'')+en,color,description,shapes});
   }
   if(frames.size>=52)frames.delete(frames.keys().next().value);
   frames.set(key,result);
   return result;
 }
 function overlayLandmarks(y){
   const zones=frame(y,'overlay');
   const stem=zones.filter(n=>[196,201,202,312,313,352,353,327,328].includes(n.id)).flatMap(n=>n.shapes.flatMap(q=>q.path));
   if(!stem.length)return null;
   const peduncle={};
   for(const [key,ids] of [['scp',[354,355,356]],['mcp',[203]],['icp',[128,129]]]){
     peduncle[key]=zones.filter(n=>ids.includes(n.id)).flatMap(n=>n.shapes.filter(q=>q.closed).map(q=>q.path));
   }
   return {x0:Math.min(...stem.map(q=>q[0])),x1:Math.max(...stem.map(q=>q[0])),
     z0:Math.min(...stem.map(q=>q[1])),z1:Math.max(...stem.map(q=>q[1])),peduncle};
 }
 // Allowed intersections of the Mode 2 native reference tract meshes.
 // These are not MRI overlays. A compartment check can reject mismatched
 // source geometry; passing does not make it measured histological anatomy.
 const tractFrames=new Map();
 function referenceTracts(y,selected,nativeSideAllowed,study){
   const permitted={
     'Corticobulbar tract':[352,353,312,313], // crus and validated upper ventral pons only
     'Medial lemniscus':[201,202,312,313], // no asserted medullary continuation
     'Dentatorubrothalamic tract':study==='thalamus'?[425,426]:[],
     'Superior thalamic radiation':study==='cerebrum'?[433,434]:[]
   };
   const definitions=root.Mode2Pathways?.PATHWAYS||[];
   return nodes.flatMap(node=>{
     const label=node.label,id=node.id,side=node.side;
     if(!permitted[label]?.length||!side||!nativeSideAllowed(label,side)||
        !(selected.includes(label)||(label==='Medial lemniscus'&&
          selected.includes('Dorsal column–medial lemniscus pathway'))))return [];
     const def=definitions.find(x=>x.id===label);
     if(!def)return [];
     const key=id+':'+y.toFixed(7);
     if(!tractFrames.has(key)){
       if(tractFrames.size>=120)tractFrames.delete(tractFrames.keys().next().value);
       const shapes=geometry(id).flatMap(({xyz,ix})=>join(segments(xyz,ix,y)));
       tractFrames.set(key,shapes.filter(s=>s.closed&&s.path.length>=4));
     }
     return tractFrames.get(key).map(({path})=>({id,label,side,path,permitted:label==='Dentatorubrothalamic tract'?[side==='left'?425:426]
       :label==='Superior thalamic radiation'?[side==='left'?433:434]:label==='Corticobulbar tract'?[side==='left'?352:353,nodes.find(n=>n.label==='Pons'&&n.side===side)?.id]:permitted[label],def,
       exclude:label==='Medial lemniscus'?[34,109,352,353,344,345]:label==='Superior thalamic radiation'?[173,174]:[]}));
   });
 }
 function draw(ctx,w,h,y,hits,selectedSide,selected=[],nativeSideAllowed=()=>false,study='stem',opts={}){
   const thalamic=study==='thalamus',cerebral=study==='cerebrum'||study==='whole',whole=study==='whole';
   const ids=thalamic?thalamusIds:cerebral?[...cerebralIds,...thalamusIds]:[196,201,202,312,313, ...cerebellarIds];
   const keep=id=>whole||thalamic||cerebral?ids.includes(id):!cerebralIds.includes(id)&&!thalamusIds.includes(id);
   const pieces=frame(y,study).filter(a=>keep(a.id));
   const ref=pieces.filter(a=>ids.includes(a.id));
   if(!ref.length)return null;
   // Insets are drawn directly from the polygons at the current 3D plane.
   // Frame the medullary envelope with a collar for exiting roots instead of
   // fitting distant parts of a cranial nerve (or scaling the MRI bitmap).
   const detail=!!opts.medullaInset;
   const envelope=detail?ref.filter(n=>n.id===196).flatMap(n=>n.shapes.filter(s=>s.closed).flatMap(sh=>sh.path)):[];
   const minZ=envelope.length?Math.min(...envelope.map(p=>p[1])):-.034;
   const maxZ=envelope.length?Math.max(...envelope.map(p=>p[1])):0;
   const extentX=envelope.length?Math.max(...envelope.map(p=>Math.abs(p[0]))):.014;
   const scale=opts.projection?.scale??(detail?Math.min((w-100)/Math.max(.024,extentX*2+.007),(h-12)/Math.max(.017,maxZ-minZ+.003))
     :Math.min((w-58)/(cerebral?.145:thalamic?.059:study==='posterior'?.132:.049),(h-60)/(cerebral?.188:study==='posterior'?.139:.055)));
   if(!(scale>0))return null;
   const centerZ=detail?(minZ+maxZ)/2:-(cerebral?.009:thalamic?.004:study==='posterior'?.039:.017);
   const X=opts.projection?.x??(x=>w/2+x*scale),Z=opts.projection?.z??(z=>h/2-(z-centerZ)*scale);
   const found=[];
   const nerveIds=new Set([2,3,4,5,101,102,124,125,216,217,231,232,330,331,411,412,419,420,429,430]);
   const medulla=ref.find(n=>n.id===196)?.shapes.filter(s=>s.closed).map(s=>s.path)||[];
   const proximalMedulla=point=>outlineRelation(medulla,...point);
   const rootBand={419:[-51,-42],420:[-51,-42],124:[-59,-46],125:[-59,-46],4:[-59,-49],5:[-59,-49]};
   const zRef=opts.referenceZ;
   const medullaRootStudy=study==='stem'&&medulla.length&&Number.isFinite(zRef)&&zRef<=-42;

   for(const {shapes,...node} of [...pieces].sort((a,b)=>Number([433,434].includes(b.id))-Number([433,434].includes(a.id)))){
     const closed=new Path2D();let accepted=0;
     for(const {path,closed:full} of shapes){
       if(!full)continue;
       // Drop remote extracranial portions from the close-up. Never cut
       // arbitrary connector lines from a named nucleus to an external root.
       if(medullaRootStudy&&nerveIds.has(node.id)){
         const span=rootBand[node.id];
         if(!span||zRef<span[0]||zRef>span[1])continue;
         const sample=path.map(proximalMedulla);
         const xi=node.id===4||node.id===5;
         if(xi&&sample.some(a=>a.inside))continue;
         if(!sample.some(p=>p.inside||p.minD<=.0025))continue;
       }
       const dest=closed;
       for(let j=0;j<path.length;j++){const [x,z]=path[j];dest[j?'lineTo':'moveTo'](X(x),Z(z));}
       if(full)dest.closePath();accepted++;
     }
     if(!accepted)continue;
     ctx.fillStyle=node.color;ctx.fill(closed,'evenodd');
     // Open contours are not tissue regions; don't close or outline them.
     found.push({...node,closed,open:new Path2D()});
   }
   const f=[];
   const audited=medulla.length?reviewMedulla(pieces,hits||[],y):hits||[];
   const used=[];
   const desc=a=>a.axialBasis||a.description||'この高さの代表経路を示す模式点です。';
   for(const a of audited){
     if(selectedSide!=='both'&&a.side!==selectedSide)continue;
     const x=X(a.x),z=Z(a.z);
     if(a.sharedCST){
       if(used.some(b=>b.sharedCST&&Math.hypot(b.x-x,b.y-z)<1))continue;
       const sidePyr=a.side==='left'?327:328;
       const hasPyr=pieces.some(n=>n.id===sidePyr&&n.shapes.some(q=>q.closed));
       // Only draw the shared reference when its centre is in the same
       // actual structure cut that supplies the educational background.
       const lane=hasPyr?pieces.filter(n=>n.id===sidePyr).flatMap(n=>n.shapes.filter(q=>q.closed).map(q=>q.path)):medulla;
       if(opts.limitToMedulla&&!outlineRelation(lane,a.x,a.z).inside)continue;
       if(x<10||x>w-10||z<10||z>h-10)continue;
       const rr=opts.limitToMedulla?Math.min(4.25,outlineRelation(lane,a.x,a.z).minD*scale-.45):4.25;
       if(rr<.55)continue;
       const members=audited.filter(b=>b.sharedCST&&b.side===a.side&&Math.hypot(b.x-a.x,b.z-a.z)<.0004);
       used.push({sharedCST:true,x,y:z});
       if(root.Mode2SliceSymbols)root.Mode2SliceSymbols.dot(ctx,x,z,rr,members.map(m=>m.color));
       else{ctx.fillStyle=a.color;ctx.beginPath();ctx.arc(x,z,rr,0,Math.PI*2);ctx.fill();}
       f.push({x,y:z,routeId:a.id,ja:hasPyr?'延髄錐体・皮質脊髄路の共通区間':'皮質脊髄路の共通区間',en:a.en,color:a.color,
         description:'交叉する主成分も非交叉成分も、この高さでは同側の同じ領域を通ります。'});
       continue;
     }
     if(a.teaching || (a.id==='Corticospinal tract'&&cerebral)){
       if(x<15||x>w-15||z<10||z>h-10)continue;
       if(opts.limitToMedulla&&!medulla.length)continue;
       const radius=a.clearance?Math.min(4.05, a.clearance*scale-.55):4.05;
       if(radius<.55)continue;
       // Closeness of two center points is not proof of colocalized axons.
       // Keep the two centers and shrink only view symbols.
       const near=audited.filter(b=>b!==a&&b.id!==a.id&&b.teaching)
         .reduce((d,b)=>Math.min(d,Math.hypot(X(b.x)-x,Z(b.z)-z)),Infinity);
       const drawRadius=Number.isFinite(near)?Math.min(radius,(near-.6)/2):radius;
       if(drawRadius<.4)continue;
       if(used.some(b=>b.id===a.id&&Math.hypot(b.x-x,b.y-z)<1))continue;
       used.push({id:a.id,x,y:z});
       if(root.Mode2SliceSymbols)root.Mode2SliceSymbols.dot(ctx,x,z,drawRadius,[a.color]);
       else{ctx.fillStyle=a.color;ctx.beginPath();ctx.arc(x,z,drawRadius,0,Math.PI*2);ctx.fill();}
       f.push({x,y:z,routeId:a.id,ja:a.ja,en:a.en,subtitle:a.subtitle,color:a.color,description:desc(a)});
       continue;
     }
     if(thalamic||cerebral||a.id!=='Corticospinal tract')continue;
     // Do not paint a crossing in a blank area; the enlarged section
     // contains only specific model anatomy, not every structure at this y.
     ctx.save();ctx.resetTransform();
     const expected=a.side==='left'?[352,327,313]:[353,328,312];
     const ponsId=nodes.find(n=>n.label==='Pons'&&n.side===a.side)?.id;
     expected[2]=ponsId;
     const within=id=>found.some(n=>n.id===id&&ctx.isPointInPath(n.closed,x,z,'evenodd'));
     const inCrus=within(expected[0]),inPyr=within(expected[1]),inPons=within(ponsId);
     const inCaudal=y<1.563&&within(196);
     ctx.restore();
     const zone=inCrus?'大脳脚底':inPyr?'延髄錐体':inPons?'橋底部付近':inCaudal?'延髄尾側（交叉付近）':null;
     if(!zone)continue;
     const caudalRadius=inCaudal?proximalMedulla([a.x,a.z]).minD*scale-.7:Infinity;
     const radius=Math.min(a.pontine?3.2:4.25,caudalRadius);
     if(radius<.55)continue;
     const schematic=a.pontine||inCaudal;
     const color=a.color||'#13baff';
     if(root.Mode2SliceSymbols)root.Mode2SliceSymbols.dot(ctx,x,z,radius,[color]);
     else{ctx.fillStyle=color;ctx.beginPath();ctx.arc(x,z,radius,0,Math.PI*2);ctx.fill();}
     f.push({x,y:z,routeId:a.id,ja:a.pontine?'橋底部・縦走束の分散（模式）':'CST・'+zone+(schematic?'（模式）':'（代表位置）'),en:a.en+' · teaching reference',color,
       description:a.pontine?'橋核と横走する橋小脳線維の間を縦走束が分かれて通る様子を示す模式図です。線維の本数や固有の境界は示しません。':
       inCaudal?'錐体を個別に分けるモデルがない高さです。表示点は3D模式線との交点で、実測した交叉線維の位置ではありません。':
       '左の3D表示で使う代表経路と、この断面が交わる位置です。線維束全体の実測境界ではありません。'});
   }
   for(const r of (root.Mode2Teaching ? [] : referenceTracts(y,selected,nativeSideAllowed,study))){
     const path=r.path.map(([x,z])=>[X(x),Z(z)]);
     const closed=new Path2D();
     path.forEach(([x,z],i)=>closed[i?'lineTo':'moveTo'](x,z));closed.closePath();
     ctx.save();ctx.resetTransform();
     const allowed=found.filter(n=>r.permitted.includes(n.id));
     const excluded=found.filter(n=>r.exclude.includes(n.id));
     const valid=(x,z)=>allowed.some(n=>ctx.isPointInPath(n.closed,x,z,'evenodd'))&&
       !excluded.some(n=>ctx.isPointInPath(n.closed,x,z,'evenodd'));
     const isCbt=r.label==='Corticobulbar tract';
     const ponsKey=isCbt?nodes.find(n=>n.label==='Pons'&&n.side===r.side)?.id:null;
     const zone=isCbt?pieces.find(n=>n.id===ponsKey):null;
     const zs=zone?.shapes.filter(sh=>sh.closed).flatMap(sh=>sh.path.map(point=>point[1]))||[];
     const ventral=zs.length?Math.min(...zs)+.54*(Math.max(...zs)-Math.min(...zs)):Infinity;
     const inCbtZone=(!isCbt)||r.path.every(([x,z])=>contains({x,y,z},r.side==='left'?352:353,.00015))||
       (r.path.every(([x,z],i)=>{
         const next=r.path[(i+1)%r.path.length];
         return z>=ventral&&contains({x,y,z},ponsKey,.0002)&&contains({x:(x+next[0])/2,y,z:(z+next[1])/2},ponsKey,.0002);
       }));
     const within=inCbtZone&&path.every(([px,pz],i)=>{
       const [nx,nz]=path[(i+1)%path.length];return valid(px,pz)&&valid((px+nx)/2,(pz+nz)/2);
     });
     // Thalamus-only: compare overlap with the nucleus mesh rather than
     // pretending the source bundle has the same boundary or ends here.
     let overlapping=false;
     if(!within&&thalamic&&r.label==='Dentatorubrothalamic tract'){
       const xs=path.map(p=>p[0]),zs=path.map(p=>p[1]);
       const x0=Math.min(...xs),x1=Math.max(...xs),z0=Math.min(...zs),z1=Math.max(...zs);
       let sampled=0,overlap=0;
       for(let i=0;i<12;i++)for(let j=0;j<12;j++){
         const x=x0+(i+.5)*(x1-x0)/12,z=z0+(j+.5)*(z1-z0)/12;
         if(ctx.isPointInPath(closed,x,z)){sampled++;if(valid(x,z))overlap++;}
       }
       overlapping=sampled>0&&overlap/sampled>=.4;
     }
     ctx.restore();
     if(!within&&!overlapping)continue;
     ctx.save();
     const hitClip=overlapping?allowed[0]?.closed:null;
     if(hitClip)ctx.clip(hitClip,'evenodd');
     ctx.globalAlpha=.85;ctx.fillStyle=r.def.color;ctx.fill(closed);
     ctx.globalAlpha=1;
     ctx.restore();
     found.push({id:r.id,routeId:r.label,closed,hitClip,open:new Path2D(),color:r.def.color,
       ja:(r.side==='left'?'左':'右')+(r.label==='Dentatorubrothalamic tract'?'視床側・':'')+r.def.ja+'（参照メッシュ）',
       en:r.def.en+' · atlas mesh reference',description:r.label==='Dentatorubrothalamic tract'
         ?'3Dの参照メッシュのうち、このモデルで'+(thalamic?'視床腹外側核・腹側部':'上小脳脚')+'に重なる部分だけを示します。左右は視床側。核への終止や実測線維の境界ではありません。'
         :'3Dにある参照メッシュと同じ高さの切り口です。個人の実測線維や、核への終止は示しません。'});
   }
   return {nodes:found,dots:f};
 }
 function contains(point,id,margin=0){
   const zone=frame(point.y).find(a=>a.id===id);
   if(!zone)return false;
   const polygons=zone.shapes.filter(sh=>sh.closed).map(sh=>sh.path);
   // Ray crossing on anatomical coordinates rather than viewport pixels.
   function inSet(x,z){
     let inMask=false;
     for(const pp of polygons){
       let inside=false;
       for(let j=0,k=pp.length-1;j<pp.length;k=j++){
         const [ax,az]=pp[j],[bx,bz]=pp[k];
         if((az>z)!==(bz>z)&&x<(bx-ax)*(z-az)/(bz-az)+ax) inside=!inside;
       }
       if(inside)inMask=!inMask;
     }
     return inMask;
   }
   return inSet(point.x,point.z)&&(!margin||[[margin,0],[-margin,0],[0,margin],[0,-margin]].every(([dx,dz])=>inSet(point.x+dx,point.z+dz)));
 }
 function hit(ctx,x,y,data){
   if(!data)return null;
   const dot=data.dots.reduce((best,p)=>{const d=Math.hypot(p.x-x,p.y-y);return d<9&&(!best||d<Math.hypot(best.x-x,best.y-y))?p:best;},null);
   if(dot)return dot;
   ctx.save();ctx.resetTransform();ctx.lineWidth=7;
   let result=null;
   for(const node of [...data.nodes].reverse())if((!node.hitClip||ctx.isPointInPath(node.hitClip,x,y,'evenodd'))&&
     (ctx.isPointInPath(node.closed,x,y,'evenodd')||ctx.isPointInStroke(node.open,x,y))){
     const {closed,open,hitClip,...info}=node;result=info;break;
   }
   ctx.restore();return result;
 }
 return {draw,hit,frame,contains,overlayLandmarks};
}
root.Mode2BrainstemSection={reviewMedulla,outlineRelation,create,segments,join};
})(typeof window==='undefined'?globalThis:window);
