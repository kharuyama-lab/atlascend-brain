/* Textbook-based representative trajectories. Coordinates are our own
   simplified annotations in the displayed model; no textbook art is copied.
   X = lateral (signed by body source side), Y = model mm above core base,
   Z = anterior in model mm. A cord descriptor uses normalized section radii.
   Relays split the geometry into separate cells, not one continuous axon. */
(function(root){
'use strict';
const ids={
 cst:'Corticospinal tract', uc:'Uncrossed lateral corticospinal component', ac:'Anterior corticospinal tract',
 cb:'Corticobulbar tract', rs:'Reticulospinal tract', lv:'Lateral vestibulospinal tract',
 mv:'Medial vestibulospinal tract', dc:'Dorsal column–medial lemniscus pathway', st:'Spinothalamic tract',
 ds:'Dorsal spinocerebellar tract', vs:'Ventral spinocerebellar tract', str:'Superior thalamic radiation',
 or:'Optic radiation', dt:'Dentatorubrothalamic tract', cp:'Corticopontine tract'
};
const source={
 motor:'https://nba.uth.tmc.edu/neuroscience/s3/chapter02.html',
 sensory:'https://nba.uth.tmc.edu/neuroscience/s2/chapter04.html',
 sensoryLevels:'https://nba.uth.tmc.edu/neuroscience/s2/chapter05.html',
 cerebellum:'https://nba.uth.tmc.edu/neuroscience/s3/chapter05.html',
 spinoCerebellar:'https://www.ncbi.nlm.nih.gov/books/NBK556013/',spinoLab:'https://www.neuroanatomy.wisc.edu/coursebook/webcord.pdf#page=37',
 visual:'https://nba.uth.tmc.edu/neuroscience/s2/chapter15.html',
 bulbar:'https://www.ncbi.nlm.nih.gov/books/NBK555891/',
 dentate:'https://neuroanatomy.wisc.edu/cere/text/P5/dentate.htm',
 crossing:'https://www.neuroanatomy.wisc.edu/Bs97/TEXT/P18/ov.htm',
 uncrossed:'https://pubmed.ncbi.nlm.nih.gov/40902803/',
 acst:'https://pubmed.ncbi.nlm.nih.gov/2328407/',
 reticular:'https://pubmed.ncbi.nlm.nih.gov/9009990/',
 vestibular:'https://pmc.ncbi.nlm.nih.gov/articles/PMC5996120/',
 duke:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8480283/',
 pontine:'https://nba.uth.tmc.edu/neuroanatomy/L10/Lab10p31_index.html',
 bsseg:'https://zenodo.org/records/19343085'
};
const meta={
 cp:['前頭橋路を代表に、左前頭葉から同側橋核まで。橋核を介する次の線維は交叉して右中小脳脚から右小脳に入ります。','大脳起始側',['pontine']],
 cst:['皮質の代表起始から橋底の分散・錐体交叉を経て、対側の頸髄前角に至る例。', '皮質起始側',['motor','acst']],
 uc:['皮質から錐体までの共通走行を経て、同側側索を下る報告に基づく候補。上位頸髄の例で、個人差があり独立した束境界は示しません。','皮質起始側',['motor','uncrossed']],
 ac:['皮質から錐体までの共通走行を経て、同側前索内側へ。終止髄節で交叉する枝と同側枝の例。体幹領域だけに皮質起始を固定していません。','皮質起始側',['motor','acst']],
 cb:['顔面・舌の運動皮質領域から内包膝付近・脚底・橋底へ。橋の顔面神経核と延髄の舌下神経核領域への代表例。核によって投射側が異なり、一か所で一括交叉しません。','皮質起始側',['motor','bulbar']],
 rs:['橋・延髄の網様体から前索・側索へ下る代表枝。走行は分散し、両側性があるため色線を鋭い束境界とは扱いません。','起始側',['motor','reticular']],
 lv:['外側前庭神経核付近から同側の前外側部を下る例。頸髄では高位で位置が変わり、下位髄節へも投射します。','起始側',['motor','vestibular']],
 mv:['内側前庭神経核付近から両側の内側縦束下行成分を経由し、主に頸髄へ。内側縦束全体を表しません。','起始側',['motor','vestibular']],
 dc:['薄束・楔状束から専用の延髄核で中継し、内弓状線維の感覚交叉を経て、対側内側毛帯・視床VPL・一次体性感覚野へ。','身体入力側',['sensory','sensoryLevels','duke']],
 st:['後角で中継し、前白交連で交叉したあと、前外側索・脳幹被蓋・対側視床へ。視床から皮質への線は別のニューロンです。','身体入力側',['sensory','sensoryLevels','duke','bsseg']],
 ds:['下肢・体幹からクラーク柱で中継し、同側側索の背外側から下小脳脚を経て同側小脳へ。クラーク柱の尾側からの入力は後索経由の例です。','身体入力側',['cerebellum','spinoCerebellar','spinoLab']],
 vs:['腰仙髄で交叉し、対側側索腹側から主に上小脳脚を経て小脳へ。小脳で再交叉する代表例を示します。','身体入力側',['cerebellum','spinoCerebellar','spinoLab']],
 str:['上視床放線のうち、VPLから内包後脚・放線冠を経て同側の一次体性感覚野に向かう代表成分。放線全体の分布を示しません。','視床側',['sensory']],
 or:['外側膝状体から左右それぞれの同側一次視覚野へ。側頭葉前方へ曲がるマイヤーループと、より直接後方へ進む上方線維の例。','外側膝状体側',['visual']],
 dt:['歯状核から上小脳脚へ進み、下丘の高さ付近で交叉し、赤核周辺を経て対側運動視床へ。赤核を必ず中継する一本道にはしません。','小脳起始側',['cerebellum','dentate','crossing']]
};
const C=(t,x,z)=>['c',t,x,z];             // cervical extent 0–1
const L=(t,x,z)=>['l',t,x,z];             // lower spinal extent 0–1
const p=(label,points,mark='')=>({label,points,mark});
// VPL is a reference region, not a separately labeled native nucleus.
const s1=(sign=1,shift=0)=>[[sign*(22+shift),89,-16],[sign*(23+shift),99,-13],[sign*(27+shift),111,-14],[sign*(31+shift),126,-21],[sign*(35+shift),145,-31]];
const motor=[
 [27,130,-5],[24,111,-5],[19,96,-5],[15,84,-2],[11,73,1],[9,64,0],[8,56,-1],[6.2,50,-3.8],[5.9,44,-5.7],[3.8,36,-7.2],[3.1,29,-11],[2.7,25,-13],[2.3,21,-15]
];
const stGuide=[
 [-5.5,15,-22],[-7.7,24,-21],[-9.1,34,-17],[-12,45,-13],[-14,57,-10],[-10.5,70,-7],[-14.8,79,-7.9],[-22,89,-16]
];
const stRoutes=[
 {name:'A　教科書の標準模式',source:'sensory',why:'前外側索から脳幹被蓋を上り、視床の体性感覚領域へ。全体像の説明に向きます。',anchors:stGuide},
 {name:'B　ヒト連続断面を参考',source:'duke',why:'延髄・橋で内側毛帯との間隔を見せる配置。別標本の断面図を読み取った模式で、輪郭の移植ではありません。',anchors:[[-5.6,15,-22.2],[-8.9,24,-20.4],[-10.5,34,-17.4],[-13.1,45,-14.4],[-13.7,57,-11.7],[-10.8,70,-8.8],[-15,79,-9.4],[-22,89,-16]]},
 {name:'C　ヒト拡散MRIを参考',source:'bsseg',why:'同一被験者の推定束を参考に、視床の手前でやや内側へ寄る読み方。核内の終止は決めません。',anchors:[[-5.5,15,-22],[-7.9,24,-20.7],[-9.3,34,-16.6],[-11,45,-12.6],[-12.2,57,-9.3],[-9.7,70,-6.5],[-13.6,79,-8.3],[-22,89,-16]]}
];
const definitions={
 cp:()=>[
  p('前頭葉 → 放線冠 → 内包前脚 → 大脳脚底内側 → 橋核',[[36,127,24],[30,114,22],[24,102,17],[18,91,15],[14,81,11],[9,73,6],[4.6,66,1.2],[3.6,56,-2.7],[4.4,49,-5.6],[5.0,46,-7.3]],'relay'),
  p('橋核 → 橋底部で交叉 → 中小脳脚 → 対側小脳',[[5.0,46,-7.3],[2.6,45.5,-5.7],[0,45,-6.1],[-4.4,44.3,-6.8],[-10.2,46.5,-10.0],[-16.1,50.2,-14],[-14.5,49.5,-24],[-13.1,49.2,-28.4],[-17,47.5,-32],[-21,43,-34],[-27,39,-37],[-33,36,-37],[-38,34,-46]],'end')],

 uc:()=>[p('皮質 → 同側側索 → 頸髄の灰白質',[[36,141,-6],...motor,[3.4,14,-18],[4.4,7,-22],C(0,.57,-.24),C(.42,.60,-.27),C(.73,.57,-.26),C(.82,.33,-.16)],'end')],
 ac:()=>[p('皮質 → 延髄錐体 → 同側前索',[[22,151,-10],[22,136,-5],...motor.slice(1),[1.5,13,-16],[1.1,7,-19],C(0,.17,.65),C(.42,.17,.60),C(.92,.16,.61),L(.055,.15,.62),L(.13,.15,.58)],'end'),
 p('胸髄の交連を介する終末枝（例）',[L(.13,.15,.58),L(.15,.00,.38),L(.17,-.25,.27)],'end'),
 p('同側の終末枝（例）',[L(.13,.15,.58),L(.15,.23,.37),L(.17,.26,.28)],'end')],
 cb:()=>[p('顔面・舌の運動皮質領域 → 放線冠・内包 → 大脳脚 → 橋底',[[51,122,5],[45,113,9],[31,103,8],[19,94,4],[14,84,3],[8,73,4],[7,65,1],[6,55,-3],[5.3,47,-7.1]]),
 p('橋の顔面神経核領域への同側投射（代表枝）',[[5.3,47,-7.1],[5,45,-9],[4.8,42,-10.5]],'end'),
 p('橋の顔面神経核領域への対側投射（代表枝）',[[5.3,47,-7.1],[1.1,44.6,-8.8],[-3.3,43.6,-10],[-4.8,42,-10.5]],'end'),
 p('延髄の舌下神経核領域への対側投射（代表枝）',[[5.3,47,-7.1],[4.6,39,-7.7],[3.1,36,-10.0],[1.7,33,-15.0],[-.7,31.5,-20.0],[-1.7,29.7,-22.5]],'end')],
 rs:()=>[p('橋網様体 → 前索・前角周囲（代表枝）',[[4.6,56,-12],[4.4,46,-11],[4.3,36,-12],[3.1,28,-16],[2.7,19,-20],[2.6,10,-21],C(0,.35,.48),C(.92,.39,.43),L(.2,.34,.48),L(.54,.39,.44),L(.76,.26,.21)],'end'),
 p('延髄網様体 → 前外側部・灰白質（代表枝）',[[6.5,34,-17],[5.9,24,-20],[5.1,15,-22],C(0,.6,.19),C(.9,.60,.18),L(.25,.58,.18),L(.63,.59,.13),L(.89,.28,.08)],'end'),
 p('対側にも投射（代表枝）',[[5.4,32,-17],[.1,25,-20],[-3.7,19,-21],C(0,-.47,.37),C(.9,-.45,.36),L(.34,-.40,.33),L(.53,-.26,.13)],'end')],
 lv:()=>[p('外側前庭神経核領域 → 同側の前外側索',[[6.3,51,-10.5],[7.4,44,-10.5],[8,36,-9.9],[6.8,28,-13.8],[5.3,18,-17.8],[4.1,9,-21.3],C(0,.72,.28),C(.29,.65,.36),C(.58,.28,.66),C(.92,.19,.68),L(.12,.46,.52),L(.42,.68,.38),L(.78,.58,.40),L(.86,.29,.27)],'end')],
 mv:()=>[p('内側前庭神経核領域 → 内側縦束下行成分 → 頸髄（同側）',[[3.6,49,-10.5],[2.4,42,-12.2],[1.8,34,-15.8],[1.4,28,-18],[1.7,19,-19.8],C(0,.20,.54),C(.35,.26,.52),C(.53,.22,.31)],'end'),
 p('内側前庭神経核領域 → 頸髄（対側）',[[3.6,49,-10.5],[.2,43,-12.3],[-1.8,34,-16.4],[-1.6,27,-18.8],[-1.9,18,-20.2],C(0,-.20,.51),C(.40,-.22,.48),C(.58,-.22,.27)],'end')],
 dc:()=>[p('下肢からの入力 → 薄束 → 薄束核',[L(.80,.92,-.35),L(.76,.37,-.54),L(.73,.11,-.71),L(.38,.12,-.70),L(0,.13,-.70),C(.77,.13,-.73),C(.25,.13,-.73),C(0,.13,-.70),[1.1,9,-28.0],[1.5,16,-26.9],[1.9,21,-26.0]],'relay'),
 p('上肢からの入力 → 楔状束 → 楔状束核',[C(.80,.93,-.36),C(.77,.54,-.58),C(.74,.42,-.59),C(.20,.41,-.61),C(0,.42,-.62),[3.3,9,-27.0],[4.2,18,-26.4],[5.5,23,-25.4]],'relay'),
 p('仙髄からの入力 → 薄束（模式）',[L(.985,.94,-.34),L(.973,.58,-.47),L(.955,.34,-.52),L(.93,.115,-.71),L(.80,.116,-.70),L(.73,.11,-.71)]),
 p('内弓状線維の感覚交叉 → 対側内側毛帯 → 視床VPL領域',[[1.9,21,-26.0],[2.3,24,-23.7],[1.1,26,-19.8],[-.7,27,-17.4],[-2.8,30,-15.3],[-3.9,37,-11.3],[-6.1,47,-9],[-7.9,57,-6.7],[-8.9,70,-4.3],[-13.5,79,-5.5],[-22,89,-16]],'relay'),
 p('楔状束核からの内弓状線維（代表枝）',[[5.5,23,-25.4],[4.4,25,-22.3],[2.2,26.6,-18.8],[-.7,27,-17.4]]),
 p('視床から一次体性感覚野へ（別ニューロン）',s1(-1),'end')],
 st:(variant=0)=>[p('体幹からの入力 → 脊髄後角',[L(.43,.96,-.42),L(.40,.57,-.43),L(.39,.34,-.36)],'relay'),
 p('上肢からの入力 → 頸髄後角',[C(.80,.93,-.43),C(.76,.52,-.43),C(.735,.32,-.38)],'relay'),
 p('頸髄の前白交連 → 対側前外側索',[C(.735,.32,-.38),C(.70,.18,.07),C(.665,.0,.18),C(.63,-.38,.38),C(.58,-.69,.40),C(.35,-.69,.38)]),
 p('仙髄の入力と後角中継（模式）',[L(.987,.94,-.38),L(.972,.53,-.48),L(.950,.36,-.37)],'relay'),
 p('仙髄入力の交連 → 対側前外側索（模式）',[L(.950,.36,-.37),L(.932,.13,.10),L(.918,0,.22),L(.902,-.29,.40),L(.886,-.69,.39),L(.63,-.68,.39),L(.33,-.68,.39)]),
 p('前白交連 → 対側前外側索 → 視床領域',[L(.39,.34,-.36),L(.375,.23,.04),L(.36,.0,.20),L(.35,-.31,.40),L(.33,-.68,.39),L(0,-.69,.39),C(.86,-.68,.42),C(.35,-.69,.38),C(0,-.59,.33),[-4.6,7,-21.8],...stRoutes[variant].anchors],'relay'),
 p('視床から一次体性感覚野へ（別ニューロン）',s1(-1,1.6),'end')],
 ds:()=>[p('下肢の入力 → 後索を上行 → クラーク柱',[L(.75,.94,-.39),L(.73,.30,-.55),L(.67,.12,-.65),L(.65,.12,-.64),L(.63,.19,-.30)],'relay'),
 p('同側背外側索 → 下小脳脚 → 小脳皮質',[L(.63,.19,-.30),L(.60,.77,-.35),L(0,.78,-.35),C(.87,.77,-.35),C(.37,.78,-.36),C(0,.75,-.40),[5.5,9,-26.8],[7.9,20,-27.1],[10.6,30,-27.8],[14,40,-30],[18.8,45.2,-31.6],[19,46.2,-31.7],[16.7,47.0,-34.4],[14.3,47.2,-36.5],[13.4,46.2,-43],[16,37,-53]],'end')],
 vs:()=>[p('脊髄介在ニューロン領域 → 腰仙髄の交叉 → 対側側索腹側',[L(.78,.32,.18),L(.76,.1,.25),L(.745,-.05,.30),L(.72,-.72,.54),L(0,-.75,.52),C(.85,-.73,.53),C(.40,-.75,.48),C(0,-.67,.47),[-5.3,10,-20.6],[-8.0,23,-18.2],[-10.7,39,-12.7],[-13.2,52,-13],[-10.5,59,-13.3],[-6.3,63,-13.5],[-6.3,60.2,-15.2],[-6.2,55.2,-19.8],[-8,50.2,-28.8],[-11.6,46.2,-35.5],[-6.0,46,-41],[0,45.5,-43],[11,45,-46]],'end')],
 str:()=>[p('VPL領域 → 内包後脚・放線冠 → 一次体性感覚野',s1(1),'end')],
 or:()=>[p('外側膝状体 → 側頭葉白質（マイヤーループ） → 一次視覚野',[[29,86,-20],[34,81,-14],[34,74,-6],[36,67,3],[42,66,8],[45,68,1],[45,71,-14],[42,74,-31],[36,76,-48],[26,77,-62],[16,80,-75],[11,79,-84]],'end'),
 p('外側膝状体 → 上方の視放線 → 一次視覚野',[[29,86,-20],[33,90,-25],[34,93,-35],[31,95,-49],[23,92,-63],[15,88,-76],[10,85,-85]],'end')],
 dt:()=>[p('歯状核領域 → 上小脳脚 → 中脳で交叉 → 対側の運動視床',[[22,48,-43],[14,49,-36],[8,51.2,-25.5],[6.3,54.2,-20.8],[7.6,57.2,-14.2],[7,59.2,-12.6],[6.2,63.2,-10.4],[5,66.2,-8.8],[3.7,69.2,-7.1],[0,70.2,-6.4],[-2.2,71.2,-6.1],[-6,74,-3.2],[-9,77,-3.5],[-12,80,-5],[-17.8,86,-7.2]],'end')]
};
root.Mode2TeachingData={ids,source,meta,definitions,stRoutes};
})(typeof window==='undefined'?globalThis:window);

