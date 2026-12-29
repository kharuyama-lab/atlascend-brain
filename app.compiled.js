/* Brain Project - app composition, state & scene wiring */

const MODE1_DEFAULT_HEMIS = {
  left: 'on',
  right: 'fade'
};
const MODE1_DEFAULT_FADE = .20;
const MODE2_CONTEXT_DEFAULTS = Object.freeze({
  cortex: 'fade',
  white_matter: 'fade',
  deep_grey: 'fade',
  diencephalon: 'fade',
  ventricles: 'fade',
  brainstem: 'fade',
  cerebellum: 'fade',
  spinal: 'fade',
  arteries: 'off',
  veins_sinuses: 'off',
  cranial_nerves: 'off',
  meninges_dura: 'off'
});
const NEXT_MODE2_CONTEXT_STATE = {
  on: 'fade',
  fade: 'off',
  off: 'on'
};
const CAT_ORDER = window.BRAIN.depth; // outer -> inner peel order
const SHORT = {
  meninges_dura: 'Dura & falx',
  veins_sinuses: 'Sinuses',
  arteries: 'Arteries',
  cortex: 'Cortex',
  white_matter: 'White matter',
  deep_grey: 'Deep grey',
  diencephalon: 'Diencephalon',
  ventricles: 'Ventricles',
  brainstem: 'Brainstem',
  cerebellum: 'Cerebellum',
  cranial_nerves: 'Nerves'
};
const PRESETS = [{
  id: 'whole',
  label: '脳全体',
  color: 'var(--c-cortex)',
  on: CAT_ORDER,
  cortex: 1,
  focus: null
}, {
  id: 'surface',
  label: '大脳皮質',
  color: 'var(--c-cortex)',
  on: ['cortex'],
  cortex: 1,
  focus: null
}, {
  id: 'vasc',
  label: '脳血管',
  color: 'var(--c-arteries)',
  on: ['arteries', 'veins_sinuses'],
  cortex: 0.12,
  focus: 'arteries'
}, {
  id: 'willis',
  label: 'ウィリス動脈輪',
  color: 'var(--c-arteries)',
  on: ['arteries'],
  cortex: 0.08,
  focus: 'arteries',
  subset: {
    arteries: ['Anterior cerebral artery', 'Anterior communicating artery', 'Internal carotid artery', 'Posterior communicating artery', 'Posterior cerebral artery', 'Basilar artery']
  }
}, {
  id: 'vent',
  label: '脳室',
  color: 'var(--c-ventricles)',
  on: ['ventricles'],
  cortex: 0.10,
  focus: 'ventricles'
}, {
  id: 'dura',
  label: '髄膜・硬膜',
  color: 'var(--c-meninges_dura)',
  on: ['meninges_dura', 'veins_sinuses'],
  cortex: 0.30,
  focus: null
}, {
  id: 'limbic',
  label: '辺縁系',
  color: 'var(--c-deep_grey)',
  on: ['deep_grey', 'white_matter', 'diencephalon'],
  cortex: 0.12,
  focus: 'deep_grey',
  // Only the true limbic structures - excludes corpus callosum, basal ganglia, thalamus, geniculate/optic relays, etc.
  subset: {
    deep_grey: ['Lateral nucleus', 'Basolateral complex', 'Central nucleus', 'Corticomedial group', 'Septal nuclei'],
    white_matter: ['Fornix', 'Hippocampal commissure', 'Stria terminalis', 'Anterior commissure'],
    diencephalon: ['Mamillary body', 'Preoptic hypothalamus', 'Anterior hypothalamus', 'Tuberal hypothalamus', 'Lateral hypothalamus', 'Posterior hypothalamus', 'Habenula', 'Stria medullaris thalami']
  }
}, {
  id: 'thalnuc',
  label: '間脳・視床',
  color: 'var(--c-diencephalon)',
  on: ['diencephalon', 'deep_grey'],
  cortex: 0.10,
  focus: 'diencephalon',
  // Keep the legacy preset ID for shared links. Limit this view to the model's
  // diencephalic structures rather than all atlas entries grouped near them.
  subset: {
    diencephalon: ['Pulvinar', 'Anterior nuclei of thalamus', 'Mediodorsal nucleus', 'Ventral laterodorsal nucleus', 'Ventral lateroventral nucleus', 'Ventral anterior nucleus', 'Intralaminar and lateral posterior nuclei', 'Lateral geniculate body', 'Medial geniculate body', 'Preoptic hypothalamus', 'Anterior hypothalamus', 'Tuberal hypothalamus', 'Lateral hypothalamus', 'Posterior hypothalamus', 'Mamillary body', 'Habenula', 'Pineal gland', 'Stria medullaris thalami', 'Posterior commissure'],
    deep_grey: ['Subthalamic nucleus']
  }
}, {
  id: 'bgnuc',
  label: '大脳基底核',
  color: 'var(--c-deep_grey)',
  on: ['deep_grey'],
  cortex: 0.10,
  focus: 'deep_grey',
  // Caudate/putamen/accumbens + the atlas-derived pallidal & subthalamic nuclei (GPe/GPi, STN, SN).
  subset: {
    deep_grey: ['Caudate nucleus', 'Putamen', 'Nucleus accumbens', 'Globus pallidus external', 'Globus pallidus internal', 'Subthalamic nucleus', 'Substantia nigra']
  }
}, {
  id: 'nerves',
  label: '脳神経',
  color: 'var(--c-cranial_nerves)',
  on: ['cranial_nerves', 'brainstem'],
  cortex: 0.12,
  focus: 'cranial_nerves'
}];

// A preset is a selectable scope, not just a set of visible background layers.
function mode1PresetHas(preset, node) {
  if (!node) return false;
  if (!preset || preset.id === 'whole') return true;
  return preset.on.includes(node.category) && (preset.id !== 'surface' || node.label !== 'Hippocampus') && (!preset.subset?.[node.category] || preset.subset[node.category].includes(node.label));
}

// Mode 2 reuses the HCP-derived original pathways. The expanded metadata lives in mode2-pathways.js.
const MODE1_PATHWAYS = [{
  label: 'Corticospinal tract',
  ja: '皮質脊髄路',
  group: '運動系'
}, {
  label: 'Corticobulbar tract',
  ja: '皮質延髄路',
  group: '運動系'
}, {
  label: 'Reticulospinal tract',
  ja: '網様体脊髄路',
  group: '運動系'
}, {
  label: 'Medial lemniscus',
  ja: '内側毛帯',
  group: '感覚系'
}, {
  label: 'Superior thalamic radiation',
  ja: '上視床放線',
  group: '感覚系'
}, {
  label: 'Optic radiation',
  ja: '視放線',
  group: '視覚系'
}, {
  label: 'Dentatorubrothalamic tract',
  ja: '歯状核赤核視床路',
  group: '小脳関連'
}];

