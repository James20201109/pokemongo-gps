const librarySource = window.coordinateLibraries;
const eventSource = window.coordinateEvents || {};
const friendDirectory = window.friendDirectory || [];
const countryNames = {
  adidas: "POKÉMON GO × ADIDAS",
  events: "GLOBAL EVENT ARTICLES",
  friends: "STATIC FRIEND DIRECTORY",
  lego: "LEGO GLOBAL EVENT",
  indonesia: "INDONESIA LIMITED EVENT",
  pokexciting: "POKÉXCITING ASIA TOUR",
  india: "INDIA LIMITED EVENT",
  mexico: "MEXICO",
  spain: "SPAIN LIMITED EVENT",
  asiaLimited: "ASIA LIMITED EVENT",
  europe: "EUROPE MUSEUM EVENT",
  favorites: "FAVORITE EVENTS",
  copied: "COPIED COORDINATES",
  japan: "JAPAN",
  korea: "KOREA",
  uk: "UNITED KINGDOM",
  us: "UNITED STATES",
  hot2026: "GLOBAL HOTSPOTS 2026",
  hot2025: "GLOBAL HOTSPOTS 2025",
  raid: "GLOBAL RAID CLOCK"
};

const elements = {
  tabs: [...document.querySelectorAll(".country-tab")],
  friendsTab: document.querySelector('[data-country="friends"]'),
  articleTabs: document.querySelector("#article-country-tabs"),
  articleTabZone: document.querySelector("#article-tab-zone"),
  activeTabs: document.querySelector("#active-country-tabs"),
  expiredTabs: document.querySelector("#expired-country-tabs"),
  expiredTabZone: document.querySelector("#expired-tab-zone"),
  expiredTabCount: document.querySelector("#expired-tab-count"),
  nowMode: document.querySelector("#now-mode"),
  nowModeClock: document.querySelector("#now-mode-clock"),
  nowModeToggle: document.querySelector("#now-mode-toggle"),
  nowModeToggleLabel: document.querySelector(".now-mode-toggle-label"),
  nowModeContent: document.querySelector("#now-mode-content"),
  nowLiveCard: document.querySelector("#now-live-card"),
  nowLiveStatus: document.querySelector("#now-live-status"),
  nowLiveCount: document.querySelector("#now-live-count"),
  nowLiveTitle: document.querySelector("#now-live-title"),
  nowLiveDetail: document.querySelector("#now-live-detail"),
  nowLiveCountdown: document.querySelector("#now-live-countdown"),
  nowLiveCaption: document.querySelector("#now-live-caption"),
  nowNextCard: document.querySelector("#now-next-card"),
  nowNextTitle: document.querySelector("#now-next-title"),
  nowNextPeriod: document.querySelector("#now-next-period"),
  nowNextCountdown: document.querySelector("#now-next-countdown"),
  nowUkCard: document.querySelector("#now-uk-card"),
  nowUkStatus: document.querySelector("#now-uk-status"),
  nowEuropeCard: document.querySelector("#now-europe-card"),
  nowEuropeStatus: document.querySelector("#now-europe-status"),
  nowShortCard: document.querySelector("#now-short-card"),
  nowShortTitle: document.querySelector("#now-short-title"),
  nowShortStatus: document.querySelector("#now-short-status"),
  nowMonthlyCard: document.querySelector("#now-monthly-card"),
  nowMonthlyTitle: document.querySelector("#now-monthly-title"),
  nowMonthlyStatus: document.querySelector("#now-monthly-status"),
  nowViewEvents: document.querySelector("#now-view-events"),
  search: document.querySelector("#search-input"),
  clearSearch: document.querySelector("#clear-search"),
  copyAll: document.querySelector("#copy-all"),
  shareView: document.querySelector("#share-view"),
  clearCopied: document.querySelector("#clear-copied"),
  copiedCount: document.querySelector("#copied-count"),
  copiedTabCount: document.querySelector("#copied-tab-count"),
  favoritesTabCount: document.querySelector("#favorites-tab-count"),
  library: document.querySelector("#coordinate-library"),
  empty: document.querySelector("#empty-state"),
  emptyTitle: document.querySelector("#empty-title"),
  emptyDescription: document.querySelector("#empty-description"),
  totalCount: document.querySelector("#total-count"),
  visibleCount: document.querySelector("#visible-count"),
  resultCount: document.querySelector("#result-count"),
  groupCount: document.querySelector("#group-count"),
  countryLabel: document.querySelector("#country-label"),
  eventBanner: document.querySelector("#country-event-banner"),
  eventLabel: document.querySelector("#country-event-label"),
  eventTitle: document.querySelector("#country-event-title"),
  eventPeriod: document.querySelector("#country-event-period"),
  eventDescription: document.querySelector("#country-event-description"),
  eventSourceLink: document.querySelector("#country-event-source"),
  converterForm: document.querySelector("#converter-form"),
  coordInput: document.querySelector("#coord-input"),
  converterOutput: document.querySelector("#converter-output"),
  toast: document.querySelector("#toast"),
  toastTitle: document.querySelector("#toast-title"),
  toastLabel: document.querySelector("#toast-label"),
  toastUndo: document.querySelector("#toast-undo"),
  officialSitesOpen: document.querySelector("#official-sites-open"),
  officialSitesModal: document.querySelector("#official-sites-modal"),
  officialSitesClose: document.querySelector("#official-sites-close"),
  imageModal: document.querySelector("#image-modal"),
  imageModalContent: document.querySelector("#image-modal-content"),
  imageModalCaption: document.querySelector("#image-modal-caption"),
  imageModalDownload: document.querySelector("#image-modal-download"),
  imageModalClose: document.querySelector("#image-modal-close"),
  friendQrModal: document.querySelector("#friend-qr-modal"),
  friendQrClose: document.querySelector("#friend-qr-close"),
  friendQrTitle: document.querySelector("#friend-qr-title"),
  friendQrCanvas: document.querySelector("#friend-qr-canvas"),
  friendQrCode: document.querySelector("#friend-qr-code"),
  friendQrCopy: document.querySelector("#friend-qr-copy"),
  trashFilterOpen: document.querySelector("#trash-filter-open"),
  trashFilterModal: document.querySelector("#trash-filter-modal"),
  trashFilterClose: document.querySelector("#trash-filter-close"),
  trashFilterContent: document.querySelector("#trash-filter-content"),
  trashFilterCopy: document.querySelector("#trash-filter-copy"),
  newsOpen: document.querySelector("#news-open"),
  newsModal: document.querySelector("#news-modal"),
  newsClose: document.querySelector("#news-close"),
  newsSections: document.querySelector("#news-sections"),
  stampNavigatorOpen: document.querySelector("#stamp-navigator-open"),
  stampNavigatorModal: document.querySelector("#stamp-navigator-modal"),
  stampNavigatorClose: document.querySelector("#stamp-navigator-close"),
  stampNavigatorSections: document.querySelector("#stamp-navigator-sections"),
  stampNavigatorCount: document.querySelector("#stamp-navigator-count"),
  stampGroupCount: document.querySelector("#stamp-group-count"),
  stampCoordinateCount: document.querySelector("#stamp-coordinate-count"),
  sparkleAlertOpen: document.querySelector("#sparkle-alert-open"),
  sparkleAlertModal: document.querySelector("#sparkle-alert-modal"),
  sparkleAlertClose: document.querySelector("#sparkle-alert-close"),
  sparkleAlertSave: document.querySelector("#sparkle-alert-save"),
  sparkleAlertEnabled: document.querySelector("#sparkle-alert-enabled"),
  sparkleAlertCount: document.querySelector("#sparkle-alert-count"),
  gymCounterOpen: document.querySelector("#gym-counter-open"),
  gymCounterModal: document.querySelector("#gym-counter-modal"),
  gymCounterClose: document.querySelector("#gym-counter-close"),
  gymCounterBadge: document.querySelector("#gym-counter-badge"),
  gymCounterModeButtons: document.querySelectorAll("[data-gym-counter-mode]"),
  gymCounterModeTotals: document.querySelectorAll("[data-gym-mode-total]"),
  gymCounterTotalLabel: document.querySelector("#gym-counter-total-label"),
  gymCounterTotal: document.querySelector("#gym-counter-total"),
  gymCounterNormal: document.querySelector("#gym-counter-normal"),
  gymCounterNormalPercentage: document.querySelector("#gym-counter-normal-percentage"),
  gymCounterShiny: document.querySelector("#gym-counter-shiny"),
  gymCounterShinyPercentage: document.querySelector("#gym-counter-shiny-percentage"),
  gymCounterNormalBackground: document.querySelector("#gym-counter-normal-background"),
  gymCounterNormalBackgroundPercentage: document.querySelector("#gym-counter-normal-background-percentage"),
  gymCounterShinyBackground: document.querySelector("#gym-counter-shiny-background"),
  gymCounterShinyBackgroundPercentage: document.querySelector("#gym-counter-shiny-background-percentage"),
  gymCounterPerfectIv: document.querySelector("#gym-counter-perfect-iv"),
  gymCounterPerfectIvPercentage: document.querySelector("#gym-counter-perfect-iv-percentage"),
  gymCounterFeedback: document.querySelector("#gym-counter-feedback"),
  gymCounterCopyCurrent: document.querySelector("#gym-counter-copy-current"),
  gymCounterCopyAll: document.querySelector("#gym-counter-copy-all"),
  gymCounterCopyDialog: document.querySelector("#gym-counter-copy-dialog"),
  gymCounterCopyTitle: document.querySelector("#gym-counter-copy-title"),
  gymCounterCopyNote: document.querySelector("#gym-counter-copy-note"),
  gymCounterUndo: document.querySelector("#gym-counter-undo"),
  gymCounterReset: document.querySelector("#gym-counter-reset"),
  gymCounterResetAll: document.querySelector("#gym-counter-reset-all"),
  gymCounterTarget: document.querySelector("#gym-counter-target"),
  gymCounterTargetAdd: document.querySelector("#gym-counter-target-add"),
  gymCounterTargetRename: document.querySelector("#gym-counter-target-rename"),
  gymCounterTargetDelete: document.querySelector("#gym-counter-target-delete"),
  gymCounterTargetSubmit: document.querySelector("#gym-counter-target-submit"),
  gymCounterTargetForm: document.querySelector("#gym-counter-target-form"),
  gymCounterTargetName: document.querySelector("#gym-counter-target-name"),
  gymCounterTargetCancel: document.querySelector("#gym-counter-target-cancel"),
  gymCounterAdjustModal: document.querySelector("#gym-counter-adjust-modal"),
  gymCounterAdjustClose: document.querySelector("#gym-counter-adjust-close"),
  gymCounterAdjustTitle: document.querySelector("#gym-counter-adjust-title"),
  gymCounterAdjustCurrent: document.querySelector("#gym-counter-adjust-current"),
  gymCounterAdjustDirectionButtons: document.querySelectorAll("[data-counter-direction]"),
  gymCounterAdjustAmount: document.querySelector("#gym-counter-adjust-amount"),
  gymCounterAdjustPreview: document.querySelector("#gym-counter-adjust-preview"),
  gymCounterAdjustFeedback: document.querySelector("#gym-counter-adjust-feedback"),
  gymCounterAdjustConfirm: document.querySelector("#gym-counter-adjust-confirm"),
  backToTop: document.querySelector("#back-to-top"),
  mobileToolsOpen: document.querySelector("#mobile-tools-open"),
  mobileTools: document.querySelector("#mobile-tools"),
  mobileToolsBadge: document.querySelector("#mobile-tools-badge"),
  mobileStampCount: document.querySelector("#mobile-stamp-count"),
  mobileAlertTool: document.querySelector('[data-mobile-tool="alert"]'),
  mobileAlertCount: document.querySelector("#mobile-alert-count"),
  mobileGymCount: document.querySelector("#mobile-gym-count")
};