(function(root){
'use strict';
const data=root.Mode2TeachingData;
const lowerLevels=[['T2',.045],['T4',.15],['T6',.25],['T8',.35],['T10',.45],['T12',.55],['L1',.62],['L2',.68],['L3',.74],['L4',.80],['L5',.85],['S1',.90],['S2',.94],['S3–S5',.953]];
function lowerCord(T,spinal){
 if(!spinal)return null;
 const base=spinal.getSectionAt(spinal.bottomY); if(!base)return null;
 const length=.070,bottomY=base.y-length,outline=(x,z,rx,rz)=>Array.from({length:72},(_,i)=>{const a=Math.PI*2*i/72;return [x+rx*Math.cos(a),z+rz*Math.sin(a)];});
 function section(t){
   t=Math.max(0,Math.min(1,t));
   const y=base.y-t*length,z=base.z-.009*t+.017*t*t;
   const u=Math.max(0,(t-.88)/.12);
   const flare=.35*Math.exp(-Math.pow((t-.73)/.14,2));
   const size=1-.27*Math.min(1,t/.28)+flare;
   const rx=base.rx*size*(1-.94*u*u),rz=base.rz*size*(1-.92*u*u);
   return {lower:true,t,x:base.x,y,z,rx,rz,outline:outline(base.x,z,rx,rz)};
 }
 const point=(t)=>section(t), positions=[],indices=[],n=96,nr=72;
 for(let j=0;j<=n;j++)for(const [x,z] of section(j/n).outline)positions.push(x,section(j/n).y,z);
 for(let j=0;j<n;j++)for(let k=0;k<nr;k++){
   const a=j*nr+k, b=(j+1)*nr+k, c=j*nr+(k+1)%nr,d=(j+1)*nr+(k+1)%nr;
   indices.push(a,b,c,b,d,c);
 }
 const geo=new T.BufferGeometry();
 geo.setAttribute('position',new T.Float32BufferAttribute(positions,3));geo.setIndex(indices);geo.computeVertexNormals();
 const mesh=new T.Mesh(geo,new T.MeshStandardMaterial({color:0xd7dce7,side:T.DoubleSide,roughness:.8,transparent:true,opacity:.16,depthWrite:false}));
 mesh.name='胸髄・腰仙髄（模式外形、長軸を圧縮）';mesh.visible=false;
 return {mesh,bottomY,section,levels:lowerLevels,get:(y)=>y<=base.y+1e-6&&y>=bottomY-1e-6?section((base.y-y)/length):null};
}
function make(T,group,spinal,lower,xsgn,pathways,sharedCST){
 const bundles=[]; const byId=new Map(pathways.map(p=>[p.id,p]));
 const originalKeys=Object.keys(data.definitions); let selected=[], hemi='both',variant=0;
 const midBase=1.5388015508651733;
 function loc(c,side){
   const sign=xsgn[side];
   if(typeof c[0]!=='string')return new T.Vector3(sign*c[0]/1000,midBase+c[1]/1000,c[2]/1000);
   const s=c[0]==='l'?lower?.section(c[1]):spinal.getSectionAt(spinal.topY+(spinal.bottomY-spinal.topY)*c[1]);
   return s?new T.Vector3(s.x+sign*s.rx*c[2],s.y,s.z+s.rz*c[3]):null;
 }
 const canonical={cst:'left',uc:'left',ac:'left',cb:'left',cp:'left',rs:'right',lv:'right',mv:'right',dc:'right',st:'right',ds:'right',vs:'right',str:'left',or:'left',dt:'right'};
 const active=p=>selected.includes(p.id)&&(hemi==='standard'?p.side===canonical[p.key]&&
   !(p.key==='rs'&&p.route.label.startsWith('対側'))&&
   !(p.key==='mv'&&p.route.label.endsWith('（対側）'))&&
   !(p.key==='cb'&&p.route.label.includes('同側投射'))&&
   !(p.key==='ac'&&p.route.label.startsWith('同側の終末')):hemi==='both'||hemi===p.side)&&(p.variant===null||p.variant===variant);
 const materials=new Map(),lightTransform=new T.Matrix4(),lightPoint=new T.Vector3();
 function mat(color,opacity){
   const key=color+'|'+opacity;
   if(!materials.has(key))materials.set(key,new T.MeshBasicMaterial({color,opacity,transparent:true,depthWrite:false,depthTest:false,toneMapped:false}));
   return materials.get(key);
 }
 function add(key,side,route,variant=null){
   const id=data.ids[key], def=byId.get(id);
   let pts=route.points.map(p=>loc(p,side));
   const join=(key==='uc'||key==='ac')&&!route.label.includes('終末')?sharedCST?.get(side):null;
   if(join){
     // The 3D common tube is drawn once by Mode2Pathways. Start these
     // daughter branches at precisely that tube's ipsilateral endpoint.
     pts=[join.junction.clone(),...pts.filter(q=>q&&q.y<join.junction.y-.003)];
   }
   if(pts.some(p=>!p)||pts.length<2)return;
   const spline=new T.CatmullRomCurve3(pts,false,'centripetal');
   const samples=spline.getPoints(160);
   let ordered=samples.map((raw,i)=>{
     const v=raw.clone(),first=pts[0],last=pts.at(-1);
     // Very mild low-pass pass in the transverse plane. Height, endpoints
     // and the central crossing itself are unchanged. Never bridge relays.
     if(i>1&&i<159&&Math.abs(raw.x)>.0012){
       const a=samples[i-2],b=samples[i-1],c=samples[i+1],d=samples[i+2];
       const dx=(a.x+2*b.x+2*c.x+d.x-6*raw.x)/12;
       const dz=(a.z+2*b.z+2*c.z+d.z-6*raw.z)/12;
       const size=Math.hypot(dx,dz),taper=Math.min(1,raw.distanceTo(first)/.002,raw.distanceTo(last)/.002);
       const k=size>0?Math.min(1,.00055/size)*taper:0;
       v.x+=dx*k;v.z+=dz*k;
     }
     const s=v.y<spinal.bottomY?lower?.get(v.y):spinal.getSectionAt(v.y);
     if(s){const u=(v.x-s.x)/s.rx,z=(v.z-s.z)/s.rz,l=Math.hypot(u,z);
       if(l>.975){v.x=s.x+(v.x-s.x)*.975/l;v.z=s.z+(v.z-s.z)*.975/l;}}
     return v;
   });
   const clipY=lower?.clipY;
   if(Number.isFinite(clipY)&&ordered.some(v=>v.y<clipY)){
     const cross=(a,b)=>a.clone().lerp(b,(clipY-a.y)/(b.y-a.y));
     const visible=[];
     for(let i=0;i<ordered.length;i++){
       const v=ordered[i],a=ordered[i-1];
       if(a&&(a.y<clipY)!==(v.y<clipY))visible.push(cross(a,v));
       if(v.y>=clipY)visible.push(v);
     }
     ordered=visible;
   }
   if(ordered.length<2)return;
   const segments=new T.CurvePath();for(let i=1;i<ordered.length;i++)segments.add(new T.LineCurve3(ordered[i-1],ordered[i]));
   const r=key==='uc'?.00028:key==='ac'?.00033:key==='st'?.00056:.00051;
   const surface=new T.Mesh(new T.TubeGeometry(segments,160,r,6,false),mat(def.color,.92));
   surface.userData={mode2Teaching:true,routeId:id,side,variant,anatomicalLabel:route.label};
   surface.renderOrder=17;surface.visible=false;group.add(surface);
   const endpoints=[];
   const endpoint=(v,relay=false)=>{
     const m=new T.Mesh(new T.SphereGeometry(relay?r*2.65:r*1.85,10,8),mat(def.color,1));
     m.position.copy(v);m.renderOrder=19;m.visible=false;group.add(m);endpoints.push(m);
   };
   if(!join&&(!Number.isFinite(clipY)||ordered[0].y>clipY+1e-8))endpoint(ordered[0]);
   if(route.mark&&(!Number.isFinite(clipY)||ordered.at(-1).y>clipY+1e-8))endpoint(ordered.at(-1),route.mark==='relay');
   const light=new T.InstancedMesh(new T.SphereGeometry(r*1.55,8,6),mat(0xdff7ff,.95),3);
   light.renderOrder=20;light.visible=false;light.frustumCulled=false;group.add(light);
   bundles.push({id,side,key,variant,route,ordered,endpoints,surface,def,r,light});

 }
 for(const side of ['left','right'])for(const key of originalKeys){
   if(key==='st') data.stRoutes.forEach((_,i)=>data.definitions.st(i).forEach((p,j)=>{const variantStem=p.label.startsWith('前白交連 → 対側前外側索 →');if(variantStem||i===0)add(key,side,p,variantStem?i:null);}));
   else data.definitions[key]().forEach(p=>add(key,side,p));
 }
 // Preserve the validated existing CST hand example and extend a separate
 // leg example to lumbar cord; the two do not imply universal somatotopy.
 if(lower&&!Number.isFinite(lower.clipY))for(const side of ['left','right'])add('cst',side,{label:'下肢の運動野 → 錐体交叉 → 腰髄の灰白質（代表例）',mark:'end',points:[
   [15,153,-23],[15,143,-19],[16,127,-11],[17,108,-6],[15,94,-4],[13,79,-1],[11,67,.5],
   [8,57,0],[9,51,-3],[8,45,-5],[5,37,-7],[3.2,30,-10],[2.6,24,-13],[1.6,19,-16],
   [0,14,-19],[-3.2,9,-23],['c',0,-.55,-.28],['c',.42,-.58,-.29],['c',.96,-.61,-.24],
   ['l',.20,-.58,-.25],['l',.49,-.58,-.21],['l',.69,-.58,-.23],['l',.73,-.28,.13]
 ]});
 function sync(ids,side,v=variant){
   selected=ids||[];hemi=side||'both';variant=v;
   for(const p of bundles){const vis=active(p);p.surface.visible=vis;p.endpoints.forEach(m=>m.visible=vis);p.light.visible=false;}
 }
 const hits=y=>{
   const res=[];
   for(const p of bundles)if(active(p)){
     const pts=p.ordered;
     for(let i=1;i<pts.length;i++){
       const a=pts[i-1],b=pts[i];if((a.y>y)===(b.y>y)||Math.abs(a.y-b.y)<1e-10)continue;
       const q=a.clone().lerp(b,(y-a.y)/(b.y-a.y));
       if(!res.some(r=>r.id===p.id&&r.side===p.side&&Math.hypot(r.x-q.x,r.z-q.z)<.00075)){
         res.push({id:p.id,x:q.x,z:q.z,side:p.side,color:p.def.color,ja:p.def.ja,en:p.def.en,routeLabel:p.route.label, description:p.route.label+'。教科書に基づく3D模式線の切り口で、束の実測境界ではありません。',teaching:true});
       }
     }
   }
   return res;
 };
 function tick(now,enabled){
   for(const b of bundles){
     b.light.visible=!!enabled&&b.surface.visible;
     if(!b.light.visible)continue;
     const t=((now+(b.side==='right'?420:0))%3500)/3500;
     for(let j=0;j<3;j++){
       const i=((t+j/3)%1)*(b.ordered.length-1),k=Math.floor(i);
       lightPoint.copy(b.ordered[k]).lerp(b.ordered[k+1],i-k);
       lightTransform.makeTranslation(lightPoint.x,lightPoint.y,lightPoint.z);
       b.light.setMatrixAt(j,lightTransform);
     }
     b.light.instanceMatrix.needsUpdate=true;
   }
 }
 const labels=()=>[...new Set(bundles.filter(active).map(b=>b.id))].map(id=>{
   const b=bundles.find(b=>b.id===id&&active(b));
   return {id,point:b.ordered[Math.floor(b.ordered.length*.41)].clone(),alternates:[.34,.48,.28,.55,.21,.62].map(t=>b.ordered[Math.floor(b.ordered.length*t)]),trace:b.ordered,ja:b.def.ja,en:b.route.label,color:b.def.color};
 });
 function anchorFor(id,target,branch=''){
   if(!target)return null;
   let best=null,d2=Infinity;
   for(const b of bundles){
     if(b.id!==id||!active(b)||branch&&!b.route.label.includes(branch))continue;
     // Do not invent a point on the capped spinal model for a lower relay.
     if(target[0]==='l'&&(!lower||Number.isFinite(lower.clipY)&&loc(target,b.side)?.y<lower.clipY))continue;
     const ref=loc(target,b.side);if(!ref)continue;
     for(const q of b.ordered){
       const d=q.distanceToSquared(ref);
       if(d<d2){best=q;d2=d;}
     }
   }
   return d2<=.0035**2?best.clone():null;
 }
 return {sync,hits,tick,bundles,lower,labels,anchorFor};
}
function drawLower(ctx,w,h,part,project,hits){
 const X=project.x,Z=project.z, dots=[];
 function map(a,b){return [X(part.x+part.rx*a),Z(part.z+part.rz*b)];}
 function path(points){const p=new Path2D();points.forEach(([x,z],i)=>p[i?'lineTo':'moveTo'](X(x),Z(z)));p.closePath();return p;}
 const outline=path(part.outline);
 ctx.fillStyle='#c3d1de';ctx.fill(outline);
 ctx.save();ctx.clip(outline);const lumbar=part.t>.56;
 const sacral=Math.max(0,Math.min(1,(part.t-.87)/.10));
 const wing=(lumbar?.67:.47)+.085*sacral,back=(lumbar?.70:.63)+.12*sacral,front=(lumbar?.58:.36)+.09*sacral;
 const gray=new Path2D();
 for(const s of [-1,1]){
   const M=(x,z)=>gray.moveTo(...map(s*x,z)), Q=(x,z,u,v)=>gray.quadraticCurveTo(...map(s*x,z),...map(s*u,v));
   M(0,.10);Q(.19,.03,.30,.30);Q(wing,.79,wing,front);
   Q(wing+.055,.20,.35,-.09);Q(.34,-.35,.48,-back);Q(.24,-back-.14,.16,-.38);
   Q(.12,-.22,0,-.11);gray.closePath();
 }
 ctx.fillStyle='#8c9eb0';ctx.fill(gray);
 const [x,y]=map(0,0),a=map(0,1),f=map(0,.43),b=map(0,-1),g=map(0,-.82);
 ctx.beginPath();ctx.moveTo(...a);ctx.lineTo(...f);ctx.moveTo(...b);ctx.lineTo(...g);ctx.strokeStyle='#26394e';ctx.lineWidth=1.6;ctx.stroke();
 ctx.beginPath();ctx.arc(x,y,1.8,0,Math.PI*2);ctx.fillStyle='#30485b';ctx.fill();ctx.restore();
 for(const q of hits) {
   const x=X(q.x),y=Z(q.z);ctx.beginPath();ctx.arc(x,y,Math.min(4,Math.max(2.35,project.scale*.00056)),0,Math.PI*2);
   ctx.fillStyle=q.color;ctx.fill();ctx.strokeStyle='#132537';ctx.lineWidth=.8;ctx.stroke();
   dots.push({...q,x,y,radius:8,ja:q.ja});
 }
 return {nodes:[],dots};
}
root.Mode2Teaching={...data,make,lowerCord,drawLower,overlayIds:Object.values(data.ids)};
})(typeof window==='undefined'?globalThis:window);