// Shuffle palettes - 12 subsystems incl. white-matter tracts. These are deliberately
// far apart from each other (cortex tone, saturation and overall mood all shift) so a
// single tap on "Palette" is an unmistakable change, not a subtle nudge. The page default
// lives in data.js (window.BRAIN.palette); a refresh always returns to it.
const PALETTES = [
// Jewel - saturated, gem-bright on a warm-cream cortex
{
  name: 'Jewel',
  colors: {
    cortex: '#E7DEC9',
    white_matter: '#D7DDE8',
    deep_grey: '#B57BE0',
    diencephalon: '#7E8CF2',
    brainstem: '#E8B24A',
    cerebellum: '#F0894E',
    ventricles: '#3FC8D6',
    arteries: '#F05068',
    veins_sinuses: '#5078E8',
    cranial_nerves: '#D9D24A',
    meninges_dura: '#CC63CC',
    tracts: '#46C2B0'
  }
},
// Ice - cool monochrome blues/teals, cortex a pale frost, one warm rescue (arteries)
{
  name: 'Ice',
  colors: {
    cortex: '#D6E2EC',
    white_matter: '#C4D4E2',
    deep_grey: '#6E86C8',
    diencephalon: '#4F9AD6',
    brainstem: '#3FB0C4',
    cerebellum: '#56C8C0',
    ventricles: '#7FE0E4',
    arteries: '#F2756A',
    veins_sinuses: '#3E72C8',
    cranial_nerves: '#9ED0E0',
    meninges_dura: '#8C9ED8',
    tracts: '#34C0D8'
  }
},
// Ember - earthy, warm clay & amber; cool structures pulled toward terracotta
{
  name: 'Ember',
  colors: {
    cortex: '#E8CDA8',
    white_matter: '#D8C4B0',
    deep_grey: '#C2683E',
    diencephalon: '#B8884A',
    brainstem: '#E0982E',
    cerebellum: '#E8743A',
    ventricles: '#C9A86A',
    arteries: '#E03C3C',
    veins_sinuses: '#8C5A86',
    cranial_nerves: '#F0C44A',
    meninges_dura: '#A85C4A',
    tracts: '#C98A3E'
  }
},
// Neon - electric, fully saturated against a cool-slate cortex
{
  name: 'Neon',
  colors: {
    cortex: '#C7D2DE',
    white_matter: '#AEBCCE',
    deep_grey: '#B14DFF',
    diencephalon: '#3D8BFF',
    brainstem: '#FFD23D',
    cerebellum: '#FF7A2E',
    ventricles: '#1EE0E0',
    arteries: '#FF2D6B',
    veins_sinuses: '#3A5DFF',
    cranial_nerves: '#EAFF3D',
    meninges_dura: '#FF4DE0',
    tracts: '#2DFFB0'
  }
},
// Bloom - soft pastels, gentle and desaturated, lavender-tinted cortex
{
  name: 'Bloom',
  colors: {
    cortex: '#EADFE8',
    white_matter: '#DCD6E6',
    deep_grey: '#B79CDE',
    diencephalon: '#9CB4E6',
    brainstem: '#E6C68A',
    cerebellum: '#E8A88C',
    ventricles: '#9CD8D2',
    arteries: '#E892A2',
    veins_sinuses: '#9CAEE0',
    cranial_nerves: '#D8D08C',
    meninges_dura: '#D29ECE',
    tracts: '#92CFC4'
  }
},
// Forest - greens, teals and ambers; mossy cortex, earthy and organic
{
  name: 'Forest',
  colors: {
    cortex: '#D8DEC2',
    white_matter: '#C6D2BE',
    deep_grey: '#7A9E6E',
    diencephalon: '#4F9E86',
    brainstem: '#D2A23C',
    cerebellum: '#E0883C',
    ventricles: '#46C2A0',
    arteries: '#D8543C',
    veins_sinuses: '#3E7E8C',
    cranial_nerves: '#C6C23C',
    meninges_dura: '#8E9E5C',
    tracts: '#5CB87E'
  }
},
// Mono - near-greyscale with a single bold accent per cool/warm; stark and editorial
{
  name: 'Mono',
  colors: {
    cortex: '#DEDEDE',
    white_matter: '#C8C8C8',
    deep_grey: '#8E8E96',
    diencephalon: '#9A9AA2',
    brainstem: '#B0AEA6',
    cerebellum: '#A6A6AA',
    ventricles: '#7FC2C8',
    arteries: '#E64A5C',
    veins_sinuses: '#5A78C8',
    cranial_nerves: '#D8C84A',
    meninges_dura: '#9A8EA2',
    tracts: '#6ABFB8'
  }
},
// Spectrum - the full wheel, maximally varied hue per subsystem
{
  name: 'Spectrum',
  colors: {
    cortex: '#E8DAC0',
    white_matter: '#D6DEE8',
    deep_grey: '#A35CE0',
    diencephalon: '#5C6CE8',
    brainstem: '#F0B23C',
    cerebellum: '#F07A3C',
    ventricles: '#2CC8C8',
    arteries: '#F0405C',
    veins_sinuses: '#3C6CE8',
    cranial_nerves: '#E0D43C',
    meninges_dura: '#D44CC4',
    tracts: '#2CC86A'
  }
}];
const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "accent": "#3A66FF",
  "stage": "deep blue",
  "surface": "frosted",
  "autorotate": false,
  "glow": 1.06
} /*EDITMODE-END*/;
const STAGES = {
  'deep blue': ['#1a2236', '#0c1018', '#06080d', '#E9EDF6', '#9aa6bd'],
  'charcoal': ['#26262b', '#141417', '#08080a', '#ECECEE', '#9b9ba3'],
  'clinical': ['#dfe6f0', '#c4cedd', '#aebccf', '#1a2030', '#5a667a']
};
function useIsMobile(bp) {
  bp = bp || 640;
  const q = '(max-width: ' + bp + 'px)';
  const [m, setM] = React.useState(() => window.matchMedia(q).matches);
  React.useEffect(() => {
    const mq = window.matchMedia(q);
    const h = e => setM(e.matches);
    mq.addEventListener ? mq.addEventListener('change', h) : mq.addListener(h);
    return () => {
      mq.removeEventListener ? mq.removeEventListener('change', h) : mq.removeListener(h);
    };
  }, []);
  return m;
}
function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  const mobile = useIsMobile();
  const nodes = window.BRAIN.nodes;
  const cats = window.BRAIN.categories;
  const PAL = window.BRAIN.palette;
  const [palVer, setPalVer] = React.useState(0); // initialized before groups useMemo
  const DESC = window.BRAIN.descriptions;

  // Pathway state must be defined BEFORE pathwayNodeIds useMemo reads it.
  const [selectedTracts, setSelectedTracts] = React.useState(['Corticospinal tract']);
  const [tractNotesId, setTractNotesId] = React.useState('');
  const [tractNotesOpen, setTractNotesOpen] = React.useState(false);
  const tractDiagramRef = React.useRef(null);
  const tractNotesBody = React.useRef(null);
  const openTractDiagram = React.useRef(false);
  const sectionDetailsRef = React.useRef(null);
  React.useEffect(() => {
    if (tractNotesBody.current) tractNotesBody.current.scrollTop = 0;
    if (tractDiagramRef.current) {
      tractDiagramRef.current.open = openTractDiagram.current;
      if (openTractDiagram.current && tractNotesOpen) tractDiagramRef.current.scrollIntoView({
        block: 'nearest'
      });
    }
    if (tractNotesOpen && sectionDetailsRef.current) sectionDetailsRef.current.open = false;
  }, [tractNotesOpen, tractNotesId]);
  const tractNotesActive = tractNotesId || selectedTracts[0] || 'Corticospinal tract';
  const tractArticle = window.Mode2TractNotes?.[tractNotesActive];
  const tractHeading = window.Mode2Pathways?.PATHWAYS?.find(t => t.id === tractNotesActive);

  // Mode 3 controls live in the persistent left control panel, as in Modes 1/2.
  const [mode3Mod, setMode3Mod] = React.useState('t1');
  const [mode3CTWindow, setMode3CTWindow] = React.useState('brain');
  const [mode3Guide, setMode3Guide] = React.useState('brain');
  const [mode3Position, setMode3Position] = React.useState(null);
  const [mode3Meta, setMode3Meta] = React.useState({});
  const [mode3Fit, setMode3Fit] = React.useState(0);
  const mode3View = React.useRef({
    axial: {
      zoom: 1,
      panX: 0,
      panY: 0
    },
    coronal: {
      zoom: 1,
      panX: 0,
      panY: 0
    },
    sagittal: {
      zoom: 1,
      panX: 0,
      panY: 0
    }
  });
  const fitMode3Images = () => {
    for (const t of Object.values(mode3View.current)) {
      t.zoom = 1;
      t.panX = 0;
      t.panY = 0;
    }
    setMode3Fit(v => v + 1);
  };
  // Mode 3 lesion controls are owned here; the panel and viewer share one state.
  const [mode3LesionEnabled, setMode3LesionEnabled] = React.useState(false);
  const [mode3LesionKind, setMode3LesionKind] = React.useState('ischemia');
  const [mode3LesionRegion, setMode3LesionRegion] = React.useState('mca');
  const [mode3LesionTime, setMode3LesionTime] = React.useState(0);
  const [mode3LesionView, setMode3LesionView] = React.useState('realistic');
  const [selectedTerritories, setSelectedTerritories] = React.useState(['ACA', 'MCA', 'PCA']);
  const [territoryOpacity, setTerritoryOpacity] = React.useState(window.Mode2Territories?.DEFAULT_OPACITY ?? .80);
  const [territorySide, setTerritorySide] = React.useState('both');
  const [showSelectedArteries, setShowSelectedArteries] = React.useState(true);
  const [selectedLesion, setSelectedLesion] = React.useState(null);
  // Mode 2 subview is owned by App so visualization state and panel never diverge.
  const [mode2Panel, setMode2Panel] = React.useState('routes');
  const [mode2Disclosures, setMode2Disclosures] = React.useState({});
  const onMode2Disclosure = (key, open) => setMode2Disclosures(old => old[key] === open ? old : {
    ...old,
    [key]: open
  });
  const [cordRoots, setCordRoots] = React.useState(true);
  React.useEffect(() => {
    sceneRef.current?.setMode2CordRoots?.(cordRoots);
  }, [cordRoots]);
  const [mode2STTVariant, setMode2STTVariant] = React.useState(0);
  const [mode2ContextParts, setMode2ContextParts] = React.useState(MODE2_CONTEXT_DEFAULTS);
  function cycleMode2ContextPart(part) {
    if (!Object.prototype.hasOwnProperty.call(MODE2_CONTEXT_DEFAULTS, part)) return;
    setMode2ContextParts(old => ({
      ...old,
      [part]: NEXT_MODE2_CONTEXT_STATE[old[part]]
    }));
  }
  // Hemisphere visibility controls only 3D context, not tract origin or axial overlays.
  const [mode2ContextHemis, setMode2ContextHemis] = React.useState({
    left: 'on',
    right: 'fade'
  });
  function setMode2ContextAll(state) {
    setMode2ContextParts(Object.fromEntries(Object.keys(MODE2_CONTEXT_DEFAULTS).map(key => [key, state])));
    setMode2ContextHemis({
      left: state,
      right: state
    });
  }
  function cycleMode2ContextHemi(side) {
    if (side !== 'left' && side !== 'right') return;
    setMode2ContextHemis(old => ({
      ...old,
      [side]: NEXT_MODE2_CONTEXT_STATE[old[side]]
    }));
  }
  const [mode2FadeOpacity, setMode2FadeOpacity] = React.useState(.06);
  // In onset view, clinical lesion visibility takes priority. Previous selections
  // stay intact and can be overlaid explicitly without modifying Mode 1.
  const [lesionShowTerritories, setLesionShowTerritories] = React.useState(false);

  // ---- build grouped tree (memo) ----
  const groups = React.useMemo(() => {
    return CAT_ORDER.map(cat => {
      const ns = nodes.filter(n => n.category === cat);
      const byRegion = {};
      ns.forEach(n => {
        (byRegion[n.region] = byRegion[n.region] || []).push({
          id: n.id,
          label: n.label,
          side: n.side,
          region: n.region,
          crumb: n.crumb,
          category: n.category
        });
      });
      const regions = Object.keys(byRegion).sort().map(region => ({
        region,
        items: byRegion[region].sort((a, b) => a.label.localeCompare(b.label) || a.side.localeCompare(b.side))
      }));
      return {
        cat,
        label: window.Mode1JP.categories[cat] || cats[cat].label,
        count: ns.length,
        color: PAL[cat],
        regions
      };
    });
  }, [palVer]);
  const nodeById = React.useMemo(() => {
    const m = {};
    nodes.forEach(n => m[n.id] = n);
    return m;
  }, []);
  const pathwayNodeIds = React.useMemo(() => {
    const names = new Set(selectedTracts);
    // The legacy RST file runs from cerebrum down to pons. It is not the
    // reticulospinal neurons' projection between brainstem and cord.
    names.delete('Reticulospinal tract');
    for (const id of window.Mode2Teaching?.overlayIds || []) if (id !== 'Corticospinal tract') names.delete(id);
    // The anterior route has its own overlay; selecting it must not show the native lateral CST.
    if (!window.Mode2Teaching && names.has('Dorsal column–medial lemniscus pathway')) names.add('Medial lemniscus');
    return nodes.filter(n => n.category === 'tracts' && names.has(n.label)).map(n => n.id);
  }, [selectedTracts]);

  // resolve a system stage to real nodeIds (active = this stage, seen = earlier stages)
  const resolveStage = React.useCallback((systemId, stageIndex) => {
    const sys = window.SYS.SYSTEMS.find(s => s.id === systemId);
    if (!sys || !sys.stages[stageIndex]) return {
      activeIds: [],
      seenIds: []
    };
    const activeKeys = sys.stages[stageIndex].nodes;
    const seenKeys = new Set();
    for (let i = 0; i < stageIndex; i++) sys.stages[i].nodes.forEach(k => seenKeys.add(k));
    const activeIds = [];
    activeKeys.forEach(k => window.SYS.idsForKey(k).forEach(id => activeIds.push(id)));
    const activeSet = new Set(activeIds);
    const seenIds = [];
    seenKeys.forEach(k => {
      if (!activeKeys.includes(k)) window.SYS.idsForKey(k).forEach(id => {
        if (!activeSet.has(id)) seenIds.push(id);
      });
    });
    return {
      activeIds,
      seenIds
    };
  }, []);

  // ---- state ----
  const [search, setSearch] = React.useState('');
  const [searchSide, setSearchSide] = React.useState('both'); // filter results to one side
  const [hemisphere, setHemisphere] = React.useState('both');
  const mode2SavedSide = React.useRef('left');
  const topologyOrigin = hemisphere === 'right' ? 'right' : 'left';
  const studyDiagram = React.useMemo(() => tractNotesActive === 'Corticospinal tract' ? window.Mode2CSTCrossingStudy?.render(topologyOrigin) : window.Mode2OtherTractTopology?.render(tractNotesActive, topologyOrigin), [tractNotesActive, topologyOrigin]);
  const [cortexOpacity, setCortexOpacity] = React.useState(1);
  const [layerOn, setLayerOn] = React.useState(() => Object.fromEntries(CAT_ORDER.map(c => [c, true])));
  const [expanded, setExpanded] = React.useState(() => new Set());
  const [selectedId, setSelectedId] = React.useState(null);
  const [isolatedIds, setIsolatedIds] = React.useState(null);
  const [activePreset, setActivePreset] = React.useState('whole');
  const [atlasMode, setAtlasMode] = React.useState('anatomy');
  const [mode1Axis, setMode1Axis] = React.useState('whole');
  const [mode1Spin, setMode1Spin] = React.useState('idle');
  const [mode1Levels, setMode1Levels] = React.useState({
    x: 57,
    y: 57,
    z: 57
  });
  const [mode1Color, setMode1Color] = React.useState('tissue');
  const [mode1Emphasis, setMode1Emphasis] = React.useState(0);
  const [mode1NodeDisplay, setMode1NodeDisplay] = React.useState({});
  const [mode1Hemis, setMode1Hemis] = React.useState(MODE1_DEFAULT_HEMIS);
  const [mode1FadeOpacity, setMode1FadeOpacity] = React.useState(MODE1_DEFAULT_FADE);
  const mode1SideAllowed = (side, cat) => window.Mode1Section.sideState(mode1Hemis, cat, side) !== 'off';
  const mode1KeepCard = React.useRef(false);
  mode1KeepCard.current = atlasMode === 'anatomy' && mode1NodeDisplay[selectedId] === 'off';
  const mode1Preset = React.useMemo(() => atlasMode === 'anatomy' ? PRESETS.find(p => p.id === activePreset) : null, [atlasMode, activePreset]);
  const mode1Scope = React.useMemo(() => {
    if (!mode1Preset || mode1Preset.id === 'whole') return null;
    return new Set(nodes.filter(n => mode1PresetHas(mode1Preset, n)).map(n => n.id));
  }, [mode1Preset]);
  const mode1Groups = React.useMemo(() => {
    if (!mode1Scope) return groups;
    return mode1Preset.on.map(cat => groups.find(g => g.cat === cat)).filter(Boolean).map(g => {
      const regions = g.regions.map(r => ({
        ...r,
        items: r.items.filter(n => mode1Scope.has(n.id))
      })).filter(r => r.items.length);
      return {
        ...g,
        regions,
        count: regions.reduce((sum, r) => sum + r.items.length, 0)
      };
    }).filter(g => g.count);
  }, [mode1Preset, mode1Scope, groups]);
  const [mode1CutStatus, setMode1CutStatus] = React.useState('');
  const [mode1LocationStatus, setMode1LocationStatus] = React.useState('');
  const [mode1FocusNote, setMode1FocusNote] = React.useState('');
  const mode1PickRef = React.useRef(null);
  const [mode1Hover, setMode1Hover] = React.useState(true);
  const mode1BeforeFocus = React.useRef(null);
  const mode1WholeView = React.useRef(null);
  const mode1RangeLabel = React.useRef(null),
    mode1RangeInput = React.useRef(null);
  const mode1Level = mode1Axis === 'whole' ? 100 : mode1Levels[mode1Axis] ?? 100;
  React.useEffect(() => {
    if (mode1RangeInput.current) mode1RangeInput.current.value = mode1Level;
  }, [mode1Axis, mode1Level]);
  React.useEffect(() => {
    if (!mode1Hover) setHover(null);
  }, [mode1Hover]);
  function pickMode1Axis(next) {
    const scene = sceneRef.current;
    if (next === 'whole') {
      if (mode1WholeView.current) scene?.restoreBookmark?.(mode1WholeView.current);
      setMode1Axis(next);
      return;
    }
    if (mode1Axis === 'whole') mode1WholeView.current = scene?.cameraBookmark?.();
    if (mode1Levels[next] === 100) setMode1Levels(v => ({
      ...v,
      [next]: 57
    }));
    setMode1Axis(next);
    setRotationPaused(true);
    setHover(null);
    scene?.orientSection?.(next);
    scene?.mode1Motion?.();
  }
  function slideMode1(v) {
    sceneRef.current?.mode1Slide?.(v);
    if (mode1RangeLabel.current) mode1RangeLabel.current.value = v + '%';
    setHover(null);
  }
  function keepMode1Level(v) {
    setMode1Levels(o => o[mode1Axis] === v ? o : {
      ...o,
      [mode1Axis]: v
    });
  }
  const [collapsed, setCollapsed] = React.useState(false);
  const atlasPanelRef = React.useRef(null);
  const [mobilePanelHeight, setMobilePanelHeight] = React.useState(0);
  React.useLayoutEffect(() => {
    const panel = atlasPanelRef.current;
    if (!mobile || !panel) {
      setMobilePanelHeight(0);
      return;
    }
    const measure = () => setMobilePanelHeight(Math.ceil(panel.getBoundingClientRect().height));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(panel);
    return () => observer.disconnect();
  }, [mobile, selectedId != null]);
  const [hover, setHover] = React.useState(null); // {id, x, y}
  const hoverTimerRef = React.useRef(null);
  // Anatomical structure names: ordinary hover tooltip, unchanged in every Mode.
  // Separately, route-specific landmark annotations are controlled in Mode 2.
  const [pathwayLabelMode, setPathwayLabelMode] = React.useState('routes');
  const [hint, setHint] = React.useState(true);
  const [posterBusy, setPosterBusy] = React.useState(false);
  const palIdxRef = React.useRef(0);
  const [rotationPaused, setRotationPaused] = React.useState(false);
  const [focusedId, setFocusedId] = React.useState(null); // which node the camera is focused on

  // ---- modes: explore (structural) · systems (functional) · learn (lessons) ----
  const [mode, setMode] = React.useState('explore');
  const [sceneReady, setSceneReady] = React.useState(false);
  const [modelProblem, setModelProblem] = React.useState('');
  const [modelSlow,setModelSlow] = React.useState(false);
  // VR (WebXR beta)
  const [vrSupported, setVrSupported] = React.useState(false);
  const [vrActive, setVrActive] = React.useState(false);
  const vrActionRef = React.useRef(null); // current handler for in-VR panel button presses (kept fresh each render)
  // systems
  const [activeSystem, setActiveSystem] = React.useState(null);
  const [sysStep, setSysStep] = React.useState(0);
  const [sysPlaying, setSysPlaying] = React.useState(false);
  // lessons
  const [openLessonId, setOpenLessonId] = React.useState(null);
  const [phase, setPhase] = React.useState(null); // 'intro' | 'playing' | 'quiz' | 'done'
  const [lessonStep, setLessonStep] = React.useState(0);
  const [lessonPlaying, setLessonPlaying] = React.useState(false);
  const [qIdx, setQIdx] = React.useState(0);
  const [answers, setAnswers] = React.useState({});
  const [quizSet, setQuizSet] = React.useState([]); // questions in the current round (drawn from the bank)
  const [quizTally, setQuizTally] = React.useState({
    asked: 0,
    correct: 0
  }); // running totals across rounds
  const quizSeenRef = React.useRef(new Set()); // bank questions already used this session (avoid repeats)
  const [completed, setCompleted] = React.useState(() => {
    try {
      return new Set(JSON.parse(localStorage.getItem('ba_completed') || '[]'));
    } catch (e) {
      return new Set();
    }
  });
  const [toast, setToast] = React.useState('');
  const flash = m => {
    setToast(m);
    clearTimeout(window.__tt);
    window.__tt = setTimeout(() => setToast(''), 2200);
  };
  const quizPickRef = React.useRef(null); // LessonQuiz answer() for "find" questions
  const quizFindRef = React.useRef(null); // { idToKey } while a find-question is live

  React.useEffect(() => {
    try {
      localStorage.setItem('ba_completed', JSON.stringify([...completed]));
    } catch (e) {}
  }, [completed]);
  const [consent, setConsent] = React.useState('denied'); // Local prototype: analytics disabled
  const acceptCookies = () => {
    window.BrainAnalytics && window.BrainAnalytics.grant();
    setConsent('granted');
  };
  const declineCookies = () => {
    window.BrainAnalytics && window.BrainAnalytics.deny();
    setConsent('denied');
  };
  const sceneRef = React.useRef(null);
  const canvasRef = React.useRef(null);
  // Mode 1 axial anatomical section: same GLB, no CT/MRI volume.
  const axialCanvasRef = React.useRef(null);
  const mode2GuideRef = React.useRef(null);
  const [axialPercent, setAxialPercent] = React.useState(59);
  const mode2SectionInitialized = React.useRef(false);
  const [showAxial, setShowAxial] = React.useState(true);
  const [axialHover, setAxialHover] = React.useState(null);
  const [cordLegend, setCordLegend] = React.useState([]);
  const [axialTerritories, setAxialTerritories] = React.useState('');
  const [pickedRoute, setPickedRoute] = React.useState(null);
  const [routeHover3D, setRouteHover3D] = React.useState(null);
  function inspectDrawnRoute(id) {
    const tract = window.Mode2Pathways?.PATHWAYS.find(p => p.id === id);
    if (!tract) return false;
    setPickedRoute({
      id,
      ja: tract.ja,
      en: tract.en,
      color: tract.color
    });
    openTractDiagram.current = false;
    if (tractDiagramRef.current) tractDiagramRef.current.open = false;
    if (sectionDetailsRef.current) sectionDetailsRef.current.open = false;
    setAxialSelectedStructure(null);
    setAxialHover(null);
    setSelectedId(null);
    setShowAxial(true);
    setTractNotesId(id);
    setTractNotesOpen(true);
    return true;
  }
  React.useEffect(() => {
    if (atlasMode !== 'pathways') {
      setPickedRoute(null);
      setRouteHover3D(null);
    }
  }, [atlasMode]);
  const [axialSelectedStructure, setAxialSelectedStructure] = React.useState(null);
  const currentSliceInfo = axialHover || pickedRoute || axialSelectedStructure;
  const [showT1Circuit, setShowT1Circuit] = React.useState(false); // optional teaching diagram, separate from CST
  const c8MagnifierRef = React.useRef(null);
  const [spinalTractLayers, setSpinalTractLayers] = React.useState({
    lCST: true,
    aCST: false,
    gracilis: false,
    cuneatus: false,
    anterolateral: false,
    spinocerebellar: false
  });
  const lastSpinalRoutes = React.useRef(null);
  // Existing PAM50 territory options are linked, not manufactured 2D
  // intersections. A user can still override individual spinal layers.
  React.useEffect(() => {
    if (atlasMode !== 'pathways') {
      lastSpinalRoutes.current = null;
      return;
    }
    const link = {
      'Corticospinal tract': ['lCST'],
      'Anterior corticospinal tract': ['aCST'],
      'Dorsal column–medial lemniscus pathway': ['gracilis', 'cuneatus'],
      'Spinothalamic tract': ['anterolateral'],
      'Ventral spinocerebellar tract': ['spinocerebellar']
    };
    const prev = lastSpinalRoutes.current || [],
      now = selectedTracts;
    lastSpinalRoutes.current = now;
    const changed = Object.entries(link).filter(([id]) => prev.includes(id) !== now.includes(id));
    if (changed.length) setSpinalTractLayers(old => {
      const out = {
        ...old
      };
      for (const [id, keys] of changed) for (const k of keys) out[k] = now.includes(id);
      return out;
    });
  }, [atlasMode, selectedTracts]);
  // These masks are anatomical teaching territories; the 3D schematic model
  // has not yet been co-registered to PAM50. Never overlay heuristic 3D dots.
  React.useEffect(() => {
    window.SpineAtlasSection?.setTractOptions?.(spinalTractLayers);
    sceneRef.current?.redrawAxialSlice?.();
  }, [spinalTractLayers, sceneReady]);
  // The spinal section uses height-dependent educational WM/GM shapes, with the 3D exterior unchanged.
  // Mark it separately from the brain's pre-generated atlas images.
  const axialInfo = sceneReady && sceneRef.current?.getAxialInfo?.();
  // Mode2-only anatomical level navigation. Mode1 keeps its original 101-step control.
  const mode2SliceLevels = atlasMode === 'pathways' && axialInfo?.loaded ? sceneRef.current?.getMode2SectionLevels?.() || [] : [];
  const closestMode2Level = mode2SliceLevels.reduce((best, item, i) => Math.abs(item.percent - axialPercent) < Math.abs(mode2SliceLevels[best]?.percent - axialPercent) ? i : best, 0);
  const chosenMode2Level = mode2SliceLevels[closestMode2Level] || null;
  const axialIsSpinal = chosenMode2Level?.part === 'cord';
  const axialJunction = !!chosenMode2Level?.junction;
  const cordDorsalExample = !['C1', 'C1-C2'].includes(chosenMode2Level?.segment);
  const t1CircuitVisible = showT1Circuit && chosenMode2Level?.segment === 'T1' && mode2Panel === 'routes';
  React.useEffect(() => {
    if (chosenMode2Level?.segment !== 'T1' || atlasMode !== 'pathways' || mode2Panel !== 'routes' || !selectedTracts.includes('Corticospinal tract')) setShowT1Circuit(false);
  }, [chosenMode2Level?.segment, atlasMode, mode2Panel, selectedTracts]);
  React.useEffect(() => {
    const active = atlasMode === 'pathways' && selectedTracts.includes('Corticospinal tract');
    const mode = active && t1CircuitVisible ? 'direct' : 'off';
    window.SpineAtlasSection?.setCircuitMode?.(mode);
    window.SpineAtlasSection?.setCSTOriginSide?.('left');
    window.SpineAtlasSection?.setMode2CSTFocus?.(active);
    sceneRef.current?.setMode2MotorCircuit?.(mode);
    sceneRef.current?.redrawAxialSlice?.();
  }, [t1CircuitVisible, atlasMode, selectedTracts, hemisphere, sceneReady]);
  const mode2ThalamusBand = selectedTracts.includes('Dentatorubrothalamic tract') && chosenMode2Level?.referenceZ >= 0 && chosenMode2Level.referenceZ <= 9;
  const mode2CerebrumBand = selectedTracts.includes('Superior thalamic radiation') && chosenMode2Level?.referenceZ >= 20 && chosenMode2Level.referenceZ <= 36;
  // The study renderer is selected by the anatomical level and active data,
  // not by a second user choice. Keep the upper medulla overview + inset,
  // and use the existing model junction automatically for the lower medulla.
  const useMode2Stem = false; // The full-field reference never switches when a tract is selected.
  React.useEffect(() => {
    sceneRef.current?.setMode2NativeSection?.(false);
    setAxialHover(null);
    setAxialSelectedStructure(null);
  }, [sceneReady, useMode2Stem]);
  const goMode2Level = index => {
    const item = mode2SliceLevels[Math.max(0, Math.min(mode2SliceLevels.length - 1, index))];
    if (item) {
      setAxialHover(null);
      setAxialSelectedStructure(null);
      setAxialPercent(item.percent);
    }
  };
  const focusSections = [['内包', 'thalamic', ['Corticopontine tract', 'Corticospinal tract', 'Corticobulbar tract', 'Superior thalamic radiation']], ['錐体交叉', 'mode2-medulla-alone', ['Corticospinal tract', 'Anterior corticospinal tract', 'Dorsal column–medial lemniscus pathway', 'Spinothalamic tract']], ['脊髄最下部', 'cord-T1', ['Dorsal column–medial lemniscus pathway', 'Spinothalamic tract']]];
  const crossingLevel = levels => {
    const y = sceneRef.current?.mode2CrossingY?.();
    if (!Number.isFinite(y)) return levels.find(x => x.id === 'mode2-medulla-alone');
    return levels.filter(x => x.part === 'brain').reduce((best, x) => !best || Math.abs(x.sourceY - y) < Math.abs(best.sourceY - y) ? x : best, null);
  };
  const wheelNav = React.useRef(null);
  wheelNav.current = {
    go: goMode2Level,
    index: closestMode2Level,
    count: mode2SliceLevels.length
  };
  React.useEffect(() => {
    const canvas = axialCanvasRef.current;
    if (atlasMode !== 'pathways' || !showAxial || !canvas) return;
    let sum = 0,
      last = 0,
      raf = 0,
      pending = 0;
    const onWheel = e => {
      // Leave pinch/page zoom shortcuts and horizontal trackpad moves alone.
      if (e.ctrlKey || e.metaKey || !e.deltaY || Math.abs(e.deltaX) > Math.abs(e.deltaY) || !wheelNav.current?.count) return;
      e.preventDefault();
      const now = performance.now(),
        sign = Math.sign(e.deltaY);
      if (now - last > 180 || Math.sign(sum) !== sign) sum = 0;
      last = now;
      if (e.deltaMode !== 0 || Math.abs(e.deltaY) >= 40) {
        pending += sign;
        sum = 0;
      } else {
        sum += e.deltaY;
        if (Math.abs(sum) >= 32) {
          pending += sign;
          sum -= sign * 32;
        }
      }
      if (!pending || raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const n = wheelNav.current,
          delta = pending;
        pending = 0;
        n?.go(n.index + delta);
      });
    };
    canvas.addEventListener('wheel', onWheel, {
      passive: false
    });
    return () => {
      canvas.removeEventListener('wheel', onWheel);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [atlasMode, showAxial]);
  function selectMode2Lesion(id) {
    setSelectedLesion(id);
    if (!id) return;
    const sourceY = sceneRef.current?.mode2LesionGuideY?.(id);
    if (!Number.isFinite(sourceY)) return;
    let best = -1,
      dist = Infinity;
    for (let i = 0; i < mode2SliceLevels.length; i++) {
      const x = mode2SliceLevels[i];
      if (x.part !== 'brain' || x.junction || !Number.isFinite(x.sourceY)) continue;
      const d = Math.abs(x.sourceY - sourceY);
      if (d < dist) {
        dist = d;
        best = i;
      }
    }
    if (best >= 0) goMode2Level(best);
  }
  const activeReferenceZ = chosenMode2Level?.referenceZ;
  const axialRegion = window.Mode2GuideMap?.regionAt(activeReferenceZ);
  const cstRegionName = p => axialRegion?.id === 'pons' ? '橋底部付近' : axialRegion?.id === 'midbrain' ? '大脳脚底付近' : p.ja;
  const showCSTheight = !useMode2Stem && !axialIsSpinal && mode2Panel !== 'territory' && selectedTracts.includes('Corticospinal tract');
  const cstLeftHere = showCSTheight ? window.Mode2LeftCST?.[activeReferenceZ] || window.Mode2CSTBrainstem?.[activeReferenceZ] : null;
  const cstRightHere = null;
  const cstHere = cstLeftHere || cstRightHere;
  const cstSideHere = cstLeftHere && cstRightHere ? '両側' : cstLeftHere ? '左' : '右';
  // Optional T1 anatomical magnifier: same canvas section, no invented second map.
  React.useEffect(() => {
    const canvas = c8MagnifierRef.current;
    if (!canvas || atlasMode !== 'pathways' || !selectedTracts.includes('Corticospinal tract') || !t1CircuitVisible) return;
    const atlas = window.SpineAtlasSection;
    if (!atlas?.renderCanvas) return;
    const source = document.createElement('canvas');
    source.width = 430;
    source.height = 318;
    atlas.renderCanvas(source.getContext('2d'), 430, 318, 1, 'T1');
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    // Enlarges the same T1 lateral funiculus/intermediate gray/ventral horn region.
    ctx.drawImage(source, hemisphere === 'right' ? 210 : 0, 65, 220, 155, 0, 0, canvas.width, canvas.height);
  }, [chosenMode2Level?.label, atlasMode, sceneReady, showAxial, hemisphere, selectedTracts, t1CircuitVisible]);

  // Mode 1 common anatomical-context controls (not preset-specific).
  // ON/Fade/OFF are independent of presets and never reset the camera.
  // Mode 1 uses the same Fade value for every explicit Fade state.
  const [contextVisibility, setContextVisibility] = React.useState({
    brainstem: 'on',
    cerebellum: 'on',
    spinal: 'on',
    putamen: 'fade',
    thalamus: 'fade'
  });

  // Keep the previous Mode 2 layer defaults independent of the new all-on Mode 1.
  const modeDisplay = React.useRef({});
  function changeAtlasMode(next) {
    if (next === atlasMode) return;
    const key = atlasMode === 'anatomy' ? 'anatomy' : 'other';
    const destination = next === 'anatomy' ? 'anatomy' : 'other';
    if (key !== destination) {
      modeDisplay.current[key] = {
        layerOn,
        contextVisibility,
        activePreset,
        cortexOpacity
      };
      const normal = ['cortex', 'cerebellum', 'brainstem', 'white_matter', 'deep_grey', 'diencephalon', 'ventricles'];
      const defaults = {
        layerOn: Object.fromEntries(CAT_ORDER.map(c => [c, destination === 'anatomy' || normal.includes(c)])),
        contextVisibility: {
          brainstem: 'on',
          cerebellum: 'on',
          spinal: 'on',
          putamen: 'fade',
          thalamus: 'fade'
        },
        activePreset: 'whole',
        cortexOpacity: 1
      };
      const saved = modeDisplay.current[destination] || defaults;
      setLayerOn(saved.layerOn);
      setContextVisibility(saved.contextVisibility);
      setActivePreset(saved.activePreset);
      setCortexOpacity(saved.cortexOpacity);
    }
    if (atlasMode === 'pathways') {
      mode2SavedSide.current = hemisphere;
      setHemisphere('both');
    }
    if (next === 'pathways') setHemisphere(mode2SavedSide.current);
    setAtlasMode(next);
    if (next !== 'pathways') setTractNotesOpen(false);
  }

  // ---- search matching ----
  const q = search.trim();
  const matchedIds = React.useMemo(() => {
    const s = new Set();
    if (!q) return s;
    const lq = q.toLowerCase();
    nodes.forEach(n => {
      if (mode1Scope && !mode1Scope.has(n.id)) return;
      if (atlasMode === 'anatomy' && !mode1SideAllowed(n.side, n.category)) return;
      // side filter: midline structures have no L/R counterpart, so keep them on either side
      if (searchSide !== 'both' && n.side !== 'median' && n.side !== searchSide) return;
      if (n.label.toLowerCase().includes(lq) || n.region.toLowerCase().includes(lq) || (n.crumb || []).some(c => c.toLowerCase().includes(lq)) || n.category.includes(lq) || window.Mode1JP.label(n.label).toLowerCase().includes(lq) || (atlasMode === 'anatomy' ? [...window.Mode1JP.learningPath(n), ...window.Mode1JP.hierarchy(n)] : window.Mode1JP.hierarchy(n)).some(h => h.toLowerCase().includes(lq))) s.add(n.id);
    });
    return s;
  }, [q, searchSide, mode1Scope, mode1Hemis, atlasMode]);
  const matchedCats = React.useMemo(() => {
    const c = new Set();
    matchedIds.forEach(id => c.add(nodeById[id].category));
    return c;
  }, [matchedIds]);

  // auto-expand categories with matches
  React.useEffect(() => {
    if (q) setExpanded(new Set(matchedCats));
  }, [q]);

  // ---- scene init ----
  React.useEffect(() => {
    document.getElementById('atlas-preboot')?.remove();
    let s;
    try {
      s = window.BrainScene.create(canvasRef.current, {
        autorotate: t.autorotate,
        onMode2Guide: d => {
          const path = mode2GuideRef.current;
          if (path) path.setAttribute('d', d);
        },
        onReady: () => {
          setSceneReady(true);
          setModelProblem('');
          setModelSlow(false);
        },
        onSlow:()=>setModelSlow(true),
        onMode1CutStatus: setMode1CutStatus,
        onMode1LocationStatus: setMode1LocationStatus,
        onError: msg => setModelProblem(String(msg)),
        onPick: (id, _mesh, hit) => {
          // during a lesson "find this structure" question, a click answers it
          if (id != null && quizFindRef.current) {
            const key = quizFindRef.current.idToKey[id];
            if (key && quizPickRef.current) quizPickRef.current(key);
            return;
          }
          if (mode1PickRef.current) {
            mode1PickRef.current(id, hit);
            return;
          }
          if (id != null) {
            setSelectedId(id);
            setRotationPaused(true);
            setHint(false);
          } else setSelectedId(null);
        },
        onRoutePick: inspectDrawnRoute,
        onLandmarkPick: part => {
          setAxialHover(null);
          setPickedRoute(null);
          setTractNotesOpen(false);
          setAxialSelectedStructure(part);
          if (sectionDetailsRef.current) sectionDetailsRef.current.open = true;
        },
        onRouteHover: (id, e) => {
          const route = window.Mode2Pathways?.PATHWAYS.find(p => p.id === id);
          setRouteHover3D(route && e ? {
            id,
            ja: route.ja,
            color: route.color,
            x: e.clientX,
            y: e.clientY
          } : null);
          if (route) {
            clearTimeout(hoverTimerRef.current);
            setHover(null);
          }
        },
        onHover: (id, event) => {
          clearTimeout(hoverTimerRef.current);
          setHover(null);
          if (id != null) {
            hoverTimerRef.current = setTimeout(() => setHover({
              id,
              x: event?.clientX,
              y: event?.clientY
            }), 110);
          }
        },
        onVR: active => setVrActive(active),
        onVRAction: (type, val) => vrActionRef.current && vrActionRef.current(type, val)
      });
    } catch (error) {
      console.error('BrainAtlas: 3D viewer startup failed', error);
      setSceneReady(false);
      setModelProblem(String(error?.message || error));
      return; // Keep React and the control panel running instead of a black screen.
    }
    sceneRef.current = s;
    window.__BA = s;
    s.vr.supported().then(setVrSupported).catch(() => {});
    return () => {
      clearTimeout(hoverTimerRef.current);
      s.dispose();
    };
  }, []);

  // Keep the anatomical slice and the translucent 3D cutting plane aligned.
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;
    s.setAxialCanvas(showAxial && atlasMode === 'pathways' ? axialCanvasRef.current : null, setCordLegend, setAxialTerritories);
    s.setAxialSlice(axialPercent / 100);
  }, [showAxial, sceneReady, atlasMode]);
  React.useEffect(() => {
    if (sceneRef.current) sceneRef.current.setAxialSlice(axialPercent / 100);
  }, [axialPercent]);
  React.useEffect(() => {
    const isMode2 = atlasMode === 'pathways';
    sceneRef.current?.setMode2AxialEnabled?.(isMode2);
    if (isMode2) sceneRef.current?.setAxialSlice(axialPercent / 100);
    if (isMode2 && sceneReady) {
      // First entry snaps the plane and 2D image to the same discrete level;
      // the Mode 2 camera is independent of the Mode 1 view.
      const levels = sceneRef.current?.getMode2SectionLevels?.() || [];
      if (levels.length) {
        if (!mode2SectionInitialized.current) {
          mode2SectionInitialized.current = true;
          const initial = levels.find(item => item.id === 'thalamic') || levels[0];
          const sectionParam = new URLSearchParams(location.search).get('section');
          const deep = sectionParam === 'cord-S3–S5' ? 'cord-T1' : sectionParam;
          const pick = focusSections.find(r => r[1] === deep);
          const chosen = pick && (deep === 'mode2-medulla-alone' ? crossingLevel(levels) : levels.find(x => x.id === deep));
          if (chosen) {
            setAxialPercent(chosen.percent);
            setSelectedTracts(pick[2]);
            if (chosen.lower) sceneRef.current?.inspectMode2Lower?.(chosen);else sceneRef.current?.inspectMode2Brain?.(chosen);
          } else setAxialPercent(initial.percent);
        } else setAxialPercent(prev => {
          const nearest = levels.reduce((best, item) => Math.abs(item.percent - prev) < Math.abs(best.percent - prev) ? item : best, levels[0]);
          return nearest.percent;
        });
      }
    }
  }, [atlasMode, sceneReady]);

  // ---- compose & push to scene ----
  const firstCompose = React.useRef(true);
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;
    const map = {};
    const mode2View = atlasMode === 'pathways';
    const territoryView = mode2View && mode2Panel === 'territory';
    const lesionView = mode2View && mode2Panel === 'lesion';
    s.setMode2RoutePresentation?.(mode2View);
    const showTerritoryLayer = territoryView || lesionView && lesionShowTerritories;
    const caseArtery = lesionView && window.Mode2Lesions?.CASES.find(c => c.id === selectedLesion)?.artery;
    const activeTerritory = showTerritoryLayer ? caseArtery ? [caseArtery] : selectedTerritories : [];
    const syncVascularOverlay = activeTerritory.length > 0 && showSelectedArteries;
    const isoCats = isolatedIds ? new Set([...isolatedIds].map(id => nodeById[id].category)) : null;
    CAT_ORDER.forEach(cat => {
      let visible = layerOn[cat];
      let opacity = atlasMode === 'anatomy' ? 1 : cat === 'cortex' ? cortexOpacity : 1;
      let display = 'on';
      if (atlasMode === 'anatomy' && cat === 'cortex' && mode1Scope && !mode1Preset.on.includes('cortex')) display = 'fade';
      if (q && !matchedCats.has(cat)) opacity *= 0.12;
      if (isoCats) {
        if (!isoCats.has(cat)) visible = false;else opacity = 1;
      } // isolated layer fully opaque
      // These three controls are deliberately separate from the presets.
      if (cat === 'brainstem' || cat === 'cerebellum') {
        const state = contextVisibility[cat];
        visible = state !== 'off';
        if (atlasMode === 'anatomy') display = state;else opacity = state === 'fade' ? cortexOpacity : 1;
      }
      if (mode2View && cat !== 'tracts') {
        const part = mode2ContextParts[cat] || 'off';
        opacity = part === 'off' ? 0 : part === 'fade' ? mode2FadeOpacity : 1;
        visible = opacity > 0 && !(cat === 'arteries' && syncVascularOverlay);
        display = part;
      }
      if (cat === 'tracts') {
        if (atlasMode === 'pathways') visible = true;
        opacity = 1;
      }
      map[cat] = {
        visible,
        opacity,
        display
      };
    });
    s.setLayers(map);
    s.setMode2ContextHemis?.(mode2View ? mode2ContextHemis : null, mode2FadeOpacity);
    if (mode2View) {
      const spinalOpacity = mode2ContextParts.spinal === 'off' ? 0 : mode2ContextParts.spinal === 'fade' ? mode2FadeOpacity : 1;
      s.setSpinalVisible(spinalOpacity > 0);
      s.setSpinalOpacity(spinalOpacity);
    } else {
      s.setSpinalVisible(contextVisibility.spinal !== 'off' && !(atlasMode === 'anatomy' && contextVisibility.spinal === 'fade' && mode1FadeOpacity === 0));
      s.setSpinalOpacity(contextVisibility.spinal === 'fade' ? atlasMode === 'anatomy' ? mode1FadeOpacity : cortexOpacity : 1);
    }
    s.setSpinalTracts([]); // Legacy disabled in v0.6B; new Mode 2 overlay owns continuity.
    const visibleMode2Tracts = atlasMode === 'pathways' && !territoryView ? selectedTracts : [];
    const tractNodes = territoryView ? [] : pathwayNodeIds;
    s.setMode2Pathways?.(visibleMode2Tracts, hemisphere, true);
    s.setMode2TeachingVariant?.(mode2STTVariant);
    // Suppress the large perfusion overlay in onset view unless specifically requested.
    // Keep saved territory selection for seamless return to the vascular tab.
    s.setMode2Territories?.(activeTerritory, lesionView ? 'left' : territorySide, territoryOpacity, showTerritoryLayer);
    // Same selection / hemisphere / onset visibility as the colored cortical map.
    s.setMode2Vessels?.(activeTerritory, lesionView ? 'left' : territorySide, showSelectedArteries);
    s.setMode2Lesion?.(lesionView ? selectedLesion : null, 'left');
    s.setHemisphere(mode2View || atlasMode === 'anatomy' && !vrActive ? 'both' : hemisphere, mode2View && !territoryView);
    s.isolate(isolatedIds ? [...isolatedIds] : null);
    // preset-defined sub-selection (e.g. Circle of Willis = only the ring arteries)
    const preset = PRESETS.find(p => p.id === activePreset);
    let subsetMap = null;
    if (preset && preset.subset) {
      subsetMap = {};
      Object.keys(preset.subset).forEach(cat => {
        const labels = new Set(preset.subset[cat]);
        subsetMap[cat] = new Set(nodes.filter(n => n.category === cat && labels.has(n.label)).map(n => n.id));
      });
    }
    if (atlasMode === 'anatomy' && activePreset === 'surface') {
      subsetMap = {
        cortex: new Set(nodes.filter(n => n.category === 'cortex' && n.label !== 'Hippocampus').map(n => n.id))
      };
    }
    if (atlasMode === 'pathways') {
      subsetMap = {
        ...(subsetMap || {}),
        tracts: new Set(tractNodes)
      };
    }
    // A manually selected brainstem ON/Fade must show the whole structure,
    // including presets that previously restricted it to a single nucleus.
    if (subsetMap) {
      delete subsetMap.brainstem;
      delete subsetMap.cerebellum;
    }
    s.setSubset(subsetMap);
    s.setEmphasized(atlasMode === 'pathways' ? tractNodes : []);
    // Only the MODE 2 waypoint chips (e.g., cerebral peduncle, pons, pyramid)
    // are optional. Native mesh hover labels stay enabled in all modes.
    s.setRouteAnnotations(mode2View && !territoryView ? selectedTracts : [], pathwayLabelMode);
    s.setRouteImpulse(visibleMode2Tracts.includes('Dorsal column–medial lemniscus pathway') ? [...visibleMode2Tracts, 'Medial lemniscus'] : visibleMode2Tracts);
    if (selectedId != null) s.selectNode(selectedId);else s.clearSelect();
    s.setMode1Options?.({
      enabled: atlasMode === 'anatomy',
      axis: mode1Axis,
      level: mode1Level,
      emphasis: mode1Emphasis,
      colorMode: mode1Color,
      palette: PAL,
      selected: selectedId,
      focused: focusedId,
      hemisphere: atlasMode === 'anatomy' ? 'both' : hemisphere,
      hemis: mode1Hemis,
      fadeOpacity: mode1FadeOpacity,
      layers: map,
      subset: subsetMap,
      isolated: isolatedIds,
      scope: mode1Scope,
      nodeDisplay: mode1NodeDisplay
    });
    s.redrawAxialSlice && s.redrawAxialSlice();
    if (firstCompose.current) {
      s.snap();
      firstCompose.current = false;
    }
  }, [layerOn, cortexOpacity, hemisphere, q, matchedCats, isolatedIds, selectedId, activePreset, pathwayNodeIds, selectedTracts, contextVisibility, sceneReady, atlasMode, selectedTerritories, territoryOpacity, territorySide, showSelectedArteries, selectedLesion, mode2Panel, mode2ContextParts, mode2ContextHemis, mode2FadeOpacity, lesionShowTerritories, pathwayLabelMode, mode2STTVariant, mode1Axis, mode1Level, mode1Emphasis, mode1Color, palVer, mode1Scope, mode1NodeDisplay, mode1Hemis, mode1FadeOpacity, vrActive, focusedId]);
  React.useEffect(() => {
    sceneRef.current?.setMode1Spin?.(mode1Spin);
  }, [mode1Spin, atlasMode, sceneReady]);
  // Switching Mode 1 ↔ Mode 2 does NOT reset or reframe the camera.

  React.useEffect(() => {
    sceneRef.current && sceneRef.current.setAutoRotate(t.autorotate && !rotationPaused);
  }, [t.autorotate, rotationPaused]);
  React.useEffect(() => {
    sceneRef.current && sceneRef.current.setExposure(t.glow);
  }, [t.glow]);

  // ---- tweaks -> CSS vars ----
  React.useEffect(() => {
    const r = document.documentElement.style;
    r.setProperty('--accent', t.accent);
    r.setProperty('--accent-soft', t.accent + '1f');
    r.setProperty('--accent-ring', t.accent + '66');
    const sg = STAGES[t.stage] || STAGES['deep blue'];
    r.setProperty('--stage-1', sg[0]);
    r.setProperty('--stage-2', sg[1]);
    r.setProperty('--stage-3', sg[2]);
    r.setProperty('--on-stage', sg[3]);
    r.setProperty('--on-stage-soft', sg[4]);
    if (t.surface === 'solid') {
      r.setProperty('--glass', 'var(--glass-solid)');
    } else {
      r.setProperty('--glass', 'rgba(249,250,252,0.74)');
    }
  }, [t.accent, t.stage, t.surface]);

  // ---- actions ----
  const toggleLayer = cat => {
    if (atlasMode !== 'anatomy') setActivePreset(null);else if (mode1Preset && mode1Preset.id !== 'whole' && !mode1Preset.on.includes(cat)) return;
    if (cat === 'brainstem' || cat === 'cerebellum') {
      setContextVisibility(old => ({
        ...old,
        [cat]: old[cat] === 'off' ? 'on' : 'off'
      }));
    } else setLayerOn(o => ({
      ...o,
      [cat]: !o[cat]
    }));
  };
  const setContextPart = (part, state) => {
    if (!['brainstem', 'cerebellum', 'spinal', 'putamen', 'thalamus'].includes(part) || !['on', 'fade', 'off'].includes(state)) return;
    setContextVisibility(old => ({
      ...old,
      [part]: state
    }));
  };
  const onExpand = cat => setExpanded(s => {
    const n = new Set(s);
    n.has(cat) ? n.delete(cat) : n.add(cat);
    return n;
  });
  const showAll = () => {
    setActivePreset(null);
    setLayerOn(() => {
      const o = {};
      CAT_ORDER.forEach(c => o[c] = atlasMode === 'anatomy' || c !== 'tracts');
      return o;
    });
    setContextVisibility({
      brainstem: 'on',
      cerebellum: 'on',
      spinal: 'on',
      putamen: 'fade',
      thalamus: 'fade'
    });
    setDepthStop(0);
  };
  const hideAll = () => {
    setActivePreset(null);
    setLayerOn(() => {
      const o = {};
      CAT_ORDER.forEach(c => o[c] = false);
      return o;
    });
    setContextVisibility({
      brainstem: 'off',
      cerebellum: 'off',
      spinal: 'off',
      putamen: 'off',
      thalamus: 'off'
    });
  };
  const permittedNode = id => id != null && nodeById[id] && (!mode1Scope || mode1Scope.has(id)) && (atlasMode !== 'anatomy' || mode1SideAllowed(nodeById[id].side, nodeById[id].category));
  function moveToMode1Node(id, {
    cutHit = false,
    fromCanvas = false
  } = {}) {
    const sc = sceneRef.current;
    if (!sc?.hasMode1Node?.(id)) {
      setMode1FocusNote('この構造の3Dモデルは表示できません。解説のみ表示しています。');
      return false;
    }
    if (!mode1BeforeFocus.current) mode1BeforeFocus.current = {
      camera: sc.cameraBookmark(),
      axis: mode1Axis,
      levels: mode1Levels
    };
    let axis = mode1Axis,
      level = mode1Level,
      note = '';
    if (axis !== 'whole' && level < 100 && !cutHit) {
      const next = window.Mode1Section.locateSlice(id, axis, level);
      if (next == null) {
        axis = 'whole';
        level = 100;
        setMode1Axis(axis);
        note = 'この構造は断面データの範囲外のため、3Dで表示しています。';
      } else if (next !== level) {
        level = next;
        setMode1Levels(old => ({
          ...old,
          [axis]: next
        }));
      }
    }
    setMode1FocusNote(note);
    sc.focusMode1Node(id, {
      axis,
      level,
      fromCanvas: fromCanvas && axis === mode1Axis
    });
    setFocusedId(id);
    setRotationPaused(true);
    return true;
  }
  const selectNode = (id, options = {}) => {
    if (!permittedNode(id)) return;
    if (atlasMode === 'anatomy') {
      const cat = nodeById[id].category;
      if (!layerOn[cat]) setLayerOn(old => ({
        ...old,
        [cat]: true
      }));
      if (['brainstem', 'cerebellum'].includes(cat) && contextVisibility[cat] === 'off') setContextVisibility(old => ({
        ...old,
        [cat]: 'on'
      }));
      if (isolatedIds && !isolatedIds.has(id)) setIsolatedIds(null);
      if (selectedId !== id) {
        setMode1Emphasis(1);
        setMode1LocationStatus('');
        if (mode1NodeDisplay[id] === 'off') setMode1NodeDisplay(old => ({
          ...old,
          [id]: 'on'
        }));
      }
      if (moveToMode1Node(id, options)) sceneRef.current?.pulseMode1Nodes?.([id]);else setMode1Emphasis(0);
    }
    setSelectedId(id);
    setRotationPaused(true);
    setHint(false);
    clearTimeout(hoverTimerRef.current);
    setHover(null);
  };
  const focusNode = id => {
    if (!permittedNode(id)) return;
    if (atlasMode === 'anatomy') {
      selectNode(id);
      return;
    }
    selectNode(id);
    const sc = sceneRef.current;
    if (focusedId == null) mode1BeforeFocus.current = {
      camera: sc?.cameraBookmark?.()
    };
    sc?.focusNode(id);
    setFocusedId(id);
  };
  const restoreRecord = () => {
    const saved = mode1BeforeFocus.current;
    if (saved?.camera) sceneRef.current?.restoreBookmark?.(saved.camera);
    if (saved?.axis) {
      setMode1Axis(saved.axis);
      setMode1Levels(saved.levels);
    }
    mode1BeforeFocus.current = null;
    setFocusedId(null);
    setMode1FocusNote('');
  };
  const toggleFocus = id => focusedId === id ? restoreRecord() : focusNode(id);
  const clearMode1Selection = (restore = true) => {
    sceneRef.current?.endMode1Pulse?.();
    if (focusedId != null && restore) restoreRecord();else {
      mode1BeforeFocus.current = null;
      setFocusedId(null);
    }
    setMode1FocusNote('');
    setMode1LocationStatus('');
    setMode1Emphasis(0);
    setSelectedId(null);
  };
  const pulseMode1Branch = (cat, ids) => {
    if (atlasMode !== 'anatomy' || !ids.length) return;
    if (selectedId != null) clearMode1Selection();
    if (isolatedIds) setIsolatedIds(null);
    if (!layerOn[cat]) setLayerOn(old => ({
      ...old,
      [cat]: true
    }));
    if (['brainstem', 'cerebellum'].includes(cat) && contextVisibility[cat] === 'off') setContextVisibility(old => ({
      ...old,
      [cat]: 'on'
    }));
    clearTimeout(hoverTimerRef.current);
    setHover(null);
    sceneRef.current?.pulseMode1Nodes?.(ids);
  };
  mode1PickRef.current = atlasMode === 'anatomy' && !vrActive ? (id, hit) => {
    if (id != null) selectNode(id, {
      cutHit: hit?.cutHit,
      fromCanvas: true
    });else if (!mode1KeepCard.current) clearMode1Selection(false);
  } : null;
  function cycleMode1Hemi(side) {
    const next = {
      on: 'fade',
      fade: 'off',
      off: 'on'
    }[mode1Hemis[side]];
    setMode1Hemis(old => ({
      ...old,
      [side]: next
    }));
    const n = nodeById[selectedId];
    if (next === 'off' && n?.side === side && !window.Mode1Section.hasOwnSideControl(n.category)) clearMode1Selection();
    clearTimeout(hoverTimerRef.current);
    setHover(null);
  }
  const cycleMode1NodeDisplay = id => {
    const next = {
      on: 'fade',
      fade: 'off',
      off: 'on'
    }[mode1NodeDisplay[id] || 'on'];
    setMode1NodeDisplay(old => ({
      ...old,
      [id]: next
    }));
    if (next !== 'on') {
      setMode1Emphasis(0);
      setIsolatedIds(null);
    }
  };
  const nextMode1Emphasis = () => {
    if (selectedId == null || !sceneRef.current?.hasMode1Node?.(selectedId)) return;
    const next = (mode1Emphasis + 1) % 3;
    if (next === 2) moveToMode1Node(selectedId, {
      fromCanvas: true
    });
    setMode1Emphasis(next);
    if (next > 0 && mode1NodeDisplay[selectedId] && mode1NodeDisplay[selectedId] !== 'on') setMode1NodeDisplay(old => ({
      ...old,
      [selectedId]: 'on'
    }));
  };
  const focusCat = cat => sceneRef.current && sceneRef.current.focusCategory(cat);
  const zoom = dir => sceneRef.current && sceneRef.current.zoom(dir);
  const enterVR = () => {
    const s = sceneRef.current;
    if (!s) return;
    s.vr.enter().catch(err => flash('Could not start VR: ' + (err && err.message || err)));
  };
  const exitVR = () => {
    const s = sceneRef.current;
    if (s) s.vr.exit();
  };
  const resetMode2 = () => {
    setMode2Panel('routes');
    setMode2Disclosures({});
    setSelectedTracts(['Corticospinal tract']);
    setMode2ContextParts(MODE2_CONTEXT_DEFAULTS);
    setMode2ContextHemis({
      left: 'on',
      right: 'fade'
    });
    setMode2FadeOpacity(.06);
    setPathwayLabelMode('routes');
    setMode2STTVariant(0);
    setSelectedTerritories(['ACA', 'MCA', 'PCA']);
    setTerritoryOpacity(window.Mode2Territories?.DEFAULT_OPACITY ?? .80);
    setTerritorySide('both');
    setShowSelectedArteries(true);
    setSelectedLesion(null);
    setLesionShowTerritories(false);
    setCordRoots(true);
    setShowT1Circuit(false);
    setSpinalTractLayers({
      lCST: true,
      aCST: false,
      gracilis: false,
      cuneatus: false,
      anterolateral: false,
      spinocerebellar: false
    });
    setShowAxial(true);
    setPickedRoute(null);
    setRouteHover3D(null);
    setTractNotesId('');
    setTractNotesOpen(false);
    setAxialHover(null);
    setAxialSelectedStructure(null);
    openTractDiagram.current = false;
    if (tractDiagramRef.current) tractDiagramRef.current.open = false;
    if (sectionDetailsRef.current) sectionDetailsRef.current.open = false;
    const level = mode2SliceLevels.find(x => x.id === 'thalamic') || mode2SliceLevels[0];
    if (level) setAxialPercent(level.percent);
    sceneRef.current?.resetMode2View?.();
  };
  const resetMode3 = () => {
    setMode3Mod('t1');
    setMode3CTWindow('brain');
    setMode3Guide('brain');
    setMode3Position([0, -16, 30]);
    setMode3LesionEnabled(false);
    setMode3LesionKind('ischemia');
    setMode3LesionRegion('mca');
    setMode3LesionTime(0);
    setMode3LesionView('realistic');
    fitMode3Images();
  };
  const reset = () => {
    setActivePreset('whole');
    applyPreset(PRESETS[0], false);
    if (atlasMode === 'anatomy') {
      setMode1Spin('idle');
      setMode1NodeDisplay({});
      setMode1Hemis(MODE1_DEFAULT_HEMIS);
      setMode1FadeOpacity(MODE1_DEFAULT_FADE);
    }
    setHemisphere('both');
    setMode1Axis('whole');
    setMode1Levels({
      x: 57,
      y: 57,
      z: 57
    });
    setMode1Emphasis(0);
    setMode1Color('tissue');
    setContextVisibility({
      brainstem: 'on',
      cerebellum: 'on',
      spinal: 'on',
      putamen: 'fade',
      thalamus: 'fade'
    });
    setIsolatedIds(null);
    setSearch('');
    setSelectedId(null);
    setFocusedId(null);
    setRotationPaused(false);
    sceneRef.current && sceneRef.current.reset();
  };
  const applyPreset = (p, doFocus = true) => {
    if (!p) return;
    if (atlasMode === 'anatomy') {
      sceneRef.current?.endMode1Pulse?.();
      setContextVisibility({
        brainstem: p.on.includes('brainstem') ? 'on' : 'off',
        cerebellum: p.on.includes('cerebellum') ? 'on' : 'off',
        spinal: p.id === 'whole' ? 'on' : 'off',
        putamen: 'fade',
        thalamus: 'fade'
      });
      if (selectedId != null && !mode1PresetHas(p, nodeById[selectedId])) {
        setSelectedId(null);
        setFocusedId(null);
        mode1BeforeFocus.current = null;
      }
      setMode1Emphasis(0);
      setHover(null);
      clearTimeout(hoverTimerRef.current);
    } else {
      if (p.id === 'pathways') setHemisphere('both');
      setSelectedId(null);
      setFocusedId(null);
    }
    setActivePreset(p.id);
    setIsolatedIds(null);
    setSearch('');
    const o = {};
    CAT_ORDER.forEach(c => o[c] = p.on.includes(c) || c === 'cortex' && p.cortex > 0);
    setLayerOn(o);
    if (atlasMode !== 'anatomy') setCortexOpacity(p.cortex);
    if (!doFocus) return;
    if (atlasMode === 'anatomy') {
      if (mode1Axis === 'whole') {
        if (p.focus) sceneRef.current?.focusNodes?.(nodes.filter(n => mode1PresetHas(p, n)).map(n => n.id));else sceneRef.current?.reset();
      }
    } else if (p.focus) sceneRef.current?.focusCategory(p.focus);else sceneRef.current?.reset();
  };

  // ============================================================
  //  Systems & Lessons
  // ============================================================
  const lesson = openLessonId ? window.SYS.LESSONS.find(l => l.id === openLessonId) : null;
  const lessonSysId = lesson ? lesson.system : null;

  // which pathway stage is currently on the stage (system free-stepping, or a playing lesson)
  let stageActive = null;
  if (lesson && (phase === 'intro' || phase === 'playing')) stageActive = {
    systemId: lessonSysId,
    stageIndex: phase === 'intro' ? 0 : lessonStep
  };else if (activeSystem) stageActive = {
    systemId: activeSystem,
    stageIndex: sysStep
  };

  // lesson "find this structure" challenge -> candidate keys glow on the brain
  let quizFind = null;
  const curQ = phase === 'quiz' ? quizSet[qIdx] : null;
  if (lesson && curQ && curQ.type === 'find' && answers[qIdx] === undefined) {
    quizFind = {
      keys: curQ.options,
      answerKey: curQ.answer
    };
  }
  const playerOpen = !!stageActive || lesson && (phase === 'quiz' || phase === 'done');
  const stageKey = stageActive ? stageActive.systemId + ':' + stageActive.stageIndex : 'none';
  const quizKey = quizFind ? openLessonId + ':q' + qIdx : 'none';

  // ---- drive the real 3D scene from the active pathway stage / quiz ----
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;
    if (quizFind) {
      const ids = [];
      const idToKey = {};
      quizFind.keys.forEach(k => window.SYS.idsForKey(k).forEach(id => {
        ids.push(id);
        idToKey[id] = k;
      }));
      quizFindRef.current = {
        idToKey
      };
      s.setHighlight(ids, []);
      s.frameNodes(ids, 2.8);
    } else if (stageActive) {
      quizFindRef.current = null;
      const {
        activeIds,
        seenIds
      } = resolveStage(stageActive.systemId, stageActive.stageIndex);
      s.setHighlight(activeIds, seenIds);
      s.frameNodes(activeIds.length ? activeIds : seenIds, 3.0);
    } else {
      quizFindRef.current = null;
      s.clearHighlight();
    }
  }, [stageKey, quizKey, sceneReady]);

  // ---- system actions ----
  const startSystem = id => {
    if (activeSystem === id) {
      setActiveSystem(null);
      setSysPlaying(false);
      if (!mobile) setCollapsed(false);
      return;
    }
    setActiveSystem(id);
    setSysStep(0);
    setSysPlaying(false);
    setSelectedId(null);
    if (!mobile) setCollapsed(true); // focus on the model + narration card
  };
  const closeSystem = () => {
    setActiveSystem(null);
    setSysPlaying(false);
    if (!mobile) setCollapsed(false);
    sceneRef.current && sceneRef.current.reset();
  };

  // ---- quiz round drawing (a short randomised round pulled from the lesson's bank) ----
  const QUIZ_ROUND = 4; // questions asked per round before we offer "more"
  const shuffle = arr => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };
  // draw the next round of unseen questions; once the bank is exhausted, reshuffle the whole bank
  const drawRound = bank => {
    const want = Math.min(QUIZ_ROUND, bank.length);
    let pool = bank.filter(q => !quizSeenRef.current.has(q));
    if (pool.length < want) {
      quizSeenRef.current = new Set();
      pool = bank.slice();
    }
    const round = shuffle(pool).slice(0, want);
    round.forEach(q => quizSeenRef.current.add(q));
    return round;
  };
  const startQuizRound = bank => {
    setQuizSet(drawRound(bank));
    setQIdx(0);
    setAnswers({});
    setPhase('quiz');
  };

  // ---- lesson actions ----
  const openLesson = id => {
    if (!window.SYS.LESSONS.some(l => l.id === id)) return;
    quizSeenRef.current = new Set();
    setOpenLessonId(id);
    setPhase('intro');
    setLessonStep(0);
    setLessonPlaying(false);
    setQIdx(0);
    setAnswers({});
    setQuizSet([]);
    setQuizTally({
      asked: 0,
      correct: 0
    });
    setSelectedId(null);
    setActiveSystem(null);
    setMode('learn');
    if (!mobile) setCollapsed(true);
  };
  const beginLesson = () => {
    setPhase('playing');
    setLessonStep(0);
    setLessonPlaying(true);
  };
  const finishStages = () => {
    if (lesson && lesson.quiz && lesson.quiz.length) {
      setLessonPlaying(false);
      startQuizRound(lesson.quiz);
    } else completeLesson();
  };
  // finish the current round: bank this round's score into the running tally, then show completion
  const completeLesson = () => {
    const correct = quizSet.reduce((a, q, i) => a + (answers[i] === q.answer ? 1 : 0), 0);
    setQuizTally(t => ({
      asked: t.asked + quizSet.length,
      correct: t.correct + correct
    }));
    setLessonPlaying(false);
    setPhase('done');
    setCompleted(c => new Set([...c, openLessonId]));
  };
  // "Ask me more": draw a fresh round from the bank and return to the quiz
  const moreQuestions = () => {
    if (lesson && lesson.quiz) {
      setLessonPlaying(false);
      startQuizRound(lesson.quiz);
    }
  };
  const closeLesson = () => {
    setOpenLessonId(null);
    setPhase(null);
    setLessonPlaying(false);
    if (!mobile) setCollapsed(false);
    sceneRef.current && sceneRef.current.reset();
  };
  const replayLesson = () => {
    quizSeenRef.current = new Set();
    setQuizTally({
      asked: 0,
      correct: 0
    });
    setQuizSet([]);
    setPhase('playing');
    setLessonStep(0);
    setQIdx(0);
    setAnswers({});
    setLessonPlaying(true);
  };

  // ---- mode switching (stop whatever the other modes were running) ----
  const switchMode = m => {
    if (m !== 'explore' && m !== 'systems') return;
    setMode(m);
    if (m !== 'systems') {
      setActiveSystem(null);
      setSysPlaying(false);
    }
    if (m !== 'learn') {
      setOpenLessonId(null);
      setPhase(null);
      setLessonPlaying(false);
    }
    if (m === 'explore') {
      setSelectedId(null);
    }
  };
  const applyPalette = pal => {
    Object.assign(window.BRAIN.palette, pal); // mutate in place so PAL ref sees it
    const r = document.documentElement.style;
    Object.keys(pal).forEach(k => r.setProperty('--c-' + k, pal[k]));
    sceneRef.current && sceneRef.current.setPalette(pal);
    setPalVer(v => v + 1); // re-render dots/legend/tree
  };
  const randomizePalette = () => {
    let j;
    do {
      j = Math.floor(Math.random() * PALETTES.length);
    } while (j === palIdxRef.current && PALETTES.length > 1);
    palIdxRef.current = j;
    applyPalette(PALETTES[j].colors);
  };
  const isolateMatches = () => {
    if (matchedIds.size) setIsolatedIds(new Set(matchedIds));
  };
  const isolateNode = id => {
    // isolate exactly the clicked structure (both sides if it is one of a pair)
    const n = nodeById[id];
    const ids = nodes.filter(x => x.label === n.label && x.category === n.category).map(x => x.id);
    setIsolatedIds(new Set(ids.length ? ids : [id]));
    setTimeout(() => sceneRef.current && sceneRef.current.focusNode(id), 60);
  };
  const clearIsolate = () => setIsolatedIds(null);

  // ---- selection derived ----
  const selNode = selectedId != null ? nodeById[selectedId] : null;
  const related = React.useMemo(() => {
    if (!selNode) return [];
    // only suggest structures that are actually visible on the stage: when a single
    // hemisphere is shown, drop the opposite side (median structures show on both).
    const sideOk = n => atlasMode === 'anatomy' ? mode1SideAllowed(n.side, n.category) : hemisphere === 'both' || n.side === 'median' || n.side === hemisphere;
    const JP = window.Mode1JP,
      branch = JP.learningPath(selNode)[1];
    return nodes.filter(n => (!mode1Scope || mode1Scope.has(n.id)) && n.id !== selNode.id && n.category === selNode.category && (atlasMode === 'anatomy' ? JP.learningPath(n)[1] === branch : n.region === selNode.region) && sideOk(n)).slice(0, 5).map(n => ({
      id: n.id,
      label: n.label,
      side: n.side
    }));
  }, [selectedId, hemisphere, mode1Scope, mode1Hemis, atlasMode]);
  const description = selNode ? DESC[selNode.label] || 'A structure of the ' + cats[selNode.category].label.toLowerCase() + ', located in the ' + selNode.region.replace(/_/g, ' ') + '.' : '';

  // mirror the selection into the in-headset 3D info panel (the HTML card isn't visible in VR),
  // including the same Related-structures buttons the web card shows
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || !s.setVRInfo) return;
    if (selNode) {
      const side = selNode.side === 'median' ? 'Midline' : selNode.side === 'left' ? 'Left' : 'Right';
      s.setVRInfo({
        title: selNode.label,
        side,
        body: description,
        color: PAL[selNode.category],
        related
      });
    } else {
      s.setVRInfo(null);
    }
  }, [selectedId, description, related]);

  // mirror the control panel (hemisphere / layers / views) into the left in-VR panel
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || !s.setVRControls || !vrActive) return;
    s.setVRControls({
      hemisphere,
      layers: CAT_ORDER.map(cat => ({
        cat,
        label: SHORT[cat] || cats[cat] && cats[cat].label || cat,
        on: !!layerOn[cat],
        color: PAL[cat]
      })),
      presets: PRESETS.map(p => ({
        id: p.id,
        label: p.label,
        active: activePreset === p.id
      }))
    });
  }, [vrActive, hemisphere, layerOn, activePreset]);

  // mirror the Systems/Learn step card into the in-VR narration panel (below the brain)
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || !s.setVRNarration || !vrActive) return;
    let narr = null;
    if (lesson && phase === 'playing') {
      const sys = window.SYS.SYSTEMS.find(x => x.id === lessonSysId);
      if (sys && sys.stages[lessonStep]) {
        const st = sys.stages[lessonStep];
        narr = {
          kind: 'Lesson',
          title: st.title,
          body: st.body,
          step: lessonStep,
          total: sys.stages.length,
          last: lessonStep >= sys.stages.length - 1,
          isLesson: true
        };
      }
    } else if (activeSystem) {
      const sys = window.SYS.SYSTEMS.find(x => x.id === activeSystem);
      if (sys && sys.stages[sysStep]) {
        const st = sys.stages[sysStep];
        narr = {
          kind: 'System',
          title: st.title,
          body: st.body,
          step: sysStep,
          total: sys.stages.length,
          last: sysStep >= sys.stages.length - 1,
          isLesson: false
        };
      }
    }
    s.setVRNarration(narr);
  }, [vrActive, activeSystem, sysStep, openLessonId, phase, lessonStep, lessonSysId]);

  // handle button presses coming back from the in-VR panels (kept fresh each render so it
  // closes over current state). Routes to the same handlers the web UI uses.
  const vrNarrStep = dir => {
    if (lesson && phase === 'playing') {
      const sys = window.SYS.SYSTEMS.find(x => x.id === lessonSysId);
      const len = sys ? sys.stages.length : 0;
      if (dir > 0) {
        if (lessonStep >= len - 1) finishStages();else setLessonStep(lessonStep + 1);
      } else setLessonStep(Math.max(0, lessonStep - 1));
    } else if (activeSystem) {
      const sys = window.SYS.SYSTEMS.find(x => x.id === activeSystem);
      const len = sys ? sys.stages.length : 0;
      setSysStep(dir > 0 ? Math.min(len - 1, sysStep + 1) : Math.max(0, sysStep - 1));
    }
  };
  vrActionRef.current = (type, val) => {
    switch (type) {
      case 'exit':
        exitVR();
        break;
      case 'select':
        selectNode(val);
        break;
      case 'toggleLayer':
        toggleLayer(val);
        break;
      case 'hemisphere':
        setHemisphere(val);
        break;
      case 'preset':
        {
          const p = PRESETS.find(x => x.id === val);
          if (p) applyPreset(p);
          break;
        }
      case 'showAll':
        showAll();
        break;
      case 'hideAll':
        hideAll();
        break;
      case 'reset':
        reset();
        break;
      case 'narrPrev':
        vrNarrStep(-1);
        break;
      case 'narrNext':
        vrNarrStep(1);
        break;
      case 'narrClose':
        if (openLessonId) closeLesson();else closeSystem();
        break;
      default:
        break;
    }
  };

  // ---- high-definition poster export (features the selection if any) ----
  const savePoster = async () => {
    const s = sceneRef.current;
    if (!s || posterBusy) return;
    setPosterBusy(true);
    try {
      if (selectedId != null) {
        s.focusNode(selectedId);
        await new Promise(r => setTimeout(r, 750));
      }
      const title = selNode ? window.Mode1JP.label(selNode.label) : '脳全体';
      const sub = selNode ? (atlasMode === 'anatomy' ? window.Mode1JP.learningPath(selNode) : window.Mode1JP.hierarchy(selNode)).join(' › ') + (selNode.side !== 'median' ? '  ·  ' + (selNode.side === 'left' ? '左' : '右') : '') : '脳の神経解剖';
      const url = s.capturePoster(2400, 1500, {
        title,
        subtitle: sub,
        color: selNode ? PAL[selNode.category] : t.accent
      });
      const a = document.createElement('a');
      a.href = url;
      a.download = 'brain-project-' + title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '.png';
      document.body.appendChild(a);
      a.click();
      a.remove();
    } catch (e) {
      console.error('poster failed', e);
    }
    setPosterBusy(false);
  };

  // ---- shareable deep link (GitHub Pages friendly: plain query params) ----
  const buildShareUrl = () => {
    const p = new URLSearchParams();
    p.set('mode', mode);
    if (mode === 'systems' && activeSystem) {
      p.set('sys', activeSystem);
      p.set('step', String(sysStep));
    } else if (mode === 'learn' && openLessonId) {
      p.set('lesson', openLessonId);
    } else {
      if (activePreset && activePreset !== 'whole') p.set('preset', activePreset);
      if (atlasMode === 'anatomy') {
        p.set('hl', mode1Hemis.left);
        p.set('hr', mode1Hemis.right);
        p.set('fade', String(Math.round(mode1FadeOpacity * 100)));
      } else if (hemisphere !== 'left') p.set('hemi', hemisphere);
      if (selectedId != null) {
        p.set('sel', String(selectedId));
        if (focusedId === selectedId) p.set('focus', '1'); // shared from focused mode -> reopen focused
      }
    }
    if (atlasMode === 'anatomy' && mode1Axis !== 'whole') {
      p.set('cut', mode1Axis);
      p.set('level', String(mode1Levels[mode1Axis]));
    }
    return location.origin + location.pathname + '?' + p.toString();
  };
  const copyShareLink = async () => {
    const url = buildShareUrl();
    try {
      await navigator.clipboard.writeText(url);
      flash('Link copied to clipboard');
    } catch (e) {
      window.prompt('Copy this link', url);
    }
  };

  // restore state from a shared link (once, on mount). The deep-linked structure is
  // applied later, once the specimen has loaded, since the camera can't frame a mesh
  // before then - see the sceneReady effect below.
  const didRestore = React.useRef(false);
  const pendingDeep = React.useRef(null); // { id, focus } parsed from the link
  React.useEffect(() => {
    if (didRestore.current) return;
    didRestore.current = true;
    let p;
    try {
      p = new URLSearchParams(location.search);
    } catch (e) {
      return;
    }
    if (![...p.keys()].length) return;
    if (p.get('atlas') === 'pathways') changeAtlasMode('pathways');
    if (p.get('sys')) {
      const id = p.get('sys');
      if (window.SYS.SYSTEMS.some(s => s.id === id)) {
        setMode('systems');
        setActiveSystem(id);
        if (!mobile) setCollapsed(true);
        const st = parseInt(p.get('step') || '0', 10);
        if (!isNaN(st)) setSysStep(st);
      }
    } else if (p.get('lesson')) {
      openLesson(p.get('lesson'));
    } else {
      if (['explore', 'systems'].includes(p.get('mode'))) setMode(p.get('mode'));
      if (p.get('preset')) {
        const pr = PRESETS.find(x => x.id === p.get('preset'));
        if (pr) applyPreset(pr, !p.has('cut'));
      }
      if (p.get('hemi')) {
        const old = p.get('hemi');
        setHemisphere(old);
        if (['left', 'right', 'both'].includes(old)) setMode1Hemis({
          left: old === 'right' ? 'off' : 'on',
          right: old === 'left' ? 'off' : 'on'
        });
      }
      const hl = p.get('hl'),
        hr = p.get('hr'),
        valid = v => ['on', 'fade', 'off'].includes(v);
      if (valid(hl) && valid(hr)) setMode1Hemis({
        left: hl,
        right: hr
      });
      if (p.has('fade') && Number.isFinite(+p.get('fade'))) setMode1FadeOpacity(Math.max(0, Math.min(100, +p.get('fade'))) / 100);
      const cut = p.get('cut'),
        percent = Number(p.get('level') ?? 57);
      if (['x', 'y', 'z'].includes(cut) && Number.isFinite(percent)) {
        mode1WholeView.current = sceneRef.current?.cameraBookmark?.();
        setMode1Axis(cut);
        setMode1Levels(v => ({
          ...v,
          [cut]: Math.max(0, Math.min(100, percent))
        }));
        sceneRef.current?.orientSection?.(cut);
      }
      if (p.get('sel')) {
        const id = parseInt(p.get('sel'), 10);
        if (!isNaN(id) && nodeById[id]) pendingDeep.current = {
          id,
          focus: p.get('focus') === '1'
        };
      }
    }
  }, []);

  // apply the deep-linked structure once the specimen is loaded: if the link was shared
  // from focused mode, focus it (camera + select + active focus toggle); otherwise just
  // select it, exactly as a click would.
  React.useEffect(() => {
    if (!sceneReady || !pendingDeep.current) return;
    const {
      id,
      focus
    } = pendingDeep.current;
    pendingDeep.current = null;
    if (focus) focusNode(id);else selectNode(id);
  }, [sceneReady]);

  // ---- keyboard ----
  React.useEffect(() => {
    const h = e => {
      if (e.target.tagName === 'INPUT') {
        if (e.key === 'Escape') e.target.blur();
        return;
      }
      if (e.key === '/') {
        e.preventDefault();
        const i = document.querySelector('.glass input');
        i && i.focus();
      } else if (e.key === 'Escape') {
        if (isolatedIds) clearIsolate();else if (atlasMode === 'anatomy') clearMode1Selection();else setSelectedId(null);
      }
    };
    window.addEventListener('keydown', h);
    return () => window.removeEventListener('keydown', h);
  }, [isolatedIds, atlasMode, focusedId]);
  const hoverNode = hover ? nodeById[hover.id] : null;
  const selectionCard = /*#__PURE__*/React.createElement(SelectionCard, {
    node: selNode,
    color: selNode ? PAL[selNode.category] : null,
    catLabel: selNode ? window.Mode1JP.categories[selNode.category] || cats[selNode.category].label : '',
    description: description,
    related: related,
    rotationPaused: rotationPaused,
    onResumeRotation: () => {
      setRotationPaused(false);
      setTweak('autorotate', true);
    },
    onSelect: selectNode,
    onRelated: focusNode,
    onFocus: toggleFocus,
    onIsolate: isolateNode,
    onClose: atlasMode === 'anatomy' ? () => clearMode1Selection() : () => setSelectedId(null),
    unified: atlasMode === 'anatomy',
    unifiedDetails: atlasMode === 'anatomy' || atlasMode === 'pathways',
    emphasis: mode1Emphasis,
    onNextEmphasis: nextMode1Emphasis,
    locationStatus: mode1LocationStatus || mode1FocusNote,
    canLocateAgain: mode1LocationStatus === '現在の断面には対象が写っていません。',
    onLocateAgain: () => moveToMode1Node(selectedId),
    nodeDisplay: mode1NodeDisplay[selectedId] || 'on',
    onNextNodeDisplay: () => cycleMode1NodeDisplay(selectedId),
    isolated: !!isolatedIds,
    focused: selNode && focusedId === selNode.id,
    onClearIsolate: clearIsolate,
    mobile: mobile,
    docked: atlasMode === 'pathways'
  });
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "atlas-mode-workspace",
    "data-workbench": atlasMode === 'pathways' ? 'true' : undefined,
    "data-docked": collapsed ? 'false' : 'true',
    "data-mobile": mobile ? 'true' : undefined,
    style: {
      '--atlas-mobile-panel-space': mobilePanelHeight + 'px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-model-viewport",
    "data-mode1": atlasMode === 'anatomy' ? 'true' : undefined,
    "data-mode2": atlasMode === 'pathways' ? 'true' : undefined,
    "data-with-axial": atlasMode === 'pathways' && showAxial ? 'true' : undefined,
    "data-mobile": mobile ? 'true' : undefined,
    "data-panel-collapsed": collapsed ? 'true' : undefined,
    "data-model-hidden": atlasMode === 'imaging' ? 'true' : undefined,
    style: {
      '--atlas-mobile-panel-space': mobile && mobilePanelHeight ? mobilePanelHeight + 14 + 'px' : '0px'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "stage"
  }), /*#__PURE__*/React.createElement("canvas", {
    ref: canvasRef,
    className: "three"
  }), atlasMode === 'pathways' && /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("svg", {
    className: "atlas-m2-3d-guide",
    viewBox: "0 0 1000 1000",
    preserveAspectRatio: "none",
    "aria-hidden": "true"
  }, /*#__PURE__*/React.createElement("path", {
    ref: mode2GuideRef,
    d: "",
    vectorEffect: "non-scaling-stroke"
  })), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-3dhead"
  }, /*#__PURE__*/React.createElement("strong", null, "3D\u30DE\u30C3\u30D7"), /*#__PURE__*/React.createElement("small", {
    title: "\u6C34\u8272\u306E\u8F2A\u306F\u65AD\u9762\u306E\u9AD8\u3055\u3001\u52D5\u304F\u5149\u306F\u6A21\u5F0F\u7684\u306A\u4F1D\u5C0E\u65B9\u5411\u3067\u3059\u3002"
  }, "\u8F2A\uFF1A\u65AD\u9762\u9AD8\u3000\u5149\uFF1A\u4F1D\u5C0E\u65B9\u5411"), /*#__PURE__*/React.createElement("span", {
    className: "atlas-m2-view-presets",
    role: "group",
    "aria-label": "3D\u30DE\u30C3\u30D7\u306E\u8996\u70B9"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u8133\u3068\u810A\u9AC4\u5168\u4F53\u3092\u753B\u9762\u306B\u53CE\u3081\u308B",
    title: "\u8133\u3068\u810A\u9AC4\u5168\u4F53\u3092\u753B\u9762\u306B\u53CE\u3081\u308B",
    onClick: () => sceneRef.current?.resetMode2View?.(true)
  }, "\u5168\u4F53\u8868\u793A"), [['A', '前方'], ['P', '後方'], ['R', '右側'], ['L', '左側']].map(([code, label]) => /*#__PURE__*/React.createElement("button", {
    key: code,
    type: "button",
    title: label + 'から見る',
    "aria-label": label + 'から見る',
    onClick: () => sceneRef.current?.orientMode2View?.(code)
  }, code))))), atlasMode !== 'imaging' && modelProblem && React.createElement(AtlasStartupStatus,{title:"3Dモデルを表示できません",subtitle:"Unable to load anatomy models",error:modelProblem,full:false})), atlasMode === 'imaging' && /*#__PURE__*/React.createElement(Mode3Viewer, {
    mobile: mobile,
    mod: mode3Mod,
    windowMode: mode3CTWindow,
    sourceSceneRef: sceneRef,
    position: mode3Position,
    setPosition: setMode3Position,
    onMeta: setMode3Meta,
    transformRef: mode3View,
    fitSignal: mode3Fit,
    lesionEnabled: mode3LesionEnabled,
    lesionKind: mode3LesionKind,
    lesionRegion: mode3LesionRegion,
    lesionTime: mode3LesionTime,
    lesionView: mode3LesionView
  }), atlasMode !== 'imaging' && !sceneReady && !modelProblem && React.createElement(AtlasStartupStatus,{slow:modelSlow}), atlasMode === 'anatomy' && /*#__PURE__*/React.createElement("aside", {
    className: "m1-slice-tools glass",
    "aria-label": "Mode 1 \u8868\u793A"
  }, /*#__PURE__*/React.createElement("div", {
    className: "m1-title"
  }, "\u8133\u306E\u8868\u793A ", /*#__PURE__*/React.createElement("span", {
    className: "m1-pilot"
  }, "\u5DE6\u53F32\u5217\u30D7\u30EC\u30D3\u30E5\u30FC")), /*#__PURE__*/React.createElement("div", {
    className: "m1-controls",
    role: "group",
    "aria-label": "\u65AD\u9762\u65B9\u5411"
  }, [['whole', '全体'], ['x', '矢状'], ['y', '水平'], ['z', '冠状']].map(([key, name]) => /*#__PURE__*/React.createElement("button", {
    key: key,
    type: "button",
    "aria-pressed": mode1Axis === key,
    disabled: !sceneReady && key !== 'whole',
    onClick: () => pickMode1Axis(key)
  }, name))), /*#__PURE__*/React.createElement("label", {
    className: "m1-slider"
  }, "\u5207\u65AD\u4F4D\u7F6E ", /*#__PURE__*/React.createElement("input", {
    ref: mode1RangeInput,
    type: "range",
    key: mode1Axis,
    defaultValue: mode1Level,
    min: "0",
    max: "100",
    step: ".1",
    "aria-label": "\u5207\u65AD\u4F4D\u7F6E",
    disabled: mode1Axis === 'whole',
    onInput: e => slideMode1(+e.currentTarget.value),
    onPointerUp: e => keepMode1Level(+e.currentTarget.value),
    onKeyUp: e => keepMode1Level(+e.currentTarget.value),
    onBlur: e => keepMode1Level(+e.currentTarget.value)
  }), /*#__PURE__*/React.createElement("output", {
    ref: mode1RangeLabel
  }, mode1Level, "%")), mode1Axis !== 'whole' && /*#__PURE__*/React.createElement("div", {
    className: "m1-direction",
    "aria-label": "\u5207\u65AD\u4F4D\u7F6E\u30B9\u30E9\u30A4\u30C0\u30FC\u306E\u65B9\u5411"
  }, /*#__PURE__*/React.createElement("span", null, {
    x: '右',
    y: '下',
    z: '後'
  }[mode1Axis]), /*#__PURE__*/React.createElement("span", null, {
    x: '左',
    y: '上',
    z: '前'
  }[mode1Axis])), /*#__PURE__*/React.createElement("div", {
    className: "m1-color-line"
  }, /*#__PURE__*/React.createElement("span", null, "\u8272\u5206\u3051"), /*#__PURE__*/React.createElement("div", {
    className: "m1-controls",
    role: "group",
    "aria-label": "\u8272\u5206\u3051"
  }, [['tissue', '組織別'], ['region', '脳地図別']].map(([key, name]) => /*#__PURE__*/React.createElement("button", {
    key: key,
    type: "button",
    "aria-pressed": mode1Color === key,
    title: key === 'region' ? '元アトラスの葉・部位区分。Brodmann領野ではありません。' : '元アトラスの組織カテゴリー',
    onClick: () => setMode1Color(key)
  }, name)))), /*#__PURE__*/React.createElement("div", {
    className: "m1-status"
  }, /*#__PURE__*/React.createElement("label", null, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: mode1Hover,
    onChange: e => setMode1Hover(e.target.checked)
  }), " \u30DB\u30D0\u30FC\u3067\u540D\u79F0"), mode1CutStatus === 'loading' && /*#__PURE__*/React.createElement("span", {
    role: "status"
  }, "\u65AD\u9762\u30C7\u30FC\u30BF\u6E96\u5099\u4E2D\u2026"), mode1CutStatus && mode1CutStatus !== 'loading' && mode1CutStatus !== 'ready' && /*#__PURE__*/React.createElement("span", {
    role: "alert"
  }, mode1CutStatus))), atlasMode === 'pathways' && /*#__PURE__*/React.createElement("section", {
    className: "atlas-m2-slice",
    "aria-label": "\u6C34\u5E73\u65AD\u9762"
  }, /*#__PURE__*/React.createElement("header", {
    className: "atlas-m2-slice-head"
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", null, axialIsSpinal ? chosenMode2Level?.lower ? '脊髄横断面（模式）' : '頸髄横断面' : axialJunction ? '延髄尾側の水平断面' : (axialRegion?.ja || '大脳') + 'の水平断面'), /*#__PURE__*/React.createElement("span", {
    title: useMode2Stem ? '左の3Dモデルと同じ高さを切断した拡大図です。' : chosenMode2Level?.basis
  }, useMode2Stem && chosenMode2Level?.id === 'mode2-medulla-cerebellum' ? '延髄錐体の高さ' : chosenMode2Level?.label || '断面データ準備中', !axialIsSpinal && !axialJunction && !useMode2Stem && Number.isFinite(chosenMode2Level?.referenceZ) ? `（MNI z = ${chosenMode2Level.referenceZ} mm）` : '')), /*#__PURE__*/React.createElement("nav", {
    className: "atlas-m2-jump",
    "aria-label": "\u90E8\u4F4D\u306B\u79FB\u52D5"
  }, [['手領域例', 'm1-hand', 'M1手領域の例'], ['放線冠', 'corona'], ['内包', 'thalamic'], ['中脳', 'mode2-midbrain-study'], ['橋', 'mode2-pons-study'], ['延髄', 'mode2-medulla-cerebellum', '延髄'], ['頸髄', 'cord-C1']].map(([name, id, full]) => {
    const i = mode2SliceLevels.findIndex(a => a.id === id);
    return /*#__PURE__*/React.createElement("button", {
      key: id,
      type: "button",
      title: full || name,
      "aria-label": full || name,
      disabled: i < 0,
      "aria-pressed": chosenMode2Level?.id === id,
      onClick: () => {
        goMode2Level(i);
        if (mode2SliceLevels[i]?.lower) sceneRef.current?.inspectMode2Lower?.(mode2SliceLevels[i]);
      }
    }, name);
  })), /*#__PURE__*/React.createElement("a", {
    className: "atlas-m2-compare-action atlas-m2-compare-single",
    href: "./mode2-focus-sections.html"
  }, "\u4F1D\u5C0E\u8DEF\u306E\u8D70\u884C\u306E\u8A73\u7D30\u3092\u6BD4\u8F03\u3059\u308B")), showAxial ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-study"
  }, /*#__PURE__*/React.createElement("nav", {
    className: "atlas-m2-heightbar",
    "aria-label": "\u65AD\u9762\u306E\u9AD8\u3055"
  }, /*#__PURE__*/React.createElement("label", {
    htmlFor: "axial-level-mode2"
  }, "\u65AD\u9762\u306E\u9AD8\u3055"), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u4E0A\u306E\u65AD\u9762",
    title: "\u4E0A\u306E\u65AD\u9762",
    disabled: !mode2SliceLevels.length || closestMode2Level === 0,
    onClick: () => goMode2Level(closestMode2Level - 1)
  }, "\u25B2"), /*#__PURE__*/React.createElement("input", {
    id: "axial-level-mode2",
    type: "range",
    min: "0",
    max: Math.max(1, mode2SliceLevels.length - 1),
    "aria-label": "\u65AD\u9762\u306E\u9AD8\u3055",
    "aria-orientation": "vertical",
    "aria-valuetext": chosenMode2Level?.label || '準備中',
    disabled: !mode2SliceLevels.length,
    value: closestMode2Level,
    onKeyDown: e => {
      if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
        e.preventDefault();
        goMode2Level(closestMode2Level + (e.key === 'ArrowUp' ? -1 : 1));
      }
    },
    onChange: e => goMode2Level(Number(e.currentTarget.value))
  }), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u4E0B\u306E\u65AD\u9762",
    title: "\u4E0B\u306E\u65AD\u9762",
    disabled: !mode2SliceLevels.length || closestMode2Level >= mode2SliceLevels.length - 1,
    onClick: () => goMode2Level(closestMode2Level + 1)
  }, "\u25BC"), /*#__PURE__*/React.createElement("output", {
    htmlFor: "axial-level-mode2"
  }, mode2SliceLevels.length ? closestMode2Level + 1 + ' / ' + mode2SliceLevels.length : '—')), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-image"
  }, /*#__PURE__*/React.createElement("canvas", {
    ref: axialCanvasRef,
    "aria-label": "\u6C34\u5E73\u65AD\u9762\u3002A\uFF1A\u524D\u3001P\uFF1A\u5F8C\u3001R\uFF1A\u88AB\u691C\u8005\u306E\u53F3\u3001L\uFF1A\u88AB\u691C\u8005\u306E\u5DE6\u3002\u30DB\u30A4\u30FC\u30EB\u3067\u9AD8\u3055\u3092\u5909\u66F4",
    onMouseMove: e => {
      const hit = sceneRef.current?.getAxialHit?.(e);
      setAxialHover(prev => prev?.ja === hit?.ja && prev?.en === hit?.en && prev?.subtitle === hit?.subtitle ? prev : hit);
    },
    onMouseLeave: () => setAxialHover(null),
    onClick: e => {
      const hit = sceneRef.current?.getAxialHit?.(e) || null;
      if (hit?.routeId && inspectDrawnRoute(hit.routeId)) return;
      if (hit) {
        setPickedRoute(null);
        setTractNotesOpen(false);
        if (sectionDetailsRef.current) sectionDetailsRef.current.open = true;
      }
      setAxialSelectedStructure(hit);
    }
  }), /*#__PURE__*/React.createElement("span", {
    className: "atlas-m2-loading",
    "aria-hidden": "true"
  }, "\u65AD\u9762\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D"))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-slice-caption",
    "aria-label": "\u65AD\u9762\u4E0A\u306E\u7D44\u7E54\u540D"
  }, /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-hover"
  }, /*#__PURE__*/React.createElement("i", {
    style: {
      background: currentSliceInfo?.color || 'transparent'
    },
    "aria-hidden": "true"
  }), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("b", null, currentSliceInfo?.ja || 'カーソルを合わせると名称を表示'), /*#__PURE__*/React.createElement("small", null, currentSliceInfo?.subtitle || currentSliceInfo?.en || (mode2Panel === 'territory' ? '色の上で動脈名、深部核の上で主な枝を表示' : mode2Panel === 'lesion' ? '病変・組織の上で名称を確認' : '部位・色点をクリックして解説を表示'))))), axialIsSpinal && /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-cord-legend",
    "aria-label": "\u810A\u9AC4\u306E\u51FA\u5165\u308A"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-pressed": cordRoots,
    onClick: () => setCordRoots(v => !v)
  }, "\u810A\u9AC4\u306E\u51FA\u5165\u308A ", cordRoots ? 'ON' : 'OFF'), cordRoots && /*#__PURE__*/React.createElement(React.Fragment, null, cordDorsalExample && /*#__PURE__*/React.createElement("small", {
    style: {
      color: '#f5ca67'
    }
  }, "\u7834\u7DDA\uFF1A\u5F8C\u6839 \u2192 \u5F8C\u89D2"), /*#__PURE__*/React.createElement("small", {
    style: {
      color: '#ff8fc0'
    }
  }, "\u5B9F\u7DDA\uFF1A\u524D\u89D2\u03B1\u904B\u52D5\u30CB\u30E5\u30FC\u30ED\u30F3 \u2192 \u524D\u6839"))), axialIsSpinal && cordLegend.length > 0 && /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-cord-legend",
    "aria-label": "\u3053\u306E\u65AD\u9762\u306E\u4F1D\u5C0E\u8DEF"
  }, cordLegend.map(q => /*#__PURE__*/React.createElement("button", {
    key: q.routeId,
    type: "button",
    title: q.en,
    onMouseEnter: () => setAxialHover(q),
    onMouseLeave: () => setAxialHover(null),
    onFocus: () => setAxialHover(q),
    onBlur: () => setAxialHover(null),
    onClick: () => inspectDrawnRoute(q.routeId)
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      backgroundColor: q.color
    }
  }, q.number), q.ja))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-slice-orientation"
  }, /*#__PURE__*/React.createElement("span", null, cstHere ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("i", {
    className: "atlas-m2-plic-chip",
    style: {
      background: cstHere.kind && cstHere.kind !== 'm1-hand' ? 'transparent' : '#13baff'
    }
  }), " ", cstHere.region ? `${cstSideHere}CST・${cstRegionName(cstHere)}（代表位置）` : cstHere.kind === 'm1-hand' ? `${cstSideHere}M1・手領域（代表起始）` : cstHere.kind ? `${cstSideHere}CST・手領域への接続（模式）` : `${cstSideHere}CST・${cstLeftHere && cstRightHere && (cstLeftHere.reg ?? 0) !== (cstRightHere.reg === 19 ? 20 : cstRightHere.reg === 25 ? 26 : 0) ? '白質' : [25, 26].includes(cstHere.reg) ? '上放線冠' : [19, 20].includes(cstHere.reg) ? '内包後脚' : '白質'}（代表位置）`) : mode2Panel === 'territory' && !axialIsSpinal ? '深部核：穿通枝' : ''), /*#__PURE__*/React.createElement("span", null, axialIsSpinal ? (chosenMode2Level?.lower ? '教科書に基づく模式断面' : chosenMode2Level?.segment?.includes('-') ? 'PAM50代表断面間の補間' : 'PAM50代表髄節の断面') + ' · 3Dと高さが連動' : axialJunction ? '頸髄と同じ表示倍率・画角' : useMode2Stem ? '色点＝3Dと同じ高さの模式位置' : mode2Panel === 'territory' ? territoryOpacity === 0 ? '不透明度 0%' : !selectedTerritories.length ? '血管支配は非表示' : axialTerritories ? 'この高さ：' + axialTerritories : 'この高さに表示領域なし' : mode2Panel === 'lesion' ? '左側の病変と同じ高さを表示' : '色点＝伝導路の代表位置 · ICBM／CerebrA')), /*#__PURE__*/React.createElement("details", {
    className: "atlas-m2-details",
    ref: sectionDetailsRef
  }, /*#__PURE__*/React.createElement("summary", {
    onClick: () => {
      if (!sectionDetailsRef.current?.open) setTractNotesOpen(false);
    }
  }, axialSelectedStructure ? '部位の解説：' + axialSelectedStructure.ja : axialIsSpinal ? '脊髄の解剖・伝導路を確認' : useMode2Stem ? 'モデル断面の見方' : '凡例と断面の見方'), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-details-body"
  }, axialIsSpinal && /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-cord-study",
    "aria-label": "\u810A\u9AC4\u306E\u89E3\u5256\u3092\u9078\u3076"
  }, [['灰白質', ['ventralHorn', 'dorsalHorn', 'intermediate', 'grayCommissure']], ['白質', ['ventralFuniculus', 'lateralFuniculus', 'dorsalFuniculus']], ['目印', ['anteriorFissure', 'posteriorSulcus', 'centralCanal']]].map(([category, items]) => /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-cord-row",
    key: category
  }, /*#__PURE__*/React.createElement("b", null, category), items.map(key => {
    const region = window.SpineAtlasSection?.getRegionInfo?.(key);
    return region && /*#__PURE__*/React.createElement("button", {
      key: key,
      type: "button",
      title: region.en,
      "aria-pressed": axialSelectedStructure?.region === key,
      onClick: () => setAxialSelectedStructure(old => old?.region === key ? null : region)
    }, region.ja);
  })))), axialSelectedStructure && /*#__PURE__*/React.createElement("div", {
    style: {
      padding: '9px 10px',
      background: 'rgba(34,55,78,.78)',
      border: '1px solid #526e88',
      borderRadius: 8,
      marginTop: 7
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'start',
      gap: 6
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("strong", {
    style: {
      fontSize: 12
    }
  }, axialSelectedStructure.ja), /*#__PURE__*/React.createElement("small", {
    style: {
      display: 'block',
      fontSize: 10,
      opacity: .7
    }
  }, axialSelectedStructure.en)), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u8AAC\u660E\u3092\u9589\u3058\u308B",
    onClick: () => setAxialSelectedStructure(null),
    style: {
      background: 'transparent',
      color: '#d6e5f2',
      border: 0,
      cursor: 'pointer'
    }
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      lineHeight: 1.5,
      marginTop: 6
    }
  }, axialSelectedStructure.description), axialSelectedStructure.clinical && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      lineHeight: 1.5,
      color: '#d9e8f1',
      marginTop: 4
    }
  }, "\u5B66\u7FD2\u306E\u30DD\u30A4\u30F3\u30C8\uFF1A", axialSelectedStructure.clinical)), axialSelectedStructure ? null : useMode2Stem ? /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-source-note"
  }, /*#__PURE__*/React.createElement("p", null, "\u4F1D\u5C0E\u8DEF\u306E\u8272\u306F3D\u3068\u5171\u901A\u3067\u3059\u3002\u8272\u70B9\u306F\u3001\u9078\u629E\u4E2D\u306E\u6559\u80B2\u75283D\u7D4C\u8DEF\u3068\u540C\u3058\u9AD8\u3055\u306E\u5207\u308A\u53E3\u3002\u901A\u3089\u306A\u3044\u9AD8\u3055\u306B\u306F\u8868\u793A\u3057\u307E\u305B\u3093\u3002"), /*#__PURE__*/React.createElement("p", null, "\u675F\u306E\u5883\u754C\u3084\u500B\u4EBA\u306E\u7DDA\u7DAD\u4F4D\u7F6E\u306F\u793A\u3057\u307E\u305B\u3093\u3002\u4E0A\u4E0B\u306B\u96E2\u308C\u305F\u4E2D\u7D99\u90E8\u306F\u5225\u306E\u30CB\u30E5\u30FC\u30ED\u30F3\u3068\u3057\u3066\u8868\u793A\u3057\u307E\u3059\u3002")) : chosenMode2Level?.lower ? /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-source-note"
  }, /*#__PURE__*/React.createElement("p", null, "\u80F8\u9AC4\u30FB\u8170\u4ED9\u9AC4\u306F\u6559\u80B2\u7528\u306E\u6A21\u5F0F\u65AD\u9762\u3067\u3059\u3002\u524D\u6B63\u4E2D\u88C2\u30FB\u5F8C\u6B63\u4E2D\u6E9D\u30FB\u7070\u767D\u8CEA\u30FB\u4E2D\u5FC3\u7BA1\u3092\u80CC\u666F\u306B\u3001\u5DE6\u306E3D\u7D4C\u8DEF\u3068\u540C\u3058\u9AD8\u3055\u306E\u4EA4\u70B9\u3092\u8868\u793A\u3057\u307E\u3059\u3002\u7E26\u65B9\u5411\u306E\u9577\u3055\u306F\u5727\u7E2E\u3057\u3066\u304A\u308A\u3001\u690E\u4F53\u9AD8\u3068\u306F\u5225\u3067\u3059\u3002")) : axialIsSpinal ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 11,
      fontWeight: 700,
      color: '#e4f1ff',
      marginTop: 9,
      marginBottom: 4
    }
  }, "\u767D\u8CEA\u4F1D\u5C0E\u8DEF\uFF08\u8907\u6570\u9078\u629E\u53EF\uFF09"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'grid',
      gridTemplateColumns: 'repeat(2,minmax(0,1fr))',
      gap: '5px 7px',
      fontSize: 10
    }
  }, [['lCST', '外側皮質脊髄路', '#13BAFF'], ['aCST', '前皮質脊髄路', '#90E1ED'], ['gracilis', '薄束', '#A886FF'], ['cuneatus', '楔状束', '#A886FF'], ['anterolateral', '前外側系', '#c86b8c'], ['spinocerebellar', '前脊髄小脳路', '#E9B960']].map(([key, label, color]) => /*#__PURE__*/React.createElement("label", {
    key: key,
    style: {
      display: 'flex',
      alignItems: 'center',
      gap: 5,
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: !!spinalTractLayers[key],
    onChange: e => setSpinalTractLayers(prev => ({
      ...prev,
      [key]: e.target.checked
    })),
    style: {
      accentColor: color,
      margin: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#dbeaf4'
    }
  }, label)))), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: '#b9cde1',
      marginTop: 8,
      lineHeight: 1.45
    }
  }, /*#__PURE__*/React.createElement("strong", {
    style: {
      color: '#f5faff'
    }
  }, "\u8272\u9762\uFF1D\u53C2\u8003\u9818\u57DF \uFF0F \u659C\u7DDA\uFF1D\u9078\u629E\u3057\u305F\u53C2\u8003\u9818\u57DF\u306E\u91CD\u306A\u308A \uFF0F \u767D\u7E01\u306E\u6C34\u8272\u5C0F\u5186\uFF1D\u76AE\u8CEA\u810A\u9AC4\u8DEF\u306E\u6A21\u5F0F\u7684\u306A\u901A\u904E\u4F4D\u7F6E\u3002"), "\u30B9\u30E9\u30A4\u30B9\u306B\u5FDC\u3058\u3066\u5C0F\u5186\u306E\u4F4D\u7F6E\u304C\u5909\u5316\u3057\u307E\u3059\u30023D\u30FBPAM50\u306E\u53B3\u5BC6\u306A\u5EA7\u6A19\u767B\u9332\u306F\u672A\u5B8C\u4E86\u306E\u305F\u3081\u3001\u9818\u57DF\u5185\u3078\u306E\u5BFE\u5FDC\u3065\u3051\u306F\u6A21\u5F0F\u7684\u3067\u3059\u3002 \u7070\u767D\u8CEA\uFF1A\u524D\u89D2\u30FB\u5F8C\u89D2\u30FB\u4E2D\u9593\u90E8 \uFF0F \u767D\u8CEA\uFF1A\u524D\u7D22\u30FB\u5074\u7D22\u30FB\u5F8C\u7D22\u3002\u30AF\u30EA\u30C3\u30AF\u3067\u6A5F\u80FD\u3068\u81E8\u5E8A\u7684\u610F\u7FA9\u3092\u8868\u793A\u3057\u307E\u3059\u3002"), chosenMode2Level?.segment === 'T1' && mode2Panel === 'routes' && selectedTracts.includes('Corticospinal tract') && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-m2-crossing-link",
    "aria-pressed": t1CircuitVisible,
    onClick: () => setShowT1Circuit(v => !v)
  }, "T1\u306E\u5B66\u7FD2\u7528\u6A21\u5F0F\u56F3 ", t1CircuitVisible ? 'を閉じる' : 'を見る'), t1CircuitVisible && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 9,
      padding: '8px 9px',
      border: '1px solid rgba(167,199,225,.33)',
      borderRadius: 8,
      background: 'rgba(23,41,61,.64)',
      fontSize: 11
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontWeight: 700,
      color: '#f0f6fd',
      marginBottom: 5
    }
  }, "T1\uFF1A\u76AE\u8CEA\u810A\u9AC4\u8DEF \u2192 \u03B1\u904B\u52D5\u30CB\u30E5\u30FC\u30ED\u30F3 \u2192 \u672B\u68A2\u904B\u52D5\u795E\u7D4C"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: '#cce3f4',
      marginBottom: 6,
      lineHeight: 1.5
    }
  }, "\u624B\u6307\u306E\u5DE7\u7DFB\u904B\u52D5\u306B\u95A2\u9023\u3059\u308B", /*#__PURE__*/React.createElement("strong", null, "\u76F4\u63A5\u76AE\u8CEA\u904B\u52D5\u30CB\u30E5\u30FC\u30ED\u30F3\u7D50\u5408"), "\u306E\u6A21\u5F0F\u4F8B\u3067\u3059\u3002 \u6C34\u8272\u306ECST\u5074\u679D\u304C\u524D\u89D2\u306E\u30D4\u30F3\u30AF\u8272\u306E\u03B1\u904B\u52D5\u30CB\u30E5\u30FC\u30ED\u30F3\u306B\u76F4\u63A5\u30B7\u30CA\u30D7\u30B9\u3057\u3001 \u03B1\u904B\u52D5\u30CB\u30E5\u30FC\u30ED\u30F3\u306E\u8EF8\u7D22\u306F\u524D\u6839\u30FB\u672B\u68A2\u795E\u7D4C\u3092\u7D4C\u3066\u795E\u7D4C\u7B4B\u63A5\u5408\u90E8\u3078\u81F3\u308A\u307E\u3059\u3002"), selectedTracts.includes('Corticospinal tract') && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 6,
      lineHeight: 1.5
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#13BAFF'
    }
  }, "\u25CF"), " CST\u5074\u679D\u3000", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#ed70b1'
    }
  }, "\u25CF"), " \u03B1\u904B\u52D5\u30CB\u30E5\u30FC\u30ED\u30F3\u30FB\u672B\u68A2\u8EF8\u7D22\u3000", /*#__PURE__*/React.createElement("span", {
    style: {
      color: '#ffe37b'
    }
  }, "\u25CF"), " \u30B7\u30CA\u30D7\u30B9\uFF0F\u795E\u7D4C\u7B4B\u63A5\u5408\u90E8"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      opacity: .8,
      marginTop: 4
    }
  }, "T1\u65AD\u9762\u3067\u793A\u3057\u3066\u3044\u307E\u3059\u3002\u7B4B\u307E\u3067\u306E\u8DDD\u96E2\u306F\u7E2E\u5C3A\u5916\u3067\u3059\u3002 \u3053\u306E\u76F4\u63A5\u7D50\u5408\u306F\u5168\u76AE\u8CEA\u810A\u9AC4\u7DDA\u7DAD\u306B\u666E\u904D\u7684\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"), chosenMode2Level?.segment === 'T1' ? /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 7
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      color: '#dceaf6',
      marginBottom: 3
    }
  }, "\u9078\u629E\u3057\u305FCST\u30FB\u524D\u89D2\u30FB\u524D\u6839\u30FB\u672B\u68A2\u904B\u52D5\u795E\u7D4C\uFF08\u62E1\u5927\uFF09"), /*#__PURE__*/React.createElement("canvas", {
    ref: c8MagnifierRef,
    width: 320,
    height: 220,
    style: {
      width: '100%',
      maxWidth: 320,
      height: 'auto',
      display: 'block',
      borderRadius: 6,
      background: '#142032',
      border: '1px solid #506a84'
    }
  })) : null)), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 10,
      lineHeight: 1.5,
      color: '#b8c6d7',
      marginTop: 8
    }
  }, "\u5916\u5F62\u306F\u5EF6\u9AC4\u3068\u7D9A\u304F3D\u30E2\u30C7\u30EB\u3002\u5185\u90E8\u306FPAM50\u306E\u78BA\u7387\u30DE\u30C3\u30D7\u306B\u57FA\u3065\u304FC1\u301CT1\u306E\u53C2\u8003\u533A\u753B\u3067\u3001\u5916\u5F62\u306B\u5408\u308F\u305B\u3066\u63CF\u3044\u3066\u3044\u307E\u3059\u3002\u7D30\u3044\u5883\u754C\u3084\u4E2D\u5FC3\u7BA1\u306F\u6559\u80B2\u7528\u306E\u8868\u73FE\u3067\u3059\u3002 \u9AC4\u7BC0\u3068\u690E\u4F53\u9AD8\u4F4D\u306F\u7570\u306A\u308A\u3001\u73FE\u5728\u306E3D\u5916\u89B3\u3068\u306E\u53B3\u5BC6\u306A\u7A7A\u9593\u767B\u9332\u306F\u672A\u5B8C\u4E86\u3067\u3059\u3002")) : /*#__PURE__*/React.createElement(React.Fragment, null, axialJunction && /*#__PURE__*/React.createElement("p", null, "\u5EF6\u9AC4\u5C3E\u5074\u304B\u3089\u9838\u9AC4\u3078\u3001\u4E3B\u56F3\u3082\u62E1\u5927\u56F3\u3082\u305D\u308C\u305E\u308C\u540C\u3058\u500D\u7387\u30673D\u30E2\u30C7\u30EB\u306E\u5916\u5F62\u3092\u8FFD\u3044\u307E\u3059\u3002\u9838\u9AC4\u306E\u5185\u90E8\u533A\u753B\u306FPAM50\u306E\u53C2\u8003\u56F3\u3067\u3042\u308A\u3001\u500B\u4EBA\u306E\u5B9F\u6E2C\u7DDA\u7DAD\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002"), !axialJunction && axialRegion?.id === 'medulla' && /*#__PURE__*/React.createElement("p", {
    className: "atlas-m2-ref-note"
  }, "\u5C0F\u8133\u304C\u898B\u3048\u306A\u304F\u306A\u308B\u9AD8\u3055\u304B\u3089\u3001\u4E3B\u65AD\u9762\u3092\u6B8B\u3057\u3066\u540C\u3058\u9AD8\u3055\u306E\u62E1\u5927\u65AD\u9762\u3092\u81EA\u52D5\u3067\u8868\u793A\u3057\u307E\u3059\u3002\u9EC4\u7DD1\u306F\u30E2\u30C7\u30EB\u306E\u8133\u795E\u7D4C\u3001\u6DE1\u3044\u7D2B\u306F\u72EC\u7ACB\u3057\u305F\u795E\u7D4C\u6838\u3001\u9752\u306F\u9078\u629E\u3057\u305F\u76AE\u8CEA\u810A\u9AC4\u8DEF\u3067\u3059\u3002\u820C\u54BD\u795E\u7D4C\uFF08IX\uFF09\u306F\u5143\u30E2\u30C7\u30EB\u306B\u306A\u3044\u306E\u3067\u63CF\u3044\u3066\u3044\u307E\u305B\u3093\u3002\u8133\u5E79\u5185\u306E\u795E\u7D4C\u7DDA\u7DAD\u306F\u3001\u898B\u3048\u3066\u3044\u308B\u6839\u306E\u5207\u308A\u53E3\u304B\u3089\u63A8\u5B9A\u3057\u3066\u3064\u306A\u3044\u3067\u3044\u307E\u305B\u3093\u3002"), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-ref-key"
  }, [1, 2, 7, 8, 9, 10, 4, 5, 6, 11, 3, 17, 18].map(i => {
    const term = window.Mode2Reference?.labels?.[i];
    return term ? /*#__PURE__*/React.createElement("span", {
      key: i
    }, /*#__PURE__*/React.createElement("i", {
      style: {
        background: term[2]
      }
    }), i === 11 ? '脳室（側・第三・第四）' : i === 3 ? '脳脊髄液（脳室ラベル外）' : i === 17 ? 'マスク内：判別保留' : i === 18 ? 'マスク外：内容未分類' : term[0]) : null;
  })), /*#__PURE__*/React.createElement("p", {
    className: "atlas-m2-ref-note"
  }, "\u7070\u767D\u8CEA\u30FB\u767D\u8CEA\u30FB\u8133\u810A\u9AC4\u6DB2\u30FB\u8133\u5BA4\u3092\u533A\u5225\u3002\u65AD\u9762\u5185\u306B\u56F2\u307E\u308C\u3066\u898B\u3048\u308B\u53C2\u7167\u30DE\u30B9\u30AF\u5916\u306E\u7A7A\u9699\u306F\u3001\u5185\u5BB9\u3092\u6C7A\u3081\u3064\u3051\u305A\u9752\u7070\u8272\u3067\u793A\u3057\u307E\u3059\u30023D\u3068\u306F\u89E3\u5256\u5B66\u7684\u30E9\u30F3\u30C9\u30DE\u30FC\u30AF\u3067\u9AD8\u3055\u3092\u7167\u5408\u3002\u5225\u306E\u6A19\u672C\u306A\u306E\u3067\u8F2A\u90ED\u3084\u5EA7\u6A19\u306F\u4E00\u81F4\u3057\u307E\u305B\u3093\u3002"), /*#__PURE__*/React.createElement("p", {
    className: "atlas-m2-ref-note"
  }, "\u4F1D\u5C0E\u8DEF\u3092ON\u306B\u3059\u308B\u3068\u3001\u4E3B\u65AD\u9762\u306B3D\u3068\u540C\u3058\u8272\u306E\u70B9\u304C\u51FA\u307E\u3059\u3002\u70B9\u306F\u5404\u9AD8\u3055\u306E\u30E9\u30F3\u30C9\u30DE\u30FC\u30AF\u306B\u5408\u308F\u305B\u305F\u4EE3\u8868\u4F4D\u7F6E\u3067\u3059\u3002MRI\u30683D\u306F\u5225\u6A19\u672C\u306A\u306E\u3067\u3001MRI\u306E\u70B9\u306F3D\u306E\u76F4\u63A5\u6295\u5F71\u3084\u7DDA\u7DAD\u675F\u306E\u5B9F\u6E2C\u5883\u754C\u3067\u306F\u3042\u308A\u307E\u305B\u3093\u3002")))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-education"
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-m2-education-toggle",
    "aria-expanded": tractNotesOpen,
    "aria-controls": "m2-tract-education",
    disabled: !tractArticle || !tractHeading,
    onClick: () => setTractNotesOpen(!tractNotesOpen)
  }, /*#__PURE__*/React.createElement("span", null, "\u4F1D\u5C0E\u8DEF\u306E\u89E3\u8AAC"), /*#__PURE__*/React.createElement("strong", {
    style: {
      '--tract-notes-color': tractHeading?.color || '#89c4ee'
    }
  }, tractHeading?.ja || '伝導路を選択')), tractNotesOpen && tractArticle && tractHeading && /*#__PURE__*/React.createElement("section", {
    id: "m2-tract-education",
    className: "atlas-m2-education-pop",
    "aria-label": "\u4F1D\u5C0E\u8DEF\u306E\u89E3\u8AAC",
    onKeyDown: e => {
      if (e.key === 'Escape') setTractNotesOpen(false);
    }
  }, /*#__PURE__*/React.createElement("header", null, /*#__PURE__*/React.createElement("h3", null, tractHeading.ja), /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": "\u4F1D\u5C0E\u8DEF\u89E3\u8AAC\u3092\u9589\u3058\u308B",
    onClick: () => setTractNotesOpen(false)
  }, "\xD7")), /*#__PURE__*/React.createElement("div", {
    ref: tractNotesBody,
    className: "atlas-m2-education-body"
  }, /*#__PURE__*/React.createElement("div", {
    className: "m1-details atlas-m2-learning-details",
    "aria-label": "\u69CB\u9020\u306E\u89E3\u8AAC"
  }, /*#__PURE__*/React.createElement("section", {
    "aria-label": "\u795E\u7D4C\u89E3\u5256"
  }, /*#__PURE__*/React.createElement("h3", null, "\u795E\u7D4C\u89E3\u5256"), /*#__PURE__*/React.createElement("p", null, tractArticle.course)), /*#__PURE__*/React.createElement("section", {
    "aria-label": "\u6A5F\u80FD\u89E3\u5256"
  }, /*#__PURE__*/React.createElement("h3", null, "\u6A5F\u80FD\u89E3\u5256"), /*#__PURE__*/React.createElement("p", null, tractArticle.function)), /*#__PURE__*/React.createElement("section", {
    "aria-label": "\u81E8\u5E8A\u7684\u610F\u7FA9"
  }, /*#__PURE__*/React.createElement("h3", null, "\u81E8\u5E8A\u7684\u610F\u7FA9"), /*#__PURE__*/React.createElement("p", null, tractArticle.clinical))), /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-evidence-note"
  }, /*#__PURE__*/React.createElement("h3", null, "\u3053\u306E\u56F3\u3067\u78BA\u8A8D\u3067\u304D\u308B\u7BC4\u56F2"), /*#__PURE__*/React.createElement("p", null, tractArticle.caution), ['Corticospinal tract', 'Uncrossed lateral corticospinal component', 'Anterior corticospinal tract'].includes(tractHeading.id) && /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-cst-compare",
    "aria-label": "\u5EF6\u9AC4\u3067\u306E\u4EA4\u53C9\u3068\u810A\u9AC4\u3067\u306E\u4F4D\u7F6E\u306E\u6BD4\u8F03"
  }, /*#__PURE__*/React.createElement("b", null, "\u898B\u5206\u3051\u65B9\uFF1A\u5EF6\u9AC4\u3067\u306E\u4EA4\u53C9 \xD7 \u810A\u9AC4\u3067\u901A\u308B\u7D22"), /*#__PURE__*/React.createElement("span", null, "\u5916\u5074\u30FB\u4E3B\u6210\u5206\uFF1A\u4EA4\u53C9\u3059\u308B \u2192 \u5BFE\u5074\u306E\u5074\u7D22"), /*#__PURE__*/React.createElement("span", null, "\u5916\u5074\u30FB\u975E\u4EA4\u53C9\u6210\u5206\uFF1A\u4EA4\u53C9\u3057\u306A\u3044 \u2192 \u540C\u5074\u306E\u5074\u7D22\uFF08\u30D2\u30C8\u3067\u63A8\u5B9A\uFF09"), /*#__PURE__*/React.createElement("span", null, "\u524D\u76AE\u8CEA\u810A\u9AC4\u8DEF\uFF1A\u5EF6\u9AC4\u3067\u306F\u4EA4\u53C9\u3057\u306A\u3044 \u2192 \u540C\u5074\u306E\u524D\u7D22\uFF08\u4E00\u90E8\u306F\u810A\u9AC4\u5185\u3067\u4EA4\u53C9\uFF09"), /*#__PURE__*/React.createElement("p", null, tractArticle.comparison)), !window.Mode2MainRouteIds.includes(tractHeading.id) && /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, "\u8868\u793A"), " ON\u3067\u78BA\u8A8D\u6E08\u307F\u306E\u533A\u9593\u3084\u53C2\u8003\u4F4D\u7F6E\u3092\u8868\u793A\u3057\u307E\u3059\u3002", tractHeading.displayCaution || '起点から終点までを再現しているわけではありません。'), tractHeading.spatialStatus === 'notes-only' && /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, "\u8868\u793A"), " ", studyDiagram ? '走行の模式図を参照。' : 'アトラスには未描画。', tractHeading.displayCaution || '現行モデルで位置を確認できていません。'), tractHeading.id === 'Corticospinal tract' && /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, "3D\u306E\u8272"), " \u7D4C\u8DEF\u306F\u9AD8\u3055\u306B\u304B\u304B\u308F\u3089\u305A\u9752\u3067\u3059\u30023D\u5168\u4F53\u306F\u4EE3\u8868\u7D4C\u8DEF\u3067\u3001\u624B\u9818\u57DF\u3068\u306E\u63A5\u7D9A\u30FB\u6A4B\u3067\u306E\u5206\u6563\u30FB\u4EA4\u53C9\u306B\u306F\u6A21\u5F0F\u533A\u9593\u3092\u542B\u307F\u307E\u3059\u3002\u52D5\u304F\u767D\u3044\u5149\u306F\u4F1D\u5C0E\u65B9\u5411\u306E\u76EE\u5370\u3067\u3059\u3002\u53F3\u5074\u306F\u5E7E\u4F55\u3092\u7167\u5408\u3057\u305F\u5BFE\u79F0\u30E2\u30C7\u30EB\u306E\u6A21\u5F0F\u7D4C\u8DEF\u3067\u3059\u3002"), tractHeading.id === 'Corticospinal tract' && /*#__PURE__*/React.createElement("p", null, /*#__PURE__*/React.createElement("b", null, "\u898B\u6BD4\u3079\u308B"), " M1\u624B\u9818\u57DF \u2192 \u653E\u7DDA\u51A0 \u2192 \u5185\u5305\u5F8C\u811A \u2192 \u8133\u5E79\u8179\u5074 \u2192 \u5EF6\u9AC4\u9310\u4F53\u3068\u8FFD\u3044\u3001\u5C3E\u5074\u5EF6\u9AC4\u3067\u306E\u4EA4\u53C9\u306F\u6A21\u5F0F\u56F3\u3067\u78BA\u8A8D\u3057\u307E\u3059\u3002\u9838\u9AC4\u3067\u306F\u810A\u9AC4\u5074\u7D22\u3092\u4E0B\u308A\u307E\u3059\u3002T1\u3067\u306F\u300C\u810A\u9AC4\u306E\u89E3\u5256\u30FB\u4F1D\u5C0E\u8DEF\u3092\u78BA\u8A8D\u300D\u304B\u3089\u3001\u524D\u89D2\u306E\u03B1\u904B\u52D5\u30CB\u30E5\u30FC\u30ED\u30F3\u306B\u76F4\u63A5\u7D42\u6B62\u3059\u308B\u4E00\u4F8B\u3092\u91CD\u306D\u3089\u308C\u307E\u3059\u3002")), studyDiagram && /*#__PURE__*/React.createElement("details", {
    ref: tractDiagramRef,
    className: "atlas-m2-teaching-diagram"
  }, /*#__PURE__*/React.createElement("summary", null, "\u8D70\u884C\u6A21\u5F0F\u56F3\uFF08\u30A2\u30C8\u30E9\u30B9\u3068\u306F\u5225\uFF09"), /*#__PURE__*/React.createElement("div", {
    dangerouslySetInnerHTML: {
      __html: studyDiagram.svg
    }
  }), /*#__PURE__*/React.createElement("p", null, studyDiagram.detail)))))) : /*#__PURE__*/React.createElement("button", {
    type: "button",
    onClick: () => setShowAxial(true)
  }, "\u6C34\u5E73\u65AD\u9762\u3092\u8868\u793A"))), atlasMode !== 'imaging' && atlasMode !== 'pathways' && /*#__PURE__*/React.createElement(Legend, {
    groups: groups,
    layerOn: layerOn,
    onPoster: savePoster,
    posterBusy: posterBusy,
    onCopyLink: copyShareLink,
    onZoom: zoom,
    mobile: mobile,
    compact: atlasMode === 'anatomy',
    autorotate: t.autorotate && !rotationPaused,
    onToggleSpin: () => {
      if (rotationPaused) {
        setRotationPaused(false);
        setTweak('autorotate', true);
      } else setTweak('autorotate', !t.autorotate);
    },
    vrSupported: vrSupported,
    vrActive: vrActive,
    onEnterVR: enterVR,
    onExitVR: exitVR
  }), hint && consent && !mobile && atlasMode !== 'pathways' && /*#__PURE__*/React.createElement("div", {
    className: "pop",
    style: {
      position: 'absolute',
      bottom: 18,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 12,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '8px 14px',
      borderRadius: 99,
      background: 'rgba(8,11,18,0.55)',
      color: 'var(--on-stage)',
      fontSize: 12.5,
      fontWeight: 500,
      backdropFilter: 'blur(8px)',
      border: '1px solid rgba(255,255,255,0.08)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "crosshair",
    size: 14,
    style: {
      color: 'var(--on-stage-soft)'
    }
  }), "\u30C9\u30E9\u30C3\u30B0\u3067\u56DE\u8EE2\u30FB\u30B9\u30AF\u30ED\u30FC\u30EB\u3067\u62E1\u5927\u7E2E\u5C0F\u30FB\u30AF\u30EA\u30C3\u30AF\u3067\u89E3\u8AAC"), !mobile && /*#__PURE__*/React.createElement("button", {
    type: "button",
    className: "atlas-desktop-panel-toggle",
    "data-collapsed": collapsed ? 'true' : undefined,
    "data-atlas-mode": atlasMode,
    "aria-controls": "atlas-control-panel",
    "aria-expanded": !collapsed,
    "aria-label": collapsed ? '操作パネルを開く' : '操作パネルを折り畳む',
    title: collapsed ? '操作パネルを開く' : '操作パネルを折り畳む',
    onClick: () => setCollapsed(v => !v)
  }, /*#__PURE__*/React.createElement(Icon, {
    name: collapsed ? 'chevRight' : 'chevLeft',
    size: 18,
    sw: 2
  })), /*#__PURE__*/React.createElement(ControlPanel, {
    mode: mode,
    setMode: switchMode,
    atlasMode: atlasMode,
    onAtlasMode: changeAtlasMode,
    mode3Mod: mode3Mod,
    onMode3Mod: setMode3Mod,
    mode3CTWindow: mode3CTWindow,
    onMode3CTWindow: setMode3CTWindow,
    mode3Guide: mode3Guide,
    onMode3Guide: setMode3Guide,
    mode3Position: mode3Position,
    onMode3Position: setMode3Position,
    mode3Meta: mode3Meta,
    onMode3Fit: fitMode3Images,
    onMode3Reset: resetMode3,
    mode3LesionEnabled: mode3LesionEnabled,
    onMode3LesionEnabled: setMode3LesionEnabled,
    mode3LesionKind: mode3LesionKind,
    onMode3LesionKind: setMode3LesionKind,
    mode3LesionRegion: mode3LesionRegion,
    onMode3LesionRegion: setMode3LesionRegion,
    mode3LesionTime: mode3LesionTime,
    onMode3LesionTime: setMode3LesionTime,
    mode3LesionView: mode3LesionView,
    onMode3LesionView: setMode3LesionView,
    activeSystem: activeSystem,
    onStartSystem: startSystem,
    completedSet: completed,
    onOpenLesson: openLesson,
    totalCount: nodes.length,
    groups: atlasMode === 'anatomy' ? mode1Groups : groups,
    layerOn: layerOn,
    expanded: expanded,
    nodeDisplay: mode1NodeDisplay,
    onToggleLayer: toggleLayer,
    onExpand: onExpand,
    onPulseBranch: pulseMode1Branch,
    onSelect: selectNode,
    onFocus: focusNode,
    onFocusCat: focusCat,
    selectedId: selectedId,
    search: search,
    setSearch: v => {
      setSearch(v);
      if (atlasMode !== 'anatomy') setActivePreset(null);
    },
    matchedIds: matchedIds,
    matchCount: matchedIds.size,
    searchSide: searchSide,
    setSearchSide: setSearchSide,
    hemisphere: hemisphere,
    setHemisphere: setHemisphere,
    mode1Hemis: mode1Hemis,
    onCycleMode1Hemi: cycleMode1Hemi,
    fadeOpacity: mode1FadeOpacity,
    setFadeOpacity: v => {
      sceneRef.current?.mode1Motion?.();
      setMode1FadeOpacity(v);
    },
    cortexOpacity: cortexOpacity,
    setCortexOpacity: v => {
      setCortexOpacity(v);
      if (atlasMode !== 'anatomy' && activePreset !== 'pathways') setActivePreset(null);
    },
    mode1Spin: mode1Spin,
    onMode1Spin: setMode1Spin,
    onMode1Copy: copyShareLink,
    onMode1Poster: savePoster,
    mode1PosterBusy: posterBusy,
    presets: PRESETS,
    activePreset: activePreset,
    onPreset: id => applyPreset(PRESETS.find(p => p.id === id)),
    contextVisibility: contextVisibility,
    onContextVisibility: setContextPart,
    territories: window.Mode2Territories.TERRITORIES,
    selectedTerritories: selectedTerritories,
    territoryOpacity: territoryOpacity,
    onTerritoryOpacity: setTerritoryOpacity,
    territorySide: territorySide,
    onTerritorySide: setTerritorySide,
    showSelectedArteries: showSelectedArteries,
    onToggleSelectedArteries: () => setShowSelectedArteries(v => !v),
    lesionCases: window.Mode2Lesions.CASES,
    selectedLesion: selectedLesion,
    mode2Panel: mode2Panel,
    onMode2PanelChange: setMode2Panel,
    onMode2Reset: resetMode2,
    mode2Disclosures: mode2Disclosures,
    onMode2Disclosure: onMode2Disclosure,
    mode2STTVariant: mode2STTVariant,
    onMode2STTVariant: setMode2STTVariant,
    onMode2PathwayCompare: () => {
      const i = mode2SliceLevels.findIndex(x => x.id === 'mode2-pons-study');
      if (i >= 0) goMode2Level(i);
    },
    mode2SelectedCard: atlasMode === 'pathways' ? selectionCard : null,
    onMode2ContextAll: setMode2ContextAll,
    mode2ContextParts: mode2ContextParts,
    onCycleMode2ContextPart: cycleMode2ContextPart,
    mode2FadeOpacity: mode2FadeOpacity,
    onMode2FadeOpacity: setMode2FadeOpacity,
    mode2ContextHemis: mode2ContextHemis,
    onCycleMode2ContextHemi: cycleMode2ContextHemi,
    lesionShowTerritories: lesionShowTerritories,
    onToggleLesionTerritories: () => setLesionShowTerritories(v => !v),
    onSelectLesion: selectMode2Lesion,
    onSetTracts: arr => setSelectedTracts(old => [...new Set([...old, ...arr.filter(id => window.Mode2MainRouteIds.includes(id))])]),
    onToggleTerritory: id => setSelectedTerritories(old => old.includes(id) ? old.filter(x => x !== id) : [...old, id]),
    onToggleRelatedTerritory: () => setLesionShowTerritories(true),
    onClearTerritories: () => setSelectedTerritories([]),
    pathwayLabelMode: pathwayLabelMode,
    onTogglePathwayLabels: setPathwayLabelMode,
    pathways: window.Mode2Pathways.PATHWAYS,
    selectedTracts: selectedTracts,
    onInspectTract: (label, display) => {
      openTractDiagram.current = display === 'diagram';
      setTractNotesId(label);
      if (tractNotesOpen && label === tractNotesActive && tractDiagramRef.current) {
        tractDiagramRef.current.open = openTractDiagram.current;
        if (openTractDiagram.current) tractDiagramRef.current.scrollIntoView({
          block: 'nearest'
        });
      }
      setTractNotesOpen(true);
      setShowAxial(true);
    }
    // Visibility only. Navigation and route details have separate controls.
    ,
    onToggleTract: label => setSelectedTracts(old => old.includes(label) ? old.filter(x => x !== label) : [...old, label]),
    onClearTracts: () => setSelectedTracts([]),
    onSelectAllTracts: () => setSelectedTracts(window.Mode2Pathways.PATHWAYS.filter(x => x.spatialStatus !== 'notes-only' && window.Mode2MainRouteIds?.includes(x.id)).map(x => x.id)),
    onReset: reset,
    onShowAll: showAll,
    onHideAll: hideAll,
    onIsolateMatches: isolateMatches,
    canIsolate: matchedIds.size > 0,
    isolated: !!isolatedIds,
    onClearIsolate: clearIsolate,
    panelRef: atlasPanelRef,
    collapsed: collapsed,
    setCollapsed: setCollapsed,
    q: q,
    mobile: mobile
  }), !consent && /*#__PURE__*/React.createElement(ConsentBanner, {
    onAccept: acceptCookies,
    onDecline: declineCookies
  }), atlasMode !== 'pathways' && selectionCard, activeSystem && !lesson && /*#__PURE__*/React.createElement(NarrationCard, {
    sys: window.SYS.SYSTEMS.find(s => s.id === activeSystem),
    idx: sysStep,
    setIdx: setSysStep,
    playing: sysPlaying,
    setPlaying: setSysPlaying,
    onClose: closeSystem,
    onSelectNode: selectNode,
    isLesson: false,
    mobile: mobile
  }), lesson && phase === 'intro' && /*#__PURE__*/React.createElement(LessonIntro, {
    lesson: lesson,
    onBegin: beginLesson,
    onClose: closeLesson,
    mobile: mobile
  }), lesson && phase === 'playing' && /*#__PURE__*/React.createElement(NarrationCard, {
    sys: window.SYS.SYSTEMS.find(s => s.id === lessonSysId),
    idx: lessonStep,
    setIdx: setLessonStep,
    playing: lessonPlaying,
    setPlaying: setLessonPlaying,
    onClose: closeLesson,
    onSelectNode: selectNode,
    isLesson: true,
    lessonTitle: lesson.title,
    onFinish: finishStages,
    mobile: mobile
  }), lesson && phase === 'quiz' && /*#__PURE__*/React.createElement(LessonQuiz, {
    lesson: lesson,
    quiz: quizSet,
    qIdx: qIdx,
    setQIdx: setQIdx,
    answers: answers,
    setAnswers: setAnswers,
    onFinish: completeLesson,
    pickFromStage: quizPickRef,
    mobile: mobile
  }), lesson && phase === 'done' && /*#__PURE__*/React.createElement(LessonComplete, {
    lesson: lesson,
    score: quizSet.reduce((a, q, i) => a + (answers[i] === q.answer ? 1 : 0), 0),
    total: quizSet.length,
    tally: quizTally,
    bankSize: lesson.quiz ? lesson.quiz.length : 0,
    onMore: moreQuestions,
    onReplay: replayLesson,
    onClose: closeLesson,
    onShare: copyShareLink,
    mobile: mobile
  }), /*#__PURE__*/React.createElement(Toast, {
    msg: toast
  }), atlasMode === 'pathways' && mode2Panel === 'routes' && selectedTracts.includes(routeHover3D?.id) && /*#__PURE__*/React.createElement("div", {
    className: "atlas-m2-route-tip",
    role: "tooltip",
    style: {
      left: Math.min(window.innerWidth - 185, routeHover3D.x + 14),
      top: Math.min(window.innerHeight - 38, routeHover3D.y + 12),
      borderColor: routeHover3D.color
    }
  }, routeHover3D.ja), hoverNode && (atlasMode === 'anatomy' ? mode1Hover : !selNode && !(atlasMode === 'pathways' && mode2Panel === 'routes')) && /*#__PURE__*/React.createElement("div", {
    role: "tooltip",
    style: {
      position: 'absolute',
      top: atlasMode === 'anatomy' && hover.y != null ? Math.min(window.innerHeight - 40, hover.y + 14) : 16,
      left: atlasMode === 'anatomy' && hover.x != null ? Math.min(window.innerWidth - 175, hover.x + 14) : '50%',
      transform: atlasMode === 'anatomy' && hover.x != null ? 'none' : 'translateX(-50%)',
      zIndex: 48,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '7px 13px',
      borderRadius: 99,
      background: 'rgba(8,11,18,0.6)',
      color: 'var(--on-stage)',
      fontSize: 12.5,
      fontWeight: 600,
      backdropFilter: 'blur(8px)',
      border: '1px solid rgba(255,255,255,0.08)',
      pointerEvents: 'none'
    }
  }, /*#__PURE__*/React.createElement(Dot, {
    color: PAL[hoverNode.category],
    size: 8
  }), /*#__PURE__*/React.createElement("span", null, window.Mode1JP.label(hoverNode.label))), /*#__PURE__*/React.createElement(TweaksPanel, null, /*#__PURE__*/React.createElement(TweakSection, {
    label: "Appearance"
  }), /*#__PURE__*/React.createElement(TweakColor, {
    label: "Accent",
    value: t.accent,
    options: ['#3A66FF', '#12B5C9', '#7C5CFF', '#F0556B', '#1F9E63'],
    onChange: v => setTweak('accent', v)
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Stage",
    value: t.stage,
    options: ['deep blue', 'charcoal', 'clinical'],
    onChange: v => setTweak('stage', v)
  }), /*#__PURE__*/React.createElement(TweakRadio, {
    label: "Panel surface",
    value: t.surface,
    options: ['frosted', 'solid'],
    onChange: v => setTweak('surface', v)
  }), /*#__PURE__*/React.createElement(TweakSection, {
    label: "Specimen"
  }), /*#__PURE__*/React.createElement(TweakToggle, {
    label: "Idle auto-rotate",
    value: t.autorotate,
    onChange: v => setTweak('autorotate', v)
  }), /*#__PURE__*/React.createElement(TweakSlider, {
    label: "Specimen glow",
    value: t.glow,
    min: 0.8,
    max: 1.4,
    step: 0.02,
    unit: "\xD7",
    onChange: v => setTweak('glow', v)
  })));
}

