/* Brain Project - floating frosted control panel */

function BrainResourceLinks(){
  return <nav className="atlas-resource-links" aria-label="教材・サポート">
    <a href="https://forms.gle/WKhFqw2RV7Zh8rKs5" target="_blank" rel="noopener noreferrer" title="質問・不具合を報告">REPORT</a>
    <a href="manual.html" title="操作ガイド">TUTORIAL</a>
    <a href="install.html" title="端末にアイコンを追加">INSTALL</a>
    <a href="credits.html" target="_blank" rel="noopener noreferrer" title="出典・ライセンス">CREDITS</a>
  </nav>;
}

function Slider({ value, min = 0, max = 1, step = 0.01, onChange, color, label, suffix }) {
  const ref = React.useRef(null);
  const pct = ((value - min) / (max - min)) * 100;
  const set = (clientX) => {
    const r = ref.current.getBoundingClientRect();
    let t = (clientX - r.left) / r.width; t = Math.max(0, Math.min(1, t));
    let v = min + t * (max - min);
    v = Math.round(v / step) * step;
    onChange(Math.max(min, Math.min(max, v)));
  };
  const down = (e) => { e.preventDefault(); set(e.clientX); const mv = (ev) => set(ev.clientX); const up = () => { window.removeEventListener('pointermove', mv); window.removeEventListener('pointerup', up); }; window.addEventListener('pointermove', mv); window.addEventListener('pointerup', up); };
  return (
    <div>
      {label && <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
        <span style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--ink-soft)', whiteSpace: 'nowrap' }}>{label}</span>
        <span className="mono" style={{ fontSize: 11, color: 'var(--ink-faint)' }}>{suffix != null ? suffix : Math.round(value * 100) + '%'}</span>
      </div>}
      <div ref={ref} onPointerDown={down} style={{ position: 'relative', height: 22, display: 'flex', alignItems: 'center', cursor: 'pointer' }}>
        <div style={{ position: 'absolute', left: 0, right: 0, height: 5, borderRadius: 99, background: 'rgba(16,20,32,0.10)' }} />
        <div style={{ position: 'absolute', left: 0, width: pct + '%', height: 5, borderRadius: 99, background: color || 'var(--accent)' }} />
        <div style={{ position: 'absolute', left: 'calc(' + pct + '% - 9px)', width: 18, height: 18, borderRadius: 99, background: '#fff', boxShadow: '0 1px 3px rgba(10,14,28,0.3), 0 0 0 1px rgba(10,14,28,0.06)', border: '3px solid ' + (color || 'var(--accent)') }} />
      </div>
    </div>
  );
}

const LEVEL_COLOR = { Intro: 'var(--c-ventricles)', Core: 'var(--accent)', Advanced: 'var(--c-deep_grey)' };

