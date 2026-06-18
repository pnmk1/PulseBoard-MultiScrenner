const $ = (id) => document.getElementById(id);

const els = {
  app: document.querySelector(".app-shell"),
  exchangeToggles: $("exchangeToggles"),
  statusText: $("statusText"),
  connectionDot: $("connectionDot"),
  marketClock: $("marketClock"),
  fundingPill: $("fundingPill"),
  fundingClock: $("fundingClock"),
  freezePill: $("freezePill"),
  freezeCountdown: $("freezeCountdown"),
  timeframeSelect: $("timeframeSelect"),
  volumeFilterSelect: $("volumeFilterSelect"),
  sortSelect: $("sortSelect"),
  gridMinusBtn: $("gridMinusBtn"),
  gridPlusBtn: $("gridPlusBtn"),
  gridLabel: $("gridLabel"),
  prevPageBtn: $("prevPageBtn"),
  nextPageBtn: $("nextPageBtn"),
  pageLabel: $("pageLabel"),
  drawingToolbar: $("drawingToolbar"),
  toggleDrawingsBtn: $("toggleDrawingsBtn"),
  refreshBtn: $("refreshBtn"),
  searchBtn: $("searchBtn"),
  settingsBtn: $("settingsBtn"),
  toggleRightPanelBtn: $("toggleRightPanelBtn"),
  chartBoard: $("chartBoard"),
  rightPanel: $("rightPanel"),
  coinCount: $("coinCount"),
  manualSortBtn: $("manualSortBtn"),
  groupFilters: $("groupFilters"),
  coinList: $("coinList"),
  densityDepthSelect: $("densityDepthSelect"),
  refreshDensitiesBtn: $("refreshDensitiesBtn"),
  densityMap: $("densityMap"),
  addAlertBtn: $("addAlertBtn"),
  alertList: $("alertList"),
  serverAlertStatus: $("serverAlertStatus"),
  clearEventsBtn: $("clearEventsBtn"),
  eventList: $("eventList"),
  clearInactiveBtn: $("clearInactiveBtn"),
  inactiveList: $("inactiveList"),
  searchDialog: $("searchDialog"),
  searchInput: $("searchInput"),
  searchResults: $("searchResults"),
  settingsDialog: $("settingsDialog"),
  closeSettingsBtn: $("closeSettingsBtn"),
  streamDiagnostics: $("streamDiagnostics"),
  clearDrawingsBtn: $("clearDrawingsBtn"),
  clearAlertsBtn: $("clearAlertsBtn"),
  clearHiddenBtn: $("clearHiddenBtn"),
  resetLayoutBtn: $("resetLayoutBtn"),
  serverDiagnostics: $("serverDiagnostics"),
  syncServerAlertsBtn: $("syncServerAlertsBtn"),
  testTelegramBtn: $("testTelegramBtn"),
  priorityList: $("priorityList"),
  importantChangeInput: $("importantChangeInput"),
  importantRangeInput: $("importantRangeInput"),
  importantVolumeInput: $("importantVolumeInput"),
  importantNatrInput: $("importantNatrInput"),
  importantFundingInput: $("importantFundingInput"),
  manualBrpInput: $("manualBrpInput"),
  smallDensityInput: $("smallDensityInput"),
  mediumDensityInput: $("mediumDensityInput"),
  largeDensityInput: $("largeDensityInput"),
  themeSelect: $("themeSelect"),
  watermarkOpacityInput: $("watermarkOpacityInput"),
  autoRefreshInput: $("autoRefreshInput"),
  logScaleInput: $("logScaleInput"),
  focusLayoutSelect: $("focusLayoutSelect"),
  focusChartCountInput: $("focusChartCountInput"),
  focusCompactInput: $("focusCompactInput"),
  listingAlertsInput: $("listingAlertsInput"),
  impulseAlertsInput: $("impulseAlertsInput"),
  impulse1mInput: $("impulse1mInput"),
  impulse5mInput: $("impulse5mInput"),
  terminalSelect: $("terminalSelect"),
  reconnectStreamsBtn: $("reconnectStreamsBtn"),
  clearStreamStatsBtn: $("clearStreamStatsBtn"),
  exportSettingsBtn: $("exportSettingsBtn"),
  importSettingsBtn: $("importSettingsBtn"),
  importSettingsInput: $("importSettingsInput"),
  chartDialog: $("chartDialog"),
  closeChartDialogBtn: $("closeChartDialogBtn"),
  fullChartTitle: $("fullChartTitle"),
  fullChartMeta: $("fullChartMeta"),
  fullChartMetrics: $("fullChartMetrics"),
  fullChartCanvas: $("fullChartCanvas"),
  fullChartWatermark: $("fullChartWatermark"),
  fullChartTerminalBtn: $("fullChartTerminalBtn"),
  fullChartFocusBtn: $("fullChartFocusBtn"),
  toastHost: $("toastHost"),
};

const EXCHANGES = [
  {
    id: "BI-F",
    name: "Binance Futures",
    shortName: "BI-F",
    kind: "futures",
    venue: "binance",
    color: "#d9f257",
  },
  {
    id: "BI-S",
    name: "Binance Spot",
    shortName: "BI-S",
    kind: "spot",
    venue: "binance",
    color: "#66d6b0",
  },
  {
    id: "BY-F",
    name: "Bybit Futures",
    shortName: "BY-F",
    kind: "futures",
    venue: "bybit",
    color: "#f3b657",
  },
  {
    id: "BY-S",
    name: "Bybit Spot",
    shortName: "BY-S",
    kind: "spot",
    venue: "bybit",
    color: "#7f9cff",
  },
  {
    id: "OK-F",
    name: "OKX Futures",
    shortName: "OK-F",
    kind: "futures",
    venue: "okx",
    color: "#ff8e76",
  },
  {
    id: "OK-S",
    name: "OKX Spot",
    shortName: "OK-S",
    kind: "spot",
    venue: "okx",
    color: "#b58cff",
  },
];

const EXCHANGE_BY_ID = Object.fromEntries(EXCHANGES.map((exchange) => [exchange.id, exchange]));

const GROUPS = [
  { id: "none", label: "Все", color: "#9aa391" },
  { id: "red", label: "R", color: "#ff5e70" },
  { id: "green", label: "G", color: "#39c77f" },
  { id: "yellow", label: "Y", color: "#f3b657" },
  { id: "blue", label: "B", color: "#6aa8ff" },
  { id: "violet", label: "V", color: "#b58cff" },
];

const TIMEFRAME_MAP = {
  "1m": { binance: "1m", bybit: "1", okx: "1m", ms: 60_000 },
  "3m": { binance: "3m", bybit: "3", okx: "3m", ms: 180_000 },
  "5m": { binance: "5m", bybit: "5", okx: "5m", ms: 300_000 },
  "15m": { binance: "15m", bybit: "15", okx: "15m", ms: 900_000 },
  "1h": { binance: "1h", bybit: "60", okx: "1H", ms: 3_600_000 },
  "4h": { binance: "4h", bybit: "240", okx: "4H", ms: 14_400_000 },
  "1d": { binance: "1d", bybit: "D", okx: "1D", ms: 86_400_000 },
};

const FOCUS_TIMEFRAMES = ["1m", "3m", "5m", "15m", "1h", "4h"];
const MARKET_REFRESH_MS = 180_000;
const DENSITY_REFRESH_MS = 22_000;
const SEVEN_DAY_REFRESH_MS = 10 * 60_000;
const FUNDING_REFRESH_MS = 60_000;
const LIVE_RENDER_MS = 900;
const LIVE_SORT_MS = 5_000;
const LIVE_STALE_MS = 15_000;
const LIVE_VISIBLE_LIMIT = 60;
const KLINE_LIMIT = 160;
const EVENT_LIMIT = 90;
const IMPULSE_COOLDOWN_MS = 12 * 60_000;
const STORAGE_KEY = "pulseboard.settings.v1";

const DEFAULT_SETTINGS = {
  enabled: Object.fromEntries(EXCHANGES.map((exchange) => [exchange.id, true])),
  priority: EXCHANGES.map((exchange) => exchange.id),
  volumeFactor: Object.fromEntries(EXCHANGES.map((exchange) => [exchange.id, 1])),
  volumeFilter: 30_000_000,
  sortKey: "change24h",
  timeframe: "5m",
  grid: { cols: 4, rows: 3 },
  page: 0,
  rightPanel: true,
  activeGroup: "none",
  manualSort: false,
  groupMap: {},
  manualOrder: [],
  hidden: {},
  alerts: [],
  events: [],
  drawings: [],
  drawingsHidden: false,
  theme: "dark",
  autoRefresh: true,
  terminal: "auto",
  logScale: false,
  focus: {
    layout: "auto",
    chartCount: 4,
    compactHeaders: true,
  },
  impulseMuted: {},
  signals: {
    listingAlerts: true,
    impulseAlerts: true,
    impulse1mPct: 0.8,
    impulse5mPct: 1.8,
  },
  watermarkOpacity: 0.08,
  important: {
    change24h: 10,
    range24h: 12,
    volume24h: 150_000_000,
    natr: 2.2,
    fundingRate: 0.1,
  },
  density: {
    depthPct: 5,
    manualBrp: 300_000,
    multipliers: { small: 2, medium: 3.5, large: 5 },
  },
};

const state = {
  settings: loadSettings(),
  mode: "screener",
  activeTab: "coins",
  focus: null,
  rows: [],
  allMarkets: [],
  marketByKey: new Map(),
  allByBase: new Map(),
  visibleRows: [],
  boardRows: [],
  boardKeys: new Set(),
  marketLoadedOnce: false,
  loadingMarket: false,
  lastMarketRefresh: 0,
  lastAutoRefresh: 0,
  freezeUntil: 0,
  pendingSort: false,
  dragBase: "",
  klineCache: new Map(),
  densityCache: new Map(),
  btcCache: new Map(),
  fundingCache: new Map(),
  priceHistory: new Map(),
  impulseLast: new Map(),
  live: {
    token: 0,
    sockets: new Map(),
    connected: new Set(),
    lastMessageAt: new Map(),
    reconnectTimers: new Map(),
    reconnectAttempts: new Map(),
    renderTimer: null,
    signature: "",
    updates: 0,
    candleUpdates: 0,
    lastSortAt: 0,
    lastRestartAt: 0,
  },
  drawing: {
    tool: "cursor",
    active: null,
    selectedId: "",
    undo: [],
    redo: [],
  },
  chartViews: new Map(),
  fullscreen: null,
  server: {
    baseUrl: "",
    online: false,
    telegramConfigured: false,
    activeAlerts: 0,
    alerts: 0,
    firedCount: 0,
    lastError: "",
    checkedAt: 0,
  },
  usingDemo: false,
};

function loadSettings() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
    return normalizeSettings(stored);
  } catch {
    return structuredClone(DEFAULT_SETTINGS);
  }
}

function deepMerge(target, source) {
  if (!source || typeof source !== "object") return target;
  for (const [key, value] of Object.entries(source)) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      target[key] = deepMerge(target[key] || {}, value);
    } else {
      target[key] = value;
    }
  }
  return target;
}

function saveSettings() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.settings));
}

function setStatus(text, tone = "warn") {
  els.statusText.textContent = text;
  els.connectionDot.className = `dot ${tone}`;
}