/* bottom-center cookie-consent popup (gates Firebase/Google Analytics) */
function ConsentBanner({
  onAccept,
  onDecline
}) {
  return /*#__PURE__*/React.createElement("div", {
    className: "glass glass-top-hi pop",
    style: {
      position: 'absolute',
      bottom: 16,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 50,
      width: 'min(560px, calc(100vw - 32px))',
      padding: '12px 14px',
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexWrap: 'wrap'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 16,
    style: {
      color: 'var(--ink-faint)',
      flex: '0 0 auto'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      minWidth: 220,
      fontSize: 12.5,
      lineHeight: 1.45,
      color: 'var(--ink-soft)'
    }
  }, "We use Google\xA0Analytics to understand usage. Decline keeps it anonymous & cookieless."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8,
      flex: '0 0 auto'
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onDecline,
    style: {
      padding: '8px 14px',
      borderRadius: 10,
      border: '1px solid var(--hair)',
      background: 'rgba(255,255,255,0.5)',
      color: 'var(--ink-soft)',
      fontFamily: 'var(--font)',
      fontSize: 12.5,
      fontWeight: 600,
      cursor: 'pointer'
    }
  }, "Decline"), /*#__PURE__*/React.createElement("button", {
    onClick: onAccept,
    style: {
      padding: '8px 16px',
      borderRadius: 10,
      border: '1px solid transparent',
      background: 'var(--accent)',
      color: '#fff',
      fontFamily: 'var(--font)',
      fontSize: 12.5,
      fontWeight: 700,
      cursor: 'pointer'
    }
  }, "Accept")));
}

