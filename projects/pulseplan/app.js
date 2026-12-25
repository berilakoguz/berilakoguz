const STORAGE_KEY = "pulseplan.tasks";

const categoryRules = {
  Is: {
    label: "Is",
    keywords: [
      "toplanti",
      "sunum",
      "musteri",
      "rapor",
      "proje",
      "kod",
      "deploy",
      "mail",
      "email",
      "slayt",
      "call",
      "brief",
    ],
  },
  Egitim: {
    label: "Egitim",
    keywords: [
      "ders",
      "odev",
      "sinav",
      "quiz",
      "tez",
      "makale",
      "calis",
      "study",
      "course",
    ],
  },
  Saglik: {
    label: "Saglik",
    keywords: [
      "doktor",
      "ilac",
      "spor",
      "yuruyus",
      "gym",
      "dis",
      "kontrol",
      "uyku",
      "terapi",
    ],
  },
  Ev: {
    label: "Ev",
    keywords: [
      "temizlik",
      "market",
      "alisveris",
      "camasir",
      "tamir",
      "mutfak",
      "ev",
      "kargo",
    ],
  },
  Finans: {
    label: "Finans",
    keywords: [
      "fatura",
      "odeme",
      "banka",
      "vergi",
      "butce",
      "invoice",
      "kredi",
      "abonelik",
    ],
  },
  Kisisel: {
    label: "Kisisel",
    keywords: [
      "arkadas",
      "aile",
      "dogum gunu",
      "randevu",
      "tatil",
      "hobi",
      "kitap",
      "plan",
    ],
  },
};

const allowedCategories = [
  "Is",
  "Egitim",
  "Saglik",
  "Ev",
  "Finans",
  "Kisisel",
  "Genel",
];

const effortMap = {
  small: { label: "Kisa", minutes: 25 },
  medium: { label: "Orta", minutes: 50 },
  large: { label: "Yogun", minutes: 90 },
};

const demoTasks = [
  {
    title: "Cuma sunumu icin slaytlari tamamla",
    notes: "Musteri toplantisi oncesi final akis ve iki grafik eksik.",
    dueDate: getDateOffset(1),
    effort: "large",
  },
  {
    title: "Elektrik faturasini ode",
    notes: "Bugun son gun.",
    dueDate: getDateOffset(0),
    effort: "small",
  },
  {
    title: "UI/UX dersi quizine calis",
    notes: "Yarin sabah quiz var, iki konu tekrar edilecek.",
    dueDate: getDateOffset(1),
    effort: "medium",
  },
  {
    title: "Haftalik market alisverisini yap",
    notes: "Meyve, kahve ve temizlik urunleri alinacak.",
    dueDate: getDateOffset(3),
    effort: "small",
  },
];

const taskForm = document.querySelector("#task-form");
const titleInput = document.querySelector("#title");
const notesInput = document.querySelector("#notes");
const dueDateInput = document.querySelector("#dueDate");
const effortInput = document.querySelector("#effort");
const loadDemoButton = document.querySelector("#load-demo");
const clearAllButton = document.querySelector("#clear-all");
const taskList = document.querySelector("#task-list");
const planBoard = document.querySelector("#plan-board");
const signalList = document.querySelector("#signal-list");
const aiSummary = document.querySelector("#ai-summary");
const focusCategory = document.querySelector("#focus-category");
const focusCaption = document.querySelector("#focus-caption");
const nextAction = document.querySelector("#next-action");
const nextCaption = document.querySelector("#next-caption");
const loadBalance = document.querySelector("#load-balance");
const loadCaption = document.querySelector("#load-caption");
const modePill = document.querySelector("#mode-pill");
const modeDetail = document.querySelector("#mode-detail");
const submitButton = document.querySelector("#submit-button");
const submitLabel = document.querySelector("#submit-label");
const submitHint = document.querySelector("#submit-hint");
const taskCardTemplate = document.querySelector("#task-card-template");

