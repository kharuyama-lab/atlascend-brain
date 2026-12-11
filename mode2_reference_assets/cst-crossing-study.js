/* Original topology diagram, independent of the MRI and GLB coordinates. */
(function(){
 const tissue='<path d="M-41 4 C-43 -21 -31 -32 -9 -28 Q0 -20 9 -28 C31 -32 43 -21 41 4 C39 19 27 28 8 24 Q0 20 -8 24 C-27 28 -39 19 -41 4Z" fill="#53708a" stroke="#c1d4df"/>';
 const panel=(x,title,detail,overlay)=>`<g transform="translate(${x} 86)"><text y="-52" class="ttl">${title}</text><text y="-36" class="sub">前</text>${tissue}<path d="M0 -20 V20" stroke="#91a8b9" stroke-width="1" stroke-dasharray="3 4"/><text x="-48" y="4" class="sub">R</text><text x="48" y="4" class="sub">L</text><text y="41" class="sub">後</text>${overlay}<text y="64" class="sub">${detail}</text></g>`;
 const dot=(x,y)=>`<circle cx="${x}" cy="${y}" r="4.7" fill="#13BAFF" stroke="#ffffff" stroke-width="1.1"/>`;
 const example=(side)=>{
   const right=side==='right', left=right?'右':'左', opposite=right?'左':'右', mirror=right?-1:1;
   const across=`<g transform="scale(${mirror} 1)"><path d="M12 -17 C5 -15 5 -9 -1 -7 S-12 0 -19 10" stroke="#13BAFF" stroke-width="2.6" fill="none" stroke-dasharray="4 2"/><path d="M-16 4l-3 6 6-1" stroke="#13BAFF" stroke-width="2" fill="none"/></g>`;
   const title='錐体交叉：左右と前後の位置関係';
   const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 181" width="100%" role="img" aria-label="${title}。模式図でMRIとは別です。" font-family="system-ui,sans-serif" text-anchor="middle"><style>.ttl{font-size:12px;fill:#fbf5e8;font-weight:700}.sub{font-size:10px;fill:#cfe0ef}</style><rect width="390" height="181" fill="#16243a" rx="7"/><text x="195" y="16" class="ttl">${title}</text>${panel(66,'交叉の上',left+'の延髄錐体',dot(12*mirror,-17))}${panel(195,'延髄尾側','正中を越え背側へ',across)}${panel(324,'交叉の下',opposite+'の脊髄側索',dot(-28*mirror,9))}<text x="195" y="172" class="sub">上・中・下の関係を示す模式図（MRI・モデルとは別）</text></svg>`;
   return {svg,title,detail:`主に${left}の延髄錐体を下った線維が、延髄尾側の複数の高さで正中を越え、${opposite}脊髄の側索へ向かいます。断面上の距離や束の広さではありません。`,source:'https://pmc.ncbi.nlm.nih.gov/articles/PMC3615045/'};
 };
 window.Mode2CSTCrossingStudy=Object.freeze({render:example});
})();