let activeCountry = "copied";
let pendingSharedGroup = "";
let visibleCoordinates = [];
let visibleCoordinateKeys = [];
let toastTimer;
let pendingUndoKey = null;
let pendingUndoLabel = "";
let pendingRemovalKey = null;
let pendingRemovalButton = null;
let pendingRemovalTimer = null;
let pendingFavoriteRemovalKey = null;
let pendingFavoriteRemovalButton = null;
let pendingFavoriteRemovalTimer = null;
let mobileToolsCloseTimer = null;
const sparkleAlertStorageKey = "geo-pulse-sparkle-alert-v1";
const sparkleAlertHistoryKey = "geo-pulse-sparkle-alert-history-v1";
const sparkleAlertStartsAt = Date.parse("2026-11-06T12:30:00+08:00");
const sparkleAlertEndsAt = Date.parse("2026-11-08T22:30:00+08:00");
const copiedStorageKey = "geo-pulse-copied-coordinates-v1";
const favoriteEventsStorageKey = "geo-pulse-favorite-events-v1";
const activeTabStorageKey = "geo-pulse-active-tab-v1";
const friendsUnlockedStorageKey = "geo-pulse-friends-unlocked-v1";
const expandedGroupsStorageKey = "geo-pulse-expanded-groups-v1";
const collapsedEventGroupsStorageKey = "geo-pulse-collapsed-event-groups-v1";
const gymCounterLegacyStorageKey = "geo-pulse-gym-counter-v1";
const gymCounterV2StorageKey = "geo-pulse-gym-counter-v2";
const gymCounterStorageKey = "geo-pulse-gym-counter-v3";
const gymCounterUnnamed = "未命名紀錄";
const gymCounterModalOpenStorageKey = "geo-pulse-gym-counter-modal-open-v1";
const nowModeCollapsedStorageKey = "geo-pulse-now-mode-collapsed-v1";
let friendsUnlocked = false;
let friendUnlockClicks = 0;
let friendUnlockTimer;
const gymCounterLabels = {
  normal: "普色無背",
  shiny: "異色無背",
  normalBackground: "普色有背",
  shinyBackground: "異色有背",
  perfectIv: "IV100"
};
const gymCounterModes = {
  raid: { label: "團體戰", code: "RAID" },
  maxBattle: { label: "極巨化", code: "MAX" },
  timedResearch: { label: "限時任務", code: "TASK" }
};
const gymCounterTotalKeys = ["normal", "shiny", "normalBackground", "shinyBackground"];
const collapsibleJapanGroups = new Set([
  "北海道", "青森", "岩手", "宮城", "秋田", "山形", "福島",
  "茨城", "栃木", "埼玉", "千葉", "東京", "東京 v2", "神奈川",
  "新潟", "富山", "石川", "福井", "岐阜", "靜岡", "愛知", "三重",
  "滋賀", "京都", "大阪", "兵庫", "奈良", "和歌山", "鳥取", "島根",
  "岡山", "山口", "德島", "香川", "愛媛", "高知", "福岡", "佐賀",
  "長崎", "宮崎", "鹿兒島", "沖繩", "棒球相關活動"
]);
function loadExpandedGroups() {
  try {
    const saved = JSON.parse(localStorage.getItem(expandedGroupsStorageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

const expandedGroups = loadExpandedGroups();

function loadCollapsedEventGroups() {
  try {
    const saved = JSON.parse(localStorage.getItem(collapsedEventGroupsStorageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

const collapsedEventGroups = loadCollapsedEventGroups();

function saveExpandedGroups() {
  try {
    localStorage.setItem(expandedGroupsStorageKey, JSON.stringify([...expandedGroups]));
  } catch {
    // 瀏覽器禁止儲存時，仍保留本次頁面開啟期間的展開狀態。
  }
}

function saveCollapsedEventGroups() {
  try {
    localStorage.setItem(collapsedEventGroupsStorageKey, JSON.stringify([...collapsedEventGroups]));
  } catch {
    // 瀏覽器禁止儲存時，仍保留本次頁面開啟期間的活動收合狀態。
  }
}

function loadCopiedKeys() {
  try {
    const saved = JSON.parse(localStorage.getItem(copiedStorageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

const copiedKeys = loadCopiedKeys();

function loadFavoriteEventKeys() {
  try {
    const saved = JSON.parse(localStorage.getItem(favoriteEventsStorageKey) || "[]");
    return new Set(Array.isArray(saved) ? saved : []);
  } catch {
    return new Set();
  }
}

const favoriteEventKeys = loadFavoriteEventKeys();

function createEmptyGymCounterMode() {
  return { normal: 0, shiny: 0, normalBackground: 0, shinyBackground: 0, perfectIv: 0, history: [] };
}

function normalizeGymCounterMode(saved) {
  const normalized = createEmptyGymCounterMode();
  if (!saved || typeof saved !== "object") return normalized;
  Object.keys(gymCounterLabels).forEach((key) => {
    const value = Number(saved[key]);
    normalized[key] = Number.isInteger(value) && value >= 0 ? value : 0;
  });
  normalized.history = Array.isArray(saved.history)
    ? saved.history.filter((item) => gymCounterLabels[item?.key] && Number.isInteger(item.delta) && item.delta !== 0).slice(-100)
    : [];
  return normalized;
}

function createEmptyGymCounter() {
  return {
    version: 3,
    activeMode: "raid",
    modes: Object.fromEntries(Object.keys(gymCounterModes).map((key) => [
      key, { selected: gymCounterUnnamed, targets: [{ name: gymCounterUnnamed, counter: createEmptyGymCounterMode() }] }
    ]))
  };
}

function loadGymCounter() {
  const empty = createEmptyGymCounter();
  try {
    const current = JSON.parse(localStorage.getItem(gymCounterStorageKey) || "null");
    if (current?.version === 3) {
      empty.activeMode = Object.keys(gymCounterModes).includes(current.activeMode) ? current.activeMode : "raid";
      for (const [mode, group] of Object.entries(empty.modes)) {
        const savedGroup = current.modes?.[mode];
        if (!Array.isArray(savedGroup?.targets)) continue;
        const targets = savedGroup.targets
          .filter((target) => typeof target?.name === "string" && target.name.trim())
          .map(({name, counter}) => ({name, counter: normalizeGymCounterMode(counter)}));
        if (!targets.length) continue;
        group.targets = targets;
        group.selected = targets.some(({name}) => name === savedGroup.selected) ? savedGroup.selected : targets[0].name;
      }
      return empty;
    }
    const saved = JSON.parse(localStorage.getItem(gymCounterV2StorageKey) || "null");
    if (saved?.version === 2 && saved.modes && typeof saved.modes === "object") {
      empty.activeMode = gymCounterModes[saved.activeMode] ? saved.activeMode : "raid";
      Object.keys(gymCounterModes).forEach((key) => {
        empty.modes[key].targets[0].counter = normalizeGymCounterMode(saved.modes[key]);
      });
      return empty;
    }

    const legacy = JSON.parse(localStorage.getItem(gymCounterLegacyStorageKey) || "null");
    if (legacy && typeof legacy === "object") {
      empty.modes.raid.targets[0].counter = normalizeGymCounterMode(legacy);
    }
    return empty;
  } catch {
    return empty;
  }
}

const gymCounter = loadGymCounter();
let gymCounterResetArmed = false;
let gymCounterResetTimer;
let gymCounterResetAllArmed = false;
let gymCounterResetAllTimer;
let gymCounterAdjustKey = null;
let gymCounterAdjustDirection = 1;

function loadNowModeCollapsed() {
  try {
    return localStorage.getItem(nowModeCollapsedStorageKey) === "1";
  } catch {
    return false;
  }
}

function setNowModeCollapsed(collapsed, { save = true } = {}) {
  if (!elements.nowMode || !elements.nowModeContent || !elements.nowModeToggle) return;
  elements.nowMode.classList.toggle("is-collapsed", collapsed);
  elements.nowModeContent.hidden = collapsed;
  elements.nowModeToggle.setAttribute("aria-expanded", String(!collapsed));
  elements.nowModeToggle.setAttribute("aria-label", collapsed ? "展開即時活動控制台" : "收合即時活動控制台");
  elements.nowModeToggleLabel.textContent = collapsed ? "展開" : "收合";
  if (!save) return;
  try {
    localStorage.setItem(nowModeCollapsedStorageKey, collapsed ? "1" : "0");
  } catch {
    // 瀏覽器禁止儲存時，仍保留本次頁面開啟期間的收合狀態。
  }
}

function selectedGymCounterTarget(mode = gymCounter.activeMode) {
  const group = gymCounter.modes[mode];
  return group.targets.find(({name}) => name === group.selected);
}

function activeGymCounter() {
  return selectedGymCounterTarget().counter;
}

function gymCounterTotal(mode = gymCounter.activeMode) {
  const counter = selectedGymCounterTarget(mode).counter;
  return gymCounterTotalKeys.reduce((total, key) => total + counter[key], 0);
}

function gymCounterGrandTotal() {
  return Object.keys(gymCounterModes).reduce((total, mode) => total + gymCounterTotal(mode), 0);
}

function formatGymCounterPercentage(value, total) {
  if (total <= 0) return "0%";
  return `${Number(((value / total) * 100).toFixed(2))}%`;
}

function buildGymCounterShareSection(mode, { name, counter }) {
  const total = gymCounterTotalKeys.reduce((sum, key) => sum + counter[key], 0);
  const rows = [
    ["普色無背", "normal"],
    ["異色無背", "shiny"],
    ["普色有背", "normalBackground"],
    ["異色有背", "shinyBackground"],
    ["IV100", "perfectIv"]
  ];
  const individualResults = rows.map(([label, key]) => {
    const probability = total > 0
      ? formatGymCounterPercentage(counter[key], total)
      : counter[key] > 0 ? "無法計算" : "0%";
    return `- ${label}：${counter[key]} | 機率 ${probability}`;
  }).join("\n");
  const shinyTotal = counter.shiny + counter.shinyBackground;
  const backgroundTotal = counter.normalBackground + counter.shinyBackground;
  const combinedResults = total > 0
    ? [
        `- 異色機率：${formatGymCounterPercentage(shinyTotal, total)}`,
        `- 普背機率：${formatGymCounterPercentage(backgroundTotal, total)}`,
        `- 異背機率：${formatGymCounterPercentage(counter.shinyBackground, total)}`,
        `- IV100機率：${formatGymCounterPercentage(counter.perfectIv, total)}`
      ].join("\n")
    : "尚無總紀錄可計算";
  return [
    `【 ${gymCounterModes[mode].label}・${name} | 總紀錄：${total} 】`,
    "",
    "【個別結果】",
    individualResults,
    "※ IV100 不計入總紀錄",
    "",
    "【綜合機率】",
    combinedResults
  ].join("\n");
}

function getGymCounterCopyEntries(modes, allTargets) {
  return modes.flatMap((mode) => {
    const targets = allTargets ? gymCounter.modes[mode].targets : [selectedGymCounterTarget(mode)];
    return targets.filter(({counter}) => Object.keys(gymCounterLabels).some((key) => counter[key] > 0))
      .map((target) => ({mode, target}));
  });
}

function setupGymCounterCopySelection(dialog, modes, allModes) {
  const toggle = dialog.querySelector("#gym-counter-copy-custom");
  const panel = dialog.querySelector("#gym-counter-copy-selection");
  const all = dialog.querySelector("#gym-counter-copy-select-all");
  const groups = dialog.querySelector("#gym-counter-copy-groups");
  const confirm = dialog.querySelector("#gym-counter-copy-confirm");
  const entries = getGymCounterCopyEntries(modes, true);
  const choices = [];
  const groupSelections = [];

  panel.hidden = true;
  toggle.hidden = !allModes;
  toggle.disabled = !entries.length;
  toggle.setAttribute("aria-expanded", "false");
  toggle.textContent = `勾選對象（${entries.length}）`;
  groups.replaceChildren();

  function updateSelection() {
    const selected = choices.filter(({box}) => box.checked).length;
    all.disabled = !choices.length;
    all.checked = selected > 0 && selected === choices.length;
    all.indeterminate = selected > 0 && selected < choices.length;
    for (const {box, items} of groupSelections) {
      const count = items.filter((item) => item.box.checked).length;
      box.disabled = !items.length;
      box.checked = count > 0 && count === items.length;
      box.indeterminate = count > 0 && count < items.length;
    }
    confirm.disabled = selected === 0;
    confirm.textContent = `複製所選對象（${selected}）`;
  }

  if (allModes) {
    for (const mode of modes) {
      const field = document.createElement("fieldset");
      field.className = "event-results-group";
      const heading = document.createElement("legend");
      const groupEntries = entries.filter((entry) => entry.mode === mode);
      heading.textContent = `${gymCounterModes[mode].label}（${groupEntries.length}）`;
      field.append(heading);
      if (!groupEntries.length) field.append("目前沒有戰果");
      const groupBox = document.createElement("input");
      groupBox.type = "checkbox";
      const groupLabel = document.createElement("label");
      groupLabel.append(groupBox, ` 全選${gymCounterModes[mode].label}`);
      const items = [];
      if (groupEntries.length) {
        const row = document.createElement("div");
        row.append(groupLabel);
        field.append(row);
        groupSelections.push({box: groupBox, items});
        groupBox.addEventListener("change", () => {
          items.forEach(({box}) => { box.checked = groupBox.checked; });
          updateSelection();
        });
      }
      for (const entry of groupEntries) {
        const {target} = entry;
        const total = gymCounterTotalKeys.reduce((sum, key) => sum + target.counter[key], 0);
        const wrapper = document.createElement("div");
        const label = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.addEventListener("change", updateSelection);
        label.append(box, ` ${target.name} · ${total} 場${target.counter.perfectIv ? ` · IV100 ×${target.counter.perfectIv}` : ""}`);
        wrapper.append(label);
        field.append(wrapper);
        const choice = {box, entry};
        choices.push(choice);
        items.push(choice);
      }
      groups.append(field);
    }
  }
  updateSelection();
  toggle.onclick = () => {
    panel.hidden = !panel.hidden;
    toggle.setAttribute("aria-expanded", String(!panel.hidden));
    if (!panel.hidden) all.focus();
  };
  all.onchange = () => {
    choices.forEach(({box}) => { box.checked = all.checked; });
    updateSelection();
  };
  confirm.onclick = () => {
    const selected = choices.filter(({box}) => box.checked).map(({entry}) => entry);
    if (selected.length) copyGymCounterEntries(selected);
  };
}

function openGymCounterCopyDialog(allModes) {
  const dialog = elements.gymCounterCopyDialog;
  const modes = allModes ? Object.keys(gymCounterModes) : [gymCounter.activeMode];
  elements.gymCounterCopyTitle.textContent = allModes ? "複製全部分類" : `複製「${gymCounterModes[modes[0]].label}」戰果`;
  elements.gymCounterCopyNote.textContent = "沒有戰果的對象會略過。";
  dialog.querySelectorAll("[data-copy-target-scope]").forEach((button) => {
    const allTargets = button.dataset.copyTargetScope === "all";
    const entries = getGymCounterCopyEntries(modes, allTargets);
    const label = allTargets ? (allModes ? "所有分類的全部對象" : "目前分類的全部對象")
      : (allModes ? "各分類目前選中的對象" : `目前對象：${selectedGymCounterTarget().name}`);
    button.textContent = `${label}（${entries.length}）`;
    button.disabled = entries.length === 0;
    button.onclick = () => copyGymCounterEntries(entries);
  });
  setupGymCounterCopySelection(dialog, modes, allModes);
  dialog.showModal();
}

async function copyGymCounterEntries(entries) {
  const dialog = elements.gymCounterCopyDialog;
  const text = entries.map(({mode, target}) => buildGymCounterShareSection(mode, target))
    .join("\n\n━━━━━━━━━━━━━━━━━━━━━━━━\n\n");
  const label = `${entries.length} 個對象的戰果與實測機率`;
  try {
    await copyText(text, label, dialog);
    dialog.close();
    renderGymCounter(`已複製 ${label}`);
  } catch {
    elements.gymCounterCopyNote.textContent = "無法複製，請確認瀏覽器的剪貼簿權限後再試。";
  }
}

function saveGymCounter() {
  try {
    localStorage.setItem(gymCounterStorageKey, JSON.stringify(gymCounter));
  } catch {
    // 瀏覽器禁止儲存時，計數器仍可在本次頁面開啟期間使用。
  }
}

function gymTransferRows(state) {
  const keys = Object.keys(gymCounterLabels);
  return Object.entries(state.modes).flatMap(([mode, group]) => group.targets.flatMap((target) => {
    const counts = Object.fromEntries(keys.map((key) => [
      key, target.counter[key]
    ]));
    if (!keys.some((key) => counts[key])) return [];
    return [{mode, name: target.name, counts}];
  }));
}

function gymTransferPlan(file) {
  const keys = Object.keys(gymCounterLabels);
  if (file?.format !== "geo-pulse-result-transfer" || file.version !== 1 ||
      !Array.isArray(file.rows) || file.rows.length > 5000) throw new Error("檔案格式不正確。");
  const plan = [];
  for (const row of file.rows) {
    if (!row || !Object.hasOwn(gymCounterModes, row.mode) ||
        typeof row.name !== "string" || !row.name.trim() || row.name.length > 80 ||
        !keys.every((key) => Number.isSafeInteger(row.counts?.[key]) && row.counts[key] >= 0)) throw new Error("檔案包含無效紀錄。");
    if (keys.some((key) => row.counts[key])) plan.push({mode:row.mode, name:row.name, delta:row.counts});
  }
  return plan;
}

function applyGymTransfer(state, plan) {
  for (const {mode, name, delta} of plan) {
    const group = state.modes[mode];
    let target = group.targets.find((item) => item.name === name);
    if (!target) {
      target = {name, counter: createEmptyGymCounterMode()};
      group.targets.push(target);
    }
    for (const key of Object.keys(gymCounterLabels)) {
      const next = target.counter[key] + delta[key];
      if (!Number.isSafeInteger(next)) throw new Error("累加後超出安全數值範圍。");
      target.counter[key] = next;
    }
  }
}

function setupGymTransfer() {
  const get = (suffix) => document.querySelector("#gym-counter-transfer" + suffix);
  const dialog = get(""), status = get("-status");
  const preview = get("-preview"), confirm = get("-apply");
  const textBox = get("-text");
  const all = get("-all"), groups = get("-groups"), copy = get("-copy");
  let exportChoices = [];
  const exportText = () => {
    const rows = exportChoices.filter(({box}) => box.checked).map(({row}) => row);
    if (!rows.length) throw new Error("請先勾選要複製的戰果。");
    return JSON.stringify({format:"geo-pulse-result-transfer", version:1, rows});
  };
  const total = (counts) => gymCounterTotalKeys.reduce((sum, key) => sum + (counts?.[key] || 0), 0);
  function updateExportSelection() {
    const selected = exportChoices.filter(({box}) => box.checked).length;
    all.disabled = !exportChoices.length;
    all.checked = selected > 0 && selected === exportChoices.length;
    all.indeterminate = selected > 0 && selected < exportChoices.length;
    copy.disabled = selected === 0;
  }
  function renderExportChoices(rows) {
    groups.replaceChildren();
    exportChoices = [];
    for (const [mode, {label}] of Object.entries(gymCounterModes)) {
      const field = document.createElement("fieldset");
      field.className = "event-results-group";
      const heading = document.createElement("legend");
      const entries = rows.filter((row) => row.mode === mode);
      heading.textContent = `${label}（${entries.length}）`;
      field.append(heading);
      if (!entries.length) field.append("目前沒有戰果");
      for (const row of entries) {
        const wrapper = document.createElement("div");
        const item = document.createElement("label");
        const box = document.createElement("input");
        box.type = "checkbox";
        box.checked = mode === gymCounter.activeMode && row.name === gymCounter.modes[mode].selected;
        box.addEventListener("change", updateExportSelection);
        item.append(box, ` ${row.name} · ${total(row.counts)} 場${row.counts.perfectIv ? ` · IV100 ×${row.counts.perfectIv}` : ""}`);
        wrapper.append(item);
        field.append(wrapper);
        exportChoices.push({box, row});
      }
      groups.append(field);
    }
    updateExportSelection();
  }
  all.addEventListener("change", () => {
    exportChoices.forEach(({box}) => { box.checked = all.checked; });
    updateExportSelection();
  });
  let pending = null;
  function updateConfirm() {
    confirm.disabled = !pending && !textBox.value.trim();
    confirm.textContent = pending ? "確認累加" : "預覽後累加";
  }
  function clearPreview() {
    pending = null;
    preview.replaceChildren();
    updateConfirm();
  }
  get("-open").addEventListener("click", () => {
    const rows = gymTransferRows(gymCounter);
    if (!rows.length) return;
    renderExportChoices(rows);
    textBox.value = "";
    clearPreview();
    status.textContent = "";
    dialog.showModal();
  });
  get("-copy").addEventListener("click", async () => {
    try {
      await copyText(exportText(), "跨裝置戰果字串", dialog);
      status.textContent = "已複製戰果字串。";
    } catch (error) { status.textContent = error.message || "無法複製戰果字串。"; }
  });
  textBox.addEventListener("input", () => { clearPreview(); status.textContent = ""; });
  get("-read").addEventListener("click", () => previewTransfer(textBox.value));
  function previewTransfer(raw) {
    clearPreview();
    try {
      if (raw.length > 4000000) throw new Error("戰果資料太大。");
      let parsed;
      try { parsed = JSON.parse(raw.trim()); } catch { throw new Error("請貼上完整的戰果字串。"); }
      const plan = gymTransferPlan(parsed);
      const staged = JSON.parse(JSON.stringify(gymCounter));
      applyGymTransfer(staged, plan);
      const running = new Map();
      for (const {mode, name, delta} of plan) {
        const key = JSON.stringify([mode, name]);
        const before = running.get(key) ?? total(gymCounter.modes[mode].targets.find((target) => target.name === name)?.counter);
        const after = before + total(delta);
        running.set(key, after);
        const row = document.createElement("li");
        row.textContent = `${gymCounterModes[mode].label}・${name}：${before} ＋ ${total(delta)} ＝ ${after} 場${delta.perfectIv ? `（IV100 ＋${delta.perfectIv}）` : ""}`;
        preview.append(row);
      }
      pending = plan.length ? parsed : null;
      updateConfirm();
      status.textContent = pending ? "請確認下列累加內容；同一份可重複累加。" : "這份資料沒有可累加的戰果。";
    } catch (error) { status.textContent = error.message || "無法讀取戰果。"; }
  }
  dialog.addEventListener("close", clearPreview);
  confirm.addEventListener("click", () => {
    if (!pending) {
      previewTransfer(textBox.value);
      return;
    }
    try {
      const plan = gymTransferPlan(pending);
      const staged = JSON.parse(JSON.stringify(gymCounter));
      applyGymTransfer(staged, plan);
      localStorage.setItem(gymCounterStorageKey, JSON.stringify(staged));
      Object.assign(gymCounter, staged);
      renderExportChoices(gymTransferRows(gymCounter));
      textBox.value = "";
      clearPreview();
      status.textContent = "已累加戰果，原有紀錄已保留。";
      renderGymCounter("已匯入並累加戰果");
    } catch { status.textContent = "匯入失敗，原有紀錄未變更。"; }
  });
}

function renderGymCounter(message = "") {
  document.querySelector("#gym-counter-transfer-open").disabled = !gymTransferRows(gymCounter).length;
  const counter = activeGymCounter();
  const group = gymCounter.modes[gymCounter.activeMode];
  const select = elements.gymCounterTarget;
  if (select.options.length !== group.targets.length ||
      group.targets.some(({name}, index) => select.options[index]?.value !== name)) {
    select.replaceChildren(...group.targets.map(({name}) => new Option(name, name)));
  }
  select.value = group.selected;
  const total = gymCounterTotal();
  const grandTotal = gymCounterGrandTotal();
  const activeMode = gymCounterModes[gymCounter.activeMode];
  elements.gymCounterTotalLabel.textContent = `${activeMode.label} / TOTAL RUNS`;
  elements.gymCounterTotal.textContent = total.toLocaleString("zh-TW");
  elements.gymCounterBadge.textContent = grandTotal > 999 ? "999+" : String(grandTotal);
  elements.mobileGymCount.textContent = grandTotal > 999 ? "999+" : String(grandTotal);
  elements.gymCounterOpen.title = `Pokémon GO 戰果計數器｜總紀錄 ${grandTotal}｜團體戰 ${gymCounterTotal("raid")}／極巨化 ${gymCounterTotal("maxBattle")}／限時任務 ${gymCounterTotal("timedResearch")}`;
  elements.gymCounterNormal.textContent = counter.normal.toLocaleString("zh-TW");
  elements.gymCounterNormalPercentage.textContent = formatGymCounterPercentage(counter.normal, total);
  elements.gymCounterShiny.textContent = counter.shiny.toLocaleString("zh-TW");
  elements.gymCounterShinyPercentage.textContent = formatGymCounterPercentage(counter.shiny, total);
  elements.gymCounterNormalBackground.textContent = counter.normalBackground.toLocaleString("zh-TW");
  elements.gymCounterNormalBackgroundPercentage.textContent = formatGymCounterPercentage(counter.normalBackground, total);
  elements.gymCounterShinyBackground.textContent = counter.shinyBackground.toLocaleString("zh-TW");
  elements.gymCounterShinyBackgroundPercentage.textContent = formatGymCounterPercentage(counter.shinyBackground, total);
  elements.gymCounterPerfectIv.textContent = counter.perfectIv.toLocaleString("zh-TW");
  elements.gymCounterPerfectIvPercentage.textContent = formatGymCounterPercentage(counter.perfectIv, total);
  elements.gymCounterUndo.disabled = counter.history.length === 0;
  elements.gymCounterModeButtons.forEach((button) => {
    const selected = button.dataset.gymCounterMode === gymCounter.activeMode;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-checked", String(selected));
    button.tabIndex = selected ? 0 : -1;
  });
  elements.gymCounterModeTotals.forEach((output) => {
    output.textContent = gymCounterTotal(output.dataset.gymModeTotal).toLocaleString("zh-TW");
  });
  elements.gymCounterModal.querySelectorAll("[data-counter-key]").forEach((row) => {
    row.querySelector('[data-counter-change="-1"]').disabled = counter[row.dataset.counterKey] === 0;
  });
  if (message) elements.gymCounterFeedback.textContent = message;
  updateMobileToolsBadge();
}

function disarmGymCounterReset() {
  clearTimeout(gymCounterResetTimer);
  gymCounterResetArmed = false;
  elements.gymCounterReset.textContent = "重置目前對象";
  elements.gymCounterReset.classList.remove("confirming");
}

function disarmGymCounterResetAll() {
  clearTimeout(gymCounterResetAllTimer);
  gymCounterResetAllArmed = false;
  elements.gymCounterResetAll.textContent = "全部清除";
  elements.gymCounterResetAll.classList.remove("confirming");
}

function switchGymCounterMode(mode) {
  if (!gymCounterModes[mode] || mode === gymCounter.activeMode) return;
  closeGymCounterTargetForm();
  gymCounter.activeMode = mode;
  disarmGymCounterReset();
  disarmGymCounterResetAll();
  saveGymCounter();
  renderGymCounter(`CURRENT MODE / ${gymCounterModes[mode].label}`);
}

function closeGymCounterTargetForm() {
  elements.gymCounterTargetForm.hidden = true;
  elements.gymCounterTargetAdd.setAttribute("aria-expanded", "false");
  elements.gymCounterTargetRename.setAttribute("aria-expanded", "false");
  elements.gymCounterTargetForm.reset();
  elements.gymCounterTargetName.setCustomValidity("");
}

function selectGymCounterTarget(name) {
  const group = gymCounter.modes[gymCounter.activeMode];
  if (!group.targets.some((target) => target.name === name)) return;
  group.selected = name;
  closeGymCounterTargetForm();
  disarmGymCounterReset();
  disarmGymCounterResetAll();
  saveGymCounter();
  renderGymCounter(`目前對象：${name}`);
}

function openGymCounterTargetForm(rename) {
  closeGymCounterTargetForm();
  const {gymCounterTargetForm: form, gymCounterTargetName: input} = elements;
  form.dataset.action = rename ? "rename" : "add";
  form.hidden = false;
  (rename ? elements.gymCounterTargetRename : elements.gymCounterTargetAdd).setAttribute("aria-expanded", "true");
  elements.gymCounterTargetSubmit.textContent = rename ? "儲存名稱" : "確認新增";
  input.value = rename ? selectedGymCounterTarget().name : "";
  input.focus();
  if (rename) input.select();
}

async function saveGymCounterTargetName(event) {
  event.preventDefault();
  const input = elements.gymCounterTargetName;
  const name = input.value.trim().normalize("NFC");
  const group = gymCounter.modes[gymCounter.activeMode];
  const edited = elements.gymCounterTargetForm.dataset.action === "rename" ? selectedGymCounterTarget() : null;
  if (!name || group.targets.some((target) => target !== edited && target.name === name)) {
    input.setCustomValidity(name ? "此對象已存在，請直接從下拉選單切換。" : "請輸入對象名稱。");
    input.reportValidity();
    return;
  }
  if (edited) {
    const submit = elements.gymCounterTargetSubmit;
    if (submit.disabled) return;
    submit.disabled = true;
    try {
      await window.gymAlbum.rename(gymCounter.activeMode, edited.name, name);
    } catch {
      input.setCustomValidity("無法移動本機相簿，請稍後再試。");
      input.reportValidity();
      return;
    } finally { submit.disabled = false; }
    edited.name = name;
  }
  else group.targets.push({name, counter: createEmptyGymCounterMode()});
  selectGymCounterTarget(name);
  elements.gymCounterTarget.focus();
}

const gymCounterDeleteDialog = document.querySelector("#gym-counter-delete-dialog");

function openGymCounterDeleteDialog() {
  const mode = gymCounterModes[gymCounter.activeMode].label;
  document.querySelector("#gym-counter-delete-target").textContent = `${mode}・${selectedGymCounterTarget().name}`;
  document.querySelector("#gym-counter-delete-note").textContent = "對象名稱、戰果、復原紀錄與本機相簿照片都會永久移除。請先下載照片備份。其他對象不受影響。";
  gymCounterDeleteDialog.showModal();
}

async function deleteGymCounterTarget() {
  const group = gymCounter.modes[gymCounter.activeMode];
  const target = selectedGymCounterTarget();
  if (!gymCounterDeleteDialog.open) return;
  const confirm = document.querySelector("#gym-counter-delete-confirm");
  if (confirm.disabled) return;
  confirm.disabled = true;
  try {
    await window.gymAlbum.remove(gymCounter.activeMode, target.name);
  } catch {
    document.querySelector("#gym-counter-delete-note").textContent = "無法刪除本機相簿，戰果與照片均未清除。請重試。";
    return;
  } finally { confirm.disabled = false; }
  gymCounterDeleteDialog.close();
  const index = group.targets.indexOf(target);
  group.targets.splice(index, 1);
  if (!group.targets.length) {
    const name = target.name === gymCounterUnnamed ? "新紀錄" : gymCounterUnnamed;
    group.targets.push({name, counter: createEmptyGymCounterMode()});
  }
  selectGymCounterTarget(group.targets[Math.min(index, group.targets.length - 1)].name);
  elements.gymCounterTarget.focus();
}

function changeGymCounter(key, delta, recordHistory = true) {
  const counter = activeGymCounter();
  if (!gymCounterLabels[key] || !Number.isInteger(delta) || delta === 0) return false;
  if (counter[key] + delta < 0) return false;
  counter[key] += delta;
  if (recordHistory) counter.history.push({ key, delta });
  counter.history = counter.history.slice(-100);
  saveGymCounter();
  const verb = delta > 0 ? "新增" : "減少";
  renderGymCounter(`${gymCounterModes[gymCounter.activeMode].label}｜${verb}：${gymCounterLabels[key]} · ${counter[key]}`);
  return true;
}

function updateGymCounterAdjustPreview() {
  if (!gymCounterAdjustKey) return;
  const current = activeGymCounter()[gymCounterAdjustKey];
  const amount = Number(elements.gymCounterAdjustAmount.value);
  const validAmount = Number.isInteger(amount) && amount > 0;
  const next = validAmount ? current + (gymCounterAdjustDirection * amount) : null;
  const validResult = validAmount && next >= 0;
  elements.gymCounterAdjustPreview.textContent = `${current.toLocaleString("zh-TW")} → ${validResult ? next.toLocaleString("zh-TW") : "—"}`;
  elements.gymCounterAdjustConfirm.disabled = !validResult;
  if (!validAmount) {
    elements.gymCounterAdjustFeedback.textContent = "請輸入大於 0 的整數";
  } else if (next < 0) {
    elements.gymCounterAdjustFeedback.textContent = `最多只能減少 ${current.toLocaleString("zh-TW")}`;
  } else {
    elements.gymCounterAdjustFeedback.textContent = "";
  }
}

function setGymCounterAdjustDirection(direction) {
  if (![1, -1].includes(direction)) return;
  gymCounterAdjustDirection = direction;
  elements.gymCounterAdjustDirectionButtons.forEach((button) => {
    const selected = Number(button.dataset.counterDirection) === direction;
    button.classList.toggle("is-active", selected);
    button.setAttribute("aria-checked", String(selected));
  });
  updateGymCounterAdjustPreview();
}

function openGymCounterAdjust(key) {
  if (!gymCounterLabels[key]) return;
  gymCounterAdjustKey = key;
  gymCounterAdjustDirection = 1;
  elements.gymCounterAdjustTitle.textContent = `調整「${gymCounterLabels[key]}」`;
  elements.gymCounterAdjustCurrent.textContent = activeGymCounter()[key].toLocaleString("zh-TW");
  elements.gymCounterAdjustAmount.value = "1";
  elements.gymCounterAdjustFeedback.textContent = "";
  setGymCounterAdjustDirection(1);
  if (typeof elements.gymCounterAdjustModal.showModal === "function") {
    elements.gymCounterAdjustModal.showModal();
  } else {
    elements.gymCounterAdjustModal.setAttribute("open", "");
  }
  requestAnimationFrame(() => elements.gymCounterAdjustAmount.select());
}

function closeGymCounterAdjust() {
  elements.gymCounterAdjustModal.close?.();
  elements.gymCounterAdjustModal.removeAttribute("open");
  const trigger = elements.gymCounterModal.querySelector(`[data-counter-edit="${gymCounterAdjustKey}"]`);
  gymCounterAdjustKey = null;
  trigger?.focus();
}

function confirmGymCounterAdjust() {
  if (!gymCounterAdjustKey) return;
  const amount = Number(elements.gymCounterAdjustAmount.value);
  if (!Number.isInteger(amount) || amount <= 0) {
    updateGymCounterAdjustPreview();
    return;
  }
  const delta = gymCounterAdjustDirection * amount;
  if (!changeGymCounter(gymCounterAdjustKey, delta)) {
    updateGymCounterAdjustPreview();
    return;
  }
  closeGymCounterAdjust();
}

function openEventResultTarget(mode, name) {
  switchGymCounterMode(mode);
  if (gymCounter.modes[mode].targets.some((target) => target.name === name)) {
    selectGymCounterTarget(name);
    openGymCounterModal();
    return;
  }
  openGymCounterModal();
  openGymCounterTargetForm(false);
  elements.gymCounterTargetName.value = name;
  elements.gymCounterTargetName.select();
}

function buildEventDexText(targets) {
  return [...new Map(targets.map(target => [target.id, target])).values()]
    .flatMap(({name, id}) => [name, id]).join(",");
}

function openEventDexPicker(group) {
  const dialog = document.querySelector("#event-dex-modal");
  const all = document.querySelector("#event-dex-all");
  const container = document.querySelector("#event-dex-groups");
  const output = document.querySelector("#event-dex-output");
  const copy = document.querySelector("#event-dex-copy");
  const status = document.querySelector("#event-dex-status");
  const choices = [];
  document.querySelector("#event-dex-name").textContent = group.name;
  status.textContent = "";
  container.replaceChildren();
  function update() {
    const targets = choices.filter(({box}) => box.checked).map(({target}) => target);
    all.checked = targets.length > 0 && targets.length === choices.length;
    all.indeterminate = targets.length > 0 && targets.length < choices.length;
    output.value = buildEventDexText(targets);
    copy.disabled = !targets.length;
    copy.textContent = `複製所選編號（${new Set(targets.map(t => t.id)).size}）`;
    status.textContent = "";
  }
  for (const {label, targets} of group.event.dexGroups) {
    const field = document.createElement("fieldset");
    field.className = "event-results-group";
    const title = document.createElement("legend");
    title.textContent = label;
    field.append(title);
    for (const target of targets) {
      const row = document.createElement("div");
      const item = document.createElement("label");
      const box = document.createElement("input");
      box.type = "checkbox";
      box.addEventListener("change", () => {
        choices.filter(choice => choice.target.id === target.id).forEach(choice => { choice.box.checked = box.checked; });
        update();
      });
      item.append(box, ` ${target.name} · ${target.id}`);
      row.append(item);
      field.append(row);
      choices.push({box, target});
    }
    container.append(field);
  }
  all.onchange = () => {
    choices.forEach(({box}) => { box.checked = all.checked; });
    update();
  };
  copy.onclick = async () => {
    if (!output.value) return;
    try {
      await copyText(output.value, "寶可夢名稱與編號", dialog);
      status.textContent = "已複製所選寶可夢名稱與編號。";
    } catch { status.textContent = "複製失敗，請手動選取輸出文字。"; }
  };
  update();
  dialog.showModal();
}

function openEventResultPicker(group) {
  const groups = group.event.resultGroups;
  if (groups.length === 1 && groups[0].targets.length === 1 && Object.hasOwn(gymCounterModes, groups[0].mode)) {
    openEventResultTarget(groups[0].mode, groups[0].targets[0]);
    return;
  }
  const dialog = document.querySelector("#event-results-modal");
  const container = document.querySelector("#event-results-groups");
  document.querySelector("#event-results-name").textContent = group.name;
  container.replaceChildren(...groups.map(({mode, label, targets, collapsed, note, allowModeSelection}) => {
    const details = document.createElement("details");
    details.className = "event-results-group";
    details.open = !collapsed;
    const summary = document.createElement("summary");
    summary.textContent = `${label}（${targets.length}）`;
    details.append(summary);
    if (note) {
      const description = document.createElement("p");
      description.textContent = note;
      details.append(description);
    }
    const fixedMode = Object.hasOwn(gymCounterModes, mode) ? mode : null;
    let modeSelect;
    if (!fixedMode && allowModeSelection) {
      const field = document.createElement("label");
      field.className = "event-results-mode";
      field.textContent = "記錄分類";
      modeSelect = document.createElement("select");
      modeSelect.append(new Option("請選擇分類", ""), ...Object.entries(gymCounterModes)
        .map(([key, entry]) => new Option(entry.label, key)));
      field.append(modeSelect);
      details.append(field);
    }
    const grid = document.createElement("div");
    grid.className = "event-results-grid";
    targets.forEach((name) => {
      const button = document.createElement("button");
      button.type = "button";
      button.textContent = name;
      button.disabled = !fixedMode;
      modeSelect?.addEventListener("change", () => {
        button.disabled = !Object.hasOwn(gymCounterModes, modeSelect.value);
      });
      button.addEventListener("click", () => {
        const selectedMode = fixedMode || modeSelect?.value;
        if (!Object.hasOwn(gymCounterModes, selectedMode)) return;
        dialog.close();
        openEventResultTarget(selectedMode, name);
      });
      grid.append(button);
    });
    details.append(grid);
    return details;
  }));
  dialog.showModal();
}

function openGymCounterModal() {
  renderGymCounter();
  if (typeof elements.gymCounterModal.showModal === "function") {
    elements.gymCounterModal.showModal();
  } else {
    elements.gymCounterModal.setAttribute("open", "");
  }
  try {
    localStorage.setItem(gymCounterModalOpenStorageKey, "1");
  } catch {
    // 無法使用儲存空間時，仍可在本次頁面中正常開啟計數器。
  }
}

function closeGymCounterModal() {
  closeGymCounterTargetForm();
  elements.gymCounterModal.close?.();
  elements.gymCounterModal.removeAttribute("open");
  try {
    localStorage.removeItem(gymCounterModalOpenStorageKey);
  } catch {
    // 無法使用儲存空間時，仍可在本次頁面中正常關閉計數器。
  }
}

function shouldRestoreGymCounterModal() {
  try {
    return localStorage.getItem(gymCounterModalOpenStorageKey) === "1";
  } catch {
    return false;
  }
}

function undoGymCounter() {
  const counter = activeGymCounter();
  const last = counter.history.pop();
  if (!last) return;
  counter[last.key] = Math.max(0, counter[last.key] - last.delta);
  saveGymCounter();
  renderGymCounter(`${gymCounterModes[gymCounter.activeMode].label}｜已復原：${gymCounterLabels[last.key]}`);
}

function resetGymCounter() {
  const target = selectedGymCounterTarget();
  if (!gymCounterResetArmed) {
    disarmGymCounterResetAll();
    gymCounterResetArmed = true;
    elements.gymCounterReset.textContent = "再次點擊確認重置";
    elements.gymCounterReset.classList.add("confirming");
    elements.gymCounterFeedback.textContent = `請再次點擊確認清除「${target.name}」紀錄`;
    clearTimeout(gymCounterResetTimer);
    gymCounterResetTimer = setTimeout(() => {
      disarmGymCounterReset();
    }, 4000);
    return;
  }
  target.counter = createEmptyGymCounterMode();
  disarmGymCounterReset();
  saveGymCounter();
  renderGymCounter(`「${target.name}」紀錄已重置`);
}

function resetAllGymCounters() {
  if (!gymCounterResetAllArmed) {
    disarmGymCounterReset();
    gymCounterResetAllArmed = true;
    elements.gymCounterResetAll.textContent = "再次點擊確認全部清除";
    elements.gymCounterResetAll.classList.add("confirming");
    elements.gymCounterFeedback.textContent = "請再次點擊確認清除三種類型的全部紀錄";
    clearTimeout(gymCounterResetAllTimer);
    gymCounterResetAllTimer = setTimeout(() => {
      disarmGymCounterResetAll();
    }, 4000);
    return;
  }
  for (const group of Object.values(gymCounter.modes)) {
    for (const target of group.targets) {
      target.counter = createEmptyGymCounterMode();
    }
  }
  disarmGymCounterReset();
  disarmGymCounterResetAll();
  saveGymCounter();
  renderGymCounter("三種類型的紀錄已全部清除");
}

function saveCopiedKeys() {
  try {
    localStorage.setItem(copiedStorageKey, JSON.stringify([...copiedKeys]));
  } catch {
    // 頁面仍可使用；瀏覽器禁止儲存時只保留本次開啟期間的狀態。
  }
}

function updateCopiedCounter() {
  elements.copiedCount.textContent = copiedKeys.size;
  elements.copiedTabCount.textContent = copiedKeys.size;
  elements.clearCopied.disabled = copiedKeys.size === 0;
}

function saveFavoriteEventKeys() {
  try {
    localStorage.setItem(favoriteEventsStorageKey, JSON.stringify([...favoriteEventKeys]));
  } catch {
    // 瀏覽器禁止儲存時，收藏仍可在本次頁面開啟期間使用。
  }
}

function updateFavoriteCounter() {
  elements.favoritesTabCount.textContent = favoriteEventKeys.size;
}

const libraries = {
  adidas: librarySource.adidas,
  events: librarySource.events,
  friends: [],
  lego: librarySource.lego,
  indonesia: librarySource.indonesia,
  pokexciting: librarySource.pokexciting,
  india: librarySource.india,
  mexico: librarySource.mexico,
  spain: librarySource.spain,
  asiaLimited: librarySource.asiaLimited,
  europe: librarySource.europe,
  japan: librarySource.japan,
  korea: librarySource.korea,
  uk: librarySource.uk,
  us: librarySource.us,
  hot2026: librarySource.hot2026,
  hot2025: librarySource.hot2025,
  raid: librarySource.raid
};

function loadFriendsUnlocked() {
  try {
    return localStorage.getItem(friendsUnlockedStorageKey) === "1";
  } catch {
    return false;
  }
}

friendsUnlocked = loadFriendsUnlocked();

function loadActiveCountry() {
  const params = new URLSearchParams(window.location.search);
  const sharedCountry = params.get("tab") || "";
  const validSharedCountry = ["copied", "favorites"].includes(sharedCountry) || Object.hasOwn(libraries, sharedCountry);
  if (validSharedCountry && sharedCountry === "friends" && !friendsUnlocked) {
    const safeUrl = new URL(window.location.href);
    safeUrl.searchParams.set("tab", "copied");
    safeUrl.searchParams.delete("group");
    window.history.replaceState(null, "", safeUrl);
    return "copied";
  }
  if (validSharedCountry && (sharedCountry !== "friends" || friendsUnlocked)) {
    pendingSharedGroup = params.get("group") || (raidHotspotYears[sharedCountry] ? sharedCountry : "");
    return raidHotspotYears[sharedCountry] ? "raid" : sharedCountry;
  }
  try {
    const saved = localStorage.getItem(activeTabStorageKey);
    if (saved === "friends" && !friendsUnlocked) return "copied";
    return raidHotspotYears[saved] ? "raid" : saved && (["copied", "favorites"].includes(saved) || Object.hasOwn(libraries, saved)) ? saved : "copied";
  } catch {
    return "copied";
  }
}

const raidHotspotYears = Object.assign(Object.create(null), {hot2026:"2026 年熱門", hot2025:"2025 年熱門"});
const raidHotspotOpenKey = "geo-pulse-raid-hotspot-open-v1";
const raidHotspotOpen = new Set();
try {
  const saved = JSON.parse(localStorage.getItem(raidHotspotOpenKey));
  if (Array.isArray(saved)) saved.filter((year) => raidHotspotYears[year]).forEach((year) => raidHotspotOpen.add(year));
} catch {}
activeCountry = loadActiveCountry();

function coordinateValue(coordinate) {
  return typeof coordinate === "string" ? coordinate : coordinate.value;
}

function coordinateKey(country, groupName, coordinate) {
  const name = typeof coordinate === "object" ? coordinate.name : "";
  return `${country}|${groupName}|${name}|${coordinateValue(coordinate)}`;
}

function favoriteEventKey(country, group) {
  return `${country}|${group.shareId || group.name}`;
}

function normalizedTrainerCode(code = "") {
  return String(code).replace(/\D/g, "").slice(0, 12);
}

function formattedTrainerCode(code = "") {
  const normalized = normalizedTrainerCode(code);
  return normalized.length === 12 ? normalized.replace(/(\d{4})(?=\d)/g, "$1 ") : "尚未提供訓練家編號";
}

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function isExpired(endDate) {
  if (!endDate) return false;
  return Date.now() > new Date(`${endDate}T23:59:59`).getTime();
}

function timeToMinutes(time) {
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

function taipeiMinutes(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Taipei",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return Number(values.hour) * 60 + Number(values.minute);
}

function isRaidActive(start, end, date = new Date()) {
  if (!start || !end) return false;
  const current = taipeiMinutes(date);
  const startMinutes = timeToMinutes(start);
  const endMinutes = timeToMinutes(end);
  return endMinutes <= startMinutes
    ? current >= startMinutes || current < endMinutes
    : current >= startMinutes && current < endMinutes;
}

function localTime(timeZone, date = new Date()) {
  try {
    return new Intl.DateTimeFormat("zh-TW", {
      timeZone,
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).format(date);
  } catch {
    return "--:--";
  }
}

function localMinutes(timeZone, date = new Date()) {
  try {
    const parts = new Intl.DateTimeFormat("en-GB", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    }).formatToParts(date);
    const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
    return Number(values.hour) * 60 + Number(values.minute);
  } catch {
    return -1;
  }
}

const raidLightKey = "geo-pulse-raid-light-hours-v1";
const raidLightDefaults = { peakStart:"14:00", peakEnd:"16:59", openStart:"09:00", openEnd:"20:59" };
const raidLightFields = Object.keys(raidLightDefaults);
const validRaidLightTimes = (times) => raidLightFields.every((key) => /^([01]\d|2[0-3]):[0-5]\d$/.test(times?.[key] || ""));
let raidLightTimes = { ...raidLightDefaults };
try {
  const saved = JSON.parse(localStorage.getItem(raidLightKey));
  if (validRaidLightTimes(saved)) raidLightTimes = saved;
} catch {}

function raidLightMinute(value) {
  return Number(value.slice(0, 2)) * 60 + Number(value.slice(3));
}

function raidLightSchedule(times) {
  return ["peak", "open"].map((key) => [raidLightMinute(times[key + "Start"]), raidLightMinute(times[key + "End"])]);
}

function raidLightState(minute, schedule) {
  if (!Number.isFinite(minute) || minute < 0 || minute >= 1440) return "closed";
  const includes = ([start, end]) => start <= end
    ? minute >= start && minute <= end : minute >= start || minute <= end;
  if (includes(schedule[0])) return "peak";
  if (includes(schedule[1])) return "open";
  return "closed";
}

function raidTimeStatus(timeZone, date = new Date()) {
  return raidLightState(localMinutes(timeZone, date), raidLightSchedule(raidLightTimes));
}

function describeRaidLightTimes(times) {
  const schedule = raidLightSchedule(times);
  const ranges = {peak:[], open:[], closed:[]};
  const format = (minute) => `${String(Math.floor(minute / 60)).padStart(2,"0")}:${String(minute % 60).padStart(2,"0")}`;
  let start = 0;
  let state = raidLightState(0, schedule);
  for (let minute = 1; minute <= 1440; minute++) {
    const next = minute === 1440 ? null : raidLightState(minute, schedule);
    if (next === state) continue;
    ranges[state].push(start === minute - 1 ? format(start) : `${format(start)}～${format(minute - 1)}`);
    start = minute;
    state = next;
  }
  return Object.fromEntries(Object.entries(ranges).map(([key, list]) => [key, list.join("、") || "無"]));
}

function openRaidLightSettings() {
  const modal = document.querySelector("#raid-light-modal");
  writeRaidLightDraft(raidLightTimes);
  modal.showModal();
}

function readRaidLightDraft() {
  const form = document.querySelector("#raid-light-form");
  return Object.fromEntries(raidLightFields.map((key) => [key, form.elements.namedItem(key).value]));
}

function writeRaidLightDraft(times) {
  const form = document.querySelector("#raid-light-form");
  raidLightFields.forEach((key) => { form.elements.namedItem(key).value = times[key]; });
  previewRaidLightDraft();
}

function previewRaidLightDraft() {
  const draft = readRaidLightDraft();
  const ranges = validRaidLightTimes(draft) ? describeRaidLightTimes(draft) : {};
  document.querySelectorAll("[data-raid-light-preview]").forEach((output) => {
    output.textContent = ranges[output.dataset.raidLightPreview] || "請填寫完整時段";
  });
}

function raidCountdown(timeZone, date = new Date()) {
  const current = localMinutes(timeZone, date);
  const startMinutes = 9 * 60;
  const endMinutes = 21 * 60 + 30;
  if (current < startMinutes || current >= endMinutes) return "0";
  const remainingHalfHours = Math.ceil((endMinutes - current) / 30);
  const remainingHours = remainingHalfHours * 0.5;
  return Number.isInteger(remainingHours) ? String(remainingHours) : remainingHours.toFixed(1);
}

function moonlightStatus(timeZone, date = new Date()) {
  const current = localMinutes(timeZone, date);
  if (current < 0) return "idle";
  const starts = [12 * 60, 13 * 60, 19 * 60, 20 * 60];
  if (starts.some((start) => current >= start && current < start + 5)) return "live";
  if (starts.some((start) => current >= start - 10 && current < start)) return "soon";
  return "idle";
}

function sparkleStatus(timeZone, date = new Date()) {
  const current = localMinutes(timeZone, date);
  if (current < 0) return "idle";
  const starts = [18 * 60, 18 * 60 + 30, 19 * 60, 19 * 60 + 30];
  if (starts.some((start) => current >= start && current < start + 5)) return "live";
  if (starts.some((start) => current >= start - 10 && current < start)) return "soon";
  return "idle";
}

function loadSparkleAlertEnabled() {
  try {
    return localStorage.getItem(sparkleAlertStorageKey) === "true";
  } catch {
    return false;
  }
}

function loadSparkleAlertHistory() {
  try {
    const values = JSON.parse(localStorage.getItem(sparkleAlertHistoryKey) || "[]");
    return new Set(Array.isArray(values) ? values : []);
  } catch {
    return new Set();
  }
}

let sparkleAlertEnabled = loadSparkleAlertEnabled();
let sparkleAlertHistory = loadSparkleAlertHistory();

function sparkleAlertIsAvailable(date = new Date()) {
  const current = date.getTime();
  return current >= sparkleAlertStartsAt && current <= sparkleAlertEndsAt;
}

function zonedDateKey(timeZone, date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  return `${values.year}-${values.month}-${values.day}`;
}

function sparkleAlertOccurrence(date = new Date()) {
  const timeZone = "Asia/Taipei";
  const dateKey = zonedDateKey(timeZone, date);
  if (dateKey < "2026-11-06" || dateKey > "2026-11-08") return null;
  const current = localMinutes(timeZone, date);
  const starts = [20 * 60 + 30, 21 * 60, 21 * 60 + 30, 22 * 60];
  const start = starts.find((value) => current >= value - 10 && current < value + 5);
  if (start === undefined) return null;
  const time = `${String(Math.floor(start / 60)).padStart(2, "0")}:${String(start % 60).padStart(2, "0")}`;
  return {
    key: `${dateKey}|${time}`,
    time,
    state: current < start ? "即將開始" : "活動進行中"
  };
}

function updateSparkleAlertButton(date = new Date()) {
  const available = sparkleAlertIsAvailable(date);
  const enabled = available && sparkleAlertEnabled;
  document.body.classList.toggle("sparkle-alert-unavailable", !available);
  elements.sparkleAlertOpen.hidden = !available;
  elements.sparkleAlertOpen.disabled = !available;
  elements.mobileAlertTool.hidden = !available;
  elements.sparkleAlertCount.textContent = enabled ? "1" : "0";
  elements.mobileAlertCount.textContent = enabled ? "1" : "0";
  elements.sparkleAlertOpen.classList.toggle("enabled", enabled);
  if (!available && elements.sparkleAlertModal.open) closeSparkleAlertModal();
  updateMobileToolsBadge(date);
}

function openSparkleAlertModal() {
  if (!sparkleAlertIsAvailable()) return;
  elements.sparkleAlertEnabled.checked = sparkleAlertEnabled;
  if (typeof elements.sparkleAlertModal.showModal === "function") elements.sparkleAlertModal.showModal();
  else elements.sparkleAlertModal.setAttribute("open", "");
}

function closeSparkleAlertModal() {
  elements.sparkleAlertModal.close?.();
  elements.sparkleAlertModal.removeAttribute("open");
}

function saveSparkleAlert() {
  sparkleAlertEnabled = elements.sparkleAlertEnabled.checked;
  try {
    localStorage.setItem(sparkleAlertStorageKey, String(sparkleAlertEnabled));
  } catch {
    // 無法使用儲存空間時，仍保留本次瀏覽期間設定。
  }
  updateSparkleAlertButton();
  closeSparkleAlertModal();
  checkSparkleAlert();
}

function checkSparkleAlert(date = new Date()) {
  if (!sparkleAlertEnabled || !sparkleAlertIsAvailable(date)) return;
  const occurrence = sparkleAlertOccurrence(date);
  if (!occurrence || sparkleAlertHistory.has(occurrence.key)) return;
  sparkleAlertHistory.add(occurrence.key);
  if (sparkleAlertHistory.size > 24) sparkleAlertHistory = new Set([...sparkleAlertHistory].slice(-16));
  try {
    localStorage.setItem(sparkleAlertHistoryKey, JSON.stringify([...sparkleAlertHistory]));
  } catch {
    // 儲存失敗時，仍避免在本次瀏覽期間重複提醒。
  }
  window.alert(`Sparkle O’Clock 活動提醒\n\n台灣時間｜${occurrence.time}｜${occurrence.state}\n印度 · 洛迪花園：28.593700, 77.220200`);
}

function allCoordinates() {
  return Object.values(libraries).flatMap((groups) => groups.flatMap((group) => group.coordinates));
}

function copiedGroups() {
  const groups = [];
  Object.entries(libraries).forEach(([country, countryGroups]) => {
    countryGroups.forEach((group) => {
      const coordinates = group.coordinates.flatMap((coordinate) => {
        const key = coordinateKey(country, group.name, coordinate);
        if (!copiedKeys.has(key)) return [];
        const copiedCoordinate = typeof coordinate === "string"
          ? { name: group.name, area: group.region || countryNames[country], value: coordinate }
          : { ...coordinate };
        copiedCoordinate._copiedKey = key;
        return [copiedCoordinate];
      });
      if (!coordinates.length) return;
      groups.push({
        region: `${countryNames[country]} · ${group.region || "座標資料"}`,
        name: group.name,
        coordinates,
        endDate: group.event?.endDate || eventSource[country]?.endDate
      });
    });
  });
  return groups;
}

function favoriteGroups() {
  const groups = [];
  Object.entries(libraries).forEach(([country, countryGroups]) => {
    countryGroups.forEach((group) => {
      if (!group.event || !favoriteEventKeys.has(favoriteEventKey(country, group))) return;
      const coordinates = (group.coordinates || []).map((coordinate) => {
        const favoriteCoordinate = typeof coordinate === "string"
          ? { name: group.name, area: group.region || countryNames[country], value: coordinate }
          : { ...coordinate };
        favoriteCoordinate._copiedKey = coordinateKey(country, group.name, coordinate);
        return favoriteCoordinate;
      });
      groups.push({
        ...group,
        coordinates,
        _sourceCountry: country,
        _favoriteKey: favoriteEventKey(country, group)
      });
    });
  });
  return groups.sort((a, b) => {
    const aExpired = eventNewsStatus(a.event) === "expired";
    const bExpired = eventNewsStatus(b.event) === "expired";
    if (aExpired !== bExpired) return aExpired ? 1 : -1;
    const aTime = eventTimeValue(eventStartDate(a.event));
    const bTime = eventTimeValue(eventStartDate(b.event));
    return aExpired ? bTime - aTime : aTime - bTime;
  });
}

async function copyText(text, label, container = document.body) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.style.cssText = "position:fixed;opacity:0";
    container.appendChild(textarea);
    try {
      textarea.select();
      if (!document.execCommand("copy") && container !== document.body) throw new Error("Clipboard unavailable");
    } finally {
      textarea.remove();
    }
  }
  pendingUndoKey = null;
  elements.toast.classList.remove("undoable");
  elements.toastUndo.hidden = true;
  elements.toastTitle.textContent = "COPIED";
  elements.toastLabel.textContent = label;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 1800);
}

function ukGymIsOpen(date = new Date()) {
  const taipeiHour = Number(new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Taipei",
    hour: "2-digit",
    hourCycle: "h23"
  }).format(date));
  return taipeiHour >= 17 || taipeiHour < 1;
}

function localHour(timezone, date = new Date()) {
  return Number(new Intl.DateTimeFormat("en-GB", {
    timeZone: timezone,
    hour: "2-digit",
    hourCycle: "h23"
  }).format(date));
}

function europeGymIsOpen(timezone, date = new Date()) {
  const hour = localHour(timezone, date);
  return hour >= 10 && hour < 17;
}

function showUkGymStatus() {
  const open = ukGymIsOpen();
  pendingUndoKey = null;
  elements.toast.classList.remove("undoable", "uk-open", "uk-closed");
  elements.toast.classList.add(open ? "uk-open" : "uk-closed");
  elements.toastUndo.hidden = true;
  elements.toastTitle.textContent = open ? "英國道館開放中" : "英國道館已關閉";
  elements.toastLabel.textContent = open
    ? "27 處座標目前可使用 · 台灣時間隔日 01:00 關閉"
    : "台灣時間每日 17:00 重新開放";
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("show", "uk-open", "uk-closed");
  }, 3200);
}

function showEuropeGymStatus() {
  const coordinates = libraries.europe.flatMap((group) => group.coordinates || []);
  const openCount = coordinates.filter((coordinate) => coordinate.timezone && europeGymIsOpen(coordinate.timezone)).length;
  const allOpen = openCount === coordinates.length;
  const allClosed = openCount === 0;
  pendingUndoKey = null;
  elements.toast.classList.remove("undoable", "uk-open", "uk-closed");
  elements.toast.classList.add(allClosed ? "uk-closed" : "uk-open");
  elements.toastUndo.hidden = true;
  elements.toastTitle.textContent = allOpen ? "歐洲活動道館全數開放" : allClosed ? "歐洲活動道館目前關閉" : "歐洲活動道館部分開放";
  elements.toastLabel.textContent = `${openCount} / ${coordinates.length} 處開放中 · 各地每日 10:00～17:00`;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    elements.toast.classList.remove("show", "uk-open", "uk-closed");
  }, 3200);
}

function shareUrl(country, group = "") {
  const url = new URL(window.location.href);
  url.searchParams.set("tab", country);
  if (group) url.searchParams.set("group", group);
  else url.searchParams.delete("group");
  url.hash = "";
  return url.toString();
}

function updateShareUrl(country, group = "") {
  if (country === "friends") return;
  window.history.replaceState(null, "", shareUrl(country, group));
}

async function shareLink(country, group = "") {
  const title = group ? `${group}｜Pokémon GO 資訊` : `${countryNames[country]}｜Pokémon GO 資訊`;
  const url = shareUrl(country, group);
  if (navigator.share) {
    try {
      await navigator.share({ title, text: group ? `開啟「${group}」區塊` : "開啟這個座標頁籤", url });
      return;
    } catch (error) {
      if (error?.name === "AbortError") return;
    }
  }
  await copyText(url, group ? `${group} 分享網址` : "頁籤分享網址");
}

function focusSharedGroup(groupName) {
  if (!groupName) return;
  requestAnimationFrame(() => {
    const target = [...elements.library.querySelectorAll("[data-share-id]")]
      .find((section) => section.dataset.shareId === groupName);
    if (!target) return;
    const archive = target.closest(".completed-events, .raid-hotspot-section");
    if (archive) archive.open = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    target.classList.add("share-target");
    window.setTimeout(() => target.classList.remove("share-target"), 2400);
  });
}

function offerUndo(key, label) {
  pendingUndoKey = key;
  pendingUndoLabel = label;
  elements.toastTitle.textContent = "紀錄已移除";
  elements.toastLabel.textContent = "2 秒內點擊此處還原";
  elements.toastUndo.hidden = false;
  elements.toast.classList.add("show", "undoable");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    pendingUndoKey = null;
    elements.toast.classList.remove("show", "undoable");
    elements.toastUndo.hidden = true;
  }, 2000);
}

function restorePendingUndo() {
  if (!pendingUndoKey) return;
  copiedKeys.add(pendingUndoKey);
  saveCopiedKeys();
  pendingUndoKey = null;
  elements.toast.classList.remove("undoable");
  elements.toastUndo.hidden = true;
  elements.toastTitle.textContent = "已還原";
  elements.toastLabel.textContent = pendingUndoLabel;
  updateCopiedCounter();
  render();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 1200);
}

function cancelRemovalConfirmation() {
  clearTimeout(pendingRemovalTimer);
  pendingRemovalButton?.classList.remove("confirm-remove");
  pendingRemovalKey = null;
  pendingRemovalButton = null;
}

function armRemovalConfirmation(key, button, label) {
  cancelRemovalConfirmation();
  pendingRemovalKey = key;
  pendingRemovalButton = button;
  button.classList.add("confirm-remove");
  elements.toastTitle.textContent = "再次點擊以移除";
  elements.toastLabel.textContent = `${label} · 1.5 秒內連續點擊`;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  pendingRemovalTimer = setTimeout(() => {
    cancelRemovalConfirmation();
    elements.toast.classList.remove("show");
  }, 1500);
}

function cancelFavoriteRemovalConfirmation() {
  clearTimeout(pendingFavoriteRemovalTimer);
  pendingFavoriteRemovalButton?.classList.remove("confirm-remove");
  pendingFavoriteRemovalKey = null;
  pendingFavoriteRemovalButton = null;
}

function armFavoriteRemovalConfirmation(key, button, label) {
  cancelFavoriteRemovalConfirmation();
  pendingFavoriteRemovalKey = key;
  pendingFavoriteRemovalButton = button;
  button.classList.add("confirm-remove");
  button.title = "再次點擊取消收藏";
  button.setAttribute("aria-label", `再次點擊取消收藏${label}`);
  pendingFavoriteRemovalTimer = setTimeout(() => {
    cancelFavoriteRemovalConfirmation();
    button.title = "取消收藏（需連續點擊兩次）";
    button.setAttribute("aria-label", `取消收藏${label}，需連續點擊兩次`);
  }, 1800);
}

function toggleFavoriteEvent(key, button, label) {
  if (!favoriteEventKeys.has(key)) {
    cancelFavoriteRemovalConfirmation();
    favoriteEventKeys.add(key);
    saveFavoriteEventKeys();
    updateFavoriteCounter();
    button.classList.add("is-favorite");
    button.querySelector("span").textContent = "★";
    button.title = "取消收藏（需連續點擊兩次）";
    button.setAttribute("aria-label", `取消收藏${label}，需連續點擊兩次`);
    return;
  }
  if (pendingFavoriteRemovalKey !== key) {
    armFavoriteRemovalConfirmation(key, button, label);
    return;
  }
  cancelFavoriteRemovalConfirmation();
  favoriteEventKeys.delete(key);
  saveFavoriteEventKeys();
  updateFavoriteCounter();
  if (activeCountry === "favorites") {
    render();
    return;
  }
  button.classList.remove("is-favorite");
  button.querySelector("span").textContent = "☆";
  button.title = "加入我的最愛";
  button.setAttribute("aria-label", `將${label}加入我的最愛`);
}

function openImageModal(image, alt, caption) {
  elements.imageModalContent.src = image;
  elements.imageModalContent.alt = alt;
  elements.imageModalCaption.textContent = caption || alt || "活動圖片";
  const imagePath = String(image || "");
  const fileName = decodeURIComponent(imagePath.split("?")[0].split("/").pop() || "pokemon-go-event-image");
  elements.imageModalDownload.href = imagePath;
  elements.imageModalDownload.download = fileName;
  elements.imageModalDownload.setAttribute("aria-label", `下載 ${caption || alt || fileName}`);
  if (typeof elements.imageModal.showModal === "function") {
    elements.imageModal.showModal();
  } else {
    elements.imageModal.setAttribute("open", "");
  }
}

function openOfficialSitesModal() {
  if (typeof elements.officialSitesModal.showModal === "function") {
    elements.officialSitesModal.showModal();
  } else {
    elements.officialSitesModal.setAttribute("open", "");
  }
}

function closeOfficialSitesModal() {
  if (typeof elements.officialSitesModal.close === "function") elements.officialSitesModal.close();
  else elements.officialSitesModal.removeAttribute("open");
}

function closeImageModal() {
  elements.imageModal.close?.();
  elements.imageModal.removeAttribute("open");
  elements.imageModalContent.removeAttribute("src");
  elements.imageModalDownload.removeAttribute("href");
}

function openTrashFilterModal() {
  if (typeof elements.trashFilterModal.showModal === "function") {
    elements.trashFilterModal.showModal();
  } else {
    elements.trashFilterModal.setAttribute("open", "");
  }
}

function closeTrashFilterModal() {
  elements.trashFilterModal.close?.();
  elements.trashFilterModal.removeAttribute("open");
}

function eventStartDate(event) {
  if (event.startDate) return event.startDate;
  const match = event.period?.match(/(\d{4})\s*年\s*(\d{1,2})\s*月\s*(\d{1,2})\s*日/);
  if (!match) return "";
  return `${match[1]}-${match[2].padStart(2, "0")}-${match[3].padStart(2, "0")}`;
}

function eventTimeValue(date, endOfDay = false) {
  if (!date) return NaN;
  return new Date(`${date}T${endOfDay ? "23:59:59" : "00:00:00"}+08:00`).getTime();
}

function eventNewsStatus(event, now = Date.now()) {
  if (event.periods?.length) {
    const periods = event.periods
      .map((period) => ({ start: Date.parse(period.startDateTime), end: Date.parse(period.endDateTime) }))
      .filter((period) => Number.isFinite(period.start) && Number.isFinite(period.end));
    if (periods.some((period) => now >= period.start && now <= period.end)) return "active";
    if (periods.some((period) => now < period.start)) return "upcoming";
    if (periods.length) return "expired";
  }
  const start = event.startDateTime ? Date.parse(event.startDateTime) : eventTimeValue(eventStartDate(event));
  const end = event.endDateTime ? Date.parse(event.endDateTime) : eventTimeValue(event.endDate, true);
  if (Number.isFinite(end) && now > end) return "expired";
  if (Number.isFinite(start) && now < start) return "upcoming";
  return "active";
}

function eventWindows(event) {
  if (event.periods?.length) {
    return event.periods
      .map((period) => ({ start: Date.parse(period.startDateTime), end: Date.parse(period.endDateTime) }))
      .filter((period) => Number.isFinite(period.start) && Number.isFinite(period.end));
  }
  const start = event.startDateTime ? Date.parse(event.startDateTime) : eventTimeValue(eventStartDate(event));
  const end = event.endDateTime ? Date.parse(event.endDateTime) : eventTimeValue(event.endDate, true);
  return Number.isFinite(start) && Number.isFinite(end) ? [{ start, end }] : [];
}

function formatNowDuration(milliseconds) {
  const minutes = Math.max(1, Math.ceil(milliseconds / 60000));
  if (minutes < 60) return `${minutes} 分鐘`;
  const hours = Math.floor(minutes / 60);
  const remainingMinutes = minutes % 60;
  if (hours < 24) return remainingMinutes ? `${hours} 小時 ${remainingMinutes} 分` : `${hours} 小時`;
  const days = Math.floor(hours / 24);
  const remainingHours = hours % 24;
  return remainingHours ? `${days} 天 ${remainingHours} 小時` : `${days} 天`;
}

function formatNowPeriod(start, end) {
  const formatter = new Intl.DateTimeFormat("zh-TW", {
    timeZone: "Asia/Taipei",
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  });
  return `${formatter.format(new Date(start))}～${formatter.format(new Date(end))}`;
}

const otherEventStorageKey = "geo-pulse-other-events-v1";
const otherEventDefaults = [
  "get-ready-for-gowildarea-2026", "Pokémon RUN 30", "apac-mall-exploration-2026",
  "skm-postcards-2026", "legend-research-nihonbashi-yaesu-2026"
];
const otherEventIds = (() => {
  try {
    const saved = JSON.parse(localStorage.getItem(otherEventStorageKey));
    if (Array.isArray(saved)) return new Set(saved);
  } catch {}
  return new Set(otherEventDefaults);
})();

function isOtherEvent(group) {
  return otherEventIds.has(group.shareId || group.name);
}

function nowEventItems() {
  const excludedCountries = new Set(["copied", "favorites", "friends"]);
  return Object.entries(libraries).flatMap(([country, groups]) => {
    if (excludedCountries.has(country) || !Array.isArray(groups)) return [];
    return groups.flatMap((group) => {
      if (!group.event || (country !== "events" && libraries.events.includes(group))
        || (country === "events" && isOtherEvent(group))) return [];
      const windows = eventWindows(group.event);
      if (!windows.length) return [];
      return windows.map((window) => ({
        country,
        groupName: group.name,
        region: group.region || countryNames[country] || country,
        title: group.name,
        event: group.event,
        window
      }));
    });
  });
}

function openNowEvent(item) {
  if (!item) return;
  navigateToNewsItem(item);
}

function setNowStatus(card, status) {
  card.classList.remove("is-open", "is-closed", "is-soon");
  if (status) card.classList.add(status);
}

function renderNowMode(now = Date.now()) {
  if (!elements.nowMode) return;
  const items = nowEventItems();
  const regularItems = items.filter((item) => item.event.category !== "monthly-pass");
  const activeItems = regularItems
    .filter((item) => now >= item.window.start && now <= item.window.end)
    .sort((a, b) => a.window.end - b.window.end);
  const upcomingItems = regularItems
    .filter((item) => item.window.start > now)
    .sort((a, b) => a.window.start - b.window.start);
  const live = activeItems[0];
  const next = upcomingItems[0];

  elements.nowModeClock.textContent = new Intl.DateTimeFormat("zh-TW", {
    timeZone: "Asia/Taipei",
    month: "2-digit",
    day: "2-digit",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23"
  }).format(new Date(now));

  elements.nowLiveCard.classList.toggle("is-empty", !live);
  elements.nowLiveCard.classList.toggle("is-soon", false);
  if (live) {
    elements.nowLiveStatus.textContent = "LIVE NOW";
    elements.nowLiveCount.textContent = activeItems.length > 1 ? `+${activeItems.length - 1} 項進行中` : "";
    elements.nowLiveTitle.textContent = live.title;
    elements.nowLiveDetail.textContent = `${live.region} · ${formatNowPeriod(live.window.start, live.window.end)}`;
    elements.nowLiveCountdown.textContent = formatNowDuration(live.window.end - now);
    elements.nowLiveCaption.textContent = "後結束";
    elements.nowLiveCard.onclick = () => openNowEvent(live);
    elements.nowLiveCard.setAttribute("aria-label", `開啟進行中的活動：${live.title}`);
  } else {
    elements.nowLiveStatus.textContent = "NO LIVE EVENT";
    elements.nowLiveCount.textContent = "";
    elements.nowLiveTitle.textContent = "目前沒有進行中的全球活動";
    elements.nowLiveDetail.textContent = next ? `下一場：${next.title}` : "活動資料更新後會顯示在這裡";
    elements.nowLiveCountdown.textContent = next ? formatNowDuration(next.window.start - now) : "--";
    elements.nowLiveCaption.textContent = next ? "後開始" : "";
    elements.nowLiveCard.onclick = next ? () => openNowEvent(next) : null;
    elements.nowLiveCard.setAttribute("aria-label", next ? `開啟下一場活動：${next.title}` : "目前沒有活動");
  }

  if (next) {
    const startsSoon = next.window.start - now <= 2 * 60 * 60 * 1000;
    elements.nowNextCard.classList.toggle("is-soon", startsSoon);
    elements.nowNextTitle.textContent = next.title;
    elements.nowNextPeriod.textContent = formatNowPeriod(next.window.start, next.window.end);
    elements.nowNextCountdown.textContent = startsSoon ? `${formatNowDuration(next.window.start - now)}後開始 · 即將開始` : `${formatNowDuration(next.window.start - now)}後開始`;
    elements.nowNextCard.onclick = () => openNowEvent(next);
  } else {
    elements.nowNextCard.classList.remove("is-soon");
    elements.nowNextTitle.textContent = "目前沒有下一場活動";
    elements.nowNextPeriod.textContent = "";
    elements.nowNextCountdown.textContent = "等待活動資料更新";
    elements.nowNextCard.onclick = null;
  }

  const ukOpen = ukGymIsOpen(new Date(now));
  setNowStatus(elements.nowUkCard, ukOpen ? "is-open" : "is-closed");
  elements.nowUkStatus.textContent = ukOpen ? "27 處開放中 · 台灣隔日 01:00 關閉" : "目前已關閉 · 台灣 17:00 開放";

  const europeCoordinates = libraries.europe.flatMap((group) => group.coordinates || []);
  const europeOpenCount = europeCoordinates.filter((coordinate) => coordinate.timezone && europeGymIsOpen(coordinate.timezone, new Date(now))).length;
  setNowStatus(elements.nowEuropeCard, europeOpenCount ? "is-open" : "is-closed");
  elements.nowEuropeStatus.textContent = `${europeOpenCount} / ${europeCoordinates.length} 處開放 · 當地 10:00～17:00`;

  const shortItems = regularItems
    .filter((item) => item.window.end - item.window.start <= 24 * 60 * 60 * 1000 && item.window.end >= now)
    .sort((a, b) => {
      const aActive = now >= a.window.start ? 0 : 1;
      const bActive = now >= b.window.start ? 0 : 1;
      return aActive - bActive || a.window.start - b.window.start;
    });
  const short = shortItems[0];
  if (short) {
    const shortActive = now >= short.window.start;
    setNowStatus(elements.nowShortCard, shortActive ? "is-open" : short.window.start - now <= 2 * 60 * 60 * 1000 ? "is-soon" : "");
    elements.nowShortTitle.textContent = short.title;
    elements.nowShortStatus.textContent = shortActive
      ? `${formatNowDuration(short.window.end - now)}後結束`
      : `${formatNowDuration(short.window.start - now)}後開始`;
    elements.nowShortCard.onclick = () => openNowEvent(short);
  } else {
    setNowStatus(elements.nowShortCard, "");
    elements.nowShortTitle.textContent = "近期短時活動";
    elements.nowShortStatus.textContent = "目前沒有已排程項目";
    elements.nowShortCard.onclick = null;
  }

  const monthlyItems = items
    .filter((item) => item.event.category === "monthly-pass" && item.window.end >= now)
    .sort((a, b) => a.window.start - b.window.start);
  const monthly = monthlyItems.find((item) => now >= item.window.start) || monthlyItems[0];
  if (monthly) {
    const monthlyActive = now >= monthly.window.start;
    elements.nowMonthlyTitle.textContent = monthly.title;
    elements.nowMonthlyStatus.textContent = monthlyActive
      ? `${formatNowDuration(monthly.window.end - now)}後結束 · 免費版可參加`
      : `${formatNowDuration(monthly.window.start - now)}後開始`;
    elements.nowMonthlyCard.onclick = () => openNowEvent(monthly);
  } else {
    elements.nowMonthlyTitle.textContent = "本月 GO Pass";
    elements.nowMonthlyStatus.textContent = "目前沒有資料";
    elements.nowMonthlyCard.onclick = null;
  }
}

function libraryIsExpired(country) {
  if (["favorites", "copied", "hot2026", "hot2025", "raid"].includes(country)) return false;
  const countryEvent = eventSource[country];
  if (countryEvent?.endDate) return eventNewsStatus(countryEvent) === "expired";
  const groups = libraries[country] || [];
  return groups.length > 0 && groups.every((group) => {
    const event = group.event || (group.endDate ? { endDate: group.endDate } : null);
    return event?.endDate && eventNewsStatus(event) === "expired";
  });
}

function organizeCountryTabs() {
  let expiredCount = 0;
  elements.tabs.forEach((tab) => {
    const expired = libraryIsExpired(tab.dataset.country);
    tab.classList.toggle("archived-tab", expired);
    if (tab.dataset.country === "events") {
      elements.articleTabs.appendChild(tab);
      elements.articleTabZone.classList.toggle("is-expired", expired);
      return;
    }
    (expired ? elements.expiredTabs : elements.activeTabs).appendChild(tab);
    if (expired) expiredCount += 1;
  });
  elements.expiredTabCount.textContent = String(expiredCount).padStart(2, "0");
  elements.expiredTabZone.hidden = expiredCount === 0;
  if (activeCountry !== "events" && libraryIsExpired(activeCountry)) elements.expiredTabZone.open = true;
}

function newsItems() {
  const items = [];
  Object.entries(libraries).forEach(([country, groups]) => {
    groups.forEach((group) => {
      if (!group.event?.endDate) return;
      items.push({
        country,
        groupName: group.name,
        region: group.region,
        title: group.name,
        period: group.event.period || group.event.endDate,
        event: group.event
      });
    });
  });
  Object.entries(eventSource).forEach(([country, event]) => {
    if (!event?.endDate) return;
    items.push({ country, groupName: "", region: countryNames[country], title: event.title, period: event.period, event });
  });
  return items;
}

function navigateToNewsItem(item) {
  closeNewsModal();
  elements.search.value = "";
  const groupKey = item.groupName ? `${item.country}|${item.groupName}` : "";
  if (item.country === "japan" && collapsibleJapanGroups.has(item.groupName)) {
    expandedGroups.add(groupKey);
    saveExpandedGroups();
  }
  switchCountry(item.country);
  requestAnimationFrame(() => {
    const target = groupKey
      ? [...document.querySelectorAll(".region-block")].find((section) => section.dataset.groupKey === groupKey)
      : elements.eventBanner;
    if (!target) return;
    const archive = target.closest(".completed-events");
    if (archive) archive.open = true;
    target.scrollIntoView({ behavior: "smooth", block: "start" });
    target.classList.add("news-target");
    setTimeout(() => target.classList.remove("news-target"), 1900);
  });
}

function renderNews() {
  const categories = [
    { key: "active", title: "活動期間", label: "LIVE" },
    { key: "upcoming", title: "活動將近", label: "UPCOMING" },
    { key: "expired", title: "已過期", label: "EXPIRED" }
  ];
  const items = newsItems().map((item) => ({ ...item, status: eventNewsStatus(item.event) }));
  const fragment = document.createDocumentFragment();
  categories.forEach((category) => {
    const categoryItems = items.filter((item) => item.status === category.key).sort((a, b) => {
      const aDate = category.key === "upcoming" ? eventTimeValue(eventStartDate(a.event)) : eventTimeValue(a.event.endDate, true);
      const bDate = category.key === "upcoming" ? eventTimeValue(eventStartDate(b.event)) : eventTimeValue(b.event.endDate, true);
      return category.key === "expired" ? bDate - aDate : aDate - bDate;
    });
    const section = document.createElement("section");
    section.className = "news-group";
    section.innerHTML = `<header><h3>${category.title}</h3><span>${String(categoryItems.length).padStart(2, "0")}</span></header>`;
    const list = document.createElement("div");
    list.className = "news-list";
    if (!categoryItems.length) {
      list.innerHTML = `<p class="news-empty">目前沒有活動</p>`;
    } else {
      categoryItems.forEach((item) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = `news-item ${category.key}`;
        button.innerHTML = `<strong>${item.title}</strong><small>${item.region} · ${item.period}</small><em>${category.label} ↗</em>`;
        button.addEventListener("click", () => navigateToNewsItem(item));
        list.appendChild(button);
      });
    }
    section.appendChild(list);
    fragment.appendChild(section);
  });
  elements.newsSections.replaceChildren(fragment);
}