const appState = {
  busy: false,
  api: {
    endpointAvailable: false,
    configured: false,
    model: "Yerel motor",
    tone: "pending",
    modeLabel: "Yerel mod",
    detail:
      "OpenAI baglantisi yok. Sunucu acildiginda uygulama otomatik olarak AI moduna gecer.",
  },
};

let tasks = loadTasks();

taskForm.addEventListener("submit", handleSubmit);
loadDemoButton.addEventListener("click", handleLoadDemo);
clearAllButton.addEventListener("click", handleClearAll);
taskList.addEventListener("click", handleTaskActions);

render();
void refreshApiConfig();

async function handleSubmit(event) {
  event.preventDefault();

  if (appState.busy) {
    return;
  }

  const title = titleInput.value.trim();
  if (!title) {
    titleInput.focus();
    return;
  }

  const draft = {
    title,
    notes: notesInput.value.trim(),
    dueDate: dueDateInput.value || "",
    effort: effortInput.value,
  };

  setBusy(true);

  try {
    const task = await createTask(draft);
    tasks.unshift(task);
    persistAndRender();
    taskForm.reset();
    effortInput.value = "medium";
    titleInput.focus();
  } catch (error) {
    appState.api.tone = "fallback";
    appState.api.modeLabel = "Yerel yedek";
    appState.api.detail =
      error instanceof Error
        ? error.message
        : "AI analizi tamamlanamadi. Lutfen tekrar dene.";
    renderConnectionStatus();
  } finally {
    setBusy(false);
  }
}

function handleLoadDemo() {
  const freshDemo = demoTasks.map((task) => ({
    id: generateId(),
    title: task.title,
    notes: task.notes || "",
    dueDate: task.dueDate || "",
    effort: task.effort || "medium",
    createdAt: new Date().toISOString(),
    analysis: analyzeTaskLocally(task),
  }));

  tasks = [...freshDemo, ...tasks];
  persistAndRender();
}

function handleClearAll() {
  tasks = [];
  persistAndRender();
}

function handleTaskActions(event) {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const card = event.target.closest("[data-task-id]");
  if (!card) {
    return;
  }

  const { taskId } = card.dataset;
  tasks = tasks.filter((task) => task.id !== taskId);
  persistAndRender();
}

async function createTask(taskInput) {
  return {
    id: generateId(),
    title: taskInput.title,
    notes: taskInput.notes || "",
    dueDate: taskInput.dueDate || "",
    effort: effortMap[taskInput.effort] ? taskInput.effort : "medium",
    createdAt: new Date().toISOString(),
    analysis: await getAnalysisForTask(taskInput),
  };
}

async function getAnalysisForTask(taskInput) {
  const localAnalysis = analyzeTaskLocally(taskInput);

  if (!appState.api.endpointAvailable || !appState.api.configured) {
    return localAnalysis;
  }

  try {
    const remoteAnalysis = await requestAiAnalysis(taskInput);
    const normalized = normalizeRemoteAnalysis(remoteAnalysis, taskInput, localAnalysis);

    appState.api.tone = "ready";
    appState.api.modeLabel = "OpenAI bagli";
    appState.api.detail = `${appState.api.model} ile analiz tamamlandi.`;

    return normalized;
  } catch (error) {
    appState.api.tone = "fallback";
    appState.api.modeLabel = "Yerel yedek";
    appState.api.detail =
      "OpenAI analizi su an kullanilamadi. Gorev yerel motorla siralandi.";
    return {
      ...localAnalysis,
      source: "Yerel yedek",
    };
  }
}

async function requestAiAnalysis(taskInput) {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(taskInput),
  });

  const payload = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(payload.error || "OpenAI istegi basarisiz oldu.");
  }

  return payload.analysis;
}

