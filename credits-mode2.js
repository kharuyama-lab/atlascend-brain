(() => {
 const host=document.getElementById('mode2-references');
 const names=['皮質橋路','外側皮質脊髄路','外側皮質脊髄路・非交叉成分','前皮質脊髄路','皮質核路','網様体脊髄路','外側前庭脊髄路','内側前庭脊髄路','後索―内側毛帯路','脊髄視床路','後脊髄小脳路','前脊髄小脳路','内側毛帯','上視床放線','視放線','歯状核赤核視床路'];
 Object.entries(window.Mode2TractNotes||{}).forEach(([id,notes],i)=>{
  const heading=document.createElement('h3'),ul=document.createElement('ul');
  heading.textContent=names[i]||id; host.append(heading,ul);
  const refs=[...notes.sources];
  const td=window.Mode2Teaching;
  const k=Object.entries(td?.ids||{}).find(([,value])=>value===id)?.[0];
  const humanTitles={motor:'UTHealth Neuroscience Online：下行運動路',sensory:'UTHealth Neuroscience Online：体性感覚路',sensoryLevels:'UTHealth Neuroscience Online：脊髄・脳幹レベルの感覚路',cerebellum:'UTHealth Neuroscience Online：小脳',spinoCerebellar:'NCBI Bookshelf：脊髄小脳路',spinoLab:'ウィスコンシン大学：脊髄小脳路の図',visual:'UTHealth Neuroscience Online：視放線',bulbar:'NCBI Bookshelf：皮質核路',dentate:'ウィスコンシン大学：歯状核',crossing:'ウィスコンシン大学：上小脳脚交叉',uncrossed:'Usudaら：非交叉線維の拡散MRI',acst:'Nathanら：皮質脊髄路のヒト病理',reticular:'Nathanら：網様体脊髄路のヒト病理',vestibular:'Jangら：前庭脊髄路の拡散MRI',duke:'Adilら：ヒト脳幹連続断面・MRIアトラス',bsseg:'BrainstemSeg：ヒト拡散MRIの参照'};
  for(const id of td?.meta[k]?.[2]||[]){
   const url=td.source[id]; if(!refs.some(r=>r.url===url))refs.push({url,title:humanTitles[id]});
  }
  const diagram=id==='Corticospinal tract'?window.Mode2CSTCrossingStudy?.render('left'):window.Mode2OtherTractTopology?.render(id,'left');
  if(diagram?.source&&!refs.some(s=>s.url===diagram.source))refs.push({title:'走行模式図の資料',url:diagram.source});
  for(const {title,url} of refs){
   const li=document.createElement('li'),a=document.createElement('a');
   a.textContent=title;a.href=url;a.target='_blank';a.rel='noopener noreferrer';li.append(a);ul.append(li);
  }
 });
})();