function openNewsModal() {
  renderNews();
  if (typeof elements.newsModal.showModal === "function") {
    elements.newsModal.showModal();
  } else {
    elements.newsModal.setAttribute("open", "");
  }
}

function closeNewsModal() {
  if (elements.newsModal.open) elements.newsModal.close?.();
  elements.newsModal.removeAttribute("open");
}

function stampItems() {
  const items = [];
  Object.entries(libraries).forEach(([country, groups]) => {
    groups.forEach((group) => {
      const coordinates = (group.coordinates || []).filter((coordinate) =>
        coordinate && typeof coordinate === "object" && coordinate.stamp === true
      );
      if (!coordinates.length) return;
      const event = group.event || (group.endDate ? { endDate: group.endDate } : null);
      const hasSchedule = Boolean(event && (event.startDate || event.endDate || event.startDateTime || event.endDateTime || event.periods?.length));
      const status = hasSchedule ? eventNewsStatus(event) : "permanent";
      items.push({
        country,
        group,
        coordinates,
        status,
        shareId: group.shareId || group.name,
        region: group.region || countryNames[country] || country,
        reward: group.stampReward || group.event?.stampReward || group.event?.detail || group.event?.description || coordinates[0].area || "蓋章活動獎勵"
      });
    });
  });
  return items;
}

