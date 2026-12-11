/* Mode 2 teaching landmarks are independent of the legacy Mode 1 waypoint
 * list. 3D labels require a native anatomical anchor; sectional-only regions
 * are never projected into the 3D map from the separate MRI template. */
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
 row('icp','右下小脳脚','Right inferior cerebellar peduncle',[129],'延髄と小脳をつなぎます。後脊髄小脳路は同側の下小脳脚を通って小脳へ入ります。'),
 row('scp-left','左上小脳脚','Left superior cerebellar peduncle',[355],'この図の前脊髄小脳路は、すでに脊髄で交叉し、左上小脳脚から小脳に入ります。小脳内で再交叉する代表例です。'),
 row('scp-right','右上小脳脚','Right superior cerebellar peduncle',[356],'右の歯状核を出た線維が通る区間です。中脳尾側で交叉して、対側の運動視床へ向かいます。'),
 row('red','赤核','Red nucleus',[292],'中脳被蓋にある核です。歯状核から運動視床へ向かう線維は、上小脳脚交叉の後に赤核周辺を通りますが、すべてが赤核で中継するわけではありません。'),
 row('vestibular','前庭神経核群','Vestibular nuclei',[432],'橋下部から延髄上部にかけて位置し、前庭脊髄路の起始に関わります。この3Dモデルでは内側核と外側核の境界を分けていません。'),
 row('facial','顔面神経核','Facial motor nucleus',[215],'橋下部の運動核です。顔面筋を支配し、皮質核路から入力を受けます。核の近くを通る顔面神経の線維や末梢の神経とは区別します。'),
 row('alic','内包前脚','Anterior limb of internal capsule',[],'尾状核頭とレンズ核の間にある白質です。前頭葉から橋核へ向かう前頭橋線維などが通ります。'),
 row('genu','内包膝','Genu of internal capsule',[],'内包前脚と後脚の間の屈曲部です。皮質核路が通る目印ですが、線維を膝だけに限定しません。'),
 row('plic','内包後脚','Posterior limb of internal capsule',[],'視床とレンズ核の間にある白質です。皮質脊髄路などの下行線維と、視床から体性感覚野へ向かう線維が通ります。視床の中継部とは別です。'),
 row('corona','放線冠','Corona radiata',[],'内包と大脳皮質の間で扇状に広がる白質です。皮質から下行する線維と視床から皮質へ向かう線維の両方が通ります。'),
 row('subthalamic','視床下核','Subthalamic nucleus',[346],'視床の下にある、大脳基底核回路の構成要素です。体性感覚を中継する視床VPLとは別の構造です。'),
 row('nigra','黒質','Substantia nigra',[344],'中脳にあり、腹側の大脳脚底と背側の被蓋の間に位置します。大脳脚底と黒質は別の構造です。')
];
const parts=Object.fromEntries(rows.map(p=>[p.key,p]));
// Source model points on a verified corridor shared by the label and the
// displayed tract, not the midpoint of the encompassing mesh box.
parts.mcp.point=[-.0161,1.589,-.014];
parts.icp.point=[-.019,1.585,-.0317];
parts['scp-left'].point=[.0062,1.594,-.0198];
parts['scp-right'].point=[-.0063,1.593,-.0208];
const motor=['Corticospinal tract','Uncrossed lateral corticospinal component','Anterior corticospinal tract','Corticobulbar tract'];
const byRoute={
 'Corticobulbar tract':['facial'],
 'Corticopontine tract':['mcp'],
 'Reticulospinal tract':['medulla'],
 'Lateral vestibulospinal tract':['vestibular'],
 'Medial vestibulospinal tract':['vestibular'],
 'Dorsal column–medial lemniscus pathway':['postcentral','medulla'],
 'Spinothalamic tract':['postcentral'],
 'Superior thalamic radiation':['postcentral'],
 'Optic radiation':['lgn','calcarine'],
 'Dorsal spinocerebellar tract':['icp'],
 'Ventral spinocerebellar tract':['scp-left'],
 'Dentatorubrothalamic tract':['scp-right','red']
};
function forRoutes(ids){
 const keys=['thalamus','crus','pons','pyramid'];
 if(ids.some(id=>motor.includes(id)))keys.push('precentral');
 for(const id of ids)keys.push(...(byRoute[id]||[]));
 return [...new Set(keys)].map(key=>parts[key]);
}
root.Mode2AnatomyLabels={parts,forRoutes};
})(typeof window==='undefined'?globalThis:window);
