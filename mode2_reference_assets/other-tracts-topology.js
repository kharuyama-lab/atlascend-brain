/* Original teaching diagrams; explicitly NOT mapped onto any atlas coordinates. */
(function (global) {
  "use strict";
  const disclaimer = "模式図：左右・中継・交叉の関係のみ。断面上の位置・距離・線維数ではありません。";
  const routes = Object.freeze({
    "Dorsal column–medial lemniscus pathway": {
      name:"後索―内側毛帯路",
      colors:["#A886FF"],
      title:"後索―内側毛帯路：延髄で交叉",
      detail:"後索の一次線維は入力と同側。延髄の薄束核・楔状束核で中継した二次線維が内弓状線維として交叉し、対側の内側毛帯を上行する代表経路です。",
      source:"https://www.anatomyatlases.org/MicroscopicAnatomy/Section17/Plate17329.shtml",
      nodes:[
        ["脊髄神経節","一次ニューロン",0,0],
        ["薄束核／楔状束核","延髄で中継",0,1],
        ["視床 VPL","対側で中継",1,3],
        ["一次体性感覚野","対側",1,4]
      ],
      legs:[
        [0,1,"後索 · 同側",false],
        [1,2,"内弓状線維で交叉 → 内側毛帯",true],
        [2,3,"視床皮質線維",false]
      ]
    },
    "Spinothalamic tract": {
      name:"脊髄視床路",
      colors:["#FF6687"],
      title:"脊髄視床路：脊髄で交叉",
      detail:"身体からの痛覚・温度覚入力の代表例。一次線維は同側後角で中継し、二次線維が前白交連を経て対側前外側系を上行します。交叉する髄節数や全投射先を限定する図ではありません。",
      source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC6702412/",
      nodes:[
        ["脊髄神経節","一次ニューロン",0,0],
        ["脊髄後角","同側で中継",0,1],
        ["視床 VPL","対側での中継の一例",1,3],
        ["一次体性感覚野","対側",1,4]
      ],
      legs:[
        [0,1,"後根から入髄",false],
        [1,2,"前白交連で交叉 → 前外側系",true],
        [2,3,"視床皮質線維",false]
      ]
    },
    "Uncrossed lateral corticospinal component": {
      name:"外側皮質脊髄路・非交叉成分",
      colors:["#79b9fb"],
      title:"外側皮質脊髄路：非交叉成分の候補",
      detail:"成人ヒト拡散MRIで報告された候補の模式図です。起始皮質と同側の背外側索への再構成を示します。束の境界・割合・終止部位・機能は、ここでは確定しません。",
      source:"https://pubmed.ncbi.nlm.nih.gov/40902803/",
      origin:"起始側",
      nodes:[["運動関連皮質","起始側",0,0],["延髄錐体","交叉しない候補",0,2],["脊髄背外側索","同側を通る候補",0,4]],
      legs:[[0,1,"皮質脊髄線維",false,true],[1,2,"錐体交叉で渡らない候補",false,true]]
    },
    "Lateral vestibulospinal tract": {
      name:"外側前庭脊髄路",
      colors:["#71cfa7"],
      title:"外側前庭脊髄路：主に同側へ",
      detail:"主に外側前庭核から同側へ下る概略です。ヒト病理研究では下行位置が髄節によって変化しており、この模式図では脊髄内の位置や終止髄節を固定しません。",
      source:"https://doi.org/10.1093/brain/119.6.1809",
      origin:"起始側",
      nodes:[["外側前庭核","主な起始",0,0],["脊髄の姿勢調節回路","主に同側",0,4]],
      legs:[[0,1,"外側前庭脊髄路 · 主に同側",false]]
    },
    "Medial vestibulospinal tract": {
      name:"内側前庭脊髄路",
      colors:["#a2e995"],
      title:"内側前庭脊髄路：左右に投射",
      detail:"主に内側前庭核周辺から頭頸部の安定化に関わる両側性の投射を示します。両側への関係は模式的。ヒト拡散MRIでの再構成は個々の交叉線維、内側縦束内の境界、正確な終止髄節を確定しません。",
      source:"https://pmc.ncbi.nlm.nih.gov/articles/PMC5996120/",
      origin:"起始側",
      nodes:[["内側前庭核周辺","主な起始",0,0],["頸髄の回路","同側への投射",0,4],["頸髄の回路","対側への投射",1,4]],
      legs:[[0,1,"同側への投射",false,true],[0,2,"対側への投射",true,true]]
    },
    "Dorsal spinocerebellar tract": {
      name:"後脊髄小脳路",
      colors:["#74d8e6","#39c9b4"],
      title:"後脊髄小脳路：同側の小脳へ",
      detail:"下肢・体幹からの入力の代表例。クラーク柱で中継し、同側側索の背外側から下小脳脚を通ります。入力髄節と中継髄節を同一とは限らず、上肢の楔状束小脳路とは別です。",
      source:"https://www.neuroanatomy.wisc.edu/sc97/text/p3/Pathway.htm",
      nodes:[["脊髄神経節","下肢・体幹からの入力",0,0],["クラーク柱","同側で中継",0,2],["同側小脳","下小脳脚から入る",0,4]],
      legs:[[0,1,"一次求心線維",false],[1,2,"背外側の側索 → 下小脳脚",false]]
    },
    "Optic radiation": {
      name:"視放線",
      colors:["#f1a5d3"],
      title:"視放線：視床から同側後頭葉へ",
      detail:"視交叉より後方の区間です。視放線の側頭葉を通る成分は側脳室下角の外側・屋根近傍を経て後方に向かいますが、模式図では実際の走行、Meyerループの位置と端点を描いていません。",
      source:"https://pubmed.ncbi.nlm.nih.gov/15540910/",
      nodes:[
        ["外側膝状体","視床",0,0],
        ["一次視覚野","同側の後頭葉",0,4]
      ],
      legs:[[0,1,"視放線 · この区間では交叉なし",false]]
    }
  });
  function esc(value) {
    return String(value).replace(/[&<>"']/g,s=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[s]));
  }
  function render(routeId, origin="left") {
    const r = Object.prototype.hasOwnProperty.call(routes,routeId) ? routes[routeId] : null;
    if (!r || !["left","right"].includes(origin)) return null;
    const center=origin==="left"?[110,290]:[290,110];
    const top=i=>52+i*53;
    const legs=r.legs.map(([a,b,txt,cross,uncertain],i)=>{
      const n=r.nodes[a],m=r.nodes[b],xa=center[n[2]],xb=center[m[2]],ya=top(n[3])+26,yb=top(m[3])-4;
      const color=r.colors[i]||r.colors[0];
      let path;
      if(cross){
        const elbow=ya+22;
        path=`M ${xa} ${ya} V ${ya+4} C ${xa} ${elbow},${xb} ${elbow},${xb} ${elbow+12} V ${yb-7}`;
      } else path=`M ${xa} ${ya} V ${yb-7}`;
      return `<path d="${path}" stroke="${color}" stroke-width="3" ${uncertain?'stroke-dasharray="5 4"':''} fill="none"/><path d="M ${xb-4} ${yb-9} L ${xb} ${yb-3} L ${xb+4} ${yb-9}" stroke="${color}" stroke-width="2" fill="none"/><text x="200" y="${cross?ya+4:((ya+yb)/2+4)}" text-anchor="middle" font-size="10" fill="${color}" paint-order="stroke" stroke="#16243a" stroke-width="4">${esc(txt)}</text>`;
    }).join("");
    const nodes=r.nodes.map(([name,sub,side,row])=>{
      const x=center[side], y=top(row);
      return `<rect x="${x-70}" y="${y-7}" width="140" height="32" rx="6" fill="#2b3e57" stroke="#8098b0"/><text x="${x}" y="${y+6}" text-anchor="middle" fill="#fff" font-size="11">${esc(name)}</text><text x="${x}" y="${y+18}" text-anchor="middle" fill="#b3c7da" font-size="9">${esc(sub)}</text>`;
    }).join("");
    const parts=r.legs.some(l=>l[3])?
      '<path d="M200 44 V292" stroke="#7386a0" stroke-dasharray="3 6" opacity=".42"/>':"";
    const first=r.origin||(routeId==="Optic radiation"?"起点":"入力側");
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 325" width="100%" role="img" aria-label="${esc(r.title+"。"+disclaimer)}" font-family="system-ui,sans-serif"><rect width="400" height="325" rx="8" fill="#16243a"/><text x="200" y="18" text-anchor="middle" fill="#fff" font-size="14" font-weight="700">${esc(r.title)}</text><text x="110" y="36" text-anchor="middle" fill="#d7e3ef" font-size="10">左${origin==="left"?"（"+first+"）":""}</text><text x="290" y="36" text-anchor="middle" fill="#d7e3ef" font-size="10">右${origin==="right"?"（"+first+"）":""}</text>${parts}${legs}${nodes}<text x="200" y="313" text-anchor="middle" fill="#b9c9d9" font-size="10">${esc(disclaimer)}</text></svg>`;
    return {svg,title:r.title,detail:r.detail,source:r.source,disclaimer};
  }
  global.Mode2OtherTractTopology=Object.freeze({ids:Object.freeze(Object.keys(routes)),render});
})(typeof window === "undefined" ? globalThis : window);
