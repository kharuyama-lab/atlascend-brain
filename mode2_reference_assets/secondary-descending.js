/* Candidate source-backed EDUCATIONAL territories on the existing cord.
 * No connectivity, vessel or nucleus boundary is created by these locations.
 * 3D/2D use the same representative location in their own local coordinates. */
(function(root){'use strict';
const ids={uc:'Uncrossed lateral corticospinal component',av:'Anterior corticospinal tract',lv:'Lateral vestibulospinal tract',mv:'Medial vestibulospinal tract',rs:'Reticulospinal tract'};
const levels=['C1','C2','C3','C4','C5','C6','C7','C8','T1'],times=[0,.13,.26,.39,.52,.62,.72,.82,.92];
const source={
 [ids.uc]:['40902803','ヒト拡散MRIによる候補。交叉成分と同じ側索参照域と区別できる独立境界は未確定。'],
 [ids.av]:['2328407','ヒト変性病理が示す前正中裂近傍の前索。終止髄節は示さない。'],
 [ids.lv]:['9009990','ヒト変性病理を基にした大まかな位置関係。上位頸髄では前根より外側、下位頸髄では前正中裂近傍。'],
 [ids.mv]:['29922138','ヒト拡散MRIで示された上位頸髄前索の候補。左右成分の境界・終止は未確定。'],
 [ids.rs]:['9009990','ヒト変性病理で前索・側索に分散する走行。複数の点は分布を説明する例で、束の境界ではない。']};
const inside=(pp,x,y)=>(pp||[]).some(p=>{let v=false;for(let i=0,j=p.length-1;i<p.length;j=i++){
 const a=p[i],b=p[j];if((a[1]>y)!==(b[1]>y)&&x<(b[0]-a[0])*(y-a[1])/(b[1]-a[1])+a[0])v=!v;
 }return v;});
function hints(id,i){
 if(id===ids.uc&&i<=2)return [['lCST',.68,-.30]];
 if(id===ids.av)return [['aCST',.12,.73]];
 if(id===ids.lv)return i<=2?[['lateralFuniculus',.78,.30]]:i<=7?[['ventralFuniculus',.19,.80]]:[['ventralFuniculus',.57,.64]];
 if(id===ids.mv&&i<=2)return [['ventralFuniculus',.17,.57]];
 if(id===ids.rs)return [['ventralFuniculus',.36,.70],['lateralFuniculus',.66,.30]];
 return [];
}
const cache=new WeakMap();
function at(id,side,level,segments=root.SpinePAM50Contours?.segments){
 const i=levels.indexOf(level),s=segments?.[level];if(i<0||!s||!['left','right'].includes(side)||!s.cord?.[0]?.length)return [];
 if(!cache.has(segments))cache.set(segments,new Map());
 const key=id+'|'+side+'|'+level,saved=cache.get(segments);
 if(saved.has(key))return saved.get(key);
 const p=s.cord[0],L=Math.min(...p.map(q=>q[0])),R=Math.max(...p.map(q=>q[0])),A=Math.min(...p.map(q=>q[1])),P=Math.max(...p.map(q=>q[1]));
 const c=215,cy=(A+P)/2,ry=(P-A)/2,sg=side==='left'?1:-1,rx=sg>0?R-c:c-L;
 if(!(rx>0&&ry>0))return [];
 const result=hints(id,i).flatMap(([region,u,v])=>{
  const gx=c+sg*rx*u,gy=cy-ry*v,valid=(x,y)=>sg*(x-c)>3&&inside(s.cord,x,y)&&!inside(s.gm,x,y)&&inside(s[region],x,y);
  let best=null,cost=Infinity;
  for(let y=Math.ceil(A);y<P;y++)for(let x=Math.ceil(L);x<R;x++){
   const q=(gx-x)**2+(gy-y)**2;if(q>=cost||!valid(x,y)||!valid(x-1,y)||!valid(x+1,y)||!valid(x,y-1)||!valid(x,y+1))continue;
   best=[x,y];cost=q;
  }
  if(!best)return [];
  const [x,y]=best,[pmid,note]=source[id];
  return [{id,side,region,x,y,t:.012+times[i]*.974,u:Math.abs((x-c)/rx),v:(cy-y)/ry,approximate:true,note,source:'https://pubmed.ncbi.nlm.nih.gov/'+pmid+'/' }];
 });
 saved.set(key,result);return result;
}
root.Mode2SecondaryDescending={ids,levels,times,at,inside};
})(typeof window!=='undefined'?window:globalThis);