/* small toast confirmation (e.g. "Link copied") */
function Toast({
  msg
}) {
  if (!msg) return null;
  return /*#__PURE__*/React.createElement("div", {
    className: "pop",
    style: {
      position: 'absolute',
      top: 18,
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 60,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      padding: '9px 15px',
      borderRadius: 99,
      background: 'rgba(8,11,18,0.72)',
      color: 'var(--on-stage)',
      fontSize: 12.5,
      fontWeight: 600,
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.1)'
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "checkCircle",
    size: 14,
    style: {
      color: '#5fd08a'
    }
  }), " ", msg);
}

/* stage toolbar: spin toggle, share (link / poster), palette, about (mobile: zoom + about, top-right) */
function Legend({
  groups,
  layerOn,
  onPoster,
  posterBusy,
  onCopyLink,
  onZoom,
  mobile,
  compact,
  autorotate,
  onToggleSpin,
  vrSupported,
  vrActive,
  onEnterVR,
  onExitVR
}) {
  const [cred, setCred] = React.useState(false); // credits
  const [share, setShare] = React.useState(false); // share menu (link / poster)
  const pill = {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    padding: '8px 13px',
    borderRadius: 99,
    border: '1px solid var(--glass-edge)',
    color: 'var(--ink-soft)',
    fontFamily: 'var(--font)',
    fontSize: 12.5,
    fontWeight: 600,
    cursor: 'pointer'
  };
  const credLink = {
    display: 'flex',
    alignItems: 'center',
    gap: 8,
    textDecoration: 'none',
    color: 'var(--ink-soft)',
    fontSize: 12,
    fontWeight: 600,
    padding: '6px 8px',
    borderRadius: 8,
    border: '1px solid var(--hair)',
    background: 'rgba(255,255,255,0.5)'
  };
  const shareItem = {
    display: 'flex',
    alignItems: 'center',
    gap: 9,
    width: '100%',
    textAlign: 'left',
    cursor: 'pointer',
    border: 'none',
    background: 'transparent',
    color: 'var(--ink-soft)',
    fontFamily: 'var(--font)',
    fontSize: 12.5,
    fontWeight: 600,
    padding: '9px 10px',
    borderRadius: 9
  };
  const about = /*#__PURE__*/React.createElement("div", {
    className: "glass pop scroll",
    style: {
      padding: '14px 15px',
      width: 290,
      maxHeight: '70vh',
      overflowY: 'auto'
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      marginBottom: 9
    }
  }, "About"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 12px',
      fontSize: 12.5,
      lineHeight: 1.55,
      color: 'var(--ink-soft)'
    }
  }, "The ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--ink)'
    }
  }, "most detailed interactive 3D brain"), " available to date, and it's ", /*#__PURE__*/React.createElement("b", {
    style: {
      color: 'var(--ink)'
    }
  }, "constantly growing"), ". Free for everyone."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: '0 0 12px',
      fontSize: 12.5,
      lineHeight: 1.55,
      color: 'var(--ink-soft)'
    }
  }, "The ", /*#__PURE__*/React.createElement("a", {
    href: "https://www.reddit.com/r/neuro/comments/1tyfydj/the_lack_of_a_proper_brain_map_drove_me_nuts_when/",
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      color: 'var(--accent)',
      textDecoration: 'none',
      fontWeight: 600
    }
  }, "r/neuro community"), " gave it a warm welcome - that meant a lot."), /*#__PURE__*/React.createElement("div", {
    className: "eyebrow",
    style: {
      marginBottom: 9
    }
  }, "Credits"), /*#__PURE__*/React.createElement("a", {
    href: "https://github.com/itayinbarr",
    target: "_blank",
    rel: "noopener noreferrer",
    style: {
      ...credLink,
      marginBottom: 10
    }
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "github",
    size: 14
  }), " Built by Itay Inbar"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 10.5,
      lineHeight: 1.5,
      color: 'var(--ink-faint)'
    }
  }, "initial 3D anatomy from z anatomy, built on BodyParts3D / DBCLS (CC\xA0BY-SA\xA04.0). Deep nuclei, hypothalamus and white-matter tracts registered from open MRI atlases: CIT168 (Pauli\xA0et\xA0al. 2018; Tyszka\xA0&\xA0Pauli 2016), the Najdenovska\xA0et\xA0al. 2018 thalamic atlas, the Neudorfer\xA0et\xA0al. 2020 hypothalamic atlas, and HCP1065 tract templates. Approximate and educational - not for clinical use."));

  // "Try in VR (beta)" pill - only rendered when the browser reports immersive-vr
  // support (i.e. a real headset/VR browser like the Quest browser), so it never
  // shows on a plain desktop. Sits in this bottom-right (mobile: top-right) row.
  // Temporarily hide the unverified immersive feature; keep the implementation for future testing.
  const showExperimentalVR = false;
  const vrBtn = showExperimentalVR && vrSupported ? /*#__PURE__*/React.createElement("button", {
    onClick: vrActive ? onExitVR : onEnterVR,
    className: "glass",
    style: vrActive ? {
      ...pill,
      borderColor: 'var(--accent)',
      color: 'var(--accent)'
    } : pill,
    title: vrActive ? 'Exit immersive VR' : 'Enter immersive VR (beta) — walk around and pick the brain apart in your headset'
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "headset",
    size: 14
  }), " ", vrActive ? 'Exit VR' : 'VR', !vrActive && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 9,
      fontWeight: 800,
      letterSpacing: '0.05em',
      textTransform: 'uppercase',
      padding: '2px 5px',
      borderRadius: 5,
      background: 'var(--accent)',
      color: '#fff'
    }
  }, "beta")) : null;
  if (compact && !mobile) return vrBtn ? /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 16,
      bottom: 16,
      zIndex: 12
    }
  }, vrBtn) : null;
  // mobile: pinned top-right - zoom −/+ then About, with the panel opening downward
  if (mobile) {
    const zoomBtn = {
      width: 38,
      height: 38,
      display: 'grid',
      placeItems: 'center',
      borderRadius: 99,
      border: '1px solid var(--glass-edge)',
      color: 'var(--ink-soft)',
      cursor: 'pointer'
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        right: 8,
        top: 8,
        zIndex: 22,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-end',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8
      }
    }, vrBtn, /*#__PURE__*/React.createElement("button", {
      onClick: () => onZoom(-1),
      className: "glass",
      style: zoomBtn,
      title: "Zoom in"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "plus",
      size: 16
    })), /*#__PURE__*/React.createElement("button", {
      onClick: () => onZoom(1),
      className: "glass",
      style: zoomBtn,
      title: "Zoom out"
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "minus",
      size: 16
    })), !compact && /*#__PURE__*/React.createElement("button", {
      onClick: () => setCred(c => !c),
      className: "glass",
      style: pill
    }, /*#__PURE__*/React.createElement(Icon, {
      name: "info",
      size: 14
    }), " About")), !compact && cred && about);
  }
  const spinPill = autorotate ? {
    ...pill,
    borderColor: 'var(--accent)',
    color: 'var(--accent)'
  } : pill;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'absolute',
      right: 16,
      bottom: 16,
      zIndex: 12,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'flex-end',
      gap: 8
    }
  }, cred && about, share && !mobile && /*#__PURE__*/React.createElement("div", {
    className: "glass pop",
    style: {
      padding: 8,
      width: 232
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onCopyLink();
      setShare(false);
    },
    style: shareItem,
    title: "Copy a link that reopens this exact view"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "link",
    size: 15,
    style: {
      color: 'var(--ink-faint)'
    }
  }), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, "Copy link to this view")), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      onPoster();
      setShare(false);
    },
    disabled: posterBusy,
    style: {
      ...shareItem,
      opacity: posterBusy ? 0.6 : 1
    },
    title: "Download a high-definition poster (features the selected structure)"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: posterBusy ? 'reset' : 'download',
    size: 15,
    style: {
      color: 'var(--ink-faint)'
    }
  }), " ", /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1
    }
  }, posterBusy ? 'Rendering\u2026' : 'Download poster'))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 8
    }
  }, vrBtn, !mobile && /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setShare(s => !s);
      setCred(false);
    },
    className: "glass",
    style: pill,
    title: "Share this view: copy a link or download a poster"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "share",
    size: 14
  }), " Share"), /*#__PURE__*/React.createElement("button", {
    onClick: () => {
      setCred(c => !c);
      setShare(false);
    },
    className: "glass",
    style: pill,
    title: "About this project \xB7 credits & licence"
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "info",
    size: 14
  }), " About"), !mobile && /*#__PURE__*/React.createElement("button", {
    onClick: onToggleSpin,
    className: "glass",
    style: spinPill,
    title: autorotate ? 'Stop the automatic spin' : 'Resume the automatic spin'
  }, /*#__PURE__*/React.createElement(Icon, {
    name: "rotate",
    size: 14
  }), " ", autorotate ? 'Spinning' : 'Spin')));
}
// Shared startup / failure view for anatomy, pathways and CT/MRI.
function AtlasStartupStatus({title='3Dモデルを読み込み中',subtitle='Loading anatomy models',slow=false,error='',full=true}) {
  React.useEffect(()=>{
    if(!full)return;
    const root=document.getElementById('root');
    const previous=root.inert;root.inert=true;
    return ()=>{root.inert=previous;};
  },[full]);
  const view=React.createElement("div",{className:'atlas-startup'+(full?'':' atlas-startup-stage'),role:error?'alert':'status',"aria-live":"polite","aria-busy":!error},
    React.createElement("img",{src:"atlascend-brain-icon-192.png",width:64,height:64,alt:""}),
    !error&&React.createElement("span",{className:"atlas-startup-spinner","aria-hidden":"true"}),
    React.createElement("strong",null,title),React.createElement("small",null,subtitle),
    React.createElement("p",null,error?'通信状況や端末の3D表示環境を確認してください。':slow?'読み込みに時間がかかっています。もうしばらくお待ちください。':'読み込み完了までお待ちください'),
    error&&React.createElement("small",{className:"atlas-startup-detail"},error),
    (error||slow)&&React.createElement("button",{type:"button",onClick:()=>location.reload()},"再読み込み"));
  return full?ReactDOM.createPortal(view,document.body):view;
}

ReactDOM.createRoot(document.getElementById('root')).render(/*#__PURE__*/React.createElement(App, null));