function stampStatusMeta(status) {
  return {
    active: { label: "進行中", code: "LIVE" },
    upcoming: { label: "即將開始", code: "UPCOMING" },
    permanent: { label: "常駐", code: "PERMANENT" },
    expired: { label: "已結束", code: "EXPIRED" }
  }[status] || { label: "常駐", code: "PERMANENT" };
}

function closeStampNavigator() {
  if (elements.stampNavigatorModal.open) elements.stampNavigatorModal.close?.();
  elements.stampNavigatorModal.removeAttribute("open");
}

function navigateToStampItem(item) {
  closeStampNavigator();
  elements.search.value = "";
  const groupKey = `${item.country}|${item.group.name}`;
  collapsedEventGroups.delete(groupKey);
  expandedGroups.add(groupKey);
  saveCollapsedEventGroups();
  saveExpandedGroups();
  switchCountry(item.country);
  updateShareUrl(item.country, item.shareId);
  requestAnimationFrame(() => {
    const target = [...elements.library.querySelectorAll(".region-block")]
      .find((section) => section.dataset.groupKey === groupKey);
    if (!target) return;
    const archive = target.closest(".completed-events");
    if (archive) archive.open = true;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    target.scrollIntoView({ behavior: reducedMotion ? "auto" : "smooth", block: "start" });
    target.classList.add("share-target");
    window.setTimeout(() => target.classList.remove("share-target"), 2400);
  });
}

