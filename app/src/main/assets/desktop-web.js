/* ============================================================================
 * FxFine Replay — Dedicated PC / Laptop Desktop Web Terminal Controller
 * Repositioning, docking, tooltips, resizable panes, PWA install, drag-and-drop,
 * and keyboard shortcuts wired directly to existing core engines (zero math changes).
 * ============================================================================ */
(function () {
  'use strict';

  const LAYOUT_STORAGE_KEY = 'fxFine_web_desktop_layout_v1';
  const MIN_RIGHT_W = 300;
  const MAX_RIGHT_W = 420;
  const DEFAULT_RIGHT_W = 344;
  const MIN_BOTTOM_H = 160;
  const MAX_BOTTOM_H = 420;
  const DEFAULT_BOTTOM_H = 244;
  const LOT_PRESETS = [0.01, 0.05, 0.1, 0.5, 1.0];
  const LEV_PRESETS = [1, 10, 20, 30, 50, 100, 150, 200, 300, 400, 500, 1000, 2000];

  const ICONS = {
    upload: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>',
    help: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
    search: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
    replay: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 19 2 12 11 5 11 19"/><polygon points="22 19 13 12 22 5 22 19"/></svg>',
    scissors: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="20" y1="4" x2="8.12" y2="15.88"/><line x1="14.47" y1="14.48" x2="20" y2="20"/><line x1="8.12" y1="8.12" x2="12" y2="12"/></svg>',
    play: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><polygon points="6 4 20 12 6 20 6 4"/></svg>',
    pause: '<svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',
    stepBack: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="5" x2="5" y2="19"/><polygon points="19 4 9 12 19 20 19 4" fill="currentColor"/></svg>',
    stepFwd: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><polygon points="5 4 15 12 5 20 5 4" fill="currentColor"/><line x1="19" y1="5" x2="19" y2="19"/></svg>',
    close: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>',
    flame: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 4.2-4 6.2-4 10.5a4 4 0 0 0 8 0c0-2.6-1.4-4.5-2.5-6.1-.3 1.4-1.2 2.2-2.2 2.4C12.2 7 12.6 4.7 12 2z"/><path d="M6 15a6 6 0 1 0 12 0"/></svg>',
    crown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h20L19 7l-4.5 5L12 4l-2.5 8L5 7l-3 11z"/></svg>',
    settings: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    install: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    panelRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
    panelBottom: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="15" x2="21" y2="15"/></svg>',
    chevDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    chevUp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    crosshair: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="12" y1="2" x2="12" y2="22"/><line x1="2" y1="12" x2="22" y2="12"/><circle cx="12" cy="12" r="3"/></svg>',
    magnet: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15V4h4v11a2 2 0 1 0 4 0V4h4v11a6 6 0 0 1-12 0z"/><line x1="6" y1="8" x2="10" y2="8"/><line x1="14" y1="8" x2="18" y2="8"/></svg>',
    trendline: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="5" cy="18" r="2.2"/><circle cx="19" cy="6" r="2.2"/><line x1="6.8" y1="16.4" x2="17.2" y2="7.6"/></svg>',
    hline: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="3" y1="12" x2="21" y2="12"/><circle cx="12" cy="12" r="2.2" fill="currentColor"/></svg>',
    hray: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><line x1="6" y1="12" x2="21" y2="12"/><circle cx="6" cy="12" r="2.3" fill="currentColor"/></svg>',
    infoline: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><line x1="4" y1="18" x2="20" y2="6"/><circle cx="4" cy="18" r="2"/><circle cx="20" cy="6" r="2"/><rect x="9" y="13" width="10" height="6" rx="1.5" stroke-width="1.6"/></svg>',
    channel: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="3" y1="15" x2="17" y2="4"/><line x1="7" y1="20" x2="21" y2="9"/><line x1="5" y1="17.5" x2="19" y2="6.5" stroke-dasharray="2.5 2.5" opacity="0.6"/></svg>',
    rect: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"><rect x="4" y="6" width="16" height="12" rx="1.5" fill="currentColor" fill-opacity="0.14"/><circle cx="4" cy="6" r="1.6" fill="currentColor"/><circle cx="20" cy="18" r="1.6" fill="currentColor"/></svg>',
    fib: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"><line x1="4" y1="5" x2="20" y2="5"/><line x1="4" y1="10" x2="20" y2="10" stroke-dasharray="3 2"/><line x1="4" y1="14.5" x2="20" y2="14.5"/><line x1="4" y1="19" x2="20" y2="19"/></svg>',
    measure: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 7 7 21 3 17 17 3 21 7z"/><line x1="14" y1="6" x2="16" y2="8"/><line x1="10.5" y1="9.5" x2="12.5" y2="11.5"/><line x1="7" y1="13" x2="9" y2="15"/></svg>',
    text: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>',
    callout: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12a8 8 0 0 1-8 8H5l2.5-3.2A8 8 0 1 1 21 12z"/><line x1="9" y1="10" x2="15" y2="10"/><line x1="9" y1="14" x2="13" y2="14"/></svg>',
    brush: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M18.4 2.6a2.1 2.1 0 0 1 3 3L11 16l-4 1 1-4Z"/><path d="M4 20c1.5 0 3-.8 3-2.5"/></svg>',
    long: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="9" fill="rgba(16,185,129,0.28)" stroke="#10B981" stroke-width="1.6"/><rect x="4" y="13" width="16" height="7" fill="rgba(239,68,68,0.28)" stroke="#EF4444" stroke-width="1.6"/><line x1="3" y1="13" x2="21" y2="13" stroke="currentColor" stroke-width="1.7"/></svg>',
    short: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="7" fill="rgba(239,68,68,0.28)" stroke="#EF4444" stroke-width="1.6"/><rect x="4" y="11" width="16" height="9" fill="rgba(16,185,129,0.28)" stroke="#10B981" stroke-width="1.6"/><line x1="3" y1="11" x2="21" y2="11" stroke="currentColor" stroke-width="1.7"/></svg>',
    eye: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9"/><path d="M9.9 4.2A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    unlock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.8"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>'
  };

  const RAIL_GROUPS = [
    [
      { action: 'crosshair', label: 'Magnetic Crosshair', kbd: 'C', icon: 'crosshair' },
      { action: 'magnet', label: 'OHLC & Wick Magnet Snap', kbd: 'M', icon: 'magnet' }
    ],
    [
      { tool: 'trendline', label: 'Trendline', kbd: 'T', icon: 'trendline' },
      { tool: 'hline', label: 'Horizontal Line', kbd: '', icon: 'hline' },
      { tool: 'hray', label: 'Horizontal Ray', kbd: 'H', icon: 'hray' },
      { tool: 'infoline', label: 'Info Line', kbd: 'I', icon: 'infoline' },
      { tool: 'channel', label: 'Parallel Channel', kbd: 'P', icon: 'channel' }
    ],
    [
      { tool: 'rect', label: 'Box / Rectangle', kbd: 'R', icon: 'rect' },
      { tool: 'fib', label: 'Fib Retracement', kbd: '', icon: 'fib' },
      { tool: 'measure', label: 'Measure Ruler', kbd: '', icon: 'measure' }
    ],
    [
      { tool: 'text', label: 'Text Note', kbd: '', icon: 'text' },
      { tool: 'callout', label: 'Callout Note', kbd: '', icon: 'callout' },
      { tool: 'brush', label: 'Brush', kbd: 'B', icon: 'brush' }
    ],
    [
      { tool: 'long', label: 'Long Position', kbd: 'L', icon: 'long' },
      { tool: 'short', label: 'Short Position', kbd: 'S', icon: 'short' }
    ],
    [
      { action: 'hideDrawings', label: 'Hide / Show Drawings', kbd: '', icon: 'eye' },
      { action: 'lockDrawings', label: 'Lock / Unlock Drawings', kbd: '', icon: 'unlock' },
      { action: 'clearDrawings', label: 'Clear All Drawings', kbd: '', icon: 'trash', danger: true }
    ]
  ];

  const state = {
    app: null,
    initialized: false,
    syncRaf: null,
    deferredInstallPrompt: null,
    layout: {
      rightWidth: DEFAULT_RIGHT_W,
      bottomHeight: DEFAULT_BOTTOM_H,
      rightCollapsed: false,
      bottomCollapsed: false,
      bottomTab: 'positions'
    },
    sigs: {
      topbar: '',
      replay: '',
      rail: '',
      risk: '',
      rightPos: '',
      bottom: '',
      tabs: ''
    },
    els: {},
    clearConfirmUntil: 0,
    dragDepth: 0
  };

  function esc(val) {
    return String(val == null ? '' : val).replace(/[&<>"']/g, (ch) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));
  }

  function clamp(num, min, max, fallback) {
    const n = Number(num);
    if (!Number.isFinite(n)) return fallback;
    return Math.max(min, Math.min(max, Math.round(n)));
  }

  function loadLayout() {
    try {
      const raw = localStorage.getItem(LAYOUT_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          state.layout.rightWidth = clamp(parsed.rightWidth, MIN_RIGHT_W, MAX_RIGHT_W, DEFAULT_RIGHT_W);
          state.layout.bottomHeight = clamp(parsed.bottomHeight, MIN_BOTTOM_H, MAX_BOTTOM_H, DEFAULT_BOTTOM_H);
          state.layout.rightCollapsed = Boolean(parsed.rightCollapsed);
          state.layout.bottomCollapsed = Boolean(parsed.bottomCollapsed);
          if (['positions', 'history', 'stats', 'dataset'].includes(parsed.bottomTab)) {
            state.layout.bottomTab = parsed.bottomTab;
          }
          return;
        }
      }
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Failed to load layout preferences:', err && err.message ? err.message : err);
    }

    // Default collapsed on very narrow preview windows so the chart viewport stays unobstructed
    if (typeof window !== 'undefined' && window.innerWidth < 960) {
      state.layout.rightCollapsed = true;
      state.layout.bottomCollapsed = true;
    }
  }

  function saveLayout() {
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(state.layout));
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Failed to persist layout preferences:', err && err.message ? err.message : err);
    }
  }

  function applyLayoutVars() {
    const root = document.documentElement;
    const appRoot = state.els.appRoot;
    if (!root || !appRoot) return;
    root.style.setProperty('--desk-right-w', `${state.layout.rightWidth}px`);
    root.style.setProperty('--desk-bottom-h', `${state.layout.bottomHeight}px`);
    appRoot.classList.toggle('desk-right-collapsed', state.layout.rightCollapsed);
    appRoot.classList.toggle('desk-bottom-collapsed', state.layout.bottomCollapsed);

    if (state.els.toggleRightBtn) {
      state.els.toggleRightBtn.classList.toggle('active', !state.layout.rightCollapsed);
      state.els.toggleRightBtn.setAttribute('aria-pressed', String(!state.layout.rightCollapsed));
    }
    if (state.els.toggleBottomBtn) {
      state.els.toggleBottomBtn.classList.toggle('active', !state.layout.bottomCollapsed);
      state.els.toggleBottomBtn.setAttribute('aria-pressed', String(!state.layout.bottomCollapsed));
    }
    if (state.els.bottomCollapseBtn) {
      state.els.bottomCollapseBtn.innerHTML = state.layout.bottomCollapsed ? ICONS.chevUp : ICONS.chevDown;
      state.els.bottomCollapseBtn.title = state.layout.bottomCollapsed ? 'Expand bottom panel' : 'Collapse bottom panel';
    }
  }

  function requestCanvasResize() {
    if (!state.app) return;
    requestAnimationFrame(() => {
      try {
        state.app.CanvasEngine?.resize?.();
        state.app.CanvasEngine?.requestRender?.();
        if (state.app.HeatmapEngine?.isOpen) {
          state.app.HeatmapEngine.resize();
        }
      } catch (err) {
        console.warn('[FxFineDesktopWeb] Canvas resize warning:', err && err.message ? err.message : err);
      }
    });
  }

  function buildShell() {
    const appRoot = document.getElementById('appRoot');
    const chartViewport = document.getElementById('chartViewport');
    if (!appRoot || !chartViewport) return false;

    // 1. Top Control Bar
    const topbar = document.createElement('header');
    topbar.className = 'desk-topbar';
    topbar.id = 'deskTopbar';
    topbar.setAttribute('role', 'banner');
    topbar.innerHTML = `
      <div class="desk-tb-left" id="deskTbLeft">
        <div class="desk-brand-wrap" id="deskBrandWrap" role="button" tabindex="0" title="FxFine Replay — Subscription & Special Tools">
          <span class="desk-brand-title">FxFine Replay</span>
        </div>
        <span class="desk-platform-pill" id="deskPlatformPill" title="Web Desktop Edition · Isolated from Android workspace">
          <span class="desk-platform-dot"></span>
          <span id="deskPlatformText">WEB</span>
        </span>
        <span class="desk-tb-sep"></span>
        <span id="deskSymbolSlot" class="desk-topbar-chart-only"></span>
        <span id="deskUploadSlot"></span>
        <button type="button" class="desk-btn desk-hide-sm" id="deskWhatIsCsvBtn" title="Open CSV format guide & 1m download instructions">
          ${ICONS.help}
          <span class="desk-hide-md">What is CSV?</span>
        </button>
      </div>

      <div class="desk-tb-center desk-topbar-chart-only" id="deskTbCenter">
        <div class="desk-tf-host" id="deskTfHost"></div>
        <span class="desk-tb-sep"></span>
        <div class="desk-replay-cluster" id="deskReplayCluster" role="toolbar" aria-label="Bar Replay Controls">
          <button type="button" class="desk-btn" id="deskRplToggleBtn" title="Toggle Bar Replay mode">
            ${ICONS.replay}
            <span>Replay</span>
          </button>
          <div class="desk-rpl-controls" id="deskRplControls">
            <button type="button" class="desk-btn icon-only" id="deskRplCutBtn" title="Set or move replay cut-off bar">${ICONS.scissors}</button>
            <button type="button" class="desk-btn cut-confirm" id="deskRplConfirmCutBtn" style="display:none;" title="Confirm cut-off bar">Cut Here</button>
            <button type="button" class="desk-btn icon-only" id="deskRplBackBtn" title="Step backward 1 candle (Left Arrow)">${ICONS.stepBack}</button>
            <button type="button" class="desk-btn icon-only" id="deskRplPlayBtn" title="Play / Pause replay (Space)">${ICONS.play}</button>
            <button type="button" class="desk-btn icon-only" id="deskRplFwdBtn" title="Step forward 1 candle (Right Arrow)">${ICONS.stepFwd}</button>
            <button type="button" class="desk-btn desk-num" id="deskRplSpeedBtn" title="Cycle replay speed">1x</button>
            <span class="desk-rpl-counter" id="deskRplCounter">0/0</span>
            <button type="button" class="desk-btn icon-only danger-soft" id="deskRplExitBtn" title="Exit replay mode">${ICONS.close}</button>
          </div>
        </div>
      </div>

      <div class="desk-tb-right" id="deskTbRight">
        <button type="button" class="desk-btn subtle desk-topbar-chart-only" id="deskHeatmapBtn" title="Toggle Estimated Liquidity Heatmap">
          ${ICONS.flame}
          <span class="desk-hide-md">Heatmap</span>
        </button>
        <button type="button" class="desk-btn premium" id="deskPremiumBtn" title="Special Tools & Premium Plans (₹99 / ₹160 / ₹999)">
          ${ICONS.crown}
          <span id="deskPremiumLabel">Premium</span>
        </button>
        <button type="button" class="desk-account-btn" id="deskAccountBtn" title="Account & Sync">
          <span class="desk-account-avatar" id="deskAccountAvatar">T</span>
          <span class="desk-account-name desk-hide-sm" id="deskAccountName">Account</span>
        </button>
        <button type="button" class="desk-btn icon-only subtle" id="deskSettingsBtn" title="Settings (Users Managed, Leverage, Theme & Heatmap)" aria-label="Settings">
          ${ICONS.settings}
        </button>
        <button type="button" class="desk-btn primary" id="deskInstallBtn" style="display:none;" title="Install FxFine Replay desktop app">
          ${ICONS.install}
          <span class="desk-hide-md">Install</span>
        </button>
        <span class="desk-tb-sep desk-topbar-chart-only"></span>
        <button type="button" class="desk-btn icon-only desk-topbar-chart-only" id="deskToggleBottomBtn" title="Toggle Bottom Panel ([)" aria-label="Toggle Bottom Panel">
          ${ICONS.panelBottom}
        </button>
        <button type="button" class="desk-btn icon-only desk-topbar-chart-only" id="deskToggleRightBtn" title="Toggle Order & Risk Dock (])" aria-label="Toggle Order & Risk Dock">
          ${ICONS.panelRight}
        </button>
      </div>
    `;

    // 2. Left Drawing Rail
    const rail = document.createElement('aside');
    rail.className = 'desk-left-rail';
    rail.id = 'deskLeftRail';
    rail.setAttribute('aria-label', 'Drawing Tools');
    const railHtml = [];
    RAIL_GROUPS.forEach((group, gIdx) => {
      if (gIdx > 0) railHtml.push('<div class="desk-rail-divider" aria-hidden="true"></div>');
      group.forEach((item) => {
        const attr = item.tool ? `data-rail-tool="${item.tool}"` : `data-rail-action="${item.action}"`;
        const cls = item.danger ? 'desk-rail-btn danger' : 'desk-rail-btn';
        railHtml.push(
          `<button type="button" class="${cls}" ${attr} data-tip="${esc(item.label)}" data-kbd="${esc(item.kbd)}" aria-label="${esc(item.label)}">${ICONS[item.icon]}</button>`
        );
      });
    });
    rail.innerHTML = railHtml.join('');

    // 3. Right Order & Risk Dock
    const rightDock = document.createElement('aside');
    rightDock.className = 'desk-right-dock';
    rightDock.id = 'deskRightDock';
    rightDock.setAttribute('aria-label', 'Order & Risk Dock');
    rightDock.innerHTML = `
      <div class="desk-resize-handle-x" id="deskResizeRight" title="Drag to resize order dock"></div>
      <div class="desk-dock-header">
        <span class="desk-dock-title">
          <span>Order &amp; Risk</span>
          <span class="desk-dock-badge" id="deskTicketSymbolBadge">XAUUSD</span>
        </span>
        <button type="button" class="desk-btn icon-only" id="deskRightCloseBtn" title="Collapse Order Dock" style="width:26px;height:26px;">${ICONS.close}</button>
      </div>
      <div class="desk-right-scroll">
        <div class="desk-card">
          <div class="desk-card-head">
            <span class="desk-card-label">Market Execution</span>
            <span class="desk-card-meta" id="deskTicketLevMeta">1:100</span>
          </div>
          <div id="deskOrderTicketHost"></div>
          <div class="desk-chip-grid" id="deskLotPresetRow" aria-label="Lot Size Presets">
            ${LOT_PRESETS.map((v) => `<button type="button" class="desk-chip" data-lot-preset="${v}">${v < 0.1 ? v.toFixed(2) : v.toFixed(v < 1 ? 2 : 1)}</button>`).join('')}
          </div>
          <div class="desk-seg-row" id="deskContractRow" aria-label="Contract Size Mode">
            <button type="button" class="desk-chip" data-contract="auto">Auto</button>
            <button type="button" class="desk-chip" data-contract="units">1x Units</button>
            <button type="button" class="desk-chip" data-contract="fx">100k FX</button>
          </div>
          <div class="desk-ticket-actions">
            <button type="button" class="desk-btn subtle" id="deskAutoSlTpBtn" style="height:28px;font-size:11px;" title="Reset SL & TP inputs to automatic defaults">Auto SL/TP</button>
            <button type="button" class="desk-btn active" id="deskStageChartBtn" style="height:28px;font-size:11px;" title="Stage preview SL/TP lines directly on chart">Stage on Chart</button>
          </div>
        </div>

        <div class="desk-card">
          <div class="desk-card-head">
            <span class="desk-card-label">Leverage &amp; Risk</span>
            <span class="desk-card-meta" id="deskRiskRrMeta">R:R --</span>
          </div>
          <div class="desk-lev-row">
            <select class="desk-select" id="deskLevSelect" aria-label="Select Leverage">
              ${LEV_PRESETS.map((v) => `<option value="${v}">1:${v}</option>`).join('')}
            </select>
            <input type="number" class="desk-input" id="deskLevInput" min="1" max="2000" step="1" value="100" aria-label="Custom Leverage" />
            <button type="button" class="desk-btn subtle" id="deskLevApplyBtn" style="height:30px;padding:0 9px;font-size:11px;">Set</button>
          </div>
          <div class="desk-risk-grid" id="deskRiskGrid">
            <div class="desk-risk-cell"><span class="desk-risk-k">Est. Margin</span><span class="desk-risk-v" id="deskEstMarginVal">$0.00</span></div>
            <div class="desk-risk-cell"><span class="desk-risk-k">Free Margin</span><span class="desk-risk-v" id="deskFreeMarginVal">$0.00</span></div>
            <div class="desk-risk-cell"><span class="desk-risk-k">Est. SL Risk</span><span class="desk-risk-v loss" id="deskEstSlVal">--</span></div>
            <div class="desk-risk-cell"><span class="desk-risk-k">Est. TP Profit</span><span class="desk-risk-v profit" id="deskEstTpVal">--</span></div>
          </div>
          <div class="desk-dual-row" id="deskDualPreviewRow">
            <span class="desk-num" style="color:var(--desk-text-muted);">Load CSV for live risk preview</span>
          </div>
        </div>

        <div class="desk-card">
          <div class="desk-card-head">
            <span class="desk-card-label">Open Positions <span class="desk-dock-badge" id="deskRightPosCount" style="margin-left:4px;">0</span></span>
            <button type="button" class="desk-mini-btn close" id="deskRightCloseAllBtn" style="display:none;margin-left:0;">Close All</button>
          </div>
          <div class="desk-pos-list" id="deskRightPosList">
            <div class="desk-empty-note">No open positions</div>
          </div>
        </div>
      </div>
    `;

    // 4. Bottom Docked Panel
    const bottomDock = document.createElement('section');
    bottomDock.className = 'desk-bottom-dock';
    bottomDock.id = 'deskBottomDock';
    bottomDock.setAttribute('aria-label', 'Terminal Workspace Panel');
    bottomDock.innerHTML = `
      <div class="desk-resize-handle-y" id="deskResizeBottom" title="Drag to resize bottom panel"></div>
      <div class="desk-bottom-bar">
        <div class="desk-tabs" role="tablist" aria-label="Workspace Tabs">
          <button type="button" class="desk-tab active" role="tab" data-desk-tab="positions" aria-selected="true">
            <span>Positions</span>
            <span class="desk-tab-count" id="deskTabCountPos">0</span>
          </button>
          <button type="button" class="desk-tab" role="tab" data-desk-tab="history" aria-selected="false">
            <span>Trade History</span>
            <span class="desk-tab-count" id="deskTabCountHist">0</span>
          </button>
          <button type="button" class="desk-tab" role="tab" data-desk-tab="stats" aria-selected="false">
            <span>Session Stats</span>
          </button>
          <button type="button" class="desk-tab" role="tab" data-desk-tab="dataset" aria-selected="false">
            <span>Dataset / CSV Manager</span>
            <span class="desk-tab-count" id="deskTabCountDs">0</span>
          </button>
        </div>
        <div class="desk-bottom-right">
          <div id="deskBottomAccountHost"></div>
          <button type="button" class="desk-btn icon-only" id="deskBottomCollapseBtn" style="width:26px;height:26px;" title="Collapse bottom panel">${ICONS.chevDown}</button>
        </div>
      </div>
      <div class="desk-bottom-body" id="deskBottomBody"></div>
    `;

    // Drop overlay inside chart viewport
    const dropOverlay = document.createElement('div');
    dropOverlay.className = 'desk-drop-overlay';
    dropOverlay.id = 'deskDropOverlay';
    dropOverlay.textContent = 'Drop CSV or ZIP archive to load dataset';
    chartViewport.appendChild(dropOverlay);

    // Tooltip portal
    const tooltip = document.createElement('div');
    tooltip.className = 'desk-tooltip-portal';
    tooltip.id = 'deskTooltipPortal';
    tooltip.setAttribute('role', 'tooltip');
    document.body.appendChild(tooltip);

    // Mount into #appRoot
    appRoot.insertBefore(topbar, appRoot.firstChild);
    appRoot.appendChild(rail);
    appRoot.appendChild(rightDock);
    appRoot.appendChild(bottomDock);

    // Relocate existing live elements (preserving IDs and attached event listeners)
    const headerLogoBtn = document.getElementById('headerLogoBtn');
    const brandWrap = topbar.querySelector('#deskBrandWrap');
    if (headerLogoBtn && brandWrap) {
      brandWrap.insertBefore(headerLogoBtn, brandWrap.firstChild);
    }

    const symbolInfoBtn = document.getElementById('symbolInfoBtn');
    const symbolSlot = topbar.querySelector('#deskSymbolSlot');
    if (symbolInfoBtn && symbolSlot) {
      symbolSlot.appendChild(symbolInfoBtn);
    }

    const headerUploadBtn = document.getElementById('headerUploadBtn');
    const uploadSlot = topbar.querySelector('#deskUploadSlot');
    if (headerUploadBtn && uploadSlot) {
      const span = headerUploadBtn.querySelector('span');
      if (span) span.textContent = 'Upload CSV';
      uploadSlot.appendChild(headerUploadBtn);
    }

    const tfCapsuleMenu = document.getElementById('tfCapsuleMenu');
    const tfHost = topbar.querySelector('#deskTfHost');
    if (tfCapsuleMenu && tfHost) {
      tfHost.appendChild(tfCapsuleMenu);
    }

    const mt5Strip = document.getElementById('mt5OneClickStrip');
    const ticketHost = rightDock.querySelector('#deskOrderTicketHost');
    if (mt5Strip && ticketHost) {
      ticketHost.appendChild(mt5Strip);
    }

    const accountBar = document.getElementById('accountBar');
    const bottomAccHost = bottomDock.querySelector('#deskBottomAccountHost');
    if (accountBar && bottomAccHost) {
      bottomAccHost.appendChild(accountBar);
    }

    const propHud = document.getElementById('propFirmHudBar');
    if (propHud) {
      chartViewport.appendChild(propHud);
    }

    // Cache element handles
    state.els = {
      appRoot,
      chartViewport,
      topbar,
      rail,
      rightDock,
      bottomDock,
      tooltip,
      brandWrap,
      platformPill: topbar.querySelector('#deskPlatformPill'),
      platformText: topbar.querySelector('#deskPlatformText'),
      whatIsCsvBtn: topbar.querySelector('#deskWhatIsCsvBtn'),
      replayCluster: topbar.querySelector('#deskReplayCluster'),
      rplToggleBtn: topbar.querySelector('#deskRplToggleBtn'),
      rplCutBtn: topbar.querySelector('#deskRplCutBtn'),
      rplConfirmCutBtn: topbar.querySelector('#deskRplConfirmCutBtn'),
      rplBackBtn: topbar.querySelector('#deskRplBackBtn'),
      rplPlayBtn: topbar.querySelector('#deskRplPlayBtn'),
      rplFwdBtn: topbar.querySelector('#deskRplFwdBtn'),
      rplSpeedBtn: topbar.querySelector('#deskRplSpeedBtn'),
      rplCounter: topbar.querySelector('#deskRplCounter'),
      rplExitBtn: topbar.querySelector('#deskRplExitBtn'),
      heatmapBtn: topbar.querySelector('#deskHeatmapBtn'),
      premiumBtn: topbar.querySelector('#deskPremiumBtn'),
      premiumLabel: topbar.querySelector('#deskPremiumLabel'),
      accountBtn: topbar.querySelector('#deskAccountBtn'),
      accountAvatar: topbar.querySelector('#deskAccountAvatar'),
      accountName: topbar.querySelector('#deskAccountName'),
      settingsBtn: topbar.querySelector('#deskSettingsBtn'),
      installBtn: topbar.querySelector('#deskInstallBtn'),
      toggleBottomBtn: topbar.querySelector('#deskToggleBottomBtn'),
      toggleRightBtn: topbar.querySelector('#deskToggleRightBtn'),
      resizeRight: rightDock.querySelector('#deskResizeRight'),
      rightCloseBtn: rightDock.querySelector('#deskRightCloseBtn'),
      ticketSymbolBadge: rightDock.querySelector('#deskTicketSymbolBadge'),
      ticketLevMeta: rightDock.querySelector('#deskTicketLevMeta'),
      lotPresetRow: rightDock.querySelector('#deskLotPresetRow'),
      contractRow: rightDock.querySelector('#deskContractRow'),
      autoSlTpBtn: rightDock.querySelector('#deskAutoSlTpBtn'),
      stageChartBtn: rightDock.querySelector('#deskStageChartBtn'),
      riskRrMeta: rightDock.querySelector('#deskRiskRrMeta'),
      levSelect: rightDock.querySelector('#deskLevSelect'),
      levInput: rightDock.querySelector('#deskLevInput'),
      levApplyBtn: rightDock.querySelector('#deskLevApplyBtn'),
      estMarginVal: rightDock.querySelector('#deskEstMarginVal'),
      freeMarginVal: rightDock.querySelector('#deskFreeMarginVal'),
      estSlVal: rightDock.querySelector('#deskEstSlVal'),
      estTpVal: rightDock.querySelector('#deskEstTpVal'),
      dualPreviewRow: rightDock.querySelector('#deskDualPreviewRow'),
      rightPosCount: rightDock.querySelector('#deskRightPosCount'),
      rightCloseAllBtn: rightDock.querySelector('#deskRightCloseAllBtn'),
      rightPosList: rightDock.querySelector('#deskRightPosList'),
      resizeBottom: bottomDock.querySelector('#deskResizeBottom'),
      bottomCollapseBtn: bottomDock.querySelector('#deskBottomCollapseBtn'),
      bottomBody: bottomDock.querySelector('#deskBottomBody'),
      tabCountPos: bottomDock.querySelector('#deskTabCountPos'),
      tabCountHist: bottomDock.querySelector('#deskTabCountHist'),
      tabCountDs: bottomDock.querySelector('#deskTabCountDs'),
      accountBar
    };

    appRoot.classList.add('desk-shell-ready');
    return true;
  }

  function bindTopbarEvents() {
    const { UIController, ReplayEngine, HeatmapEngine, SpecialToolsEngine, SubscriptionEngine, AppState } = state.app;
    const e = state.els;

    if (e.brandWrap) {
      e.brandWrap.addEventListener('click', (ev) => {
        if (ev.target && ev.target.closest('#headerLogoBtn')) return;
        const logoBtn = document.getElementById('headerLogoBtn');
        if (logoBtn) logoBtn.click();
      });
      e.brandWrap.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          const logoBtn = document.getElementById('headerLogoBtn');
          if (logoBtn) logoBtn.click();
        }
      });
    }

    if (e.whatIsCsvBtn) {
      e.whatIsCsvBtn.addEventListener('click', () => UIController.openCsvGuide());
    }

    if (e.rplToggleBtn) {
      e.rplToggleBtn.addEventListener('click', () => {
        ReplayEngine.toggle();
        scheduleSync();
      });
    }
    if (e.rplCutBtn) {
      e.rplCutBtn.addEventListener('click', () => {
        ReplayEngine.enterCutMode();
        scheduleSync();
      });
    }
    if (e.rplConfirmCutBtn) {
      e.rplConfirmCutBtn.addEventListener('click', () => {
        ReplayEngine.confirmCut();
        scheduleSync();
      });
    }
    if (e.rplBackBtn) {
      e.rplBackBtn.addEventListener('click', () => {
        ReplayEngine.stepBackward();
        scheduleSync();
      });
    }
    if (e.rplPlayBtn) {
      e.rplPlayBtn.addEventListener('click', () => {
        ReplayEngine.togglePlay();
        scheduleSync();
      });
    }
    if (e.rplFwdBtn) {
      e.rplFwdBtn.addEventListener('click', () => {
        ReplayEngine.pause();
        ReplayEngine.stepForward();
        scheduleSync();
      });
    }
    if (e.rplSpeedBtn) {
      e.rplSpeedBtn.addEventListener('click', () => {
        ReplayEngine.cycleSpeed();
        scheduleSync();
      });
    }
    if (e.rplExitBtn) {
      e.rplExitBtn.addEventListener('click', () => {
        ReplayEngine.exit();
        scheduleSync();
      });
    }

    if (e.heatmapBtn) {
      e.heatmapBtn.addEventListener('click', () => {
        if (!HeatmapEngine) return;
        if (HeatmapEngine.isOpen) {
          HeatmapEngine.close();
        } else {
          if (!AppState.rawCandles.length) {
            UIController.showToast('Import a CSV file first to open Heatmap');
            return;
          }
          HeatmapEngine.open();
        }
        scheduleSync();
      });
    }

    if (e.premiumBtn) {
      e.premiumBtn.addEventListener('click', () => {
        if (SubscriptionEngine?.isAdmin?.()) {
          SubscriptionEngine.openAdminModal();
          return;
        }
        if (SpecialToolsEngine?.openPage) {
          SpecialToolsEngine.openPage();
        } else if (SubscriptionEngine?.openUpiModal) {
          SubscriptionEngine.openUpiModal();
        }
      });
    }

    if (e.accountBtn) {
      e.accountBtn.addEventListener('click', () => UIController.openDrawer('settings'));
    }

    if (e.settingsBtn) {
      e.settingsBtn.addEventListener('click', () => UIController.openDrawer('settings'));
    }

    if (e.toggleRightBtn) {
      e.toggleRightBtn.addEventListener('click', () => toggleRightDock());
    }
    if (e.toggleBottomBtn) {
      e.toggleBottomBtn.addEventListener('click', () => toggleBottomDock());
    }
    if (e.installBtn) {
      e.installBtn.addEventListener('click', async () => {
        const promptEvt = state.deferredInstallPrompt;
        if (!promptEvt) return;
        state.deferredInstallPrompt = null;
        e.installBtn.style.display = 'none';
        try {
          await promptEvt.prompt();
          await promptEvt.userChoice;
        } catch (err) {
          console.warn('[FxFineDesktopWeb] PWA install prompt error:', err && err.message ? err.message : err);
        }
      });
    }
  }

  function bindRailEvents() {
    const { AppState, UIController, DrawingEngine, CanvasEngine, PersistenceEngine } = state.app;
    const rail = state.els.rail;
    const tip = state.els.tooltip;
    if (!rail) return;

    rail.addEventListener('click', (ev) => {
      const btn = ev.target.closest('.desk-rail-btn');
      if (!btn) return;
      const tool = btn.dataset.railTool;
      const action = btn.dataset.railAction;

      if (tool) {
        if (AppState.activeTool === tool) {
          AppState.activeTool = null;
          UIController.syncDrawingUI();
          CanvasEngine.requestRender();
        } else {
          if (AppState.settings.drawingsHidden) {
            AppState.settings.drawingsHidden = false;
            PersistenceEngine.scheduleWorkspaceSave(400);
          }
          UIController.selectTool(tool);
        }
        scheduleSync();
        return;
      }

      if (action === 'crosshair') {
        UIController.toggleCrosshairMode();
        scheduleSync();
      } else if (action === 'magnet') {
        AppState.settings.magnetMode = !AppState.settings.magnetMode;
        PersistenceEngine.scheduleWorkspaceSave(400);
        UIController.showToast(AppState.settings.magnetMode ? 'Magnet snap enabled' : 'Magnet snap disabled', 1500);
        scheduleSync();
      } else if (action === 'hideDrawings') {
        AppState.settings.drawingsHidden = !AppState.settings.drawingsHidden;
        if (AppState.settings.drawingsHidden) {
          AppState.selectedDrawingId = null;
          AppState.activeDrawingConfirm = null;
          UIController.syncDrawingUI();
        }
        CanvasEngine.requestRender();
        PersistenceEngine.scheduleWorkspaceSave(400);
        UIController.showToast(AppState.settings.drawingsHidden ? 'Drawings hidden' : 'Drawings visible', 1500);
        scheduleSync();
      } else if (action === 'lockDrawings') {
        AppState.settings.drawingsLocked = !AppState.settings.drawingsLocked;
        if (AppState.settings.drawingsLocked) {
          AppState.selectedDrawingId = null;
          AppState.activeDrawingConfirm = null;
          UIController.syncDrawingUI();
        }
        CanvasEngine.requestRender();
        PersistenceEngine.scheduleWorkspaceSave(400);
        UIController.showToast(AppState.settings.drawingsLocked ? 'All drawings locked' : 'All drawings unlocked', 1500);
        scheduleSync();
      } else if (action === 'clearDrawings') {
        if (!AppState.drawings.length) {
          UIController.showToast('No drawings to clear', 1400);
          return;
        }
        const now = Date.now();
        if (now > state.clearConfirmUntil) {
          state.clearConfirmUntil = now + 3000;
          UIController.showToast(`Click Clear again to remove all ${AppState.drawings.length} drawings`, 2800);
          return;
        }
        state.clearConfirmUntil = 0;
        DrawingEngine.clearAll();
        UIController.showToast('All drawings cleared', 1600);
        scheduleSync();
      }
    });

    if (tip) {
      rail.addEventListener('pointerover', (ev) => {
        const btn = ev.target.closest('.desk-rail-btn');
        if (!btn) return;
        const rect = btn.getBoundingClientRect();
        const label = btn.dataset.tip || '';
        const kbd = btn.dataset.kbd || '';
        tip.innerHTML = `${esc(label)}${kbd ? `<span class="desk-tooltip-kbd">${esc(kbd)}</span>` : ''}`;
        tip.style.left = `${rect.right + 10}px`;
        tip.style.top = `${rect.top + rect.height * 0.5}px`;
        tip.classList.add('visible');
      });
      rail.addEventListener('pointerout', (ev) => {
        if (!ev.relatedTarget || !rail.contains(ev.relatedTarget)) {
          tip.classList.remove('visible');
        }
      });
      rail.addEventListener('scroll', () => tip.classList.remove('visible'), { passive: true });
    }
  }

  function bindRightDockEvents() {
    const { AppState, TradingEngine, UIController, CanvasEngine } = state.app;
    const e = state.els;

    if (e.rightCloseBtn) {
      e.rightCloseBtn.addEventListener('click', () => toggleRightDock(true));
    }

    if (e.lotPresetRow) {
      e.lotPresetRow.addEventListener('click', (ev) => {
        const chip = ev.target.closest('[data-lot-preset]');
        if (!chip) return;
        const val = TradingEngine.normalizeLotSize(chip.dataset.lotPreset, 0.01, 500);
        if (!Number.isFinite(val)) return;
        AppState.trading.ticket.size = val;
        const lotInput = document.getElementById('mt5LotInput');
        if (lotInput) lotInput.value = TradingEngine.formatLotDisplay ? TradingEngine.formatLotDisplay(val, 2) : val.toFixed(2);
        TradingEngine.scheduleSaveState?.(200);
        TradingEngine.syncUI();
        CanvasEngine.requestRender();
        scheduleSync();
      });
    }

    if (e.contractRow) {
      e.contractRow.addEventListener('click', (ev) => {
        const chip = ev.target.closest('[data-contract]');
        if (!chip) return;
        const mode = chip.dataset.contract;
        if (!['auto', 'units', 'fx'].includes(mode)) return;
        AppState.trading.ticket.contractMode = mode;
        TradingEngine.scheduleSaveState?.(200);
        TradingEngine.syncUI();
        CanvasEngine.requestRender();
        scheduleSync();
      });
    }

    if (e.autoSlTpBtn) {
      e.autoSlTpBtn.addEventListener('click', () => {
        AppState.trading.ticket.slInput = '';
        AppState.trading.ticket.tpInput = '';
        if (AppState.trading.orderPreview) {
          AppState.trading.orderPreview.manualSl = false;
          AppState.trading.orderPreview.manualTp = false;
        }
        TradingEngine.scheduleSaveState?.(200);
        TradingEngine.syncPreEntryPreviewUI();
        CanvasEngine.requestRender();
        UIController.showToast('SL & TP reset to automatic defaults', 1500);
        scheduleSync();
      });
    }

    if (e.stageChartBtn) {
      e.stageChartBtn.addEventListener('click', () => {
        if (!AppState.candles.length) {
          UIController.showToast('Import a CSV file first');
          return;
        }
        AppState.trading.ticket.chartPreviewEnabled = true;
        TradingEngine._suppressAutoChartPreview = false;
        TradingEngine.stageOrderPreview(AppState.trading.ticket.previewSide || 'long', false);
        CanvasEngine.requestRender();
        scheduleSync();
      });
    }

    if (e.levSelect) {
      e.levSelect.addEventListener('change', () => {
        TradingEngine.setLeverage(e.levSelect.value);
        scheduleSync();
      });
    }
    const commitLevInput = () => {
      if (!e.levInput) return;
      const raw = String(e.levInput.value || '').trim();
      if (!raw || !Number.isFinite(Number(raw))) {
        e.levInput.value = String(TradingEngine.getActiveLeverage());
        return;
      }
      TradingEngine.setLeverage(raw);
      scheduleSync();
    };
    if (e.levApplyBtn) {
      e.levApplyBtn.addEventListener('click', commitLevInput);
    }
    if (e.levInput) {
      e.levInput.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter') {
          ev.preventDefault();
          commitLevInput();
        }
      });
      e.levInput.addEventListener('blur', () => {
        const active = TradingEngine.getActiveLeverage();
        const raw = String(e.levInput.value || '').trim();
        if (!raw || Number(raw) === active || !Number.isFinite(Number(raw))) {
          e.levInput.value = String(active);
        }
      });
    }

    if (e.rightCloseAllBtn) {
      e.rightCloseAllBtn.addEventListener('click', () => {
        TradingEngine.closeAllPositions();
        scheduleSync();
      });
    }

    if (e.rightPosList) {
      e.rightPosList.addEventListener('click', handlePositionActionClick);
    }

    // Re-sync live preview whenever user edits lot/SL/TP inputs inside relocated MT5 strip
    const ticketHost = document.getElementById('deskOrderTicketHost');
    if (ticketHost) {
      ticketHost.addEventListener('input', () => scheduleSync());
      ticketHost.addEventListener('click', () => scheduleSync());
    }
  }

  function handlePositionActionClick(ev) {
    const { TradingEngine } = state.app;
    const closeBtn = ev.target.closest('[data-desk-close-pos]');
    if (closeBtn) {
      TradingEngine.closePosition(closeBtn.dataset.deskClosePos, 'Manual');
      scheduleSync();
      return;
    }
    const sltpBtn = ev.target.closest('[data-desk-sltp-pos]');
    if (sltpBtn) {
      TradingEngine.attachDefaultSlTp(sltpBtn.dataset.deskSltpPos);
      scheduleSync();
    }
  }

  function bindBottomDockEvents() {
    const { AppState, TradingEngine, UIController } = state.app;
    const e = state.els;

    e.bottomDock.querySelectorAll('[data-desk-tab]').forEach((tabBtn) => {
      tabBtn.addEventListener('click', () => {
        const nextTab = tabBtn.dataset.deskTab;
        if (state.layout.bottomCollapsed) {
          state.layout.bottomCollapsed = false;
          state.layout.bottomTab = nextTab;
          applyLayoutVars();
          saveLayout();
          requestCanvasResize();
          state.sigs.bottom = '';
          scheduleSync();
        } else {
          setBottomTab(nextTab);
        }
      });
    });

    if (e.bottomCollapseBtn) {
      e.bottomCollapseBtn.addEventListener('click', () => toggleBottomDock());
    }

    // Clicking the docked account telemetry expands bottom dock instead of opening mobile sheet
    if (e.accountBar) {
      e.accountBar.addEventListener('click', (ev) => {
        ev.stopImmediatePropagation();
        if (state.layout.bottomCollapsed) {
          toggleBottomDock(false);
        } else {
          setBottomTab(state.layout.bottomTab === 'positions' ? 'stats' : 'positions');
        }
      }, true);
    }

    if (e.bottomBody) {
      e.bottomBody.addEventListener('click', (ev) => {
        handlePositionActionClick(ev);

        if (ev.target.closest('[data-desk-close-all]')) {
          TradingEngine.closeAllPositions();
          scheduleSync();
          return;
        }
        if (ev.target.closest('[data-desk-export-quant]')) {
          UIController.openExportQuantModal();
          return;
        }
        if (ev.target.closest('[data-desk-clear-history]')) {
          TradingEngine.clearHistory();
          state.sigs.bottom = '';
          scheduleSync();
          return;
        }
        const modeBtn = ev.target.closest('[data-desk-an-mode]');
        if (modeBtn) {
          AppState.trading.analyticsChartMode = modeBtn.dataset.deskAnMode === 'runup_drawdown' ? 'runup_drawdown' : 'cumulative';
          state.sigs.bottom = '';
          scheduleSync();
          return;
        }
        if (ev.target.closest('[data-desk-upload-csv]')) {
          document.getElementById('csvFileInput')?.click();
          return;
        }
        if (ev.target.closest('[data-desk-find-csv]')) {
          UIController.openCsvGuide({ focusFinder: true });
          return;
        }
        if (ev.target.closest('[data-desk-what-csv]')) {
          UIController.openCsvGuide();
          return;
        }
        const switchBtn = ev.target.closest('[data-desk-switch-ds]');
        if (switchBtn) {
          UIController.switchSavedDataset(switchBtn.dataset.deskSwitchDs);
          scheduleSync();
        }
      });
    }
  }

  function bindResizers() {
    const { appRoot, resizeRight, resizeBottom } = state.els;
    if (resizeRight) {
      resizeRight.addEventListener('pointerdown', (ev) => {
        ev.preventDefault();
        const startX = ev.clientX;
        const startW = state.layout.rightWidth;
        resizeRight.classList.add('dragging');
        appRoot.classList.add('desk-resizing');

        const onMove = (me) => {
          const delta = startX - me.clientX;
          state.layout.rightWidth = clamp(startW + delta, MIN_RIGHT_W, MAX_RIGHT_W, DEFAULT_RIGHT_W);
          document.documentElement.style.setProperty('--desk-right-w', `${state.layout.rightWidth}px`);
          requestCanvasResize();
        };
        const onUp = () => {
          resizeRight.classList.remove('dragging');
          appRoot.classList.remove('desk-resizing');
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          saveLayout();
          requestCanvasResize();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }

    if (resizeBottom) {
      resizeBottom.addEventListener('pointerdown', (ev) => {
        ev.preventDefault();
        if (state.layout.bottomCollapsed) return;
        const startY = ev.clientY;
        const startH = state.layout.bottomHeight;
        resizeBottom.classList.add('dragging');
        appRoot.classList.add('desk-resizing');

        const onMove = (me) => {
          const delta = startY - me.clientY;
          state.layout.bottomHeight = clamp(startH + delta, MIN_BOTTOM_H, MAX_BOTTOM_H, DEFAULT_BOTTOM_H);
          document.documentElement.style.setProperty('--desk-bottom-h', `${state.layout.bottomHeight}px`);
          requestCanvasResize();
        };
        const onUp = () => {
          resizeBottom.classList.remove('dragging');
          appRoot.classList.remove('desk-resizing');
          window.removeEventListener('pointermove', onMove);
          window.removeEventListener('pointerup', onUp);
          saveLayout();
          state.sigs.bottom = '';
          scheduleSync();
          requestCanvasResize();
        };
        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
      });
    }
  }

  function bindDragDropAndCursor() {
    const { UIController } = state.app;
    const vp = state.els.chartViewport;
    if (!vp) return;

    const hasFiles = (ev) => {
      const types = ev.dataTransfer && ev.dataTransfer.types;
      if (!types) return false;
      return Array.from(types).includes('Files');
    };

    vp.addEventListener('dragenter', (ev) => {
      if (!hasFiles(ev)) return;
      ev.preventDefault();
      state.dragDepth += 1;
      vp.classList.add('desk-drop-active');
    });
    vp.addEventListener('dragover', (ev) => {
      if (!hasFiles(ev)) return;
      ev.preventDefault();
      ev.dataTransfer.dropEffect = 'copy';
    });
    vp.addEventListener('dragleave', (ev) => {
      if (!hasFiles(ev)) return;
      state.dragDepth = Math.max(0, state.dragDepth - 1);
      if (state.dragDepth === 0) vp.classList.remove('desk-drop-active');
    });
    vp.addEventListener('drop', (ev) => {
      if (!hasFiles(ev)) return;
      ev.preventDefault();
      state.dragDepth = 0;
      vp.classList.remove('desk-drop-active');
      const file = ev.dataTransfer && ev.dataTransfer.files && ev.dataTransfer.files[0];
      if (file && UIController?.loadCSVFile) {
        UIController.loadCSVFile(file);
      }
    });

    const canvas = document.getElementById('chartCanvas');
    if (canvas) {
      canvas.addEventListener('mousedown', (ev) => {
        if (ev.button === 0 && !state.app.AppState.activeTool) {
          vp.classList.add('desk-panning');
        }
      });
      window.addEventListener('mouseup', () => {
        vp.classList.remove('desk-panning');
      });
    }
  }

  function isEditableTarget(el) {
    if (!el || !(el instanceof Element)) return false;
    const tag = el.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
    if (el.isContentEditable) return true;
    return false;
  }

  function isAnyBlockingModalOpen() {
    const appRoot = state.els.appRoot;
    if (appRoot && appRoot.classList.contains('auth-locked')) return true;
    const ids = [
      'drawerBackdrop',
      'colorPaletteBackdrop',
      'exportModalBackdrop',
      'textAnnotModalBackdrop',
      'upiPayModalBackdrop',
      'adminPremiumModalBackdrop',
      'stLiveDrawerBackdrop',
      'blindReadyModalBackdrop',
      'propFirmResultBackdrop',
      'csvGuidePage',
      'specialToolsPage',
      'propFirmSetupPage',
      'heatmapPage'
    ];
    return ids.some((id) => {
      const el = document.getElementById(id);
      return el && (el.classList.contains('open') || el.classList.contains('visible') || el.classList.contains('active'));
    });
  }

  function handleEscapeKey() {
    const {
      AppState,
      UIController,
      DrawingEngine,
      CanvasEngine,
      SpecialToolsEngine,
      SubscriptionEngine,
      SpecialToolsLiveEngine,
      BlindChartEngine,
      PropFirmEngine,
      HeatmapEngine
    } = state.app;

    const isOpen = (id) => {
      const el = document.getElementById(id);
      return !!(el && (el.classList.contains('open') || el.classList.contains('visible') || el.classList.contains('active')));
    };

    if (isOpen('colorPaletteBackdrop') && UIController.closeColorPalette) { UIController.closeColorPalette(); return; }
    if (isOpen('textAnnotModalBackdrop')) {
      if (DrawingEngine && typeof DrawingEngine.closeTextAnnotModal === 'function') {
        DrawingEngine.closeTextAnnotModal();
      } else {
        const cancelBtn = document.getElementById('textAnnotCancelBtn');
        if (cancelBtn) cancelBtn.click();
        else {
          const el = document.getElementById('textAnnotModalBackdrop');
          if (el) el.classList.remove('open');
        }
      }
      return;
    }
    if (isOpen('exportModalBackdrop') && UIController.closeExportQuantModal) { UIController.closeExportQuantModal(); return; }
    if (isOpen('upiPayModalBackdrop') && SubscriptionEngine.closeUpiModal) { SubscriptionEngine.closeUpiModal(); return; }
    if (isOpen('adminPremiumModalBackdrop') && SubscriptionEngine.closeAdminModal) { SubscriptionEngine.closeAdminModal(); return; }
    if (isOpen('stLiveDrawerBackdrop') && SpecialToolsLiveEngine.closeDrawer) { SpecialToolsLiveEngine.closeDrawer(); return; }
    if (isOpen('blindReadyModalBackdrop') && BlindChartEngine.closeReadyModal) { BlindChartEngine.closeReadyModal(); return; }
    if (isOpen('propFirmResultBackdrop') && PropFirmEngine.closeResultModal) { PropFirmEngine.closeResultModal(); return; }
    if (isOpen('propFirmSetupPage') && PropFirmEngine.closeSetupPage) { PropFirmEngine.closeSetupPage(); return; }
    if (isOpen('csvGuidePage') && UIController.closeCsvGuide) { UIController.closeCsvGuide(); return; }
    if (isOpen('specialToolsPage') && SpecialToolsEngine.closePage) { SpecialToolsEngine.closePage(); return; }
    if (isOpen('heatmapPage') && HeatmapEngine.close) { HeatmapEngine.close(); scheduleSync(); return; }
    if (isOpen('drawerBackdrop') && UIController.closeDrawer) { UIController.closeDrawer(); return; }

    if (AppState.activeTool) {
      AppState.activeTool = null;
      UIController.syncDrawingUI();
      CanvasEngine.requestRender();
      scheduleSync();
      return;
    }
    if (AppState.selectedDrawingId) {
      AppState.selectedDrawingId = null;
      AppState.activeDrawingConfirm = null;
      UIController.syncDrawingUI();
      CanvasEngine.requestRender();
      scheduleSync();
    }
  }

  function bindKeyboardShortcuts() {
    document.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') {
        handleEscapeKey();
        return;
      }
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      if (isEditableTarget(ev.target)) return;
      if (isAnyBlockingModalOpen()) return;

      const { AppState, UIController, ReplayEngine, DrawingEngine, CanvasEngine, PersistenceEngine } = state.app;
      const hasData = AppState.candles.length > 0;
      const key = ev.key.toLowerCase();

      if (key === ' ') {
        if (AppState.replay.active) {
          ev.preventDefault();
          ReplayEngine.togglePlay();
          scheduleSync();
        }
        return;
      }
      if (ev.key === 'ArrowRight' && AppState.replay.active) {
        ev.preventDefault();
        ReplayEngine.pause();
        ReplayEngine.stepForward();
        scheduleSync();
        return;
      }
      if (ev.key === 'ArrowLeft' && AppState.replay.active) {
        ev.preventDefault();
        ReplayEngine.stepBackward();
        scheduleSync();
        return;
      }
      if ((ev.key === 'Delete' || ev.key === 'Backspace') && AppState.selectedDrawingId) {
        ev.preventDefault();
        DrawingEngine.deleteSelected();
        scheduleSync();
        return;
      }
      if (key === ']') {
        ev.preventDefault();
        toggleRightDock();
        return;
      }
      if (key === '[') {
        ev.preventDefault();
        toggleBottomDock();
        return;
      }
      if (!hasData) return;

      const tfKeys = { '1': '1m', '2': '5m', '3': '15m', '4': '1H', '5': '4H', '6': '1D' };
      if (tfKeys[key]) {
        ev.preventDefault();
        UIController.switchTimeframe(tfKeys[key]);
        scheduleSync();
        return;
      }

      const toolKeys = {
        t: 'trendline',
        h: 'hray',
        r: 'rect',
        l: 'long',
        s: 'short',
        p: 'channel',
        i: 'infoline',
        b: 'brush'
      };
      if (toolKeys[key]) {
        ev.preventDefault();
        const next = toolKeys[key];
        if (AppState.activeTool === next) {
          AppState.activeTool = null;
          UIController.syncDrawingUI();
          CanvasEngine.requestRender();
        } else {
          UIController.selectTool(next);
        }
        scheduleSync();
        return;
      }

      if (key === 'c') {
        ev.preventDefault();
        UIController.toggleCrosshairMode();
        scheduleSync();
      } else if (key === 'm') {
        ev.preventDefault();
        AppState.settings.magnetMode = !AppState.settings.magnetMode;
        PersistenceEngine.scheduleWorkspaceSave(400);
        UIController.showToast(AppState.settings.magnetMode ? 'Magnet snap enabled' : 'Magnet snap disabled', 1400);
        scheduleSync();
      } else if (key === 'f') {
        ev.preventDefault();
        UIController.resetViewToLatest();
        CanvasEngine.requestRender();
      }
    });
  }

  function bindObserversAndPwa() {
    window.addEventListener('beforeinstallprompt', (ev) => {
      ev.preventDefault();
      state.deferredInstallPrompt = ev;
      if (state.els.installBtn) state.els.installBtn.style.display = 'inline-flex';
    });
    window.addEventListener('appinstalled', () => {
      state.deferredInstallPrompt = null;
      if (state.els.installBtn) state.els.installBtn.style.display = 'none';
      state.app.UIController?.showToast?.('FxFine Replay installed as desktop app', 2200, 'success');
    });

    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      const proto = typeof location !== 'undefined' ? location.protocol : '';
      const host = typeof location !== 'undefined' ? location.hostname : '';
      const canRegister = proto === 'https:' || (proto === 'http:' && (host === 'localhost' || host === '127.0.0.1'));
      if (canRegister) {
        navigator.serviceWorker.register('./sw.js').catch((err) => {
          console.warn('[FxFineDesktopWeb] Service worker registration skipped:', err && err.message ? err.message : err);
        });
      }
    }

    window.addEventListener('online', () => scheduleSync());
    window.addEventListener('offline', () => scheduleSync());
    window.addEventListener('resize', () => requestCanvasResize(), { passive: true });

    if (typeof MutationObserver !== 'undefined') {
      const appRoot = state.els.appRoot;
      if (appRoot) {
        new MutationObserver(() => {
          state.sigs.bottom = '';
          scheduleSync();
          requestCanvasResize();
        }).observe(appRoot, { attributes: true, attributeFilter: ['class'] });
      }
      const hmPage = document.getElementById('heatmapPage');
      if (hmPage) {
        new MutationObserver(() => scheduleSync()).observe(hmPage, { attributes: true, attributeFilter: ['class'] });
      }
      new MutationObserver(() => {
        state.sigs.bottom = '';
        scheduleSync();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }
  }

  function syncTopbar() {
    const { AppState, SubscriptionEngine, HeatmapEngine } = state.app;
    const e = state.els;
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const syncStatus = AppState.auth?.syncStatus || 'idle';
    const isAdmin = !!SubscriptionEngine?.isAdmin?.();
    const hasPro = !!SubscriptionEngine?.hasPremiumAccess?.();
    const accessType = SubscriptionEngine?.getAccessType ? SubscriptionEngine.getAccessType() : 'none';
    const pending = (!hasPro && !isAdmin && SubscriptionEngine?.getLatestPendingRequestForUser)
      ? !!SubscriptionEngine.getLatestPendingRequestForUser()
      : false;
    const hmOpen = !!HeatmapEngine?.isOpen;
    const userName = String(AppState.auth?.name || AppState.auth?.email || 'Account').trim();
    const sig = `${offline}|${syncStatus}|${isAdmin}|${hasPro}|${accessType}|${pending}|${hmOpen}|${userName}`;
    if (sig === state.sigs.topbar) return;
    state.sigs.topbar = sig;

    if (e.platformPill && e.platformText) {
      e.platformPill.classList.toggle('offline', offline);
      e.platformPill.classList.toggle('local-only', !offline && syncStatus === 'local_only');
      if (offline) {
        e.platformText.textContent = 'WEB · OFFLINE';
        e.platformPill.title = 'Offline — changes saved in local browser Web storage';
      } else if (syncStatus === 'local_only') {
        e.platformText.textContent = 'WEB · LOCAL';
        e.platformPill.title = AppState.auth?.lastSyncError || 'Run supabase/schema.sql to enable isolated Web cloud sync';
      } else {
        e.platformText.textContent = 'WEB';
        e.platformPill.title = 'Connected to shared Supabase backend · Isolated Web workspace';
      }
    }

    if (e.heatmapBtn) {
      e.heatmapBtn.classList.toggle('active', hmOpen);
    }

    if (e.premiumBtn && e.premiumLabel) {
      e.premiumBtn.classList.toggle('is-active-pro', hasPro && !isAdmin);
      if (isAdmin) e.premiumLabel.textContent = 'Users Hub';
      else if (hasPro) e.premiumLabel.textContent = accessType === 'trial' ? 'Trial Active' : 'Pro Active';
      else if (pending) e.premiumLabel.textContent = 'Verifying';
      else e.premiumLabel.textContent = 'Premium · ₹99';
    }

    if (e.accountAvatar && e.accountName) {
      e.accountAvatar.textContent = (userName[0] || 'T').toUpperCase();
      e.accountName.textContent = userName;
    }
  }

  function syncReplay() {
    const { AppState } = state.app;
    const rpl = AppState.replay;
    const e = state.els;
    const total = Array.isArray(AppState.fullCandles) ? AppState.fullCandles.length : 0;
    const cur = rpl.awaitingCut ? ((rpl.hoverCutIdx || 0) + 1) : ((rpl.cutoffIdx || 0) + 1);
    const sig = `${rpl.active}|${rpl.awaitingCut}|${rpl.playing}|${rpl.speed}|${cur}|${total}`;
    if (sig === state.sigs.replay) return;
    state.sigs.replay = sig;

    if (e.replayCluster) e.replayCluster.classList.toggle('active', !!rpl.active);
    if (e.rplToggleBtn) e.rplToggleBtn.classList.toggle('active', !!rpl.active);
    if (e.rplCutBtn) e.rplCutBtn.classList.toggle('active', !!rpl.awaitingCut);
    if (e.rplConfirmCutBtn) e.rplConfirmCutBtn.style.display = rpl.awaitingCut ? 'inline-flex' : 'none';
    if (e.rplPlayBtn) {
      e.rplPlayBtn.innerHTML = rpl.playing ? ICONS.pause : ICONS.play;
      e.rplPlayBtn.classList.toggle('primary', !!rpl.playing);
      e.rplPlayBtn.title = rpl.playing ? 'Pause replay (Space)' : 'Play replay (Space)';
    }
    if (e.rplSpeedBtn) e.rplSpeedBtn.textContent = `${rpl.speed}x`;
    if (e.rplCounter) e.rplCounter.textContent = `${cur}/${total}`;
  }

  function syncRail() {
    const { AppState } = state.app;
    const rail = state.els.rail;
    if (!rail) return;
    const sig = `${AppState.activeTool || ''}|${!!AppState.crosshairMode}|${!!AppState.settings.magnetMode}|${!!AppState.settings.drawingsHidden}|${!!AppState.settings.drawingsLocked}`;
    if (sig === state.sigs.rail) return;
    state.sigs.rail = sig;

    rail.querySelectorAll('[data-rail-tool]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.railTool === AppState.activeTool);
    });
    const xh = rail.querySelector('[data-rail-action="crosshair"]');
    if (xh) xh.classList.toggle('active', !!AppState.crosshairMode);
    const mag = rail.querySelector('[data-rail-action="magnet"]');
    if (mag) mag.classList.toggle('active', !!AppState.settings.magnetMode);
    const hideBtn = rail.querySelector('[data-rail-action="hideDrawings"]');
    if (hideBtn) {
      hideBtn.classList.toggle('warn-active', !!AppState.settings.drawingsHidden);
      hideBtn.innerHTML = AppState.settings.drawingsHidden ? ICONS.eyeOff : ICONS.eye;
      hideBtn.dataset.tip = AppState.settings.drawingsHidden ? 'Show All Drawings' : 'Hide All Drawings';
    }
    const lockBtn = rail.querySelector('[data-rail-action="lockDrawings"]');
    if (lockBtn) {
      lockBtn.classList.toggle('warn-active', !!AppState.settings.drawingsLocked);
      lockBtn.innerHTML = AppState.settings.drawingsLocked ? ICONS.lock : ICONS.unlock;
      lockBtn.dataset.tip = AppState.settings.drawingsLocked ? 'Unlock All Drawings' : 'Lock All Drawings';
    }
  }

  function fmtPx(price) {
    if (price === null || price === undefined || !Number.isFinite(Number(price))) return '--';
    return state.app.CanvasEngine?.formatDisplayPrice
      ? state.app.CanvasEngine.formatDisplayPrice(Number(price))
      : Number(price).toFixed(2);
  }

  function syncRightDock() {
    const { AppState, TradingEngine } = state.app;
    const e = state.els;
    const tkt = AppState.trading.ticket;
    const lev = Math.round(TradingEngine.getActiveLeverage());
    const bar = TradingEngine.getCurrentMarketBar();
    const px = bar && Number.isFinite(Number(bar.close)) ? Number(bar.close) : NaN;
    const size = TradingEngine.normalizeLotSize(tkt.size, 0.001, 500);
    const effSize = Number.isFinite(size) ? size : 0.3;
    const metrics = TradingEngine.getAccountMetrics();
    const previewSide = TradingEngine.normalizeSide(tkt.previewSide || 'long');
    const activePrev = TradingEngine.computePreEntryPreview(previewSide);
    const longPrev = TradingEngine.computePreEntryPreview('long');
    const shortPrev = TradingEngine.computePreEntryPreview('short');
    const estMargin = (Number.isFinite(px) && px > 0)
      ? TradingEngine.calculateRequiredMargin(effSize, px, TradingEngine.resolveContractSize(px, AppState.symbol), AppState.symbol, lev)
      : 0;

    const riskSig = [
      AppState.symbol,
      lev,
      effSize,
      tkt.contractMode,
      previewSide,
      Number.isFinite(px) ? px.toFixed(6) : 'na',
      estMargin.toFixed(2),
      metrics.freeMargin.toFixed(2),
      activePrev ? `${activePrev.slPrice}|${activePrev.tpPrice}|${activePrev.rr.toFixed(2)}|${activePrev.invalidReason}` : 'none'
    ].join('|');

    if (riskSig !== state.sigs.risk) {
      state.sigs.risk = riskSig;
      if (e.ticketSymbolBadge) e.ticketSymbolBadge.textContent = AppState.symbol || 'CSV';
      if (e.ticketLevMeta) e.ticketLevMeta.textContent = `1:${lev}`;

      if (e.lotPresetRow) {
        e.lotPresetRow.querySelectorAll('[data-lot-preset]').forEach((btn) => {
          btn.classList.toggle('active', Math.abs(Number(btn.dataset.lotPreset) - effSize) < 0.0005);
        });
      }
      if (e.contractRow) {
        const curMode = tkt.contractMode === 'units' || tkt.contractMode === 'fx' ? tkt.contractMode : 'auto';
        e.contractRow.querySelectorAll('[data-contract]').forEach((btn) => {
          btn.classList.toggle('active', btn.dataset.contract === curMode);
        });
      }
      if (e.levSelect) {
        const valStr = String(lev);
        if (!Array.from(e.levSelect.options).some((o) => o.value === valStr)) {
          const opt = document.createElement('option');
          opt.value = valStr;
          opt.textContent = `1:${lev}`;
          e.levSelect.appendChild(opt);
        }
        e.levSelect.value = valStr;
      }
      if (e.levInput && document.activeElement !== e.levInput) {
        e.levInput.value = String(lev);
      }

      if (e.estMarginVal) e.estMarginVal.textContent = TradingEngine.formatCurrency(estMargin);
      if (e.freeMarginVal) e.freeMarginVal.textContent = TradingEngine.formatCurrency(metrics.freeMargin);

      if (activePrev && !activePrev.invalidReason) {
        if (e.estSlVal) e.estSlVal.textContent = activePrev.slPnl !== null ? TradingEngine.formatCurrency(activePrev.slPnl, true) : '--';
        if (e.estTpVal) e.estTpVal.textContent = activePrev.tpPnl !== null ? TradingEngine.formatCurrency(activePrev.tpPnl, true) : '--';
        if (e.riskRrMeta) e.riskRrMeta.textContent = activePrev.rr > 0 ? `R:R 1:${activePrev.rr.toFixed(2)}` : 'R:R --';
      } else {
        if (e.estSlVal) e.estSlVal.textContent = activePrev?.invalidReason ? 'Invalid' : '--';
        if (e.estTpVal) e.estTpVal.textContent = '--';
        if (e.riskRrMeta) e.riskRrMeta.textContent = activePrev?.invalidReason || 'R:R --';
      }

      if (e.dualPreviewRow) {
        if (longPrev && shortPrev) {
          e.dualPreviewRow.innerHTML = `
            <span class="desk-num" style="color:#34D399;">B: SL ${fmtPx(longPrev.slPrice)} / TP ${fmtPx(longPrev.tpPrice)}</span>
            <span class="desk-num" style="color:#F87171;">S: SL ${fmtPx(shortPrev.slPrice)} / TP ${fmtPx(shortPrev.tpPrice)}</span>
          `;
        } else {
          e.dualPreviewRow.innerHTML = `<span class="desk-num" style="color:var(--desk-text-dim);">Load CSV for live risk preview</span>`;
        }
      }
    }

    // Open positions compact list
    const openPos = AppState.trading.openPositions || [];
    const posSig = openPos.map((p) => {
      const st = TradingEngine.getPositionStats(p, bar);
      return `${p.id}|${p.slPrice}|${p.tpPrice}|${Number(st.floatingPnL || 0).toFixed(2)}|${Number(p.marginUsed || 0).toFixed(2)}`;
    }).join(';');

    if (posSig !== state.sigs.rightPos) {
      state.sigs.rightPos = posSig;
      if (e.rightPosCount) e.rightPosCount.textContent = String(openPos.length);
      if (e.rightCloseAllBtn) e.rightCloseAllBtn.style.display = openPos.length > 0 ? 'inline-flex' : 'none';
      if (e.rightPosList) {
        if (!openPos.length) {
          e.rightPosList.innerHTML = '<div class="desk-empty-note">No open positions</div>';
        } else {
          e.rightPosList.innerHTML = openPos.map((p) => {
            const st = TradingEngine.getPositionStats(p, bar);
            const pnl = Number(st.floatingPnL || 0);
            const sl = TradingEngine.getEffectiveLevel(p, 'slPrice');
            const tp = TradingEngine.getEffectiveLevel(p, 'tpPrice');
            const isLong = p.side !== 'short';
            return `
              <div class="desk-pos-item">
                <div class="desk-pos-top">
                  <span class="desk-pos-id">
                    <span class="desk-side-tag ${isLong ? 'long' : 'short'}">${isLong ? 'BUY' : 'SELL'}</span>
                    <span>${esc(p.symbol || AppState.symbol)}</span>
                    <span class="desk-num" style="color:var(--desk-text-muted);font-weight:600;">${Number(p.size || 0).toFixed(2)}</span>
                  </span>
                  <span class="desk-pos-pnl ${pnl >= 0 ? 'profit' : 'loss'}">${TradingEngine.formatCurrency(pnl, true)}</span>
                </div>
                <div class="desk-pos-meta">
                  <span>In ${fmtPx(p.entryPrice)}</span>
                  <span>SL ${fmtPx(sl)}</span>
                  <span>TP ${fmtPx(tp)}</span>
                </div>
                <div class="desk-pos-actions">
                  ${(sl === null || tp === null) ? `<button type="button" class="desk-mini-btn" data-desk-sltp-pos="${esc(p.id)}">+ SL/TP</button>` : ''}
                  <button type="button" class="desk-mini-btn close" data-desk-close-pos="${esc(p.id)}">Close</button>
                </div>
              </div>
            `;
          }).join('');
        }
      }
    }
  }

  function formatUtcShort(sec) {
    const n = Number(sec);
    if (!Number.isFinite(n) || n <= 0) return '--';
    return new Date(n * 1000).toISOString().slice(0, 16).replace('T', ' ');
  }

  function renderBottomPositions(openPos, bar, metrics) {
    const { AppState, TradingEngine } = state.app;
    const toolbar = `
      <div class="desk-pane-toolbar">
        <div class="desk-pane-summary">
          <span>Open: <strong>${openPos.length}</strong></span>
          <span>Used Margin: <strong>${TradingEngine.formatCurrency(metrics.usedMargin)}</strong></span>
          <span>Floating PnL: <strong class="${metrics.floatingPnL >= 0 ? 'profit-text' : 'loss-text'}">${TradingEngine.formatCurrency(metrics.floatingPnL, true)}</strong></span>
        </div>
        ${openPos.length ? `<button type="button" class="desk-mini-btn close" data-desk-close-all style="margin-left:0;">Close All (${openPos.length})</button>` : ''}
      </div>
    `;
    if (!openPos.length) {
      return `${toolbar}<div class="desk-empty-note">No active positions. Use the right Order &amp; Risk dock to place a BUY or SELL market order.</div>`;
    }
    const rows = openPos.map((p) => {
      const st = TradingEngine.getPositionStats(p, bar);
      const pnl = Number(st.floatingPnL || 0);
      const sl = TradingEngine.getEffectiveLevel(p, 'slPrice');
      const tp = TradingEngine.getEffectiveLevel(p, 'tpPrice');
      const isLong = p.side !== 'short';
      return `
        <tr>
          <td><strong>${esc(p.symbol || AppState.symbol)}</strong></td>
          <td><span class="desk-side-tag ${isLong ? 'long' : 'short'}">${isLong ? 'BUY' : 'SELL'}</span></td>
          <td class="num">${Number(p.size || 0).toFixed(2)}</td>
          <td class="num">${fmtPx(p.entryPrice)}</td>
          <td class="num">${fmtPx(st.currentPrice)}</td>
          <td class="num">${fmtPx(sl)}</td>
          <td class="num">${fmtPx(tp)}</td>
          <td class="num">${TradingEngine.formatCurrency(Number(p.marginUsed || 0))}</td>
          <td class="num" style="color:var(--desk-text-muted);">${TradingEngine.formatCurrency(st.wickLowPnL, true)} / ${TradingEngine.formatCurrency(st.wickHighPnL, true)}</td>
          <td class="num"><strong class="${pnl >= 0 ? 'profit-text' : 'loss-text'}">${TradingEngine.formatCurrency(pnl, true)}</strong></td>
          <td class="num">
            ${(sl === null || tp === null) ? `<button type="button" class="desk-mini-btn" data-desk-sltp-pos="${esc(p.id)}" style="margin-right:4px;">+SL/TP</button>` : ''}
            <button type="button" class="desk-mini-btn close" data-desk-close-pos="${esc(p.id)}" style="margin-left:0;">Close</button>
          </td>
        </tr>
      `;
    }).join('');
    return `
      ${toolbar}
      <div class="desk-table-wrap">
        <table class="desk-table">
          <thead>
            <tr>
              <th>Symbol</th><th>Side</th><th class="num">Lots</th><th class="num">Entry</th><th class="num">Mark</th>
              <th class="num">SL</th><th class="num">TP</th><th class="num">Margin</th><th class="num">Wick Range</th>
              <th class="num">Floating PnL</th><th class="num">Action</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderBottomHistory(visibleHist) {
    const { TradingEngine, AppState } = state.app;
    const wins = visibleHist.filter((tr) => Number(tr.pnl) > 0).length;
    const net = visibleHist.reduce((sum, tr) => sum + (Number(tr.pnl) || 0), 0);
    const wr = visibleHist.length ? ((wins / visibleHist.length) * 100).toFixed(1) : '0.0';
    const toolbar = `
      <div class="desk-pane-toolbar">
        <div class="desk-pane-summary">
          <span>Closed Trades: <strong>${visibleHist.length}</strong></span>
          <span>Win Rate: <strong>${wr}%</strong></span>
          <span>Net Realized: <strong class="${net >= 0 ? 'profit-text' : 'loss-text'}">${TradingEngine.formatCurrency(net, true)}</strong></span>
          <span style="color:var(--desk-text-dim);font-size:10.5px;">0.00 breakeven excluded</span>
        </div>
        <div style="display:flex;align-items:center;gap:6px;">
          ${visibleHist.length ? `<button type="button" class="desk-mini-btn" data-desk-export-quant>Export Quant CSV</button>` : ''}
          ${visibleHist.length ? `<button type="button" class="desk-mini-btn close" data-desk-clear-history style="margin-left:0;">Clear History</button>` : ''}
        </div>
      </div>
    `;
    if (!visibleHist.length) {
      return `${toolbar}<div class="desk-empty-note">No realized non-zero closed trades yet.</div>`;
    }
    const rows = visibleHist.slice(0, 250).map((tr) => {
      const pnl = Number(tr.pnl || 0);
      const isLong = tr.side !== 'short';
      return `
        <tr>
          <td><strong>${esc(tr.symbol || AppState.symbol)}</strong></td>
          <td><span class="desk-side-tag ${isLong ? 'long' : 'short'}">${isLong ? 'BUY' : 'SELL'}</span></td>
          <td class="num">${Number(tr.size || 0).toFixed(2)}</td>
          <td class="num">${fmtPx(tr.entryPrice)}</td>
          <td class="num">${fmtPx(tr.exitPrice)}</td>
          <td class="num">${fmtPx(tr.slPrice)}</td>
          <td class="num">${fmtPx(tr.tpPrice)}</td>
          <td>${esc(tr.reason || 'Manual')}</td>
          <td class="num"><strong class="${pnl >= 0 ? 'profit-text' : 'loss-text'}">${TradingEngine.formatCurrency(pnl, true)}</strong></td>
          <td class="num" style="color:var(--desk-text-muted);">${esc(formatUtcShort(tr.exitTime || tr.entryTime))}</td>
        </tr>
      `;
    }).join('');
    return `
      ${toolbar}
      <div class="desk-table-wrap">
        <table class="desk-table">
          <thead>
            <tr>
              <th>Symbol</th><th>Side</th><th class="num">Lots</th><th class="num">Entry</th><th class="num">Exit</th>
              <th class="num">SL</th><th class="num">TP</th><th>Exit Reason</th><th class="num">PnL</th><th class="num">Closed UTC</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    `;
  }

  function renderBottomStats(an) {
    const { AppState, TradingEngine, UIController } = state.app;
    const mode = AppState.trading.analyticsChartMode === 'runup_drawdown' ? 'runup_drawdown' : 'cumulative';
    const pfText = !Number.isFinite(an.profitFactor) ? '∞' : an.profitFactor.toFixed(2);
    const drawerUsesIds = UIController.currentDrawer === 'trading';
    const canvasId = drawerUsesIds ? 'deskAnalyticsEquityCanvas' : 'analyticsEquityCanvas';
    const readoutId = drawerUsesIds ? 'deskAnScrubReadout' : 'anScrubReadout';

    return `
      <div class="desk-stats-grid">
        <div class="desk-kpi-grid">
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Net Realized</span><span class="desk-kpi-val ${an.realizedPnl >= 0 ? 'profit' : 'loss'}">${TradingEngine.formatCurrency(an.realizedPnl, true)}</span></div>
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Win Rate</span><span class="desk-kpi-val">${an.winRate.toFixed(1)}%</span></div>
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Trades (W/L)</span><span class="desk-kpi-val">${an.totalTrades} (${an.wins}/${an.losses})</span></div>
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Profit Factor</span><span class="desk-kpi-val">${pfText}</span></div>
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Avg Win</span><span class="desk-kpi-val profit">${TradingEngine.formatCurrency(an.avgWin, true)}</span></div>
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Avg Loss</span><span class="desk-kpi-val loss">${TradingEngine.formatCurrency(-Math.abs(an.avgLoss), true)}</span></div>
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Expectancy</span><span class="desk-kpi-val ${an.expectancyR >= 0 ? 'profit' : 'loss'}">${an.expectancyR >= 0 ? '+' : ''}${an.expectancyR.toFixed(2)}R</span></div>
          <div class="desk-kpi-card"><span class="desk-kpi-lbl">Max Drawdown</span><span class="desk-kpi-val loss">-${an.maxDrawdownPct.toFixed(2)}%</span></div>
        </div>
        <div class="desk-chart-card">
          <div class="desk-card-head">
            <div style="display:flex;align-items:center;gap:4px;">
              <button type="button" class="desk-chip ${mode === 'cumulative' ? 'active' : ''}" data-desk-an-mode="cumulative" style="padding:0 8px;">Cumulative PnL</button>
              <button type="button" class="desk-chip ${mode === 'runup_drawdown' ? 'active' : ''}" data-desk-an-mode="runup_drawdown" style="padding:0 8px;">Run-ups &amp; DD</button>
            </div>
            <span class="desk-card-meta" id="${readoutId}">${an.totalTrades ? `Net ${TradingEngine.formatCurrency(an.realizedPnl, true)}` : 'No trades yet'}</span>
          </div>
          <canvas id="${canvasId}" aria-label="Session equity curve"></canvas>
        </div>
      </div>
    `;
  }

  function renderBottomDataset() {
    const { AppState, CSVEngine } = state.app;
    const first = AppState.candles[0];
    const last = AppState.candles[AppState.candles.length - 1];
    const saved = Object.values(AppState.datasetsById || {})
      .filter((item) => item && typeof item === 'object' && item.id)
      .sort((a, b) => Number(b.updatedAt || 0) - Number(a.updatedAt || 0));

    const savedRows = saved.length
      ? saved.map((entry) => {
          const isActive = entry.id === AppState.activeDatasetId && AppState.rawCandles.length > 0;
          const drwCnt = Array.isArray(entry.state?.drawings) ? entry.state.drawings.length : 0;
          const cutTag = entry.state?.replay?.active ? ' · CUT' : '';
          const tfTag = entry.state?.activeTf ? ` · ${esc(entry.state.activeTf)}` : '';
          return `
            <div class="desk-ds-row ${isActive ? 'active' : ''}">
              <div class="desk-ds-row-info">
                <div class="desk-ds-row-title">${esc(entry.symbol || 'CSV')}${tfTag}</div>
                <div class="desk-ds-row-sub">${esc(entry.fileName || 'CSV')} · ${Number(entry.barCount || 0).toLocaleString()} bars · ${drwCnt} drw${cutTag}</div>
              </div>
              ${isActive
                ? '<span class="desk-dock-badge" style="color:#60A5FA;">Active</span>'
                : `<button type="button" class="desk-mini-btn" data-desk-switch-ds="${esc(entry.id)}">${entry.hasCompactCandles ? 'Switch' : 'Open'}</button>`}
            </div>
          `;
        }).join('')
      : '<div class="desk-empty-note">No saved Web CSV snapshots yet. Android CSV snapshots are kept strictly separate.</div>';

    return `
      <div class="desk-ds-grid">
        <div class="desk-card" style="gap:10px;">
          <div class="desk-card-head">
            <span class="desk-card-label">Active Dataset (Web)</span>
            <span class="desk-card-meta">${esc(CSVEngine.formatIntervalLabel(AppState.sourceIntervalSec || 60))} base</span>
          </div>
          <div class="desk-ds-meta-list">
            <div class="desk-risk-cell"><span class="desk-risk-k">Symbol</span><span class="desk-risk-v">${esc(AppState.symbol || '--')}</span></div>
            <div class="desk-risk-cell"><span class="desk-risk-k">Raw / Active</span><span class="desk-risk-v">${AppState.rawCandles.length.toLocaleString()} / ${AppState.candles.length.toLocaleString()}</span></div>
            <div class="desk-risk-cell" style="grid-column:1 / -1;"><span class="desk-risk-k">Source File</span><span class="desk-risk-v" style="font-size:11px;overflow:hidden;text-overflow:ellipsis;">${esc(AppState.fileName || 'None loaded')}</span></div>
            <div class="desk-risk-cell" style="grid-column:1 / -1;"><span class="desk-risk-k">Range (UTC)</span><span class="desk-risk-v" style="font-size:11px;">${first && last ? `${formatUtcShort(first.time)} → ${formatUtcShort(last.time)}` : '--'}</span></div>
          </div>
          <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">
            <button type="button" class="desk-btn primary" data-desk-upload-csv style="height:28px;font-size:11px;">${ICONS.upload}<span>Upload CSV / ZIP</span></button>
            <button type="button" class="desk-btn subtle" data-desk-find-csv style="height:28px;font-size:11px;">${ICONS.search}<span>Find 1m CSV</span></button>
            <button type="button" class="desk-btn subtle" data-desk-what-csv style="height:28px;font-size:11px;">${ICONS.help}<span>What is CSV?</span></button>
          </div>
        </div>
        <div class="desk-card">
          <div class="desk-card-head">
            <span class="desk-card-label">Saved Web CSV Workspaces</span>
            <span class="desk-card-meta">${saved.length} saved</span>
          </div>
          <div class="desk-ds-saved-list">${savedRows}</div>
        </div>
      </div>
    `;
  }

  function syncBottomDock() {
    const { AppState, TradingEngine, UIController } = state.app;
    const e = state.els;
    const openPos = AppState.trading.openPositions || [];
    const visibleHist = (AppState.trading.history || []).filter((tr) => tr && !TradingEngine.isZeroPnl(tr.pnl));
    const dsCount = Object.keys(AppState.datasetsById || {}).length;
    const tab = state.layout.bottomTab;

    const tabSig = `${tab}|${openPos.length}|${visibleHist.length}|${dsCount}`;
    if (tabSig !== state.sigs.tabs) {
      state.sigs.tabs = tabSig;
      if (e.tabCountPos) e.tabCountPos.textContent = String(openPos.length);
      if (e.tabCountHist) e.tabCountHist.textContent = String(visibleHist.length);
      if (e.tabCountDs) e.tabCountDs.textContent = String(dsCount);
      e.bottomDock.querySelectorAll('[data-desk-tab]').forEach((btn) => {
        const active = btn.dataset.deskTab === tab;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-selected', String(active));
      });
    }

    if (state.layout.bottomCollapsed || !e.bottomBody) return;

    const bar = TradingEngine.getCurrentMarketBar();
    const metrics = TradingEngine.getAccountMetrics();
    const theme = AppState.settings.themeMode === 'light' ? 'light' : 'dark';
    const drawerIsTrading = UIController.currentDrawer === 'trading';

    let bodySig = '';
    if (tab === 'positions') {
      bodySig = `pos|${metrics.floatingPnL.toFixed(2)}|${metrics.usedMargin.toFixed(2)}|` + openPos.map((p) => {
        const st = TradingEngine.getPositionStats(p, bar);
        return `${p.id}|${p.slPrice}|${p.tpPrice}|${Number(st.floatingPnL || 0).toFixed(2)}`;
      }).join(';');
    } else if (tab === 'history') {
      const top = visibleHist[0];
      bodySig = `hist|${visibleHist.length}|${top ? `${top.id}|${top.pnl}|${top.exitTime}` : 'empty'}`;
    } else if (tab === 'stats') {
      const top = visibleHist[0];
      bodySig = `stats|${theme}|${drawerIsTrading}|${AppState.trading.analyticsChartMode}|${visibleHist.length}|${metrics.balance.toFixed(2)}|${top ? top.id : 'empty'}|${state.layout.bottomHeight}`;
    } else {
      bodySig = `ds|${AppState.activeDatasetId}|${AppState.symbol}|${AppState.fileName}|${AppState.rawCandles.length}|${AppState.candles.length}|${dsCount}`;
    }

    if (bodySig === state.sigs.bottom) return;
    state.sigs.bottom = bodySig;

    if (tab === 'positions') {
      e.bottomBody.innerHTML = renderBottomPositions(openPos, bar, metrics);
    } else if (tab === 'history') {
      e.bottomBody.innerHTML = renderBottomHistory(visibleHist);
    } else if (tab === 'stats') {
      const an = TradingEngine.getAnalyticsData();
      e.bottomBody.innerHTML = renderBottomStats(an);
      if (!drawerIsTrading && typeof UIController.renderAnalyticsChart === 'function') {
        requestAnimationFrame(() => {
          UIController.renderAnalyticsChart(an, null);
          const eqCanvas = document.getElementById('analyticsEquityCanvas');
          if (eqCanvas && an.points && an.points.length > 1) {
            eqCanvas.addEventListener('pointermove', (pe) => {
              const rect = eqCanvas.getBoundingClientRect();
              const padL = 8;
              const plotW = Math.max(40, rect.width - 66);
              const ratio = Math.max(0, Math.min(1, (pe.clientX - rect.left - padL) / plotW));
              const idx = Math.round(ratio * (an.points.length - 1));
              UIController.renderAnalyticsChart(an, idx);
            });
            eqCanvas.addEventListener('pointerleave', () => UIController.renderAnalyticsChart(an, null));
          }
        });
      }
    } else {
      e.bottomBody.innerHTML = renderBottomDataset();
    }
  }

  function performSync() {
    state.syncRaf = null;
    if (!state.initialized || !state.app) return;
    try {
      syncTopbar();
      syncReplay();
      syncRail();
      syncRightDock();
      syncBottomDock();
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Sync warning:', err && err.message ? err.message : err);
    }
  }

  function scheduleSync() {
    if (!state.initialized) return;
    if (state.syncRaf !== null) return;
    state.syncRaf = requestAnimationFrame(performSync);
  }

  function toggleRightDock(forceCollapsed) {
    if (!state.initialized) return;
    state.layout.rightCollapsed = typeof forceCollapsed === 'boolean' ? forceCollapsed : !state.layout.rightCollapsed;
    applyLayoutVars();
    saveLayout();
    requestCanvasResize();
  }

  function toggleBottomDock(forceCollapsed) {
    if (!state.initialized) return;
    state.layout.bottomCollapsed = typeof forceCollapsed === 'boolean' ? forceCollapsed : !state.layout.bottomCollapsed;
    applyLayoutVars();
    saveLayout();
    if (!state.layout.bottomCollapsed) {
      state.sigs.bottom = '';
      scheduleSync();
    }
    requestCanvasResize();
  }

  function setBottomTab(tab) {
    if (!['positions', 'history', 'stats', 'dataset'].includes(tab)) return;
    state.layout.bottomTab = tab;
    state.sigs.bottom = '';
    saveLayout();
    scheduleSync();
  }

  function init(app) {
    if (state.initialized || !app) return;
    state.app = app;
    document.documentElement.classList.add('desktop-web');
    loadLayout();

    if (!buildShell()) return;

    // Reset cached DOM nodes inside TradingEngine after relocating MT5 ticket and account strip
    if (app.TradingEngine) {
      app.TradingEngine._domCache = null;
    }

    // Keep live pre-entry SL/TP overlay active on desktop when chartPreviewEnabled is on
    if (app.AppState) {
      app.AppState.mt5QuickTradeActive = true;
    }

    state.initialized = true;
    applyLayoutVars();
    bindTopbarEvents();
    bindRailEvents();
    bindRightDockEvents();
    bindBottomDockEvents();
    bindResizers();
    bindDragDropAndCursor();
    bindKeyboardShortcuts();
    bindObserversAndPwa();

    if (app.TradingEngine?.syncUI) app.TradingEngine.syncUI();
    if (app.UIController?.updateTimeframeAvailability) app.UIController.updateTimeframeAvailability();
    if (app.ReplayEngine?.syncUI) app.ReplayEngine.syncUI();

    performSync();
    requestCanvasResize();
  }

  window.FxFineDesktopWeb = {
    init,
    scheduleSync,
    toggleRightDock,
    toggleBottomDock,
    setBottomTab
  };
})();
