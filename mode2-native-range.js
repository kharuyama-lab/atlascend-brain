/* Mode 2 display window. These bounds retain only the relevant native mesh
 * neighborhood, not a measured tract termination. Mode 1 uses original indices.
 * Native specimen y metres: pons ceiling ~1.60304; ventral thalamus ~1.618–1.628. */
(function(root){
  'use strict';
  const limits=Object.freeze({
    'Corticobulbar tract':Object.freeze([1.592,2]), // no unverified inferior endpoint in the pons
    'Medial lemniscus':Object.freeze([1.58,1.626]),
    'Reticulospinal tract':Object.freeze([1.575,1.603]),
    'Dentatorubrothalamic tract':Object.freeze([1.58,1.628])
  });
  function subset(T,geometry,range){
    const index=geometry.getIndex(),pos=geometry.getAttribute('position');
    if(!index||!pos||!range)return null;
    const [low,high]=range,kept=[];
    for(let i=0;i+2<index.count;i+=3){
      const a=index.getX(i),b=index.getX(i+1),c=index.getX(i+2);
      const ay=pos.getY(a),by=pos.getY(b),cy=pos.getY(c);
      if(Math.min(ay,by,cy)>=low&&Math.max(ay,by,cy)<=high)kept.push(a,b,c);
    }
    return kept.length?new T.BufferAttribute(new index.array.constructor(kept),1):null;
  }
  root.Mode2NativeRange=Object.freeze({limits,subset});
})(typeof window==='undefined'?globalThis:window);
