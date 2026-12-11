/* Brain Project - floating frosted control panel */

function BrainResourceLinks() {
  return /*#__PURE__*/React.createElement("nav", {
    className: "atlas-resource-links",
    "aria-label": "\u6559\u6750\u30FB\u30B5\u30DD\u30FC\u30C8"
  }, /*#__PURE__*/React.createElement("a", {
    href: "https://forms.gle/WKhFqw2RV7Zh8rKs5",
    target: "_blank",
    rel: "noopener noreferrer",
    title: "\u8CEA\u554F\u30FB\u4E0D\u5177\u5408\u3092\u5831\u544A"
  }, "REPORT"), /*#__PURE__*/React.createElement("a", {
    href: "manual.html",
    title: "\u64CD\u4F5C\u30AC\u30A4\u30C9"
  }, "TUTORIAL"), /*#__PURE__*/React.createElement("a", {
    href: "install.html",
    title: "\u7AEF\u672B\u306B\u30A2\u30A4\u30B3\u30F3\u3092\u8FFD\u52A0"
  }, "INSTALL"), /*#__PURE__*/React.createElement("a", {
    href: "credits.html",
    target: "_blank",
    rel: "noopener noreferrer",
    title: "\u51FA\u5178\u30FB\u30E9\u30A4\u30BB\u30F3\u30B9"
  }, "CREDITS"));
}
function Slider({
  value,
  min = 0,
  max = 1,
  step = 0.01,
  onChange,
  color,
  label,
  suffix
}) {
  const ref = React.useRef(null);
  const pct = (value - min) / (max - min) * 100;
  const set = clientX => {
    const r = ref.current.getBoundingClientRect();
    let t = (clientX - r.left) / r.width;
    t = Math.max(0, Math.min(1, t));
    let v = min + t * (max - min);
    v = Math.round(v / step) * step;
    onChange(Math.max(min, Math.min(max, v)));
  };
  const down = e => {
    e.preventDefault();
    set(e.clientX);
    const mv = ev => set(ev.clientX);
    const up = () => {
      window.removeEventListener('pointermove', mv);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', mv);
    window.addEventListener('pointerup', up);
  };
  return /*#__PURE__*/React.createElement("div", null, label && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      fontWeight: 600,
      color: 'var(--ink-soft)',
      whiteSpace: 'nowrap'
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 11,
      color: 'var(--ink-faint)'
    }
  }, suffix != null ? suffix : Math.round(value * 100) + '%')), /*#__PURE__*/React.createElement("div", {
    ref: ref,
    onPointerDown: down,
    style: {
      position: 'relative',
      height: 22,
      display: 'flex',
      alignItems: 'center',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      right: 0,
      height: 5,
      borderRadius: 99,
      background: 'rgba(16,20,32,0.10)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 0,
      width: pct + '%',
      height: 5,
      borderRadius: 99,
      background: color || 'var(--accent)'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      left: 'calc(' + pct + '% - 9px)',
      width: 18,
      height: 18,
      borderRadius: 99,
      background: '#fff',
      boxShadow: '0 1px 3px rgba(10,14,28,0.3), 0 0 0 1px rgba(10,14,28,0.06)',
      border: '3px solid ' + (color || 'var(--accent)')
    }
  })));
}
const LEVEL_COLOR = {
  Intro: 'var(--c-ventricles)',
  Core: 'var(--accent)',
  Advanced: 'var(--c-deep_grey)'
};

/* ---------------- Systems (functional views) ---------------- */
function SystemsMode({
  activeSystem,
  onStartSystem
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 10px 10px'
    }
  }, /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 10px 12px',
      fontSize: 12,
      lineHeight: 1.5,
      color: 'var(--ink-faint)'
    }
  }, "\u795E\u7D4C\u7D4C\u8DEF\u3092\u6BB5\u968E\u7684\u306B\u5F37\u8ABF\u8868\u793A\u3057\u307E\u3059\u3002\u78BA\u8A8D\u3057\u305F\u3044\u7CFB\u7D71\u3092\u9078\u629E\u3057\u3066\u304F\u3060\u3055\u3044\u3002\u8AAC\u660E\u6587\u306F\u4E00\u90E8\u82F1\u8A9E\u306E\u307E\u307E\u3067\u3059\u3002"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 7
    }
  }, window.SYS.SYSTEMS.map(s => {
    const on = activeSystem === s.id;
    const accent = 'var(--c-' + (s.cat || 'cortex') + ')';
    return /*#__PURE__*/React.createElement("button", {
      key: s.id,
      onClick: () => onStartSystem(s.id),
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        padding: '11px 12px',
        borderRadius: 12,
        textAlign: 'left',
        cursor: 'pointer',
        border: '1px solid ' + (on ? 'transparent' : 'var(--hair)'),
        background: on ? 'var(--ink)' : 'rgba(255,255,255,0.5)',
        color: on ? '#fff' : 'var(--ink)',
        transition: 'all .15s'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 26,
        height: 26,
        borderRadius: 8,
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        background: on ? 'rgba(255,255,255,0.14)' : accent + '33'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 9,
        height: 9,
        borderRadius: 99,
        background: accent,
        boxShadow: '0 0 8px ' + accent
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0,
        display: 'flex',
        flexDirection: 'column',
        gap: 2
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 7
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13.5,
        fontWeight: 700,
        letterSpacing: '-0.01em'
      }
    }, (window.Mode1JP.systems[s.id] || [])[0] || s.label)), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 11.5,
        lineHeight: 1.4,
        color: on ? 'rgba(255,255,255,0.7)' : 'var(--ink-faint)',
        textWrap: 'pretty'
      }
    }, (window.Mode1JP.systems[s.id] || [])[1] || s.blurb)), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        width: 28,
        height: 28,
        borderRadius: 99,
        background: on ? 'var(--accent)' : 'transparent',
        color: on ? '#fff' : 'var(--ink-ghost)'
      }
    }, /*#__PURE__*/React.createElement(Icon, {
      name: on ? 'pause' : 'play',
      size: 13
    })));
  })));
}