async function refreshApiConfig() {
  try {
    const response = await fetch("/api/config", { cache: "no-store" });
    if (!response.ok) {
      throw new Error("config");
    }

    const payload = await response.json();
    appState.api.endpointAvailable = true;
    appState.api.configured = Boolean(payload.apiConfigured);
    appState.api.model = payload.model || "gpt-5-mini";

    if (payload.apiConfigured) {
      appState.api.tone = "ready";
      appState.api.modeLabel = "OpenAI bagli";
      appState.api.detail = `${appState.api.model} hazir. Gorevler gercek AI ile analiz edilecek.`;
    } else {
      appState.api.tone = "fallback";
      appState.api.modeLabel = "Yerel yedek";
      appState.api.detail =
        "Sunucu acik ama OPENAI_API_KEY bulunamadi. Simdilik yerel analiz calisiyor.";
    }
  } catch (error) {
    appState.api.endpointAvailable = false;
    appState.api.configured = false;
    appState.api.model = "Yerel motor";
    appState.api.tone = "pending";
    appState.api.modeLabel = window.location.protocol === "file:" ? "Dosya modu" : "Yerel mod";
    appState.api.detail =
      window.location.protocol === "file:"
        ? "OpenAI entegrasyonu icin uygulamayi server.ps1 ile localhost uzerinden ac."
        : "API sunucusuna ulasilamadi. Simdilik yerel analiz kullaniliyor.";
  }

  renderConnectionStatus();
}

function render() {
  const activeTasks = [...tasks].sort(sortByPriority);
  renderConnectionStatus();
  renderTasks(activeTasks);
  renderOverview(activeTasks);
  renderPlan(activeTasks);
  renderSignals(activeTasks);
}

function renderConnectionStatus() {
  if (appState.api.tone === "ready") {
    modePill.textContent = appState.api.modeLabel;
    modePill.className = "mode-pill mode-ready";
  } else if (appState.api.tone === "fallback") {
    modePill.textContent = appState.api.modeLabel;
    modePill.className = "mode-pill mode-fallback";
  } else {
    modePill.textContent = appState.api.modeLabel;
    modePill.className = "mode-pill mode-pending";
  }

  modeDetail.textContent = appState.api.detail;
  submitHint.textContent = appState.api.configured
    ? `${appState.api.model} kullaniliyor. API anahtari istemcide degil, yerel proxyde tutuluyor.`
    : "Sunucu hazir degilse uygulama kesintisiz calissin diye yerel yedek analiz kullanilir.";
}

function renderTasks(activeTasks) {
  taskList.innerHTML = "";

  if (activeTasks.length === 0) {
    taskList.innerHTML = `
      <div class="empty-state">
        Henuz gorev yok. Soldaki formdan ilk gorevi ekle, uygulama da onun
        onceligini, kategorisini ve ilk adimini cikarsin.
      </div>
    `;
    return;
  }

  const fragment = document.createDocumentFragment();

  activeTasks.forEach((task) => {
    const card = taskCardTemplate.content.firstElementChild.cloneNode(true);
    const priorityMeta = getPriorityMeta(task.analysis.priority);
    const effort = effortMap[task.effort] || effortMap.medium;

    card.dataset.taskId = task.id;
    card.querySelector(".priority-badge").textContent = priorityMeta.label;
    card.querySelector(".priority-badge").classList.add(priorityMeta.className);
    card.querySelector(".category-badge").textContent = task.analysis.category;
    card.querySelector(".task-title").textContent = task.title;
    card.querySelector(".task-notes").textContent =
      task.notes || "Bu gorev icin ekstra not girilmemis.";
    card.querySelector(".score-pill").textContent = `${task.analysis.score}/100`;
    card.querySelector(".due-copy").textContent = task.analysis.dueLabel;
    card.querySelector(".effort-copy").textContent =
      `${effort.label} efor - ${task.analysis.minutes} dk`;
    card.querySelector(".source-copy").textContent = task.analysis.source;
    card.querySelector(".first-step").textContent = task.analysis.firstStep;

    const reasonList = card.querySelector(".reason-list");
    task.analysis.reasons.forEach((reason) => {
      const tag = document.createElement("span");
      tag.className = "reason-tag";
      tag.textContent = reason;
      reasonList.appendChild(tag);
    });

    fragment.appendChild(card);
  });

  taskList.appendChild(fragment);
}