function renderStampNavigator() {
  const items = stampItems();
  const totalCoordinates = items.reduce((total, item) => total + item.coordinates.length, 0);
  elements.stampNavigatorCount.textContent = String(totalCoordinates);
  elements.mobileStampCount.textContent = String(totalCoordinates);
  elements.stampGroupCount.textContent = String(items.length);
  elements.stampCoordinateCount.textContent = String(totalCoordinates);

  const categories = [
    { key: "active", title: "進行中" },
    { key: "upcoming", title: "即將開始" },
    { key: "permanent", title: "常駐活動" },
    { key: "expired", title: "已結束" }
  ];
  const fragment = document.createDocumentFragment();
  categories.forEach((category) => {
    const categoryItems = items.filter((item) => item.status === category.key);
    if (!categoryItems.length) return;
    const section = document.createElement("section");
    section.className = "stamp-navigator-group";
    section.innerHTML = `<header><h3>${category.title}</h3><span>${String(categoryItems.length).padStart(2, "0")}</span></header>`;
    const list = document.createElement("div");
    list.className = "stamp-navigator-list";
    categoryItems.forEach((item) => {
      const meta = stampStatusMeta(item.status);
      const card = document.createElement("article");
      card.className = `stamp-navigator-item ${item.status}`;
      card.innerHTML = `
        <div class="stamp-navigator-item-head">
          <span>${escapeHtml(item.region)}</span>
          <em>${meta.code}</em>
        </div>
        <h4>${escapeHtml(item.group.name)}</h4>
        <p>${escapeHtml(item.reward)}</p>
        <div class="stamp-navigator-item-meta"><span>${meta.label}</span><b>${item.coordinates.length} 處座標</b></div>
        <div class="stamp-navigator-actions">
          <button class="stamp-navigator-go" type="button">前往活動 ↗</button>
          <button class="stamp-navigator-share" type="button" aria-label="分享${escapeHtml(item.group.name)}">分享</button>
        </div>`;
      card.querySelector(".stamp-navigator-go").addEventListener("click", () => navigateToStampItem(item));
      card.querySelector(".stamp-navigator-share").addEventListener("click", () => shareLink(item.country, item.shareId));
      list.appendChild(card);
    });
    section.appendChild(list);
    fragment.appendChild(section);
  });
  elements.stampNavigatorSections.replaceChildren(fragment);
}