/* ---------------- Systems (functional views) ---------------- */
function SystemsMode({ activeSystem, onStartSystem }) {
  return (
    <div style={{ padding: '0 10px 10px' }}>
      <p style={{ margin: '0 10px 12px', fontSize: 12, lineHeight: 1.5, color: 'var(--ink-faint)' }}>
        神経経路を段階的に強調表示します。確認したい系統を選択してください。説明文は一部英語のままです。
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
        {window.SYS.SYSTEMS.map(s => {
          const on = activeSystem === s.id;
          const accent = 'var(--c-' + (s.cat || 'cortex') + ')';
          return (
            <button key={s.id} onClick={() => onStartSystem(s.id)} style={{
              display: 'flex', alignItems: 'center', gap: 11, padding: '11px 12px', borderRadius: 12, textAlign: 'left', cursor: 'pointer',
              border: '1px solid ' + (on ? 'transparent' : 'var(--hair)'), background: on ? 'var(--ink)' : 'rgba(255,255,255,0.5)',
              color: on ? '#fff' : 'var(--ink)', transition: 'all .15s',
            }}>
              <span style={{ width: 26, height: 26, borderRadius: 8, flex: '0 0 auto', display: 'grid', placeItems: 'center',
                background: on ? 'rgba(255,255,255,0.14)' : accent + '33' }}>
                <span style={{ width: 9, height: 9, borderRadius: 99, background: accent, boxShadow: '0 0 8px ' + accent }} />
              </span>
              <span style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 2 }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontSize: 13.5, fontWeight: 700, letterSpacing: '-0.01em' }}>{(window.Mode1JP.systems[s.id]||[])[0] || s.label}</span>
                </span>
                <span style={{ display: 'block', fontSize: 11.5, lineHeight: 1.4, color: on ? 'rgba(255,255,255,0.7)' : 'var(--ink-faint)', textWrap: 'pretty' }}>{(window.Mode1JP.systems[s.id]||[])[1] || s.blurb}</span>
              </span>
              <span style={{ flex: '0 0 auto', display: 'grid', placeItems: 'center', width: 28, height: 28, borderRadius: 99, background: on ? 'var(--accent)' : 'transparent', color: on ? '#fff' : 'var(--ink-ghost)' }}>
                <Icon name={on ? 'pause' : 'play'} size={13} />
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- Learn (lesson library) ---------------- */
function LessonCard({ lesson, layout, completed, onOpen }) {
  const sys = window.SYS.SYSTEMS.find(s => s.id === lesson.system);
  const accent = sys ? 'var(--c-' + sys.cat + ')' : 'var(--accent)';
  const steps = sys ? sys.stages.length : 0;
  const lvlColor = LEVEL_COLOR[lesson.level] || 'var(--accent)';

  if (layout === 'list') {
    return (
      <button onClick={onOpen} style={{ display: 'flex', alignItems: 'center', gap: 11, width: '100%', padding: '10px 11px', borderRadius: 11, textAlign: 'left', cursor: 'pointer', border: '1px solid var(--hair)', background: 'rgba(255,255,255,0.5)' }}>
        <span style={{ width: 30, height: 30, borderRadius: 8, flex: '0 0 auto', display: 'grid', placeItems: 'center', background: accent + '33' }}>
          {completed ? <Icon name="checkCircle" size={16} style={{ color: '#3aa564' }} /> : <span style={{ width: 9, height: 9, borderRadius: 99, background: accent }} />}
        </span>
        <span style={{ flex: 1, minWidth: 0 }}>
          <span style={{ display: 'block', fontSize: 13, fontWeight: 700, color: 'var(--ink)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{lesson.title}</span>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-faint)' }}>{lesson.minutes} min · {steps} stages</span>
        </span>
        <Icon name="chevRight" size={15} style={{ color: 'var(--ink-ghost)', flex: '0 0 auto' }} />
      </button>
    );
  }
  return (
    <button onClick={onOpen} style={{ display: 'block', width: '100%', padding: '13px 14px 14px', borderRadius: 14, textAlign: 'left', cursor: 'pointer', border: '1px solid var(--hair)', background: 'rgba(255,255,255,0.55)', position: 'relative', overflow: 'hidden' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 9 }}>
        <span className="eyebrow" style={{ color: accent, letterSpacing: '0.1em' }}>{lesson.kicker}</span>
        <span style={{ flex: 1 }} />
        {completed && <Icon name="checkCircle" size={16} style={{ color: '#3aa564' }} />}
      </div>
      <div style={{ fontSize: 15.5, fontWeight: 800, letterSpacing: '-0.015em', color: 'var(--ink)', lineHeight: 1.18, marginBottom: 5, textWrap: 'pretty' }}>{lesson.title}</div>
      <div style={{ fontSize: 12.5, lineHeight: 1.45, color: 'var(--ink-soft)', marginBottom: 11, textWrap: 'pretty' }}>{lesson.subtitle}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, color: lvlColor, background: 'rgba(16,20,32,0.04)', padding: '3px 9px', borderRadius: 99 }}>
          <span style={{ width: 6, height: 6, borderRadius: 99, background: lvlColor }} />{lesson.level}
        </span>
        <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-faint)', display: 'inline-flex', alignItems: 'center', gap: 4 }}><Icon name="clock" size={11} />{lesson.minutes} min</span>
        <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-faint)' }}>· {steps} stages</span>
      </div>
    </button>
  );
}

function LearnMode({ completedSet, onOpenLesson }) {
  const [layout, setLayout] = React.useState('cards');
  const LESSONS = window.SYS.LESSONS;
  const done = LESSONS.filter(l => completedSet.has(l.id)).length;
  return (
    <div style={{ padding: '0 12px 12px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 12 }}>
        <span className="eyebrow" style={{ flex: 1 }}>{done} of {LESSONS.length} completed</span>
        <Segmented style={{ width: 70 }} value={layout} onChange={setLayout}
          options={[{ value: 'cards', icon: 'grid', label: '' }, { value: 'list', icon: 'list', label: '' }]} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: layout === 'list' ? 7 : 10 }}>
        {LESSONS.map(l => (
          <LessonCard key={l.id} lesson={l} layout={layout} completed={completedSet.has(l.id)} onOpen={() => onOpenLesson(l.id)} />
        ))}
      </div>
    </div>
  );
}

