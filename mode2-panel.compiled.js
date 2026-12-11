/* Mode 2 compact control surface: no nested scrolling, all actions one touch. */
const m2small = {
  padding: '6px 5px',
  borderRadius: 7,
  border: '1px solid var(--hair)',
  background: 'rgba(255,255,255,.72)',
  fontFamily: 'var(--font)',
  fontWeight: 700,
  fontSize: 11,
  color: 'var(--ink-soft)',
  cursor: 'pointer',
  minWidth: 0
};
function M2Button({
  active,
  children,
  onClick,
  disabled = false,
  title
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    title: title,
    "aria-pressed": !!active,
    disabled: disabled,
    onClick: onClick,
    className: 'atlas-choice' + (active ? ' is-active' : '')
  }, children);
}
// The legacy catalog's cat field is also used elsewhere; keep this teaching order local.
const m2TractGroups = [['運動系', [['皮質由来', ['Corticospinal tract', 'Uncrossed lateral corticospinal component', 'Anterior corticospinal tract', 'Corticobulbar tract']], ['脳幹由来', ['Reticulospinal tract', 'Lateral vestibulospinal tract', 'Medial vestibulospinal tract']]]], ['感覚系', [[null, ['Dorsal column–medial lemniscus pathway', 'Spinothalamic tract', 'Superior thalamic radiation']], ['視覚路', ['Optic radiation']]]], ['小脳系', [[null, ['Corticopontine tract', 'Dorsal spinocerebellar tract', 'Ventral spinocerebellar tract', 'Dentatorubrothalamic tract']]]]];
const m2MainRouteIds = Object.freeze(m2TractGroups.flatMap(([, sections]) => sections.flatMap(([, ids]) => ids)));
const m2EmphasisIds = new Set(['Corticospinal tract', 'Dorsal column–medial lemniscus pathway', 'Spinothalamic tract']);
const m2TeachingRoutes = new Set(window.Mode2OtherTractTopology?.ids || []);
const m2DisplayNames = {
  on: 'ON',
  fade: 'Fade',
  off: 'OFF'
};
const m2DisplayNext = {
  on: 'Fade',
  fade: 'OFF',
  off: 'ON'
};
const m2LabelNames = {
  routes: '伝導路名',
  anatomy: '部位名',
  off: 'OFF'
};
const m2LabelNext = {
  routes: 'anatomy',
  anatomy: 'off',
  off: 'routes'
};
const m2SideNames = {
  left: '左',
  both: '両側',
  right: '右'
};
const m2NextSide = {
  left: 'both',
  both: 'right',
  right: 'left'
};
const m2NextContext = {
  on: 'fade',
  fade: 'off',
  off: 'on',
  mixed: 'on'
};
function M2Cycle({
  label,
  value,
  next,
  title,
  onClick
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice atlas-m2-cycle",
    title: [title, '次：' + next].filter(Boolean).join(' '),
    "aria-label": label + ' ' + value + '。押すと ' + next,
    onClick: onClick
  }, /*#__PURE__*/React.createElement("span", null, label), " ", /*#__PURE__*/React.createElement("b", null, value));
}
function M2ContextButton({
  label,
  state,
  onClick,
  title
}) {
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: 'atlas-choice atlas-m2-cycle' + (state === 'on' ? ' is-active' : ''),
    "aria-label": label + ' ' + m2DisplayNames[state] + '。押すと ' + m2DisplayNext[state],
    title: title,
    onClick: onClick
  }, /*#__PURE__*/React.createElement("span", null, label), " ", /*#__PURE__*/React.createElement("b", null, m2DisplayNames[state]));
}
const m2AnatomyParts = [['cortex', '大脳皮質'], ['white_matter', '白質'], ['deep_grey', '深部灰白質'], ['diencephalon', '間脳・視床'], ['brainstem', '脳幹'], ['cerebellum', '小脳'], ['spinal', '脊髄'], ['ventricles', '脳室'], ['arteries', '脳動脈'], ['veins_sinuses', '静脈・静脈洞'], ['cranial_nerves', '脳神経'], ['meninges_dura', '髄膜・硬膜']];
function Mode2Panel(p) {
  const catalog = p.pathways || [];
  const panel = p.mode2Panel || 'routes';
  const available = catalog.filter(t => t.spatialStatus !== 'notes-only' && m2MainRouteIds.includes(t.id));
  const n = available.filter(t => p.selectedTracts.includes(t.id)).length;
  const allRoutes = n === 0 ? 'OFF' : n === available.length ? 'ON' : '一部ON';
  const states = [...Object.values(p.mode2ContextParts || {}), ...Object.values(p.mode2ContextHemis || {})];
  const allContext = states.every(x => x === states[0]) ? states[0] : 'mixed';
  const byId = new Map(catalog.map(t => [t.id, t]));
  function renderRoute(id) {
    const t = byId.get(id);
    if (!t) return null;
    const overlay = m2MainRouteIds.includes(t.id);
    const on = overlay && p.selectedTracts.includes(t.id);
    const diagram = m2TeachingRoutes.has(t.id);
    const showNotes = () => p.onInspectTract?.(t.id, diagram ? 'diagram' : undefined);
    return /*#__PURE__*/React.createElement("div", {
      key: t.id,
      className: 'atlas-compact-item' + (m2EmphasisIds.has(t.id) ? '' : ' atlas-m2-route-muted'),
      style: {
        '--m2-tract-color': t.color
      }
    }, overlay ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-label": t.ja + ' ' + (on ? 'ON' : 'OFF'),
      "aria-pressed": on,
      className: 'atlas-tract-toggle' + (on ? ' active' : ''),
      onClick: () => p.onToggleTract(t.id)
    }, on ? 'ON' : 'OFF') : diagram ? /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "atlas-tract-toggle",
      "aria-label": t.ja + 'の走行模式図',
      onClick: showNotes
    }, "\u6A21\u5F0F\u56F3") : /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "atlas-tract-toggle",
      "aria-label": t.ja + 'の解説',
      onClick: showNotes
    }, "\u89E3\u8AAC"), /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: "atlas-item-name atlas-m2-route-name",
      title: t.displayCaution || t.en,
      onClick: showNotes
    }, t.ja), /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-label": t.ja + 'の説明を表示',
      className: "atlas-info-trigger",
      onClick: () => p.onInspectTract?.(t.id)
    }, "\u24D8"));
  }
  return /*#__PURE__*/React.createElement("section", {
    className: "atlas-compact-body",
    "aria-label": "Mode 2 \u64CD\u4F5C"
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-section-title atlas-mode-reset-heading"
  }, /*#__PURE__*/React.createElement("span", null, "\u795E\u7D4C\u4F1D\u5C0E\u8DEF\u30FB\u8133\u8840\u7BA1"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice atlas-panel-reset",
    onClick: p.onMode2Reset,
    title: "Mode 2\u3060\u3051\u521D\u671F\u8868\u793A\u306B\u623B\u3059"
  }, "\u521D\u671F\u8868\u793A")), /*#__PURE__*/React.createElement("div", {
    className: "atlas-segments"
  }, [['routes', '伝導路'], ['territory', '血管支配'], ['lesion', '病変モデル']].map(([id, l]) => /*#__PURE__*/React.createElement(M2Button, {
    key: id,
    active: panel === id,
    onClick: () => p.onMode2PanelChange(id)
  }, l))), panel === 'routes' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    className: "atlas-m2-controls",
    "aria-labelledby": "m2-routes-heading"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "m2-routes-heading",
    className: "atlas-m2-route-heading"
  }, "\u4F1D\u5C0E\u8DEF\u306E\u8868\u793A ", /*#__PURE__*/React.createElement("small", null, "\u53F3\u8EAB\u4F53\u306E\u7D4C\u8DEF\u3092\u57FA\u6E96")), /*#__PURE__*/React.createElement("div", {
    className: "atlas-cycle-grid atlas-m2-route-actions"
  }, /*#__PURE__*/React.createElement(M2Cycle, {
    label: "\u4F1D\u5C0E\u8DEF\u3092\u4E00\u62EC",
    value: allRoutes,
    next: allRoutes === 'ON' ? 'OFF' : 'ON',
    onClick: allRoutes === 'ON' ? p.onClearTracts : p.onSelectAllTracts
  }), /*#__PURE__*/React.createElement(M2Cycle, {
    label: "\u540D\u79F0\u30E9\u30D9\u30EB",
    title: "3D\u306E\u540D\u79F0\u30E9\u30D9\u30EB",
    value: m2LabelNames[p.pathwayLabelMode],
    next: m2LabelNames[m2LabelNext[p.pathwayLabelMode]],
    onClick: () => p.onTogglePathwayLabels(m2LabelNext[p.pathwayLabelMode])
  })), m2TractGroups.map(([label, sections], i) => /*#__PURE__*/React.createElement("details", {
    key: label,
    className: "atlas-m2-tract-category",
    open: p.mode2Disclosures?.[label] ?? label !== '小脳系',
    onToggle: e => p.onMode2Disclosure(label, e.currentTarget.open)
  }, /*#__PURE__*/React.createElement("summary", {
    id: 'm2-tract-category-' + i
  }, label), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-list",
    "aria-labelledby": 'm2-tract-category-' + i
  }, sections.map(([origin, ids]) => origin === '脳幹由来' || origin === '視覚路' ? /*#__PURE__*/React.createElement("details", {
    key: origin,
    className: "atlas-m2-route-subgroup atlas-m2-secondary-group",
    open: !!p.mode2Disclosures?.[origin],
    onToggle: e => p.onMode2Disclosure(origin, e.currentTarget.open)
  }, /*#__PURE__*/React.createElement("summary", null, origin), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-route-subgroup"
  }, ids.map(renderRoute))) : /*#__PURE__*/React.createElement("div", {
    key: origin || label,
    className: "atlas-m2-route-subgroup"
  }, origin && /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-route-origin"
  }, origin), ids.map(renderRoute)))))))), panel === 'territory' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(M2Cycle, {
    label: "\u8840\u7BA1\u652F\u914D\u306E\u5DE6\u53F3",
    value: m2SideNames[p.territorySide],
    next: m2SideNames[m2NextSide[p.territorySide]],
    onClick: () => p.onTerritorySide(m2NextSide[p.territorySide])
  }), /*#__PURE__*/React.createElement("div", {
    className: "atlas-section-title atlas-section-secondary"
  }, "\u8840\u7BA1\u652F\u914D\u9818\u57DF\uFF08\u8907\u6570\u9078\u629E\u53EF\uFF09"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-chip-grid"
  }, (p.territories || []).map(t => /*#__PURE__*/React.createElement(M2Button, {
    key: t.id,
    title: t.summary,
    active: !!p.selectedTerritories?.includes(t.id),
    onClick: () => p.onToggleTerritory(t.id)
  }, /*#__PURE__*/React.createElement("i", {
    className: "atlas-m2-territory-dot",
    style: {
      background: t.color
    },
    "aria-hidden": "true"
  }), t.id))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u8868\u793A"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-segments"
  }, /*#__PURE__*/React.createElement(M2Button, {
    onClick: p.onClearTerritories
  }, "\u5168OFF"), /*#__PURE__*/React.createElement(M2Button, {
    active: !!p.showSelectedArteries,
    onClick: () => p.onToggleSelectedArteries(!p.showSelectedArteries)
  }, "\u8840\u7BA1\u9023\u52D5"))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u652F\u914D\u9818\u57DF\u306E\u4E0D\u900F\u660E\u5EA6"), /*#__PURE__*/React.createElement("input", {
    "aria-label": "\u652F\u914D\u9818\u57DF\u306E\u4E0D\u900F\u660E\u5EA6",
    className: "atlas-compact-range",
    type: "range",
    min: "0",
    max: "1",
    step: "0.02",
    value: p.territoryOpacity,
    onChange: e => p.onTerritoryOpacity(Number(e.target.value))
  }), /*#__PURE__*/React.createElement("b", null, Math.round(p.territoryOpacity * 100), "%"))), panel === 'lesion' && /*#__PURE__*/React.createElement(Mode2LesionCompact, p), /*#__PURE__*/React.createElement("section", {
    className: "atlas-m2-controls",
    "aria-labelledby": "m2-context-heading"
  }, /*#__PURE__*/React.createElement("h2", {
    id: "m2-context-heading"
  }, "\u5468\u8FBA\u7D44\u7E54\u306E\u8868\u793A ", /*#__PURE__*/React.createElement("small", null, "3D\u306E\u307F")), /*#__PURE__*/React.createElement("div", {
    className: "atlas-cycle-grid"
  }, /*#__PURE__*/React.createElement(M2Cycle, {
    label: "\u5468\u8FBA\u7D44\u7E54\u3092\u4E00\u62EC",
    value: m2DisplayNames[allContext] || '個別',
    next: m2DisplayNames[m2NextContext[allContext]],
    title: "\u5DE6\u53F3\u534A\u7403\u3068\u5168\u7D44\u7E54\u306B\u540C\u3058\u8868\u793A\u3092\u9069\u7528\u3057\u307E\u3059\u3002",
    onClick: () => p.onMode2ContextAll?.(m2NextContext[allContext])
  }), [['left', '左半球'], ['right', '右半球']].map(([side, label]) => /*#__PURE__*/React.createElement(M2ContextButton, {
    key: side,
    label: label,
    state: p.mode2ContextHemis?.[side] || (side === 'left' ? 'on' : 'fade'),
    title: "\u7D44\u7E54\u3054\u3068\u306E\u8A2D\u5B9A\u306B\u91CD\u306D\u3066\u9069\u7528\u3002\u3069\u3061\u3089\u304B\u304COFF\u306A\u3089\u975E\u8868\u793A\u3001Fade\u306A\u3089\u5171\u901A\u306E\u4E0D\u900F\u660E\u5EA6\u3002",
    onClick: () => p.onCycleMode2ContextHemi?.(side)
  }))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row atlas-fade-opacity"
  }, /*#__PURE__*/React.createElement("span", null, "Fade\u306E\u4E0D\u900F\u660E\u5EA6"), /*#__PURE__*/React.createElement("input", {
    "aria-label": "3D\u7D44\u7E54\u306EFade\u4E0D\u900F\u660E\u5EA6",
    className: "atlas-compact-range",
    type: "range",
    min: "0",
    max: "1",
    step: "0.01",
    value: p.mode2FadeOpacity,
    onChange: e => p.onMode2FadeOpacity(Number(e.target.value))
  }), /*#__PURE__*/React.createElement("b", null, Math.round(p.mode2FadeOpacity * 100), "%")), /*#__PURE__*/React.createElement("details", {
    className: "atlas-m2-tract-category atlas-m2-context-disclosure",
    open: !!p.mode2Disclosures?.context,
    onToggle: e => p.onMode2Disclosure('context', e.currentTarget.open)
  }, /*#__PURE__*/React.createElement("summary", null, "\u7D44\u7E54\u3054\u3068\u306E\u8868\u793A"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-chip-grid",
    role: "group",
    "aria-label": "3D\u306E\u7D44\u7E54\u3054\u3068\u306E\u8868\u793A"
  }, m2AnatomyParts.map(([part, label]) => /*#__PURE__*/React.createElement(M2ContextButton, {
    key: part,
    label: label,
    state: p.mode2ContextParts?.[part] || 'off',
    title: "\u62BC\u3059\u3054\u3068\u306B ON \u2192 Fade \u2192 OFF\u3002Fade\u306B\u306F\u5171\u901A\u306E\u4E0D\u900F\u660E\u5EA6\u3092\u9069\u7528\u3057\u307E\u3059\u3002",
    onClick: () => p.onCycleMode2ContextPart?.(part)
  }))))), p.mode2SelectedCard);
}
function Mode2LesionCompact(p) {
  const cases = (p.lesionCases || []).filter(x => x.kind !== 'sah');
  const [info, setInfo] = React.useState(false);
  const c = cases.find(x => x.id === p.selectedLesion);
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u75C5\u5909"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-segments"
  }, /*#__PURE__*/React.createElement(M2Button, {
    active: !p.selectedLesion,
    onClick: () => p.onSelectLesion(null)
  }, "OFF"), /*#__PURE__*/React.createElement("span", {
    className: "atlas-m2-lesion-side"
  }, "\u5DE6\u5074"))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u9818\u57DF"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-segments"
  }, /*#__PURE__*/React.createElement(M2Button, {
    active: !!p.lesionShowTerritories,
    onClick: p.onToggleLesionTerritories
  }, "\u652F\u914D\u9818\u57DF ", p.lesionShowTerritories ? 'ON' : 'OFF'))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-section-title atlas-section-secondary"
  }, "\u75C5\u5909\u30E2\u30C7\u30EB\u3092\u9078\u629E"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-list"
  }, cases.map(x => /*#__PURE__*/React.createElement(M2Button, {
    key: x.id,
    active: p.selectedLesion === x.id,
    onClick: () => {
      p.onSelectLesion(x.id);
      setInfo(true);
    }
  }, x.ja))), c && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("button", {
    className: "atlas-wide-action",
    onClick: () => setInfo(v => !v)
  }, c.ja, "\u3000", info ? '説明を閉じる' : 'ⓘ 説明'), info && /*#__PURE__*/React.createElement("div", {
    className: "atlas-inline-detail"
  }, c.site, "\u3002", c.desc), c.artery && /*#__PURE__*/React.createElement("button", {
    className: "atlas-wide-action",
    onClick: () => p.onToggleRelatedTerritory(c.artery)
  }, "\u95A2\u9023\u8840\u7BA1\u9818\u57DF\uFF1A", c.artery), !!c.tracts?.length && /*#__PURE__*/React.createElement("button", {
    className: "atlas-wide-action",
    onClick: () => p.onSetTracts(c.tracts.slice())
  }, "\u95A2\u9023\u3059\u308B\u4F1D\u5C0E\u8DEF\u3092\u8868\u793A")));
}
window.Mode2Panel = Mode2Panel;
window.Mode2MainRouteIds = Object.freeze(m2MainRouteIds);