function openStampNavigator() {
  renderStampNavigator();
  if (typeof elements.stampNavigatorModal.showModal === "function") elements.stampNavigatorModal.showModal();
  else elements.stampNavigatorModal.setAttribute("open", "");
}

function makeCoordinateButton(coordinate, index, groupEndDate, key, sourceCountry = activeCountry) {
  const value = coordinateValue(coordinate);
  const expired = isExpired(typeof coordinate === "object" ? coordinate.endDate || groupEndDate : groupEndDate);
  const visited = copiedKeys.has(key);
  const raid = typeof coordinate === "object" && coordinate.timezone && activeCountry === "raid" && sourceCountry === "raid";
  const moonlight = typeof coordinate === "object" && coordinate.timezone && coordinate.clockType === "moonlight";
  const sparkle = typeof coordinate === "object" && coordinate.timezone && coordinate.clockType === "sparkle";
  const localClockOnly = typeof coordinate === "object" && coordinate.timezone && coordinate.clockType === "local";
  const venueEvent = typeof coordinate === "object" && coordinate.activityStartDateTime && coordinate.activityEndDateTime;
  const venueEventLive = venueEvent
    && Date.now() >= Date.parse(coordinate.activityStartDateTime)
    && Date.now() <= Date.parse(coordinate.activityEndDateTime);
  const ukGymClosed = activeCountry === "uk" && !ukGymIsOpen();
  const europeGymClosed = activeCountry === "europe" && typeof coordinate === "object" && coordinate.timezone && !europeGymIsOpen(coordinate.timezone);
  const nationalTrustImage = activeCountry === "uk" && typeof coordinate === "object" && /^\d{2}\./.test(coordinate.name)
    ? `assets/pokemon_go_national_trust_2026/${coordinate.name}.jpg`
    : "";
  const coordinateImage = typeof coordinate === "object" ? coordinate.image || nationalTrustImage : "";
  const gymPreview = typeof coordinate === "object" ? coordinate.gymPreview : "";
  const raidTimeState = raid ? raidTimeStatus(coordinate.timezone) : "closed";
  const moonlightTimeState = moonlight && !expired ? moonlightStatus(coordinate.timezone) : "idle";
  const sparkleTimeState = sparkle && !expired ? sparkleStatus(coordinate.timezone) : "idle";
  const button = document.createElement("button");
  button.type = "button";
  button.className = `coordinate-item${typeof coordinate === "object" ? " has-label" : ""}${coordinateImage ? " has-image" : ""}${expired ? " expired" : ""}${visited ? " visited" : ""}${raid ? " raid-card" : ""}${raidTimeState === "peak" ? " raid-active" : ""}${raidTimeState === "open" ? " raid-open" : ""}${moonlight ? " moonlight-card" : ""}${moonlightTimeState === "soon" ? " moonlight-soon" : ""}${moonlightTimeState === "live" ? " moonlight-live" : ""}${sparkle ? " sparkle-card" : ""}${sparkleTimeState === "soon" ? " sparkle-soon" : ""}${sparkleTimeState === "live" ? " sparkle-live" : ""}${localClockOnly ? " local-time-card" : ""}${venueEvent ? " venue-event-card" : ""}${venueEventLive ? " venue-event-live" : venueEvent ? " venue-event-off" : ""}${ukGymClosed ? " uk-gym-closed" : ""}${europeGymClosed ? " europe-gym-closed" : ""}`;
  if (ukGymClosed) button.title = "英國道館目前關閉｜台灣時間每日 17:00 開放、隔日 01:00 關閉";
  if (europeGymClosed) button.title = "活動道館目前關閉｜當地時間每日 10:00 開放、17:00 關閉";
  if (raid) {
    button.dataset.raidStart = coordinate.start;
    button.dataset.raidEnd = coordinate.end;
    button.dataset.timezone = coordinate.timezone;
  }
  if (moonlight) {
    button.dataset.timezone = coordinate.timezone;
    button.style.setProperty("--region-accent", coordinate.accent || "#8fa4ff");
  }
  if (sparkle) {
    button.dataset.timezone = coordinate.timezone;
    button.style.setProperty("--region-accent", coordinate.accent || "#ffb23e");
  }
  if (localClockOnly) button.dataset.timezone = coordinate.timezone;
  if (venueEvent) {
    button.dataset.activityStart = coordinate.activityStartDateTime;
    button.dataset.activityEnd = coordinate.activityEndDateTime;
    button.title = venueEventLive ? "Pokémon Night Out 活動進行中" : "Pokémon Night Out 目前尚未開始或已結束";
  }
  const label = typeof coordinate === "object"
    ? `<span class="coordinate-label"><b>${gymPreview ? '<span class="gym-density-icon" title="道館密集示意圖" aria-label="道館密集示意圖">🏟️</span> ' : ""}${coordinate.name}${raid ? ` <span class="raid-countdown">(${raidCountdown(coordinate.timezone)})</span>` : ""}</b><small>${coordinate.area}</small>${raid || moonlight || sparkle || localClockOnly ? `<small class="local-clock">◷ 當地 ${localTime(coordinate.timezone)}</small>` : ""}</span>`
    : "";
  const status = expired ? `<em class="expired-label">EXPIRED</em>` : "";
  const copiedStatus = `<em class="copied-label">✓ 已複製</em>`;
  const raidStatus = raid ? `<em class="raid-live-label">${raidTimeState === "peak" ? "RAID TIME" : "ACTIVE HOURS"}</em>` : "";
  const moonlightStatusLabel = moonlight ? `<em class="moonlight-status">${moonlightTimeState === "live" ? "EVENT LIVE" : moonlightTimeState === "soon" ? "STARTING SOON" : "LOCAL TIME"}</em>` : "";
  const sparkleStatusLabel = sparkle ? `<em class="sparkle-status">${sparkleTimeState === "live" ? "EVENT LIVE" : sparkleTimeState === "soon" ? "STARTING SOON" : "LOCAL TIME"}</em>` : "";
  const venueEventStatusLabel = venueEvent ? `<em class="venue-event-status">${venueEventLive ? "進行中" : "OFF"}</em>` : "";
  const coordinatePreview = coordinateImage
    ? `<img class="coordinate-thumb" src="${coordinateImage}" alt="${coordinate.name} 背景圖片" loading="lazy" title="點擊放大圖片">`
    : "";
  button.innerHTML = `<span>${String(index + 1).padStart(2, "0")}</span>${label}<strong>${value}</strong>${coordinatePreview}${status}${copiedStatus}${raidStatus}${moonlightStatusLabel}${sparkleStatusLabel}${venueEventStatusLabel}<i>⧉</i>`;
  button.setAttribute("aria-label", `複製${typeof coordinate === "object" ? ` ${coordinate.name}` : ""}座標 ${value}`);
  if (gymPreview) {
    const icon = button.querySelector(".gym-density-icon");
    const preview = document.createElement("img");
    preview.className = "gym-density-preview";
    preview.src = gymPreview;
    preview.alt = `${coordinate.name} 道館密集示意圖`;
    preview.hidden = true;
    button.append(preview);
    icon.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;
      preview.hidden = false;
      button.classList.add("gym-density-preview-open");
    });
    icon.addEventListener("pointerleave", () => {
      preview.hidden = true;
      button.classList.remove("gym-density-preview-open");
    });
    button.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && event.shiftKey) {
        event.preventDefault();
        openImageModal(gymPreview, preview.alt, `${coordinate.name} · 道館密集示意圖`);
      }
    });
  }
  button.addEventListener("click", async (event) => {
    if (gymPreview && event.target.closest(".gym-density-icon")) {
      openImageModal(gymPreview, `${coordinate.name} 道館密集示意圖`, `${coordinate.name} · 道館密集示意圖`);
      return;
    }
    if (coordinateImage && event.target.closest(".coordinate-thumb")) {
      openImageModal(coordinateImage, `${coordinate.name} 背景圖片`, `${coordinate.name} · ${coordinate.area}`);
      return;
    }
    const alreadyVisited = copiedKeys.has(key);
    const removingRecord = alreadyVisited && pendingRemovalKey === key;
    if (expired) {
      button.classList.add("selected");
      setTimeout(() => button.classList.remove("selected"), 1200);
    }
    const label = typeof coordinate === "object" ? coordinate.name : value;
    await copyText(value, label);
    if (alreadyVisited && !removingRecord) {
      armRemovalConfirmation(key, button, label);
      return;
    }
    cancelRemovalConfirmation();
    if (removingRecord) {
      copiedKeys.delete(key);
    } else {
      copiedKeys.add(key);
    }
    saveCopiedKeys();
    button.classList.toggle("visited", !removingRecord);
    updateCopiedCounter();
    if (activeCountry === "copied" && removingRecord) render();
    if (removingRecord) offerUndo(key, label);
  });
  return button;
}

let activeFriendQrCode = "";

function closeFriendQrModal() {
  elements.friendQrModal.close();
  activeFriendQrCode = "";
}

function openFriendQr(friend) {
  const code = normalizedTrainerCode(friend.trainerCode);
  if (code.length !== 12) return;
  activeFriendQrCode = code;
  elements.friendQrTitle.textContent = `${friend.nickname} · 好友 QR Code`;
  elements.friendQrCode.textContent = formattedTrainerCode(code);
  const context = elements.friendQrCanvas.getContext("2d");
  context.clearRect(0, 0, elements.friendQrCanvas.width, elements.friendQrCanvas.height);
  if (typeof QRious === "undefined") {
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, elements.friendQrCanvas.width, elements.friendQrCanvas.height);
    context.fillStyle = "#111111";
    context.font = "700 14px sans-serif";
    context.textAlign = "center";
    context.fillText("QR CODE LOAD ERROR", 128, 128);
  } else {
    new QRious({
      element: elements.friendQrCanvas,
      value: code,
      size: 256,
      level: "M",
      padding: 16,
      foreground: "#061013",
      background: "#ffffff"
    });
  }
  elements.friendQrModal.showModal();
}

function renderFriends(query) {
  const matches = friendDirectory.filter((friend) => {
    const searchable = [
      friend.nickname,
      friend.trainerCode,
      formattedTrainerCode(friend.trainerCode),
      ...(friend.locations || []).flatMap((location) => [location.name, location.value])
    ].join(" ").toLowerCase();
    return searchable.includes(query);
  });
  const directory = document.createElement("div");
  directory.className = "friend-directory";
  const friendCoordinates = [];
  const friendCoordinateKeys = [];

  matches.forEach((friend, friendIndex) => {
    const code = normalizedTrainerCode(friend.trainerCode);
    const hasCode = code.length === 12;
    const card = document.createElement("article");
    card.className = `friend-card${hasCode ? "" : " missing-code"}`;
    card.innerHTML = `
      <header class="friend-card-head">
        <div><span>${String(friendIndex + 1).padStart(2, "0")} / TRAINER</span><h3>${escapeHtml(friend.nickname)}</h3></div>
        <b class="friend-code-status">${hasCode ? "CODE READY" : "CODE PENDING"}</b>
      </header>
      <section class="friend-code-block">
        <span>TRAINER CODE / 訓練家編號</span>
        <strong class="friend-code${hasCode ? "" : " missing"}">${escapeHtml(formattedTrainerCode(code))}</strong>
        <div class="friend-actions">
          <button class="friend-copy-code" type="button"${hasCode ? "" : " disabled"}>複製編號 <b>⧉</b></button>
          <button class="friend-show-qr" type="button"${hasCode ? "" : " disabled"}>顯示 QR CODE <b>▦</b></button>
        </div>
      </section>
      <section class="friend-location-list">
        <span>REGULAR LOCATIONS / 常用地點</span>
        ${(friend.locations || []).length ? friend.locations.map((location) => `
          <article class="friend-location">
            <div><b>${escapeHtml(location.name)}</b><code>${escapeHtml(location.value)}</code></div>
            <button class="friend-location-copy" type="button" data-coordinate="${escapeHtml(location.value)}" data-label="${escapeHtml(`${friend.nickname} · ${location.name}`)}">複製座標</button>
          </article>`).join("") : '<p class="friend-location-empty">尚未提供常用座標</p>'}
      </section>`;
    card.querySelector(".friend-copy-code")?.addEventListener("click", () => copyText(code, `${friend.nickname} · 好友編號`));
    card.querySelector(".friend-show-qr")?.addEventListener("click", () => openFriendQr(friend));
    card.querySelectorAll(".friend-location-copy").forEach((button) => {
      button.addEventListener("click", () => copyText(button.dataset.coordinate, button.dataset.label));
    });
    (friend.locations || []).forEach((location) => {
      friendCoordinates.push({ name: `${friend.nickname} · ${location.name}`, value: location.value });
      friendCoordinateKeys.push(`friends|${friend.nickname}|${location.name}|${location.value}`);
    });
    directory.appendChild(card);
  });

  elements.library.replaceChildren(directory);
  visibleCoordinates = friendCoordinates;
  visibleCoordinateKeys = friendCoordinateKeys;
  elements.resultCount.textContent = friendCoordinates.length;
  elements.visibleCount.textContent = String(matches.length).padStart(3, "0");
  elements.groupCount.textContent = matches.length;
  elements.countryLabel.textContent = countryNames.friends;
  elements.empty.hidden = matches.length > 0;
  elements.emptyTitle.textContent = "找不到符合的好友";
  elements.emptyDescription.textContent = "請改用暱稱、訓練家編號、地點或座標搜尋。";
  elements.copyAll.disabled = friendCoordinates.length === 0;
  elements.shareView.hidden = true;
  elements.eventBanner.hidden = true;
  updateCopiedCounter();
  updateFavoriteCounter();
}