function renderOverview(activeTasks) {
  if (activeTasks.length === 0) {
    aiSummary.textContent =
      "Henuz gorev yok. Ilk gorevi eklediginde odak alanlarini burada goreceksin.";
    focusCategory.textContent = "Henuz belli degil";
    focusCaption.textContent = "Gorev eklendiginde guncellenecek";
    nextAction.textContent = "Gorev ekleyin";
    nextCaption.textContent = "AI ilk adimi burada onerecek";
    loadBalance.textContent = "0 aktif gorev";
    loadCaption.textContent = "Plan uretmek icin hazir";
    return;
  }

  const categoryCounts = countBy(activeTasks, (task) => task.analysis.category);
  const topCategory = getTopEntry(categoryCounts);
  const criticalCount = activeTasks.filter((task) => task.analysis.priority === "Kritik").length;
  const topTask = activeTasks[0];
  const totalMinutes = activeTasks.reduce((sum, task) => sum + task.analysis.minutes, 0);
  const workloadHours = (totalMinutes / 60).toFixed(1);

  aiSummary.textContent = buildSummary(activeTasks, topCategory, criticalCount);
  focusCategory.textContent = topCategory.key;
  focusCaption.textContent = `${topCategory.value} gorev bu kategoride toplaniyor`;
  nextAction.textContent = topTask.title;
  nextCaption.textContent = topTask.analysis.firstStep;
  loadBalance.textContent = `${activeTasks.length} aktif gorev`;
  loadCaption.textContent = `Tahmini toplam efor ${workloadHours} saat`;
}

function renderPlan(activeTasks) {
  const slots = buildPlanSlots(activeTasks);
  planBoard.innerHTML = "";

  slots.forEach((slot) => {
    const article = document.createElement("article");
    article.className = "plan-slot";

    const header = document.createElement("div");
    header.className = "slot-top";
    header.innerHTML = `
      <div>
        <span class="slot-tag">${slot.tag}</span>
        <h3>${slot.title}</h3>
      </div>
      <strong>${slot.tasks.length} gorev</strong>
    `;
    article.appendChild(header);

    const list = document.createElement("div");
    list.className = "plan-task-list";

    if (slot.tasks.length === 0) {
      list.innerHTML =
        '<p class="empty-note">Bu blok su an bos. Istersen kisa bir nefes alani olarak birak.</p>';
    } else {
      slot.tasks.forEach((task) => {
        const item = document.createElement("article");
        item.className = "plan-task";
        item.innerHTML = `
          <strong>${task.title}</strong>
          <p>${task.analysis.firstStep}</p>
        `;
        list.appendChild(item);
      });
    }

    article.appendChild(list);
    planBoard.appendChild(article);
  });
}

function renderSignals(activeTasks) {
  signalList.innerHTML = "";

  const signals = activeTasks.length === 0 ? buildEmptySignals() : buildSignals(activeTasks);

  signals.forEach((signal) => {
    const item = document.createElement("li");
    item.textContent = signal;
    signalList.appendChild(item);
  });
}

function buildPlanSlots(activeTasks) {
  const sorted = [...activeTasks].sort(sortByPriority);
  const morning = [];
  const afternoon = [];
  const evening = [];

  sorted.forEach((task) => {
    if (morning.length < 2 && (task.analysis.score >= 60 || task.effort === "large")) {
      morning.push(task);
      return;
    }

    if (afternoon.length < 2) {
      afternoon.push(task);
      return;
    }

    if (evening.length < 3) {
      evening.push(task);
    }
  });

  return [
    { tag: "Derin odak", title: "Sabah", tasks: morning },
    { tag: "Akis", title: "Ogleden sonra", tasks: afternoon },
    { tag: "Kapanis", title: "Aksam", tasks: evening },
  ];
}

function buildSummary(activeTasks, topCategory, criticalCount) {
  const topTask = activeTasks[0];
  const criticalText =
    criticalCount > 0 ? `${criticalCount} kritik gorev dikkat istiyor.` : "Kritik seviye gorev yok.";

  return `Bugun en guclu odak ${topCategory.key}. Ilk hareket noktasi "${topTask.title}". ${criticalText}`;
}

