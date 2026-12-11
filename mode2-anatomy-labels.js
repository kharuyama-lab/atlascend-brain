/* Mode 2 labels are tied to selected routes and their visible, model-local geometry. */
(function(root){
'use strict';
const row=(key,ja,en,ids,description,clinical='')=>({key,ja,en,ids,description,clinical,color:'#b9cee3'});
const rows=[
 row('thalamus','視床','Thalamus',[425,423,290,194],'大脳皮質へ向かう情報の中継部です。後索―内側毛帯路と脊髄視床路の体幹・四肢の情報は、対側視床の腹側後外側核（VPL）で中継します。そこから別のニューロンが内包後脚・放線冠を通り、一次体性感覚野へ向かいます。','内包は線維の通り道、視床は中継する核です。小脳からの出力は主に運動に関わる視床領域へ向かいます。'),
 row('crus','大脳脚底','Crus cerebri',[352],'中脳の腹側、黒質の前方です。皮質脊髄路・皮質核路・皮質橋路などの皮質から下る線維が通ります。'),
 row('pons','橋','Pons',[312],'腹側の橋底部では、下行する皮質脊髄線維は、橋核と横走線維の間で小束に分かれます。皮質橋線維は同側の橋核で中継し、別の線維が交叉して反対側の中小脳脚へ向かいます。'),
 row('pyramid','延髄錐体','Medullary pyramid',[327],'延髄の腹側正中寄りを皮質脊髄線維が下ります。尾側で主成分が錐体交叉を経て反対側の外側索へ向かいます。','背側の薄束核・楔状束核から始まる感覚交叉とは別です。'),
 row('precentral','中心前回','Precentral gyrus',[284],'一次運動野を含み、皮質脊髄路・皮質核路の代表的な起始部です。下行線維の起始はこの部位だけではありません。'),
 row('postcentral','中心後回','Postcentral gyrus',[269],'一次体性感覚野を含みます。視床で中継した身体の感覚情報が、内包後脚・放線冠を経てここに届きます。'),
 row('medulla','延髄','Medulla oblongata',[196],'脳幹の最下部です。腹側の錐体と、背側の薄束核・楔状束核を区別すると、皮質脊髄路と後索―内側毛帯路の異なる交叉を理解できます。'),
 row('lgn','外側膝状体','Lateral geniculate body',[161],'視床の後外側にある視覚の中継核です。ここから出る視放線が、同側の一次視覚野に向かいます。'),
 row('calcarine','鳥距溝','Calcarine sulcus',[45],'後頭葉内側面の溝です。一次視覚野がその周囲にあり、視放線が終わります。'),
 row('mcp','右中小脳脚','Right middle cerebellar peduncle',[203],'対側の橋核から来る橋小脳線維が小脳に入る経路です。皮質橋線維と橋小脳線維は橋核を挟む別のニューロンです。'),
 row('icp','右下小脳脚','Right inferior cerebellar peduncle',[129],'下肢などの入力はクラーク柱で中継し、後脊髄小脳路として同側の下小脳脚から小脳へ入ります。ここで示す枝のクラーク柱での中継は3Dの表示範囲外です。'),
 row('scp-left','左上小脳脚','Left superior cerebellar peduncle',[355],'代表枝は腰仙髄で交叉したのち、左上小脳脚から小脳に入り、小脳内で再交叉します。この例の脊髄での交叉は3Dの表示範囲外です。'),
 row('scp-right','右上小脳脚','Right superior cerebellar peduncle',[356],'右の歯状核を出た線維が通る区間です。中脳尾側で交叉して、対側の運動視床へ向かいます。'),
 row('red','赤核','Red nucleus',[292],'中脳被蓋にある核です。歯状核から運動視床へ向かう線維は、上小脳脚交叉の後に赤核周辺を通りますが、すべてが赤核で中継するわけではありません。'),
 row('vestibular','前庭神経核群','Vestibular nuclei',[432],'橋下部から延髄上部にかけて位置し、前庭脊髄路の起始に関わります。この3Dモデルでは内側核と外側核の境界を分けていません。'),
 row('facial','顔面神経核','Facial motor nucleus',[215],'橋下部の運動核です。顔面筋を支配し、皮質核路から入力を受けます。核の近くを通る顔面神経の線維や末梢の神経とは区別します。'),
 row('alic','内包前脚','Anterior limb of internal capsule',[],'尾状核頭とレンズ核の間にある白質です。前頭葉から橋核へ向かう前頭橋線維などが通ります。'),
 row('genu','内包膝付近','Genu of internal capsule',[],'内包前脚と後脚の間の屈曲部です。皮質核路が通る目印ですが、線維を膝だけに限定しません。'),
 row('plic','内包後脚','Posterior limb of internal capsule',[],'視床とレンズ核の間にある白質です。皮質脊髄路などの下行線維と、視床から体性感覚野へ向かう線維が通ります。視床の中継部とは別です。'),
 row('corona','放線冠','Corona radiata',[],'内包と大脳皮質の間で扇状に広がる白質です。皮質から下行する線維と視床から皮質へ向かう線維の両方が通ります。'),
 row('subthalamic','視床下核','Subthalamic nucleus',[346],'視床の下にある、大脳基底核回路の構成要素です。体性感覚を中継する視床VPLとは別の構造です。'),
 row('nigra','黒質','Substantia nigra',[344],'中脳にあり、腹側の大脳脚底と背側の被蓋の間に位置します。大脳脚底と黒質は別の構造です。')
];
const parts=Object.fromEntries(rows.map(p=>[p.key,p]));
// A region without its own mesh uses a point on the displayed teaching trace.
// Brain coordinates follow Mode2Teaching's existing representative route;
// the cord targets use its section-relative coordinates, not MRI voxels.
function detail(key,ja,en,description){
 parts[key]=row(key,ja,en,[],description);
}
detail('m1','中心前回（運動皮質）','Precentral gyrus · primary motor cortex','中心前回の一次運動野に置いた皮質脊髄路の代表起始です。前索・側索へ分かれる成分の起始をこの一点に限定するものではありません。');
detail('vpl','視床VPL（中継）','VPL nucleus of the thalamus','体幹・四肢の感覚を3次ニューロンへ中継します。ここから一次体性感覚野へ向かうのは別のニューロンです。3DではVPL領域の代表点を示します。');
detail('vpl-output','視床VPL（起始）','VPL origin of somatosensory thalamocortical fibers','視床VPLを起始とする上視床放線の体性感覚成分です。中心後回の一次体性感覚野へ向かいます。');
detail('basilar','橋底部','Basilar pons','皮質の下行線維は橋底部を通ります。皮質脊髄路では、橋核と横走線維の間で束が分散して再び集まります。');
detail('pyr-cross','錐体交叉','Pyramidal decussation','延髄尾側で皮質脊髄線維の主成分が正中を越えます。内弓状線維の感覚交叉とは別です。');
detail('cst-ant-horn','脊髄前角','Anterior horn of spinal cord','下降線維が介在ニューロンや運動ニューロンへ入力する領域です。頸髄の代表例を示します。');
detail('ipsi-lateral','同側側索','Ipsilateral lateral funiculus','錐体交叉を通らず同側の側索を下る外側皮質脊髄線維の代表例です。');
detail('ant-funiculus','同側前索','Ipsilateral anterior funiculus','前皮質脊髄線維は錐体交叉では交叉せず、同側前索を下ります。終止髄節で対側へ渡る成分もあります。');
detail('frontal-origin','前頭葉（代表起始）','Frontal cortex · illustrative origin','皮質橋路のうち、ここでは前頭葉から同側の橋核へ向かう前頭橋路の例を示しています。');
detail('cortical-bulbar-origin','中心前回（顔・舌の運動野）','Precentral gyrus · face and tongue representation','中心前回の顔面・舌の運動領域から脳幹の運動核へ向かう代表枝です。');
detail('pons-nuclei','橋核（中継）','Pontine nuclei','前頭葉などからの皮質橋線維が同側で終わります。次のニューロンが橋内で交叉して対側の中小脳脚へ向かいます。');
detail('pons-cross','橋小脳線維の交叉','Crossing of pontocerebellar fibers','交叉するのは橋核を出た橋小脳線維で、皮質橋線維そのものではありません。');
detail('right-cb','右小脳皮質','Right cerebellar cortex','この経路の小脳側の代表終止点です。');
detail('hypoglossal','舌下神経核領域','Hypoglossal nucleus','延髄背側寄りの運動核です。皮質核路から投射を受けます。図は代表枝で、舌筋への投射は片側だけに限りません。');
detail('reticular-pons','橋網様体','Pontine reticular formation','網様体脊髄路の代表的な起始領域です。');
detail('reticular-funiculus','脊髄前索','Anterior funiculus of the spinal cord','橋網様体から下る代表枝が通る白質です。網様体脊髄路の全線維がこの部位だけを通るわけではありません。');
detail('reticular-medulla','延髄網様体','Medullary reticular formation','網様体脊髄路のもう一つの起始領域です。');
detail('lv-nucleus','外側前庭神経核領域','Lateral vestibular nucleus','主に同側へ下る外側前庭脊髄路の起始領域です。');
detail('mv-nucleus','内側前庭神経核領域','Medial vestibular nucleus','内側前庭脊髄路の起始領域です。');
detail('vest-anterolateral','同側前外側部','Ipsilateral anterolateral spinal cord','外側前庭脊髄路が起始と同じ側を下る代表区間です。');
detail('mlf','内側縦束（下行成分）','Descending fibers in the medial longitudinal fasciculus','内側前庭脊髄線維が内側縦束を経て主に頸髄へ下ります。内側縦束全体を示しているわけではありません。');
detail('gracile-fasciculus','薄束','Gracile fasciculus','下肢・下部体幹の一次感覚線維が、同側後索の内側を延髄の薄束核へ上行します。');
detail('cuneate-fasciculus','楔状束','Cuneate fasciculus','上肢・上部体幹の一次感覚線維が、同側後索の外側を延髄の楔状束核へ上行します。');
detail('gracile','薄束核（中継）','Gracile nucleus','延髄背側で下肢・下部体幹の入力が中継します。');
detail('cuneate','楔状束核（中継）','Cuneate nucleus','延髄背側で上肢・上部体幹の入力が中継します。');
detail('sens-cross','内弓状線維の交叉','Sensory decussation','薄束核・楔状束核を出た線維が、延髄で正中を越えて内側毛帯を形成します。');
detail('ml','内側毛帯','Medial lemniscus','延髄で交叉した体性感覚の線維が上行して、視床VPLに向かいます。');
detail('dorsal-horn','脊髄後角（中継）','Dorsal horn of spinal cord','痛覚・温度覚などの一次求心線維が二次ニューロンへ中継します。');
detail('white-commissure','前白交連（交叉）','Anterior white commissure','後角で中継した線維が脊髄の正中を越えます。');
detail('anterolateral','前外側索','Anterolateral funiculus','交叉後の脊髄視床線維が脊髄の前外側を上行します。');
detail('lateral-funiculus','側索背外側','Dorsolateral funiculus','後脊髄小脳路が同側の側索背外側を上行します。');
detail('ventral-funiculus','側索腹外側','Ventrolateral funiculus','代表的な前脊髄小脳路は脊髄で交叉し、対側の側索腹外側を上行します。');
detail('cb-recross','小脳内の再交叉','Re-crossing in the cerebellum','代表枝は上小脳脚から入り、小脳内で再び正中を越えます。');
detail('meyer','マイヤーループ','Meyer loop','視放線の一部は側頭葉白質を前方へ回り込んでから後頭葉へ向かいます。');
detail('dentate','歯状核','Dentate nucleus','小脳の深部核で、この小脳出力経路の起始です。表示は歯状核領域の代表点です。');
detail('scp-cross','上小脳脚交叉','Decussation of the superior cerebellar peduncle','歯状核を出た線維は中脳尾側で交叉します。前脊髄小脳路の小脳内再交叉とは別です。');
detail('red-vicinity','赤核周囲','Red nucleus region','運動視床に向かう代表枝が通過する領域です。赤核で必ず中継するという意味ではありません。');
detail('motor-thalamus','運動視床','Motor thalamus','小脳からの出力が達する視床の運動関連領域です。感覚路の視床VPLとは異なります。');
const C=(t,x,z)=>['c',t,x,z];
const at=(key,target,branch='')=>({key,target,branch});
const waypoint=(key,legacy)=>({key,legacy});
const commonCST=[
 waypoint('m1','一次運動野（手領域の例）'),waypoint('corona','放線冠'),waypoint('plic','内包後脚'),
 at('crus',[18.3,76.5,.7]),waypoint('basilar','橋底部'),at('pyramid',[2.7,25,-13])
];
const I=root.Mode2TeachingData.ids;
// Ordered for visibility: key distinction first, then route-specific sites.
// A shared label is emitted once and uses only currently visible candidate routes.
const byRoute=Object.assign(Object.create(null),{
 [I.cst]:[commonCST[2],...commonCST.filter((_,i)=>i!==2),waypoint('pyr-cross','錐体交叉（延髄尾側）'),waypoint('cst-ant-horn','脊髄前角')],
 [I.uc]:[commonCST[2],...commonCST.filter((_,i)=>i!==2),at('ipsi-lateral',C(.42,.60,-.27))],
 [I.ac]:[commonCST[2],...commonCST.filter((_,i)=>i!==2),at('ant-funiculus',C(.42,.17,.60))],
 [I.cb]:[at('genu',[19,94,4]),at('facial',[-4.8,42,-10.5],'対側投射'),at('hypoglossal',[-1.7,29.7,-22.5],'舌下神経核'),at('cortical-bulbar-origin',[51,122,5]),at('crus',[10.639,78.299,3.705]),at('basilar',[5.3,47,-7.1])],
 [I.cp]:[at('pons-nuclei',[5,46,-7.3],'前頭葉'),at('alic',[18,91,15]),at('frontal-origin',[36,127,24]),at('corona',[24,102,17]),at('crus',[9,73,6]),at('pons-cross',[0,45,-6.1],'橋底部で交叉'),at('mcp',[-16.1,50.2,-14]),at('right-cb',[-38,34,-46])],
 [I.rs]:[at('reticular-pons',[4.6,56,-12]),at('reticular-medulla',[6.5,34,-17]),at('reticular-funiculus',C(.92,.39,.43))],
 [I.lv]:[at('lv-nucleus',[6.3,51,-10.5]),at('vest-anterolateral',C(.29,.65,.36))],
 [I.mv]:[at('mv-nucleus',[3.6,49,-10.5]),at('mlf',[1.8,34,-15.8])],
 [I.dc]:[at('vpl',[-22,89,-16],'感覚交叉'),at('cuneate',[5.5,23,-25.4],'上肢'),at('gracile',[1.9,21,-26],'下肢'),at('sens-cross',[-.7,27,-17.4],'感覚交叉'),at('ml',[-7.9,57,-6.7],'感覚交叉'),at('postcentral',[-35,145,-31],'別ニューロン'),at('gracile-fasciculus',C(.54,.13,-.73),'下肢'),at('cuneate-fasciculus',C(.37,.42,-.61),'上肢')],
 [I.st]:[at('vpl',[-22,89,-16],'対側前外側索 → 視床'),at('dorsal-horn',C(.735,.32,-.38),'頸髄後角'),at('white-commissure',C(.665,0,.18),'頸髄の前白交連'),at('anterolateral',C(.58,-.69,.40),'頸髄の前白交連'),at('postcentral',[-36.6,145,-31],'別ニューロン')],
 [I.str]:[at('vpl',[22,89,-16]),at('postcentral',[35,145,-31]),at('corona',[27,111,-14])],
 [I.or]:[at('lgn',[29,86,-20]),at('meyer',[42,66,8],'マイヤーループ'),at('calcarine',[11,79,-84],'マイヤーループ')],
 [I.ds]:[at('icp',[19,46.2,-31.7]),at('lateral-funiculus',C(.37,.78,-.36)),at('right-cb',[16,37,-53])],
 [I.vs]:[at('scp-left',[-6.3,60.2,-15.2]),at('ventral-funiculus',C(.40,-.75,.48)),at('cb-recross',[0,45.5,-43]),at('right-cb',[11,45,-46])],
 [I.dt]:[at('dentate',[22,48,-43]),at('scp-right',[6.3,54.2,-20.8]),at('scp-cross',[0,70.2,-6.4]),at('red-vicinity',[-9,77,-3.5]),at('motor-thalamus',[-17.8,86,-7.2])]
});
function forRoutes(ids){
 const out=new Map();
 const active=Array.from(new Set(ids)).filter(id=>Object.hasOwn(byRoute,id));
 const depth=Math.max(0,...active.map(id=>byRoute[id].length));
 // Place each visible route's key landmark before lower-priority waypoints
 // from another route. Otherwise the first selected route takes the space.
 for(let n=0;n<depth;n++){
   for(const id of active){
     const spec=byRoute[id][n];
     if(!spec)continue;
     const part=spec.key==='vpl'&&!ids.includes(I.dc)&&!ids.includes(I.st)?parts['vpl-output']:parts[spec.key];
     if(!out.has(spec.key))out.set(spec.key,{...part,anchors:[]});
     out.get(spec.key).anchors.push({id,...spec});
   }
 }
 return [...out.values()];
}
root.Mode2AnatomyLabels={parts,forRoutes,byRoute};
})(typeof window==='undefined'?globalThis:window);