/* ---------------- Learn (lesson library) ---------------- */
function LessonCard({
  lesson,
  layout,
  completed,
  onOpen
}) {
  const sys = window.SYS.SYSTEMS.find(s => s.id === lesson.system);
  const accent = sys ? 'var(--c-' + sys.cat + ')' : 'var(--accent)';
  const steps = sys ? sys.stages.length : 0;
  const lvlColor = LEVEL_COLOR[lesson.level] || 'var(--accent)';
  if (layout === 'list') {
    return /*#__PURE__*/React.createElement("button", {
      onClick: onOpen,
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 11,
        width: '100%',
        padding: '10px 11px',
        borderRadius: 11,
        textAlign: 'left',
        cursor: 'pointer',
        border: '1px solid var(--hair)',
        background: 'rgba(255,255,255,0.5)'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 30,
        height: 30,
        borderRadius: 8,
        flex: '0 0 auto',
        display: 'grid',
        placeItems: 'center',
        background: accent + '33'
      }
    }, completed ? /*#__PURE__*/React.createElement(Icon, {
      name: "checkCircle",
      size: 16,
      style: {
        color: '#3aa564'
      }
    }) : /*#__PURE__*/React.createElement("span", {
      style: {
        width: 9,
        height: 9,
        borderRadius: 99,
        background: accent
      }
    })), /*#__PURE__*/React.createElement("span", {
      style: {
        flex: 1,
        minWidth: 0
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'block',
        fontSize: 13,
        fontWeight: 700,
        color: 'var(--ink)',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap'
      }
    }, lesson.title), /*#__PURE__*/React.createElement("span", {
      className: "mono",
      style: {
        fontSize: 10,
        color: 'var(--ink-faint)'
      }
    }, lesson.minutes, " min \xB7 ", steps, " stages")), /*#__PURE__*/React.createElement(Icon, {
      name: "chevRight",
      size: 15,
      style: {
        color: 'var(--ink-ghost)',
        flex: '0 0 auto'
      }
    }));
  }
  return /*#__PURE__*/React.createElement("button", {
    onClick: onOpen,
    style: {
      display: 'block',
      width: '100%',
      padding: '13px 14px 14px',
      borderRadius: 14,
      textAlign: 'left',
      cursor: 'pointer',
      border: '1px solid var(--hair)',
      background: 'rgba(255,255,255,0.55)',
      position: 'relative',
      overflow: 'hidden'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 9
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      color: accent,
      letterSpacing: '0.1em'
    }
  }, lesson.kicker), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }), completed && /*#__PURE__*/React.createElement(Icon, {
    name: "checkCircle",
    size: 16,
    style: {
      color: '#3aa564'
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15.5,
      fontWeight: 800,
      letterSpacing: '-0.015em',
      color: 'var(--ink)',
      lineHeight: 1.18,
      marginBottom: 5,
      textWrap: 'pretty'
    }
  }, lesson.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12.5,
      lineHeight: 1.45,
      color: 'var(--ink-soft)',
      marginBottom: 11,
      textWrap: 'pretty'
    }
  }, lesson.subtitle), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 5,
      fontSize: 11,
      fontWeight: 600,
      color: lvlColor,
      background: 'rgba(16,20,32,0.04)',
      padding: '3px 9px',
      borderRadius: 99
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 6,
      height: 6,
      borderRadius: 99,
      background: lvlColor
    }
  }), lesson.level), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10.5,
      color: 'var(--ink-faint)',
      display: 'inline-flex',
      alignItems: 'center',
      gap: 4
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "clock",
    size: 11
  }), lesson.minutes, " min"), /*#__PURE__*/React.createElement("span", {
    className: "mono",
    style: {
      fontSize: 10.5,
      color: 'var(--ink-faint)'
    }
  }, "\xB7 ", steps, " stages")));
}
function LearnMode({
  completedSet,
  onOpenLesson
}) {
  const [layout, setLayout] = React.useState('cards');
  const LESSONS = window.SYS.LESSONS;
  const done = LESSONS.filter(l => completedSet.has(l.id)).length;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '0 12px 12px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginBottom: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    className: "eyebrow",
    style: {
      flex: 1
    }
  }, done, " of ", LESSONS.length, " completed"), /*#__PURE__*/React.createElement(Segmented, {
    style: {
      width: 70
    },
    value: layout,
    onChange: setLayout,
    options: [{
      value: 'cards',
      icon: 'grid',
      label: ''
    }, {
      value: 'list',
      icon: 'list',
      label: ''
    }]
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: layout === 'list' ? 7 : 10
    }
  }, LESSONS.map(l => /*#__PURE__*/React.createElement(LessonCard, {
    key: l.id,
    lesson: l,
    layout: layout,
    completed: completedSet.has(l.id),
    onOpen: () => onOpenLesson(l.id)
  }))));
}