function buildSignals(activeTasks) {
  const urgentTasks = activeTasks.filter((task) => task.analysis.priority === "Kritik").length;
  const nearDeadlineTasks = activeTasks.filter((task) => {
    const days = getDaysUntil(task.dueDate);
    return days !== null && days <= 2;
  }).length;
  const quickWins = activeTasks.filter((task) => task.effort === "small").length;
  const aiTasks = activeTasks.filter((task) => task.analysis.source.startsWith("OpenAI")).length;

  return [
    `${urgentTasks} gorev kritik seviyede gorundugu icin ust siraya tasindi.`,
    `${nearDeadlineTasks} gorev yakin teslim tarihi nedeniyle hizlandirildi.`,
    `${quickWins} gorev kisa eforlu oldugu icin gun icinde hizli kazanima donebilir.`,
    `${aiTasks} gorev gercek OpenAI modeliyle analiz edildi.`,
  ];
}

function buildEmptySignals() {
  return [
    "AI sinyalleri gorev listesine gore doluyor.",
    "Son tarih ve aciliyet girildiginde puanlama daha isabetli oluyor.",
    "Server acildiginda uygulama gercek OpenAI analiziyle calisiyor.",
  ];
}

function analyzeTaskLocally(task) {
  const text = normalizeText(`${task.title} ${task.notes || ""}`);
  const category = inferCategory(text);
  const daysLeft = getDaysUntil(task.dueDate);
  const effort = effortMap[task.effort] || effortMap.medium;

  let score = 30;
  const reasons = [];

  if (daysLeft !== null) {
    if (daysLeft <= 0) {
      score += 34;
      reasons.push("Son tarih bugun ya da gecmis");
    } else if (daysLeft === 1) {
      score += 28;
      reasons.push("Yarina kalmadan ele alinmali");
    } else if (daysLeft <= 3) {
      score += 18;
      reasons.push("Kisa vadeli teslim");
    } else if (daysLeft <= 7) {
      score += 9;
      reasons.push("Bu hafta icinde tamamlanabilir");
    } else {
      score += 4;
    }
  }

  if (hasAny(text, ["acil", "hemen", "son gun", "deadline", "bugun", "yarin"])) {
    score += 16;
    reasons.push("Aciliyet sinyali algilandi");
  }

  if (
    hasAny(text, ["sinav", "musteri", "sunum", "odeme", "fatura", "teslim", "interview"])
  ) {
    score += 12;
    reasons.push("Etkisi yuksek bir sonuc uretiyor");
  }

  if (task.effort === "small") {
    score += 6;
    reasons.push("Hizli tamamlanabilecek bir gorev");
  }

  if (task.effort === "large") {
    score += 4;
    reasons.push("Hazirlik isteyen yogun bir gorev");
  }

  if (category === "Finans" || category === "Saglik") {
    score += 6;
    reasons.push("Ihmal edilirse riski yukselebilir");
  }

  const clampedScore = clampScore(score);
  const priority = getPriorityMetaByScore(clampedScore).label;

  return {
    score: clampedScore,
    priority,
    category,
    reasons: padReasons(reasons),
    firstStep: buildFirstStep(task, category, priority, daysLeft, effort.minutes),
    minutes: effort.minutes,
    dueLabel: formatDueCopy(daysLeft, task.dueDate),
    source: "Yerel motor",
  };
}

function inferCategory(text) {
  const scoredCategories = Object.values(categoryRules)
    .map((rule) => ({
      label: rule.label,
      score: rule.keywords.reduce((sum, keyword) => sum + Number(text.includes(keyword)), 0),
    }))
    .sort((left, right) => right.score - left.score);

  if (!scoredCategories[0] || scoredCategories[0].score === 0) {
    return "Genel";
  }

  return scoredCategories[0].label;
}

