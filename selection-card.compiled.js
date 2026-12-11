/* Mode 1 — bilingual anatomy card. The original 3D node IDs are unchanged. */
function SelectionCard({
  node,
  color,
  catLabel,
  description,
  related,
  onRelated,
  onFocus,
  onIsolate,
  onClose,
  isolated,
  focused,
  onClearIsolate,
  mobile,
  rotationPaused,
  onResumeRotation,
  unified,
  unifiedDetails = unified,
  emphasis = 0,
  onNextEmphasis,
  nodeDisplay = 'on',
  onNextNodeDisplay,
  locationStatus,
  canLocateAgain,
  onLocateAgain,
  docked = false
}) {
  const [tab, setTab] = React.useState(0);
  React.useEffect(() => setTab(0), [node?.id]);
  if (!node) return null;
  const JP = window.Mode1JP;
  const visibilityLabel = {
    on: 'ON（表示）',
    fade: 'Fade（半透明）',
    off: 'OFF（非表示）'
  }[nodeDisplay];
  const info = JP.details[node.label];
  const ja = JP.label(node.label);
  const translated = ja !== node.label;
  const sideLabel = node.side === 'median' ? '正中' : node.side === 'left' ? '左' : '右';
  const cardStyle = mobile ? {
    position: 'absolute',
    left: 8,
    right: 8,
    bottom: 8,
    maxHeight: '67vh',
    overflow: 'hidden',
    padding: '16px',
    zIndex: 45
  } : {
    position: 'absolute',
    right: 16,
    top: 16,
    width: 390,
    maxWidth: 'min(390px,calc(100vw - 32px))',
    maxHeight: 'calc(100vh - 90px)',
    overflow: 'hidden',
    padding: '17px',
    zIndex: 30
  };
  if (docked) Object.assign(cardStyle, {
    position: 'relative',
    inset: 'auto',
    width: '100%',
    maxWidth: 'none',
    maxHeight: 'none',
    padding: '10px',
    zIndex: 0
  });
  if (unified) {
    cardStyle.overflow = 'auto';
    if (!mobile) {
      cardStyle.top = 206;
      cardStyle.maxHeight = 'calc(100dvh - 227px)';
    }
  }
  const paraStyle = {
    fontSize: 13,
    lineHeight: 1.7,
    color: 'var(--ink-soft)',
    margin: '5px 0 0'
  };
  const sectionStyle = {
    margin: '13px 0 0',
    paddingTop: 12,
    borderTop: '1px solid var(--hair-2)'
  };
  const sectionTitle = {
    fontSize: 12,
    fontWeight: 800,
    letterSpacing: '.02em',
    color: 'var(--ink)',
    margin: 0
  };
  return /*#__PURE__*/React.createElement("div", {
    className: "glass glass-top-hi pop atlas-selection-card",
    "data-mode1-card": node.id,
    style: cardStyle
  }, /*#__PURE__*/React.createElement("div", {
    className: unified ? 'm1-learning-card-header' : undefined,
    style: {
      display: 'flex',
      gap: 10,
      alignItems: 'flex-start'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 11,
      height: 11,
      borderRadius: 99,
      background: color,
      flex: '0 0 auto',
      marginTop: 6
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      flex: 1,
      minWidth: 0
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontWeight: 800,
      fontSize: 19,
      lineHeight: 1.3,
      color: 'var(--ink)'
    }
  }, ja), !unified && /*#__PURE__*/React.createElement("span", {
    className: 'atlas-priority-badge ' + JP.priority(node.label)
  }, JP.priority(node.label) === 'core' ? '重要' : '詳細'), translated && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: 'var(--ink-faint)',
      marginTop: 3
    }
  }, node.label), unified ? /*#__PURE__*/React.createElement("nav", {
    className: "atlas-learning-path m1-card-path",
    "aria-label": "\u89E3\u8AAC\u306E\u968E\u5C64"
  }, JP.learningPath(node).join(' › ')) : /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--ink-soft)',
      lineHeight: 1.55,
      marginTop: 6,
      fontWeight: 600
    }
  }, JP.hierarchy(node).join(' › ')), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10.5,
      color: 'var(--ink-faint)',
      marginTop: 3
    }
  }, sideLabel), node.label === 'Precentral gyrus' && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      color: 'var(--ink-faint)',
      marginTop: 5
    }
  }, "\u95A2\u9023\u9818\u57DF\uFF1A\u5927\u8133\u76AE\u8CEA \u203A \u524D\u982D\u8449 \u203A \u4E00\u6B21\u904B\u52D5\u91CE\uFF08M1\uFF09\u3008\u4E2D\u5FC3\u524D\u56DE\u5168\u4F53\u3068\u540C\u7FA9\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3009")), /*#__PURE__*/React.createElement(IconBtn, {
    name: "x",
    title: unified ? '選択解除・説明を閉じる' : '説明を閉じる',
    onClick: onClose,
    dim: 28,
    size: 15
  })), unified && locationStatus && /*#__PURE__*/React.createElement("aside", {
    className: "m1-locate-note"
  }, /*#__PURE__*/React.createElement("span", {
    role: "status"
  }, locationStatus), canLocateAgain && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-choice",
    onClick: onLocateAgain
  }, "\u5BFE\u8C61\u304C\u898B\u3048\u308B\u65AD\u9762\u3078")), unifiedDetails ? /*#__PURE__*/React.createElement("div", {
    className: "m1-details",
    "aria-label": "\u69CB\u9020\u306E\u89E3\u8AAC"
  }, ['神経解剖', '機能解剖', '臨床的意義'].map((name, i) => /*#__PURE__*/React.createElement("section", {
    key: name,
    "aria-label": name
  }, /*#__PURE__*/React.createElement("h3", null, name), /*#__PURE__*/React.createElement("p", null, info?.[i] || (i === 0 ? JP.generalNote(node) : i === 1 ? '個別の機能解説は未収載です。' : '個別の臨床解説は未収載です。'))))) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "atlas-detail-tabs",
    role: "tablist",
    "aria-label": "\u69CB\u9020\u306E\u89E3\u8AAC"
  }, ['神経解剖', '機能解剖', '臨床的意義'].map((name, i) => /*#__PURE__*/React.createElement("button", {
    key: i,
    role: "tab",
    "aria-selected": tab === i,
    onClick: () => setTab(i)
  }, name))), /*#__PURE__*/React.createElement("p", {
    className: "atlas-detail-paragraph"
  }, info ? info[tab] : tab === 0 ? JP.generalNote(node) : tab === 1 ? 'この詳細構造の個別機能解説は簡略化しています。周囲の主要構造や伝導路との関係を確認してください。' : '単独の障害から症候は断定できません。周囲の重要構造との位置関係を確認してください。')), node.source && node.source.indexOf('Z-Anatomy') === -1 && /*#__PURE__*/React.createElement("p", {
    style: {
      fontSize: 11,
      lineHeight: 1.6,
      color: 'var(--ink-faint)',
      margin: '12px 0 0'
    }
  }, "\u3053\u306E\u69CB\u9020\u306F ", node.source, " \u306B\u7531\u6765\u3059\u308B\u8FD1\u4F3C\u7684\u306A\u4F4D\u7F6E\u5408\u308F\u305B\u3092\u542B\u307F\u307E\u3059\u3002"), (unified || JP.priority(node.label) === 'core') && related && related.length > 0 && /*#__PURE__*/React.createElement("div", {
    style: sectionStyle
  }, /*#__PURE__*/React.createElement("h3", {
    style: sectionTitle
  }, "\u95A2\u9023\u3059\u308B\u69CB\u9020"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: 6,
      marginTop: 9
    }
  }, related.map(r => /*#__PURE__*/React.createElement("button", {
    key: r.id,
    onClick: () => onRelated(r.id),
    style: {
      fontFamily: 'var(--font)',
      fontSize: 11.5,
      color: 'var(--ink-soft)',
      border: '1px solid var(--hair)',
      borderRadius: 8,
      background: 'rgba(255,255,255,.6)',
      padding: '6px 9px',
      cursor: 'pointer'
    }
  }, JP.label(r.label), " ", r.side === 'median' ? '' : r.side === 'left' ? 'L' : 'R')))), unified ? /*#__PURE__*/React.createElement("div", {
    className: "m1-selected-tools",
    "aria-label": "\u9078\u629E\u3057\u305F\u69CB\u9020\u306E\u64CD\u4F5C"
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onFocus(node.id),
    "aria-pressed": !!focused,
    style: mode1CardButton(!!focused)
  }, focused ? '視点を戻す' : '対象にフォーカス'), /*#__PURE__*/React.createElement("button", {
    onClick: onNextEmphasis,
    title: "\u306A\u3057 \u2192 \u5468\u56F2\u3092\u8584\u304F \u2192 \u5358\u72EC\u8868\u793A",
    "aria-label": '強調表示：' + ['なし', '周囲を薄く', '単独表示'][emphasis],
    style: mode1CardButton(emphasis > 0)
  }, "\u5F37\u8ABF\u8868\u793A ", /*#__PURE__*/React.createElement("small", null, ['なし', '周囲を薄く', '単独表示'][emphasis])), /*#__PURE__*/React.createElement("button", {
    onClick: onNextNodeDisplay,
    title: "ON\uFF08\u8868\u793A\uFF09\u2192 Fade\uFF08\u534A\u900F\u660E\uFF09\u2192 OFF\uFF08\u975E\u8868\u793A\uFF09",
    "aria-label": '対象の表示：' + visibilityLabel,
    style: mode1CardButton(nodeDisplay !== 'on')
  }, "\u5BFE\u8C61\u306E\u8868\u793A ", /*#__PURE__*/React.createElement("small", null, visibilityLabel))) : /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 7,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => onFocus(node.id),
    style: mode1CardButton(!focused)
  }, focused ? '視点を戻す' : '対象にフォーカス'), /*#__PURE__*/React.createElement("button", {
    onClick: () => isolated ? onClearIsolate() : onIsolate(node.id),
    style: mode1CardButton(isolated)
  }, isolated ? '単独表示を解除' : '単独表示'), rotationPaused && /*#__PURE__*/React.createElement("button", {
    onClick: onResumeRotation,
    style: mode1CardButton(false)
  }, "\u81EA\u52D5\u56DE\u8EE2\u3092\u518D\u958B")));
}
function mode1CardButton(active) {
  return {
    flex: '1 1 auto',
    fontFamily: 'var(--font)',
    fontSize: 12,
    fontWeight: 700,
    padding: '9px 10px',
    borderRadius: 9,
    cursor: 'pointer',
    border: active ? '1px solid transparent' : '1px solid var(--hair)',
    background: active ? 'var(--accent)' : 'rgba(255,255,255,.6)',
    color: active ? '#fff' : 'var(--ink-soft)'
  };
}
Object.assign(window, {
  SelectionCard
});