// Pair only matching structure IDs by anatomy label and learning branch.
function mode1PairedRows(items) {
  const labels = new Map(),
    rows = [];
  for (const it of items) {
    if (it.side !== 'left' && it.side !== 'right') {
      rows.push({
        key: 'single-' + it.id,
        wide: it
      });
      continue;
    }
    // The original atlas uses two spelling variants between the two sides.
    const name = it.category === 'arteries' ? it.label.replace('Middle cerebral artery (M3-segment)', 'Middle cerebral artery (M3 segment)').replace('Insular branches of middle cerebral artery (M2-segment)', 'Insular branches of middle cerebral artery (M2)') : it.label;
    const group = JSON.stringify([it.category, it.branch, name]);
    let pairs = labels.get(group);
    if (!pairs) {
      pairs = [];
      labels.set(group, pairs);
    }
    let row = pairs.find(r => !r[it.side]);
    if (!row) {
      row = {
        key: group + '-' + pairs.length
      };
      pairs.push(row);
      rows.push(row);
    }
    row[it.side] = it;
  }
  return rows;
}
function AtlasMode1Browser(props) {
  const JP = window.Mode1JP;
  const [category, setCategory] = React.useState(null);
  const [middle, setMiddle] = React.useState(null);
  const groups = props.groups || [];
  const labelled = React.useMemo(() => {
    const index = new Map();
    const all = groups.map(g => {
      const buckets = new Map();
      for (const item of g.regions.flatMap(r => r.items)) {
        const path = JP.learningPath(item),
          branch = path.length === 3 ? path[1] : null;
        const it = {
          ...item,
          path,
          leaf: path[path.length - 1],
          branch
        };
        if (!buckets.has(branch)) buckets.set(branch, []);
        buckets.get(branch).push(it);
        index.set(it.id, it);
      }
      const byName = (a, b) => a.leaf.localeCompare(b.leaf, 'ja') || a.side.localeCompare(b.side);
      const order = JP.learningOrders[g.cat] || [];
      const rank = key => {
        const i = order.indexOf(key);
        return i < 0 ? order.length : i;
      };
      const branches = [...buckets].sort(([a], [b]) => rank(a) - rank(b)).map(([name, items]) => ({
        name,
        items: items.sort(byName)
      }));
      return {
        ...g,
        branches
      };
    });
    return {
      all,
      index
    };
  }, [groups]);
  const selected = labelled.index.get(props.selectedId);
  React.useEffect(() => {
    setCategory(selected?.category ?? null);
    setMiddle(selected?.branch ?? null);
  }, [props.activePreset]);
  React.useEffect(() => {
    if (selected) {
      setCategory(selected.category);
      setMiddle(selected.branch);
    }
  }, [props.selectedId]);
  const current = labelled.all.find(g => g.cat === category) || labelled.all.find(g => g.cat === 'cortex') || labelled.all[0];
  const inSide = it => window.Mode1Section.sideState(props.mode1Hemis, it.category, it.side) !== 'off';
  const branches = (current?.branches || []).map(g => ({
    ...g,
    items: g.items.filter(inSide)
  })).filter(g => g.items.length);
  const showDirect = branches.reduce((count, b) => count + b.items.length, 0) <= 8;
  const openBranch = branches.find(b => b.name === middle);
  const searching = !!props.search?.trim();
  const results = searching ? labelled.all.flatMap(g => g.branches.flatMap(b => b.items.filter(it => inSide(it) && props.matchedIds?.has(it.id)))) : [];
  const pathSelection = !searching && selected?.category === current?.cat && (showDirect || selected?.branch === middle) && selected && inSide(selected) ? selected : null;
  const path = searching ? ['検索結果'] : current ? [current.label, ...(openBranch?.name ? [openBranch.name] : []), ...(pathSelection ? [pathSelection.leaf] : [])] : [];
  const chooseCategory = cat => {
    if (searching) props.setSearch('');
    setCategory(cat);
    setMiddle(null);
  };
  const pulseBranch = branch => props.onPulseBranch?.(current.cat, branch.items.map(it => it.id));
  const renderItem = (it, column) => {
    if (!it) return null;
    const side = it.side === 'left' ? '左' : it.side === 'right' ? '右' : '';
    const state = props.nodeDisplay?.[it.id],
      caption = state === 'off' ? '非表示' : state === 'fade' ? '半透明' : '';
    const label = [side, it.leaf, caption ? '（' + caption + '）' : ''].filter(Boolean).join(' ');
    return /*#__PURE__*/React.createElement("button", {
      type: "button",
      className: 'atlas-item-name atlas-learning-item ' + column + (props.selectedId === it.id ? ' is-active' : ''),
      "aria-pressed": props.selectedId === it.id,
      "aria-label": label,
      title: label + ' / ' + it.label,
      onClick: () => props.onSelect(it.id)
    }, side && /*#__PURE__*/React.createElement("span", {
      className: "atlas-learning-side",
      "aria-hidden": "true"
    }, side), /*#__PURE__*/React.createElement("span", {
      className: "atlas-learning-item-label"
    }, it.leaf, caption && /*#__PURE__*/React.createElement("span", {
      className: "atlas-learning-item-state"
    }, "\uFF08", caption, "\uFF09")));
  };
  const renderRows = (items, inSearch = false) => /*#__PURE__*/React.createElement("div", {
    className: "atlas-learning-rows"
  }, mode1PairedRows(items).map(row => {
    const first = row.wide || row.left || row.right;
    return /*#__PURE__*/React.createElement("div", {
      className: "atlas-learning-row",
      key: row.key
    }, renderItem(row.wide, 'atlas-learning-wide'), renderItem(row.left, 'atlas-learning-left'), renderItem(row.right, 'atlas-learning-right'), inSearch && /*#__PURE__*/React.createElement("div", {
      className: "atlas-learning-search-path"
    }, first.path.slice(0, -1).join(' › ')));
  }));
  return /*#__PURE__*/React.createElement("div", {
    className: "atlas-mode1-browser atlas-learning-tree"
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-section-title"
  }, "\u69CB\u9020\u3092\u9078\u3076"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-learning-caption"
  }, "\u5927\u30AB\u30C6\u30B4\u30EA"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-categories",
    role: "group",
    "aria-label": "\u5927\u30AB\u30C6\u30B4\u30EA"
  }, labelled.all.map(g => /*#__PURE__*/React.createElement("button", {
    key: g.cat,
    type: "button",
    className: 'atlas-choice' + (!searching && current?.cat === g.cat ? ' is-active' : ''),
    "aria-pressed": !searching && current?.cat === g.cat,
    title: g.label,
    onClick: () => chooseCategory(g.cat)
  }, g.label))), !!path.length && /*#__PURE__*/React.createElement("div", {
    className: "atlas-learning-location"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "atlas-learning-path",
    "aria-label": "\u73FE\u5728\u306E\u968E\u5C64"
  }, /*#__PURE__*/React.createElement("span", null, path.join(' › '))), !searching && current && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-layer-mini",
    onClick: () => props.onToggleLayer(current.cat),
    "aria-pressed": !!props.layerOn?.[current.cat]
  }, props.layerOn?.[current.cat] ? '表示 ON' : '表示 OFF')), searching ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "atlas-browser-subhead"
  }, /*#__PURE__*/React.createElement("span", null, results.length, " \u4EF6")), results.length ? renderRows(results, true) : /*#__PURE__*/React.createElement("div", {
    className: "atlas-empty"
  }, "\u4E00\u81F4\u3059\u308B\u69CB\u9020\u304C\u3042\u308A\u307E\u305B\u3093")) : /*#__PURE__*/React.createElement(React.Fragment, null, !branches.length && /*#__PURE__*/React.createElement("div", {
    className: "atlas-empty"
  }, "\u3053\u306E\u5DE6\u53F3\u8A2D\u5B9A\u306B\u8A72\u5F53\u3059\u308B\u69CB\u9020\u306F\u3042\u308A\u307E\u305B\u3093"), branches.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "atlas-learning-caption"
  }, showDirect ? '個別構造' : '中カテゴリ'), showDirect ? branches.map(b => /*#__PURE__*/React.createElement("section", {
    className: "atlas-learning-branch",
    key: b.name || current.cat,
    "aria-label": b.name || current.label
  }, b.name && /*#__PURE__*/React.createElement("h4", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-branch-title",
    title: "\u3053\u306E\u7BC4\u56F2\u3092\u5F37\u8ABF",
    onClick: () => pulseBranch(b)
  }, b.name)), renderRows(b.items))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "atlas-learning-branches",
    role: "group",
    "aria-label": "\u4E2D\u30AB\u30C6\u30B4\u30EA"
  }, branches.map(b => /*#__PURE__*/React.createElement("button", {
    key: b.name || current.cat,
    type: "button",
    className: 'atlas-choice' + (openBranch === b ? ' is-active' : ''),
    "aria-expanded": openBranch === b,
    "aria-controls": openBranch === b ? 'atlas-learning-leaves' : undefined,
    onClick: () => {
      setMiddle(openBranch === b ? null : b.name);
      if (openBranch !== b) pulseBranch(b);
    }
  }, b.name || current.label, /*#__PURE__*/React.createElement("small", {
    "aria-label": b.items.length + '件'
  }, b.items.length)))), openBranch ? /*#__PURE__*/React.createElement("section", {
    className: "atlas-learning-branch",
    id: "atlas-learning-leaves",
    "aria-label": openBranch.name
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-learning-caption"
  }, "\u500B\u5225\u69CB\u9020"), renderRows(openBranch.items)) : /*#__PURE__*/React.createElement("div", {
    className: "atlas-empty"
  }, "\u4E2D\u30AB\u30C6\u30B4\u30EA\u3092\u9078\u3076\u3068\u3001\u500B\u5225\u69CB\u9020\u304C\u8868\u793A\u3055\u308C\u307E\u3059"))));
}
function ControlPanel(props) {
  const {
    collapsed,
    setCollapsed,
    mode,
    setMode
  } = props;
  const [layersOpen, setLayersOpen] = React.useState(false);
  const [viewsOpen, setViewsOpen] = React.useState(false);
  const layersShown = layersOpen || !!props.q; // a search always reveals the matched tree
  // typing in search auto-collapses the cinematic views (results take the space);
  // clearing it reopens them. Manual toggling still works while a query is active.
  const hasSearch = !!props.search;
  React.useEffect(() => {
    if (hasSearch) setViewsOpen(false);
  }, [hasSearch]);
  const mobile = props.mobile;
  // on mobile the controls live in the bottom sheet; when a structure is selected the
  // selection card takes that same spot, so we hide the controls behind it
  if (mobile && props.selectedId != null) return null;
  const panelTitle = collapsed ? '操作パネルを開く' : '操作パネルを折り畳む';
  return /*#__PURE__*/React.createElement("aside", {
    ref: props.panelRef,
    className: "glass glass-top-hi atlas-fixed-panel",
    "data-mobile": mobile ? 'true' : undefined,
    "data-collapsed": collapsed ? 'true' : undefined,
    "aria-label": "\u64CD\u4F5C\u30D1\u30CD\u30EB"
  }, /*#__PURE__*/React.createElement("div", {
    className: "noselect atlas-fixed-panel-header"
  }, collapsed ? /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-panel-open",
    "aria-label": panelTitle,
    "aria-expanded": false,
    title: panelTitle,
    onClick: () => setCollapsed(false)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: mobile ? 'chevUp' : 'chevRight',
    size: 18
  })) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("img", {
    src: "atlascend-brain-icon.png",
    alt: "ATLASCEND Brain",
    draggable: false,
    style: {
      width: 39,
      height: 39,
      flex: '0 0 39px',
      borderRadius: 10,
      objectFit: 'cover',
      display: 'block'
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: 3
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'baseline',
      gap: 5,
      minWidth: 0,
      whiteSpace: 'nowrap'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 8,
      fontWeight: 750,
      letterSpacing: '0.13em',
      color: 'var(--ink-faint)'
    }
  }, "ATLASCEND"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 21,
      fontWeight: 800,
      letterSpacing: '-0.035em',
      color: 'var(--ink)',
      lineHeight: 1
    }
  }, "Brain"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 8,
      fontWeight: 800,
      letterSpacing: '0.03em',
      padding: '2px 4px',
      borderRadius: 5,
      background: 'var(--accent-soft)',
      color: 'var(--accent)'
    }
  }, "BETA")), /*#__PURE__*/React.createElement("div", {
    title: "On the Shoulders of Giants. Beyond the Atlas.",
    style: {
      fontSize: 8,
      fontWeight: 500,
      letterSpacing: '-0.025em',
      color: 'var(--ink-faint)',
      lineHeight: 1.2,
      whiteSpace: 'nowrap',
      overflow: 'hidden',
      textOverflow: 'ellipsis'
    }
  }, "On the Shoulders of Giants. Beyond the Atlas.")), /*#__PURE__*/React.createElement("button", {
    className: "atlas-panel-open",
    type: "button",
    "aria-label": panelTitle,
    "aria-expanded": true,
    title: panelTitle,
    onClick: () => setCollapsed(true)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: mobile ? 'chevDown' : 'chevLeft',
    size: 18
  })))), !collapsed && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 4,
      padding: mobile ? '10px' : '0 12px 12px'
    }
  }, [['Mode 1', 'Anatomy', false, 'anatomy'], ['Mode 2', 'Pathways', false, 'pathways'], ['Mode 3', 'CT/MRI', false, 'imaging']].map(([name, sub, disabled, id]) => /*#__PURE__*/React.createElement("button", {
    key: name,
    type: "button",
    disabled: disabled,
    onClick: () => !disabled && props.onAtlasMode(id),
    title: disabled ? '未実装' : name + 'に切り替え',
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 2,
      alignItems: 'center',
      justifyContent: 'center',
      padding: '8px 2px',
      fontSize: 11,
      fontWeight: 700,
      borderRadius: 9,
      border: disabled || props.atlasMode !== id ? '1px solid var(--hair)' : '1px solid var(--accent)',
      background: disabled || props.atlasMode !== id ? 'rgba(16,20,32,0.025)' : 'var(--accent-soft)',
      color: disabled ? 'var(--ink-ghost)' : props.atlasMode === id ? 'var(--accent)' : 'var(--ink-soft)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      fontFamily: 'var(--font)',
      lineHeight: 1.3
    }
  }, /*#__PURE__*/React.createElement("span", null, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 10,
      fontWeight: 500
    }
  }, sub)))), /*#__PURE__*/React.createElement("div", {
    className: "scroll atlas-panel-scroll",
    style: {
      minHeight: 0,
      flex: 1,
      overflowY: 'auto',
      overscrollBehavior: 'contain'
    }
  }, props.atlasMode === 'imaging' ? /*#__PURE__*/React.createElement("section", {
    className: "mode3-panel-controls",
    style: {
      padding: '8px 12px',
      fontSize: 11,
      lineHeight: 1.3,
      color: 'var(--ink-soft)',
      boxSizing: 'border-box'
    },
    "aria-label": "Mode 3 \u64CD\u4F5C"
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-section-title atlas-mode-reset-heading"
  }, /*#__PURE__*/React.createElement("span", null, "CT / MRI"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice atlas-panel-reset",
    onClick: props.onMode3Reset,
    title: "Mode 3\u3060\u3051\u521D\u671F\u8868\u793A\u306B\u623B\u3059"
  }, "\u521D\u671F\u8868\u793A")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
      gap: 5,
      marginBottom: 7
    }
  }, [['ct', 'CT'], ['t1', 'MRI T1'], ['t2', 'MRI T2']].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    type: "button",
    onClick: () => {
      props.onMode3Mod(id);
      if (id === 'ct' !== (props.mode3Mod === 'ct')) {
        const b = props.mode3Meta?.[id]?.bounds;
        if (b) props.onMode3Position(props.mode3LesionEnabled ? b.map(([lo, hi], i) => (lo + hi) / 2 + (hi - lo) * ({
          mca: [-.235, .055, .055],
          capsule: [-.095, -.02, .005],
          thalamus: [-.065, -.065, -.03],
          lacune: [-.095, -.015, .03]
        }[props.mode3LesionRegion] || [-.235, .055, .055])[i]) : id === 'ct' ? b.map(([lo, hi]) => (lo + hi) / 2) : [0, -16, 30]);
      }
    },
    "aria-pressed": props.mode3Mod === id,
    style: {
      padding: '6px 3px',
      borderRadius: 8,
      fontSize: 12,
      fontWeight: props.mode3Mod === id ? 800 : 500,
      cursor: 'pointer',
      border: '1px solid ' + (props.mode3Mod === id ? 'var(--accent)' : 'var(--hair)'),
      background: props.mode3Mod === id ? 'var(--accent-soft)' : 'rgba(255,255,255,.34)',
      color: 'var(--ink)'
    }
  }, label))), props.mode3Mod === 'ct' && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--ink)',
      marginBottom: 6
    }
  }, "CT\u30A6\u30A3\u30F3\u30C9\u30A6"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 6
    }
  }, [['brain', '脳条件'], ['bone', '骨条件']].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    type: "button",
    onClick: () => props.onMode3CTWindow(id),
    "aria-pressed": props.mode3CTWindow === id,
    style: {
      flex: 1,
      borderRadius: 8,
      padding: '5px',
      border: '1px solid ' + (props.mode3CTWindow === id ? 'var(--accent)' : 'var(--hair)'),
      background: props.mode3CTWindow === id ? 'var(--accent-soft)' : 'rgba(255,255,255,.34)',
      color: 'var(--ink)',
      cursor: 'pointer'
    }
  }, label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: 'var(--ink)',
      marginBottom: 5
    }
  }, props.mode3Mod === 'ct' ? '断面位置（CT原画像座標）' : '断面位置（ICBM152 MNI座標）'), !props.mode3Position || !props.mode3Meta?.[props.mode3Mod] ? /*#__PURE__*/React.createElement("div", {
    style: {
      color: 'var(--ink-faint)',
      fontSize: 11,
      marginBottom: 7
    }
  }, "\u753B\u50CF\u8AAD\u8FBC\u5F8C\u306B\u64CD\u4F5C\u3067\u304D\u307E\u3059\u3002") : /*#__PURE__*/React.createElement(React.Fragment, null, [[2, '水平断面', 'S–I'], [1, '前額断面', 'A–P'], [0, '矢状断面', 'R–L']].map(([axis, name, direction]) => {
    const bounds = props.mode3Meta[props.mode3Mod].bounds[axis],
      value = props.mode3Position[axis];
    const inRange = value >= bounds[0] && value <= bounds[1];
    return /*#__PURE__*/React.createElement("div", {
      key: axis,
      style: {
        marginBottom: 7
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 6,
        marginBottom: 4
      }
    }, /*#__PURE__*/React.createElement("label", {
      style: {
        fontWeight: 650,
        color: 'var(--ink)'
      }
    }, name, " ", /*#__PURE__*/React.createElement("span", {
      style: {
        fontWeight: 400,
        fontSize: 10
      }
    }, "(", direction, ")")), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 10,
        color: inRange ? 'var(--ink-soft)' : '#b65042'
      }
    }, value.toFixed(1), " mm", !inRange ? ' 範囲外' : '')), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: '26px minmax(0,1fr) 26px',
        gap: 5,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-label": name + 'を1 mm下げる',
      style: {
        padding: '2px 0',
        borderRadius: 6,
        border: '1px solid var(--hair)'
      },
      onClick: () => props.onMode3Position(c => {
        const r = [...c];
        r[axis] = Math.max(bounds[0], Math.min(bounds[1], r[axis] - 1));
        return r;
      })
    }, "\u2212"), /*#__PURE__*/React.createElement("input", {
      type: "range",
      "aria-label": name + 'の位置',
      min: bounds[0],
      max: bounds[1],
      step: "0.5",
      value: Math.max(bounds[0], Math.min(bounds[1], value)),
      onChange: e => props.onMode3Position(c => {
        const r = [...c];
        r[axis] = Number(e.target.value);
        return r;
      }),
      style: {
        width: '100%',
        accentColor: 'var(--accent)'
      }
    }), /*#__PURE__*/React.createElement("button", {
      type: "button",
      "aria-label": name + 'を1 mm上げる',
      style: {
        padding: '2px 0',
        borderRadius: 6,
        border: '1px solid var(--hair)'
      },
      onClick: () => props.onMode3Position(c => {
        const r = [...c];
        r[axis] = Math.min(bounds[1], Math.max(bounds[0], r[axis] + 1));
        return r;
      })
    }, "\uFF0B")));
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: 6,
      marginBottom: 7
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => props.onMode3Fit(),
    style: {
      border: '1px solid var(--hair)',
      borderRadius: 7,
      padding: 5,
      background: 'rgba(255,255,255,.4)'
    }
  }, "\u753B\u50CF\u3092\u5168\u4F53\u8868\u793A"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => {
      const b = props.mode3Meta?.[props.mode3Mod]?.bounds;
      if (b) props.onMode3Position(b.map(([lo, hi]) => (lo + hi) / 2));
    },
    style: {
      border: '1px solid var(--hair)',
      borderRadius: 7,
      padding: 5,
      background: 'rgba(255,255,255,.4)'
    }
  }, "\u5EA7\u6A19\u3092\u4E2D\u592E\u3078")), /*#__PURE__*/React.createElement("div", {
    className: "mode3-lesion-panel",
    role: "group",
    "aria-label": "\u75C5\u5909\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3"
  }, /*#__PURE__*/React.createElement("div", {
    className: "mode3-lesion-heading"
  }, /*#__PURE__*/React.createElement("strong", null, "\u75C5\u5909\u30B7\u30DF\u30E5\u30EC\u30FC\u30B7\u30E7\u30F3"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: props.mode3LesionEnabled ? 'on' : '',
    onClick: () => {
      const next = !props.mode3LesionEnabled;
      props.onMode3LesionEnabled(next);
      if (next) {
        const b = props.mode3Meta?.[props.mode3Mod]?.bounds;
        if (b) {
          const mid = b.map(([lo, hi]) => (lo + hi) / 2),
            spans = b.map(([lo, hi]) => hi - lo);
          const offsets = {
            mca: [-.235, .055, .055],
            capsule: [-.095, -.02, .005],
            thalamus: [-.065, -.065, -.03],
            lacune: [-.095, -.015, .03]
          };
          const offset = offsets[props.mode3LesionRegion] || offsets.mca;
          props.onMode3Position(mid.map((v, i) => v + spans[i] * offset[i]));
        }
      }
    },
    "aria-pressed": props.mode3LesionEnabled
  }, props.mode3LesionEnabled ? 'ON' : 'OFF')), /*#__PURE__*/React.createElement("div", {
    className: "mode3-lesion-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u7A2E\u985E"), /*#__PURE__*/React.createElement("div", {
    className: "mode3-choice-grid two"
  }, [['ischemia', '脳梗塞'], ['hemorrhage', '脳出血']].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    type: "button",
    disabled: !props.mode3LesionEnabled,
    "aria-pressed": props.mode3LesionKind === id,
    className: props.mode3LesionKind === id ? 'selected' : '',
    onClick: () => {
      props.onMode3LesionKind(id);
      if (id === 'hemorrhage' && props.mode3LesionRegion === 'lacune') {
        props.onMode3LesionRegion('capsule');
        const b = props.mode3Meta?.[props.mode3Mod]?.bounds;
        if (b) {
          const off = [-.095, -.02, .005];
          props.onMode3Position(b.map(([lo, hi], i) => (lo + hi) / 2 + (hi - lo) * off[i]));
        }
      }
    }
  }, label)))), /*#__PURE__*/React.createElement("div", {
    className: "mode3-lesion-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u90E8\u4F4D"), /*#__PURE__*/React.createElement("div", {
    className: "mode3-choice-grid four"
  }, [['mca', 'MCA'], ['capsule', '被殻・内包'], ['thalamus', '視床'], ...(props.mode3LesionKind === 'hemorrhage' ? [] : [['lacune', 'ラクナ']])].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    type: "button",
    disabled: !props.mode3LesionEnabled,
    title: id === 'lacune' ? 'ラクナ梗塞' : undefined,
    "aria-pressed": props.mode3LesionRegion === id,
    className: props.mode3LesionRegion === id ? 'selected' : '',
    onClick: () => {
      props.onMode3LesionRegion(id);
      const b = props.mode3Meta?.[props.mode3Mod]?.bounds;
      if (b) {
        const mid = b.map(([lo, hi]) => (lo + hi) / 2),
          spans = b.map(([lo, hi]) => hi - lo);
        const offsets = {
          mca: [-.235, .055, .055],
          capsule: [-.095, -.02, .005],
          thalamus: [-.065, -.065, -.03],
          lacune: [-.095, -.015, .03]
        };
        props.onMode3Position(mid.map((v, i) => v + spans[i] * offsets[id][i]));
      }
    }
  }, label)))), /*#__PURE__*/React.createElement("div", {
    className: "mode3-lesion-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u8868\u793A"), /*#__PURE__*/React.createElement("div", {
    className: "mode3-choice-grid two"
  }, [['realistic', '実画像'], ['enhanced', '強調表示']].map(([id, label]) => /*#__PURE__*/React.createElement("button", {
    key: id,
    type: "button",
    disabled: !props.mode3LesionEnabled,
    "aria-pressed": props.mode3LesionView === id,
    className: props.mode3LesionView === id ? 'selected' : '',
    onClick: () => props.onMode3LesionView(id)
  }, label)))), /*#__PURE__*/React.createElement("div", {
    className: "mode3-lesion-actions"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    disabled: !props.mode3LesionEnabled || !props.mode3Meta?.[props.mode3Mod],
    onClick: () => {
      const b = props.mode3Meta?.[props.mode3Mod]?.bounds;
      if (!b) return;
      const off = {
        mca: [-.235, .055, .055],
        capsule: [-.095, -.02, .005],
        thalamus: [-.065, -.065, -.03],
        lacune: [-.095, -.015, .03]
      }[props.mode3LesionRegion] || [-.235, .055, .055];
      props.onMode3Position(b.map(([lo, hi], i) => (lo + hi) / 2 + (hi - lo) * off[i]));
    }
  }, "\u25CE \u75C5\u5909\u4E2D\u5FC3\uFF083\u65AD\u9762\uFF09")), /*#__PURE__*/React.createElement("div", {
    className: "mode3-timeline-head"
  }, /*#__PURE__*/React.createElement("span", null, "\u767A\u75C7\u5F8C\u306E\u7D4C\u904E"), /*#__PURE__*/React.createElement("b", null, ['発症時 (0–6h)', '24時間', '7日', '慢性期'][props.mode3LesionTime])), /*#__PURE__*/React.createElement("input", {
    className: "mode3-timeline",
    type: "range",
    min: "0",
    max: "3",
    step: "1",
    value: props.mode3LesionTime,
    disabled: !props.mode3LesionEnabled,
    onChange: e => props.onMode3LesionTime(Number(e.target.value)),
    "aria-label": "\u767A\u75C7\u5F8C\u306E\u7D4C\u904E"
  }), /*#__PURE__*/React.createElement("div", {
    className: "mode3-time-marks"
  }, /*#__PURE__*/React.createElement("span", null, "\u767A\u75C7"), /*#__PURE__*/React.createElement("span", null, "24h"), /*#__PURE__*/React.createElement("span", null, "7d"), /*#__PURE__*/React.createElement("span", null, "\u6162\u6027")))) : props.atlasMode === 'pathways' ? /*#__PURE__*/React.createElement(Mode2Panel, props) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("section", {
    className: "atlas-compact-body",
    "aria-label": "Mode 1 \u64CD\u4F5C"
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-mode1-search-row"
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-search"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "search",
    size: 14
  }), /*#__PURE__*/React.createElement("input", {
    "aria-label": "\u69CB\u9020\u540D\u3092\u691C\u7D22",
    value: props.search,
    onChange: e => props.setSearch(e.target.value),
    placeholder: props.activePreset && props.activePreset !== 'whole' ? 'プリセット内を検索（日／英）' : '構造名を検索（日／英）'
  }), props.search && /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u691C\u7D22\u8A9E\u3092\u6D88\u53BB",
    onClick: () => props.setSearch('')
  }, "\xD7")), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice atlas-mode1-reset",
    onClick: props.onReset
  }, "\u521D\u671F\u8868\u793A")), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u5DE6\u53F3\u534A\u7403"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-segments",
    role: "group",
    "aria-label": "\u5DE6\u53F3\u534A\u7403"
  }, [['left', '左'], ['right', '右']].map(([k, l]) => {
    const st = props.mode1Hemis[k];
    const name = {
      on: 'ON',
      fade: 'Fade',
      off: 'OFF'
    }[st];
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      type: "button",
      className: 'atlas-choice' + (st !== 'off' ? ' is-active' : ''),
      "aria-label": l + '半球：' + name,
      title: "ON \u2192 Fade \u2192 OFF",
      onClick: () => props.onCycleMode1Hemi(k)
    }, l, " ", name);
  }))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u57FA\u672C\u89E3\u5256"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-segments"
  }, [['brainstem', '脳幹'], ['cerebellum', '小脳'], ['spinal', '脊髄']].map(([k, l]) => {
    const st = props.contextVisibility?.[k] || 'on';
    return /*#__PURE__*/React.createElement("button", {
      key: k,
      type: "button",
      className: 'atlas-choice' + (st !== 'off' ? ' is-active' : ''),
      onClick: () => props.onContextVisibility(k, st === 'on' ? 'fade' : st === 'fade' ? 'off' : 'on')
    }, l, " ", st === 'on' ? 'ON' : st === 'fade' ? 'Fade' : 'OFF');
  }))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row atlas-fade-opacity"
  }, /*#__PURE__*/React.createElement("span", null, "Fade\u306E\u4E0D\u900F\u660E\u5EA6"), /*#__PURE__*/React.createElement("input", {
    "aria-label": "Fade\u306E\u4E0D\u900F\u660E\u5EA6",
    title: "Fade\u8A2D\u5B9A\u306E\u3059\u3079\u3066\u306E\u4E0D\u900F\u660E\u5EA6\u30020%\u3067\u975E\u8868\u793A\u3001100%\u3067\u4E0D\u900F\u660E",
    className: "atlas-compact-range",
    type: "range",
    min: "0",
    max: "1",
    step: "0.01",
    value: props.fadeOpacity,
    onChange: e => props.setFadeOpacity(Number(e.target.value))
  }), /*#__PURE__*/React.createElement("b", null, Math.round(props.fadeOpacity * 100), "%")), /*#__PURE__*/React.createElement("div", {
    className: "atlas-section-title atlas-section-secondary"
  }, "\u8868\u793A\u30D7\u30EA\u30BB\u30C3\u30C8"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-preset-grid"
  }, (props.presets || []).map(v => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: v.id,
    className: 'atlas-choice' + (props.activePreset === v.id ? ' is-active' : ''),
    "aria-pressed": props.activePreset === v.id,
    onClick: () => props.onPreset(v.id)
  }, v.label))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-compact-row m1-spin-row"
  }, /*#__PURE__*/React.createElement("span", null, "\u56DE\u8EE2"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-segments",
    role: "group",
    "aria-label": "\u81EA\u52D5\u56DE\u8EE2"
  }, [['idle', '待機中のみ'], ['stop', '停止'], ['spin', '常時回転']].map(([key, label]) => /*#__PURE__*/React.createElement("button", {
    type: "button",
    key: key,
    className: 'atlas-choice' + (props.mode1Spin === key ? ' is-active' : ''),
    "aria-pressed": props.mode1Spin === key,
    title: key === 'idle' ? '3D全体表示で10秒間操作しないと回転します' : undefined,
    onClick: () => props.onMode1Spin(key)
  }, label)))), /*#__PURE__*/React.createElement(AtlasMode1Browser, props), /*#__PURE__*/React.createElement("div", {
    className: "atlas-mode1-secondary-tools"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice",
    onClick: props.isolated ? props.onClearIsolate : props.onIsolateMatches,
    disabled: !props.isolated && !props.canIsolate
  }, props.isolated ? '単独表示解除' : '単独表示'), /*#__PURE__*/React.createElement("details", {
    className: "m1-share-actions"
  }, /*#__PURE__*/React.createElement("summary", null, "\u5171\u6709\u30FB\u4FDD\u5B58"), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice",
    onClick: props.onMode1Copy
  }, "\u8868\u793A\u30EA\u30F3\u30AF\u3092\u30B3\u30D4\u30FC"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice",
    onClick: props.onMode1Poster,
    disabled: props.mode1PosterBusy
  }, "\u753B\u50CF\u3092\u4FDD\u5B58"))))))), /*#__PURE__*/React.createElement("footer", {
    className: "atlas-resource-footer"
  }, /*#__PURE__*/React.createElement(BrainResourceLinks, null))));
}
const ghostBtn = {
  border: '1px solid var(--hair)',
  background: 'transparent',
  color: 'var(--ink-faint)',
  fontFamily: 'var(--font)',
  fontSize: 11,
  fontWeight: 600,
  padding: '3px 9px',
  borderRadius: 7,
  cursor: 'pointer'
};
const footBtn = {
  flex: 1,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 6,
  border: '1px solid var(--hair)',
  background: 'rgba(255,255,255,0.5)',
  color: 'var(--ink-soft)',
  fontFamily: 'var(--font)',
  fontSize: 12.5,
  fontWeight: 600,
  padding: '8px',
  borderRadius: 10,
  cursor: 'pointer',
  whiteSpace: 'nowrap'
};
Object.assign(window, {
  ControlPanel,
  Slider
});