function buildFirstStep(task, category, priority, daysLeft, minutes) {
  if (daysLeft !== null && daysLeft <= 0) {
    return `${minutes} dakikalik minimum sonucu tanimla ve once ${task.title.toLowerCase()} icin gereken tek kritik parcayi bitir.`;
  }

  if (priority === "Kritik") {
    return `${task.title} gorevini iki parcaya bol: once 20 dakikalik hizli baslangici yap, sonra teslime yakin son kontrolleri ayir.`;
  }

  if (task.effort === "large") {
    return `${task.title} icin once iskeleti kur, kontrol listesi cikar ve ilk odak blogunu takvimine yerlestir.`;
  }

  if (category === "Egitim") {
    return "Konulari kisa alt basliklara ayir ve bugun sadece ilk tur tekrarini bitirmeyi hedefle.";
  }

  if (category === "Ev" || category === "Kisisel") {
    return "Hazirlik gerektiren kalemleri listele, sonra tek seferde tamamlayabilecegin kisa bir pencere sec.";
  }

  return `Ilk adim olarak beklenen ciktiyi tek cumlede yaz ve ${minutes} dakikalik ilk odak blokunu hemen baslat.`;
}

function normalizeRemoteAnalysis(remoteAnalysis, taskInput, fallback) {
  const effort = effortMap[taskInput.effort] || effortMap.medium;
  const daysLeft = getDaysUntil(taskInput.dueDate);

  if (!remoteAnalysis || typeof remoteAnalysis !== "object") {
    return fallback;
  }

  const normalizedPriority = normalizePriority(remoteAnalysis.priority, fallback.priority);
  const normalizedCategory = normalizeCategory(remoteAnalysis.category, fallback.category);
  const normalizedReasons = normalizeReasons(remoteAnalysis.reasons, fallback.reasons);
  const normalizedScore = clampScore(Number(remoteAnalysis.score) || fallback.score);

  return {
    score: normalizedScore,
    priority: normalizedPriority,
    category: normalizedCategory,
    reasons: normalizedReasons,
    firstStep: sanitizeLine(remoteAnalysis.firstStep) || fallback.firstStep,
    minutes: effort.minutes,
    dueLabel: formatDueCopy(daysLeft, taskInput.dueDate),
    source: `OpenAI - ${appState.api.model}`,
  };
}

function normalizePriority(priority, fallback) {
  const value =
    typeof priority === "string"
      ? normalizeText(sanitizeLine(priority))
      : typeof priority?.label === "string"
        ? normalizeText(sanitizeLine(priority.label))
        : "";

  if (value === "kritik") {
    return "Kritik";
  }

  if (value === "yuksek") {
    return "Yuksek";
  }

  if (value === "orta") {
    return "Orta";
  }

  if (value === "dusuk") {
    return "Dusuk";
  }

  return fallback;
}

function normalizeCategory(category, fallback) {
  if (typeof category !== "string") {
    return fallback;
  }

  const clean = sanitizeLine(category);
  const match = allowedCategories.find(
    (item) => normalizeText(item) === normalizeText(clean),
  );

  return match || fallback;
}

function normalizeReasons(reasons, fallback) {
  if (!Array.isArray(reasons)) {
    return fallback;
  }

  const cleanReasons = reasons
    .map((reason) => sanitizeLine(reason))
    .filter(Boolean)
    .slice(0, 4);

  return cleanReasons.length > 0 ? padReasons(cleanReasons) : fallback;
}

function padReasons(reasons) {
  const uniqueReasons = [...new Set(reasons.filter(Boolean))].slice(0, 4);

  while (uniqueReasons.length < 3) {
    uniqueReasons.push("Liste dengesi icin ek baglam kullanildi");
  }

  return uniqueReasons;
}

function sanitizeLine(value) {
  return typeof value === "string" ? value.trim().replace(/\s+/g, " ") : "";
}

function getPriorityMeta(priority) {
  switch (priority) {
    case "Kritik":
      return { label: "Kritik", className: "priority-critical" };
    case "Yuksek":
      return { label: "Yuksek", className: "priority-high" };
    case "Orta":
      return { label: "Orta", className: "priority-medium" };
    default:
      return { label: "Dusuk", className: "priority-low" };
  }
}

function getPriorityMetaByScore(score) {
  if (score >= 78) {
    return getPriorityMeta("Kritik");
  }

  if (score >= 60) {
    return getPriorityMeta("Yuksek");
  }

  if (score >= 42) {
    return getPriorityMeta("Orta");
  }

  return getPriorityMeta("Dusuk");
}

