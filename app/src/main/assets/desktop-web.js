/* ============================================================================
 * FxFine Replay — Pure White Frosted Liquid-Glass Desktop Web Controller
 * Exness-grade borderless layout, dedicated Special Features strip with
 * animated liquid-fill lock, 3-day free trial status, clean White circular
 * hamburger FAB, opt-in One-Click execution, Web-scoped Pending Limit/Stop
 * orders, Risk Calculator, 5-tab workspace dock, optional OHLC overlay
 * (hidden by default), dynamic viewport/DPR adaptation, and strict
 * platform='web' isolation.
 * Zero trading math or backend logic changes.
 * ============================================================================ */
(function () {
  'use strict';

  const LAYOUT_STORAGE_KEY = 'fxFine_web_desktop_layout_v1';
  const PENDING_ORDERS_KEY = 'fxFine_web_pending_orders_v1';
  const MIN_RIGHT_W = 300;
  const MAX_RIGHT_W = 430;
  const DEFAULT_RIGHT_W = 344;
  const MIN_BOTTOM_H = 160;
  const MAX_BOTTOM_H = 440;
  const DEFAULT_BOTTOM_H = 236;
  const LOT_PRESETS = [0.01, 0.05, 0.1, 0.5, 1.0];
  const LEV_PRESETS = [1, 10, 20, 30, 50, 100, 150, 200, 300, 400, 500, 1000, 2000];
  const VALID_TABS = ['positions', 'pending', 'history', 'stats', 'dataset'];
  const VALID_ORDER_MODES = ['market', 'pending', 'risk'];
  const VALID_MOTION_MODES = ['ultra', 'gentle', 'off'];
  const ARM_TIMEOUT_MS = 3200;
  const TRIAL_REFRESH_MS = 15000;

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
    hamburger: '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"><line x1="4" y1="7" x2="20" y2="7"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="17" x2="20" y2="17"/></svg>',
    flame: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2c.5 4.2-4 6.2-4 10.5a4 4 0 0 0 8 0c0-2.6-1.4-4.5-2.5-6.1-.3 1.4-1.2 2.2-2.2 2.4C12.2 7 12.6 4.7 12 2z"/><path d="M6 15a6 6 0 1 0 12 0"/></svg>',
    shield: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    activity: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
    crown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 18h20L19 7l-4.5 5L12 4l-2.5 8L5 7l-3 11z"/></svg>',
    sparkles: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 4.6L18.5 9.5l-4.6 1.9L12 16l-1.9-4.6L5.5 9.5l4.6-1.9L12 3z"/><path d="M19 16l.8 1.9L21.7 19l-1.9.8L19 21.7l-.8-1.9L16.3 19l1.9-.8L19 16z"/></svg>',
    settings: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>',
    install: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    exportCsv: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><polyline points="9 15 12 18 15 15"/></svg>',
    panelRight: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="15" y1="3" x2="15" y2="21"/></svg>',
    panelBottom: '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="15" x2="21" y2="15"/></svg>',
    chevDown: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>',
    chevUp: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"/></svg>',
    penTool: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><circle cx="11" cy="11" r="2"/></svg>',
    layers: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>',
    sun: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="4"/><line x1="12" y1="20" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="6.34" y2="6.34"/><line x1="17.66" y1="17.66" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="4" y2="12"/><line x1="20" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="6.34" y2="17.66"/><line x1="17.66" y1="6.34" x2="19.07" y2="4.93"/></svg>',
    moon: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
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
    long: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="9" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="1.6"/><rect x="4" y="13" width="16" height="7" fill="rgba(220,38,38,0.22)" stroke="#DC2626" stroke-width="1.6"/><line x1="3" y1="13" x2="21" y2="13" stroke="currentColor" stroke-width="1.7"/></svg>',
    short: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none"><rect x="4" y="4" width="16" height="7" fill="rgba(220,38,38,0.22)" stroke="#DC2626" stroke-width="1.6"/><rect x="4" y="11" width="16" height="9" fill="rgba(5,150,105,0.22)" stroke="#059669" stroke-width="1.6"/><line x1="3" y1="11" x2="21" y2="11" stroke="currentColor" stroke-width="1.7"/></svg>',
    eye: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeSm: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7-10-7-10-7z"/><circle cx="12" cy="12" r="3"/></svg>',
    eyeOff: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9"/><path d="M9.9 4.2A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    eyeOffSm: '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.1 10.1 0 0 1 12 20c-7 0-11-8-11-8a18.5 18.5 0 0 1 5.1-5.9"/><path d="M9.9 4.2A9.1 9.1 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.2 3.2"/><line x1="2" y1="2" x2="22" y2="22"/></svg>',
    lock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    lockSm: '<svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
    unlock: '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.6-1.8"/></svg>',
    trash: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>'
  };

  const SPECIAL_FEATURES = [
    { key: 'heatmap', label: 'Liquidity Heatmap', icon: 'flame', tip: 'Estimated Supply/Demand & High-Depth Liquidity Zones' },
    { key: 'blind', label: 'Blind Chart', icon: 'eyeOffSm', tip: 'Scramble history, mask dates & prices for unbiased backtesting' },
    { key: 'prop', label: 'Prop-Firm Challenge', icon: 'shield', tip: 'Profit targets, Daily DD, Static/Trailing DD & institutional rules' },
    { key: 'live', label: 'Live Candle 60FPS', icon: 'activity', tip: 'Intra-bar animated ticks synchronized with Replay speed' }
  ];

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

  const PENDING_TYPES = {
    buy_limit: { label: 'Buy Limit', side: 'long' },
    sell_limit: { label: 'Sell Limit', side: 'short' },
    buy_stop: { label: 'Buy Stop', side: 'long' },
    sell_stop: { label: 'Sell Stop', side: 'short' }
  };

  const state = {
    app: null,
    initialized: false,
    syncRaf: null,
    trialTimer: null,
    deferredInstallPrompt: null,
    fabMenuOpen: false,
    armedSide: null,
    armTimer: null,
    armedBypass: false,
    pendingOrders: [],
    riskCalcLastLots: null,
    dprMediaQuery: null,
    resizeObserver: null,
    layout: {
      rightWidth: DEFAULT_RIGHT_W,
      bottomHeight: DEFAULT_BOTTOM_H,
      rightCollapsed: false,
      bottomCollapsed: false,
      bottomTab: 'positions',
      orderMode: 'market',
      oneClickEnabled: false,
      showOhlc: false,
      motionMode: 'ultra'
    },
    sigs: {
      topbar: '',
      special: '',
      replay: '',
      rail: '',
      risk: '',
      rightPos: '',
      bottom: '',
      tabs: '',
      pendingBadge: ''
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

  function activeEmail() {
    const raw = state.app?.AppState?.auth?.email || '';
    return String(raw).trim().toLowerCase() || 'guest';
  }

  function hasLoadedCsv() {
    const app = state.app;
    return Boolean(app && app.AppState && Array.isArray(app.AppState.fullCandles) && app.AppState.fullCandles.length > 0);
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
          state.layout.oneClickEnabled = Boolean(parsed.oneClickEnabled);
          state.layout.showOhlc = Boolean(parsed.showOhlc);
          if (VALID_TABS.includes(parsed.bottomTab)) state.layout.bottomTab = parsed.bottomTab;
          if (VALID_ORDER_MODES.includes(parsed.orderMode)) state.layout.orderMode = parsed.orderMode;
          if (VALID_MOTION_MODES.includes(parsed.motionMode)) state.layout.motionMode = parsed.motionMode;
          return;
        }
      }
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Failed to load layout preferences:', err && err.message ? err.message : err);
    }

    if (typeof window !== 'undefined' && window.innerWidth < 1040) {
      state.layout.rightCollapsed = true;
      state.layout.bottomCollapsed = window.innerWidth < 860;
    }
  }

  function saveLayout() {
    try {
      localStorage.setItem(LAYOUT_STORAGE_KEY, JSON.stringify(state.layout));
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Failed to persist layout preferences:', err && err.message ? err.message : err);
    }
  }

  function loadPendingOrders() {
    try {
      const raw = localStorage.getItem(PENDING_ORDERS_KEY);
      if (!raw) {
        state.pendingOrders = [];
        return;
      }
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        state.pendingOrders = parsed.filter((o) => (
          o &&
          typeof o === 'object' &&
          o.id &&
          Object.prototype.hasOwnProperty.call(PENDING_TYPES, o.type) &&
          Number.isFinite(Number(o.triggerPrice)) &&
          Number(o.triggerPrice) > 0 &&
          Number.isFinite(Number(o.lots)) &&
          Number(o.lots) > 0
        ));
      } else {
        state.pendingOrders = [];
      }
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Failed to load pending orders:', err && err.message ? err.message : err);
      state.pendingOrders = [];
    }
  }

  function savePendingOrders() {
    try {
      localStorage.setItem(PENDING_ORDERS_KEY, JSON.stringify(state.pendingOrders));
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Failed to persist pending orders:', err && err.message ? err.message : err);
    }
  }

  function getScopedPendingOrders(symbolOnly) {
    const email = activeEmail();
    const sym = String(state.app?.AppState?.symbol || '').trim().toUpperCase();
    return state.pendingOrders.filter((o) => {
      if ((o.accountEmail || 'guest') !== email) return false;
      if (symbolOnly && sym && String(o.symbol || '').trim().toUpperCase() !== sym) return false;
      return true;
    });
  }

  function applyOhlcVisibility() {
    document.documentElement.classList.toggle('desk-show-ohlc', Boolean(state.layout.showOhlc));
    if (state.els.fmOhlcLabel) {
      state.els.fmOhlcLabel.textContent = state.layout.showOhlc ? 'Hide OHLC Overlay' : 'Show OHLC Overlay';
    }
    if (state.els.fmOhlcState) {
      state.els.fmOhlcState.textContent = state.layout.showOhlc ? 'ON' : 'OFF';
    }
  }

  function applyMotionMode() {
    const root = document.documentElement;
    if (!root) return;
    if (state.layout.motionMode === 'gentle') {
      root.setAttribute('data-desk-motion', 'gentle');
    } else if (state.layout.motionMode === 'off') {
      root.setAttribute('data-desk-motion', 'off');
    } else {
      root.removeAttribute('data-desk-motion');
    }
    if (state.els.fabMenu) {
      state.els.fabMenu.querySelectorAll('[data-fm-motion]').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.fmMotion === state.layout.motionMode);
      });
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

  function updateResponsiveClasses() {
    const root = document.documentElement;
    const appRoot = state.els.appRoot;
    if (!root) return;
    const vv = typeof window !== 'undefined' && window.visualViewport ? window.visualViewport : null;
    const width = Math.round(vv ? vv.width : (window.innerWidth || root.clientWidth || 1280));
    const height = Math.round(vv ? vv.height : (window.innerHeight || root.clientHeight || 720));

    root.style.setProperty('--desk-vv-h', `${Math.max(320, height)}px`);
    root.classList.toggle('desk-compact-w', width < 1220);
    root.classList.toggle('desk-narrow-w', width < 960);
    if (appRoot) {
      appRoot.classList.toggle('desk-overlay-right', width < 1040);
    }
    if (state.fabMenuOpen) {
      syncFabMenuDiagnostics();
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

  function disarmOrderButtons() {
    if (state.armTimer) {
      clearTimeout(state.armTimer);
      state.armTimer = null;
    }
    state.armedSide = null;
    const buyBtn = document.getElementById('mt5BuyBtn');
    const sellBtn = document.getElementById('mt5SellBtn');
    if (buyBtn) buyBtn.classList.remove('desk-armed');
    if (sellBtn) sellBtn.classList.remove('desk-armed');
  }

  function syncOrderModeUI() {
    const mode = state.layout.orderMode;
    const e = state.els;
    if (e.orderModeBar) {
      e.orderModeBar.querySelectorAll('[data-order-mode]').forEach((btn) => {
        const active = btn.dataset.orderMode === mode;
        btn.classList.toggle('active', active);
        btn.setAttribute('aria-pressed', String(active));
      });
    }
    if (e.marketCard) e.marketCard.style.display = mode === 'market' ? 'flex' : 'none';
    if (e.pendingCard) e.pendingCard.style.display = mode === 'pending' ? 'flex' : 'none';
    if (e.riskCalcCard) e.riskCalcCard.style.display = mode === 'risk' ? 'flex' : 'none';
    if (e.leverageCard) e.leverageCard.style.display = mode === 'risk' ? 'none' : 'flex';
    if (mode === 'pending') {
      prefillPendingPriceIfEmpty();
    } else if (mode === 'risk') {
      prefillRiskCalcIfEmpty();
      computeRiskCalc();
    }
  }

  function syncOneClickUI() {
    const on = Boolean(state.layout.oneClickEnabled);
    const e = state.els;
    if (e.oneClickSwitch) {
      e.oneClickSwitch.classList.toggle('on', on);
      e.oneClickSwitch.setAttribute('aria-checked', String(on));
    }
    if (e.oneClickSub) {
      e.oneClickSub.textContent = on ? 'Instant market execution enabled' : 'Safe mode · Double-tap Buy/Sell to confirm';
    }
    if (e.orderTicketHost) {
      e.orderTicketHost.classList.toggle('confirm-mode', !on);
    }
    if (on) disarmOrderButtons();
  }

  function setFabMenuOpen(open) {
    state.fabMenuOpen = Boolean(open);
    const { fabMenu, circularFab, tooltip } = state.els;
    if (fabMenu) fabMenu.classList.toggle('open', state.fabMenuOpen);
    if (circularFab) {
      circularFab.classList.toggle('open', state.fabMenuOpen);
      circularFab.setAttribute('aria-expanded', String(state.fabMenuOpen));
      circularFab.innerHTML = state.fabMenuOpen ? ICONS.close : ICONS.hamburger;
    }
    if (state.fabMenuOpen) {
      if (tooltip) tooltip.classList.remove('visible');
      syncFabMenuDiagnostics();
      syncFabMenuThemeLabel();
      applyOhlcVisibility();
      applyMotionMode();
    }
  }

  function countIsolatedWebKeys() {
    let count = 0;
    try {
      for (let i = 0; i < localStorage.length; i += 1) {
        const k = localStorage.key(i) || '';
        if (k.toLowerCase().startsWith('fxfine_web_')) count += 1;
      }
    } catch (err) {
      console.warn('[FxFineDesktopWeb] Could not count web storage keys:', err && err.message ? err.message : err);
    }
    return count;
  }

  function syncFabMenuThemeLabel() {
    const isLight = state.app?.AppState?.settings?.themeMode !== 'dark';
    const label = state.els.fmThemeLabel;
    const iconSlot = state.els.fmThemeIcon;
    if (label) label.textContent = isLight ? 'Switch to Dark Theme' : 'Switch to White Frost';
    if (iconSlot) iconSlot.innerHTML = isLight ? ICONS.moon : ICONS.sun;
  }

  function syncFabMenuDiagnostics() {
    const app = state.app;
    const e = state.els;
    if (!e.fabMenu || !app) return;
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const syncRaw = String(app.AppState?.auth?.syncStatus || 'idle');
    const syncLabel = offline
      ? 'Offline'
      : syncRaw === 'synced'
        ? 'Online'
        : syncRaw === 'syncing'
          ? 'Syncing'
          : syncRaw === 'local_only'
            ? 'Local Only'
            : 'Ready';

    const canvas = document.getElementById('chartCanvas');
    const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 4));
    const resText = canvas ? `${canvas.width}×${canvas.height} @ ${dpr.toFixed(dpr % 1 === 0 ? 0 : 1)}x` : `${dpr.toFixed(1)}x`;
    const keyCount = countIsolatedWebKeys();
    const pendCount = getScopedPendingOrders(false).length;

    if (e.fmDiagSync) e.fmDiagSync.textContent = syncLabel;
    if (e.fmDiagKeys) e.fmDiagKeys.textContent = `${keyCount} web keys`;
    if (e.fmDiagDpr) e.fmDiagDpr.textContent = resText;
    if (e.fmDiagPend) e.fmDiagPend.textContent = `${pendCount} pending`;
  }

  function buildShell() {
    const appRoot = document.getElementById('appRoot');
    const chartViewport = document.getElementById('chartViewport');
    if (!appRoot || !chartViewport) return false;

    // 1. Top Control Bar (Single Row, Pure White Frosted Liquid-Glass, NO WEB pill)
    const topbar = document.createElement('header');
    topbar.className = 'desk-topbar';
    topbar.id = 'deskTopbar';
    topbar.setAttribute('role', 'banner');
    topbar.innerHTML = `
      <div class="desk-tb-left" id="deskTbLeft">
        <div class="desk-brand-wrap" id="deskBrandWrap" role="button" tabindex="0" title="FxFine Replay — Subscription & Special Tools">
          <span class="desk-brand-title">FxFine Replay</span>
        </div>
        <span id="deskSymbolSlot" class="desk-pre-csv-hide"></span>
        <span id="deskUploadSlot"></span>
        <button type="button" class="desk-btn icon-only subtle" id="deskWhatIsCsvBtn" title="CSV Guide & 1m Data Finder" aria-label="CSV Guide">
          ${ICONS.help}
        </button>
      </div>

      <div class="desk-tb-center" id="deskTbCenter">
        <div class="desk-tf-host desk-pre-csv-hide" id="deskTfHost"></div>
        <span class="desk-tb-gap desk-pre-csv-hide"></span>
        <div class="desk-replay-cluster" id="deskReplayCluster" role="toolbar" aria-label="Bar Replay Controls">
          <button type="button" class="desk-btn" id="deskRplToggleBtn" title="Toggle Bar Replay mode">
            ${ICONS.replay}
            <span class="desk-hide-sm">Replay</span>
          </button>
          <div class="desk-rpl-controls" id="deskRplControls">
            <button type="button" class="desk-btn icon-only" id="deskRplCutBtn" title="Set or move replay cut-off bar" aria-label="Replay Cut-Off">${ICONS.scissors}</button>
            <button type="button" class="desk-btn cut-confirm" id="deskRplConfirmCutBtn" style="display:none;" title="Confirm cut-off bar">Cut Here</button>
            <button type="button" class="desk-btn icon-only" id="deskRplBackBtn" title="Step backward 1 candle (Left Arrow)" aria-label="Step Back">${ICONS.stepBack}</button>
            <button type="button" class="desk-btn icon-only" id="deskRplPlayBtn" title="Play / Pause replay (Space)" aria-label="Play or Pause Replay">${ICONS.play}</button>
            <button type="button" class="desk-btn icon-only" id="deskRplFwdBtn" title="Step forward 1 candle (Right Arrow)" aria-label="Step Forward">${ICONS.stepFwd}</button>
            <button type="button" class="desk-btn desk-num" id="deskRplSpeedBtn" title="Cycle replay speed (1x / 2x / 5x / 10x)">1x</button>
            <span class="desk-rpl-counter" id="deskRplCounter">0/0</span>
            <button type="button" class="desk-btn icon-only danger-soft desk-rpl-exit" id="deskRplExitBtn" title="Exit replay mode (Live view)" aria-label="Exit Replay">${ICONS.close}</button>
          </div>
        </div>
      </div>

      <div class="desk-tb-right" id="deskTbRight">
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
        <span class="desk-tb-gap desk-pre-csv-hide"></span>
        <button type="button" class="desk-btn icon-only desk-pre-csv-hide" id="deskToggleBottomBtn" title="Toggle Bottom Panel ([)" aria-label="Toggle Bottom Panel">
          ${ICONS.panelBottom}
        </button>
        <button type="button" class="desk-btn icon-only desk-pre-csv-hide" id="deskToggleRightBtn" title="Toggle Order & Risk Dock (])" aria-label="Toggle Order & Risk Dock">
          ${ICONS.panelRight}
        </button>
      </div>
    `;

    // 2. Dedicated Special Features Strip (Moved out of Settings + Animated Liquid Lock + 3-Day Trial Pill)
    const specialBar = document.createElement('nav');
    specialBar.className = 'desk-special-bar';
    specialBar.id = 'deskSpecialBar';
    specialBar.setAttribute('aria-label', 'Special Trading Features');
    const sfBtnsHtml = SPECIAL_FEATURES.map((feat) => `
      <button type="button" class="desk-sf-btn" data-sf-feature="${feat.key}" title="${esc(feat.tip)}" aria-label="${esc(feat.label)}">
        <span class="desk-sf-liquid" aria-hidden="true"></span>
        <span class="desk-sf-btn-content">
          <span class="desk-sf-dot" aria-hidden="true"></span>
          ${ICONS[feat.icon]}
          <span>${esc(feat.label)}</span>
          <span class="desk-sf-lock" aria-hidden="true">${ICONS.lockSm}</span>
        </span>
      </button>
    `).join('');
    specialBar.innerHTML = `
      <div class="desk-sf-left" id="deskSfLeft">
        <span class="desk-sf-eyebrow">Special Tools</span>
        ${sfBtnsHtml}
      </div>
      <div class="desk-sf-right">
        <button type="button" class="desk-trial-pill" id="deskTrialPill" title="Free 3-Day Trial & PRO Subscription Status">
          3d Trial
        </button>
      </div>
    `;

    // 3. Left Vertical Drawing Rail (Pure tools rail — bottom-left launcher removed)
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
    rail.innerHTML = `<div class="desk-rail-scroll" id="deskRailScroll">${railHtml.join('')}</div>`;

    // 4. Clean White Circular Hamburger FAB + White Frosted Liquid-Glass Quick Menu
    const circularFab = document.createElement('button');
    circularFab.type = 'button';
    circularFab.className = 'desk-circular-fab';
    circularFab.id = 'deskCircularFab';
    circularFab.setAttribute('aria-label', 'Open Quick Menu');
    circularFab.setAttribute('aria-haspopup', 'true');
    circularFab.setAttribute('aria-expanded', 'false');
    circularFab.title = 'Quick Menu & Diagnostics';
    circularFab.innerHTML = ICONS.hamburger;

    const fabMenu = document.createElement('div');
    fabMenu.className = 'desk-fab-menu';
    fabMenu.id = 'deskFabMenu';
    fabMenu.setAttribute('role', 'dialog');
    fabMenu.setAttribute('aria-label', 'Quick Menu and Diagnostics');
    fabMenu.innerHTML = `
      <div class="desk-qm-head">
        <span class="desk-qm-title">Quick Menu</span>
        <button type="button" class="desk-btn icon-only" id="deskFmCloseBtn" aria-label="Close Quick Menu" style="width:26px;height:26px;">${ICONS.close}</button>
      </div>

      <div class="desk-qm-group">
        <span class="desk-qm-label">Quick Actions</span>
        <button type="button" class="desk-qm-item" id="deskFmDrawingsBtn">
          <span class="desk-qm-item-left">${ICONS.penTool}<span>Drawing Tools</span></span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmOrderDockBtn">
          <span class="desk-qm-item-left">${ICONS.panelRight}<span>Order &amp; Risk Dock</span></span>
          <span class="desk-qm-kbd">]</span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmPositionsBtn">
          <span class="desk-qm-item-left">${ICONS.layers}<span>Positions Manager</span></span>
          <span class="desk-qm-kbd">[</span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmReplayBtn">
          <span class="desk-qm-item-left">${ICONS.replay}<span>Toggle Bar Replay</span></span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmSpecialBtn">
          <span class="desk-qm-item-left">${ICONS.sparkles}<span>Special Tools Suite</span></span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmHeatmapBtn">
          <span class="desk-qm-item-left">${ICONS.flame}<span id="deskFmHeatmapLabel">Liquidity Heatmap</span></span>
          <span class="desk-qm-kbd">HM</span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmSettingsBtn">
          <span class="desk-qm-item-left">${ICONS.settings}<span>Settings &amp; Users Managed</span></span>
        </button>
      </div>

      <div class="desk-qm-group">
        <span class="desk-qm-label">Data &amp; View</span>
        <button type="button" class="desk-qm-item" id="deskFmImportBtn">
          <span class="desk-qm-item-left">${ICONS.upload}<span>Import CSV / ZIP</span></span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmFindBtn">
          <span class="desk-qm-item-left">${ICONS.search}<span>Find 1m Kaggle CSV</span></span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmGuideBtn">
          <span class="desk-qm-item-left">${ICONS.help}<span>What is CSV?</span></span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmExportBtn">
          <span class="desk-qm-item-left">${ICONS.exportCsv}<span>Export Quant CSV</span></span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmOhlcBtn">
          <span class="desk-qm-item-left">${ICONS.eyeSm}<span id="deskFmOhlcLabel">Show OHLC Overlay</span></span>
          <span class="desk-qm-kbd" id="deskFmOhlcState">OFF</span>
        </button>
        <button type="button" class="desk-qm-item" id="deskFmThemeBtn">
          <span class="desk-qm-item-left"><span id="deskFmThemeIcon" style="display:inline-flex;">${ICONS.moon}</span><span id="deskFmThemeLabel">Switch to Dark Theme</span></span>
        </button>
        <div class="desk-qm-seg" role="group" aria-label="Ambient Motion Speed">
          <button type="button" class="desk-chip" data-fm-motion="ultra">Ultra</button>
          <button type="button" class="desk-chip" data-fm-motion="gentle">Gentle</button>
          <button type="button" class="desk-chip" data-fm-motion="off">Off</button>
        </div>
      </div>

      <div class="desk-qm-group">
        <span class="desk-qm-label">Isolated Web Diagnostics</span>
        <div class="desk-qm-diag">
          <div class="desk-qm-stat"><span>Sync Status</span><strong id="deskFmDiagSync">Ready</strong></div>
          <div class="desk-qm-stat"><span>Namespace</span><strong>platform: web</strong></div>
          <div class="desk-qm-stat"><span>Storage Keys</span><strong id="deskFmDiagKeys">0 web keys</strong></div>
          <div class="desk-qm-stat"><span>Canvas / DPR</span><strong id="deskFmDiagDpr">--</strong></div>
          <div class="desk-qm-stat" style="grid-column:1 / -1;"><span>Local Pending Queue</span><strong id="deskFmDiagPend">0 pending</strong></div>
        </div>
      </div>
    `;

    // 5. Right Order & Risk Dock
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
        <div class="desk-order-modes" id="deskOrderModeBar" role="tablist" aria-label="Order Mode">
          <button type="button" class="desk-mode-btn active" data-order-mode="market" aria-pressed="true">Market</button>
          <button type="button" class="desk-mode-btn" data-order-mode="pending" aria-pressed="false">Pending</button>
          <button type="button" class="desk-mode-btn" data-order-mode="risk" aria-pressed="false">Risk Calc</button>
        </div>

        <div class="desk-oneclick-row">
          <div class="desk-oneclick-meta">
            <span class="desk-oneclick-title">One-Click Trading</span>
            <span class="desk-oneclick-sub" id="deskOneClickSub">Safe mode · Double-tap Buy/Sell to confirm</span>
          </div>
          <button type="button" class="desk-pill-switch" id="deskOneClickSwitch" role="switch" aria-checked="false" aria-label="Toggle One-Click Trading"></button>
        </div>

        <div class="desk-card" id="deskMarketCard">
          <div class="desk-card-head">
            <span class="desk-card-label">Market Execution</span>
            <span class="desk-card-meta" id="deskTicketLevMeta">1:100</span>
          </div>
          <div id="deskOrderTicketHost" class="confirm-mode"></div>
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

        <div class="desk-card" id="deskPendingCard" style="display:none;">
          <div class="desk-card-head">
            <span class="desk-card-label">Pending Order (Replay)</span>
            <span class="desk-card-meta" id="deskPendingMeta">0 active</span>
          </div>
          <div class="desk-form-grid">
            <div class="desk-field full">
              <label for="deskPendType">Order Type</label>
              <select class="desk-select" id="deskPendType">
                <option value="buy_limit">Buy Limit (fill at/below)</option>
                <option value="sell_limit">Sell Limit (fill at/above)</option>
                <option value="buy_stop">Buy Stop (fill at/above)</option>
                <option value="sell_stop">Sell Stop (fill at/below)</option>
              </select>
            </div>
            <div class="desk-field">
              <label for="deskPendPrice">Trigger Price</label>
              <input type="number" step="any" class="desk-input" id="deskPendPrice" placeholder="0.00" />
            </div>
            <div class="desk-field">
              <label for="deskPendLots">Lots</label>
              <input type="number" step="0.01" min="0.01" max="500" class="desk-input" id="deskPendLots" value="0.30" />
            </div>
            <div class="desk-field">
              <label for="deskPendSl">SL Price (opt.)</label>
              <input type="number" step="any" class="desk-input" id="deskPendSl" placeholder="None" />
            </div>
            <div class="desk-field">
              <label for="deskPendTp">TP Price (opt.)</label>
              <input type="number" step="any" class="desk-input" id="deskPendTp" placeholder="None" />
            </div>
          </div>
          <button type="button" class="desk-btn primary" id="deskPlacePendingBtn" style="height:34px;width:100%;">Place Pending Order</button>
          <div class="desk-dual-row" style="justify-content:center;">
            <span style="color:var(--desk-text-dim);font-size:10px;">Triggers automatically during Replay step-forward &amp; stored isolated on Web.</span>
          </div>
        </div>

        <div class="desk-card" id="deskRiskCalcCard" style="display:none;">
          <div class="desk-card-head">
            <span class="desk-card-label">Position Size Calculator</span>
            <span class="desk-card-meta" id="deskRcBalanceMeta">$0.00</span>
          </div>
          <div class="desk-form-grid">
            <div class="desk-field">
              <label for="deskRcRiskPct">Risk %</label>
              <input type="number" step="0.1" min="0.05" max="100" class="desk-input" id="deskRcRiskPct" value="1.0" />
            </div>
            <div class="desk-field">
              <label for="deskRcRr">Target R:R</label>
              <input type="number" step="0.1" min="0.1" max="50" class="desk-input" id="deskRcRr" value="2.0" />
            </div>
            <div class="desk-field">
              <label for="deskRcEntry">Entry Price</label>
              <input type="number" step="any" class="desk-input" id="deskRcEntry" placeholder="Current" />
            </div>
            <div class="desk-field">
              <label for="deskRcSl">Stop Loss Price</label>
              <input type="number" step="any" class="desk-input" id="deskRcSl" placeholder="SL level" />
            </div>
          </div>
          <div class="desk-risk-grid">
            <div class="desk-risk-cell"><span class="desk-risk-k">Risk Amount</span><span class="desk-risk-v loss" id="deskRcRiskAmt">$0.00</span></div>
            <div class="desk-risk-cell"><span class="desk-risk-k">Target Profit</span><span class="desk-risk-v profit" id="deskRcTpAmt">$0.00</span></div>
            <div class="desk-risk-cell"><span class="desk-risk-k">Suggested Lots</span><span class="desk-risk-v" id="deskRcLots">--</span></div>
            <div class="desk-risk-cell"><span class="desk-risk-k">Est. Margin</span><span class="desk-risk-v" id="deskRcMargin">$0.00</span></div>
          </div>
          <button type="button" class="desk-btn primary" id="deskRcApplyBtn" style="height:32px;width:100%;">Apply Lots to Ticket</button>
        </div>

        <div class="desk-card" id="deskLeverageCard">
          <div class="desk-card-head">
            <span class="desk-card-label">Leverage &amp; Risk</span>
            <span class="desk-card-meta" id="deskRiskRrMeta">R:R --</span>
          </div>
          <div class="desk-lev-row">
            <select class="desk-select" id="deskLevSelect" aria-label="Select Leverage">
              ${LEV_PRESETS.map((v) => `<option value="${v}">1:${v}</option>`).join('')}
            </select>
            <input type="number" class="desk-input" id="deskLevInput" min="1" max="2000" step="1" value="100" aria-label="Custom Leverage" />
            <button type="button" class="desk-btn subtle" id="deskLevApplyBtn" style="height:31px;padding:0 10px;font-size:11px;">Set</button>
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

    // 6. Bottom Docked Panel (5 Tabs)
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
          <button type="button" class="desk-tab" role="tab" data-desk-tab="pending" aria-selected="false">
            <span>Pending</span>
            <span class="desk-tab-count" id="deskTabCountPend">0</span>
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

    const dropOverlay = document.createElement('div');
    dropOverlay.className = 'desk-drop-overlay';
    dropOverlay.id = 'deskDropOverlay';
    dropOverlay.textContent = 'Drop CSV or ZIP archive to load dataset';
    chartViewport.appendChild(dropOverlay);

    const tooltip = document.createElement('div');
    tooltip.className = 'desk-tooltip-portal';
    tooltip.id = 'deskTooltipPortal';
    tooltip.setAttribute('role', 'tooltip');
    document.body.appendChild(tooltip);

    appRoot.insertBefore(topbar, appRoot.firstChild);
    appRoot.insertBefore(specialBar, topbar.nextSibling);
    appRoot.appendChild(rail);
    appRoot.appendChild(rightDock);
    appRoot.appendChild(bottomDock);
    appRoot.appendChild(circularFab);
    appRoot.appendChild(fabMenu);

    // Relocate live DOM elements (preserves IDs & listeners)
    const headerLogoBtn = document.getElementById('headerLogoBtn');
    const brandWrap = topbar.querySelector('#deskBrandWrap');
    if (headerLogoBtn && brandWrap) brandWrap.insertBefore(headerLogoBtn, brandWrap.firstChild);

    const symbolInfoBtn = document.getElementById('symbolInfoBtn');
    const symbolSlot = topbar.querySelector('#deskSymbolSlot');
    if (symbolInfoBtn && symbolSlot) symbolSlot.appendChild(symbolInfoBtn);

    const headerUploadBtn = document.getElementById('headerUploadBtn');
    const uploadSlot = topbar.querySelector('#deskUploadSlot');
    if (headerUploadBtn && uploadSlot) {
      const span = headerUploadBtn.querySelector('span');
      if (span) span.textContent = 'Upload CSV';
      uploadSlot.appendChild(headerUploadBtn);
    }

    const tfCapsuleMenu = document.getElementById('tfCapsuleMenu');
    const tfHost = topbar.querySelector('#deskTfHost');
    if (tfCapsuleMenu && tfHost) tfHost.appendChild(tfCapsuleMenu);

    const mt5Strip = document.getElementById('mt5OneClickStrip');
    const ticketHost = rightDock.querySelector('#deskOrderTicketHost');
    if (mt5Strip && ticketHost) ticketHost.appendChild(mt5Strip);

    const accountBar = document.getElementById('accountBar');
    const bottomAccHost = bottomDock.querySelector('#deskBottomAccountHost');
    if (accountBar && bottomAccHost) bottomAccHost.appendChild(accountBar);

    const propHud = document.getElementById('propFirmHudBar');
    if (propHud) chartViewport.appendChild(propHud);

    state.els = {
      appRoot,
      chartViewport,
      topbar,
      specialBar,
      trialPill: specialBar.querySelector('#deskTrialPill'),
      rail,
      circularFab,
      fabMenu,
      fmCloseBtn: fabMenu.querySelector('#deskFmCloseBtn'),
      fmDrawingsBtn: fabMenu.querySelector('#deskFmDrawingsBtn'),
      fmOrderDockBtn: fabMenu.querySelector('#deskFmOrderDockBtn'),
      fmPositionsBtn: fabMenu.querySelector('#deskFmPositionsBtn'),
      fmReplayBtn: fabMenu.querySelector('#deskFmReplayBtn'),
      fmSpecialBtn: fabMenu.querySelector('#deskFmSpecialBtn'),
      fmHeatmapBtn: fabMenu.querySelector('#deskFmHeatmapBtn'),
      fmHeatmapLabel: fabMenu.querySelector('#deskFmHeatmapLabel'),
      fmSettingsBtn: fabMenu.querySelector('#deskFmSettingsBtn'),
      fmImportBtn: fabMenu.querySelector('#deskFmImportBtn'),
      fmFindBtn: fabMenu.querySelector('#deskFmFindBtn'),
      fmGuideBtn: fabMenu.querySelector('#deskFmGuideBtn'),
      fmExportBtn: fabMenu.querySelector('#deskFmExportBtn'),
      fmOhlcBtn: fabMenu.querySelector('#deskFmOhlcBtn'),
      fmOhlcLabel: fabMenu.querySelector('#deskFmOhlcLabel'),
      fmOhlcState: fabMenu.querySelector('#deskFmOhlcState'),
      fmThemeBtn: fabMenu.querySelector('#deskFmThemeBtn'),
      fmThemeIcon: fabMenu.querySelector('#deskFmThemeIcon'),
      fmThemeLabel: fabMenu.querySelector('#deskFmThemeLabel'),
      fmDiagSync: fabMenu.querySelector('#deskFmDiagSync'),
      fmDiagKeys: fabMenu.querySelector('#deskFmDiagKeys'),
      fmDiagDpr: fabMenu.querySelector('#deskFmDiagDpr'),
      fmDiagPend: fabMenu.querySelector('#deskFmDiagPend'),
      rightDock,
      bottomDock,
      tooltip,
      brandWrap,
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
      orderModeBar: rightDock.querySelector('#deskOrderModeBar'),
      oneClickSwitch: rightDock.querySelector('#deskOneClickSwitch'),
      oneClickSub: rightDock.querySelector('#deskOneClickSub'),
      orderTicketHost: rightDock.querySelector('#deskOrderTicketHost'),
      marketCard: rightDock.querySelector('#deskMarketCard'),
      pendingCard: rightDock.querySelector('#deskPendingCard'),
      pendingMeta: rightDock.querySelector('#deskPendingMeta'),
      pendType: rightDock.querySelector('#deskPendType'),
      pendPrice: rightDock.querySelector('#deskPendPrice'),
      pendLots: rightDock.querySelector('#deskPendLots'),
      pendSl: rightDock.querySelector('#deskPendSl'),
      pendTp: rightDock.querySelector('#deskPendTp'),
      placePendingBtn: rightDock.querySelector('#deskPlacePendingBtn'),
      riskCalcCard: rightDock.querySelector('#deskRiskCalcCard'),
      rcBalanceMeta: rightDock.querySelector('#deskRcBalanceMeta'),
      rcRiskPct: rightDock.querySelector('#deskRcRiskPct'),
      rcRr: rightDock.querySelector('#deskRcRr'),
      rcEntry: rightDock.querySelector('#deskRcEntry'),
      rcSl: rightDock.querySelector('#deskRcSl'),
      rcRiskAmt: rightDock.querySelector('#deskRcRiskAmt'),
      rcTpAmt: rightDock.querySelector('#deskRcTpAmt'),
      rcLots: rightDock.querySelector('#deskRcLots'),
      rcMargin: rightDock.querySelector('#deskRcMargin'),
      rcApplyBtn: rightDock.querySelector('#deskRcApplyBtn'),
      leverageCard: rightDock.querySelector('#deskLeverageCard'),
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
      tabCountPend: bottomDock.querySelector('#deskTabCountPend'),
      tabCountHist: bottomDock.querySelector('#deskTabCountHist'),
      tabCountDs: bottomDock.querySelector('#deskTabCountDs'),
      accountBar
    };

    appRoot.classList.add('desk-shell-ready');
    return true;
  }

  function requireCsvForReplay() {
    if (hasLoadedCsv()) return true;
    state.app?.UIController?.showToast?.('Import CSV data first');
    return false;
  }

  function openUpgradeModal() {
    const { SubscriptionEngine, SpecialToolsEngine } = state.app;
    if (SubscriptionEngine && typeof SubscriptionEngine.openUpiModal === 'function') {
      SubscriptionEngine.openUpiModal();
      return;
    }
    if (SpecialToolsEngine && typeof SpecialToolsEngine.openPage === 'function') {
      SpecialToolsEngine.openPage();
    }
  }

  function handleSpecialFeatureClick(featureKey) {
    const {
      SubscriptionEngine,
      HeatmapEngine,
      BlindChartEngine,
      PropFirmEngine,
      LiveCandleEngine,
      AppState,
      UIController
    } = state.app;

    const unlocked = Boolean(SubscriptionEngine?.hasPremiumAccess?.());
    if (!unlocked) {
      openUpgradeModal();
      return;
    }

    if (featureKey === 'heatmap') {
      toggleHeatmap();
    } else if (featureKey === 'blind') {
      if (!BlindChartEngine) return;
      if (BlindChartEngine.isActive()) BlindChartEngine.disable(false);
      else BlindChartEngine.requestEnable();
    } else if (featureKey === 'prop') {
      if (PropFirmEngine && typeof PropFirmEngine.openSetupPage === 'function') {
        PropFirmEngine.openSetupPage();
      }
    } else if (featureKey === 'live') {
      if (!LiveCandleEngine) return;
      if (!AppState.rawCandles?.length && !LiveCandleEngine.isEnabled()) {
        UIController?.showToast?.('Import a CSV file first to enable Live Candle');
        return;
      }
      if (LiveCandleEngine.isEnabled()) LiveCandleEngine.disable(false);
      else LiveCandleEngine.enable();
    }
    state.sigs.special = '';
    scheduleSync();
  }

  function toggleHeatmap() {
    const { HeatmapEngine, AppState, UIController, SubscriptionEngine } = state.app;
    if (!HeatmapEngine) return;
    if (!SubscriptionEngine?.hasPremiumAccess?.() && !HeatmapEngine.isOpen) {
      openUpgradeModal();
      return;
    }
    if (HeatmapEngine.isOpen) {
      HeatmapEngine.close();
    } else {
      if (!AppState.rawCandles.length) {
        UIController.showToast('Import a CSV file first to open Heatmap');
        return;
      }
      HeatmapEngine.open();
    }
    state.sigs.special = '';
    scheduleSync();
  }

  function bindTopbarAndSpecialEvents() {
    const { UIController, ReplayEngine, SpecialToolsEngine, SubscriptionEngine, AppState } = state.app;
    const e = state.els;

    if (e.brandWrap) {
      e.brandWrap.addEventListener('click', (ev) => {
        if (ev.target && ev.target.closest('#headerLogoBtn')) return;
        document.getElementById('headerLogoBtn')?.click();
      });
      e.brandWrap.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          document.getElementById('headerLogoBtn')?.click();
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
        if (!requireCsvForReplay()) return;
        if (!AppState.replay.active) ReplayEngine.enter();
        ReplayEngine.enterCutMode();
        scheduleSync();
      });
    }
    if (e.rplConfirmCutBtn) {
      e.rplConfirmCutBtn.addEventListener('click', () => {
        if (!requireCsvForReplay()) return;
        ReplayEngine.confirmCut();
        scheduleSync();
      });
    }
    if (e.rplBackBtn) {
      e.rplBackBtn.addEventListener('click', () => {
        if (!requireCsvForReplay()) return;
        if (!AppState.replay.active) ReplayEngine.enter();
        ReplayEngine.stepBackward();
        scheduleSync();
      });
    }
    if (e.rplPlayBtn) {
      e.rplPlayBtn.addEventListener('click', () => {
        if (!requireCsvForReplay()) return;
        if (!AppState.replay.active) ReplayEngine.enter();
        ReplayEngine.togglePlay();
        scheduleSync();
      });
    }
    if (e.rplFwdBtn) {
      e.rplFwdBtn.addEventListener('click', () => {
        if (!requireCsvForReplay()) return;
        if (!AppState.replay.active) ReplayEngine.enter();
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
        if (!AppState.replay.active) {
          UIController.showToast('Already on latest live bar', 1400);
          return;
        }
        ReplayEngine.exit();
        scheduleSync();
      });
    }

    if (e.premiumBtn) {
      e.premiumBtn.addEventListener('click', () => {
        if (SubscriptionEngine?.isAdmin?.()) {
          SubscriptionEngine.openAdminModal();
          return;
        }
        if (SubscriptionEngine?.hasPremiumAccess?.() && SpecialToolsEngine?.openPage) {
          SpecialToolsEngine.openPage();
          return;
        }
        openUpgradeModal();
      });
    }

    if (e.accountBtn) e.accountBtn.addEventListener('click', () => UIController.openDrawer('settings'));
    if (e.settingsBtn) e.settingsBtn.addEventListener('click', () => UIController.openDrawer('settings'));
    if (e.toggleRightBtn) e.toggleRightBtn.addEventListener('click', () => toggleRightDock());
    if (e.toggleBottomBtn) e.toggleBottomBtn.addEventListener('click', () => toggleBottomDock());

    if (e.specialBar) {
      e.specialBar.addEventListener('click', (ev) => {
        const featBtn = ev.target.closest('[data-sf-feature]');
        if (featBtn) {
          handleSpecialFeatureClick(featBtn.dataset.sfFeature);
        }
      });
    }

    if (e.trialPill) {
      e.trialPill.addEventListener('click', () => {
        if (SubscriptionEngine?.isAdmin?.()) {
          SubscriptionEngine.openAdminModal();
          return;
        }
        const accessType = SubscriptionEngine?.getAccessType ? SubscriptionEngine.getAccessType() : 'none';
        if (accessType === 'paid' && SpecialToolsEngine?.openPage) {
          SpecialToolsEngine.openPage();
          return;
        }
        openUpgradeModal();
      });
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

  function bindRailAndFabEvents() {
    const {
      AppState,
      UIController,
      DrawingEngine,
      CanvasEngine,
      PersistenceEngine,
      ReplayEngine,
      SpecialToolsLiveEngine
    } = state.app;
    const railScroll = document.getElementById('deskRailScroll');
    const rail = state.els.rail;
    const tip = state.els.tooltip;
    const e = state.els;

    if (railScroll) {
      railScroll.addEventListener('click', (ev) => {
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
    }

    if (e.circularFab) {
      e.circularFab.addEventListener('click', (ev) => {
        ev.stopPropagation();
        setFabMenuOpen(!state.fabMenuOpen);
      });
    }
    if (e.fmCloseBtn) e.fmCloseBtn.addEventListener('click', () => setFabMenuOpen(false));
    if (e.fmDrawingsBtn) e.fmDrawingsBtn.addEventListener('click', () => { setFabMenuOpen(false); UIController.openDrawer('drawings'); });
    if (e.fmOrderDockBtn) e.fmOrderDockBtn.addEventListener('click', () => { setFabMenuOpen(false); toggleRightDock(); });
    if (e.fmPositionsBtn) {
      e.fmPositionsBtn.addEventListener('click', () => {
        setFabMenuOpen(false);
        toggleBottomDock(false);
        setBottomTab('positions');
      });
    }
    if (e.fmReplayBtn) e.fmReplayBtn.addEventListener('click', () => { setFabMenuOpen(false); ReplayEngine.toggle(); scheduleSync(); });
    if (e.fmSpecialBtn) {
      e.fmSpecialBtn.addEventListener('click', () => {
        setFabMenuOpen(false);
        if (SpecialToolsLiveEngine && typeof SpecialToolsLiveEngine.handleEntryClick === 'function') {
          SpecialToolsLiveEngine.handleEntryClick();
        } else {
          openUpgradeModal();
        }
      });
    }
    if (e.fmHeatmapBtn) e.fmHeatmapBtn.addEventListener('click', () => { setFabMenuOpen(false); toggleHeatmap(); });
    if (e.fmSettingsBtn) e.fmSettingsBtn.addEventListener('click', () => { setFabMenuOpen(false); UIController.openDrawer('settings'); });
    if (e.fmImportBtn) e.fmImportBtn.addEventListener('click', () => { setFabMenuOpen(false); document.getElementById('csvFileInput')?.click(); });
    if (e.fmFindBtn) e.fmFindBtn.addEventListener('click', () => { setFabMenuOpen(false); UIController.openCsvGuide({ focusFinder: true }); });
    if (e.fmGuideBtn) e.fmGuideBtn.addEventListener('click', () => { setFabMenuOpen(false); UIController.openCsvGuide(); });
    if (e.fmExportBtn) e.fmExportBtn.addEventListener('click', () => { setFabMenuOpen(false); UIController.openExportQuantModal(); });
    if (e.fmOhlcBtn) {
      e.fmOhlcBtn.addEventListener('click', () => {
        state.layout.showOhlc = !state.layout.showOhlc;
        applyOhlcVisibility();
        saveLayout();
        UIController.showToast(state.layout.showOhlc ? 'OHLC overlay shown' : 'OHLC overlay hidden', 1500);
      });
    }
    if (e.fmThemeBtn) {
      e.fmThemeBtn.addEventListener('click', () => {
        const next = AppState.settings.themeMode === 'dark' ? 'light' : 'dark';
        if (typeof UIController.setThemeMode === 'function') {
          UIController.setThemeMode(next);
        }
        syncFabMenuThemeLabel();
        scheduleSync();
      });
    }
    if (e.fabMenu) {
      e.fabMenu.addEventListener('click', (ev) => {
        const motionBtn = ev.target.closest('[data-fm-motion]');
        if (!motionBtn) return;
        const mode = motionBtn.dataset.fmMotion;
        if (!VALID_MOTION_MODES.includes(mode)) return;
        state.layout.motionMode = mode;
        applyMotionMode();
        saveLayout();
      });
    }

    document.addEventListener('pointerdown', (ev) => {
      if (!state.fabMenuOpen) return;
      if (e.fabMenu && e.fabMenu.contains(ev.target)) return;
      if (e.circularFab && e.circularFab.contains(ev.target)) return;
      setFabMenuOpen(false);
    });

    if (tip && rail) {
      rail.addEventListener('pointerover', (ev) => {
        if (state.fabMenuOpen) return;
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
      if (railScroll) {
        railScroll.addEventListener('scroll', () => tip.classList.remove('visible'), { passive: true });
      }
    }
  }

  function prefillPendingPriceIfEmpty() {
    const e = state.els;
    const bar = state.app?.TradingEngine?.getCurrentMarketBar?.();
    const px = bar && Number.isFinite(Number(bar.close)) ? Number(bar.close) : NaN;
    if (e.pendPrice && !String(e.pendPrice.value || '').trim() && Number.isFinite(px)) {
      e.pendPrice.value = String(px);
    }
    if (e.pendLots && !String(e.pendLots.value || '').trim()) {
      const sz = state.app?.AppState?.trading?.ticket?.size || 0.3;
      e.pendLots.value = Number(sz).toFixed(2);
    }
  }

  function prefillRiskCalcIfEmpty() {
    const e = state.els;
    const bar = state.app?.TradingEngine?.getCurrentMarketBar?.();
    const px = bar && Number.isFinite(Number(bar.close)) ? Number(bar.close) : NaN;
    if (e.rcEntry && !String(e.rcEntry.value || '').trim() && Number.isFinite(px)) {
      e.rcEntry.value = String(px);
    }
    if (e.rcSl && !String(e.rcSl.value || '').trim() && Number.isFinite(px)) {
      const offset = Math.max(px * 0.0025, 0.0001);
      e.rcSl.value = (px - offset).toFixed(px >= 100 ? 2 : 5);
    }
  }

  function computeRiskCalc() {
    const { TradingEngine, AppState } = state.app;
    const e = state.els;
    if (!e.rcRiskAmt || !e.rcTpAmt || !e.rcLots || !e.rcMargin) return;
    const metrics = TradingEngine.getAccountMetrics();
    const balance = Number.isFinite(metrics.balance) ? metrics.balance : 0;
    if (e.rcBalanceMeta) e.rcBalanceMeta.textContent = TradingEngine.formatCurrency(balance);

    const riskPct = Number(e.rcRiskPct?.value);
    const rr = Number(e.rcRr?.value);
    const entry = Number(e.rcEntry?.value);
    const sl = Number(e.rcSl?.value);

    const validPct = Number.isFinite(riskPct) && riskPct > 0 ? Math.min(riskPct, 100) : NaN;
    const validRr = Number.isFinite(rr) && rr > 0 ? rr : NaN;
    const riskAmt = Number.isFinite(validPct) ? balance * (validPct / 100) : NaN;
    const dist = (Number.isFinite(entry) && entry > 0 && Number.isFinite(sl) && sl > 0) ? Math.abs(entry - sl) : NaN;

    e.rcRiskAmt.textContent = Number.isFinite(riskAmt) ? TradingEngine.formatCurrency(-riskAmt, true) : '--';
    e.rcTpAmt.textContent = (Number.isFinite(riskAmt) && Number.isFinite(validRr))
      ? TradingEngine.formatCurrency(riskAmt * validRr, true)
      : '--';

    if (!Number.isFinite(riskAmt) || !Number.isFinite(dist) || dist <= 0) {
      e.rcLots.textContent = '--';
      e.rcMargin.textContent = '$0.00';
      state.riskCalcLastLots = null;
      return;
    }

    const contractSize = TradingEngine.resolveContractSize(entry, AppState.symbol);
    const rawLots = riskAmt / (dist * (contractSize > 0 ? contractSize : 1));
    const normLots = TradingEngine.normalizeLotSize(rawLots, 0.01, 500);
    if (!Number.isFinite(normLots) || normLots <= 0) {
      e.rcLots.textContent = '--';
      e.rcMargin.textContent = '$0.00';
      state.riskCalcLastLots = null;
      return;
    }
    const lev = TradingEngine.getActiveLeverage();
    const estMargin = TradingEngine.calculateRequiredMargin(normLots, entry, contractSize, AppState.symbol, lev);
    state.riskCalcLastLots = normLots;
    e.rcLots.textContent = normLots.toFixed(2);
    e.rcMargin.textContent = TradingEngine.formatCurrency(estMargin);
  }

  function placePendingOrder() {
    const { AppState, TradingEngine, UIController } = state.app;
    const e = state.els;
    if (!hasLoadedCsv()) {
      UIController.showToast('Import CSV data first');
      return;
    }
    const type = String(e.pendType?.value || '');
    const meta = PENDING_TYPES[type];
    if (!meta) return;
    const triggerPrice = Number(e.pendPrice?.value);
    const lots = TradingEngine.normalizeLotSize(e.pendLots?.value, 0.01, 500);
    if (!Number.isFinite(triggerPrice) || triggerPrice <= 0) {
      UIController.showToast('Enter a valid trigger price > 0');
      return;
    }
    if (!Number.isFinite(lots) || lots <= 0) {
      UIController.showToast('Enter a valid lot size > 0');
      return;
    }
    const rawSl = String(e.pendSl?.value || '').trim();
    const rawTp = String(e.pendTp?.value || '').trim();
    const slPrice = rawSl ? Number(rawSl) : null;
    const tpPrice = rawTp ? Number(rawTp) : null;
    if (slPrice !== null && (!Number.isFinite(slPrice) || slPrice <= 0)) {
      UIController.showToast('Invalid Stop Loss price');
      return;
    }
    if (tpPrice !== null && (!Number.isFinite(tpPrice) || tpPrice <= 0)) {
      UIController.showToast('Invalid Take Profit price');
      return;
    }
    if (slPrice !== null) {
      if (meta.side === 'long' && slPrice >= triggerPrice) {
        UIController.showToast('Long Stop Loss must be below trigger price');
        return;
      }
      if (meta.side === 'short' && slPrice <= triggerPrice) {
        UIController.showToast('Short Stop Loss must be above trigger price');
        return;
      }
    }
    if (tpPrice !== null) {
      if (meta.side === 'long' && tpPrice <= triggerPrice) {
        UIController.showToast('Long Take Profit must be above trigger price');
        return;
      }
      if (meta.side === 'short' && tpPrice >= triggerPrice) {
        UIController.showToast('Short Take Profit must be below trigger price');
        return;
      }
    }

    const order = {
      id: `pnd_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      accountEmail: activeEmail(),
      symbol: String(AppState.symbol || 'CSV').toUpperCase(),
      type,
      side: meta.side,
      triggerPrice,
      lots,
      slPrice,
      tpPrice,
      createdAt: Date.now()
    };
    state.pendingOrders.unshift(order);
    savePendingOrders();
    if (e.pendSl) e.pendSl.value = '';
    if (e.pendTp) e.pendTp.value = '';
    UIController.showToast(`${meta.label} staged @ ${fmtPx(triggerPrice)} (${lots.toFixed(2)} lots)`, 2200, 'success');
    state.sigs.bottom = '';
    state.sigs.pendingBadge = '';
    scheduleSync();
    if (state.layout.bottomTab !== 'pending' && !state.layout.bottomCollapsed) {
      setBottomTab('pending');
    }
  }

  function bindRightDockEvents() {
    const { AppState, TradingEngine, UIController, CanvasEngine } = state.app;
    const e = state.els;

    if (e.rightCloseBtn) e.rightCloseBtn.addEventListener('click', () => toggleRightDock(true));

    if (e.orderModeBar) {
      e.orderModeBar.addEventListener('click', (ev) => {
        const btn = ev.target.closest('[data-order-mode]');
        if (!btn) return;
        const next = btn.dataset.orderMode;
        if (!VALID_ORDER_MODES.includes(next)) return;
        state.layout.orderMode = next;
        syncOrderModeUI();
        saveLayout();
      });
    }

    if (e.oneClickSwitch) {
      e.oneClickSwitch.addEventListener('click', () => {
        state.layout.oneClickEnabled = !state.layout.oneClickEnabled;
        syncOneClickUI();
        saveLayout();
        UIController.showToast(
          state.layout.oneClickEnabled
            ? 'One-Click Trading enabled (instant execution)'
            : 'One-Click Trading off (double-tap to confirm)',
          2000
        );
      });
    }

    if (e.orderTicketHost) {
      e.orderTicketHost.addEventListener('click', (ev) => {
        const btn = ev.target.closest('#mt5BuyBtn, #mt5SellBtn');
        if (!btn) return;
        if (state.layout.oneClickEnabled || state.armedBypass) {
          state.armedBypass = false;
          disarmOrderButtons();
          return;
        }
        const side = btn.id === 'mt5BuyBtn' ? 'long' : 'short';
        if (state.armedSide === side) {
          disarmOrderButtons();
          state.armedBypass = true;
          return;
        }
        ev.preventDefault();
        ev.stopPropagation();
        disarmOrderButtons();
        state.armedSide = side;
        btn.classList.add('desk-armed');
        UIController.showToast(`Tap ${side === 'long' ? 'BUY' : 'SELL'} again to confirm order`, 2200);
        state.armTimer = setTimeout(disarmOrderButtons, ARM_TIMEOUT_MS);
      }, true);

      e.orderTicketHost.addEventListener('input', () => scheduleSync());
      e.orderTicketHost.addEventListener('click', () => scheduleSync());
    }

    if (e.placePendingBtn) e.placePendingBtn.addEventListener('click', placePendingOrder);

    [e.rcRiskPct, e.rcRr, e.rcEntry, e.rcSl].forEach((input) => {
      if (input) input.addEventListener('input', computeRiskCalc);
    });

    if (e.rcApplyBtn) {
      e.rcApplyBtn.addEventListener('click', () => {
        if (!Number.isFinite(state.riskCalcLastLots) || state.riskCalcLastLots <= 0) {
          UIController.showToast('Enter valid entry, stop loss, and risk % first');
          return;
        }
        AppState.trading.ticket.size = state.riskCalcLastLots;
        const lotInput = document.getElementById('mt5LotInput');
        if (lotInput) lotInput.value = TradingEngine.formatLotDisplay ? TradingEngine.formatLotDisplay(state.riskCalcLastLots, 2) : state.riskCalcLastLots.toFixed(2);
        TradingEngine.scheduleSaveState?.(200);
        TradingEngine.syncUI();
        CanvasEngine.requestRender();
        state.layout.orderMode = 'market';
        syncOrderModeUI();
        saveLayout();
        scheduleSync();
        UIController.showToast(`Applied ${state.riskCalcLastLots.toFixed(2)} lots to Market ticket`, 1800, 'success');
      });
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
    if (e.levApplyBtn) e.levApplyBtn.addEventListener('click', commitLevInput);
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

  function cancelPendingOrder(orderId) {
    const before = state.pendingOrders.length;
    state.pendingOrders = state.pendingOrders.filter((o) => o.id !== orderId);
    if (state.pendingOrders.length !== before) {
      savePendingOrders();
      state.app?.UIController?.showToast?.('Pending order cancelled', 1500);
      state.sigs.bottom = '';
      state.sigs.pendingBadge = '';
      scheduleSync();
    }
  }

  function cancelAllPendingOrders() {
    const email = activeEmail();
    const before = state.pendingOrders.length;
    state.pendingOrders = state.pendingOrders.filter((o) => (o.accountEmail || 'guest') !== email);
    if (state.pendingOrders.length !== before) {
      savePendingOrders();
      state.app?.UIController?.showToast?.('All pending orders cancelled', 1600);
      state.sigs.bottom = '';
      state.sigs.pendingBadge = '';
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

    if (e.bottomCollapseBtn) e.bottomCollapseBtn.addEventListener('click', () => toggleBottomDock());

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

        const cancelPend = ev.target.closest('[data-desk-cancel-pend]');
        if (cancelPend) {
          cancelPendingOrder(cancelPend.dataset.deskCancelPend);
          return;
        }
        if (ev.target.closest('[data-desk-cancel-all-pend]')) {
          cancelAllPendingOrders();
          return;
        }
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
      return Boolean(types && Array.from(types).includes('Files'));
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
      if (file && UIController?.loadCSVFile) UIController.loadCSVFile(file);
    });

    const canvas = document.getElementById('chartCanvas');
    if (canvas) {
      canvas.addEventListener('mousedown', (ev) => {
        if (ev.button === 0 && !state.app.AppState.activeTool) vp.classList.add('desk-panning');
      });
      window.addEventListener('mouseup', () => vp.classList.remove('desk-panning'));
    }
  }

  function isEditableTarget(el) {
    if (!el || !(el instanceof Element)) return false;
    const tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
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
    if (state.fabMenuOpen) {
      setFabMenuOpen(false);
      return;
    }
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
      return Boolean(el && (el.classList.contains('open') || el.classList.contains('visible') || el.classList.contains('active')));
    };

    if (isOpen('colorPaletteBackdrop') && UIController.closeColorPalette) { UIController.closeColorPalette(); return; }
    if (isOpen('textAnnotModalBackdrop')) {
      if (DrawingEngine && typeof DrawingEngine.closeTextAnnotModal === 'function') {
        DrawingEngine.closeTextAnnotModal();
      } else {
        const cancelBtn = document.getElementById('textAnnotCancelBtn');
        if (cancelBtn) cancelBtn.click();
        else document.getElementById('textAnnotModalBackdrop')?.classList.remove('open');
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

  function watchDprChanges() {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const bind = () => {
      if (state.dprMediaQuery && state.dprMediaQuery.removeEventListener) {
        state.dprMediaQuery.removeEventListener('change', onChange);
      }
      const dpr = window.devicePixelRatio || 1;
      const mq = window.matchMedia(`(resolution: ${dpr}dppx)`);
      state.dprMediaQuery = mq;
      if (mq.addEventListener) mq.addEventListener('change', onChange);
    };
    const onChange = () => {
      requestCanvasResize();
      if (state.fabMenuOpen) syncFabMenuDiagnostics();
      bind();
    };
    bind();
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

    window.addEventListener('beforeunload', () => {
      if (state.trialTimer !== null) {
        clearInterval(state.trialTimer);
        state.trialTimer = null;
      }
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
    window.addEventListener('resize', () => {
      updateResponsiveClasses();
      requestCanvasResize();
    }, { passive: true });

    if (typeof window !== 'undefined' && window.visualViewport) {
      window.visualViewport.addEventListener('resize', () => {
        updateResponsiveClasses();
        requestCanvasResize();
      }, { passive: true });
    }

    if (typeof ResizeObserver !== 'undefined') {
      try {
        state.resizeObserver = new ResizeObserver(() => {
          updateResponsiveClasses();
          requestCanvasResize();
        });
        state.resizeObserver.observe(document.documentElement);
      } catch (err) {
        console.warn('[FxFineDesktopWeb] ResizeObserver unavailable:', err && err.message ? err.message : err);
      }
    }

    watchDprChanges();

    if (typeof MutationObserver !== 'undefined') {
      const appRoot = state.els.appRoot;
      if (appRoot) {
        new MutationObserver(() => {
          state.sigs.bottom = '';
          updateResponsiveClasses();
          scheduleSync();
          requestCanvasResize();
        }).observe(appRoot, { attributes: true, attributeFilter: ['class'] });
      }
      const hmPage = document.getElementById('heatmapPage');
      if (hmPage) {
        new MutationObserver(() => {
          state.sigs.special = '';
          scheduleSync();
        }).observe(hmPage, { attributes: true, attributeFilter: ['class'] });
      }
      new MutationObserver(() => {
        state.sigs.bottom = '';
        syncFabMenuThemeLabel();
        scheduleSync();
      }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    }

    if (state.trialTimer === null) {
      state.trialTimer = setInterval(() => {
        state.sigs.special = '';
        state.sigs.topbar = '';
        scheduleSync();
      }, TRIAL_REFRESH_MS);
    }
  }

  function syncTopbar() {
    const { AppState, SubscriptionEngine, HeatmapEngine } = state.app;
    const e = state.els;
    const isAdmin = Boolean(SubscriptionEngine?.isAdmin?.());
    const hasPro = Boolean(SubscriptionEngine?.hasPremiumAccess?.());
    const accessType = SubscriptionEngine?.getAccessType ? SubscriptionEngine.getAccessType() : 'none';
    const pending = (!hasPro && !isAdmin && SubscriptionEngine?.getLatestPendingRequestForUser)
      ? Boolean(SubscriptionEngine.getLatestPendingRequestForUser())
      : false;
    const hmOpen = Boolean(HeatmapEngine?.isOpen);
    const userName = String(AppState.auth?.name || AppState.auth?.email || 'Account').trim();
    const offline = typeof navigator !== 'undefined' && navigator.onLine === false;
    const syncStatus = AppState.auth?.syncStatus || 'idle';
    const sig = `${isAdmin}|${hasPro}|${accessType}|${pending}|${hmOpen}|${userName}|${offline}|${syncStatus}`;
    if (sig === state.sigs.topbar) return;
    state.sigs.topbar = sig;

    if (e.fmHeatmapLabel) e.fmHeatmapLabel.textContent = hmOpen ? 'Close Liquidity Heatmap' : 'Liquidity Heatmap';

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

    if (state.fabMenuOpen) syncFabMenuDiagnostics();
  }

  function syncSpecialBar() {
    const { SubscriptionEngine, HeatmapEngine, BlindChartEngine, AppState, LiveCandleEngine } = state.app;
    const e = state.els;
    if (!e.specialBar) return;

    const isAdmin = Boolean(SubscriptionEngine?.isAdmin?.());
    const hasPro = Boolean(SubscriptionEngine?.hasPremiumAccess?.());
    const accessType = SubscriptionEngine?.getAccessType ? SubscriptionEngine.getAccessType() : 'none';
    const remShort = SubscriptionEngine?.getRemainingShortLabel ? String(SubscriptionEngine.getRemainingShortLabel()) : '';
    const hmOn = Boolean(HeatmapEngine?.isOpen);
    const blindOn = Boolean(BlindChartEngine?.isActive?.());
    const propOn = Boolean(AppState?.specialTools?.propFirm?.enabled);
    const liveOn = Boolean(LiveCandleEngine?.isEnabled?.());

    const sig = `${isAdmin}|${hasPro}|${accessType}|${remShort}|${hmOn}|${blindOn}|${propOn}|${liveOn}`;
    if (sig === state.sigs.special) return;
    state.sigs.special = sig;

    const activeMap = { heatmap: hmOn, blind: blindOn, prop: propOn, live: liveOn };
    e.specialBar.querySelectorAll('[data-sf-feature]').forEach((btn) => {
      const key = btn.dataset.sfFeature;
      const locked = !hasPro;
      const active = !locked && Boolean(activeMap[key]);
      btn.classList.toggle('locked', locked);
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (e.trialPill) {
      e.trialPill.classList.remove('pro', 'locked');
      if (isAdmin) {
        e.trialPill.classList.add('pro');
        e.trialPill.textContent = 'Users Hub · Lifetime';
      } else if (accessType === 'paid') {
        e.trialPill.classList.add('pro');
        e.trialPill.textContent = remShort ? `PRO · ${remShort}` : 'PRO Active';
      } else if (accessType === 'trial') {
        e.trialPill.textContent = remShort ? `3d Trial · ${remShort}` : '3d Trial Active';
      } else {
        e.trialPill.classList.add('locked');
        e.trialPill.textContent = 'Unlock PRO · ₹99';
      }
    }
  }

  function syncReplay() {
    const { AppState } = state.app;
    const rpl = AppState.replay;
    const e = state.els;
    const total = Array.isArray(AppState.fullCandles) ? AppState.fullCandles.length : 0;
    const cur = total === 0
      ? 0
      : rpl.awaitingCut
        ? ((rpl.hoverCutIdx || 0) + 1)
        : rpl.active
          ? ((rpl.cutoffIdx || 0) + 1)
          : total;
    const sig = `${rpl.active}|${rpl.awaitingCut}|${rpl.playing}|${rpl.speed}|${cur}|${total}`;
    if (sig === state.sigs.replay) return;
    state.sigs.replay = sig;

    if (e.replayCluster) e.replayCluster.classList.toggle('active', Boolean(rpl.active));
    if (e.rplToggleBtn) e.rplToggleBtn.classList.toggle('active', Boolean(rpl.active));
    if (e.rplCutBtn) e.rplCutBtn.classList.toggle('active', Boolean(rpl.awaitingCut));
    if (e.rplConfirmCutBtn) e.rplConfirmCutBtn.style.display = rpl.awaitingCut ? 'inline-flex' : 'none';
    if (e.rplPlayBtn) {
      e.rplPlayBtn.innerHTML = rpl.playing ? ICONS.pause : ICONS.play;
      e.rplPlayBtn.classList.toggle('primary', Boolean(rpl.playing));
      e.rplPlayBtn.title = rpl.playing ? 'Pause replay (Space)' : 'Play replay (Space)';
    }
    if (e.rplSpeedBtn) e.rplSpeedBtn.textContent = `${rpl.speed}x`;
    if (e.rplCounter) e.rplCounter.textContent = `${cur}/${total}`;
  }

  function syncRail() {
    const { AppState } = state.app;
    const rail = state.els.rail;
    if (!rail) return;
    const sig = `${AppState.activeTool || ''}|${Boolean(AppState.crosshairMode)}|${Boolean(AppState.settings.magnetMode)}|${Boolean(AppState.settings.drawingsHidden)}|${Boolean(AppState.settings.drawingsLocked)}`;
    if (sig === state.sigs.rail) return;
    state.sigs.rail = sig;

    rail.querySelectorAll('[data-rail-tool]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.railTool === AppState.activeTool);
    });
    rail.querySelector('[data-rail-action="crosshair"]')?.classList.toggle('active', Boolean(AppState.crosshairMode));
    rail.querySelector('[data-rail-action="magnet"]')?.classList.toggle('active', Boolean(AppState.settings.magnetMode));
    const hideBtn = rail.querySelector('[data-rail-action="hideDrawings"]');
    if (hideBtn) {
      hideBtn.classList.toggle('warn-active', Boolean(AppState.settings.drawingsHidden));
      hideBtn.innerHTML = AppState.settings.drawingsHidden ? ICONS.eyeOff : ICONS.eye;
      hideBtn.dataset.tip = AppState.settings.drawingsHidden ? 'Show All Drawings' : 'Hide All Drawings';
    }
    const lockBtn = rail.querySelector('[data-rail-action="lockDrawings"]');
    if (lockBtn) {
      lockBtn.classList.toggle('warn-active', Boolean(AppState.settings.drawingsLocked));
      lockBtn.innerHTML = AppState.settings.drawingsLocked ? ICONS.lock : ICONS.unlock;
      lockBtn.dataset.tip = AppState.settings.drawingsLocked ? 'Unlock All Drawings' : 'Lock All Drawings';
    }
  }

  function fmtPx(price) {
    if (price === null || price === undefined || !Number.isFinite(Number(price))) return '--';
    return state.app?.CanvasEngine?.formatDisplayPrice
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
    const pendingCount = getScopedPendingOrders(false).length;

    const pendBadgeSig = `${pendingCount}|${state.layout.orderMode}`;
    if (pendBadgeSig !== state.sigs.pendingBadge) {
      state.sigs.pendingBadge = pendBadgeSig;
      if (e.pendingMeta) e.pendingMeta.textContent = `${pendingCount} active`;
      if (e.tabCountPend) e.tabCountPend.textContent = String(pendingCount);
    }

    const riskSig = [
      AppState.symbol,
      lev,
      effSize,
      tkt.contractMode,
      previewSide,
      Number.isFinite(px) ? px.toFixed(6) : 'na',
      estMargin.toFixed(2),
      metrics.freeMargin.toFixed(2),
      metrics.balance.toFixed(2),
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
      if (e.levInput && document.activeElement !== e.levInput) e.levInput.value = String(lev);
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
            <span class="desk-num" style="color:var(--desk-buy-text);">B: SL ${fmtPx(longPrev.slPrice)} / TP ${fmtPx(longPrev.tpPrice)}</span>
            <span class="desk-num" style="color:var(--desk-sell-text);">S: SL ${fmtPx(shortPrev.slPrice)} / TP ${fmtPx(shortPrev.tpPrice)}</span>
          `;
        } else {
          e.dualPreviewRow.innerHTML = '<span class="desk-num" style="color:var(--desk-text-dim);">Load CSV for live risk preview</span>';
        }
      }

      if (state.layout.orderMode === 'risk') computeRiskCalc();
    }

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
      return `${toolbar}<div class="desk-empty-note">No active positions. Use the right Order &amp; Risk dock to place a BUY or SELL order.</div>`;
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

  function renderBottomPending() {
    const orders = getScopedPendingOrders(false);
    const toolbar = `
      <div class="desk-pane-toolbar">
        <div class="desk-pane-summary">
          <span>Pending Orders: <strong>${orders.length}</strong></span>
          <span style="color:var(--desk-text-dim);font-size:10.5px;">Isolated on Web · triggers automatically on Replay step</span>
        </div>
        ${orders.length ? `<button type="button" class="desk-mini-btn close" data-desk-cancel-all-pend style="margin-left:0;">Cancel All (${orders.length})</button>` : ''}
      </div>
    `;
    if (!orders.length) {
      return `${toolbar}<div class="desk-empty-note">No pending Limit/Stop orders queued. Switch the right dock to Pending to stage one.</div>`;
    }
    const rows = orders.map((o) => {
      const meta = PENDING_TYPES[o.type] || { label: o.type, side: 'long' };
      const isLong = meta.side === 'long';
      return `
        <tr>
          <td><strong>${esc(o.symbol)}</strong></td>
          <td><span class="desk-side-tag ${isLong ? 'long' : 'short'}">${esc(meta.label)}</span></td>
          <td class="num">${Number(o.lots).toFixed(2)}</td>
          <td class="num">${fmtPx(o.triggerPrice)}</td>
          <td class="num">${o.slPrice !== null ? fmtPx(o.slPrice) : '--'}</td>
          <td class="num">${o.tpPrice !== null ? fmtPx(o.tpPrice) : '--'}</td>
          <td class="num" style="color:var(--desk-text-muted);">${esc(formatUtcShort(Math.floor((o.createdAt || Date.now()) / 1000)))}</td>
          <td class="num"><button type="button" class="desk-mini-btn close" data-desk-cancel-pend="${esc(o.id)}" style="margin-left:0;">Cancel</button></td>
        </tr>
      `;
    }).join('');
    return `
      ${toolbar}
      <div class="desk-table-wrap">
        <table class="desk-table">
          <thead>
            <tr>
              <th>Symbol</th><th>Type</th><th class="num">Lots</th><th class="num">Trigger</th>
              <th class="num">SL</th><th class="num">TP</th><th class="num">Placed UTC</th><th class="num">Action</th>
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
          ${visibleHist.length ? '<button type="button" class="desk-mini-btn" data-desk-export-quant>Export Quant CSV</button>' : ''}
          ${visibleHist.length ? '<button type="button" class="desk-mini-btn close" data-desk-clear-history style="margin-left:0;">Clear History</button>' : ''}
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
                ? '<span class="desk-dock-badge" style="color:var(--desk-accent-text);">Active</span>'
                : `<button type="button" class="desk-mini-btn" data-desk-switch-ds="${esc(entry.id)}">${entry.hasCompactCandles ? 'Switch' : 'Open'}</button>`}
            </div>
          `;
        }).join('')
      : '<div class="desk-empty-note">No saved Web CSV snapshots yet. Android CSV snapshots are kept strictly separate.</div>';

    return `
      <div class="desk-ds-grid">
        <div class="desk-card" style="gap:10px;">
          <div class="desk-card-head">
            <span class="desk-card-label">Active Dataset</span>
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
            <span class="desk-card-label">Saved Workspaces</span>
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
    const pendOrders = getScopedPendingOrders(false);
    const visibleHist = (AppState.trading.history || []).filter((tr) => tr && !TradingEngine.isZeroPnl(tr.pnl));
    const dsCount = Object.keys(AppState.datasetsById || {}).length;
    const tab = state.layout.bottomTab;

    const tabSig = `${tab}|${openPos.length}|${pendOrders.length}|${visibleHist.length}|${dsCount}`;
    if (tabSig !== state.sigs.tabs) {
      state.sigs.tabs = tabSig;
      if (e.tabCountPos) e.tabCountPos.textContent = String(openPos.length);
      if (e.tabCountPend) e.tabCountPend.textContent = String(pendOrders.length);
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
    const theme = AppState.settings.themeMode === 'dark' ? 'dark' : 'light';
    const drawerIsTrading = UIController.currentDrawer === 'trading';

    let bodySig = '';
    if (tab === 'positions') {
      bodySig = `pos|${metrics.floatingPnL.toFixed(2)}|${metrics.usedMargin.toFixed(2)}|` + openPos.map((p) => {
        const st = TradingEngine.getPositionStats(p, bar);
        return `${p.id}|${p.slPrice}|${p.tpPrice}|${Number(st.floatingPnL || 0).toFixed(2)}`;
      }).join(';');
    } else if (tab === 'pending') {
      bodySig = `pend|${pendOrders.map((o) => `${o.id}|${o.triggerPrice}|${o.lots}|${o.slPrice}|${o.tpPrice}`).join(';')}`;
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
    } else if (tab === 'pending') {
      e.bottomBody.innerHTML = renderBottomPending();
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

  function onBarRevealed(bar) {
    if (!state.initialized || !state.app || !bar) return;
    const high = Number(bar.high);
    const low = Number(bar.low);
    const close = Number(bar.close);
    if (!Number.isFinite(high) || !Number.isFinite(low) || !Number.isFinite(close)) return;

    const email = activeEmail();
    const sym = String(state.app.AppState?.symbol || '').trim().toUpperCase();
    const remaining = [];
    const triggered = [];

    for (const order of state.pendingOrders) {
      if ((order.accountEmail || 'guest') !== email || String(order.symbol || '').trim().toUpperCase() !== sym) {
        remaining.push(order);
        continue;
      }
      const trig = Number(order.triggerPrice);
      const hit = (order.type === 'buy_limit' && low <= trig) ||
        (order.type === 'sell_limit' && high >= trig) ||
        (order.type === 'buy_stop' && high >= trig) ||
        (order.type === 'sell_stop' && low <= trig);
      if (hit) triggered.push(order);
      else remaining.push(order);
    }

    if (!triggered.length) return;
    state.pendingOrders = remaining;
    savePendingOrders();

    const { TradingEngine, AppState, UIController } = state.app;
    const prevSize = AppState.trading.ticket.size;

    for (const order of triggered) {
      const meta = PENDING_TYPES[order.type] || { label: order.type, side: order.side };
      try {
        AppState.trading.ticket.size = order.lots;
        const slArg = (order.slPrice !== null && Number.isFinite(Number(order.slPrice))) ? Number(order.slPrice) : null;
        const tpArg = (order.tpPrice !== null && Number.isFinite(Number(order.tpPrice))) ? Number(order.tpPrice) : null;
        const validSl = slArg !== null && ((order.side === 'long' && slArg < close) || (order.side === 'short' && slArg > close)) ? slArg : null;
        const validTp = tpArg !== null && ((order.side === 'long' && tpArg > close) || (order.side === 'short' && tpArg < close)) ? tpArg : null;
        const executed = TradingEngine.executeOrder(order.side, validSl, validTp);
        if (executed) {
          UIController.showToast(`${meta.label} filled @ ${fmtPx(close)} (${Number(order.lots).toFixed(2)} lots)`, 2600, 'success');
        } else {
          UIController.showToast(`${meta.label} triggered but could not execute (check margin)`, 2800);
        }
      } catch (err) {
        console.warn('[FxFineDesktopWeb] Pending order execution warning:', err && err.message ? err.message : err);
      }
    }

    AppState.trading.ticket.size = prevSize;
    TradingEngine.syncUI?.();
    state.sigs.bottom = '';
    state.sigs.pendingBadge = '';
    scheduleSync();
  }

  function performSync() {
    state.syncRaf = null;
    if (!state.initialized || !state.app) return;
    try {
      syncTopbar();
      syncSpecialBar();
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
    if (!VALID_TABS.includes(tab)) return;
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
    loadPendingOrders();

    if (!buildShell()) return;

    if (app.TradingEngine) app.TradingEngine._domCache = null;
    if (app.AppState) app.AppState.mt5QuickTradeActive = true;

    state.initialized = true;
    applyOhlcVisibility();
    applyMotionMode();
    applyLayoutVars();
    updateResponsiveClasses();
    syncOrderModeUI();
    syncOneClickUI();
    bindTopbarAndSpecialEvents();
    bindRailAndFabEvents();
    bindRightDockEvents();
    bindBottomDockEvents();
    bindResizers();
    bindDragDropAndCursor();
    bindKeyboardShortcuts();
    bindObserversAndPwa();

    app.TradingEngine?.syncUI?.();
    app.UIController?.updateTimeframeAvailability?.();
    app.ReplayEngine?.syncUI?.();

    performSync();
    requestCanvasResize();
  }

  window.FxFineDesktopWeb = {
    init,
    scheduleSync,
    toggleRightDock,
    toggleBottomDock,
    setBottomTab,
    onBarRevealed
  };
})();