// Pair only matching structure IDs by anatomy label and learning branch.
function mode1PairedRows(items){
  const labels=new Map(),rows=[];
  for(const it of items){
    if(it.side!=='left'&&it.side!=='right'){
      rows.push({key:'single-'+it.id,wide:it});continue;
    }
    // The original atlas uses two spelling variants between the two sides.
    const name=it.category==='arteries'
      ? it.label.replace('Middle cerebral artery (M3-segment)','Middle cerebral artery (M3 segment)')
        .replace('Insular branches of middle cerebral artery (M2-segment)','Insular branches of middle cerebral artery (M2)')
      : it.label;
    const group=JSON.stringify([it.category,it.branch,name]);
    let pairs=labels.get(group);
    if(!pairs){pairs=[];labels.set(group,pairs);}
    let row=pairs.find(r=>!r[it.side]);
    if(!row){row={key:group+'-'+pairs.length};pairs.push(row);rows.push(row);}
    row[it.side]=it;
  }
  return rows;
}
function AtlasMode1Browser(props){
  const JP=window.Mode1JP;
  const [category,setCategory]=React.useState(null);
  const [middle,setMiddle]=React.useState(null);
  const groups=props.groups||[];
  const labelled=React.useMemo(()=>{
    const index=new Map();
    const all=groups.map(g=>{
      const buckets=new Map();
      for(const item of g.regions.flatMap(r=>r.items)){
        const path=JP.learningPath(item),branch=path.length===3?path[1]:null;
        const it={...item,path,leaf:path[path.length-1],branch};
        if(!buckets.has(branch))buckets.set(branch,[]);
        buckets.get(branch).push(it);index.set(it.id,it);
      }
      const byName=(a,b)=>a.leaf.localeCompare(b.leaf,'ja')||a.side.localeCompare(b.side);
      const order=JP.learningOrders[g.cat]||[];
      const rank=key=>{const i=order.indexOf(key);return i<0?order.length:i;};
      const branches=[...buckets].sort(([a],[b])=>rank(a)-rank(b))
        .map(([name,items])=>({name,items:items.sort(byName)}));
      return {...g,branches};
    });
    return {all,index};
  },[groups]);
  const selected=labelled.index.get(props.selectedId);
  React.useEffect(()=>{
    setCategory(selected?.category??null);setMiddle(selected?.branch??null);
  },[props.activePreset]);
  React.useEffect(()=>{
    if(selected){setCategory(selected.category);setMiddle(selected.branch);}
  },[props.selectedId]);
  const current=labelled.all.find(g=>g.cat===category)||labelled.all.find(g=>g.cat==='cortex')||labelled.all[0];
  const inSide=it=>window.Mode1Section.sideState(props.mode1Hemis,it.category,it.side)!=='off';
  const branches=(current?.branches||[]).map(g=>({...g,items:g.items.filter(inSide)})).filter(g=>g.items.length);
  const showDirect=branches.reduce((count,b)=>count+b.items.length,0)<=8;
  const openBranch=branches.find(b=>b.name===middle);
  const searching=!!props.search?.trim();
  const results=searching?labelled.all.flatMap(g=>g.branches.flatMap(b=>b.items.filter(it=>inSide(it)&&props.matchedIds?.has(it.id)))):[];
  const pathSelection=!searching&&selected?.category===current?.cat&&
    (showDirect||selected?.branch===middle)&&selected&&inSide(selected)?selected:null;
  const path=searching?['検索結果']:current?[current.label, ...(openBranch?.name?[openBranch.name]:[]), ...(pathSelection?[pathSelection.leaf]:[])]:[];
  const chooseCategory=cat=>{if(searching)props.setSearch('');setCategory(cat);setMiddle(null);};
  const pulseBranch=branch=>props.onPulseBranch?.(current.cat,branch.items.map(it=>it.id));
  const renderItem=(it,column)=>{
    if(!it)return null;
    const side=it.side==='left'?'左':it.side==='right'?'右':'';
    const state=props.nodeDisplay?.[it.id],caption=state==='off'?'非表示':state==='fade'?'半透明':'';
    const label=[side,it.leaf,caption?'（'+caption+'）':''].filter(Boolean).join(' ');
    return <button type="button" className={'atlas-item-name atlas-learning-item '+column+(props.selectedId===it.id?' is-active':'')}
      aria-pressed={props.selectedId===it.id} aria-label={label} title={label+' / '+it.label}
      onClick={()=>props.onSelect(it.id)}>
      {side&&<span className="atlas-learning-side" aria-hidden="true">{side}</span>}
      <span className="atlas-learning-item-label">{it.leaf}{caption&&<span className="atlas-learning-item-state">（{caption}）</span>}</span>
    </button>;
  };
  const renderRows=(items,inSearch=false)=><div className="atlas-learning-rows">
    {mode1PairedRows(items).map(row=>{
      const first=row.wide||row.left||row.right;
      return <div className="atlas-learning-row" key={row.key}>
        {renderItem(row.wide,'atlas-learning-wide')}
        {renderItem(row.left,'atlas-learning-left')}
        {renderItem(row.right,'atlas-learning-right')}
        {inSearch&&<div className="atlas-learning-search-path">{first.path.slice(0,-1).join(' › ')}</div>}
      </div>;
    })}
  </div>;
  return <div className="atlas-mode1-browser atlas-learning-tree">
    <div className="atlas-section-title">構造を選ぶ</div>
    <div className="atlas-learning-caption">大カテゴリ</div>
    <div className="atlas-categories" role="group" aria-label="大カテゴリ">
      {labelled.all.map(g=><button key={g.cat} type="button"
        className={'atlas-choice'+(!searching&&current?.cat===g.cat?' is-active':'')}
        aria-pressed={!searching&&current?.cat===g.cat} title={g.label}
        onClick={()=>chooseCategory(g.cat)}>{g.label}</button>)}
    </div>
    {!!path.length&&<div className="atlas-learning-location">
      <nav className="atlas-learning-path" aria-label="現在の階層"><span>{path.join(' › ')}</span></nav>
      {!searching&&current&&<button type="button" className="atlas-layer-mini" onClick={()=>props.onToggleLayer(current.cat)}
        aria-pressed={!!props.layerOn?.[current.cat]}>{props.layerOn?.[current.cat]?'表示 ON':'表示 OFF'}</button>}
    </div>}
    {searching ? <>
      <div className="atlas-browser-subhead"><span>{results.length} 件</span></div>
      {results.length?renderRows(results,true):<div className="atlas-empty">一致する構造がありません</div>}
    </> : <>
      {!branches.length&&<div className="atlas-empty">この左右設定に該当する構造はありません</div>}
      {branches.length>0&&<div className="atlas-learning-caption">{showDirect?'個別構造':'中カテゴリ'}</div>}
      {showDirect ? branches.map(b=><section className="atlas-learning-branch" key={b.name||current.cat} aria-label={b.name||current.label}>
        {b.name&&<h4><button type="button" className="atlas-branch-title" title="この範囲を強調" onClick={()=>pulseBranch(b)}>{b.name}</button></h4>}
        {renderRows(b.items)}
      </section>) : <>
        <div className="atlas-learning-branches" role="group" aria-label="中カテゴリ">{branches.map(b=><button key={b.name||current.cat} type="button"
          className={'atlas-choice'+(openBranch===b?' is-active':'')} aria-expanded={openBranch===b}
          aria-controls={openBranch===b?'atlas-learning-leaves':undefined}
          onClick={()=>{setMiddle(openBranch===b?null:b.name);if(openBranch!==b)pulseBranch(b);}}>
          {b.name||current.label}<small aria-label={b.items.length+'件'}>{b.items.length}</small>
        </button>)}</div>
        {openBranch?<section className="atlas-learning-branch" id="atlas-learning-leaves" aria-label={openBranch.name}>
          <div className="atlas-learning-caption">個別構造</div>
          {renderRows(openBranch.items)}
        </section>:<div className="atlas-empty">中カテゴリを選ぶと、個別構造が表示されます</div>}
      </>}
    </>}
  </div>;
}