function clampScore(score) {
  return Math.max(20, Math.min(Math.round(score), 99));
}

function persistAndRender() {
  window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  render();
}

function loadTasks() {
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved
      ? JSON.parse(saved)
          .map(ensureTaskShape)
          .filter(Boolean)
      : [];
  } catch (error) {
    return [];
  }
}

function ensureTaskShape(task) {
  if (!task || !task.title) {
    return null;
  }

  const effort = effortMap[task.effort] ? task.effort : "medium";
  const draft = {
    title: task.title,
    notes: task.notes || "",
    dueDate: task.dueDate || "",
    effort,
  };
  const fallback = analyzeTaskLocally(draft);

  return {
    id: task.id || generateId(),
    title: task.title,
    notes: task.notes || "",
    dueDate: task.dueDate || "",
    effort,
    createdAt: task.createdAt || new Date().toISOString(),
    analysis: {
      score: clampScore(Number(task.analysis?.score) || fallback.score),
      priority: normalizePriority(task.analysis?.priority, fallback.priority),
      category: normalizeCategory(task.analysis?.category, fallback.category),
      reasons: normalizeReasons(task.analysis?.reasons, fallback.reasons),
      firstStep: sanitizeLine(task.analysis?.firstStep) || fallback.firstStep,
      minutes: Number(task.analysis?.minutes) || fallback.minutes,
      dueLabel: sanitizeLine(task.analysis?.dueLabel) || fallback.dueLabel,
      source: sanitizeLine(task.analysis?.source) || fallback.source,
    },
  };
}

function sortByPriority(left, right) {
  if (right.analysis.score !== left.analysis.score) {
    return right.analysis.score - left.analysis.score;
  }

  if (left.dueDate && right.dueDate) {
    return new Date(left.dueDate) - new Date(right.dueDate);
  }

  return new Date(right.createdAt) - new Date(left.createdAt);
}

function countBy(items, getKey) {
  return items.reduce((accumulator, item) => {
    const key = getKey(item);
    accumulator[key] = (accumulator[key] || 0) + 1;
    return accumulator;
  }, {});
}

function getTopEntry(object) {
  return Object.entries(object)
    .map(([key, value]) => ({ key, value }))
    .sort((left, right) => right.value - left.value)[0];
}

function normalizeText(value) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\u0131/g, "i")
    .replace(/\u011f/g, "g")
    .replace(/\u015f/g, "s")
    .replace(/\u00e7/g, "c")
    .replace(/\u00f6/g, "o")
    .replace(/\u00fc/g, "u");
}

function hasAny(text, keywords) {
  return keywords.some((keyword) => text.includes(keyword));
}

function getDaysUntil(dateString) {
  if (!dateString) {
    return null;
  }

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const dueDate = new Date(dateString);
  dueDate.setHours(0, 0, 0, 0);

  const diffMs = dueDate - today;
  return Math.round(diffMs / 86400000);
}

function formatDueCopy(daysLeft, dateString) {
  if (!dateString) {
    return "Son tarih belirtilmedi";
  }

  if (daysLeft <= 0) {
    return "Bugun odaklanilmali";
  }

  if (daysLeft === 1) {
    return "Teslim yarin";
  }

  return `Son tarih ${new Date(dateString).toLocaleDateString("tr-TR")}`;
}

function getDateOffset(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
}

function generateId() {
  if (window.crypto && typeof window.crypto.randomUUID === "function") {
    return window.crypto.randomUUID();
  }

  return `task-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function setBusy(isBusy) {
  appState.busy = isBusy;

  titleInput.disabled = isBusy;
  notesInput.disabled = isBusy;
  dueDateInput.disabled = isBusy;
  effortInput.disabled = isBusy;
  submitButton.disabled = isBusy;
  loadDemoButton.disabled = isBusy;
  clearAllButton.disabled = isBusy;
  submitLabel.textContent = isBusy ? "AI analiz ediyor..." : "Gorevi analiz et";
}