function toast(message, tone = "") {
  const node = document.createElement("div");
  node.className = `toast ${tone}`.trim();
  node.textContent = message;
  els.toastHost.prepend(node);
  setTimeout(() => node.remove(), 4400);
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function fmtCompact(value, digits = 1) {
  if (!Number.isFinite(value)) return "-";
  const abs = Math.abs(value);
  if (abs >= 1_000_000_000) return `${(value / 1_000_000_000).toFixed(digits)}B`;
  if (abs >= 1_000_000) return `${(value / 1_000_000).toFixed(digits)}M`;
  if (abs >= 1_000) return `${(value / 1_000).toFixed(digits)}K`;
  return value.toFixed(abs >= 10 ? 0 : 2);
}

function fmtPrice(value) {
  if (!Number.isFinite(value)) return "-";
  if (value >= 1000) return value.toLocaleString("en-US", { maximumFractionDigits: 2 });
  if (value >= 1) return value.toLocaleString("en-US", { maximumFractionDigits: 4 });
  if (value >= 0.01) return value.toLocaleString("en-US", { maximumFractionDigits: 6 });
  return value.toPrecision(5);
}

function fmtPct(value, digits = 1) {
  if (!Number.isFinite(value)) return "-";
  return `${value > 0 ? "+" : ""}${value.toFixed(digits)}%`;
}

function fmtDuration(ms) {
  if (!Number.isFinite(ms)) return "--";
  const totalSec = Math.max(0, Math.ceil(ms / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  if (hours) return `${hours}ч ${String(minutes).padStart(2, "0")}м`;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function byId(id) {
  return EXCHANGE_BY_ID[id] || EXCHANGES[0];
}

function nowLabel(date = new Date()) {
  return date.toLocaleTimeString("ru-RU", { hour12: false });
}

function normalizeSymbolText(value) {
  return String(value || "")
    .toUpperCase()
    .replace(/[^\dA-Z]/g, "")
    .replace(/USDT$/, "");
}

function normalizeBase(rawBase) {
  let base = normalizeSymbolText(rawBase);
  let denom = 1;
  const prefix = base.match(/^(1000|10000|1000000)([A-Z].+)$/);
  const suffix = base.match(/^([A-Z]+)(1000|10000|1000000)$/);
  if (prefix) {
    denom = Number(prefix[1]);
    base = prefix[2];
  } else if (suffix) {
    denom = Number(suffix[2]);
    base = suffix[1];
  }
  return { base, denom };
}

function adjustedPrice(value, denom = 1) {
  const price = Number(value);
  return Number.isFinite(price) ? price / denom : NaN;
}

async function fetchJson(url, { timeout = 9000 } = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(url, { signal: controller.signal, cache: "no-store" });
    if (!response.ok) throw new Error(`${response.status} ${response.statusText}`);
    return await response.json();
  } finally {
    clearTimeout(timer);
  }
}

async function serverFetch(path, options = {}) {
  const bases = state.server.baseUrl ? [state.server.baseUrl] : ["", "http://127.0.0.1:8090"];
  let lastError = null;
  for (const base of bases) {
    try {
      const response = await fetch(`${base}${path}`, {
        ...options,
        headers: { "Content-Type": "application/json", ...(options.headers || {}) },
        cache: "no-store",
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      state.server.baseUrl = base;
      return await response.json();
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error("server unavailable");
}

async function refreshServerHealth({ silent = true } = {}) {
  try {
    const health = await serverFetch("/api/health");
    Object.assign(state.server, {
      online: true,
      telegramConfigured: Boolean(health.telegramConfigured),
      activeAlerts: Number(health.activeAlerts || 0),
      alerts: Number(health.alerts || 0),
      firedCount: Number(health.firedCount || 0),
      lastError: health.lastError || "",
      checkedAt: Date.now(),
    });
  } catch (error) {
    Object.assign(state.server, {
      online: false,
      telegramConfigured: false,
      lastError: error?.message || String(error),
      checkedAt: Date.now(),
    });
    if (!silent) toast("Backend сервер недоступен", "warn");
  } finally {
    renderServerStatus();
  }
}

function renderServerStatus() {
  const text = state.server.online
    ? `серверные алерты: ${state.server.activeAlerts} активн. · TG ${state.server.telegramConfigured ? "on" : "off"}`
    : "серверные алерты: offline";
  if (els.serverAlertStatus) {
    els.serverAlertStatus.textContent = text;
    els.serverAlertStatus.classList.toggle("good", state.server.online && state.server.telegramConfigured);
    els.serverAlertStatus.classList.toggle("warn", !state.server.online || !state.server.telegramConfigured);
  }
  if (els.serverDiagnostics) {
    els.serverDiagnostics.innerHTML = `
      <div class="server-row"><span>API</span><strong>${state.server.online ? state.server.baseUrl || "same-origin" : "offline"}</strong></div>
      <div class="server-row"><span>Telegram</span><strong>${state.server.telegramConfigured ? "configured" : "not configured"}</strong></div>
      <div class="server-row"><span>Алерты</span><strong>${state.server.activeAlerts}/${state.server.alerts}</strong></div>
      <div class="server-row"><span>Сработало</span><strong>${state.server.firedCount}</strong></div>
      <div class="server-row"><span>Ошибка</span><strong>${escapeHtml(state.server.lastError || "-")}</strong></div>`;
  }
}

async function pushServerAlert(alert) {
  try {
    const payload = {
      id: alert.serverId || alert.id,
      base: alert.base,
      exchangeId: alert.exchangeId,
      symbol: alert.symbol || defaultSymbolForExchange(alert.base, alert.exchangeId),
      price: alert.price,
      direction: alert.direction,
      active: alert.active,
      createdAt: alert.createdAt ? alert.createdAt / 1000 : Date.now() / 1000,
    };
    const response = await serverFetch("/api/server-alerts", {
      method: "POST",
      body: JSON.stringify(payload),
    });
    alert.serverSynced = true;
    alert.serverId = response.alert?.id || payload.id;
    await refreshServerHealth();
    return true;
  } catch (error) {
    alert.serverSynced = false;
    state.server.lastError = error?.message || String(error);
    renderServerStatus();
    return false;
  }
}

async function syncServerAlerts() {
  const alerts = state.settings.alerts.filter((alert) => alert.active);
  if (!alerts.length) {
    toast("Активных алертов для синхронизации нет", "warn");
    return;
  }
  let ok = 0;
  for (const alert of alerts) {
    if (await pushServerAlert(alert)) ok += 1;
  }
  saveSettings();
  renderAlerts();
  toast(`Серверные алерты: ${ok}/${alerts.length}`, ok ? "good" : "bad");
}

async function testTelegram() {
  try {
    const result = await serverFetch("/api/telegram/test", { method: "POST", body: "{}" });
    toast(result.ok ? "Telegram тест отправлен" : `Telegram: ${result.detail}`, result.ok ? "good" : "warn");
  } catch (error) {
    toast(`Telegram тест недоступен: ${error.message}`, "warn");
  } finally {
    refreshServerHealth();
  }
}

function manualReconnectStreams() {
  restartLiveSockets("manual-reconnect", { force: true });
  toast("Потоки переподключаются", "warn");
}

function clearStreamStats() {
  state.live.updates = 0;
  state.live.candleUpdates = 0;
  state.live.reconnectAttempts.clear();
  for (const socket of state.live.sockets.values()) {
    socket.messages = 0;
    socket.lastPayloadAt = 0;
    socket.lastError = "";
  }
  renderLiveStatus();
  toast("Счетчики потоков сброшены", "warn");
}

function exportSettings() {
  const payload = {
    app: "PulseBoard Screener",
    version: 20,
    exportedAt: new Date().toISOString(),
    settings: state.settings,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `pulseboard-settings-${new Date().toISOString().slice(0, 10)}.json`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast("Настройки экспортированы", "good");
}

function importSettingsFile(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.addEventListener("load", () => {
    try {
      const parsed = JSON.parse(String(reader.result || "{}"));
      const imported = parsed.settings && typeof parsed.settings === "object" ? parsed.settings : parsed;
      state.settings = normalizeSettings(imported);
      state.mode = "screener";
      state.focus = null;
      saveSettings();
      buildRows();
      renderAll();
      hydrateVisible();
      restartLiveSockets("settings-import", { force: true });
      toast("Настройки импортированы", "good");
    } catch (error) {
      toast(`Импорт не удался: ${error.message}`, "bad");
    } finally {
      els.importSettingsInput.value = "";
    }
  });
  reader.readAsText(file);
}

function normalizeSettings(raw) {
  const next = deepMerge(structuredClone(DEFAULT_SETTINGS), raw || {});
  const validIds = new Set(EXCHANGES.map((exchange) => exchange.id));
  const importedPriority = Array.isArray(next.priority) ? next.priority.filter((id) => validIds.has(id)) : [];
  next.priority = [...new Set([...importedPriority, ...EXCHANGES.map((exchange) => exchange.id)])];
  for (const exchange of EXCHANGES) {
    next.enabled[exchange.id] = next.enabled[exchange.id] !== false;
    next.volumeFactor[exchange.id] = clamp(Number(next.volumeFactor[exchange.id]) || 1, 0.05, 5);
  }
  next.grid.cols = clamp(Number(next.grid.cols) || DEFAULT_SETTINGS.grid.cols, 1, 7);
  next.grid.rows = clamp(Number(next.grid.rows) || DEFAULT_SETTINGS.grid.rows, 1, 7);
  next.focus.chartCount = clamp(Number(next.focus.chartCount) || DEFAULT_SETTINGS.focus.chartCount, 1, FOCUS_TIMEFRAMES.length);
  next.focus.layout = ["auto", "1x1", "1x2", "2x2", "3x2", "4x2"].includes(next.focus.layout) ? next.focus.layout : "auto";
  next.focus.compactHeaders = next.focus.compactHeaders !== false;
  return next;
}

function defaultSymbolForExchange(base, exchangeId) {
  if (exchangeId?.startsWith("OK-")) return exchangeId === "OK-F" ? `${base}-USDT-SWAP` : `${base}-USDT`;
  return `${base}USDT`;
}

async function refreshMarket({ silent = false } = {}) {
  if (state.loadingMarket) return;
  state.loadingMarket = true;
  if (!silent) setStatus("загрузка рынков", "warn");

  const started = performance.now();
  const previousMarketKeys = new Set(state.allMarkets.map((market) => market.key));
  const previousBases = new Set(state.allMarkets.map((market) => market.base));
  const results = await Promise.allSettled(EXCHANGES.map((exchange) => loadExchangeTickers(exchange)));
  const markets = [];
  const failed = [];

  results.forEach((result, index) => {
    const exchange = EXCHANGES[index];
    if (result.status === "fulfilled" && result.value.length) {
      markets.push(...result.value);
    } else {
      failed.push(exchange.shortName);
      console.warn("Market load failed", exchange.id, result.reason);
    }
  });

  if (markets.length) {
    state.usingDemo = false;
    state.allMarkets = markets;
    markets.forEach(recordPricePoint);
    rebuildMarketIndex();
    announceNewListings(markets, previousMarketKeys, previousBases);
    setStatus(`live: ${markets.length} рынков`, failed.length ? "warn" : "good");
  } else {
    state.usingDemo = true;
    state.allMarkets = buildDemoMarkets();
    rebuildMarketIndex();
    setStatus("demo-рынок", "bad");
    toast("Публичные API не ответили из браузера. Включил демо-рынок для проверки интерфейса.", "warn");
  }

  state.lastMarketRefresh = Date.now();
  state.loadingMarket = false;
  state.marketLoadedOnce = true;
  buildRows();
  renderAll();
  hydrateVisible();
  restartLiveSockets("market-refresh");

  const elapsed = Math.round(performance.now() - started);
  if (!silent) toast(`Рынок обновлен за ${elapsed} мс`, failed.length ? "warn" : "good");
}

function announceNewListings(markets, previousMarketKeys, previousBases) {
  if (!state.marketLoadedOnce || !previousMarketKeys.size) return;
  const newMarkets = markets.filter((market) => !previousMarketKeys.has(market.key));
  if (!newMarkets.length) return;

  const newBases = [...new Set(newMarkets.map((market) => market.base).filter((base) => !previousBases.has(base)))];
  const sample = (newBases.length ? newBases : [...new Set(newMarkets.map((market) => market.base))]).slice(0, 6);
  const suffix = sample.length ? `: ${sample.join(", ")}` : "";
  for (const market of newMarkets.slice(0, 16)) {
    addEvent({
      type: "listing",
      tone: "good",
      base: market.base,
      exchangeId: market.exchangeId,
      title: `Листинг ${market.base}`,
      detail: `${byId(market.exchangeId).shortName} · ${market.symbol} · ${fmtCompact(market.volume24h)}`,
    });
  }
  if (state.settings.signals.listingAlerts) beep();
  toast(`Новые рынки: ${newMarkets.length}${suffix}`, "good");
}

function rebuildMarketIndex() {
  state.marketByKey = new Map(state.allMarkets.map((market) => [market.key, market]));
}

function restartLiveSockets(reason = "sync", { force = false } = {}) {
  const signature = liveSignature();
  if (!force && signature && signature === state.live.signature && state.live.sockets.size) return;

  const token = ++state.live.token;
  state.live.signature = signature;
  state.live.lastRestartAt = Date.now();
  closeManagedSockets();

  if (state.usingDemo || !state.allMarkets.length || !signature) {
    renderLiveStatus();
    return;
  }

  if (state.settings.enabled["BI-F"]) {
    openManagedSocket({
      id: "BI-F:miniTicker",
      token,
      url: "wss://fstream.binance.com/ws/!miniTicker@arr",
      onMessage: (payload) => handleBinanceMiniTicker("BI-F", payload),
    });
  }

  if (state.settings.enabled["BI-S"]) {
    openManagedSocket({
      id: "BI-S:miniTicker",
      token,
      url: "wss://stream.binance.com:9443/ws/!miniTicker@arr",
      onMessage: (payload) => handleBinanceMiniTicker("BI-S", payload),
    });
  }

  const binanceFuturesKlines = klineMarketsForExchange("BI-F");
  if (binanceFuturesKlines.length) openBinanceKlineSocket("BI-F", binanceFuturesKlines, token);

  const binanceSpotKlines = klineMarketsForExchange("BI-S");
  if (binanceSpotKlines.length) openBinanceKlineSocket("BI-S", binanceSpotKlines, token);

  const bybitFutures = liveMarketsForExchange("BY-F");
  if (bybitFutures.length) openBybitTickerSocket("BY-F", "linear", bybitFutures, token);

  const bybitSpot = liveMarketsForExchange("BY-S");
  if (bybitSpot.length) openBybitTickerSocket("BY-S", "spot", bybitSpot, token);

  const bybitFuturesKlines = klineMarketsForExchange("BY-F");
  if (bybitFuturesKlines.length) openBybitKlineSocket("BY-F", "linear", bybitFuturesKlines, token);

  const bybitSpotKlines = klineMarketsForExchange("BY-S");
  if (bybitSpotKlines.length) openBybitKlineSocket("BY-S", "spot", bybitSpotKlines, token);

  const okxMarkets = [...liveMarketsForExchange("OK-F"), ...liveMarketsForExchange("OK-S")];
  if (okxMarkets.length) openOkxTickerSocket(okxMarkets, token);

  const okxKlines = [...klineMarketsForExchange("OK-F"), ...klineMarketsForExchange("OK-S")];
  if (okxKlines.length) openOkxKlineSocket(okxKlines, token);

  console.info(`Live sockets restarted: ${reason}`);
  renderLiveStatus();
}

function closeManagedSockets() {
  for (const timer of state.live.reconnectTimers.values()) clearTimeout(timer);
  state.live.reconnectTimers.clear();

  for (const socketState of state.live.sockets.values()) {
    clearInterval(socketState.pingTimer);
    clearTimeout(socketState.connectTimer);
    try {
      socketState.ws.close();
    } catch {
      /* already closed */
    }
  }
  state.live.sockets.clear();
  state.live.connected.clear();
  state.live.lastMessageAt.clear();
}

function liveSignature() {
  const enabled = EXCHANGES.filter((exchange) => state.settings.enabled[exchange.id]).map((exchange) => exchange.id);
  if (!enabled.length || !state.allMarkets.length) return "";
  const scoped = ["BY-F", "BY-S", "OK-F", "OK-S"]
    .map((id) => `${id}:${liveMarketsForExchange(id).map((market) => market.symbol).join(",")}`)
    .join("|");
  const klines = EXCHANGES.map((exchange) => `${exchange.id}:${klineMarketsForExchange(exchange.id).map((item) => `${item.market.symbol}@${item.timeframe}`).join(",")}`).join("|");
  return `${enabled.join(",")}|${scoped}|${klines}`;
}

function liveMarketsForExchange(exchangeId) {
  if (!state.settings.enabled[exchangeId]) return [];
  const seen = new Set();
  const result = [];
  const bases = [
    ...state.boardRows.map((row) => row.focusBase || row.base),
    ...state.visibleRows.slice(0, LIVE_VISIBLE_LIMIT).map((row) => row.base),
  ];

  for (const base of bases) {
    const market = (state.allByBase.get(base) || []).find((item) => item.exchangeId === exchangeId);
    if (!market || seen.has(market.symbol)) continue;
    seen.add(market.symbol);
    result.push(market);
    if (result.length >= LIVE_VISIBLE_LIMIT) break;
  }
  return result;
}

function klineMarketsForExchange(exchangeId) {
  if (!state.settings.enabled[exchangeId]) return [];
  const seen = new Set();
  const result = [];
  for (const row of state.boardRows) {
    if (row.exchangeId !== exchangeId) continue;
    const timeframe = row.timeframeOverride || state.settings.timeframe;
    const market = (state.allByBase.get(row.focusBase || row.base) || []).find((item) => item.exchangeId === exchangeId);
    if (!market) continue;
    const key = `${market.symbol}:${timeframe}`;
    if (seen.has(key)) continue;
    seen.add(key);
    result.push({ market, timeframe });
  }
  return result.slice(0, 80);
}

function openBinanceKlineSocket(exchangeId, items, token) {
  const host = exchangeId === "BI-F" ? "wss://fstream.binance.com" : "wss://stream.binance.com:9443";
  const streams = items.map(({ market, timeframe }) => `${market.symbol.toLowerCase()}@kline_${TIMEFRAME_MAP[timeframe].binance}`).join("/");
  openManagedSocket({
    id: `${exchangeId}:klines`,
    token,
    url: `${host}/stream?streams=${streams}`,
    onMessage: (payload) => handleBinanceKline(exchangeId, payload),
  });
}

function openBybitTickerSocket(exchangeId, category, markets, token) {
  openManagedSocket({
    id: `${exchangeId}:tickers`,
    token,
    url: `wss://stream.bybit.com/v5/public/${category}`,
    ping: "bybit",
    onOpen: (ws) => {
      ws.send(JSON.stringify({ op: "subscribe", args: markets.map((market) => `tickers.${market.symbol}`) }));
    },
    onMessage: (payload) => handleBybitTicker(exchangeId, payload),
  });
}

function openBybitKlineSocket(exchangeId, category, items, token) {
  openManagedSocket({
    id: `${exchangeId}:klines`,
    token,
    url: `wss://stream.bybit.com/v5/public/${category}`,
    ping: "bybit",
    onOpen: (ws) => {
      ws.send(JSON.stringify({ op: "subscribe", args: items.map(({ market, timeframe }) => `kline.${TIMEFRAME_MAP[timeframe].bybit}.${market.symbol}`) }));
    },
    onMessage: (payload) => handleBybitKline(exchangeId, payload),
  });
}

function openOkxTickerSocket(markets, token) {
  openManagedSocket({
    id: "OKX:tickers",
    token,
    url: "wss://ws.okx.com:8443/ws/v5/public",
    ping: "okx",
    onOpen: (ws) => {
      ws.send(
        JSON.stringify({
          op: "subscribe",
          args: markets.map((market) => ({ channel: "tickers", instId: market.symbol })),
        })
      );
    },
    onMessage: handleOkxTicker,
  });
}

function openOkxKlineSocket(items, token) {
  openManagedSocket({
    id: "OKX:klines",
    token,
    url: "wss://ws.okx.com:8443/ws/v5/public",
    ping: "okx",
    onOpen: (ws) => {
      ws.send(
        JSON.stringify({
          op: "subscribe",
          args: items.map(({ market, timeframe }) => ({ channel: okxCandleChannel(timeframe), instId: market.symbol })),
        })
      );
    },
    onMessage: handleOkxKline,
  });
}

function openManagedSocket({ id, token, url, onOpen, onMessage, ping = "" }) {
  try {
    const ws = new WebSocket(url);
    const socketState = {
      id,
      ws,
      url,
      ping,
      pingTimer: null,
      connectTimer: null,
      openedAt: Date.now(),
      messages: 0,
      status: "connecting",
      lastPayloadAt: 0,
      lastError: "",
    };
    state.live.sockets.set(id, socketState);
    socketState.connectTimer = setTimeout(() => {
      if (token !== state.live.token || ws.readyState === WebSocket.OPEN) return;
      socketState.status = "timeout";
      socketState.lastError = "connect timeout";
      try {
        ws.close();
      } catch {
        /* already gone */
      }
      state.live.connected.delete(id);
      scheduleReconnect(id, token);
      renderLiveStatus();
    }, 12_000);

    ws.addEventListener("open", () => {
      if (token !== state.live.token) return;
      clearTimeout(socketState.connectTimer);
      state.live.connected.add(id);
      state.live.lastMessageAt.set(id, Date.now());
      state.live.reconnectAttempts.set(id, 0);
      socketState.status = "open";
      socketState.openedAt = Date.now();
      if (ping === "okx") socketState.pingTimer = setInterval(() => safeSend(ws, "ping"), 18_000);
      if (ping === "bybit") socketState.pingTimer = setInterval(() => safeSend(ws, JSON.stringify({ op: "ping" })), 18_000);
      onOpen?.(ws);
      renderLiveStatus();
    });

    ws.addEventListener("message", (event) => {
      if (token !== state.live.token) return;
      state.live.lastMessageAt.set(id, Date.now());
      if (event.data === "pong") return;
      const payload = safeJson(event.data);
      if (!payload) return;
      socketState.messages += 1;
      socketState.lastPayloadAt = Date.now();
      socketState.status = "open";
      onMessage(payload);
    });

    ws.addEventListener("close", () => {
      if (token !== state.live.token) return;
      state.live.connected.delete(id);
      clearTimeout(socketState.connectTimer);
      socketState.status = "closed";
      clearInterval(socketState.pingTimer);
      scheduleReconnect(id, token);
      renderLiveStatus();
    });

    ws.addEventListener("error", () => {
      if (token !== state.live.token) return;
      state.live.connected.delete(id);
      clearTimeout(socketState.connectTimer);
      socketState.status = "error";
      socketState.lastError = "socket error";
      renderLiveStatus();
    });
  } catch (error) {
    console.warn("Live socket error", id, error);
  }
}

function scheduleReconnect(id, token) {
  if (state.live.reconnectTimers.has(id)) return;
  const attempts = (state.live.reconnectAttempts.get(id) || 0) + 1;
  state.live.reconnectAttempts.set(id, attempts);
  const delay = clamp(1000 * 2 ** Math.min(attempts, 5), 1500, 30_000);
  const timer = setTimeout(() => {
    state.live.reconnectTimers.delete(id);
    if (token !== state.live.token) return;
    if (state.live.connected.size === 0) restartLiveSockets(`reconnect:${id}`, { force: true });
  }, delay);
  state.live.reconnectTimers.set(id, timer);
}

function safeSend(ws, payload) {
  try {
    if (ws.readyState === WebSocket.OPEN) ws.send(payload);
  } catch {
    /* connection is already gone */
  }
}

function safeJson(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}

function handleBinanceMiniTicker(exchangeId, payload) {
  const items = Array.isArray(payload) ? payload : Array.isArray(payload.data) ? payload.data : [];
  let changed = false;
  for (const item of items) {
    if (!item?.s?.endsWith("USDT")) continue;
    changed = applyTickerUpdate(exchangeId, item.s, {
      rawPrice: item.c,
      rawOpen: item.o,
      rawHigh: item.h,
      rawLow: item.l,
      quoteVolume: item.q,
    }) || changed;
  }
  if (changed) scheduleLiveRender();
}

function handleBybitTicker(exchangeId, payload) {
  const data = Array.isArray(payload.data) ? payload.data : payload.data ? [payload.data] : [];
  let changed = false;
  for (const item of data) {
    if (!item?.symbol) continue;
    changed = applyTickerUpdate(exchangeId, item.symbol, {
      rawPrice: item.lastPrice,
      rawHigh: item.highPrice24h,
      rawLow: item.lowPrice24h,
      quoteVolume: item.turnover24h,
      changePct: normalizeTickerPercent(item.price24hPcnt),
    }) || changed;
  }
  if (changed) scheduleLiveRender();
}

function handleOkxTicker(payload) {
  const data = Array.isArray(payload.data) ? payload.data : [];
  let changed = false;
  for (const item of data) {
    const exchangeId = item.instId?.endsWith("-SWAP") ? "OK-F" : "OK-S";
    changed = applyTickerUpdate(exchangeId, item.instId, {
      rawPrice: item.last,
      rawOpen: item.open24h,
      rawHigh: item.high24h,
      rawLow: item.low24h,
      quoteVolume: item.volCcy24h || Number(item.vol24h || 0) * Number(item.last || 0),
    }) || changed;
  }
  if (changed) scheduleLiveRender();
}

function handleBinanceKline(exchangeId, payload) {
  const data = payload.data || payload;
  const kline = data?.k;
  if (!kline?.s) return;
  const timeframe = timeframeFromBinance(kline.i);
  if (!timeframe) return;
  const changed = applyCandleUpdate(exchangeId, kline.s, timeframe, {
    time: kline.t,
    open: kline.o,
    high: kline.h,
    low: kline.l,
    close: kline.c,
    volume: kline.q,
    trades: kline.n,
    closed: kline.x,
  });
  if (changed) scheduleLiveRender();
}

function handleBybitKline(exchangeId, payload) {
  const topic = payload.topic || "";
  if (!topic.startsWith("kline.")) return;
  const [, interval, symbol] = topic.split(".");
  const timeframe = timeframeFromBybit(interval);
  if (!timeframe || !symbol) return;
  let changed = false;
  for (const item of Array.isArray(payload.data) ? payload.data : []) {
    changed =
      applyCandleUpdate(exchangeId, symbol, timeframe, {
        time: item.start,
        open: item.open,
        high: item.high,
        low: item.low,
        close: item.close,
        volume: item.turnover || item.volume,
        trades: 0,
        closed: item.confirm,
      }) || changed;
  }
  if (changed) scheduleLiveRender();
}

function handleOkxKline(payload) {
  const channel = payload.arg?.channel || "";
  if (!channel.startsWith("candle")) return;
  const timeframe = timeframeFromOkxChannel(channel);
  const symbol = payload.arg?.instId;
  const exchangeId = symbol?.endsWith("-SWAP") ? "OK-F" : "OK-S";
  if (!timeframe || !symbol) return;
  let changed = false;
  for (const item of Array.isArray(payload.data) ? payload.data : []) {
    changed =
      applyCandleUpdate(exchangeId, symbol, timeframe, {
        time: item[0],
        open: item[1],
        high: item[2],
        low: item[3],
        close: item[4],
        volume: item[7] || item[6],
        trades: 0,
        closed: item[8] === "1",
      }) || changed;
  }
  if (changed) scheduleLiveRender();
}

function applyCandleUpdate(exchangeId, symbol, timeframe, raw) {
  const market = state.marketByKey.get(`${exchangeId}:${symbol}`);
  if (!market) return false;
  const time = Number(raw.time);
  if (!Number.isFinite(time)) return false;

  const candle = {
    time,
    open: adjustedPrice(raw.open, market.denom),
    high: adjustedPrice(raw.high, market.denom),
    low: adjustedPrice(raw.low, market.denom),
    close: adjustedPrice(raw.close, market.denom),
    volume: Number(raw.volume || 0),
    trades: Number(raw.trades || 0),
    closed: Boolean(raw.closed),
  };
  if (![candle.open, candle.high, candle.low, candle.close].every(Number.isFinite)) return false;

  const key = klineKey(market, timeframe);
  const cache = state.klineCache.get(key) || { candles: [], fetchedAt: Date.now(), stream: true };
  const existingIndex = cache.candles.findIndex((item) => item.time === candle.time);
  if (existingIndex >= 0) cache.candles[existingIndex] = { ...cache.candles[existingIndex], ...candle };
  else cache.candles.push(candle);
  cache.candles.sort((a, b) => a.time - b.time);
  if (cache.candles.length > KLINE_LIMIT) cache.candles.splice(0, cache.candles.length - KLINE_LIMIT);
  cache.fetchedAt = Date.now();
  cache.stream = true;
  state.klineCache.set(key, cache);

  market.price = candle.close;
  market.rawPrice = candle.close * market.denom;
  market.liveAt = Date.now();
  market.liveDirection = candle.close >= candle.open ? 1 : -1;
  mirrorMarketToRows(market);

  const indicators = computeCandleIndicators(cache.candles);
  Object.assign(market, indicators);
  for (const row of [...state.rows, ...state.boardRows]) {
    if (row.base === market.base && row.exchangeId === market.exchangeId) Object.assign(row, indicators);
  }
  state.live.candleUpdates += 1;
  return true;
}

function timeframeFromBinance(interval) {
  return Object.keys(TIMEFRAME_MAP).find((timeframe) => TIMEFRAME_MAP[timeframe].binance === interval) || "";
}

function timeframeFromBybit(interval) {
  return Object.keys(TIMEFRAME_MAP).find((timeframe) => TIMEFRAME_MAP[timeframe].bybit === String(interval)) || "";
}

function okxCandleChannel(timeframe) {
  return `candle${TIMEFRAME_MAP[timeframe].okx}`;
}

function timeframeFromOkxChannel(channel) {
  const interval = channel.replace(/^candle/, "");
  return Object.keys(TIMEFRAME_MAP).find((timeframe) => TIMEFRAME_MAP[timeframe].okx === interval) || "";
}

function normalizeTickerPercent(value) {
  const number = Number(value);
  if (!Number.isFinite(number)) return NaN;
  return Math.abs(number) <= 2 ? number * 100 : number;
}

function applyTickerUpdate(exchangeId, symbol, patch) {
  const market = state.marketByKey.get(`${exchangeId}:${symbol}`);
  if (!market) return false;

  const previousPrice = market.price;
  const rawPrice = Number(patch.rawPrice);
  const rawOpen = Number(patch.rawOpen);
  const rawHigh = Number(patch.rawHigh);
  const rawLow = Number(patch.rawLow);
  const quoteVolume = Number(patch.quoteVolume);

  if (Number.isFinite(rawPrice) && rawPrice > 0) {
    market.rawPrice = rawPrice;
    market.price = adjustedPrice(rawPrice, market.denom);
  }
  if (Number.isFinite(rawHigh) && rawHigh > 0) market.high24h = adjustedPrice(rawHigh, market.denom);
  if (Number.isFinite(rawLow) && rawLow > 0) market.low24h = adjustedPrice(rawLow, market.denom);
  if (Number.isFinite(quoteVolume) && quoteVolume > 0) market.volume24h = quoteVolume;

  if (Number.isFinite(patch.changePct)) {
    market.change24h = patch.changePct;
  } else if (Number.isFinite(rawOpen) && rawOpen > 0 && Number.isFinite(rawPrice)) {
    market.change24h = ((rawPrice - rawOpen) / rawOpen) * 100;
  }

  if (Number.isFinite(market.high24h) && Number.isFinite(market.low24h) && market.price > 0) {
    market.range24h = ((market.high24h - market.low24h) / market.price) * 100;
  }

  if (Number.isFinite(market.price) && market.price !== previousPrice) {
    market.liveAt = Date.now();
    market.liveDirection = market.price > previousPrice ? 1 : -1;
    recordPricePoint(market);
    patchLiveCandles(market);
    mirrorMarketToRows(market);
    state.live.updates += 1;
    return true;
  }
  return false;
}

function mirrorMarketToRows(market) {
  const rows = [...state.rows, ...state.boardRows];
  for (const row of rows) {
    if (row.base !== market.base || row.exchangeId !== market.exchangeId) continue;
    Object.assign(row, {
      price: market.price,
      rawPrice: market.rawPrice,
      change24h: market.change24h,
      high24h: market.high24h,
      low24h: market.low24h,
      range24h: market.range24h,
      volume24h: market.volume24h,
      trades24h: market.trades24h,
      fundingRate: market.fundingRate,
      nextFundingTime: market.nextFundingTime,
      change7d: market.change7d,
      range7d: market.range7d,
      liveAt: market.liveAt,
      liveDirection: market.liveDirection,
    });
  }
}

function patchLiveCandles(market) {
  for (const timeframe of Object.keys(TIMEFRAME_MAP)) {
    const key = klineKey(market, timeframe);
    const cache = state.klineCache.get(key);
    if (!cache?.candles?.length) continue;

    const bucket = Math.floor(Date.now() / TIMEFRAME_MAP[timeframe].ms) * TIMEFRAME_MAP[timeframe].ms;
    let candle = cache.candles.at(-1);
    if (candle.time < bucket) {
      candle = {
        time: bucket,
        open: candle.close,
        high: market.price,
        low: market.price,
        close: market.price,
        volume: 0,
        trades: 0,
      };
      cache.candles.push(candle);
      if (cache.candles.length > KLINE_LIMIT) cache.candles.splice(0, cache.candles.length - KLINE_LIMIT);
    } else {
      candle.high = Math.max(candle.high, market.price);
      candle.low = Math.min(candle.low, market.price);
      candle.close = market.price;
    }
  }
}

function scheduleLiveRender() {
  if (state.live.renderTimer) return;
  state.live.renderTimer = setTimeout(() => {
    state.live.renderTimer = null;
    if (state.freezeUntil > Date.now()) {
      state.pendingSort = true;
      updateRowIndicatorsFromCache({ resort: false });
      patchVisibleBoard();
      renderLiveStatus();
      return;
    }
    const shouldResort = Date.now() - state.live.lastSortAt > LIVE_SORT_MS;
    updateRowIndicatorsFromCache({ resort: shouldResort });
    if (shouldResort) {
      state.live.lastSortAt = Date.now();
      renderAll();
    } else {
      patchVisibleBoard();
      patchVisibleCoinRows();
    }
    renderLiveStatus();
  }, LIVE_RENDER_MS);
}

function renderLiveStatus() {
  els.app.dataset.liveUpdates = String(state.live.updates);
  els.app.dataset.candleUpdates = String(state.live.candleUpdates);
  els.app.dataset.liveSockets = String(state.live.sockets.size);
  els.app.dataset.liveConnected = String(state.live.connected.size);
  patchExchangeLiveTones();
  renderStreamDiagnostics();
  if (state.loadingMarket) return;
  if (state.usingDemo) {
    setStatus("demo-рынок", "bad");
    return;
  }
  const total = state.live.sockets.size;
  const connected = state.live.connected.size;
  const stale = [...state.live.lastMessageAt.values()].filter((time) => Date.now() - time > LIVE_STALE_MS).length;
  const tone = connected === 0 ? "bad" : stale ? "warn" : connected < total ? "warn" : "good";
  const suffix = total ? `ws ${connected}/${total}` : "REST";
  setStatus(`live ${suffix} · ${state.allMarkets.length} рынков`, tone);
}

function socketIdsForExchange(exchangeId) {
  if (exchangeId.startsWith("OK-")) return ["OKX:tickers", "OKX:klines"];
  return [`${exchangeId}:miniTicker`, `${exchangeId}:tickers`, `${exchangeId}:klines`];
}

function exchangeHealth(exchangeId) {
  if (!state.settings.enabled[exchangeId]) return { tone: "off", text: "выключена" };
  const ids = socketIdsForExchange(exchangeId);
  const sockets = ids.map((id) => state.live.sockets.get(id)).filter(Boolean);
  if (!sockets.length) return { tone: "warn", text: "REST" };
  const open = sockets.filter((socket) => state.live.connected.has(socket.id));
  const stale = sockets.filter((socket) => socketIsStale(socket));
  if (!open.length) return { tone: "bad", text: "offline" };
  if (stale.length || open.length < sockets.length) return { tone: "warn", text: `${open.length}/${sockets.length}` };
  return { tone: "good", text: `${open.length}/${sockets.length}` };
}

function socketIsStale(socket) {
  if (!state.live.connected.has(socket.id)) return false;
  if (socket.lastPayloadAt) return Date.now() - socket.lastPayloadAt > LIVE_STALE_MS;
  return Date.now() - socket.openedAt > LIVE_STALE_MS;
}

function patchExchangeLiveTones() {
  for (const exchange of EXCHANGES) {
    const button = document.querySelector(`[data-exchange-toggle="${exchange.id}"]`);
    if (!button) continue;
    const health = exchangeHealth(exchange.id);
    button.classList.toggle("live-good", health.tone === "good");
    button.classList.toggle("live-warn", health.tone === "warn");
    button.classList.toggle("live-bad", health.tone === "bad");
    button.title = `${exchange.name}: ${health.text}`;
  }
}

function renderStreamDiagnostics() {
  if (!els.streamDiagnostics) return;
  const sockets = [...state.live.sockets.values()].sort((a, b) => a.id.localeCompare(b.id));
  if (!sockets.length) {
    els.streamDiagnostics.innerHTML = `<div class="stream-empty">Потоки еще не подняты</div>`;
    return;
  }

  els.streamDiagnostics.innerHTML = sockets
    .map((socket) => {
      const age = socket.lastPayloadAt ? Math.max(0, Date.now() - socket.lastPayloadAt) : Infinity;
      const tone = state.live.connected.has(socket.id) ? (socketIsStale(socket) ? "warn" : "good") : socket.status === "error" ? "bad" : "warn";
      return `
        <div class="stream-row ${tone}">
          <span class="stream-dot"></span>
          <strong>${escapeHtml(socket.id)}</strong>
          <span>${socket.status}</span>
          <span>${socket.messages}</span>
          <span>${Number.isFinite(age) ? `${Math.round(age / 1000)}s` : "-"}</span>
        </div>`;
    })
    .join("");
}

async function loadExchangeTickers(exchange) {
  if (exchange.venue === "binance") return loadBinanceTickers(exchange);
  if (exchange.venue === "bybit") return loadBybitTickers(exchange);
  if (exchange.venue === "okx") return loadOkxTickers(exchange);
  return [];
}

async function loadBinanceTickers(exchange) {
  const baseUrl = exchange.kind === "futures" ? "https://fapi.binance.com/fapi/v1" : "https://api.binance.com/api/v3";
  const [data, fundingData] = await Promise.all([
    fetchJson(`${baseUrl}/ticker/24hr`),
    exchange.kind === "futures" ? fetchJson(`${baseUrl}/premiumIndex`).catch(() => []) : Promise.resolve([]),
  ]);
  const fundingBySymbol = new Map(
    (Array.isArray(fundingData) ? fundingData : [fundingData])
      .filter((item) => item?.symbol)
      .map((item) => [
        item.symbol,
        {
          fundingRate: Number(item.lastFundingRate) * 100,
          nextFundingTime: Number(item.nextFundingTime || 0),
        },
      ])
  );
  return data
    .filter((item) => item.symbol?.endsWith("USDT") && !item.symbol.includes("_"))
    .map((item) => {
      const rawBase = item.symbol.replace(/USDT$/, "");
      const normalized = normalizeBase(rawBase);
      const price = adjustedPrice(item.lastPrice, normalized.denom);
      const high = adjustedPrice(item.highPrice, normalized.denom);
      const low = adjustedPrice(item.lowPrice, normalized.denom);
      const funding = fundingBySymbol.get(item.symbol) || {};
      return {
        key: `${exchange.id}:${item.symbol}`,
        exchangeId: exchange.id,
        symbol: item.symbol,
        rawBase,
        base: normalized.base,
        denom: normalized.denom,
        price,
        rawPrice: Number(item.lastPrice),
        change24h: Number(item.priceChangePercent),
        high24h: high,
        low24h: low,
        range24h: price > 0 ? ((high - low) / price) * 100 : 0,
        volume24h: Number(item.quoteVolume),
        trades24h: Number(item.count || 0),
        fundingRate: Number.isFinite(funding.fundingRate) ? funding.fundingRate : NaN,
        nextFundingTime: Number.isFinite(funding.nextFundingTime) ? funding.nextFundingTime : 0,
        source: "live",
      };
    })
    .filter((item) => item.base && Number.isFinite(item.price) && item.volume24h > 0);
}

async function loadBybitTickers(exchange) {
  const category = exchange.kind === "futures" ? "linear" : "spot";
  const data = await fetchJson(`https://api.bybit.com/v5/market/tickers?category=${category}`);
  const list = data?.result?.list || [];
  return list
    .filter((item) => item.symbol?.endsWith("USDT"))
    .map((item) => {
      const rawBase = item.symbol.replace(/USDT$/, "");
      const normalized = normalizeBase(rawBase);
      const price = adjustedPrice(item.lastPrice, normalized.denom);
      const high = adjustedPrice(item.highPrice24h, normalized.denom);
      const low = adjustedPrice(item.lowPrice24h, normalized.denom);
      const fundingRate = exchange.kind === "futures" ? Number(item.fundingRate) * 100 : NaN;
      return {
        key: `${exchange.id}:${item.symbol}`,
        exchangeId: exchange.id,
        symbol: item.symbol,
        rawBase,
        base: normalized.base,
        denom: normalized.denom,
        price,
        rawPrice: Number(item.lastPrice),
        change24h: Number(item.price24hPcnt || 0) * 100,
        high24h: high,
        low24h: low,
        range24h: price > 0 ? ((high - low) / price) * 100 : 0,
        volume24h: Number(item.turnover24h || 0),
        trades24h: 0,
        fundingRate: Number.isFinite(fundingRate) ? fundingRate : NaN,
        nextFundingTime: Number(item.nextFundingTime || 0),
        source: "live",
      };
    })
    .filter((item) => item.base && Number.isFinite(item.price) && item.volume24h > 0);
}

async function loadOkxTickers(exchange) {
  const instType = exchange.kind === "futures" ? "SWAP" : "SPOT";
  const data = await fetchJson(`https://www.okx.com/api/v5/market/tickers?instType=${instType}`);
  const list = data?.data || [];
  return list
    .filter((item) => (exchange.kind === "futures" ? item.instId?.endsWith("-USDT-SWAP") : item.instId?.endsWith("-USDT")))
    .map((item) => {
      const rawBase = item.instId.split("-")[0];
      const normalized = normalizeBase(rawBase);
      const price = adjustedPrice(item.last, normalized.denom);
      const high = adjustedPrice(item.high24h, normalized.denom);
      const low = adjustedPrice(item.low24h, normalized.denom);
      const open = adjustedPrice(item.open24h, normalized.denom);
      const volume = Number(item.volCcy24h || 0) || Number(item.vol24h || 0) * Number(item.last || 0);
      return {
        key: `${exchange.id}:${item.instId}`,
        exchangeId: exchange.id,
        symbol: item.instId,
        rawBase,
        base: normalized.base,
        denom: normalized.denom,
        price,
        rawPrice: Number(item.last),
        change24h: open > 0 ? ((price - open) / open) * 100 : 0,
        high24h: high,
        low24h: low,
        range24h: price > 0 ? ((high - low) / price) * 100 : 0,
        volume24h: volume,
        trades24h: 0,
        fundingRate: NaN,
        nextFundingTime: 0,
        source: "live",
      };
    })
    .filter((item) => item.base && Number.isFinite(item.price) && item.volume24h > 0);
}

function buildRows() {
  state.allByBase = new Map();
  for (const market of state.allMarkets) {
    if (!state.allByBase.has(market.base)) state.allByBase.set(market.base, []);
    state.allByBase.get(market.base).push(market);
  }

  const rows = [];
  for (const [base, markets] of state.allByBase.entries()) {
    const enabledMarkets = markets.filter((market) => state.settings.enabled[market.exchangeId]);
    if (!enabledMarkets.length) continue;

    const chosen = chooseByPriority(enabledMarkets);
    const availableExchanges = markets
      .sort((a, b) => priorityIndex(a.exchangeId) - priorityIndex(b.exchangeId))
      .map((market) => market.exchangeId);

    rows.push({
      ...chosen,
      id: base,
      availableExchanges,
      group: state.settings.groupMap[base] || "none",
      hidden: Boolean(state.settings.hidden[base]),
      natr: chosen.natr ?? NaN,
      change7d: chosen.change7d ?? NaN,
      range7d: chosen.range7d ?? NaN,
      volumeSpike5m: chosen.volumeSpike5m ?? NaN,
      volumeSpike1h: chosen.volumeSpike1h ?? NaN,
      tradesSpike5m: chosen.tradesSpike5m ?? NaN,
      tradesSpike1h: chosen.tradesSpike1h ?? NaN,
      correlationBtc: chosen.correlationBtc ?? NaN,
      fundingRate: chosen.fundingRate ?? NaN,
      nextFundingTime: chosen.nextFundingTime ?? 0,
    });
  }

  state.rows = rows;
  applyFiltersAndSort({ keepPage: true });
}

function chooseByPriority(markets) {
  return [...markets].sort((a, b) => priorityIndex(a.exchangeId) - priorityIndex(b.exchangeId))[0];
}

function priorityIndex(exchangeId) {
  const index = state.settings.priority.indexOf(exchangeId);
  return index === -1 ? 999 : index;
}

function volumeThreshold(exchangeId) {
  return Number(state.settings.volumeFilter || 0) * Number(state.settings.volumeFactor[exchangeId] || 1);
}

function applyFiltersAndSort({ keepPage = false } = {}) {
  const oldPage = state.settings.page || 0;
  let rows = state.rows.filter((row) => !row.hidden);

  if (state.mode === "group" && state.settings.activeGroup !== "none") {
    rows = rows.filter((row) => row.group === state.settings.activeGroup);
  }

  rows = rows.filter((row) => row.volume24h >= volumeThreshold(row.exchangeId));

  if (state.settings.manualSort && state.mode === "group") {
    const order = new Map(state.settings.manualOrder.map((base, index) => [base, index]));
    rows.sort((a, b) => (order.get(a.base) ?? 9999) - (order.get(b.base) ?? 9999));
  } else {
    rows.sort((a, b) => sortableValue(b, state.settings.sortKey) - sortableValue(a, state.settings.sortKey));
  }

  state.visibleRows = rows;
  const maxPage = maxPageIndex();
  state.settings.page = keepPage ? clamp(oldPage, 0, maxPage) : 0;
  state.boardRows = getBoardRows();
  saveSettings();
}

function sortableValue(row, key) {
  if (key === "fundingRate" && Number.isFinite(row.fundingRate)) return Math.abs(row.fundingRate);
  const value = row[key];
  if (Number.isFinite(value)) return value;
  if (key === "correlationBtc") return -2;
  return -Infinity;
}

function chartCount() {
  return state.settings.grid.cols * state.settings.grid.rows;
}

function focusChartCount() {
  const requested = clamp(Number(state.settings.focus?.chartCount || DEFAULT_SETTINGS.focus.chartCount), 1, FOCUS_TIMEFRAMES.length);
  const capacity = focusLayoutCapacity(state.settings.focus?.layout);
  return Math.min(requested, capacity || requested);
}

function focusLayoutCapacity(layout) {
  if (!layout || layout === "auto") return FOCUS_TIMEFRAMES.length;
  const match = String(layout).match(/^(\d)x(\d)$/);
  return match ? Number(match[1]) * Number(match[2]) : FOCUS_TIMEFRAMES.length;
}

function maxPageIndex() {
  return Math.max(0, Math.ceil(state.visibleRows.length / chartCount()) - 1);
}

function getBoardRows() {
  if (state.mode === "focus" && state.focus) {
    const markets = state.allByBase.get(state.focus.base) || [];
    const market =
      markets.find((item) => item.exchangeId === state.focus.exchangeId) ||
      markets.find((item) => state.settings.enabled[item.exchangeId]) ||
      markets[0];
    if (!market) return [];
    return FOCUS_TIMEFRAMES.slice(0, focusChartCount()).map((timeframe) => ({
      ...market,
      id: `${market.base}:${timeframe}`,
      focusBase: market.base,
      timeframeOverride: timeframe,
      availableExchanges: markets.map((item) => item.exchangeId),
      group: state.settings.groupMap[market.base] || "none",
      hidden: false,
    }));
  }

  const start = state.settings.page * chartCount();
  return state.visibleRows.slice(start, start + chartCount());
}

function renderAll() {
  renderChrome();
  renderBoard();
  renderSide();
  renderSettings();
}

function renderChrome() {
  document.documentElement.dataset.theme = state.settings.theme;
  els.app.classList.toggle("right-hidden", !state.settings.rightPanel);
  els.app.dataset.mode = state.mode;
  els.timeframeSelect.value = state.settings.timeframe;
  els.volumeFilterSelect.value = String(state.settings.volumeFilter);
  els.volumeFilterSelect.title = volumeFilterTitle();
  els.sortSelect.value = state.settings.sortKey;
  els.gridLabel.textContent = state.mode === "focus" ? focusGridLabel() : `${state.settings.grid.cols}x${state.settings.grid.rows}`;
  els.pageLabel.textContent = `${Math.min(state.settings.page + 1, maxPageIndex() + 1)}/${maxPageIndex() + 1}`;
  els.prevPageBtn.disabled = state.settings.page <= 0 || state.mode === "focus";
  els.nextPageBtn.disabled = state.settings.page >= maxPageIndex() || state.mode === "focus";
  els.manualSortBtn.classList.toggle("primary", state.settings.manualSort);
  renderFundingPill();

  document.querySelectorAll("[data-mode-btn]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.modeBtn === state.mode);
  });
  renderDrawingToolbar();

  els.exchangeToggles.innerHTML = EXCHANGES.map((exchange) => {
    const enabled = state.settings.enabled[exchange.id];
    return `
      <button class="exchange-toggle ${enabled ? "" : "is-off"}" data-exchange-toggle="${exchange.id}" type="button" style="color:${exchange.color}">
        <span class="mini-dot"></span>
        <strong>${exchange.shortName}</strong>
      </button>`;
  }).join("");
}

function renderDrawingToolbar() {
  updateDrawingDataset();
  els.drawingToolbar.querySelectorAll("[data-drawing-tool]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.drawingTool === state.drawing.tool);
  });
  els.toggleDrawingsBtn?.classList.toggle("is-muted", state.settings.drawingsHidden);
}

function updateDrawingDataset() {
  els.app.dataset.drawings = String(state.settings.drawings.length);
  delete els.app.dataset.drawingTool;
  els.app.dataset.activeDrawingTool = state.drawing.tool;
  els.app.dataset.drawingsHidden = String(Boolean(state.settings.drawingsHidden));
}

function volumeFilterTitle() {
  return EXCHANGES.map((exchange) => `${exchange.shortName}: ${fmtCompact(volumeThreshold(exchange.id))}`).join(" · ");
}

function renderBoard() {
  const rows = getBoardRows();
  state.boardRows = rows;
  state.boardKeys = new Set(rows.map((row) => row.base));

  const grid = effectiveGrid(rows.length || 1);
  els.chartBoard.style.gridTemplateColumns = `repeat(${grid.cols}, minmax(0, 1fr))`;
  els.chartBoard.style.gridTemplateRows = `repeat(${grid.rows}, minmax(${state.mode === "focus" ? 220 : 160}px, 1fr))`;

  if (!rows.length) {
    els.chartBoard.innerHTML = `<div class="empty-board">Нет монет под текущие фильтры</div>`;
    return;
  }

  els.chartBoard.innerHTML = rows
    .map((row, index) => {
      const exchange = byId(row.exchangeId);
      const timeframe = row.timeframeOverride || state.settings.timeframe;
      const cacheKey = klineKey(row, timeframe);
      const hasCandles = state.klineCache.has(cacheKey);
      const freshLive = Date.now() - (row.liveAt || 0) < 2500;
      const liveClass = freshLive ? (row.liveDirection > 0 ? "is-live-up" : "is-live-down") : "";
      const group = GROUPS.find((item) => item.id === row.group) || GROUPS[0];
      const compactFocus = state.mode === "focus" && state.settings.focus.compactHeaders && index > 0;
      return `
        <article class="chart-card ${hasCandles ? "" : "is-loading"} ${liveClass} ${compactFocus ? "focus-secondary" : ""}" data-card-key="${escapeHtml(cacheKey)}" data-base="${escapeHtml(row.base)}" data-exchange-id="${row.exchangeId}" data-timeframe="${timeframe}">
          <header class="chart-head">
            <div class="ticker-title">
              <span class="group-dot" style="background:${group.color}"></span>
              <strong>${escapeHtml(row.base)}</strong>
              <span>${exchange.shortName} · ${timeframe}</span>
              <span class="price-text">${fmtPrice(row.price)}</span>
              <span class="candle-countdown">${candleCountdown(timeframe)}</span>
            </div>
            <div class="chart-actions">
              <button data-action="alert" title="Алерт" type="button">A</button>
              <button data-action="terminal" title="Открыть в терминале" type="button">↗</button>
              <button data-action="fullscreen" title="На весь экран" type="button">⛶</button>
              <button data-action="group" title="Цветовая группа" type="button">●</button>
              <button data-action="hide" title="Скрыть" type="button">×</button>
              <button data-action="focus" title="Фокус" type="button">⤢</button>
            </div>
          </header>
          <div class="indicator-row">${renderMetrics(row)}</div>
          <div class="canvas-wrap">
            <canvas class="chart-canvas"></canvas>
            <div class="watermark" style="opacity:${state.settings.watermarkOpacity}">${escapeHtml(row.base)}</div>
          </div>
        </article>`;
    })
    .join("");

  drawVisibleCanvases();
  renderFullscreenChart();
}

function openFullscreenChart(base, exchangeId, timeframe = state.settings.timeframe) {
  const row = rowForChart(base, exchangeId);
  if (!row) {
    toast("График не найден", "warn");
    return;
  }
  state.fullscreen = { base, exchangeId, timeframe };
  els.chartDialog.showModal();
  renderFullscreenChart();
}

function rowForChart(base, exchangeId) {
  return (
    state.boardRows.find((row) => row.base === base && row.exchangeId === exchangeId) ||
    state.rows.find((row) => row.base === base && row.exchangeId === exchangeId) ||
    (state.allByBase.get(base) || []).find((row) => row.exchangeId === exchangeId)
  );
}

function renderFullscreenChart() {
  if (!state.fullscreen || !els.chartDialog?.open) return;
  const row = rowForChart(state.fullscreen.base, state.fullscreen.exchangeId);
  if (!row) return;
  const timeframe = state.fullscreen.timeframe || state.settings.timeframe;
  const exchange = byId(row.exchangeId);
  const candles = state.klineCache.get(klineKey(row, timeframe))?.candles || [];
  const densities = state.densityCache.get(densityKey(row))?.densities || [];
  els.fullChartTitle.textContent = `${row.base} ${exchange.shortName}`;
  els.fullChartMeta.textContent = `${timeframe} · ${fmtPrice(row.price)} · ${fmtCompact(row.volume24h)} 24h`;
  els.fullChartMetrics.innerHTML = renderMetrics(row);
  els.fullChartWatermark.textContent = row.base;
  drawChart(els.fullChartCanvas, row, candles, densities);
}

function effectiveGrid(itemCount) {
  const mobile = window.innerWidth <= 720;
  if (state.mode === "focus") {
    if (!mobile && state.settings.focus.layout !== "auto") return focusGridFromLayout(state.settings.focus.layout, itemCount);
    const cols = mobile ? 1 : Math.min(2, itemCount);
    return { cols, rows: Math.ceil(itemCount / cols) };
  }
  if (mobile) {
    const cols = window.innerWidth < 380 ? 1 : 2;
    return { cols, rows: Math.ceil(itemCount / cols) };
  }
  return { ...state.settings.grid };
}

function focusGridFromLayout(layout, itemCount) {
  const match = String(layout || "").match(/^(\d)x(\d)$/);
  if (!match) {
    const cols = Math.min(2, itemCount);
    return { cols, rows: Math.ceil(itemCount / cols) };
  }
  const cols = clamp(Number(match[1]), 1, 4);
  const rows = clamp(Number(match[2]), 1, 3);
  return { cols, rows: Math.max(1, Math.ceil(Math.min(itemCount, cols * rows) / cols)) };
}

function focusGridLabel() {
  const grid = effectiveGrid(focusChartCount());
  return `F ${grid.cols}x${grid.rows}`;
}

function patchVisibleBoard() {
  for (const card of document.querySelectorAll(".chart-card")) {
    const row = state.boardRows.find((item) => item.base === card.dataset.base && item.exchangeId === card.dataset.exchangeId);
    if (!row) continue;

    const price = card.querySelector(".price-text");
    if (price) price.textContent = fmtPrice(row.price);

    const indicatorRow = card.querySelector(".indicator-row");
    if (indicatorRow) indicatorRow.innerHTML = renderMetrics(row);

    const countdown = card.querySelector(".candle-countdown");
    if (countdown) countdown.textContent = candleCountdown(card.dataset.timeframe);

    card.classList.remove("is-live-up", "is-live-down");
    if (Date.now() - (row.liveAt || 0) < 2500) {
      card.classList.add(row.liveDirection > 0 ? "is-live-up" : "is-live-down");
    }

    const canvas = card.querySelector("canvas");
    const timeframe = card.dataset.timeframe;
    const candles = state.klineCache.get(klineKey(row, timeframe))?.candles || [];
    const densities = state.densityCache.get(densityKey(row))?.densities || [];
    if (canvas) drawChart(canvas, row, candles, densities);
  }
  renderFullscreenChart();
}

function updateCandleCountdowns() {
  for (const node of document.querySelectorAll(".chart-card .candle-countdown")) {
    const card = node.closest(".chart-card");
    if (card?.dataset.timeframe) node.textContent = candleCountdown(card.dataset.timeframe);
  }
}

function candleCountdown(timeframe) {
  const ms = TIMEFRAME_MAP[timeframe]?.ms || TIMEFRAME_MAP["5m"].ms;
  const remain = ms - (Date.now() % ms);
  const totalSec = Math.ceil(remain / 1000);
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  if (hours) return `${hours}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  return `${minutes}:${String(seconds).padStart(2, "0")}`;
}

function patchVisibleCoinRows() {
  for (const node of document.querySelectorAll(".coin-row")) {
    const row = state.visibleRows.find((item) => item.base === node.dataset.base && item.exchangeId === node.dataset.exchangeId);
    if (!row) continue;
    const spans = node.querySelectorAll("span");
    if (spans[1]) {
      spans[1].textContent = fmtPct(row.change24h);
      spans[1].className = row.change24h >= 0 ? "positive" : "negative";
    }
    if (spans[2]) {
      spans[2].textContent = fmtPct(row.change7d);
      spans[2].className = row.change7d >= 0 ? "positive" : row.change7d < 0 ? "negative" : "";
    }
    if (spans[3]) {
      spans[3].textContent = fmtCompact(row.volume24h);
      spans[3].className = row.volume24h >= state.settings.important.volume24h ? "marked" : "";
    }
    if (spans[4]) {
      spans[4].textContent = Number.isFinite(row.fundingRate) ? fmtPct(row.fundingRate, 3) : "-";
      spans[4].className = Math.abs(row.fundingRate) >= state.settings.important.fundingRate ? "marked" : "";
    }
  }
}

function renderMetrics(row) {
  const metrics = [
    { label: "24h", value: row.change24h, type: "pct", important: Math.abs(row.change24h) >= state.settings.important.change24h },
    { label: "7d", value: row.change7d, type: "pct", important: Math.abs(row.change7d) >= state.settings.important.change24h * 1.8 },
    { label: "R", value: row.range24h, type: "pct", important: row.range24h >= state.settings.important.range24h },
    { label: "NATR", value: row.natr, type: "pct", important: row.natr >= state.settings.important.natr },
    { label: "Vol", value: row.volume24h, type: "compact", important: row.volume24h >= state.settings.important.volume24h },
    { label: "OB*", value: row.volumeSpike5m, type: "x", important: row.volumeSpike5m >= 2 },
    { label: "T*", value: row.tradesSpike5m, type: "x", important: row.tradesSpike5m >= 2 },
    { label: "BTC", value: row.correlationBtc, type: "num", important: Math.abs(row.correlationBtc) >= 0.75 },
    { label: "F", value: row.fundingRate, type: "funding", important: Math.abs(row.fundingRate) >= state.settings.important.fundingRate },
  ];

  return metrics
    .map((metric) => {
      const tone = metric.value > 0 ? "good" : metric.value < 0 ? "bad" : "";
      return `
        <span class="metric ${metric.important ? "important" : tone}">
          <span>${metric.label}</span>
          <strong>${formatMetric(metric)}</strong>
        </span>`;
    })
    .join("");
}

function formatMetric(metric) {
  if (!Number.isFinite(metric.value)) return "-";
  if (metric.type === "pct") return fmtPct(metric.value);
  if (metric.type === "funding") return fmtPct(metric.value, 3);
  if (metric.type === "compact") return fmtCompact(metric.value);
  if (metric.type === "x") return `${metric.value.toFixed(1)}x`;
  return metric.value.toFixed(2);
}

function renderSide() {
  renderGroupFilters();
  renderCoinList();
  renderDensityMap();
  renderAlerts();
  renderEvents();
  renderInactive();
  document.querySelectorAll("[data-tab]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.tab === state.activeTab);
  });
  document.querySelectorAll("[data-panel]").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.panel === state.activeTab);
  });
}

function renderGroupFilters() {
  els.groupFilters.innerHTML = GROUPS.map((group) => {
    const count = group.id === "none" ? state.visibleRows.length : state.visibleRows.filter((row) => row.group === group.id).length;
    return `
      <button class="group-filter ${state.settings.activeGroup === group.id ? "is-active" : ""}" data-group-filter="${group.id}" type="button" style="color:${group.color}">
        ${group.label} <span>${count}</span>
      </button>`;
  }).join("");
}

function renderCoinList() {
  els.coinCount.textContent = `${state.visibleRows.length} монет`;
  const rows = state.visibleRows.slice(0, 420);
  els.coinList.innerHTML = rows
    .map((row) => {
      const visible = state.boardKeys.has(row.base);
      const changeClass = row.change24h >= 0 ? "positive" : "negative";
      const change7dClass = row.change7d >= 0 ? "positive" : row.change7d < 0 ? "negative" : "";
      const volumeClass = row.volume24h >= state.settings.important.volume24h ? "marked" : "";
      const fundingClass = Math.abs(row.fundingRate) >= state.settings.important.fundingRate ? "marked" : "";
      return `
        <div class="coin-row ${visible ? "is-visible" : ""} ${state.settings.manualSort ? "is-manual" : ""}" draggable="${state.settings.manualSort ? "true" : "false"}" data-base="${escapeHtml(row.base)}" data-exchange-id="${row.exchangeId}">
          <strong>${escapeHtml(row.base)}</strong>
          <span>${byId(row.exchangeId).shortName}</span>
          <span class="${changeClass}">${fmtPct(row.change24h)}</span>
          <span class="${change7dClass}">${fmtPct(row.change7d)}</span>
          <span class="${volumeClass}">${fmtCompact(row.volume24h)}</span>
          <span class="${fundingClass}">${Number.isFinite(row.fundingRate) ? fmtPct(row.fundingRate, 3) : "-"}</span>
          <button data-terminal-base="${escapeHtml(row.base)}" data-terminal-exchange="${row.exchangeId}" title="Открыть в терминале" type="button">↗</button>
        </div>`;
    })
    .join("");
}

function renderDensityMap() {
  const densities = [];
  for (const row of state.boardRows) {
    const cache = state.densityCache.get(densityKey(row));
    if (cache?.densities?.length) densities.push(...cache.densities.map((density) => ({ ...density, row })));
  }

  const sorted = densities
    .filter((density) => Math.abs(density.distancePct) <= state.settings.density.depthPct)
    .sort((a, b) => Math.abs(a.distancePct) - Math.abs(b.distancePct))
    .slice(0, 160);

  if (!sorted.length) {
    els.densityMap.innerHTML = `<div class="empty-board">Плотности появятся после загрузки стаканов</div>`;
    return;
  }

  els.densityMap.innerHTML = sorted
    .map((density) => {
      const sideClass = density.side === "bid" ? "buy" : "sell";
      const width = clamp((Math.abs(density.distancePct) / state.settings.density.depthPct) * 100, 6, 100);
      return `
        <div class="density-row ${sideClass} ${density.size}" data-base="${escapeHtml(density.row.base)}" data-exchange-id="${density.row.exchangeId}" style="--density-width:${width}%">
          <strong>${byId(density.row.exchangeId).shortName}</strong>
          <span>${escapeHtml(density.row.base)} · ${fmtPct(density.distancePct, 2)} ${density.round ? "●" : ""}</span>
          <span>${fmtCompact(density.notional)}</span>
        </div>`;
    })
    .join("");
}

function renderAlerts() {
  const alerts = state.settings.alerts;
  if (!alerts.length) {
    els.alertList.innerHTML = `<div class="empty-board">Локальных алертов пока нет</div>`;
    return;
  }

  els.alertList.innerHTML = alerts
    .map((alert) => {
      const serverLabel = alert.serverSynced ? "server" : state.server.online ? "local" : "offline";
      return `
      <article class="alert-item">
        <header>
          <strong>${escapeHtml(alert.base)} ${alert.direction === "above" ? "≥" : "≤"} ${fmtPrice(alert.price)}</strong>
          <button data-alert-remove="${alert.id}" type="button">удалить</button>
        </header>
        <span class="muted">${byId(alert.exchangeId).shortName} · ${alert.active ? "активен" : "сработал"} · ${serverLabel}</span>
      </article>`;
    })
    .join("");
}

function renderEvents() {
  if (!els.eventList) return;
  const events = (state.settings.events || []).slice(0, EVENT_LIMIT);
  if (!events.length) {
    els.eventList.innerHTML = `<div class="empty-board">События появятся после live-данных</div>`;
    return;
  }
  els.eventList.innerHTML = events
    .map((event) => {
      const exchange = event.exchangeId ? byId(event.exchangeId).shortName : "";
      const time = new Date(event.createdAt || Date.now()).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
      const muteButton =
        event.type === "impulse" && event.base
          ? `<button data-mute-impulse="${escapeHtml(event.base)}" title="Отключить импульсы на час" type="button">тише</button>`
          : "";
      return `
        <article class="event-item ${event.tone || ""}" data-event-base="${escapeHtml(event.base || "")}" data-event-exchange="${event.exchangeId || ""}">
          <header>
            <strong>${escapeHtml(event.title)}</strong>
            <span>${time}</span>
          </header>
          <p>${escapeHtml(event.detail || "")}</p>
          <footer>
            <span>${eventLabel(event.type)}${exchange ? ` · ${exchange}` : ""}</span>
            <div>
              ${muteButton}
              ${event.base ? `<button data-event-terminal="${event.id}" type="button">↗</button>` : ""}
            </div>
          </footer>
        </article>`;
    })
    .join("");
}

function renderFundingPill() {
  if (!els.fundingPill || !els.fundingClock) return;
  const now = Date.now();
  const important = state.allMarkets
    .filter((market) => byId(market.exchangeId).kind === "futures")
    .filter((market) => Number.isFinite(market.fundingRate) && market.nextFundingTime > now)
    .filter((market) => Math.abs(market.fundingRate) >= state.settings.important.fundingRate)
    .sort((a, b) => a.nextFundingTime - b.nextFundingTime || Math.abs(b.fundingRate) - Math.abs(a.fundingRate));

  const next = important[0];
  if (!next) {
    els.fundingClock.textContent = "нет";
    els.fundingPill.classList.remove("hot");
    els.fundingPill.title = "Крупных фандингов рядом нет";
    return;
  }

  const left = next.nextFundingTime - now;
  els.fundingClock.textContent = `${next.base} ${fmtDuration(left)}`;
  els.fundingPill.classList.toggle("hot", left <= 5 * 60_000);
  els.fundingPill.title = important
    .slice(0, 12)
    .map((market) => `${market.base} ${byId(market.exchangeId).shortName}: ${fmtPct(market.fundingRate, 3)} через ${fmtDuration(market.nextFundingTime - now)}`)
    .join("\n");

  if (left <= 5 * 60_000) maybeAddFundingEvent(next);
}

function eventLabel(type) {
  return {
    listing: "листинг",
    impulse: "импульс",
    funding: "фандинг",
    system: "система",
  }[type] || "событие";
}

function renderInactive() {
  const hidden = Object.keys(state.settings.hidden).filter((base) => state.settings.hidden[base]);
  const muted = Object.entries(state.settings.impulseMuted || {}).filter(([, until]) => until > Date.now());
  if (!hidden.length && !muted.length) {
    els.inactiveList.innerHTML = `<div class="empty-board">Скрытых монет нет</div>`;
    return;
  }
  const hiddenHtml = hidden
    .map((base) => `
      <article class="inactive-item">
        <header>
          <strong>${escapeHtml(base)}</strong>
          <button data-restore-base="${escapeHtml(base)}" type="button">вернуть</button>
        </header>
      </article>`)
    .join("");
  const mutedHtml = muted
    .map(
      ([base, until]) => `
      <article class="inactive-item">
        <header>
          <strong>${escapeHtml(base)} импульсы</strong>
          <button data-unmute-impulse="${escapeHtml(base)}" type="button">включить</button>
        </header>
        <span class="muted">до ${new Date(until).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" })}</span>
      </article>`
    )
    .join("");
  els.inactiveList.innerHTML = hiddenHtml + mutedHtml;
}

function renderSettings() {
  els.importantChangeInput.value = state.settings.important.change24h;
  els.importantRangeInput.value = state.settings.important.range24h;
  els.importantVolumeInput.value = state.settings.important.volume24h;
  els.importantNatrInput.value = state.settings.important.natr;
  els.importantFundingInput.value = state.settings.important.fundingRate;
  els.manualBrpInput.value = state.settings.density.manualBrp;
  els.smallDensityInput.value = state.settings.density.multipliers.small;
  els.mediumDensityInput.value = state.settings.density.multipliers.medium;
  els.largeDensityInput.value = state.settings.density.multipliers.large;
  els.themeSelect.value = state.settings.theme;
  els.watermarkOpacityInput.value = state.settings.watermarkOpacity;
  els.autoRefreshInput.checked = state.settings.autoRefresh;
  els.logScaleInput.checked = state.settings.logScale;
  els.focusLayoutSelect.value = state.settings.focus.layout;
  els.focusChartCountInput.value = state.settings.focus.chartCount;
  els.focusCompactInput.checked = state.settings.focus.compactHeaders;
  els.listingAlertsInput.checked = state.settings.signals.listingAlerts;
  els.impulseAlertsInput.checked = state.settings.signals.impulseAlerts;
  els.impulse1mInput.value = state.settings.signals.impulse1mPct;
  els.impulse5mInput.value = state.settings.signals.impulse5mPct;
  els.terminalSelect.value = state.settings.terminal;
  els.densityDepthSelect.value = String(state.settings.density.depthPct);

  els.priorityList.innerHTML = state.settings.priority
    .map((id, index) => {
      const exchange = byId(id);
      return `
        <div class="priority-item" data-priority-id="${id}">
          <span class="mini-dot" style="width:8px;height:8px;border-radius:999px;background:${exchange.color}"></span>
          <strong>${exchange.name}</strong>
          <input data-volume-factor="${id}" type="number" min="0.05" max="5" step="0.05" value="${state.settings.volumeFactor[id] || 1}" title="Коэффициент объема" />
          <button data-priority-up="${id}" ${index === 0 ? "disabled" : ""} type="button">↑</button>
          <button data-priority-down="${id}" ${index === state.settings.priority.length - 1 ? "disabled" : ""} type="button">↓</button>
      </div>`;
    })
    .join("");
  renderStreamDiagnostics();
  renderServerStatus();
}

async function hydrateVisible() {
  const rows = getBoardRows();
  await Promise.allSettled(rows.map((row) => hydrateRow(row)));
  await Promise.allSettled([hydrateSevenDay(rows), hydrateFunding(rows)]);
  hydrateDensities(rows);
  updateRowIndicatorsFromCache();
  renderAll();
  restartLiveSockets("visible-change");
}

async function hydrateRow(row) {
  const timeframe = row.timeframeOverride || state.settings.timeframe;
  const cacheKey = klineKey(row, timeframe);
  if (!state.klineCache.has(cacheKey)) {
    try {
      const candles = state.usingDemo ? buildDemoCandles(row, timeframe) : await loadKlines(row, timeframe);
      state.klineCache.set(cacheKey, { candles, fetchedAt: Date.now() });
    } catch (error) {
      console.warn("Klines failed", cacheKey, error);
      state.klineCache.set(cacheKey, { candles: buildDemoCandles(row, timeframe), fetchedAt: Date.now(), demo: true });
    }
  }

  const cache = state.klineCache.get(cacheKey);
  const indicators = computeCandleIndicators(cache.candles);
  Object.assign(findCanonicalRow(row.base), indicators);
  Object.assign(row, indicators);

  await hydrateCorrelation(row, timeframe);
}

async function hydrateCorrelation(row, timeframe) {
  if (row.base === "BTC") {
    row.correlationBtc = 1;
    const canonical = findCanonicalRow(row.base);
    if (canonical) canonical.correlationBtc = 1;
    return;
  }

  const own = state.klineCache.get(klineKey(row, timeframe))?.candles;
  if (!own?.length) return;
  const btcKey = `${row.exchangeId}:BTC:${timeframe}`;
  if (!state.btcCache.has(btcKey)) {
    const btcMarket = (state.allByBase.get("BTC") || []).find((market) => market.exchangeId === row.exchangeId) || {
      ...row,
      base: "BTC",
      rawBase: "BTC",
      symbol: symbolForBtc(row.exchangeId),
      denom: 1,
    };
    try {
      const candles = state.usingDemo ? buildDemoCandles(btcMarket, timeframe) : await loadKlines(btcMarket, timeframe);
      state.btcCache.set(btcKey, candles);
    } catch {
      state.btcCache.set(btcKey, buildDemoCandles({ ...row, base: "BTC" }, timeframe));
    }
  }

  const corr = pearson(returns(own), returns(state.btcCache.get(btcKey)));
  row.correlationBtc = corr;
  const canonical = findCanonicalRow(row.base);
  if (canonical) canonical.correlationBtc = corr;
}

async function hydrateSevenDay(rows) {
  const expanded = ["change7d", "range7d"].includes(state.settings.sortKey) ? state.visibleRows.slice(0, 80) : state.visibleRows.slice(0, 24);
  const candidates = uniqueMarkets([...rows, ...expanded]).slice(0, ["change7d", "range7d"].includes(state.settings.sortKey) ? 90 : 32);
  await Promise.allSettled(candidates.map((row) => hydrateSevenDayRow(row)));
  if (["change7d", "range7d"].includes(state.settings.sortKey)) applyFiltersAndSort({ keepPage: true });
}

async function hydrateSevenDayRow(row) {
  const key = klineKey(row, "1d");
  const cached = state.klineCache.get(key);
  if (!cached || Date.now() - cached.fetchedAt > SEVEN_DAY_REFRESH_MS) {
    try {
      const candles = state.usingDemo ? buildDemoCandles(row, "1d").slice(-8) : await loadKlines(row, "1d", 8);
      state.klineCache.set(key, { candles, fetchedAt: Date.now() });
    } catch (error) {
      console.warn("7d candles failed", key, error);
      state.klineCache.set(key, { candles: buildDemoCandles(row, "1d").slice(-8), fetchedAt: Date.now(), demo: true });
    }
  }
  const indicators = computeSevenDayIndicators(state.klineCache.get(key)?.candles || []);
  if (!Object.keys(indicators).length) return;
  applyMarketPatch(row, indicators);
}

async function hydrateFunding(rows) {
  const okxRows = uniqueMarkets(rows.filter((row) => row.exchangeId === "OK-F")).slice(0, 20);
  await Promise.allSettled(okxRows.map((row) => hydrateOkxFunding(row)));
  renderFundingPill();
}

async function hydrateOkxFunding(row) {
  const key = `${row.exchangeId}:${row.symbol}`;
  const cached = state.fundingCache.get(key);
  if (cached && Date.now() - cached.fetchedAt < FUNDING_REFRESH_MS) {
    applyMarketPatch(row, cached.patch);
    return;
  }
  try {
    const data = state.usingDemo ? null : await fetchJson(`https://www.okx.com/api/v5/public/funding-rate?instId=${encodeURIComponent(row.symbol)}`, { timeout: 7000 });
    const item = data?.data?.[0] || {};
    const patch = {
      fundingRate: Number(item.fundingRate) * 100,
      nextFundingTime: Number(item.nextFundingTime || 0),
    };
    if (!Number.isFinite(patch.fundingRate)) return;
    state.fundingCache.set(key, { patch, fetchedAt: Date.now() });
    applyMarketPatch(row, patch);
  } catch (error) {
    console.warn("OKX funding failed", key, error);
  }
}

function computeSevenDayIndicators(candles) {
  const sample = (candles || []).filter((candle) => Number.isFinite(candle.close)).slice(-8);
  if (sample.length < 2) return {};
  const first = sample[0];
  const last = sample.at(-1);
  const high = Math.max(...sample.map((candle) => candle.high));
  const low = Math.min(...sample.map((candle) => candle.low));
  return {
    change7d: first.open > 0 ? ((last.close - first.open) / first.open) * 100 : NaN,
    range7d: last.close > 0 ? ((high - low) / last.close) * 100 : NaN,
  };
}

function applyMarketPatch(row, patch) {
  const market = state.marketByKey.get(`${row.exchangeId}:${row.symbol}`);
  if (market) Object.assign(market, patch);
  Object.assign(row, patch);
  for (const target of [...state.rows, ...state.boardRows]) {
    if (target.base === row.base && target.exchangeId === row.exchangeId) Object.assign(target, patch);
  }
}

function uniqueMarkets(rows) {
  const seen = new Set();
  const output = [];
  for (const row of rows) {
    if (!row?.exchangeId || !row?.symbol) continue;
    const key = `${row.exchangeId}:${row.symbol}`;
    if (seen.has(key)) continue;
    seen.add(key);
    output.push(row);
  }
  return output;
}

function findCanonicalRow(base) {
  return state.rows.find((row) => row.base === base);
}

function klineKey(row, timeframe) {
  return `${row.exchangeId}:${row.symbol}:${timeframe}`;
}

function densityKey(row) {
  return `${row.exchangeId}:${row.symbol}:${state.settings.density.depthPct}`;
}

async function loadKlines(row, timeframe, limit = KLINE_LIMIT) {
  const exchange = byId(row.exchangeId);
  if (exchange.venue === "binance") return loadBinanceKlines(row, timeframe, exchange, limit);
  if (exchange.venue === "bybit") return loadBybitKlines(row, timeframe, exchange, limit);
  if (exchange.venue === "okx") return loadOkxKlines(row, timeframe, exchange, limit);
  return [];
}

async function loadBinanceKlines(row, timeframe, exchange, limit = KLINE_LIMIT) {
  const baseUrl = exchange.kind === "futures" ? "https://fapi.binance.com/fapi/v1" : "https://api.binance.com/api/v3";
  const interval = TIMEFRAME_MAP[timeframe].binance;
  const data = await fetchJson(`${baseUrl}/klines?symbol=${encodeURIComponent(row.symbol)}&interval=${interval}&limit=${limit}`);
  return data.map((item) => ({
    time: Number(item[0]),
    open: adjustedPrice(item[1], row.denom),
    high: adjustedPrice(item[2], row.denom),
    low: adjustedPrice(item[3], row.denom),
    close: adjustedPrice(item[4], row.denom),
    volume: Number(item[7] || 0),
    trades: Number(item[8] || 0),
  }));
}

async function loadBybitKlines(row, timeframe, exchange, limit = KLINE_LIMIT) {
  const category = exchange.kind === "futures" ? "linear" : "spot";
  const interval = TIMEFRAME_MAP[timeframe].bybit;
  const data = await fetchJson(
    `https://api.bybit.com/v5/market/kline?category=${category}&symbol=${encodeURIComponent(row.symbol)}&interval=${interval}&limit=${limit}`
  );
  return (data?.result?.list || [])
    .map((item) => ({
      time: Number(item[0]),
      open: adjustedPrice(item[1], row.denom),
      high: adjustedPrice(item[2], row.denom),
      low: adjustedPrice(item[3], row.denom),
      close: adjustedPrice(item[4], row.denom),
      volume: Number(item[6] || 0),
      trades: 0,
    }))
    .reverse();
}

async function loadOkxKlines(row, timeframe, exchange, limit = KLINE_LIMIT) {
  const interval = TIMEFRAME_MAP[timeframe].okx;
  const data = await fetchJson(`https://www.okx.com/api/v5/market/candles?instId=${encodeURIComponent(row.symbol)}&bar=${interval}&limit=${limit}`);
  return (data?.data || [])
    .map((item) => ({
      time: Number(item[0]),
      open: adjustedPrice(item[1], row.denom),
      high: adjustedPrice(item[2], row.denom),
      low: adjustedPrice(item[3], row.denom),
      close: adjustedPrice(item[4], row.denom),
      volume: Number(item[7] || item[6] || 0),
      trades: 0,
    }))
    .reverse();
}

function computeCandleIndicators(candles) {
  if (!candles?.length) return {};
  const last = candles.at(-1);
  const first = candles[0];
  const high = Math.max(...candles.map((candle) => candle.high));
  const low = Math.min(...candles.map((candle) => candle.low));
  const changePeriod = first.open > 0 ? ((last.close - first.open) / first.open) * 100 : NaN;
  const rangePeriod = last.close > 0 ? ((high - low) / last.close) * 100 : NaN;
  const natr = computeNatr(candles, 14);
  const volumeSpike5m = spike(candles.map((candle) => candle.volume), 14);
  const volumeSpike1h = spike(candles.map((candle) => candle.volume), 24);
  const tradesSpike5m = spike(candles.map((candle) => candle.trades || 0), 14);
  const tradesSpike1h = spike(candles.map((candle) => candle.trades || 0), 24);
  return { changePeriod, rangePeriod, natr, volumeSpike5m, volumeSpike1h, tradesSpike5m, tradesSpike1h };
}

function computeNatr(candles, period) {
  if (candles.length < period + 1) return NaN;
  const trs = [];
  for (let index = 1; index < candles.length; index += 1) {
    const candle = candles[index];
    const prev = candles[index - 1];
    trs.push(Math.max(candle.high - candle.low, Math.abs(candle.high - prev.close), Math.abs(candle.low - prev.close)));
  }
  const sample = trs.slice(-period);
  const atr = sample.reduce((sum, item) => sum + item, 0) / sample.length;
  const close = candles.at(-1).close;
  return close > 0 ? (atr / close) * 100 : NaN;
}

function spike(values, period) {
  const clean = values.filter((value) => Number.isFinite(value) && value > 0);
  if (clean.length < period + 1) return NaN;
  const last = clean.at(-1);
  const sample = clean.slice(-(period + 1), -1);
  const avg = sample.reduce((sum, item) => sum + item, 0) / sample.length;
  return avg > 0 ? last / avg : NaN;
}

function returns(candles) {
  const output = [];
  for (let index = 1; index < candles.length; index += 1) {
    const prev = candles[index - 1].close;
    const current = candles[index].close;
    if (prev > 0 && current > 0) output.push((current - prev) / prev);
  }
  return output;
}

function pearson(a, b) {
  const length = Math.min(a.length, b.length, 120);
  if (length < 12) return NaN;
  const x = a.slice(-length);
  const y = b.slice(-length);
  const meanX = x.reduce((sum, item) => sum + item, 0) / length;
  const meanY = y.reduce((sum, item) => sum + item, 0) / length;
  let numerator = 0;
  let denomX = 0;
  let denomY = 0;
  for (let index = 0; index < length; index += 1) {
    const dx = x[index] - meanX;
    const dy = y[index] - meanY;
    numerator += dx * dy;
    denomX += dx * dx;
    denomY += dy * dy;
  }
  const denom = Math.sqrt(denomX * denomY);
  return denom ? numerator / denom : NaN;
}

function updateRowIndicatorsFromCache({ resort = true } = {}) {
  for (const row of state.rows) {
    const cache = state.klineCache.get(klineKey(row, state.settings.timeframe));
    if (cache?.candles?.length) Object.assign(row, computeCandleIndicators(cache.candles));
  }
  if (resort) applyFiltersAndSort({ keepPage: true });
}

async function hydrateDensities(rows, { force = false } = {}) {
  const candidates = rows.slice(0, 18);
  await Promise.allSettled(candidates.map((row) => hydrateDensity(row, { force })));
  renderDensityMap();
  drawVisibleCanvases();
  renderFullscreenChart();
}

async function hydrateDensity(row, { force = false } = {}) {
  const key = densityKey(row);
  const cached = state.densityCache.get(key);
  if (!force && cached && Date.now() - cached.fetchedAt < DENSITY_REFRESH_MS) return;
  try {
    const levels = state.usingDemo ? buildDemoOrderbook(row) : await loadOrderbook(row);
    const densities = computeDensities(row, levels);
    state.densityCache.set(key, { densities, fetchedAt: Date.now() });
  } catch (error) {
    console.warn("Density failed", key, error);
    state.densityCache.set(key, { densities: computeDensities(row, buildDemoOrderbook(row)), fetchedAt: Date.now(), demo: true });
  }
}

async function loadOrderbook(row) {
  const exchange = byId(row.exchangeId);
  if (exchange.venue === "binance") {
    const baseUrl = exchange.kind === "futures" ? "https://fapi.binance.com/fapi/v1" : "https://api.binance.com/api/v3";
    const data = await fetchJson(`${baseUrl}/depth?symbol=${encodeURIComponent(row.symbol)}&limit=100`);
    return {
      bids: (data.bids || []).map(([price, qty]) => [adjustedPrice(price, row.denom), Number(qty), Number(price) * Number(qty)]),
      asks: (data.asks || []).map(([price, qty]) => [adjustedPrice(price, row.denom), Number(qty), Number(price) * Number(qty)]),
    };
  }
  if (exchange.venue === "bybit") {
    const category = exchange.kind === "futures" ? "linear" : "spot";
    const data = await fetchJson(`https://api.bybit.com/v5/market/orderbook?category=${category}&symbol=${encodeURIComponent(row.symbol)}&limit=50`);
    const result = data?.result || {};
    return {
      bids: (result.b || []).map(([price, qty]) => [adjustedPrice(price, row.denom), Number(qty), Number(price) * Number(qty)]),
      asks: (result.a || []).map(([price, qty]) => [adjustedPrice(price, row.denom), Number(qty), Number(price) * Number(qty)]),
    };
  }
  const data = await fetchJson(`https://www.okx.com/api/v5/market/books?instId=${encodeURIComponent(row.symbol)}&sz=50`);
  const book = data?.data?.[0] || {};
  return {
    bids: (book.bids || []).map(([price, qty]) => [adjustedPrice(price, row.denom), Number(qty), Number(price) * Number(qty)]),
    asks: (book.asks || []).map(([price, qty]) => [adjustedPrice(price, row.denom), Number(qty), Number(price) * Number(qty)]),
  };
}

function computeDensities(row, levels) {
  const brp = brpFor(row);
  const thresholds = {
    small: brp * state.settings.density.multipliers.small,
    medium: brp * state.settings.density.multipliers.medium,
    large: brp * state.settings.density.multipliers.large,
  };
  const depth = state.settings.density.depthPct;
  const output = [];

  for (const side of ["bids", "asks"]) {
    const sideName = side === "bids" ? "bid" : "ask";
    for (const [price, qty, notional] of levels[side] || []) {
      if (!Number.isFinite(price) || !Number.isFinite(notional)) continue;
      const distancePct = row.price > 0 ? ((price - row.price) / row.price) * 100 : 0;
      if (Math.abs(distancePct) > depth || notional < thresholds.small) continue;
      const size = notional >= thresholds.large ? "large" : notional >= thresholds.medium ? "medium" : "small";
      output.push({
        side: sideName,
        price,
        qty,
        notional,
        distancePct,
        size,
        round: isRoundPrice(price),
      });
    }
  }
  const strict = output.sort((a, b) => b.notional - a.notional);
  if (strict.length >= 8) return strict.slice(0, 24);

  const fallback = densityFallback(row, levels, thresholds, depth);
  const seen = new Set(strict.map((density) => `${density.side}:${density.price}`));
  for (const density of fallback) {
    const key = `${density.side}:${density.price}`;
    if (seen.has(key)) continue;
    seen.add(key);
    strict.push(density);
    if (strict.length >= 24) break;
  }
  return strict.sort((a, b) => b.notional - a.notional).slice(0, 24);
}

function densityFallback(row, levels, thresholds, depth) {
  const fallbackMin = Math.max(5_000, Math.min(thresholds.small * 0.12, row.volume24h * 0.00008));
  const output = [];
  for (const side of ["bids", "asks"]) {
    const sideName = side === "bids" ? "bid" : "ask";
    const bucketMap = new Map();
    for (const [price, qty, notional] of levels[side] || []) {
      if (!Number.isFinite(price) || !Number.isFinite(notional) || notional <= 0) continue;
      const distancePct = row.price > 0 ? ((price - row.price) / row.price) * 100 : 0;
      if (Math.abs(distancePct) > depth || notional < fallbackMin) continue;
      const bucketSize = Math.max(row.price * 0.0008, Math.abs(price) * 0.0008);
      const bucket = Math.round(price / bucketSize) * bucketSize;
      const existing = bucketMap.get(bucket) || { price, qty: 0, notional: 0, distancePct, side: sideName };
      existing.qty += qty;
      existing.notional += notional;
      existing.price = existing.notional > notional ? existing.price : price;
      existing.distancePct = row.price > 0 ? ((existing.price - row.price) / row.price) * 100 : distancePct;
      bucketMap.set(bucket, existing);
    }
    for (const item of bucketMap.values()) {
      const size = item.notional >= thresholds.large ? "large" : item.notional >= thresholds.medium ? "medium" : "small";
      output.push({
        side: item.side,
        price: item.price,
        qty: item.qty,
        notional: item.notional,
        distancePct: item.distancePct,
        size,
        round: isRoundPrice(item.price),
        fallback: true,
      });
    }
  }
  return output.sort((a, b) => b.notional - a.notional).slice(0, 24);
}

function brpFor(row) {
  const auto = clamp(row.volume24h * 0.002, 50_000, 5_000_000);
  return Number.isFinite(auto) ? Math.max(auto, state.settings.density.manualBrp) : state.settings.density.manualBrp;
}

function isRoundPrice(price) {
  if (!Number.isFinite(price) || price <= 0) return false;
  const magnitude = 10 ** Math.floor(Math.log10(price));
  const step = magnitude / 10;
  return Math.abs(price / step - Math.round(price / step)) < 0.001;
}

function drawVisibleCanvases() {
  document.querySelectorAll(".chart-card").forEach((card) => {
    const row = state.boardRows.find((item) => item.base === card.dataset.base && item.exchangeId === card.dataset.exchangeId);
    if (!row) return;
    const canvas = card.querySelector("canvas");
    const timeframe = card.dataset.timeframe;
    const candles = state.klineCache.get(klineKey(row, timeframe))?.candles || [];
    const densities = state.densityCache.get(densityKey(row))?.densities || [];
    drawChart(canvas, row, candles, densities);
  });
}

function drawChart(canvas, row, candles, densities) {
  const rect = canvas.getBoundingClientRect();
  const dpr = window.devicePixelRatio || 1;
  const width = Math.max(240, Math.floor(rect.width * dpr));
  const height = Math.max(150, Math.floor(rect.height * dpr));
  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }

  const ctx = canvas.getContext("2d");
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = getCss("--bg");
  ctx.fillRect(0, 0, width, height);

  const pad = { left: 8 * dpr, right: 54 * dpr, top: 8 * dpr, bottom: 24 * dpr };
  const chartW = width - pad.left - pad.right;
  const chartH = height - pad.top - pad.bottom;
  drawGrid(ctx, width, height, pad, dpr);

  if (!candles.length) {
    ctx.fillStyle = getCss("--muted");
    ctx.font = `${12 * dpr}px sans-serif`;
    ctx.fillText("Загрузка свечей...", pad.left + 10 * dpr, height / 2);
    return;
  }

  const visible = candles.slice(-KLINE_LIMIT);
  const prices = visible.flatMap((candle) => [candle.high, candle.low]);
  densities.forEach((density) => prices.push(density.price));
  const min = Math.min(...prices);
  const max = Math.max(...prices);
  const span = max - min || max * 0.001 || 1;
  const logScale = state.settings.logScale && min > 0 && max > 0 && max / Math.max(min, 1e-12) > 1.015;
  const yFor = (price) => yForPrice(price, { min, max, span, pad, chartH, logScale });
  const xFor = (index) => pad.left + (index / Math.max(1, visible.length - 1)) * chartW;
  const firstTime = visible[0].time;
  const lastTime = visible.at(-1).time;
  const xForTime = (time) => pad.left + ((time - firstTime) / Math.max(1, lastTime - firstTime)) * chartW;
  const card = canvas.closest(".chart-card");
  if (card?.dataset.cardKey) {
    state.chartViews.set(card.dataset.cardKey, {
      canvas,
      row,
      timeframe: card.dataset.timeframe,
      pad,
      width,
      height,
      chartW,
      chartH,
      min,
      max,
      span,
      logScale,
      firstTime,
      lastTime,
      dpr,
    });
  }

  drawVolume(ctx, visible, xFor, width, height, pad, dpr);
  drawCandles(ctx, visible, xFor, yFor, chartW, dpr);
  drawDensityLines(ctx, densities, yFor, width, pad, dpr);
  drawUserDrawings(ctx, row, { xForTime, yFor, width, height, pad, dpr });

  const last = visible.at(-1);
  const y = yFor(last.close);
  ctx.strokeStyle = "rgba(217, 242, 87, 0.36)";
  ctx.setLineDash([4 * dpr, 4 * dpr]);
  ctx.beginPath();
  ctx.moveTo(pad.left, y);
  ctx.lineTo(width - pad.right, y);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.fillStyle = getCss("--muted");
  ctx.font = `${10 * dpr}px sans-serif`;
  ctx.fillText(fmtPrice(max), width - pad.right + 6 * dpr, pad.top + 10 * dpr);
  ctx.fillText(fmtPrice(min), width - pad.right + 6 * dpr, height - pad.bottom);
  ctx.fillStyle = getCss("--accent");
  ctx.fillText(fmtPrice(last.close), width - pad.right + 6 * dpr, y + 3 * dpr);
}

function yForPrice(price, view) {
  if (view.logScale && price > 0 && view.min > 0 && view.max > 0) {
    const minLog = Math.log(view.min);
    const maxLog = Math.log(view.max);
    const logSpan = maxLog - minLog || 1;
    return view.pad.top + (1 - (Math.log(Math.max(price, view.min)) - minLog) / logSpan) * view.chartH;
  }
  return view.pad.top + (1 - (price - view.min) / Math.max(1e-12, view.span || view.max - view.min)) * view.chartH;
}

function yForView(view, price) {
  return yForPrice(price, view);
}

function priceForY(view, y) {
  const ratio = 1 - (y - view.pad.top) / Math.max(1, view.chartH);
  if (view.logScale && view.min > 0 && view.max > 0) {
    const minLog = Math.log(view.min);
    const maxLog = Math.log(view.max);
    return Math.exp(minLog + ratio * (maxLog - minLog));
  }
  return view.min + ratio * Math.max(1e-12, view.span || view.max - view.min);
}

function drawGrid(ctx, width, height, pad, dpr) {
  ctx.strokeStyle = getCss("--line-soft");
  ctx.lineWidth = 1 * dpr;
  ctx.beginPath();
  for (let i = 0; i <= 4; i += 1) {
    const y = pad.top + ((height - pad.top - pad.bottom) / 4) * i;
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
  }
  for (let i = 0; i <= 5; i += 1) {
    const x = pad.left + ((width - pad.left - pad.right) / 5) * i;
    ctx.moveTo(x, pad.top);
    ctx.lineTo(x, height - pad.bottom);
  }
  ctx.stroke();
}

function drawVolume(ctx, candles, xFor, width, height, pad, dpr) {
  const maxVolume = Math.max(...candles.map((candle) => candle.volume || 0), 1);
  const barWidth = Math.max(1.5 * dpr, (width - pad.left - pad.right) / candles.length - 1 * dpr);
  candles.forEach((candle, index) => {
    const volumeHeight = ((candle.volume || 0) / maxVolume) * (height - pad.top - pad.bottom) * 0.22;
    ctx.fillStyle = candle.close >= candle.open ? "rgba(57, 199, 127, 0.16)" : "rgba(255, 94, 112, 0.16)";
    ctx.fillRect(xFor(index) - barWidth / 2, height - pad.bottom - volumeHeight, barWidth, volumeHeight);
  });
}

function drawCandles(ctx, candles, xFor, yFor, chartW, dpr) {
  const candleWidth = clamp(chartW / candles.length - 1 * dpr, 2 * dpr, 8 * dpr);
  candles.forEach((candle, index) => {
    const x = xFor(index);
    const openY = yFor(candle.open);
    const closeY = yFor(candle.close);
    const highY = yFor(candle.high);
    const lowY = yFor(candle.low);
    const up = candle.close >= candle.open;
    ctx.strokeStyle = up ? getCss("--good") : getCss("--bad");
    ctx.fillStyle = up ? getCss("--good") : getCss("--bad");
    ctx.lineWidth = 1 * dpr;
    ctx.beginPath();
    ctx.moveTo(x, highY);
    ctx.lineTo(x, lowY);
    ctx.stroke();
    const bodyTop = Math.min(openY, closeY);
    const bodyHeight = Math.max(1.4 * dpr, Math.abs(closeY - openY));
    ctx.fillRect(x - candleWidth / 2, bodyTop, candleWidth, bodyHeight);
  });
}

function drawDensityLines(ctx, densities, yFor, width, pad, dpr) {
  densities.forEach((density) => {
    const y = yFor(density.price);
    const color = density.side === "bid" ? getCss("--good") : getCss("--bad");
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = (density.size === "large" ? 2 : density.size === "medium" ? 1.5 : 1) * dpr;
    ctx.beginPath();
    ctx.moveTo(pad.left, y);
    ctx.lineTo(width - pad.right, y);
    ctx.stroke();
    ctx.font = `${9 * dpr}px sans-serif`;
    ctx.fillText(fmtCompact(density.notional), pad.left + 4 * dpr, y - 3 * dpr);
  });
}

function drawUserDrawings(ctx, row, view) {
  if (state.settings.drawingsHidden) return;
  const drawings = state.settings.drawings.filter((drawing) => drawing.base === row.base && drawing.exchangeId === row.exchangeId);
  const active = state.drawing.active && state.drawing.active.base === row.base && state.drawing.active.exchangeId === row.exchangeId ? [state.drawing.active] : [];
  for (const drawing of [...drawings, ...active]) drawOneDrawing(ctx, drawing, view);
}

function drawOneDrawing(ctx, drawing, view) {
  const [a, b] = drawing.points || [];
  if (!a) return;
  const selected = drawing.id === state.drawing.selectedId;
  ctx.save();
  ctx.lineWidth = (selected ? 2 : 1.25) * view.dpr;
  ctx.strokeStyle = drawing.color || getCss("--accent");
  ctx.fillStyle = drawing.color || getCss("--accent");
  ctx.globalAlpha = drawing.temp ? 0.75 : 0.95;

  if (drawing.type === "alert") {
    const y = view.yFor(a.price);
    ctx.setLineDash([5 * view.dpr, 5 * view.dpr]);
    ctx.beginPath();
    ctx.moveTo(view.pad.left, y);
    ctx.lineTo(view.width - view.pad.right, y);
    ctx.stroke();
    drawDrawingLabel(ctx, `A ${fmtPrice(a.price)}`, view.pad.left + 5 * view.dpr, y - 4 * view.dpr, view.dpr);
  }

  if (drawing.type === "pencil" && (drawing.points || []).length > 1) {
    ctx.beginPath();
    drawing.points.forEach((point, index) => {
      const x = view.xForTime(point.time);
      const y = view.yFor(point.price);
      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.stroke();
    if (selected) {
      drawHandle(ctx, view.xForTime(drawing.points[0].time), view.yFor(drawing.points[0].price), view.dpr);
      const last = drawing.points.at(-1);
      drawHandle(ctx, view.xForTime(last.time), view.yFor(last.price), view.dpr);
    }
  }

  if (b && (drawing.type === "trend" || drawing.type === "ray")) {
    const x1 = view.xForTime(a.time);
    const y1 = view.yFor(a.price);
    let x2 = view.xForTime(b.time);
    let y2 = view.yFor(b.price);
    if (drawing.type === "ray") {
      const dx = x2 - x1 || 1;
      const dy = y2 - y1;
      const scale = (view.width - view.pad.right - x1) / dx;
      x2 = view.width - view.pad.right;
      y2 = y1 + dy * scale;
    }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    drawHandle(ctx, x1, y1, view.dpr);
    if (drawing.type !== "ray") drawHandle(ctx, view.xForTime(b.time), view.yFor(b.price), view.dpr);
  }

  if (b && drawing.type === "rect") {
    const x1 = view.xForTime(a.time);
    const y1 = view.yFor(a.price);
    const x2 = view.xForTime(b.time);
    const y2 = view.yFor(b.price);
    ctx.globalAlpha = 0.18;
    ctx.fillRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
    ctx.globalAlpha = drawing.temp ? 0.75 : 0.95;
    ctx.strokeRect(Math.min(x1, x2), Math.min(y1, y2), Math.abs(x2 - x1), Math.abs(y2 - y1));
  }

  if (b && drawing.type === "fib") {
    const x1 = view.xForTime(a.time);
    const x2 = view.xForTime(b.time);
    const top = a.price;
    const bottom = b.price;
    const levels = [0, 0.236, 0.382, 0.5, 0.618, 0.786, 1];
    ctx.font = `${10 * view.dpr}px sans-serif`;
    for (const level of levels) {
      const price = top + (bottom - top) * level;
      const y = view.yFor(price);
      ctx.globalAlpha = level === 0 || level === 1 ? 0.9 : 0.58;
      ctx.beginPath();
      ctx.moveTo(Math.min(x1, x2), y);
      ctx.lineTo(Math.max(x1, x2), y);
      ctx.stroke();
      drawDrawingLabel(ctx, `${(level * 100).toFixed(1)}%`, Math.max(x1, x2) + 4 * view.dpr, y - 3 * view.dpr, view.dpr);
    }
  }

  ctx.restore();
}

function drawHandle(ctx, x, y, dpr) {
  ctx.beginPath();
  ctx.arc(x, y, 3.2 * dpr, 0, Math.PI * 2);
  ctx.fill();
}

function drawDrawingLabel(ctx, text, x, y, dpr) {
  ctx.save();
  ctx.font = `${10 * dpr}px sans-serif`;
  ctx.fillText(text, x, y);
  ctx.restore();
}

function getCss(name) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function openSearch(seed = "") {
  els.searchDialog.showModal();
  els.searchInput.value = seed;
  renderSearch();
  requestAnimationFrame(() => els.searchInput.focus());
}

function renderSearch() {
  const query = normalizeSymbolText(els.searchInput.value);
  const groups = [...state.allByBase.entries()]
    .map(([base, markets]) => ({
      base,
      markets: markets.sort((a, b) => priorityIndex(a.exchangeId) - priorityIndex(b.exchangeId)),
      volume: Math.max(...markets.map((market) => market.volume24h || 0)),
    }))
    .filter((item) => {
      if (!query) return true;
      return item.base.includes(query) || query.includes(item.base) || isOneTypo(query, item.base);
    })
    .sort((a, b) => b.volume - a.volume)
    .slice(0, 80);

  els.searchResults.innerHTML = groups
    .map((item) => {
      const priority = chooseByPriority(item.markets);
      const chips = item.markets
        .map((market) => `<button class="chip" data-search-base="${escapeHtml(item.base)}" data-search-exchange="${market.exchangeId}" type="button" style="color:${byId(market.exchangeId).color}">${byId(market.exchangeId).shortName}</button>`)
        .join("");
      return `
        <div class="search-row" data-search-base="${escapeHtml(item.base)}" data-search-exchange="${priority.exchangeId}">
          <div>
            <strong>${escapeHtml(item.base)}</strong>
            <span>${fmtCompact(item.volume)} · ${item.markets.length} бирж</span>
          </div>
          <div class="exchange-chips">${chips}</div>
        </div>`;
    })
    .join("");
}

function isOneTypo(query, target) {
  if (!query || Math.abs(query.length - target.length) > 1) return false;
  let edits = 0;
  let i = 0;
  let j = 0;
  while (i < query.length && j < target.length) {
    if (query[i] === target[j]) {
      i += 1;
      j += 1;
    } else {
      edits += 1;
      if (edits > 1) return false;
      if (query.length > target.length) i += 1;
      else if (target.length > query.length) j += 1;
      else {
        i += 1;
        j += 1;
      }
    }
  }
  return true;
}

function openFocus(base, exchangeId) {
  state.mode = "focus";
  state.focus = { base, exchangeId };
  state.settings.page = 0;
  applyFiltersAndSort();
  renderAll();
  hydrateVisible();
}

function setMode(mode) {
  state.mode = mode;
  if (mode !== "focus") state.focus = null;
  state.settings.page = 0;
  applyFiltersAndSort();
  renderAll();
  hydrateVisible();
}

function openTerminal(base, exchangeId) {
  const market = terminalMarket(base, exchangeId);
  const url = market ? terminalUrl(market) : "";
  if (!url) {
    toast("Для этой монеты нет терминальной ссылки", "warn");
    return;
  }
  window.open(url, "_blank", "noopener,noreferrer");
}

function terminalMarket(base, exchangeId) {
  const markets = state.allByBase.get(base) || [];
  const preferred = state.settings.terminal;
  if (preferred && preferred !== "auto") {
    const forced = markets.find((market) => byId(market.exchangeId).venue === preferred && market.exchangeId === exchangeId) || markets.find((market) => byId(market.exchangeId).venue === preferred);
    if (forced) return forced;
  }
  return markets.find((market) => market.exchangeId === exchangeId) || chooseByPriority(markets);
}

function terminalUrl(market) {
  const exchange = byId(market.exchangeId);
  const base = encodeURIComponent(market.rawBase || market.base);
  if (exchange.venue === "binance") {
    return exchange.kind === "futures"
      ? `https://www.binance.com/en/futures/${encodeURIComponent(market.symbol)}`
      : `https://www.binance.com/en/trade/${base}_USDT?type=spot`;
  }
  if (exchange.venue === "bybit") {
    return exchange.kind === "futures"
      ? `https://www.bybit.com/trade/usdt/${encodeURIComponent(market.symbol)}`
      : `https://www.bybit.com/en/trade/spot/${base}/USDT`;
  }
  if (exchange.venue === "okx") {
    const okxSymbol = String(market.symbol).toLowerCase();
    return exchange.kind === "futures" ? `https://www.okx.com/trade-swap/${okxSymbol}` : `https://www.okx.com/trade-spot/${okxSymbol}`;
  }
  return "";
}

function cycleGroup(base) {
  const current = state.settings.groupMap[base] || "none";
  const groups = GROUPS.map((group) => group.id);
  const next = groups[(groups.indexOf(current) + 1) % groups.length];
  if (next === "none") delete state.settings.groupMap[base];
  else state.settings.groupMap[base] = next;
  buildRows();
  renderAll();
}

function addAlert(base, exchangeId, price = null) {
  const market = (state.allByBase.get(base) || []).find((item) => item.exchangeId === exchangeId) || findCanonicalRow(base);
  if (!market) return;
  const defaultPrice = Number.isFinite(price) ? price : market.price;
  const input = window.prompt(`Цена алерта для ${base}`, fmtPrice(defaultPrice));
  if (!input) return;
  const target = Number(String(input).replace(",", "."));
  if (!Number.isFinite(target) || target <= 0) {
    toast("Нужна корректная цена алерта", "bad");
    return;
  }
  const alert = {
    id: crypto.randomUUID(),
    base,
    exchangeId,
    symbol: market.symbol,
    price: target,
    direction: target >= market.price ? "above" : "below",
    active: true,
    createdAt: Date.now(),
  };
  state.settings.alerts.push(alert);
  saveSettings();
  renderAlerts();
  pushServerAlert(alert).then((ok) => {
    saveSettings();
    renderAlerts();
    if (ok) toast("Алерт синхронизирован с сервером", "good");
  });
  toast(`Алерт ${base} ${target >= market.price ? "выше" : "ниже"} ${fmtPrice(target)}`, "good");
}

function checkAlerts() {
  let changed = false;
  for (const alert of state.settings.alerts) {
    if (!alert.active) continue;
    const market = (state.allByBase.get(alert.base) || []).find((item) => item.exchangeId === alert.exchangeId) || findCanonicalRow(alert.base);
    if (!market) continue;
    const fired = alert.direction === "above" ? market.price >= alert.price : market.price <= alert.price;
    if (!fired) continue;
    alert.active = false;
    changed = true;
    toast(`Сработал алерт: ${alert.base} ${fmtPrice(market.price)}`, "good");
    beep();
  }
  if (changed) {
    saveSettings();
    renderAlerts();
  }
}

function checkImpulseAlerts() {
  if (!state.settings.signals.impulseAlerts) return;
  const rows = uniqueMarkets([...state.boardRows, ...state.visibleRows.slice(0, 80)]);
  const windows = [
    { key: "1m", ms: 60_000, threshold: Number(state.settings.signals.impulse1mPct || 0.8) },
    { key: "5m", ms: 5 * 60_000, threshold: Number(state.settings.signals.impulse5mPct || 1.8) },
  ];
  for (const row of rows) {
    if ((state.settings.impulseMuted || {})[row.base] > Date.now()) continue;
    for (const windowDef of windows) {
      const pct = impulsePct(row, windowDef.ms);
      if (!Number.isFinite(pct) || Math.abs(pct) < windowDef.threshold) continue;
      const direction = pct > 0 ? "up" : "down";
      const key = `${row.exchangeId}:${row.symbol}:${windowDef.key}:${direction}`;
      if (Date.now() - (state.impulseLast.get(key) || 0) < IMPULSE_COOLDOWN_MS) continue;
      state.impulseLast.set(key, Date.now());
      addEvent({
        type: "impulse",
        tone: pct > 0 ? "good" : "bad",
        base: row.base,
        exchangeId: row.exchangeId,
        title: `${row.base} импульс ${windowDef.key}`,
        detail: `${fmtPct(pct, 2)} · ${byId(row.exchangeId).shortName} · цена ${fmtPrice(row.price)}`,
      });
      toast(`Импульс ${row.base} ${windowDef.key}: ${fmtPct(pct, 2)}`, pct > 0 ? "good" : "bad");
      beep();
    }
  }
}

function impulsePct(row, windowMs) {
  const history = state.priceHistory.get(`${row.exchangeId}:${row.symbol}`) || [];
  if (history.length >= 2) {
    const target = Date.now() - windowMs;
    const old = history.find((point) => point.time >= target) || history[0];
    const last = history.at(-1);
    if (old?.price > 0 && last?.price > 0 && last.time - old.time >= windowMs * 0.45) return ((last.price - old.price) / old.price) * 100;
  }

  const timeframe = windowMs <= 60_000 ? "1m" : "5m";
  const candles = state.klineCache.get(klineKey(row, timeframe))?.candles || [];
  if (candles.length < 2) return NaN;
  const startTime = Date.now() - windowMs;
  const start = candles.find((candle) => candle.time >= startTime) || candles.at(-2);
  const last = candles.at(-1);
  return start?.open > 0 && last?.close > 0 ? ((last.close - start.open) / start.open) * 100 : NaN;
}

function recordPricePoint(market) {
  if (!market?.symbol || !Number.isFinite(market.price) || market.price <= 0) return;
  const key = `${market.exchangeId}:${market.symbol}`;
  const history = state.priceHistory.get(key) || [];
  const last = history.at(-1);
  if (last && Date.now() - last.time < 900 && Math.abs(last.price - market.price) / market.price < 0.00001) return;
  history.push({ time: Date.now(), price: market.price });
  const cutoff = Date.now() - 6 * 60_000;
  while (history.length > 2 && history[0].time < cutoff) history.shift();
  state.priceHistory.set(key, history);
}

function addEvent(event) {
  if (event.dedupeKey && (state.settings.events || []).some((item) => item.dedupeKey === event.dedupeKey)) return;
  const next = {
    id: event.id || crypto.randomUUID(),
    type: event.type || "system",
    tone: event.tone || "",
    title: event.title || "Событие",
    detail: event.detail || "",
    base: event.base || "",
    exchangeId: event.exchangeId || "",
    dedupeKey: event.dedupeKey || "",
    createdAt: event.createdAt || Date.now(),
  };
  state.settings.events = [next, ...(state.settings.events || [])].slice(0, EVENT_LIMIT);
  saveSettings();
  renderEvents();
}

function maybeAddFundingEvent(market) {
  const key = `funding:${market.exchangeId}:${market.symbol}:${market.nextFundingTime}`;
  if (state.impulseLast.has(key)) return;
  state.impulseLast.set(key, Date.now());
  addEvent({
    type: "funding",
    tone: "warn",
    base: market.base,
    exchangeId: market.exchangeId,
    dedupeKey: key,
    title: `${market.base} крупный фандинг`,
    detail: `${fmtPct(market.fundingRate, 3)} · через ${fmtDuration(market.nextFundingTime - Date.now())}`,
  });
}

function beep() {
  try {
    const audio = new AudioContext();
    const oscillator = audio.createOscillator();
    const gain = audio.createGain();
    oscillator.frequency.value = 880;
    oscillator.connect(gain);
    gain.connect(audio.destination);
    gain.gain.setValueAtTime(0.0001, audio.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.12, audio.currentTime + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + 0.22);
    oscillator.start();
    oscillator.stop(audio.currentTime + 0.25);
  } catch {
    /* no audio */
  }
}

function buildDemoMarkets() {
  const bases = [
    "BTC",
    "ETH",
    "SOL",
    "BNB",
    "XRP",
    "DOGE",
    "ADA",
    "TON",
    "AVAX",
    "LINK",
    "SUI",
    "APT",
    "OP",
    "ARB",
    "NEAR",
    "ENA",
    "WIF",
    "PEPE",
    "SHIB",
    "LTC",
    "BCH",
    "INJ",
    "TIA",
    "SEI",
    "ORDI",
    "JUP",
    "JTO",
    "FET",
    "GALA",
    "AAVE",
    "CRV",
    "UNI",
    "ONDO",
    "POLYX",
    "ZEC",
    "VIRTUAL",
    "PIPPIN",
    "VANRY",
  ];
  const prices = { BTC: 69000, ETH: 3600, SOL: 155, BNB: 610, XRP: 0.52, DOGE: 0.15, PEPE: 0.000012, SHIB: 0.000022 };
  const output = [];
  for (const exchange of EXCHANGES) {
    bases.forEach((base, index) => {
      const seed = seeded(`${exchange.id}:${base}`);
      const denom = ["PEPE", "SHIB"].includes(base) && exchange.kind === "futures" ? 1000 : 1;
      const price = (prices[base] || (0.05 + seed * 120)) * (0.985 + seed * 0.03);
      const change = (seed - 0.5) * 42;
      const volume = (1 + seed * 600) * 1_000_000 * (index < 8 ? 12 : 1);
      const rawBase = denom > 1 ? `${denom}${base}` : base;
      const symbol = exchange.venue === "okx" ? `${rawBase}-USDT${exchange.kind === "futures" ? "-SWAP" : ""}` : `${rawBase}USDT`;
      const nextFundingHour = Math.ceil(Date.now() / (8 * 3_600_000)) * (8 * 3_600_000);
      output.push({
        key: `${exchange.id}:${symbol}`,
        exchangeId: exchange.id,
        symbol,
        rawBase,
        base,
        denom,
        price,
        rawPrice: price * denom,
        change24h: change,
        high24h: price * (1 + Math.abs(change) / 150 + seed * 0.04),
        low24h: price * (1 - Math.abs(change) / 180 - seed * 0.03),
        range24h: 4 + seed * 28,
        volume24h: volume,
        trades24h: Math.round(volume / price / 12),
        fundingRate: exchange.kind === "futures" ? (seed - 0.5) * 0.36 : NaN,
        nextFundingTime: exchange.kind === "futures" ? nextFundingHour : 0,
        source: "demo",
      });
    });
  }
  return output;
}

function buildDemoCandles(row, timeframe) {
  const seed = seeded(`${row.exchangeId}:${row.base}:${timeframe}`);
  const map = TIMEFRAME_MAP[timeframe] || TIMEFRAME_MAP["5m"];
  const candles = [];
  let price = row.price || 100 * (0.5 + seed);
  const now = Math.floor(Date.now() / map.ms) * map.ms;
  for (let index = KLINE_LIMIT - 1; index >= 0; index -= 1) {
    const noise = Math.sin((index + seed * 30) / 7) * 0.004 + (seeded(`${row.base}:${index}`) - 0.5) * 0.012;
    const open = price;
    const close = price * (1 + noise);
    const high = Math.max(open, close) * (1 + 0.002 + seeded(`${row.base}:h:${index}`) * 0.007);
    const low = Math.min(open, close) * (1 - 0.002 - seeded(`${row.base}:l:${index}`) * 0.007);
    const volume = row.volume24h / 288 * (0.25 + seeded(`${row.base}:v:${index}`) * 1.5);
    candles.unshift({
      time: now - index * map.ms,
      open,
      high,
      low,
      close,
      volume,
      trades: Math.round(volume / close / 2),
    });
    price = close;
  }
  return candles;
}

function buildDemoOrderbook(row) {
  const bids = [];
  const asks = [];
  const step = row.price * 0.001;
  for (let index = 1; index <= 50; index += 1) {
    const bidPrice = row.price - step * index;
    const askPrice = row.price + step * index;
    const bidNotional = row.volume24h * (0.0001 + seeded(`${row.base}:b:${index}`) * 0.003);
    const askNotional = row.volume24h * (0.0001 + seeded(`${row.base}:a:${index}`) * 0.003);
    bids.push([bidPrice, bidNotional / bidPrice, bidNotional]);
    asks.push([askPrice, askNotional / askPrice, askNotional]);
  }
  return { bids, asks };
}

function seeded(input) {
  let hash = 2166136261;
  for (let index = 0; index < input.length; index += 1) {
    hash ^= input.charCodeAt(index);
    hash = Math.imul(hash, 16777619);
  }
  return ((hash >>> 0) % 10000) / 10000;
}

function symbolForBtc(exchangeId) {
  const exchange = byId(exchangeId);
  if (exchange.venue === "okx") return exchange.kind === "futures" ? "BTC-USDT-SWAP" : "BTC-USDT";
  return "BTCUSDT";
}

function bindEvents() {
  els.refreshBtn.addEventListener("click", () => refreshMarket());
  els.searchBtn.addEventListener("click", () => openSearch());
  els.settingsBtn.addEventListener("click", () => els.settingsDialog.showModal());
  els.closeSettingsBtn.addEventListener("click", () => els.settingsDialog.close());
  els.drawingToolbar.addEventListener("click", (event) => {
    const toolButton = event.target.closest("[data-drawing-tool]");
    if (toolButton) setDrawingTool(toolButton.dataset.drawingTool);
  });
  els.toggleDrawingsBtn.addEventListener("click", () => {
    state.settings.drawingsHidden = !state.settings.drawingsHidden;
    saveSettings();
    renderDrawingToolbar();
    drawVisibleCanvases();
  });
  els.toggleRightPanelBtn.addEventListener("click", () => {
    state.settings.rightPanel = !state.settings.rightPanel;
    saveSettings();
    renderChrome();
  });

  document.querySelectorAll("[data-mode-btn]").forEach((button) => {
    button.addEventListener("click", () => setMode(button.dataset.modeBtn));
  });

  els.exchangeToggles.addEventListener("click", (event) => {
    const button = event.target.closest("[data-exchange-toggle]");
    if (!button) return;
    const id = button.dataset.exchangeToggle;
    state.settings.enabled[id] = !state.settings.enabled[id];
    buildRows();
    renderAll();
    hydrateVisible();
  });

  els.timeframeSelect.addEventListener("change", () => {
    state.settings.timeframe = els.timeframeSelect.value;
    state.settings.page = 0;
    saveSettings();
    applyFiltersAndSort();
    renderAll();
    hydrateVisible();
  });

  els.volumeFilterSelect.addEventListener("change", () => {
    state.settings.volumeFilter = Number(els.volumeFilterSelect.value);
    applyFiltersAndSort();
    renderAll();
    hydrateVisible();
  });

  els.sortSelect.addEventListener("change", () => {
    state.settings.sortKey = els.sortSelect.value;
    applyFiltersAndSort();
    renderAll();
    hydrateVisible();
  });

  els.gridMinusBtn.addEventListener("click", () => resizeGrid(-1));
  els.gridPlusBtn.addEventListener("click", () => resizeGrid(1));
  els.prevPageBtn.addEventListener("click", () => changePage(-1));
  els.nextPageBtn.addEventListener("click", () => changePage(1));

  els.chartBoard.addEventListener("mouseenter", () => freezeSort(), true);
  els.chartBoard.addEventListener("click", handleBoardClick);
  els.chartBoard.addEventListener("pointerdown", handleChartPointerDown);
  els.chartBoard.addEventListener("pointermove", handleChartPointerMove);
  window.addEventListener("pointerup", handleChartPointerUp);
  els.chartBoard.addEventListener("contextmenu", (event) => {
    const card = event.target.closest(".chart-card");
    if (!card || !event.shiftKey) return;
    event.preventDefault();
    openFocus(card.dataset.base, card.dataset.exchangeId);
  });

  document.querySelector(".tabs").addEventListener("click", (event) => {
    const button = event.target.closest("[data-tab]");
    if (!button) return;
    state.activeTab = button.dataset.tab;
    renderSide();
  });

  els.groupFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-group-filter]");
    if (!button) return;
    state.settings.activeGroup = button.dataset.groupFilter;
    if (state.settings.activeGroup !== "none") state.mode = "group";
    applyFiltersAndSort();
    renderAll();
    hydrateVisible();
  });

  els.coinList.addEventListener("click", (event) => {
    const terminalButton = event.target.closest("[data-terminal-base]");
    if (terminalButton) {
      event.stopPropagation();
      openTerminal(terminalButton.dataset.terminalBase, terminalButton.dataset.terminalExchange);
      return;
    }
    const row = event.target.closest(".coin-row");
    if (!row) return;
    openFocus(row.dataset.base, row.dataset.exchangeId);
  });
  els.coinList.addEventListener("dragstart", handleCoinDragStart);
  els.coinList.addEventListener("dragover", handleCoinDragOver);
  els.coinList.addEventListener("dragleave", handleCoinDragLeave);
  els.coinList.addEventListener("drop", handleCoinDrop);
  els.coinList.addEventListener("dragend", () => {
    state.dragBase = "";
    document.querySelectorAll(".coin-row.is-drop-target").forEach((row) => row.classList.remove("is-drop-target"));
  });

  els.densityMap.addEventListener("click", (event) => {
    const row = event.target.closest(".density-row");
    if (!row) return;
    openFocus(row.dataset.base, row.dataset.exchangeId);
  });
  els.refreshDensitiesBtn.addEventListener("click", () => {
    hydrateDensities(state.boardRows, { force: true });
    toast("Плотности обновляются", "warn");
  });

  els.addAlertBtn.addEventListener("click", () => {
    const row = state.boardRows[0] || state.visibleRows[0];
    if (row) addAlert(row.base, row.exchangeId);
  });

  els.alertList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-alert-remove]");
    if (!button) return;
    const removed = state.settings.alerts.find((alert) => alert.id === button.dataset.alertRemove);
    state.settings.alerts = state.settings.alerts.filter((alert) => alert.id !== button.dataset.alertRemove);
    saveSettings();
    renderAlerts();
    if (removed?.serverId || removed?.serverSynced) {
      serverFetch(`/api/server-alerts/${encodeURIComponent(removed.serverId || removed.id)}`, { method: "DELETE" })
        .then(() => refreshServerHealth())
        .catch(() => {});
    }
  });

  els.eventList.addEventListener("click", (event) => {
    const mute = event.target.closest("[data-mute-impulse]");
    if (mute) {
      state.settings.impulseMuted[mute.dataset.muteImpulse] = Date.now() + 60 * 60_000;
      saveSettings();
      renderEvents();
      renderInactive();
      toast(`${mute.dataset.muteImpulse}: импульсы выключены на час`, "warn");
      return;
    }
    const terminal = event.target.closest("[data-event-terminal]");
    const item = event.target.closest(".event-item");
    if (!item) return;
    if (terminal) {
      openTerminal(item.dataset.eventBase, item.dataset.eventExchange);
      return;
    }
    if (item.dataset.eventBase && item.dataset.eventExchange) openFocus(item.dataset.eventBase, item.dataset.eventExchange);
  });

  els.clearEventsBtn.addEventListener("click", () => {
    state.settings.events = [];
    saveSettings();
    renderEvents();
    toast("События очищены", "warn");
  });

  els.inactiveList.addEventListener("click", (event) => {
    const button = event.target.closest("[data-restore-base]");
    if (button) {
      delete state.settings.hidden[button.dataset.restoreBase];
      buildRows();
      renderAll();
      hydrateVisible();
      return;
    }
    const unmute = event.target.closest("[data-unmute-impulse]");
    if (!unmute) return;
    delete state.settings.impulseMuted[unmute.dataset.unmuteImpulse];
    saveSettings();
    renderInactive();
    toast(`${unmute.dataset.unmuteImpulse}: импульсы включены`, "good");
  });

  els.clearInactiveBtn.addEventListener("click", () => {
    state.settings.hidden = {};
    saveSettings();
    buildRows();
    renderAll();
  });
  els.clearDrawingsBtn.addEventListener("click", () => {
    pushDrawingHistory();
    state.settings.drawings = [];
    state.drawing.selectedId = "";
    saveSettings();
    updateDrawingDataset();
    drawVisibleCanvases();
    toast("Рисовашки очищены", "warn");
  });
  els.clearAlertsBtn.addEventListener("click", () => {
    state.settings.alerts = [];
    saveSettings();
    renderAlerts();
    serverFetch("/api/server-alerts/clear", { method: "POST", body: "{}" })
      .then(() => refreshServerHealth())
      .catch(() => {});
    toast("Алерты очищены", "warn");
  });
  els.syncServerAlertsBtn.addEventListener("click", syncServerAlerts);
  els.testTelegramBtn.addEventListener("click", testTelegram);
  els.reconnectStreamsBtn.addEventListener("click", manualReconnectStreams);
  els.clearStreamStatsBtn.addEventListener("click", clearStreamStats);
  els.exportSettingsBtn.addEventListener("click", exportSettings);
  els.importSettingsBtn.addEventListener("click", () => els.importSettingsInput.click());
  els.importSettingsInput.addEventListener("change", () => importSettingsFile(els.importSettingsInput.files?.[0]));
  els.closeChartDialogBtn.addEventListener("click", () => els.chartDialog.close());
  els.fullChartTerminalBtn.addEventListener("click", () => {
    if (state.fullscreen) openTerminal(state.fullscreen.base, state.fullscreen.exchangeId);
  });
  els.fullChartFocusBtn.addEventListener("click", () => {
    if (!state.fullscreen) return;
    const target = { ...state.fullscreen };
    els.chartDialog.close();
    openFocus(target.base, target.exchangeId);
  });
  els.chartDialog.addEventListener("close", () => {
    state.fullscreen = null;
  });
  els.clearHiddenBtn.addEventListener("click", () => {
    state.settings.hidden = {};
    saveSettings();
    buildRows();
    renderAll();
    hydrateVisible();
    toast("Скрытые монеты возвращены", "warn");
  });
  els.resetLayoutBtn.addEventListener("click", () => {
    state.settings.grid = { ...DEFAULT_SETTINGS.grid };
    state.settings.page = 0;
    state.mode = "screener";
    state.focus = null;
    saveSettings();
    applyFiltersAndSort();
    renderAll();
    hydrateVisible();
    toast("Сетка сброшена", "warn");
  });

  els.searchInput.addEventListener("input", renderSearch);
  els.searchResults.addEventListener("click", (event) => {
    const chip = event.target.closest("[data-search-base]");
    if (!chip) return;
    openFocus(chip.dataset.searchBase, chip.dataset.searchExchange);
    els.searchDialog.close();
  });

  els.priorityList.addEventListener("click", (event) => {
    const up = event.target.closest("[data-priority-up]");
    const down = event.target.closest("[data-priority-down]");
    if (up) movePriority(up.dataset.priorityUp, -1);
    if (down) movePriority(down.dataset.priorityDown, 1);
  });
  els.priorityList.addEventListener("change", (event) => {
    const input = event.target.closest("[data-volume-factor]");
    if (!input) return;
    state.settings.volumeFactor[input.dataset.volumeFactor] = clamp(Number(input.value) || 1, 0.05, 5);
    saveSettings();
    buildRows();
    renderAll();
  });

  for (const input of [
    els.importantChangeInput,
    els.importantRangeInput,
    els.importantVolumeInput,
    els.importantNatrInput,
    els.importantFundingInput,
    els.manualBrpInput,
    els.smallDensityInput,
    els.mediumDensityInput,
    els.largeDensityInput,
    els.themeSelect,
    els.watermarkOpacityInput,
    els.autoRefreshInput,
    els.logScaleInput,
    els.focusLayoutSelect,
    els.focusChartCountInput,
    els.focusCompactInput,
    els.listingAlertsInput,
    els.impulseAlertsInput,
    els.impulse1mInput,
    els.impulse5mInput,
    els.terminalSelect,
    els.densityDepthSelect,
  ]) {
    input.addEventListener("change", applySettingsInputs);
    input.addEventListener("input", input.type === "range" ? applySettingsInputs : () => {});
  }

  els.manualSortBtn.addEventListener("click", () => {
    state.settings.manualSort = !state.settings.manualSort;
    if (state.settings.manualSort && !state.settings.manualOrder.length) {
      state.settings.manualOrder = state.visibleRows.map((row) => row.base);
    }
    applyFiltersAndSort({ keepPage: true });
    renderAll();
  });

  window.addEventListener("keydown", handleHotkeys);
  window.addEventListener("resize", () => {
    renderBoard();
    renderSide();
  });
  window.addEventListener("beforeunload", closeManagedSockets);
}

function handleBoardClick(event) {
  const button = event.target.closest("[data-action]");
  if (!button) return;
  const card = event.target.closest(".chart-card");
  if (!card) return;
  const base = card.dataset.base;
  const exchangeId = card.dataset.exchangeId;

  if (button.dataset.action === "focus") openFocus(base, exchangeId);
  if (button.dataset.action === "fullscreen") openFullscreenChart(base, exchangeId, card.dataset.timeframe || state.settings.timeframe);
  if (button.dataset.action === "terminal") openTerminal(base, exchangeId);
  if (button.dataset.action === "group") cycleGroup(base);
  if (button.dataset.action === "hide") {
    state.settings.hidden[base] = true;
    buildRows();
    renderAll();
    hydrateVisible();
  }
  if (button.dataset.action === "alert") addAlert(base, exchangeId);
}

function setDrawingTool(tool) {
  state.drawing.tool = tool || "cursor";
  renderDrawingToolbar();
  toast(`Инструмент: ${drawingToolLabel(state.drawing.tool)}`, "good");
}

function drawingToolLabel(tool) {
  return {
    cursor: "курсор",
    alert: "алерт",
    trend: "трендовая",
    ray: "луч",
    rect: "прямоугольник",
    fib: "фиба",
    pencil: "карандаш",
  }[tool] || tool;
}

function handleChartPointerDown(event) {
  if (!(event.target instanceof HTMLCanvasElement)) return;
  if (state.drawing.tool === "cursor") {
    selectNearestDrawing(event);
    return;
  }
  let point = chartPointFromEvent(event);
  if (!point) return;
  if (event.ctrlKey) point = magnetPoint(point);
  event.preventDefault();

  if (state.drawing.tool === "alert") {
    pushDrawingHistory();
    const drawing = makeDrawing("alert", point.row, [point]);
    state.settings.drawings.push(drawing);
    createDirectAlert(point.row.base, point.row.exchangeId, point.price);
    state.drawing.selectedId = drawing.id;
    saveSettings();
    updateDrawingDataset();
    drawVisibleCanvases();
    return;
  }

  if (state.drawing.tool === "pencil") {
    state.drawing.active = makeDrawing("pencil", point.row, [point], true);
    state.drawing.selectedId = "";
    point.canvas.setPointerCapture?.(event.pointerId);
    drawVisibleCanvases();
    return;
  }

  state.drawing.active = makeDrawing(state.drawing.tool, point.row, [point, point], true);
  state.drawing.selectedId = "";
  point.canvas.setPointerCapture?.(event.pointerId);
  drawVisibleCanvases();
}

function handleChartPointerMove(event) {
  if (!state.drawing.active) return;
  let point = chartPointFromEvent(event);
  if (!point) return;
  if (event.ctrlKey) point = magnetPoint(point);
  const active = state.drawing.active;
  const first = active.points[0];
  if (active.type === "pencil") {
    const last = active.points.at(-1);
    const distance = last ? drawingPointDistancePx(point, last) : Infinity;
    if (!last || distance > 3 * point.view.dpr) active.points.push({ time: point.time, price: point.price });
    drawVisibleCanvases();
    return;
  }
  let next = point;
  if (event.shiftKey && (active.type === "trend" || active.type === "ray")) {
    const timeSpan = Math.abs(point.time - first.time);
    const priceSpan = Math.abs(point.price - first.price) / Math.max(1e-12, Math.abs(first.price));
    next = priceSpan < timeSpan / Math.max(1, point.view.lastTime - point.view.firstTime) ? { ...point, price: first.price } : { ...point, time: first.time };
  }
  active.points[1] = next;
  drawVisibleCanvases();
}

function handleChartPointerUp(event) {
  if (!state.drawing.active) return;
  const active = state.drawing.active;
  state.drawing.active = null;
  if (!drawingHasSize(active)) {
    drawVisibleCanvases();
    return;
  }
  active.temp = false;
  pushDrawingHistory();
  state.settings.drawings.push(active);
  state.drawing.selectedId = active.id;
  state.drawing.redo = [];
  saveSettings();
  updateDrawingDataset();
  drawVisibleCanvases();
}

function chartPointFromEvent(event) {
  const canvas = event.target instanceof HTMLCanvasElement ? event.target : event.target.closest?.("canvas");
  const card = canvas?.closest(".chart-card");
  if (!canvas || !card) return null;
  const view = state.chartViews.get(card.dataset.cardKey);
  if (!view) return null;
  const rect = canvas.getBoundingClientRect();
  const x = clamp((event.clientX - rect.left) * view.dpr, view.pad.left, view.width - view.pad.right);
  const y = clamp((event.clientY - rect.top) * view.dpr, view.pad.top, view.height - view.pad.bottom);
  const time = view.firstTime + ((x - view.pad.left) / Math.max(1, view.chartW)) * (view.lastTime - view.firstTime);
  const price = priceForY(view, y);
  return { time, price, x, y, base: view.row.base, exchangeId: view.row.exchangeId, row: view.row, canvas, view };
}

function drawingPointDistancePx(point, drawingPoint) {
  const x = point.view.pad.left + ((drawingPoint.time - point.view.firstTime) / Math.max(1, point.view.lastTime - point.view.firstTime)) * point.view.chartW;
  const y = yForView(point.view, drawingPoint.price);
  return Math.hypot(point.x - x, point.y - y);
}

function magnetPoint(point) {
  const threshold = 13 * point.view.dpr;
  const candidates = [];
  const candles = state.klineCache.get(klineKey(point.row, point.view.timeframe))?.candles?.slice(-KLINE_LIMIT) || [];
  for (const candle of candles) {
    for (const price of [candle.high, candle.low, candle.open, candle.close]) {
      if (!Number.isFinite(price)) continue;
      candidates.push({ time: candle.time, price, kind: "candle" });
    }
  }
  const densities = state.densityCache.get(densityKey(point.row))?.densities || [];
  for (const density of densities) {
    if (Number.isFinite(density.price)) candidates.push({ time: point.time, price: density.price, kind: "density" });
  }

  let best = null;
  for (const candidate of candidates) {
    const x = candidate.kind === "density" ? point.x : point.view.pad.left + ((candidate.time - point.view.firstTime) / Math.max(1, point.view.lastTime - point.view.firstTime)) * point.view.chartW;
    const y = yForView(point.view, candidate.price);
    const score = Math.hypot(point.x - x, point.y - y);
    if (score <= threshold && (!best || score < best.score)) best = { ...candidate, score };
  }
  return best ? { ...point, time: best.time, price: best.price } : point;
}

function makeDrawing(type, row, points, temp = false) {
  return {
    id: crypto.randomUUID(),
    type,
    base: row.base,
    exchangeId: row.exchangeId,
    color: drawingColor(type),
    points: points.map((point) => ({ time: point.time, price: point.price })),
    createdAt: Date.now(),
    temp,
  };
}

function drawingColor(type) {
  return {
    alert: getCss("--warn"),
    trend: getCss("--accent"),
    ray: getCss("--info"),
    rect: getCss("--violet"),
    fib: getCss("--accent-2"),
    pencil: getCss("--accent"),
  }[type] || getCss("--accent");
}

function drawingHasSize(drawing) {
  const [a, b] = drawing.points || [];
  if (drawing.type === "pencil") return (drawing.points || []).length > 2;
  if (!a || !b) return drawing.type === "alert";
  return Math.abs(a.time - b.time) > 1000 || Math.abs(a.price - b.price) / Math.max(1e-12, Math.abs(a.price)) > 0.0001;
}

function createDirectAlert(base, exchangeId, price) {
  const market = (state.allByBase.get(base) || []).find((item) => item.exchangeId === exchangeId) || findCanonicalRow(base);
  if (!market) return;
  const alert = {
    id: crypto.randomUUID(),
    base,
    exchangeId,
    symbol: market.symbol,
    price,
    direction: price >= market.price ? "above" : "below",
    active: true,
    createdAt: Date.now(),
  };
  state.settings.alerts.push(alert);
  saveSettings();
  renderAlerts();
  pushServerAlert(alert).then((ok) => {
    saveSettings();
    renderAlerts();
    if (ok) toast("Алерт синхронизирован с сервером", "good");
  });
  toast(`Алерт ${base} ${price >= market.price ? "выше" : "ниже"} ${fmtPrice(price)}`, "good");
}

function pushDrawingHistory() {
  state.drawing.undo.push(JSON.stringify(state.settings.drawings));
  if (state.drawing.undo.length > 80) state.drawing.undo.shift();
}

function undoDrawing() {
  if (!state.drawing.undo.length) return;
  state.drawing.redo.push(JSON.stringify(state.settings.drawings));
  state.settings.drawings = JSON.parse(state.drawing.undo.pop());
  state.drawing.selectedId = "";
  saveSettings();
  updateDrawingDataset();
  drawVisibleCanvases();
}

function redoDrawing() {
  if (!state.drawing.redo.length) return;
  state.drawing.undo.push(JSON.stringify(state.settings.drawings));
  state.settings.drawings = JSON.parse(state.drawing.redo.pop());
  saveSettings();
  updateDrawingDataset();
  drawVisibleCanvases();
}

function deleteSelectedDrawing() {
  if (!state.drawing.selectedId) return;
  pushDrawingHistory();
  state.settings.drawings = state.settings.drawings.filter((drawing) => drawing.id !== state.drawing.selectedId);
  state.drawing.selectedId = "";
  saveSettings();
  updateDrawingDataset();
  drawVisibleCanvases();
}

function selectNearestDrawing(event) {
  const point = chartPointFromEvent(event);
  if (!point) return;
  let best = null;
  for (const drawing of state.settings.drawings.filter((item) => item.base === point.base && item.exchangeId === point.exchangeId)) {
    const score = drawingDistance(drawing, point);
    if (score < 14 * point.view.dpr && (!best || score < best.score)) best = { drawing, score };
  }
  state.drawing.selectedId = best?.drawing.id || "";
  drawVisibleCanvases();
}

function drawingDistance(drawing, point) {
  const view = point.view;
  const xFor = (item) => view.pad.left + ((item.time - view.firstTime) / Math.max(1, view.lastTime - view.firstTime)) * view.chartW;
  const yFor = (item) => yForView(view, item.price);
  const [a, b] = drawing.points || [];
  if (!a) return Infinity;
  if (drawing.type === "alert") return Math.abs(yFor(a) - point.y);
  if (drawing.type === "pencil") {
    let best = Infinity;
    const points = drawing.points || [];
    for (let index = 1; index < points.length; index += 1) {
      const prev = points[index - 1];
      const current = points[index];
      best = Math.min(best, pointLineDistance(point.x, point.y, xFor(prev), yFor(prev), xFor(current), yFor(current)));
    }
    return best;
  }
  if (!b) return Infinity;
  return pointLineDistance(point.x, point.y, xFor(a), yFor(a), xFor(b), yFor(b));
}

function pointLineDistance(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  if (!dx && !dy) return Math.hypot(px - x1, py - y1);
  const t = clamp(((px - x1) * dx + (py - y1) * dy) / (dx * dx + dy * dy), 0, 1);
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function handleCoinDragStart(event) {
  if (!state.settings.manualSort) return;
  const row = event.target.closest(".coin-row");
  if (!row) return;
  state.dragBase = row.dataset.base;
  event.dataTransfer.effectAllowed = "move";
  event.dataTransfer.setData("text/plain", state.dragBase);
  ensureManualOrder();
}

function handleCoinDragOver(event) {
  if (!state.settings.manualSort || !state.dragBase) return;
  const row = event.target.closest(".coin-row");
  if (!row || row.dataset.base === state.dragBase) return;
  event.preventDefault();
  row.classList.add("is-drop-target");
}

function handleCoinDragLeave(event) {
  const row = event.target.closest(".coin-row");
  row?.classList.remove("is-drop-target");
}

function handleCoinDrop(event) {
  if (!state.settings.manualSort || !state.dragBase) return;
  const row = event.target.closest(".coin-row");
  if (!row || row.dataset.base === state.dragBase) return;
  event.preventDefault();
  moveManualBaseBefore(state.dragBase, row.dataset.base);
  state.dragBase = "";
}

function ensureManualOrder() {
  const current = state.visibleRows.map((row) => row.base);
  if (!state.settings.manualOrder.length) {
    state.settings.manualOrder = current;
    return;
  }
  for (const base of current) {
    if (!state.settings.manualOrder.includes(base)) state.settings.manualOrder.push(base);
  }
}

function moveManualBaseBefore(sourceBase, targetBase) {
  ensureManualOrder();
  const order = state.settings.manualOrder.filter((base) => base !== sourceBase);
  const targetIndex = order.indexOf(targetBase);
  order.splice(targetIndex < 0 ? order.length : targetIndex, 0, sourceBase);
  state.settings.manualOrder = order;
  saveSettings();
  applyFiltersAndSort({ keepPage: true });
  renderAll();
  hydrateVisible();
}

function resizeGrid(delta) {
  if (state.mode === "focus") {
    const capacity = focusLayoutCapacity(state.settings.focus.layout);
    state.settings.focus.chartCount = clamp(Number(state.settings.focus.chartCount || 4) + delta, 1, Math.min(FOCUS_TIMEFRAMES.length, capacity));
    saveSettings();
    renderAll();
    hydrateVisible();
    return;
  }
  const total = clamp(chartCount() + delta, 1, 49);
  const cols = clamp(Math.ceil(Math.sqrt(total * 1.35)), 1, 7);
  const rows = clamp(Math.ceil(total / cols), 1, 7);
  state.settings.grid = { cols, rows };
  state.settings.page = 0;
  saveSettings();
  applyFiltersAndSort();
  renderAll();
  hydrateVisible();
}

function changePage(delta) {
  state.settings.page = clamp(state.settings.page + delta, 0, maxPageIndex());
  saveSettings();
  state.boardRows = getBoardRows();
  renderAll();
  hydrateVisible();
}

function freezeSort() {
  state.freezeUntil = Date.now() + 3000;
  els.freezePill.hidden = false;
}

function movePriority(exchangeId, direction) {
  const list = state.settings.priority;
  const index = list.indexOf(exchangeId);
  const next = index + direction;
  if (index < 0 || next < 0 || next >= list.length) return;
  [list[index], list[next]] = [list[next], list[index]];
  saveSettings();
  buildRows();
  renderAll();
  hydrateVisible();
}

function applySettingsInputs() {
  state.settings.important.change24h = Number(els.importantChangeInput.value) || DEFAULT_SETTINGS.important.change24h;
  state.settings.important.range24h = Number(els.importantRangeInput.value) || DEFAULT_SETTINGS.important.range24h;
  state.settings.important.volume24h = Number(els.importantVolumeInput.value) || DEFAULT_SETTINGS.important.volume24h;
  state.settings.important.natr = Number(els.importantNatrInput.value) || DEFAULT_SETTINGS.important.natr;
  state.settings.important.fundingRate = Number(els.importantFundingInput.value) || DEFAULT_SETTINGS.important.fundingRate;
  state.settings.density.manualBrp = Number(els.manualBrpInput.value) || DEFAULT_SETTINGS.density.manualBrp;
  state.settings.density.multipliers.small = Number(els.smallDensityInput.value) || DEFAULT_SETTINGS.density.multipliers.small;
  state.settings.density.multipliers.medium = Number(els.mediumDensityInput.value) || DEFAULT_SETTINGS.density.multipliers.medium;
  state.settings.density.multipliers.large = Number(els.largeDensityInput.value) || DEFAULT_SETTINGS.density.multipliers.large;
  state.settings.theme = els.themeSelect.value;
  state.settings.watermarkOpacity = Number(els.watermarkOpacityInput.value);
  state.settings.autoRefresh = els.autoRefreshInput.checked;
  state.settings.logScale = els.logScaleInput.checked;
  state.settings.focus.layout = els.focusLayoutSelect.value;
  state.settings.focus.chartCount = clamp(Number(els.focusChartCountInput.value) || DEFAULT_SETTINGS.focus.chartCount, 1, Math.min(FOCUS_TIMEFRAMES.length, focusLayoutCapacity(els.focusLayoutSelect.value)));
  state.settings.focus.compactHeaders = els.focusCompactInput.checked;
  state.settings.signals.listingAlerts = els.listingAlertsInput.checked;
  state.settings.signals.impulseAlerts = els.impulseAlertsInput.checked;
  state.settings.signals.impulse1mPct = Number(els.impulse1mInput.value) || DEFAULT_SETTINGS.signals.impulse1mPct;
  state.settings.signals.impulse5mPct = Number(els.impulse5mInput.value) || DEFAULT_SETTINGS.signals.impulse5mPct;
  state.settings.terminal = els.terminalSelect.value;
  state.settings.density.depthPct = Number(els.densityDepthSelect.value);
  saveSettings();
  document.documentElement.dataset.theme = state.settings.theme;
  renderAll();
  hydrateDensities(state.boardRows);
}

function handleHotkeys(event) {
  const target = event.target;
  const typing = target instanceof HTMLInputElement || target instanceof HTMLSelectElement || target instanceof HTMLTextAreaElement;
  if (event.key === "Escape" && state.mode === "focus") {
    event.preventDefault();
    setMode("screener");
    return;
  }
  if (typing) return;

  if (event.ctrlKey && event.key.toLowerCase() === "z") {
    event.preventDefault();
    if (event.shiftKey) redoDrawing();
    else undoDrawing();
    return;
  }
  if ((event.key === "Backspace" || event.key === "Delete") && state.drawing.selectedId) {
    event.preventDefault();
    deleteSelectedDrawing();
    return;
  }
  if (event.code === "Space") {
    event.preventDefault();
    changePage(event.shiftKey ? -1 : 1);
    return;
  }
  if (event.key === "ArrowDown") {
    event.preventDefault();
    changePage(1);
    return;
  }
  if (event.shiftKey && event.key.toLowerCase() === "r") {
    event.preventDefault();
    applyFiltersAndSort();
    renderAll();
    return;
  }
  if (event.shiftKey && event.key.toLowerCase() === "a") {
    event.preventDefault();
    setDrawingTool("alert");
    return;
  }
  if (event.shiftKey && event.key.toLowerCase() === "s") {
    event.preventDefault();
    setDrawingTool("trend");
    return;
  }
  if (event.shiftKey && event.key.toLowerCase() === "d") {
    event.preventDefault();
    setDrawingTool("ray");
    return;
  }
  if (event.ctrlKey && event.key.toLowerCase() === "v") {
    navigator.clipboard?.readText?.().then((text) => {
      const base = normalizeSymbolText(text);
      if (state.allByBase.has(base)) {
        const market = chooseByPriority(state.allByBase.get(base));
        openFocus(base, market.exchangeId);
      }
    });
    return;
  }
  if (event.key.length === 1 && /[a-zа-я0-9]/i.test(event.key)) {
    openSearch(event.key);
  }
}

function tick() {
  els.marketClock.textContent = nowLabel();
  renderLiveStatus();
  renderFundingPill();
  updateCandleCountdowns();
  if (Date.now() - state.server.checkedAt > 10_000) refreshServerHealth();
  if (state.freezeUntil > Date.now()) {
    els.freezePill.hidden = false;
    els.freezeCountdown.textContent = Math.ceil((state.freezeUntil - Date.now()) / 1000);
  } else {
    els.freezePill.hidden = true;
    if (state.pendingSort) {
      state.pendingSort = false;
      applyFiltersAndSort({ keepPage: true });
      renderAll();
    }
  }

  checkAlerts();
  checkImpulseAlerts();

  if (state.settings.autoRefresh && Date.now() - state.lastAutoRefresh > MARKET_REFRESH_MS && Date.now() - state.lastMarketRefresh > MARKET_REFRESH_MS) {
    state.lastAutoRefresh = Date.now();
    refreshMarket({ silent: true });
  }
}

function init() {
  bindEvents();
  installDebugHook();
  renderAll();
  refreshMarket();
  refreshServerHealth();
  setInterval(tick, 1000);
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }
}

function installDebugHook() {
  Object.defineProperty(window, "__pulseDebug", {
    configurable: true,
    value: {
      get live() {
        return {
          sockets: state.live.sockets.size,
          connected: state.live.connected.size,
          updates: state.live.updates,
          signature: state.live.signature,
          lastMessageAt: Object.fromEntries(state.live.lastMessageAt),
        };
      },
      get board() {
        return state.boardRows.map((row) => ({
          base: row.base,
          exchangeId: row.exchangeId,
          price: row.price,
          change24h: row.change24h,
        }));
      },
      get market() {
        return {
          rows: state.rows.length,
          allMarkets: state.allMarkets.length,
          usingDemo: state.usingDemo,
          lastMarketRefresh: state.lastMarketRefresh,
        };
      },
    },
  });
}

init();