function render() {
  document.querySelector("#monthly-highlights-open").hidden = activeCountry !== "events";
  elements.copyAll.firstChild.textContent = activeCountry === "raid" ? "複製團戰座標 " : "COPY ALL ";
  const query = elements.search.value.trim().toLowerCase();
  if (activeCountry === "friends") {
    renderFriends(query);
    return;
  }
  const fragment = document.createDocumentFragment();
  visibleCoordinates = [];
  visibleCoordinateKeys = [];
  let visibleGroups = 0;

  const activeGroups = activeCountry === "favorites"
    ? favoriteGroups()
    : activeCountry === "copied"
      ? copiedGroups()
      : [...libraries[activeCountry]];
  const raidHotspots = Object.entries(raidHotspotYears).map(([country, label]) => {
    const details = document.createElement("details");
    details.className = "completed-events other-events raid-hotspot-section";
    details.dataset.shareId = country;
    return {country, label, details, coordinates: []};
  });
  if (activeCountry === "raid") {
    raidHotspots.forEach(({country}) => activeGroups.push(...libraries[country].map((group) => ({...group, _sourceCountry:country}))));
  }
  if (activeCountry === "us") {
    activeGroups.sort((a, b) => {
      const aExpired = a.event && eventNewsStatus(a.event) === "expired";
      const bExpired = b.event && eventNewsStatus(b.event) === "expired";
      if (aExpired !== bExpired) return aExpired ? 1 : -1;
      const aEnd = eventTimeValue(a.event?.endDate, true);
      const bEnd = eventTimeValue(b.event?.endDate, true);
      if (!Number.isFinite(aEnd) || !Number.isFinite(bEnd)) return 0;
      return aExpired ? bEnd - aEnd : aEnd - bEnd;
    });
  }
  if (activeCountry === "pokexciting") {
    activeGroups.sort((a, b) => {
      const aEnd = eventTimeValue(a.event?.activityEndDate, true);
      const bEnd = eventTimeValue(b.event?.activityEndDate, true);
      const aExpired = Number.isFinite(aEnd) && Date.now() > aEnd;
      const bExpired = Number.isFinite(bEnd) && Date.now() > bEnd;
      if (aExpired !== bExpired) return aExpired ? 1 : -1;
      return 0;
    });
  }
  if (activeCountry === "events") {
    activeGroups.sort((a, b) => {
      const aEvent = a.event || {};
      const bEvent = b.event || {};
      const aExpired = eventNewsStatus(aEvent) === "expired";
      const bExpired = eventNewsStatus(bEvent) === "expired";
      if (aExpired !== bExpired) return aExpired ? 1 : -1;
      const aTime = eventTimeValue(eventStartDate(aEvent));
      const bTime = eventTimeValue(eventStartDate(bEvent));
      return aExpired ? bTime - aTime : aTime - bTime;
    });
  }
  const completedEventContent = document.createElement("div");
  completedEventContent.className = "completed-event-content";
  let completedEventCount = 0;
  const otherEventContent = document.createElement("div");
  otherEventContent.className = "completed-event-content";
  activeGroups.forEach((group) => {
    const sourceCountry = group._sourceCountry || activeCountry;
    const hotspot = activeCountry === "raid" && raidHotspots.find(({country}) => country === sourceCountry);
    const groupMatches = `${group.region} ${group.name} ${hotspot ? hotspot.label : ""}`.toLowerCase().includes(query);
    const matches = (group.coordinates || []).filter((coordinate) => {
      const searchable = typeof coordinate === "string"
        ? coordinate
        : `${coordinate.name} ${coordinate.area} ${coordinate.value}`;
      return groupMatches || searchable.toLowerCase().includes(query);
    });
    if (!matches.length && (!group.event || (query && !groupMatches))) return;

    visibleGroups += 1;
    (hotspot ? hotspot.coordinates : visibleCoordinates).push(...matches);
    const matchKeys = matches.map((coordinate) =>
      typeof coordinate === "object" && coordinate._copiedKey
        ? coordinate._copiedKey
        : coordinateKey(sourceCountry, group.name, coordinate)
    );
    if (!hotspot) visibleCoordinateKeys.push(...matchKeys);
    const section = document.createElement("section");
    section.className = "region-block";
    const groupShareId = group.shareId || group.name;
    section.dataset.shareId = groupShareId;
    const expiredUsGroup = activeCountry === "us" && group.event && eventNewsStatus(group.event) === "expired";
    const expiredFavoriteGroup = activeCountry === "favorites" && group.event && eventNewsStatus(group.event) === "expired";
    const legacyCollapsible = (activeCountry === "japan" && collapsibleJapanGroups.has(group.name)) || expiredUsGroup;
    const eventCollapsible = Boolean(group.event);
    const collapsible = legacyCollapsible || eventCollapsible;
    const groupStateKey = `${sourceCountry}|${group.name}`;
    section.dataset.groupKey = groupStateKey;
    const expanded = pendingSharedGroup === groupShareId
      || (eventCollapsible ? !collapsedEventGroups.has(groupStateKey) : !legacyCollapsible || expandedGroups.has(groupStateKey));
    section.classList.toggle("is-expired", Boolean(expiredUsGroup || expiredFavoriteGroup));
    section.classList.toggle("is-collapsed", collapsible && !expanded);
    const region = group.region && group.region !== group.name ? `<span>${group.region}</span>` : "";
    const groupSource = group.sourceUrl
      ? `<a class="group-source" href="${group.sourceUrl}" target="_blank" rel="noopener noreferrer">${group.sourceLabel || "資料來源"} ↗</a>`
      : "";
    const collapseTargetLabel = eventCollapsible ? `${group.name}活動區塊` : `${group.name}座標`;
    const collapseControl = collapsible
      ? `<button class="group-collapse" type="button" aria-expanded="${expanded}" aria-label="${expanded ? "收合" : "展開"}${escapeHtml(collapseTargetLabel)}"><span aria-hidden="true">${expanded ? "−" : "＋"}</span></button>`
      : "";
    const groupStamp = (group.coordinates || []).some((coordinate) => coordinate && typeof coordinate === "object" && coordinate.stamp === true)
      ? `<span class="group-stamp" aria-hidden="true">蓋</span>`
      : "";
    const groupFavoriteKey = group._favoriteKey || favoriteEventKey(sourceCountry, group);
    const isFavorite = group.event && favoriteEventKeys.has(groupFavoriteKey);
    const favoriteControl = group.event
      ? `<button class="group-favorite${isFavorite ? " is-favorite" : ""}" type="button" aria-label="${isFavorite ? `取消收藏${escapeHtml(group.name)}，需連續點擊兩次` : `將${escapeHtml(group.name)}加入我的最愛`}" title="${isFavorite ? "取消收藏（需連續點擊兩次）" : "加入我的最愛"}"><span aria-hidden="true">${isFavorite ? "★" : "☆"}</span></button>`
      : "";
    const shareControl = activeCountry === "copied"
      ? ""
      : `<button class="group-share" type="button" aria-label="分享${escapeHtml(group.name)}區塊" title="分享此區塊"><span aria-hidden="true">↗</span></button>`;
    const completedEvent = activeCountry === "events" && eventNewsStatus(group.event) === "expired";
    const otherEvent = activeCountry === "events" && !completedEvent && isOtherEvent(group);
    const otherControl = activeCountry === "events" && group.event && !completedEvent
      ? `<button class="other-event-toggle group-move-event" type="button">${otherEvent ? "移回活動行程" : "移至其他活動"}</button>` : "";
    const ukResultIndex = activeCountry === "uk" ? libraries.uk.indexOf(group) : -1;
    const ukResultOffset = ukResultIndex < 0 ? 0 : libraries.uk.slice(0, ukResultIndex)
      .reduce((count, entry) => count + entry.coordinates.length, 0);
    const resultGroups = ukResultIndex < 0 ? group.event?.resultGroups : [{
      mode: "raid",
      label: "團體戰 · 依英國座標順序",
      targets: group.coordinates.map((_, index) => `英國No.${String(ukResultOffset + index + 1).padStart(2, "0")}`)
    }];
    const resultControl = resultGroups?.length
      ? `<button class="other-event-toggle group-record-result" type="button" aria-haspopup="dialog">${group.event && eventNewsStatus(group.event) === "expired" ? "補記戰果" : "記錄戰果"}</button>` : "";
    const dexControl = group.event?.dexGroups?.length
      ? '<button class="other-event-toggle group-copy-dex" type="button" aria-haspopup="dialog">複製編號</button>' : "";
    const hasGroupImage = group.referenceImage || group.event?.images?.some((image) => image.src)
      || group.event?.image || (group.coordinates || []).some((coordinate) => coordinate?.image);
    const imageHint = activeCountry === "japan" && hasGroupImage
      ? ' <span role="img" aria-label="有圖片" title="有圖片">🖼️</span>' : "";
    section.innerHTML = `<header>${region}${groupStamp}<h3>${group.name}${imageHint}</h3>${collapseControl}${favoriteControl}${shareControl}${dexControl}${resultControl}${otherControl}${groupSource}<b>${matches.length.toString().padStart(2, "0")}</b></header>`;
    section.querySelector(".group-copy-dex")?.addEventListener("click", () => openEventDexPicker(group));
    section.querySelector(".group-record-result")?.addEventListener("click", () => openEventResultPicker({name: group.name, event: {resultGroups}}));
    section.querySelector(".group-move-event")?.addEventListener("click", () => {
      if (otherEvent) otherEventIds.delete(groupShareId);
      else otherEventIds.add(groupShareId);
      try { localStorage.setItem(otherEventStorageKey, JSON.stringify([...otherEventIds])); } catch {}
      render();
      renderNowMode();
      const updated = [...elements.library.querySelectorAll(".region-block")].find((item) => item.dataset.shareId === groupShareId);
      if (otherEvent) updated?.querySelector(".group-move-event")?.focus();
      else elements.library.querySelector(".other-events > summary")?.focus();
    });
    section.querySelector(".group-favorite")?.addEventListener("click", (event) => {
      toggleFavoriteEvent(groupFavoriteKey, event.currentTarget, group.name);
    });
    section.querySelector(".group-share")?.addEventListener("click", () => shareLink(sourceCountry, groupShareId));
    section.querySelector(".group-collapse")?.addEventListener("click", () => {
      if (eventCollapsible) {
        if (collapsedEventGroups.has(groupStateKey)) {
          collapsedEventGroups.delete(groupStateKey);
        } else {
          collapsedEventGroups.add(groupStateKey);
        }
        saveCollapsedEventGroups();
        render();
        return;
      }
      if (expandedGroups.has(groupStateKey)) {
        expandedGroups.delete(groupStateKey);
      } else {
        expandedGroups.add(groupStateKey);
      }
      saveExpandedGroups();
      render();
    });
    if (group.event) {
      const eventInfo = document.createElement("div");
      eventInfo.className = "event-info";
      const detailLabel = group.event.detailLabel || "一星團體戰";
      const detail = group.event.detail || group.event.raid || "";
      const raidLightRanges = activeCountry === "raid" && sourceCountry === "raid" ? describeRaidLightTimes(raidLightTimes) : null;
      const bulletList = raidLightRanges
        ? `<ul><li>黃色 RAID TIME：${raidLightRanges.peak}（優先於綠色）</li><li>綠色 ACTIVE HOURS：${raidLightRanges.open}</li><li>一般暗色：${raidLightRanges.closed}</li><li>倒數數值：09:00～21:29 依距離 21:30 的剩餘時間顯示，其餘時段顯示（0）。</li></ul><button class="monthly-highlights-open raid-light-open" type="button" aria-haspopup="dialog">燈號時段設定</button>`
        : group.event.bullets?.length
        ? `<ul>${group.event.bullets.map((item) => `<li>${item}</li>`).join("")}</ul>`
        : detail;
      const notice = group.event.notice
        ? `<p class="event-notice"><b>NOTICE</b>${group.event.notice}</p>`
        : "";
      const eventSources = group.event.sources || (group.event.sourceUrl
        ? [{ url: group.event.sourceUrl, label: group.event.sourceLabel || "查看文獻來源" }]
        : []);
      const sourceLinks = eventSources.map((source) =>
        `<a class="event-source" href="${source.url}" target="_blank" rel="noopener noreferrer">${source.label} <span>↗</span></a>`
      ).join("");
      const sourceLink = sourceLinks ? `<div class="event-source-list">${sourceLinks}</div>` : "";
      const redeemBlock = group.event.redeemCode
        ? `<section class="event-redeem">
            <div><span>${group.event.redeemLabel || "REDEEM CODE"}</span><strong>${group.event.redeemCode}</strong><small>${group.event.redeemReward || ""} · ${group.event.redeemDeadline || ""}</small></div>
            <button class="event-redeem-copy" type="button">複製序號 <b>⧉</b></button>
            ${group.event.redeemUrl ? `<a href="${group.event.redeemUrl}" target="_blank" rel="noopener noreferrer">前往 Web Store <b>↗</b></a>` : ""}
          </section>`
        : "";
      const periodInfo = group.event.period
        ? `<div class="event-period"><span>${group.event.periodLabel || "EVENT PERIOD / 台灣時間"}</span><strong>${group.event.period}</strong></div>`
        : "";
      const stampPeriodInfo = group.event.stampPeriod
        ? `<div class="event-stamp-period"><span>STAMP RALLY / 蓋章活動期間</span><strong>${group.event.stampPeriod}</strong></div>`
        : "";
      const eventImages = group.event.images || (group.event.image ? [{
        src: group.event.image,
        alt: group.event.imageAlt,
        caption: group.event.imageCaption
      }] : []);
      const eventImage = eventImages.length
        ? `<div class="event-image-gallery">${eventImages.map((image, index) => `
            <button class="event-image-trigger${image.wide ? " wide" : ""}" type="button" data-image-index="${index}" aria-label="放大查看 ${image.alt}">
              <img src="${image.src}" alt="${image.alt}" loading="lazy">
              <span>點擊放大 <b>↗</b></span>
            </button>`).join("")}</div>`
        : "";
      eventInfo.innerHTML = `
        ${periodInfo}
        ${stampPeriodInfo}
        <p>${group.event.description}</p>
        <div class="raid-note"><b>★ ${detailLabel}</b>${bulletList}</div>
        ${notice}
        ${redeemBlock}
        ${sourceLink}
        ${eventImage}`;
      eventInfo.querySelector(".raid-light-open")?.addEventListener("click", openRaidLightSettings);
      eventInfo.querySelector(".event-redeem-copy")?.addEventListener("click", () => {
        copyText(group.event.redeemCode, group.event.redeemLabel || "活動兌換序號");
      });
      eventInfo.querySelectorAll(".event-image-trigger").forEach((trigger) => trigger.addEventListener("click", () => {
        const image = eventImages[Number(trigger.dataset.imageIndex)];
        openImageModal(image.src, image.alt, image.caption);
      }));
      eventInfo.hidden = collapsible && !expanded;
      section.appendChild(eventInfo);
    }
    if (group.referenceImage && expanded) {
      const gallery = document.createElement("div");
      gallery.className = "event-image-gallery";
      const button = document.createElement("button");
      button.type = "button";
      button.className = "event-image-trigger";
      const image = document.createElement("img");
      image.src = group.referenceImage;
      image.alt = `${group.name}參考圖`;
      image.loading = "lazy";
      const label = document.createElement("span");
      label.textContent = "點擊放大參考圖";
      button.append(image, label);
      button.addEventListener("click", () => openImageModal(group.referenceImage, image.alt, image.alt));
      gallery.append(button);
      section.append(gallery);
    }
    if (matches.length) {
      const grid = document.createElement("div");
      grid.className = "coordinate-grid";
      const groupEndDate = group.event?.endDate || group.endDate || eventSource[sourceCountry]?.endDate;
      grid.replaceChildren(...matches.map((coordinate, index) =>
        makeCoordinateButton(coordinate, index, groupEndDate, matchKeys[index], sourceCountry)
      ));
      grid.hidden = collapsible && !expanded;
      section.appendChild(grid);
    }
    if (completedEvent) {
      section.classList.add("completed-event");
      completedEventContent.appendChild(section);
      completedEventCount += 1;
    } else if (hotspot) {
      hotspot.details.appendChild(section);
    } else if (otherEvent) {
      otherEventContent.appendChild(section);
    } else {
      fragment.appendChild(section);
    }
  });

  if (activeCountry === "events") {
    const otherEvents = document.createElement("details");
    otherEvents.className = "completed-events other-events";
    otherEvents.open = elements.library.querySelector(".other-events")?.open ?? false;
    const otherCount = otherEventContent.childElementCount;
    otherEvents.innerHTML = `<summary><span>OTHER EVENTS</span><strong>其他活動</strong><b>${String(otherCount).padStart(2, "0")}</b></summary>`;
    if (!otherCount) otherEventContent.innerHTML = '<p class="completed-events-empty">目前沒有其他活動</p>';
    otherEvents.appendChild(otherEventContent);
    fragment.appendChild(otherEvents);
    const completedEvents = document.createElement("details");
    completedEvents.className = "completed-events";
    completedEvents.innerHTML = `<summary><span>EVENT ARCHIVE</span><strong>活動結束</strong><b>${String(completedEventCount).padStart(2, "0")}</b></summary>`;
    if (completedEventCount) {
      completedEvents.appendChild(completedEventContent);
    } else {
      completedEventContent.innerHTML = `<p class="completed-events-empty">目前沒有已結束的活動</p>`;
      completedEvents.appendChild(completedEventContent);
    }
    fragment.appendChild(completedEvents);
  }

  if (activeCountry === "raid") {
    for (const {country, label, details, coordinates} of raidHotspots) {
      if (query && !coordinates.length && !details.childElementCount) continue;
      const summary = document.createElement("summary");
      summary.innerHTML = `<strong>${label}</strong><b>${coordinates.length}</b>`;
      details.open = Boolean(query || raidHotspotOpen.has(country));
      summary.addEventListener("click", (event) => {
        event.preventDefault();
        details.open = !details.open;
        if (query) return;
        if (details.open) raidHotspotOpen.add(country);
        else raidHotspotOpen.delete(country);
        try { localStorage.setItem(raidHotspotOpenKey, JSON.stringify([...raidHotspotOpen])); } catch {}
      });
      details.prepend(summary);
      fragment.appendChild(details);
    }
  }
  elements.library.replaceChildren(fragment);
  const totalVisible = visibleCoordinates.length + raidHotspots.reduce((sum, section) => sum + section.coordinates.length, 0);
  elements.resultCount.textContent = totalVisible;
  elements.visibleCount.textContent = String(totalVisible).padStart(3, "0");
  elements.groupCount.textContent = visibleGroups;
  elements.countryLabel.textContent = countryNames[activeCountry];
  elements.empty.hidden = visibleGroups > 0;
  elements.emptyTitle.textContent = activeCountry === "favorites" && favoriteEventKeys.size === 0
    ? "尚未收藏任何活動"
    : activeCountry === "copied" && copiedKeys.size === 0
      ? "尚未複製任何座標"
      : "找不到符合的座標";
  elements.emptyDescription.textContent = activeCountry === "favorites" && favoriteEventKeys.size === 0
    ? "到活動區塊點擊星星，完整活動就會收藏在這裡。"
    : activeCountry === "copied" && copiedKeys.size === 0
      ? "回到其他頁籤點擊座標，紀錄就會出現在這裡。"
      : "請更換搜尋條件。";
  elements.copyAll.disabled = visibleCoordinates.length === 0;
  elements.shareView.hidden = ["favorites", "copied", "friends"].includes(activeCountry);
  updateCopiedCounter();
  updateFavoriteCounter();

  const countryEvent = eventSource[activeCountry];
  elements.eventBanner.hidden = !countryEvent;
  if (countryEvent) {
    elements.eventLabel.textContent = countryEvent.label;
    elements.eventTitle.textContent = countryEvent.title;
    elements.eventPeriod.textContent = countryEvent.period;
    elements.eventDescription.textContent = countryEvent.description;
    elements.eventSourceLink.hidden = !countryEvent.sourceUrl;
    if (countryEvent.sourceUrl) {
      elements.eventSourceLink.href = countryEvent.sourceUrl;
      elements.eventSourceLink.firstChild.textContent = `${countryEvent.sourceLabel || "官網來源"} `;
    }
  }
  updateRaidClocks();
  if (pendingSharedGroup) {
    const sharedGroup = pendingSharedGroup;
    pendingSharedGroup = "";
    focusSharedGroup(sharedGroup);
  }
}

