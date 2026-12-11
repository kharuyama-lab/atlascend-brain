/* MNI2009c/Sym reference-z -> existing GLB horizontal guide (% of core height).
   This is an anatomical height correspondence, not a voxel registration.

   Comparing the two original volumes independent of the tract:
   - fourth ventricle paired area ranks (15%, 25%, 50%, 75%, 85%) were
     z [-36.3,-34.8,-32.2,-29.1,-27.1] vs GLB steps [21.7,23.3,27.6,30.8,32.0].
   - thalamus paired ranks were z [-.1,1.7,6.0,10.5,12.8] vs
     GLB [50.6,51.4,53.3,55.5,56.5].
   - caudate upper ranks z [17.4,20.1] vs [63.5,64.6].
   - brainstem transition anchors checked against the sagittal T1 profile,
     and source-mesh ranges (pons 22.7–39.9%, midbrain 38.6–48.9%).
   - caudal medulla: mapped from bilateral cerebellar mesh cross-section area
     and native medullary mesh range. The first appreciable MRI cerebellum
     (z -68…-64) now lands at the native cerebellar floor (~14–15.3%);
     the wide bilateral footprint at z -62…-49 lands between 15.8–20.1%.
     Below that, added reference planes show medulla without cerebellum;
     the prior z -62 -> model 2% compared the wrong tissues.
   Some other nuclei (notably putamen) do not admit the same monotonic
   single-axis correspondence in these distinct anatomy representations. */
(function(root){'use strict';
 const anchors=[
   [-76,1.1],[-74,4.1],[-72,7.2],[-70,10.6],[-68,14.0],
   [-67,14.4],[-66,14.7],[-65,15.0],[-64,15.2],
   [-63,15.4],[-62,15.8],[-59,16.9],[-55,18.2],[-53,18.5],
   [-51,19.0],[-49,19.9],[-46,21.5],[-41,23.1],
   [-35,25.1],[-32,28.7],[-29,31.4],[-26,35.2],
   [-20,39.5],[-16,42.5],[-11,46.3],[-.1,50.6],
   [1.7,51.4],[6,53.3],[10.5,55.5],[12.8,56.5],[17.4,61.7],[20.1,64.6],
   [32,74],[54,87],[79,99.8]
 ];
 function stepAt(z){
   if(!Number.isFinite(z))return null;
   if(z<=anchors[0][0])return anchors[0][1];
   for(let i=1;i<anchors.length;i++){
     const hi=anchors[i],lo=anchors[i-1];
     if(z<=hi[0])return lo[1]+(hi[1]-lo[1])*(z-lo[0])/(hi[0]-lo[0]);
   }
   return anchors[anchors.length-1][1];
 }
 // Whole-plane cue, not a segmentation: the two models are matched by
 // landmarks and a plane can include both structures at their junction.
 function regionAt(z){
   if(!Number.isFinite(z)||z>-9)return null;
   if(z>=-19)return {ja:'中脳',en:'Midbrain',id:'midbrain',
     note:'腹側の大脳脚底（脚底）には皮質脊髄路・皮質核路・皮質橋路が含まれます。薄い金色で脚底の参照範囲を示します。'};
   if(z>=-22)return {ja:'中脳―橋移行部',en:'Midbrain–pons junction',id:'mid-pons',
     note:'中脳と橋が移行する高さです。このMRI参照面では両者の境界を分離していません。'};
   if(z>=-40)return {ja:'橋',en:'Pons',id:'pons',
     note:'腹側の橋底部では、下行する縦走束が橋核と横走する橋小脳線維の間に分かれ、延髄側で再びまとまります。橋被蓋とは異なります。このMRIでは個別の縦走束の境界を区分していません。'};
   if(z>=-46)return {ja:'橋―延髄移行部',en:'Pontomedullary junction',id:'pons-medulla',
     note:'橋と延髄の移行帯です。別標本への高さ照合では、構造境界がすべて一致するわけではありません。'};
   return {ja:'延髄',en:'Medulla oblongata',id:'medulla',
     note:'前正中裂の両側、腹側の延髄錐体を皮質脊髄線維が下行します。錐体交叉はさらに尾側で起きます。MRIの錐体境界・交叉の線維位置は、この参照ラベルでは分離していません。'};
 }
 root.Mode2GuideMap=Object.freeze({stepAt,regionAt});
})(window);