function ControlPanel(props) {
  const { collapsed, setCollapsed, mode, setMode } = props;
  const [layersOpen, setLayersOpen] = React.useState(false);
  const [viewsOpen, setViewsOpen] = React.useState(false);
  const layersShown = layersOpen || !!props.q;   // a search always reveals the matched tree
  // typing in search auto-collapses the cinematic views (results take the space);
  // clearing it reopens them. Manual toggling still works while a query is active.
  const hasSearch = !!props.search;
  React.useEffect(() => { if(hasSearch)setViewsOpen(false); }, [hasSearch]);

  const mobile = props.mobile;
  // on mobile the controls live in the bottom sheet; when a structure is selected the
  // selection card takes that same spot, so we hide the controls behind it
  if (mobile && props.selectedId != null) return null;
  const panelTitle=collapsed?'操作パネルを開く':'操作パネルを折り畳む';
  return (
    <aside ref={props.panelRef} className="glass glass-top-hi atlas-fixed-panel" data-mobile={mobile?'true':undefined} data-collapsed={collapsed?'true':undefined} aria-label="操作パネル">
      <div className="noselect atlas-fixed-panel-header">
        {collapsed ? <button type="button" className="atlas-panel-open" aria-label={panelTitle} aria-expanded={false} title={panelTitle} onClick={()=>setCollapsed(false)}><Icon name={mobile?'chevUp':'chevRight'} size={18}/></button> : <>
        <img src="atlascend-brain-icon.png" alt="ATLASCEND Brain" draggable={false}
          style={{ width: 39, height: 39, flex: '0 0 39px', borderRadius: 10, objectFit: 'cover', display: 'block' }} />
        <div style={{ flex: 1, minWidth: 0, display: 'flex', flexDirection: 'column', gap: 3 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 5, minWidth: 0, whiteSpace: 'nowrap' }}>
            <span style={{ fontSize: 8, fontWeight: 750, letterSpacing: '0.13em', color: 'var(--ink-faint)' }}>ATLASCEND</span>
            <span style={{ fontSize: 21, fontWeight: 800, letterSpacing: '-0.035em', color: 'var(--ink)', lineHeight: 1 }}>Brain</span>
            <span style={{ fontSize: 8, fontWeight: 800, letterSpacing: '0.03em', padding: '2px 4px', borderRadius: 5, background: 'var(--accent-soft)', color: 'var(--accent)' }}>BETA</span>
          </div>
          <div title="On the Shoulders of Giants. Beyond the Atlas."
            style={{ fontSize: 8, fontWeight: 500, letterSpacing: '-0.025em', color: 'var(--ink-faint)', lineHeight: 1.2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>On the Shoulders of Giants. Beyond the Atlas.</div>
        </div>
        <button className="atlas-panel-open" type="button" aria-label={panelTitle} aria-expanded={true} title={panelTitle} onClick={()=>setCollapsed(true)}><Icon name={mobile?'chevDown':'chevLeft'} size={18}/></button>
        </>}
      </div>

      {!collapsed && (
        <React.Fragment>
          {/* Permanent top-level mode navigation; switching keeps camera and layers intact. */}
          <div style={{ display:'grid', gridTemplateColumns:'repeat(3,minmax(0,1fr))', gap:4,
              padding: mobile ? '10px' : '0 12px 12px' }}>
            {[['Mode 1','Anatomy',false,'anatomy'],['Mode 2','Pathways',false,'pathways'],['Mode 3','CT/MRI',false,'imaging']].map(([name,sub,disabled,id]) => (
              <button key={name} type="button" disabled={disabled} onClick={()=>!disabled&&props.onAtlasMode(id)} title={disabled ? '未実装' : name+'に切り替え'}
                style={{ display:'flex',flexDirection:'column',gap:2,alignItems:'center',justifyContent:'center',
                padding:'8px 2px',fontSize:11,fontWeight:700,borderRadius:9,
                border:disabled || props.atlasMode!==id ? '1px solid var(--hair)' : '1px solid var(--accent)',
                background:disabled || props.atlasMode!==id ? 'rgba(16,20,32,0.025)' : 'var(--accent-soft)',
                color:disabled ? 'var(--ink-ghost)' : props.atlasMode===id?'var(--accent)':'var(--ink-soft)',cursor:disabled ? 'not-allowed' : 'pointer',
                fontFamily:'var(--font)',lineHeight:1.3 }}>
                <span>{name}</span><span style={{fontSize:10,fontWeight:500}}>{sub}</span>
              </button>
            ))}
          </div>
          <div className="scroll atlas-panel-scroll" style={{ minHeight:0, flex:1, overflowY:'auto', overscrollBehavior:'contain' }}>
          {props.atlasMode === 'imaging' ? <section className="mode3-panel-controls" style={{padding:'8px 12px',fontSize:11,lineHeight:1.3,color:'var(--ink-soft)',boxSizing:'border-box'}} aria-label="Mode 3 操作">
            <div className="atlas-section-title atlas-mode-reset-heading"><span>CT / MRI</span><button type="button" className="atlas-choice atlas-panel-reset" onClick={props.onMode3Reset} title="Mode 3だけ初期表示に戻す">初期表示</button></div>
            <div style={{display:'grid',gridTemplateColumns:'repeat(3,minmax(0,1fr))',gap:5,marginBottom:7}}>
              {[['ct','CT'],['t1','MRI T1'],['t2','MRI T2']].map(([id,label])=><button key={id} type="button" onClick={()=>{props.onMode3Mod(id);if((id==='ct')!==(props.mode3Mod==='ct')){const b=props.mode3Meta?.[id]?.bounds;if(b)props.onMode3Position(props.mode3LesionEnabled?b.map(([lo,hi],i)=>(lo+hi)/2+(hi-lo)*({mca:[-.235,.055,.055],capsule:[-.095,-.02,.005],thalamus:[-.065,-.065,-.03],lacune:[-.095,-.015,.03]}[props.mode3LesionRegion]||[-.235,.055,.055])[i]):(id==='ct'?b.map(([lo,hi])=>(lo+hi)/2):[0,-16,30]));}}} aria-pressed={props.mode3Mod===id}
                style={{padding:'6px 3px',borderRadius:8,fontSize:12,fontWeight:props.mode3Mod===id?800:500,cursor:'pointer',border:'1px solid '+(props.mode3Mod===id?'var(--accent)':'var(--hair)'),background:props.mode3Mod===id?'var(--accent-soft)':'rgba(255,255,255,.34)',color:'var(--ink)'}}>{label}</button>)}
            </div>
            {props.mode3Mod==='ct'&&<div style={{marginBottom:7}}><div style={{fontWeight:700,color:'var(--ink)',marginBottom:6}}>CTウィンドウ</div>
              <div style={{display:'flex',gap:6}}>{[['brain','脳条件'],['bone','骨条件']].map(([id,label])=><button key={id} type="button" onClick={()=>props.onMode3CTWindow(id)} aria-pressed={props.mode3CTWindow===id} style={{flex:1,borderRadius:8,padding:'5px',border:'1px solid '+(props.mode3CTWindow===id?'var(--accent)':'var(--hair)'),background:props.mode3CTWindow===id?'var(--accent-soft)':'rgba(255,255,255,.34)',color:'var(--ink)',cursor:'pointer'}}>{label}</button>)}</div>
            </div>}
            <div style={{fontWeight:700,color:'var(--ink)',marginBottom:5}}>{props.mode3Mod==='ct'?'断面位置（CT原画像座標）':'断面位置（ICBM152 MNI座標）'}</div>
            {!props.mode3Position||!props.mode3Meta?.[props.mode3Mod]?<div style={{color:'var(--ink-faint)',fontSize:11,marginBottom:7}}>画像読込後に操作できます。</div>:
              <React.Fragment>
                {[[2,'水平断面','S–I'],[1,'前額断面','A–P'],[0,'矢状断面','R–L']].map(([axis,name,direction])=>{
                  const bounds=props.mode3Meta[props.mode3Mod].bounds[axis],value=props.mode3Position[axis];
                  const inRange=value>=bounds[0]&&value<=bounds[1];
                  return <div key={axis} style={{marginBottom:7}}>
                    <div style={{display:'flex',alignItems:'center',justifyContent:'space-between',gap:6,marginBottom:4}}><label style={{fontWeight:650,color:'var(--ink)'}}>{name} <span style={{fontWeight:400,fontSize:10}}>({direction})</span></label><span style={{fontSize:10,color:inRange?'var(--ink-soft)':'#b65042'}}>{value.toFixed(1)} mm{!inRange?' 範囲外':''}</span></div>
                    <div style={{display:'grid',gridTemplateColumns:'26px minmax(0,1fr) 26px',gap:5,alignItems:'center'}}>
                      <button type="button" aria-label={name+'を1 mm下げる'} style={{padding:'2px 0',borderRadius:6,border:'1px solid var(--hair)'}} onClick={()=>props.onMode3Position(c=>{const r=[...c];r[axis]=Math.max(bounds[0],Math.min(bounds[1],r[axis]-1));return r;})}>−</button>
                      <input type="range" aria-label={name+'の位置'} min={bounds[0]} max={bounds[1]} step="0.5" value={Math.max(bounds[0],Math.min(bounds[1],value))} onChange={e=>props.onMode3Position(c=>{const r=[...c];r[axis]=Number(e.target.value);return r;})} style={{width:'100%',accentColor:'var(--accent)'}}/>
                      <button type="button" aria-label={name+'を1 mm上げる'} style={{padding:'2px 0',borderRadius:6,border:'1px solid var(--hair)'}} onClick={()=>props.onMode3Position(c=>{const r=[...c];r[axis]=Math.min(bounds[1],Math.max(bounds[0],r[axis]+1));return r;})}>＋</button>
                    </div>
                  </div>;
                })}
              </React.Fragment>}
            <div style={{display:'grid',gridTemplateColumns:'repeat(2,minmax(0,1fr))',gap:6,marginBottom:7}}>
              <button type="button" onClick={()=>props.onMode3Fit()} style={{border:'1px solid var(--hair)',borderRadius:7,padding:5,background:'rgba(255,255,255,.4)'}}>画像を全体表示</button>
              <button type="button" onClick={()=>{const b=props.mode3Meta?.[props.mode3Mod]?.bounds;if(b)props.onMode3Position(b.map(([lo,hi])=>(lo+hi)/2));}} style={{border:'1px solid var(--hair)',borderRadius:7,padding:5,background:'rgba(255,255,255,.4)'}}>座標を中央へ</button>
            </div>
            <div className="mode3-lesion-panel" role="group" aria-label="病変シミュレーション">
              <div className="mode3-lesion-heading"><strong>病変シミュレーション</strong><button type="button" className={props.mode3LesionEnabled?'on':''} onClick={()=>{
                const next=!props.mode3LesionEnabled;props.onMode3LesionEnabled(next);
                if(next){const b=props.mode3Meta?.[props.mode3Mod]?.bounds;if(b){const mid=b.map(([lo,hi])=>(lo+hi)/2),spans=b.map(([lo,hi])=>hi-lo);const offsets={mca:[-.235,.055,.055],capsule:[-.095,-.02,.005],thalamus:[-.065,-.065,-.03],lacune:[-.095,-.015,.03]};const offset=offsets[props.mode3LesionRegion]||offsets.mca;props.onMode3Position(mid.map((v,i)=>v+spans[i]*offset[i]));}}
              }} aria-pressed={props.mode3LesionEnabled}>{props.mode3LesionEnabled?'ON':'OFF'}</button></div>
              <div className="mode3-lesion-row"><span>種類</span><div className="mode3-choice-grid two">{[['ischemia','脳梗塞'],['hemorrhage','脳出血']].map(([id,label])=><button key={id} type="button" disabled={!props.mode3LesionEnabled} aria-pressed={props.mode3LesionKind===id} className={props.mode3LesionKind===id?'selected':''} onClick={()=>{props.onMode3LesionKind(id);if((id==='hemorrhage'&&props.mode3LesionRegion==='lacune')){props.onMode3LesionRegion('capsule');const b=props.mode3Meta?.[props.mode3Mod]?.bounds;if(b){const off=[-.095,-.02,.005];props.onMode3Position(b.map(([lo,hi],i)=>(lo+hi)/2+(hi-lo)*off[i]));}}}}>{label}</button>)}</div></div>
              <div className="mode3-lesion-row"><span>部位</span><div className="mode3-choice-grid four">{[['mca','MCA'],['capsule','被殻・内包'],['thalamus','視床'],...(props.mode3LesionKind==='hemorrhage'?[]:[['lacune','ラクナ']])].map(([id,label])=><button key={id} type="button" disabled={!props.mode3LesionEnabled} title={id==='lacune'?'ラクナ梗塞':undefined} aria-pressed={props.mode3LesionRegion===id} className={props.mode3LesionRegion===id?'selected':''} onClick={()=>{
                props.onMode3LesionRegion(id);const b=props.mode3Meta?.[props.mode3Mod]?.bounds;if(b){const mid=b.map(([lo,hi])=>(lo+hi)/2),spans=b.map(([lo,hi])=>hi-lo);const offsets={mca:[-.235,.055,.055],capsule:[-.095,-.02,.005],thalamus:[-.065,-.065,-.03],lacune:[-.095,-.015,.03]};props.onMode3Position(mid.map((v,i)=>v+spans[i]*offsets[id][i]));}
              }}>{label}</button>)}</div></div>
              <div className="mode3-lesion-row"><span>表示</span><div className="mode3-choice-grid two">{[['realistic','実画像'],['enhanced','強調表示']].map(([id,label])=><button key={id} type="button" disabled={!props.mode3LesionEnabled} aria-pressed={props.mode3LesionView===id} className={props.mode3LesionView===id?'selected':''} onClick={()=>props.onMode3LesionView(id)}>{label}</button>)}</div></div>
              <div className="mode3-lesion-actions"><button type="button" disabled={!props.mode3LesionEnabled||!props.mode3Meta?.[props.mode3Mod]} onClick={()=>{const b=props.mode3Meta?.[props.mode3Mod]?.bounds;if(!b)return;const off={mca:[-.235,.055,.055],capsule:[-.095,-.02,.005],thalamus:[-.065,-.065,-.03],lacune:[-.095,-.015,.03]}[props.mode3LesionRegion]||[-.235,.055,.055];props.onMode3Position(b.map(([lo,hi],i)=>(lo+hi)/2+(hi-lo)*off[i]));}}>◎ 病変中心（3断面）</button></div>
              <div className="mode3-timeline-head"><span>発症後の経過</span><b>{['発症時 (0–6h)','24時間','7日','慢性期'][props.mode3LesionTime]}</b></div>
              <input className="mode3-timeline" type="range" min="0" max="3" step="1" value={props.mode3LesionTime} disabled={!props.mode3LesionEnabled} onChange={e=>props.onMode3LesionTime(Number(e.target.value))} aria-label="発症後の経過"/>
              <div className="mode3-time-marks"><span>発症</span><span>24h</span><span>7d</span><span>慢性</span></div>
              
            </div>
          </section> : props.atlasMode === 'pathways' ? <Mode2Panel {...props}/> : <React.Fragment>
            <section className="atlas-compact-body" aria-label="Mode 1 操作">
              <div className="atlas-mode1-search-row">
                <div className="atlas-search"><Icon name="search" size={14}/><input aria-label="構造名を検索" value={props.search} onChange={e=>props.setSearch(e.target.value)} placeholder={props.activePreset&&props.activePreset!=='whole'?'プリセット内を検索（日／英）':'構造名を検索（日／英）'}/>{props.search&&<button type="button" aria-label="検索語を消去" onClick={()=>props.setSearch('')}>×</button>}</div>
                <button type="button" className="atlas-choice atlas-mode1-reset" onClick={props.onReset}>初期表示</button>
              </div>
              <div className="atlas-compact-row"><span>左右半球</span><div className="atlas-segments" role="group" aria-label="左右半球">
                {[['left','左'],['right','右']].map(([k,l])=>{const st=props.mode1Hemis[k];const name=({on:'ON',fade:'Fade',off:'OFF'})[st];return <button key={k} type="button" className={'atlas-choice'+(st!=='off'?' is-active':'')} aria-label={l+'半球：'+name} title="ON → Fade → OFF" onClick={()=>props.onCycleMode1Hemi(k)}>{l} {name}</button>})}
              </div></div>
              <div className="atlas-compact-row"><span>基本解剖</span><div className="atlas-segments">{[['brainstem','脳幹'],['cerebellum','小脳'],['spinal','脊髄']].map(([k,l])=>{const st=props.contextVisibility?.[k]||'on';return <button key={k} type="button" className={'atlas-choice'+(st!=='off'?' is-active':'')} onClick={()=>props.onContextVisibility(k,st==='on'?'fade':st==='fade'?'off':'on')}>{l} {st==='on'?'ON':st==='fade'?'Fade':'OFF'}</button>})}</div></div>
              <div className="atlas-compact-row atlas-fade-opacity"><span>Fadeの不透明度</span><input aria-label="Fadeの不透明度" title="Fade設定のすべての不透明度。0%で非表示、100%で不透明" className="atlas-compact-range" type="range" min="0" max="1" step="0.01" value={props.fadeOpacity} onChange={e=>props.setFadeOpacity(Number(e.target.value))}/><b>{Math.round(props.fadeOpacity*100)}%</b></div>
              <div className="atlas-section-title atlas-section-secondary">表示プリセット</div>
              <div className="atlas-preset-grid">{(props.presets||[]).map(v=><button type="button" key={v.id} className={'atlas-choice'+(props.activePreset===v.id?' is-active':'')} aria-pressed={props.activePreset===v.id} onClick={()=>props.onPreset(v.id)}>{v.label}</button>)}</div>
              <div className="atlas-compact-row m1-spin-row"><span>回転</span><div className="atlas-segments" role="group" aria-label="自動回転">
                {[['idle','待機中のみ'],['stop','停止'],['spin','常時回転']].map(([key,label])=><button type="button" key={key} className={'atlas-choice'+(props.mode1Spin===key?' is-active':'')} aria-pressed={props.mode1Spin===key} title={key==='idle'?'3D全体表示で10秒間操作しないと回転します':undefined} onClick={()=>props.onMode1Spin(key)}>{label}</button>)}
              </div></div>
              <AtlasMode1Browser {...props}/>
              <div className="atlas-mode1-secondary-tools">
                <button type="button" className="atlas-choice" onClick={props.isolated?props.onClearIsolate:props.onIsolateMatches} disabled={!props.isolated&&!props.canIsolate}>{props.isolated?'単独表示解除':'単独表示'}</button>
                <details className="m1-share-actions"><summary>共有・保存</summary><div>
                  <button type="button" className="atlas-choice" onClick={props.onMode1Copy}>表示リンクをコピー</button>
                  <button type="button" className="atlas-choice" onClick={props.onMode1Poster} disabled={props.mode1PosterBusy}>画像を保存</button>
                </div></details>
              </div>
            </section>
          </React.Fragment>}
          </div>
          <footer className="atlas-resource-footer"><BrainResourceLinks/></footer>
        </React.Fragment>
      )}
    </aside>
  );
}

const ghostBtn = { border: '1px solid var(--hair)', background: 'transparent', color: 'var(--ink-faint)', fontFamily: 'var(--font)', fontSize: 11, fontWeight: 600, padding: '3px 9px', borderRadius: 7, cursor: 'pointer' };
const footBtn = { flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, border: '1px solid var(--hair)', background: 'rgba(255,255,255,0.5)', color: 'var(--ink-soft)', fontFamily: 'var(--font)', fontSize: 12.5, fontWeight: 600, padding: '8px', borderRadius: 10, cursor: 'pointer', whiteSpace: 'nowrap' };

Object.assign(window, { ControlPanel, Slider });