function updateRaidClocks() {
  document.querySelectorAll(".venue-event-card").forEach((card) => {
    const live = Date.now() >= Date.parse(card.dataset.activityStart)
      && Date.now() <= Date.parse(card.dataset.activityEnd);
    card.classList.toggle("venue-event-live", live);
    card.classList.toggle("venue-event-off", !live);
    card.title = live ? "Pokémon Night Out 活動進行中" : "Pokémon Night Out 目前尚未開始或已結束";
    const status = card.querySelector(".venue-event-status");
    if (status) status.textContent = live ? "進行中" : "OFF";
  });
  document.querySelectorAll(".raid-card").forEach((card) => {
    const timeState = raidTimeStatus(card.dataset.timezone);
    card.classList.toggle("raid-active", timeState === "peak");
    card.classList.toggle("raid-open", timeState === "open");
    const liveLabel = card.querySelector(".raid-live-label");
    if (liveLabel) liveLabel.textContent = timeState === "peak" ? "RAID TIME" : "ACTIVE HOURS";
    const countdown = card.querySelector(".raid-countdown");
    if (countdown) countdown.textContent = `(${raidCountdown(card.dataset.timezone)})`;
    const clock = card.querySelector(".local-clock");
    if (clock) clock.textContent = `◷ 當地 ${localTime(card.dataset.timezone)}`;
  });
  document.querySelectorAll(".moonlight-card").forEach((card) => {
    if (card.classList.contains("expired")) {
      card.classList.remove("moonlight-soon", "moonlight-live");
      return;
    }
    const timeState = moonlightStatus(card.dataset.timezone);
    card.classList.toggle("moonlight-soon", timeState === "soon");
    card.classList.toggle("moonlight-live", timeState === "live");
    const status = card.querySelector(".moonlight-status");
    if (status) status.textContent = timeState === "live" ? "EVENT LIVE" : timeState === "soon" ? "STARTING SOON" : "LOCAL TIME";
    const clock = card.querySelector(".local-clock");
    if (clock) clock.textContent = `◷ 當地 ${localTime(card.dataset.timezone)}`;
  });
  document.querySelectorAll(".sparkle-card").forEach((card) => {
    if (card.classList.contains("expired")) {
      card.classList.remove("sparkle-soon", "sparkle-live");
      return;
    }
    const timeState = sparkleStatus(card.dataset.timezone);
    card.classList.toggle("sparkle-soon", timeState === "soon");
    card.classList.toggle("sparkle-live", timeState === "live");
    const status = card.querySelector(".sparkle-status");
    if (status) status.textContent = timeState === "live" ? "EVENT LIVE" : timeState === "soon" ? "STARTING SOON" : "LOCAL TIME";
    const clock = card.querySelector(".local-clock");
    if (clock) clock.textContent = `◷ 當地 ${localTime(card.dataset.timezone)}`;
  });
  document.querySelectorAll(".local-time-card").forEach((card) => {
    const clock = card.querySelector(".local-clock");
    if (clock) clock.textContent = `◷ 當地 ${localTime(card.dataset.timezone)}`;
  });
  if (activeCountry === "uk") {
    const closed = !ukGymIsOpen();
    document.querySelectorAll(".coordinate-item").forEach((card) => {
      card.classList.toggle("uk-gym-closed", closed);
      if (closed) {
        card.title = "英國道館目前關閉｜台灣時間每日 17:00 開放、隔日 01:00 關閉";
      } else {
        card.removeAttribute("title");
      }
    });
  }
  if (activeCountry === "europe") {
    document.querySelectorAll(".coordinate-item[data-timezone]").forEach((card) => {
      const closed = !europeGymIsOpen(card.dataset.timezone);
      card.classList.toggle("europe-gym-closed", closed);
      if (closed) {
        card.title = "活動道館目前關閉｜當地時間每日 10:00 開放、17:00 關閉";
      } else {
        card.removeAttribute("title");
      }
    });
  }
}

function switchCountry(country, options = {}) {
  if (raidHotspotYears[country]) {
    if (!pendingSharedGroup) pendingSharedGroup = country;
    country = "raid";
  }
  activeCountry = country;
  const koreaActive = libraries.korea.some((group) => group.event && eventNewsStatus(group.event) === "active");
  try {
    localStorage.setItem(activeTabStorageKey, country);
  } catch {
    // 無法使用儲存空間時，仍保留本次瀏覽期間的頁籤狀態。
  }
  elements.tabs.forEach((tab) => {
    const active = tab.dataset.country === country;
    if (tab.dataset.country === "korea") tab.classList.toggle("has-live-event", koreaActive);
    tab.classList.toggle("active", active);
    tab.setAttribute("aria-selected", String(active));
  });
  if (options.updateUrl !== false) updateShareUrl(country);
  render();
}

function handleFriendsTabClick() {
  if (friendsUnlocked) {
    switchCountry("friends");
    return;
  }
  clearTimeout(friendUnlockTimer);
  friendUnlockClicks += 1;

  if (friendUnlockClicks >= 3) {
    friendsUnlocked = true;
    friendUnlockClicks = 0;
    try {
      localStorage.setItem(friendsUnlockedStorageKey, "1");
    } catch {
      // 無法寫入儲存空間時，只在本次頁面開啟期間維持解鎖。
    }
    switchCountry("friends");
    return;
  }

  friendUnlockTimer = setTimeout(() => {
    friendUnlockClicks = 0;
  }, 1800);
}

function parseCoordinate(input) {
  const normalized = input.replace(/[，、]/g, ",").replace(/[−–—]/g, "-").trim();
  const mapMatch = normalized.match(/@([+-]?\d+(?:\.\d+)?),([+-]?\d+(?:\.\d+)?)/);
  const values = mapMatch
    ? [Number(mapMatch[1]), Number(mapMatch[2])]
    : [...normalized.matchAll(/[+-]?\d+(?:\.\d+)?/g)].map((match) => Number(match[0]));
  if (values.length < 2) return null;
  let [lat, lng] = values;
  const upper = normalized.toUpperCase();
  if ((normalized.includes("南") || /\bS\b/.test(upper)) && lat > 0) lat *= -1;
  if ((normalized.includes("西") || /\bW\b/.test(upper)) && lng > 0) lng *= -1;
  if (Math.abs(lat) > 90 || Math.abs(lng) > 180) return null;
  return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
}

function updateBackToTopVisibility() {
  elements.backToTop.classList.toggle("visible", window.scrollY > 500);
}

function updateMobileToolsBadge(date = new Date()) {
  const activeTools = Number(sparkleAlertIsAvailable(date) && sparkleAlertEnabled) + Number(gymCounterGrandTotal() > 0);
  elements.mobileToolsBadge.textContent = String(activeTools);
  elements.mobileToolsBadge.hidden = activeTools === 0;
}

function openMobileTools() {
  clearTimeout(mobileToolsCloseTimer);
  elements.mobileTools.hidden = false;
  elements.mobileToolsOpen.setAttribute("aria-expanded", "true");
  document.body.classList.add("mobile-tools-open");
  requestAnimationFrame(() => {
    elements.mobileTools.classList.add("is-open");
    elements.mobileTools.querySelector(".mobile-tools-close")?.focus();
  });
}

function closeMobileTools({ restoreFocus = true, immediate = false } = {}) {
  if (elements.mobileTools.hidden) return;
  clearTimeout(mobileToolsCloseTimer);
  elements.mobileTools.classList.remove("is-open");
  elements.mobileToolsOpen.setAttribute("aria-expanded", "false");
  document.body.classList.remove("mobile-tools-open");
  const finish = () => {
    elements.mobileTools.hidden = true;
    if (restoreFocus) elements.mobileToolsOpen.focus();
  };
  if (immediate) finish();
  else mobileToolsCloseTimer = setTimeout(finish, 220);
}

function runMobileTool(tool) {
  const actions = {
    trash: elements.trashFilterOpen,
    news: elements.newsOpen,
    stamps: elements.stampNavigatorOpen,
    alert: elements.sparkleAlertOpen,
    gym: elements.gymCounterOpen
  };
  closeMobileTools({ restoreFocus: false });
  if (tool === "top") {
    setTimeout(scrollBackToTop, 220);
    return;
  }
  const target = actions[tool];
  if (target) setTimeout(() => target.click(), 220);
}

function scrollBackToTop() {
  const start = window.scrollY;
  if (!start) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, 0);
    return;
  }
  const startedAt = performance.now();
  const duration = 950;
  const animate = (now) => {
    const progress = Math.min((now - startedAt) / duration, 1);
    const eased = progress < .5
      ? 4 * progress * progress * progress
      : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    window.scrollTo(0, Math.round(start * (1 - eased)));
    if (progress < 1) requestAnimationFrame(animate);
  };
  requestAnimationFrame(animate);
}

elements.tabs.forEach((tab) => tab.addEventListener("click", () => {
  if (tab.dataset.country === "friends") {
    handleFriendsTabClick();
  } else {
    switchCountry(tab.dataset.country);
    if (tab.dataset.country === "uk") showUkGymStatus();
    if (tab.dataset.country === "europe") showEuropeGymStatus();
  }
}));
elements.search.addEventListener("input", render);
elements.clearSearch.addEventListener("click", () => {
  elements.search.value = "";
  elements.search.focus();
  render();
});
elements.copyAll.addEventListener("click", async () => {
  await copyText(visibleCoordinates.map(coordinateValue).join("\n"), `${visibleCoordinates.length} COORDINATES`);
  if (activeCountry === "friends") return;
  visibleCoordinateKeys.forEach((key) => copiedKeys.add(key));
  saveCopiedKeys();
  render();
});
elements.shareView.addEventListener("click", () => shareLink(activeCountry));
elements.clearCopied.addEventListener("click", () => {
  copiedKeys.clear();
  try {
    localStorage.removeItem(copiedStorageKey);
  } catch {
    // 忽略瀏覽器封鎖儲存空間的情況。
  }
  render();
});
elements.converterForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const result = parseCoordinate(elements.coordInput.value);
  elements.converterOutput.className = result ? "success" : "error";
  elements.converterOutput.textContent = result || "ERROR: INVALID COORDINATE";
  if (result) copyText(result, "DECODED COORDINATE");
});
elements.imageModalClose.addEventListener("click", closeImageModal);
elements.imageModal.addEventListener("click", (event) => {
  if (event.target === elements.imageModal) closeImageModal();
});
elements.officialSitesOpen.addEventListener("click", openOfficialSitesModal);
elements.officialSitesClose.addEventListener("click", closeOfficialSitesModal);
elements.officialSitesModal.addEventListener("click", (event) => {
  if (event.target === elements.officialSitesModal) closeOfficialSitesModal();
});
elements.friendQrClose.addEventListener("click", closeFriendQrModal);
elements.friendQrModal.addEventListener("click", (event) => {
  if (event.target === elements.friendQrModal) closeFriendQrModal();
});
elements.friendQrCopy.addEventListener("click", () => {
  if (activeFriendQrCode) copyText(activeFriendQrCode, "好友編號");
});
elements.trashFilterOpen.addEventListener("click", openTrashFilterModal);
elements.trashFilterClose.addEventListener("click", closeTrashFilterModal);
elements.trashFilterModal.addEventListener("click", (event) => {
  if (event.target === elements.trashFilterModal) closeTrashFilterModal();
});
elements.trashFilterCopy.addEventListener("click", async () => {
  await copyText(elements.trashFilterContent.value, "寶可夢清理篩選文字");
});
elements.newsOpen.addEventListener("click", openNewsModal);
elements.newsClose.addEventListener("click", closeNewsModal);
elements.newsModal.addEventListener("click", (event) => {
  if (event.target === elements.newsModal) closeNewsModal();
});
elements.stampNavigatorOpen.addEventListener("click", openStampNavigator);
elements.stampNavigatorClose.addEventListener("click", closeStampNavigator);
elements.stampNavigatorModal.addEventListener("click", (event) => {
  if (event.target === elements.stampNavigatorModal) closeStampNavigator();
});
elements.sparkleAlertOpen.addEventListener("click", openSparkleAlertModal);
elements.sparkleAlertClose.addEventListener("click", closeSparkleAlertModal);
elements.sparkleAlertSave.addEventListener("click", saveSparkleAlert);
elements.sparkleAlertModal.addEventListener("click", (event) => {
  if (event.target === elements.sparkleAlertModal) closeSparkleAlertModal();
});
elements.gymCounterOpen.addEventListener("click", openGymCounterModal);
elements.gymCounterClose.addEventListener("click", closeGymCounterModal);
elements.gymCounterModal.addEventListener("cancel", (event) => {
  event.preventDefault();
});
elements.gymCounterModeButtons.forEach((button, index, buttons) => {
  button.addEventListener("click", () => switchGymCounterMode(button.dataset.gymCounterMode));
  button.addEventListener("keydown", (event) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let nextIndex = index;
    if (event.key === "ArrowLeft") nextIndex = (index - 1 + buttons.length) % buttons.length;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % buttons.length;
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = buttons.length - 1;
    const nextButton = buttons[nextIndex];
    switchGymCounterMode(nextButton.dataset.gymCounterMode);
    nextButton.focus();
  });
});
elements.gymCounterModal.querySelectorAll("[data-counter-change]").forEach((button) => {
  button.addEventListener("click", () => {
    const row = button.closest("[data-counter-key]");
    changeGymCounter(row.dataset.counterKey, Number(button.dataset.counterChange));
  });
});
elements.gymCounterModal.querySelectorAll("[data-counter-edit]").forEach((button) => {
  button.addEventListener("click", () => openGymCounterAdjust(button.dataset.counterEdit));
});
elements.gymCounterAdjustDirectionButtons.forEach((button) => {
  button.addEventListener("click", () => setGymCounterAdjustDirection(Number(button.dataset.counterDirection)));
});
elements.gymCounterAdjustAmount.addEventListener("input", updateGymCounterAdjustPreview);
elements.gymCounterAdjustAmount.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !elements.gymCounterAdjustConfirm.disabled) confirmGymCounterAdjust();
});
elements.gymCounterAdjustConfirm.addEventListener("click", confirmGymCounterAdjust);
elements.gymCounterAdjustClose.addEventListener("click", closeGymCounterAdjust);
elements.gymCounterAdjustModal.addEventListener("cancel", (event) => {
  event.preventDefault();
});
elements.gymCounterUndo.addEventListener("click", undoGymCounter);
elements.gymCounterTarget.addEventListener("change", (event) => selectGymCounterTarget(event.target.value));
elements.gymCounterTargetAdd.addEventListener("click", () => openGymCounterTargetForm(false));
elements.gymCounterTargetRename.addEventListener("click", () => openGymCounterTargetForm(true));
elements.gymCounterTargetDelete.addEventListener("click", openGymCounterDeleteDialog);
document.querySelector("#gym-counter-delete-confirm").addEventListener("click", deleteGymCounterTarget);
elements.gymCounterTargetCancel.addEventListener("click", () => {
  const trigger = elements.gymCounterTargetForm.dataset.action === "rename" ? elements.gymCounterTargetRename : elements.gymCounterTargetAdd;
  closeGymCounterTargetForm();
  trigger.focus();
});
elements.gymCounterTargetName.addEventListener("input", (event) => event.target.setCustomValidity(""));
elements.gymCounterTargetForm.addEventListener("submit", saveGymCounterTargetName);
const monthlyHighlightsModal = document.querySelector("#monthly-highlights-modal");
document.querySelector("#monthly-highlights-open").addEventListener("click", () => monthlyHighlightsModal.showModal());
monthlyHighlightsModal.querySelectorAll(".event-image-trigger").forEach((button) => {
  button.addEventListener("click", () => {
    const image = button.querySelector("img");
    openImageModal(image.getAttribute("src"), image.alt, button.querySelector("span").textContent);
  });
});
document.querySelector("#raid-light-form").addEventListener("input", previewRaidLightDraft);
document.querySelector("#raid-light-cancel").addEventListener("click", () => document.querySelector("#raid-light-modal").close());
document.querySelector("#raid-light-defaults").addEventListener("click", () => writeRaidLightDraft(raidLightDefaults));
document.querySelector("#raid-light-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const draft = readRaidLightDraft();
  if (!validRaidLightTimes(draft)) return;
  raidLightTimes = draft;
  try { localStorage.setItem(raidLightKey, JSON.stringify(draft)); } catch {}
  document.querySelector("#raid-light-modal").close();
  render();
  elements.library.querySelector(".raid-light-open")?.focus();
});
setupGymTransfer();
elements.gymCounterCopyCurrent.addEventListener("click", () => openGymCounterCopyDialog(false));
elements.gymCounterCopyAll.addEventListener("click", () => openGymCounterCopyDialog(true));
document.querySelector("#gym-counter-album-open").addEventListener("click", () => {
  window.gymAlbum.open(gymCounter.activeMode, selectedGymCounterTarget().name, gymCounterModes[gymCounter.activeMode].label);
});
elements.gymCounterReset.addEventListener("click", resetGymCounter);
elements.gymCounterResetAll.addEventListener("click", resetAllGymCounters);
elements.backToTop.addEventListener("click", scrollBackToTop);
elements.nowModeToggle.addEventListener("click", () => {
  setNowModeCollapsed(elements.nowModeToggle.getAttribute("aria-expanded") === "true");
});
elements.nowUkCard.addEventListener("click", () => {
  switchCountry("uk");
  requestAnimationFrame(() => elements.library.scrollIntoView({ behavior: "smooth", block: "start" }));
});
elements.nowEuropeCard.addEventListener("click", () => {
  switchCountry("europe");
  requestAnimationFrame(() => elements.library.scrollIntoView({ behavior: "smooth", block: "start" }));
});
elements.nowViewEvents.addEventListener("click", () => {
  switchCountry("events");
  requestAnimationFrame(() => elements.library.scrollIntoView({ behavior: "smooth", block: "start" }));
});
elements.mobileToolsOpen.addEventListener("click", () => {
  if (elements.mobileTools.hidden) openMobileTools();
  else closeMobileTools();
});
elements.mobileTools.querySelectorAll("[data-mobile-tools-close]").forEach((button) => {
  button.addEventListener("click", () => closeMobileTools());
});
elements.mobileTools.querySelectorAll("[data-mobile-tool]").forEach((button) => {
  button.addEventListener("click", () => runMobileTool(button.dataset.mobileTool));
});
elements.mobileTools.querySelector("a")?.addEventListener("click", () => {
  closeMobileTools({ restoreFocus: false, immediate: true });
});
document.addEventListener("keydown", (event) => {
  if (elements.mobileTools.hidden) return;
  if (event.key === "Escape") {
    closeMobileTools();
    return;
  }
  if (event.key !== "Tab") return;
  const focusable = [...elements.mobileTools.querySelectorAll(".mobile-tools-sheet button, .mobile-tools-sheet a")];
  const first = focusable[0];
  const last = focusable.at(-1);
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});
window.addEventListener("resize", () => {
  if (window.innerWidth > 560 && !elements.mobileTools.hidden) {
    closeMobileTools({ restoreFocus: false, immediate: true });
  }
});
window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
document.addEventListener("visibilitychange", () => {
  if (!document.hidden) renderNowMode();
});
elements.toast.addEventListener("click", () => {
  if (elements.toast.classList.contains("undoable")) restorePendingUndo();
});

elements.totalCount.textContent = String(allCoordinates().length).padStart(3, "0");
renderStampNavigator();
updateSparkleAlertButton();
renderGymCounter();
if (shouldRestoreGymCounterModal()) openGymCounterModal();
setNowModeCollapsed(loadNowModeCollapsed(), { save: false });
updateBackToTopVisibility();
organizeCountryTabs();
switchCountry(activeCountry, { updateUrl: false });
renderNowMode();
checkSparkleAlert();
setInterval(() => {
  updateRaidClocks();
  renderNowMode();
  updateSparkleAlertButton();
  checkSparkleAlert();
}, 30000);
