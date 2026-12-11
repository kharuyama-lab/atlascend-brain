/* Mode 2 compact control surface: no nested scrolling, all actions one touch. */
const m2small={padding:'6px 5px',borderRadius:7,border:'1px solid var(--hair)',background:'rgba(255,255,255,.72)',fontFamily:'var(--font)',fontWeight:700,fontSize:11,color:'var(--ink-soft)',cursor:'pointer',minWidth:0};
function M2Button({active,children,onClick,disabled=false,title}){return <button type="button" title={title} aria-pressed={!!active} disabled={disabled} onClick={onClick} className={'atlas-choice'+(active?' is-active':'')}>{children}</button>}
// The legacy catalog's cat field is also used elsewhere; keep this teaching order local.
const m2TractGroups=[
 ['運動系',[
   ['皮質由来',['Corticospinal tract','Uncrossed lateral corticospinal component','Anterior corticospinal tract','Corticobulbar tract']],
   ['脳幹由来',['Reticulospinal tract','Lateral vestibulospinal tract','Medial vestibulospinal tract']]
 ]],
 ['感覚系',[[null,['Dorsal column–medial lemniscus pathway','Spinothalamic tract','Superior thalamic radiation']],['視覚路',['Optic radiation']]]],
 ['小脳系',[[null,['Corticopontine tract','Dorsal spinocerebellar tract','Ventral spinocerebellar tract','Dentatorubrothalamic tract']]]]
];
const m2MainRouteIds=Object.freeze(m2TractGroups.flatMap(([,sections])=>sections.flatMap(([,ids])=>ids)));
const m2EmphasisIds=new Set([
 'Corticospinal tract','Dorsal column–medial lemniscus pathway','Spinothalamic tract'
]);
const m2TeachingRoutes=new Set(window.Mode2OtherTractTopology?.ids||[]);
const m2DisplayNames={on:'ON',fade:'Fade',off:'OFF'};
const m2DisplayNext={on:'Fade',fade:'OFF',off:'ON'};
const m2LabelNames={routes:'伝導路名',anatomy:'部位名',off:'OFF'};
const m2LabelNext={routes:'anatomy',anatomy:'off',off:'routes'};
const m2SideNames={left:'左',both:'両側',right:'右'};
const m2NextSide={left:'both',both:'right',right:'left'};
const m2NextContext={on:'fade',fade:'off',off:'on',mixed:'on'};
function M2Cycle({label,value,next,title,onClick}){
 return <button type="button" className="atlas-choice atlas-m2-cycle" title={[title,'次：'+next].filter(Boolean).join(' ')}
  aria-label={label+' '+value+'。押すと '+next} onClick={onClick}><span>{label}</span> <b>{value}</b></button>;
}
function M2ContextButton({label,state,onClick,title}){
 return <button type="button" className={'atlas-choice atlas-m2-cycle'+(state==='on'?' is-active':'')}
  aria-label={label+' '+m2DisplayNames[state]+'。押すと '+m2DisplayNext[state]}
  title={title}
  onClick={onClick}><span>{label}</span> <b>{m2DisplayNames[state]}</b></button>;
}
const m2AnatomyParts=[
 ['cortex','大脳皮質'],['white_matter','白質'],['deep_grey','深部灰白質'],['diencephalon','間脳・視床'],
 ['brainstem','脳幹'],['cerebellum','小脳'],['spinal','脊髄'],['ventricles','脳室'],
 ['arteries','脳動脈'],['veins_sinuses','静脈・静脈洞'],['cranial_nerves','脳神経'],['meninges_dura','髄膜・硬膜']
];
function Mode2Panel(p){
 const catalog=p.pathways||[];
 const panel=p.mode2Panel||'routes';
 const available=catalog.filter(t=>t.spatialStatus!=='notes-only'&&m2MainRouteIds.includes(t.id));
 const n=available.filter(t=>p.selectedTracts.includes(t.id)).length;
 const allRoutes=n===0?'OFF':n===available.length?'ON':'一部ON';
 const states=[...Object.values(p.mode2ContextParts||{}),...Object.values(p.mode2ContextHemis||{})];
 const allContext=states.every(x=>x===states[0])?states[0]:'mixed';
 const byId=new Map(catalog.map(t=>[t.id,t]));
 function renderRoute(id){
   const t=byId.get(id);if(!t)return null;
    const overlay=m2MainRouteIds.includes(t.id);
    const on=overlay&&p.selectedTracts.includes(t.id);
    const diagram=m2TeachingRoutes.has(t.id);
    const showNotes=()=>p.onInspectTract?.(t.id,diagram?'diagram':undefined);
    return <div key={t.id} className={'atlas-compact-item'+(m2EmphasisIds.has(t.id)?'':' atlas-m2-route-muted')} style={{'--m2-tract-color':t.color}}>
     {overlay?<button type="button" aria-label={t.ja+' '+(on?'ON':'OFF')} aria-pressed={on} className={'atlas-tract-toggle'+(on?' active':'')} onClick={()=>p.onToggleTract(t.id)}>{on?'ON':'OFF'}</button>
      :diagram?<button type="button" className="atlas-tract-toggle" aria-label={t.ja+'の走行模式図'} onClick={showNotes}>模式図</button>
      :<button type="button" className="atlas-tract-toggle" aria-label={t.ja+'の解説'} onClick={showNotes}>解説</button>}
     <button type="button" className="atlas-item-name atlas-m2-route-name" title={t.displayCaution||t.en} onClick={showNotes}>{t.ja}</button>
     <button type="button" aria-label={t.ja+'の説明を表示'} className="atlas-info-trigger" onClick={()=>p.onInspectTract?.(t.id)}>ⓘ</button>
    </div>;
 }
 return <section className="atlas-compact-body" aria-label="Mode 2 操作">
  <div className="atlas-section-title atlas-mode-reset-heading"><span>神経伝導路・脳血管</span><button type="button" className="atlas-choice atlas-panel-reset" onClick={p.onMode2Reset} title="Mode 2だけ初期表示に戻す">初期表示</button></div>
  <div className="atlas-segments">{[['routes','伝導路'],['territory','血管支配'],['lesion','病変モデル']].map(([id,l])=><M2Button key={id} active={panel===id} onClick={()=>p.onMode2PanelChange(id)}>{l}</M2Button>)}</div>
  {panel==='routes'&&<>
   <section className="atlas-m2-controls" aria-labelledby="m2-routes-heading">
   <h2 id="m2-routes-heading" className="atlas-m2-route-heading">伝導路の表示 <small>右身体の経路を基準</small></h2>
   <div className="atlas-cycle-grid atlas-m2-route-actions">
     <M2Cycle label="伝導路を一括" value={allRoutes} next={allRoutes==='ON'?'OFF':'ON'}
       onClick={allRoutes==='ON'?p.onClearTracts:p.onSelectAllTracts} />
     <M2Cycle label="名称ラベル" title="3Dの名称ラベル" value={m2LabelNames[p.pathwayLabelMode]} next={m2LabelNames[m2LabelNext[p.pathwayLabelMode]]}
       onClick={()=>p.onTogglePathwayLabels(m2LabelNext[p.pathwayLabelMode])} />
   </div>
   {m2TractGroups.map(([label,sections],i)=><details key={label} className="atlas-m2-tract-category"
     open={p.mode2Disclosures?.[label]??(label!=='小脳系')} onToggle={e=>p.onMode2Disclosure(label,e.currentTarget.open)}>
     <summary id={'m2-tract-category-'+i}>{label}</summary>
     <div className="atlas-compact-list" aria-labelledby={'m2-tract-category-'+i}>
       {sections.map(([origin,ids])=>origin==='脳幹由来'||origin==='視覚路'?
         <details key={origin} className="atlas-m2-route-subgroup atlas-m2-secondary-group"
           open={!!p.mode2Disclosures?.[origin]} onToggle={e=>p.onMode2Disclosure(origin,e.currentTarget.open)}>
           <summary>{origin}</summary><div className="atlas-m2-route-subgroup">{ids.map(renderRoute)}</div>
         </details>:
         <div key={origin||label} className="atlas-m2-route-subgroup">
           {origin&&<div className="atlas-m2-route-origin">{origin}</div>}{ids.map(renderRoute)}
         </div>)}
     </div>
   </details>)}
   </section>
  </>}
  {panel==='territory'&&<>
   <M2Cycle label="血管支配の左右" value={m2SideNames[p.territorySide]} next={m2SideNames[m2NextSide[p.territorySide]]} onClick={()=>p.onTerritorySide(m2NextSide[p.territorySide])} />
   <div className="atlas-section-title atlas-section-secondary">血管支配領域（複数選択可）</div>
   <div className="atlas-chip-grid">{(p.territories||[]).map(t=><M2Button key={t.id} title={t.summary} active={!!p.selectedTerritories?.includes(t.id)} onClick={()=>p.onToggleTerritory(t.id)}><i className="atlas-m2-territory-dot" style={{background:t.color}} aria-hidden="true" />{t.id}</M2Button>)}</div>
   <div className="atlas-compact-row"><span>表示</span><div className="atlas-segments"><M2Button onClick={p.onClearTerritories}>全OFF</M2Button><M2Button active={!!p.showSelectedArteries} onClick={()=>p.onToggleSelectedArteries(!p.showSelectedArteries)}>血管連動</M2Button></div></div>
   <div className="atlas-compact-row"><span>支配領域の不透明度</span><input aria-label="支配領域の不透明度" className="atlas-compact-range" type="range" min="0" max="1" step="0.02" value={p.territoryOpacity} onChange={e=>p.onTerritoryOpacity(Number(e.target.value))}/><b>{Math.round(p.territoryOpacity*100)}%</b></div>

  </>}
  {panel==='lesion'&&<Mode2LesionCompact {...p}/>}
   <section className="atlas-m2-controls" aria-labelledby="m2-context-heading">
   <h2 id="m2-context-heading">周辺組織の表示 <small>3Dのみ</small></h2>
   <div className="atlas-cycle-grid">
     <M2Cycle label="周辺組織を一括" value={m2DisplayNames[allContext]||'個別'} next={m2DisplayNames[m2NextContext[allContext]]}
       title="左右半球と全組織に同じ表示を適用します。" onClick={()=>p.onMode2ContextAll?.(m2NextContext[allContext])} />
     {[['left','左半球'],['right','右半球']].map(([side,label])=><M2ContextButton key={side} label={label} state={p.mode2ContextHemis?.[side]||(side==='left'?'on':'fade')}
       title="組織ごとの設定に重ねて適用。どちらかがOFFなら非表示、Fadeなら共通の不透明度。"
       onClick={()=>p.onCycleMode2ContextHemi?.(side)}/>)}
   </div>
   <div className="atlas-compact-row atlas-fade-opacity"><span>Fadeの不透明度</span><input aria-label="3D組織のFade不透明度" className="atlas-compact-range" type="range" min="0" max="1" step="0.01" value={p.mode2FadeOpacity} onChange={e=>p.onMode2FadeOpacity(Number(e.target.value))}/><b>{Math.round(p.mode2FadeOpacity*100)}%</b></div>
   <details className="atlas-m2-tract-category atlas-m2-context-disclosure"
     open={!!p.mode2Disclosures?.context} onToggle={e=>p.onMode2Disclosure('context',e.currentTarget.open)}>
   <summary>組織ごとの表示</summary>
   <div className="atlas-chip-grid" role="group" aria-label="3Dの組織ごとの表示">
    {m2AnatomyParts.map(([part,label])=><M2ContextButton key={part} label={label} state={p.mode2ContextParts?.[part]||'off'}
      title="押すごとに ON → Fade → OFF。Fadeには共通の不透明度を適用します。"
      onClick={()=>p.onCycleMode2ContextPart?.(part)}/>)}
   </div>
   </details>
   </section>
  {p.mode2SelectedCard}
 </section>;
}
function Mode2LesionCompact(p){
 const cases=(p.lesionCases||[]).filter(x=>x.kind!=='sah');
 const [info,setInfo]=React.useState(false);
 const c=cases.find(x=>x.id===p.selectedLesion);
 return <>
  <div className="atlas-compact-row"><span>病変</span><div className="atlas-segments"><M2Button active={!p.selectedLesion} onClick={()=>p.onSelectLesion(null)}>OFF</M2Button><span className="atlas-m2-lesion-side">左側</span></div></div>
  <div className="atlas-compact-row"><span>領域</span><div className="atlas-segments"><M2Button active={!!p.lesionShowTerritories} onClick={p.onToggleLesionTerritories}>支配領域 {p.lesionShowTerritories?'ON':'OFF'}</M2Button></div></div>
  <div className="atlas-section-title atlas-section-secondary">病変モデルを選択</div>
  <div className="atlas-compact-list">{cases.map(x=><M2Button key={x.id} active={p.selectedLesion===x.id} onClick={()=>{p.onSelectLesion(x.id);setInfo(true)}}>{x.ja}</M2Button>)}</div>
  {c&&<><button className="atlas-wide-action" onClick={()=>setInfo(v=>!v)}>{c.ja}　{info?'説明を閉じる':'ⓘ 説明'}</button>{info&&<div className="atlas-inline-detail">{c.site}。{c.desc}</div>}{c.artery&&<button className="atlas-wide-action" onClick={()=>p.onToggleRelatedTerritory(c.artery)}>関連血管領域：{c.artery}</button>}{!!c.tracts?.length&&<button className="atlas-wide-action" onClick={()=>p.onSetTracts(c.tracts.slice())}>関連する伝導路を表示</button>}</>}
 </>;
}
window.Mode2Panel=Mode2Panel;
window.Mode2MainRouteIds=Object.freeze(m2MainRouteIds);
