/* ==========================================================================
   VidyaSetu AI — Application Controller, Offline Simulator & Socratic Engine
   HACKFINITY'26 Submission
   ========================================================================== */

(() => {
  "use strict";

  // Safe placeholder — NEVER hardcode real API keys in source code.
  // Judges/users may optionally enter their own key at runtime via Settings modal.
  const GEMINI_API_KEY = "";

  const STORAGE_KEY = "vidyasetu_state_v1";
  const API_KEY_STORAGE = "vidyasetu_gemini_api_key";
  const MODEL_STORAGE = "vidyasetu_gemini_model";
  const BASE_FOOTPRINT_KB = 79;

  const {
    EDUCATION_STAGES,
    STREAMS,
    LANGUAGES,
    TRANSLATIONS,
    CURRICULUM_MODULES,
    RESOURCES,
    ZERO_COST_PROJECTS,
    CURIOSITY_QUESTIONS,
    STREAM_BLENDS,
    CAREER_ROADMAPS,
    DEFAULT_PROFILES
  } = VIDYASETU_DATA;

  const STREAM_SVGS = {
    arts: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19l7-7 3 3-7 7-3-3z"></path><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"></path><path d="M2 2l7.586 7.586"></path></svg>`,
    commerce: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>`,
    science: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 3h6"></path><path d="M10 3v6l-5 9a2 2 0 0 0 1.7 3h10.6a2 2 0 0 0 1.7-3l-5-9V3"></path><line x1="8" y1="14" x2="16" y2="14"></line></svg>`,
    engineering: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>`,
    sports: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"></path><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"></path><path d="M4 22h16"></path><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"></path><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"></path><path d="M18 2H6v7a6 6 0 0 0 12 0V2z"></path></svg>`
  };

  const BADGE_SVG = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11"></path></svg>`;

  /* ------------------------------------------------------------------------
     State Initialization & Storage Helpers
     ------------------------------------------------------------------------ */
  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_PROFILES));
  }

  function loadState() {
    const fallback = {
      profiles: cloneDefaults(),
      activeProfileId: "aarav",
      offlineMode: false,
      dataSaver: false,
      dataSaverInitialApplied: false,
      savedKb: 0,
      activeTab: "curriculum",
      activeModuleId: null,
      selectedResources: ["smartphone", "penPaper", "household"],
      labStreamFilter: "all",
      featuredProjectId: null,
      careerStream: "science",
      chatHistories: {},
      curiosityStep: 0,
      curiosityAnswers: [],
      curiosityScores: { arts: 0, commerce: 0, science: 0, engineering: 0, sports: 0 },
      answeredQuizKeys: {}
    };

    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return {
        ...fallback,
        ...parsed,
        profiles: Array.isArray(parsed.profiles) && parsed.profiles.length > 0 ? parsed.profiles : fallback.profiles
      };
    } catch {
      return fallback;
    }
  }

  let state = loadState();
  let pendingPinProfileId = null;
  let pendingPinAction = "switch";
  let isMentorSending = false;
  const DEMO_PROFILE_IDS = new Set(["aarav", "meera", "karthik"]);

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore quota errors cleanly
    }
  }

  function getActiveProfile() {
    let found = state.profiles.find((p) => p.id === state.activeProfileId);
    if (!found) {
      found = state.profiles[0];
      state.activeProfileId = found.id;
    }
    if (!Array.isArray(found.cachedPacks)) found.cachedPacks = [];
    if (!Array.isArray(found.completedLessons)) found.completedLessons = [];
    if (!Array.isArray(found.completedProjects)) found.completedProjects = [];
    if (!Array.isArray(found.badges)) found.badges = [];
    if (!found.quizHistory) found.quizHistory = { correct: 0, total: 0 };
    return found;
  }

  function getActiveApiKey() {
    try {
      const stored = localStorage.getItem(API_KEY_STORAGE) || "";
      return stored.trim() || GEMINI_API_KEY;
    } catch {
      return GEMINI_API_KEY;
    }
  }

  function getActiveModel() {
    try {
      return localStorage.getItem(MODEL_STORAGE) || "gemini-2.5-flash";
    } catch {
      return "gemini-2.5-flash";
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function t(key) {
    const profile = getActiveProfile();
    const dict = TRANSLATIONS[profile.lang] || TRANSLATIONS.en;
    return dict[key] || TRANSLATIONS.en[key] || key;
  }

  function showToast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const node = document.createElement("div");
    node.className = "toast";
    node.textContent = message;
    region.appendChild(node);
    setTimeout(() => {
      node.remove();
    }, 2800);
  }

  function addSavedKb(kb) {
    state.savedKb = Math.round((state.savedKb || 0) + kb);
    saveState();
    updateTopbarStatus();
  }

  /* ------------------------------------------------------------------------
     Topbar, Translations, Stage Selector & Telemetry
     ------------------------------------------------------------------------ */
  function applyTranslations() {
    const profile = getActiveProfile();
    document.documentElement.lang = profile.lang || "en";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key) el.textContent = t(key);
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (key) el.setAttribute("placeholder", t(key));
    });
  }

  function updateTopbarStatus() {
    const profile = getActiveProfile();
    const stageMeta = EDUCATION_STAGES[profile.stage] || EDUCATION_STAGES.secondary;

    const avatarEl = document.getElementById("header-avatar");
    avatarEl.textContent = profile.initials;
    avatarEl.style.backgroundColor = profile.avatarBg || "#1D4ED8";

    document.getElementById("header-profile-name").textContent = profile.name;
    document.getElementById("header-profile-stage").textContent = stageMeta.range;

    const langSelect = document.getElementById("lang-select");
    if (langSelect.value !== profile.lang) {
      langSelect.value = profile.lang;
    }

    // Offline toggle state
    const offlineBtn = document.getElementById("btn-offline-toggle");
    const offlineBanner = document.getElementById("offline-banner");
    const offlineText = document.getElementById("offline-toggle-text");
    offlineBtn.setAttribute("aria-pressed", String(state.offlineMode));
    offlineBanner.hidden = !state.offlineMode;
    document.body.classList.toggle("offline-mode", state.offlineMode);
    offlineText.textContent = state.offlineMode ? t("offlineLabel") : t("onlineLabel");

    // Data-Saver toggle state
    const dsBtn = document.getElementById("btn-datasaver-toggle");
    dsBtn.setAttribute("aria-pressed", String(state.dataSaver));
    document.body.classList.toggle("data-saver", state.dataSaver);
    const savedDisplay = state.savedKb >= 1024
      ? `${(state.savedKb / 1024).toFixed(1)} MB`
      : `${state.savedKb} KB`;
    document.getElementById("saved-kb-pill").textContent = `${savedDisplay} ${t("savedLabel")}`;

    // Stage buttons active state
    document.querySelectorAll(".stage-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.stage === profile.stage);
    });

    // Context Hero updates
    document.getElementById("hero-framework-tag").textContent = `${stageMeta.name} (${stageMeta.range}) · ${stageMeta.framework}`;
    document.getElementById("hero-payload-tag").textContent = state.dataSaver
      ? "Data-Saver On · Text-First (~45 KB)"
      : `2G-Ready · ~${BASE_FOOTPRINT_KB} KB gzip`;
    document.getElementById("stage-focus-line").textContent = stageMeta.focus;

    document.getElementById("stat-cached-count").textContent = `${profile.cachedPacks.length} packs`;
    document.getElementById("stat-completed-count").textContent = `${profile.completedLessons.length} / ${CURRICULUM_MODULES.length}`;
    document.getElementById("stat-badges-count").textContent = String(profile.badges.length);
    const qTotal = profile.quizHistory.total || 0;
    const qAcc = qTotal > 0 ? Math.round((profile.quizHistory.correct / qTotal) * 100) : 0;
    document.getElementById("stat-quiz-accuracy").textContent = qTotal > 0 ? `${qAcc}%` : "—";
  }

  function switchTab(tabId) {
    state.activeTab = tabId;
    saveState();

    document.querySelectorAll(".tab-btn").forEach((btn) => {
      const isMatch = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isMatch);
      btn.setAttribute("aria-selected", String(isMatch));
    });

    document.querySelectorAll(".tab-panel").forEach((panel) => {
      const isMatch = panel.id === `panel-${tabId}`;
      panel.classList.toggle("active", isMatch);
      panel.hidden = !isMatch;
    });

    if (tabId === "mentor") renderMentorView();
    if (tabId === "lab") renderProjectLab();
    if (tabId === "explorer") renderExplorerView();
    if (tabId === "judge") renderJudgeView();
  }

  /* ------------------------------------------------------------------------
     Curriculum & Offline Lesson Pack Simulator
     ------------------------------------------------------------------------ */
  function renderCurriculumView() {
    const profile = getActiveProfile();
    const activeStream = STREAMS[profile.stream] || STREAMS.science;
    const stageMeta = EDUCATION_STAGES[profile.stage] || EDUCATION_STAGES.secondary;

    // Render 5 Stream Selector Pills
    const streamContainer = document.getElementById("stream-selector");
    streamContainer.innerHTML = Object.values(STREAMS)
      .map((s) => {
        const mods = CURRICULUM_MODULES.filter((m) => m.stream === s.id && m.stage === profile.stage);
        const cachedInStream = mods.filter((m) => profile.cachedPacks.includes(m.id)).length;
        const isActive = s.id === profile.stream;
        return `
          <button
            type="button"
            role="tab"
            aria-selected="${isActive}"
            class="stream-pill ${isActive ? "active" : ""}"
            data-stream="${s.id}"
            style="--stream-accent:${s.accent}; --stream-soft:${s.softBg};"
          >
            <span class="stream-icon-wrap" style="background-color:${s.accent};">
              ${STREAM_SVGS[s.id]}
            </span>
            <span class="stream-pill-meta">
              <strong>${escapeHtml(s.name)}</strong>
              <small>${mods.length} modules · ${cachedInStream}/${mods.length} offline</small>
            </span>
          </button>
        `;
      })
      .join("");

    // Render Active Stream Summary Strip
    const stageModules = CURRICULUM_MODULES.filter(
      (m) => m.stream === profile.stream && m.stage === profile.stage
    );
    const totalStreamKb = stageModules.reduce((acc, m) => acc + m.packSizeKb, 0);
    const summaryBar = document.getElementById("stream-summary-bar");
    summaryBar.innerHTML = `
      <div>
        <strong>${escapeHtml(activeStream.name)}</strong> — ${escapeHtml(activeStream.tagline)}
      </div>
      <span class="size-tag">${escapeHtml(stageMeta.range)} · Pack size: ${totalStreamKb} KB</span>
    `;

    // Render Modules Grid
    const grid = document.getElementById("modules-grid");
    grid.innerHTML = stageModules
      .map((mod) => {
        const isCached = profile.cachedPacks.includes(mod.id);
        const isDone = profile.completedLessons.includes(mod.id);
        const isOpen = state.activeModuleId === mod.id;
        return `
          <article class="module-card ${isOpen ? "is-active" : ""}" data-module-id="${mod.id}">
            <div>
              <div class="module-meta-top">
                <span class="board-tag">${escapeHtml(mod.boardTag)}</span>
                <span class="size-tag">${mod.durationMin} min · ${mod.packSizeKb} KB</span>
              </div>
              <h3 class="module-title">${escapeHtml(mod.title)}</h3>
              <p class="module-summary">${escapeHtml(mod.summary)}</p>
              <div class="module-status-row">
                <span class="status-pill ${isCached ? "cached" : "uncached"}">
                  ${isCached ? t("downloadedPack") : t("onlinePack")}
                </span>
                ${isDone ? `<span class="status-pill done">${t("completedLabel")}</span>` : ""}
              </div>
            </div>
            <div class="module-actions">
              <button type="button" class="btn btn-sm btn-primary" data-action="open-module" data-id="${mod.id}">
                ${t("openLesson")}
              </button>
              <button type="button" class="btn btn-sm ${isCached ? "btn-success" : "btn-outline"}" data-action="toggle-cache" data-id="${mod.id}">
                ${isCached ? t("downloadedPack") : t("downloadPack")}
              </button>
              <button type="button" class="btn btn-sm btn-outline" data-action="ask-module-mentor" data-id="${mod.id}">
                ${t("askMentorBtn")}
              </button>
            </div>
          </article>
        `;
      })
      .join("");

    renderLessonReader();
  }

  function renderLessonReader() {
    const reader = document.getElementById("lesson-reader");
    const profile = getActiveProfile();
    if (!state.activeModuleId) {
      reader.hidden = true;
      reader.innerHTML = "";
      return;
    }

    const mod = CURRICULUM_MODULES.find((m) => m.id === state.activeModuleId);
    if (!mod) {
      reader.hidden = true;
      return;
    }

    reader.hidden = false;
    const isCached = profile.cachedPacks.includes(mod.id);
    const isDone = profile.completedLessons.includes(mod.id);

    // Enforce honest Offline Simulator check
    if (state.offlineMode && !isCached) {
      const msg = t("lockedOfflineMsg").replace("{kb}", String(mod.packSizeKb));
      const streamMeta = STREAMS[mod.stream] || STREAMS.science;
    const yt = streamMeta.youtubeIntro;
    const ytTopicUrl = yt
      ? `https://www.youtube.com/results?search_query=${encodeURIComponent(`${yt.searchPrefix} ${mod.title}`)}`
      : "";
    const ytSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`;
    const youtubeCardHtml = yt
      ? `
        <div class="reader-callout reader-youtube-card">
          <div class="youtube-head">
            <h4>
              <span class="yt-icon" aria-hidden="true">${ytSvg}</span>
              ${escapeHtml(t("youtubeIntroHeading"))} · ${escapeHtml(streamMeta.name)}
            </h4>
            ${state.offlineMode ? `<span class="status-pill uncached">Needs Internet</span>` : ""}
          </div>
          <p style="margin:0 0 10px; font-size:0.88rem; color:var(--ink-secondary);">${escapeHtml(yt.description)}</p>
          <div class="youtube-actions">
            <a class="btn btn-sm btn-youtube ${state.offlineMode ? "is-offline-link" : ""}" href="${escapeHtml(yt.channelUrl)}" target="_blank" rel="noopener noreferrer">
              ${ytSvg}
              <span>${escapeHtml(t("watchSubjectIntro"))} (${escapeHtml(yt.title.split("—")[0].trim())})</span>
            </a>
            <a class="btn btn-sm btn-outline ${state.offlineMode ? "is-offline-link" : ""}" href="${escapeHtml(ytTopicUrl)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(t("watchTopicSearch"))}</span>
            </a>
          </div>
          ${state.offlineMode ? `<p class="youtube-note">${escapeHtml(t("youtubeOfflineNote"))}</p>` : ""}
          ${state.dataSaver ? `<p class="youtube-note">${escapeHtml(t("youtubeDataSaverNote"))}</p>` : ""}
        </div>
      `
      : "";

    reader.innerHTML = `
        <div class="reader-head">
          <div>
            <span class="board-tag">${escapeHtml(mod.boardTag)}</span>
            <h3 style="margin:6px 0 0;">${escapeHtml(mod.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm btn-outline" id="btn-close-reader">Close</button>
        </div>
        <div class="offline-locked-box">
          <strong>Offline Mode Lock</strong>
          <p style="margin:6px 0 12px;">${escapeHtml(msg)}</p>
          <button type="button" class="btn btn-sm btn-primary" id="btn-reader-go-online">
            Switch to Online &amp; Download (${mod.packSizeKb} KB)
          </button>
        </div>
      `;
      return;
    }

    const quizHtml = mod.quiz
      .map((item, qIdx) => {
        const qKey = `${profile.id}:${mod.id}:${qIdx}`;
        const prevChoice = state.answeredQuizKeys[qKey];
        const answered = typeof prevChoice === "number";
        const optionsHtml = item.options
          .map((opt, oIdx) => {
            let cls = "quiz-opt-btn";
            if (answered) {
              if (oIdx === item.answer) cls += " correct";
              else if (oIdx === prevChoice) cls += " wrong";
            }
            return `
              <button
                type="button"
                class="${cls}"
                data-action="answer-lesson-quiz"
                data-mod="${mod.id}"
                data-qidx="${qIdx}"
                data-oidx="${oIdx}"
                ${answered ? "disabled" : ""}
              >${escapeHtml(opt)}</button>
            `;
          })
          .join("");

        return `
          <div class="quiz-q-card">
            <strong>Q${qIdx + 1}. ${escapeHtml(item.q)}</strong>
            <div class="quiz-options">${optionsHtml}</div>
            ${
              answered
                ? `<p class="quiz-feedback"><strong>${prevChoice === item.answer ? "Correct!" : "Review:"}</strong> ${escapeHtml(item.explanation)}</p>`
                : ""
            }
          </div>
        `;
      })
      .join("");

    const streamMeta = STREAMS[mod.stream] || STREAMS.science;
    const yt = streamMeta.youtubeIntro;
    const ytTopicUrl = yt
      ? `https://www.youtube.com/results?search_query=${encodeURIComponent(`${yt.searchPrefix} ${mod.title}`)}`
      : "";
    const ytSvg = `<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8zM9.6 15.6V8.4l6.3 3.6-6.3 3.6z"/></svg>`;
    const youtubeCardHtml = yt
      ? `
        <div class="reader-callout reader-youtube-card">
          <div class="youtube-head">
            <h4>
              <span class="yt-icon" aria-hidden="true">${ytSvg}</span>
              ${escapeHtml(t("youtubeIntroHeading"))} · ${escapeHtml(streamMeta.name)}
            </h4>
            ${state.offlineMode ? `<span class="status-pill uncached">Needs Internet</span>` : ""}
          </div>
          <p style="margin:0 0 10px; font-size:0.88rem; color:var(--ink-secondary);">${escapeHtml(yt.description)}</p>
          <div class="youtube-actions">
            <a class="btn btn-sm btn-youtube ${state.offlineMode ? "is-offline-link" : ""}" href="${escapeHtml(yt.channelUrl)}" target="_blank" rel="noopener noreferrer">
              ${ytSvg}
              <span>${escapeHtml(t("watchSubjectIntro"))} (${escapeHtml(yt.title.split("—")[0].trim())})</span>
            </a>
            <a class="btn btn-sm btn-outline ${state.offlineMode ? "is-offline-link" : ""}" href="${escapeHtml(ytTopicUrl)}" target="_blank" rel="noopener noreferrer">
              <span>${escapeHtml(t("watchTopicSearch"))}</span>
            </a>
          </div>
          ${state.offlineMode ? `<p class="youtube-note">${escapeHtml(t("youtubeOfflineNote"))}</p>` : ""}
          ${state.dataSaver ? `<p class="youtube-note">${escapeHtml(t("youtubeDataSaverNote"))}</p>` : ""}
        </div>
      `
      : "";

    reader.innerHTML = `
      <div class="reader-head">
        <div>
          <span class="board-tag">${escapeHtml(mod.boardTag)} · ${mod.packSizeKb} KB</span>
          <h3 style="margin:6px 0 4px;">${escapeHtml(mod.title)}</h3>
          <p class="section-desc">${escapeHtml(mod.summary)}</p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:8px;">
          <button type="button" class="btn btn-sm ${isCached ? "btn-success" : "btn-outline"}" data-action="toggle-cache" data-id="${mod.id}">
            ${isCached ? t("downloadedPack") : t("downloadPack")}
          </button>
          <button type="button" class="btn btn-sm ${isDone ? "btn-success" : "btn-primary"}" data-action="toggle-complete-lesson" data-id="${mod.id}">
            ${isDone ? t("completedLabel") : t("markComplete")}
          </button>
          <button type="button" class="btn btn-sm btn-secondary" data-action="ask-module-mentor" data-id="${mod.id}">
            ${t("askMentorBtn")}
          </button>
          <button type="button" class="btn btn-sm btn-outline" id="btn-close-reader">Close</button>
        </div>
      </div>

      <div class="reader-body-grid">
        <div style="display:grid; gap:12px;">
          <div class="reader-callout">
            <h4>Core Concepts</h4>
            <ul class="reader-concepts">
              ${mod.concepts.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
            </ul>
          </div>
          <div class="reader-callout">
            <h4>Everyday Indian Example</h4>
            <p style="margin:0; font-size:0.92rem;">${escapeHtml(mod.indianExample)}</p>
          </div>
          <div class="reader-callout">
            <h4>Low-Cost Hands-On Practice</h4>
            <p style="margin:0; font-size:0.92rem;">${escapeHtml(mod.activity)}</p>
          </div>
          ${youtubeCardHtml}
        </div>

        <div class="quiz-box">
          <h4 style="margin:0 0 10px;">Quick Concept Check</h4>
          ${quizHtml}
        </div>
      </div>
    `;
  }

  function toggleModuleCache(modId) {
    const profile = getActiveProfile();
    const mod = CURRICULUM_MODULES.find((m) => m.id === modId);
    if (!mod) return;

    const idx = profile.cachedPacks.indexOf(modId);
    if (idx >= 0) {
      profile.cachedPacks.splice(idx, 1);
      showToast(`Removed "${mod.title}" from offline cache.`);
    } else {
      if (state.offlineMode) {
        showToast("Switch Online first to download new packs.");
        return;
      }
      profile.cachedPacks.push(modId);
      addSavedKb(mod.packSizeKb);
      showToast(`Saved "${mod.title}" (${mod.packSizeKb} KB) for offline study.`);
    }
    saveState();
    updateTopbarStatus();
    renderCurriculumView();
  }

  function cacheEntireActiveStream() {
    if (state.offlineMode) {
      showToast("Offline Simulator is ON. Switch Online to cache packs.");
      return;
    }
    const profile = getActiveProfile();
    const mods = CURRICULUM_MODULES.filter((m) => m.stream === profile.stream && m.stage === profile.stage);
    let added = 0;
    let kbAdded = 0;
    mods.forEach((m) => {
      if (!profile.cachedPacks.includes(m.id)) {
        profile.cachedPacks.push(m.id);
        added++;
        kbAdded += m.packSizeKb;
      }
    });
    if (added > 0) {
      addSavedKb(kbAdded);
      showToast(`Cached ${added} offline packs (${kbAdded} KB) for ${STREAMS[profile.stream].shortName}.`);
    } else {
      showToast(`All ${STREAMS[profile.stream].shortName} packs for this stage are already cached!`);
    }
    saveState();
    updateTopbarStatus();
    renderCurriculumView();
  }

  function toggleCompleteLesson(modId) {
    const profile = getActiveProfile();
    const idx = profile.completedLessons.indexOf(modId);
    if (idx >= 0) {
      profile.completedLessons.splice(idx, 1);
      showToast("Lesson marked incomplete.");
    } else {
      profile.completedLessons.push(modId);
      if (profile.completedLessons.length >= 3 && !profile.badges.includes("Steady Scholar")) {
        profile.badges.push("Steady Scholar");
      }
      showToast("Lesson marked completed! Progress saved.");
    }
    saveState();
    updateTopbarStatus();
    renderCurriculumView();
  }

  /* ------------------------------------------------------------------------
     Interactive Multi-Disciplinary AI Socratic Mentor
     ------------------------------------------------------------------------ */
  function buildMentorWelcomeText(profile) {
    const stageMeta = EDUCATION_STAGES[profile.stage];
    const streamMeta = STREAMS[profile.stream];
    const langMeta = LANGUAGES[profile.lang] || LANGUAGES.en;
    return `${langMeta.greeting} I am your VidyaSetu Socratic Mentor for **${stageMeta.name} (${stageMeta.range})** in **${streamMeta.name}**.\n\nAsk me about any concept, pick a lesson topic on the left, or tap a Smart Prompt Chip to explore with village examples and mini-quizzes.`;
  }

  function getProfileChatHistory() {
    const profile = getActiveProfile();
    const existing = state.chatHistories[profile.id];
    if (!existing || existing.length === 0) {
      state.chatHistories[profile.id] = [
        {
          role: "mentor",
          source: "Offline Socratic Engine",
          text: buildMentorWelcomeText(profile)
        }
      ];
    } else if (existing.length === 1 && existing[0].role === "mentor" && !existing[0].quiz) {
      existing[0].text = buildMentorWelcomeText(profile);
    }
    return state.chatHistories[profile.id];
  }

  function renderMentorView() {
    const profile = getActiveProfile();
    const stageMeta = EDUCATION_STAGES[profile.stage];
    const streamMeta = STREAMS[profile.stream];
    const langMeta = LANGUAGES[profile.lang] || LANGUAGES.en;
    const hasKey = Boolean(getActiveApiKey());
    const liveActive = hasKey && !state.offlineMode;

    const badge = document.getElementById("mentor-engine-badge");
    badge.textContent = liveActive ? "Gemini Live API Ready" : "Offline Socratic Engine";
    badge.classList.toggle("live-api", liveActive);

    document.getElementById("mentor-tone-note").textContent = stageMeta.mentorTone;
    document.getElementById("mentor-stream-select").value = profile.stream;
    document.getElementById("chat-context-label").textContent =
      `${stageMeta.name} (${stageMeta.range}) · ${streamMeta.name} · ${langMeta.native}`;

    // Render topic shortcuts for current stage + stream
    const topicMods = CURRICULUM_MODULES.filter(
      (m) => m.stage === profile.stage && m.stream === profile.stream
    );
    document.getElementById("mentor-topic-pills").innerHTML = topicMods
      .map(
        (m) => `
        <button type="button" class="topic-pill" data-action="mentor-topic" data-title="${escapeHtml(m.title)}">
          ${escapeHtml(m.title)}
        </button>`
      )
      .join("");

    renderChatMessages();
  }

  function formatMentorText(raw) {
    const safe = escapeHtml(raw);
    return safe
      .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
      .replace(/\n/g, "<br>");
  }

  function renderChatMessages() {
    const container = document.getElementById("chat-messages");
    const history = getProfileChatHistory();
    const messagesHtml = history
      .map((msg, idx) => {
        const isUser = msg.role === "user";
        let quizHtml = "";
        if (!isUser && msg.quiz) {
          quizHtml = `
            <div class="chat-inline-quiz">
              ${msg.quiz.options
                .map(
                  (opt, oIdx) => `
                <button
                  type="button"
                  class="quiz-opt-btn ${msg.quizAnswered === oIdx ? (oIdx === msg.quiz.answer ? "correct" : "wrong") : ""}"
                  data-action="chat-quiz-answer"
                  data-msg-idx="${idx}"
                  data-opt-idx="${oIdx}"
                  ${typeof msg.quizAnswered === "number" ? "disabled" : ""}
                >${escapeHtml(opt)}</button>`
                )
                .join("")}
            </div>
          `;
        }
        return `
          <div class="chat-msg ${isUser ? "user" : "mentor"}">
            <div class="chat-msg-meta">
              <span>${isUser ? escapeHtml(getActiveProfile().name) : "VidyaSetu Mentor"}</span>
              ${!isUser && msg.source ? `<span>· ${escapeHtml(msg.source)}</span>` : ""}
            </div>
            <div>${formatMentorText(msg.text)}</div>
            ${quizHtml}
          </div>
        `;
      })
      .join("");

    const thinkingHtml = isMentorSending
      ? `
        <div class="chat-msg mentor chat-msg-thinking" aria-live="polite">
          <div class="chat-msg-meta"><span>VidyaSetu Mentor</span><span>· Thinking...</span></div>
          <div>Crafting a Socratic guide for your question...</div>
        </div>
      `
      : "";

    container.innerHTML = messagesHtml + thinkingHtml;
    const sendBtn = document.querySelector("#chat-form button[type='submit']");
    if (sendBtn) sendBtn.disabled = isMentorSending;
    container.scrollTop = container.scrollHeight;
  }

  function findBestModuleForPrompt(promptText, profile) {
    const lower = promptText.toLowerCase();
    const candidates = CURRICULUM_MODULES.filter((m) => m.stage === profile.stage);
    const streamCandidates = candidates.filter((m) => m.stream === profile.stream);

    const scoreModule = (mod) => {
      let score = 0;
      if (mod.stream === profile.stream) score += 2;
      if (lower.includes(mod.title.toLowerCase())) score += 8;
      (mod.keywords || []).forEach((kw) => {
        if (lower.includes(kw.toLowerCase())) score += 4;
      });
      mod.title
        .toLowerCase()
        .split(/\W+/)
        .filter((w) => w.length > 3)
        .forEach((word) => {
          if (lower.includes(word)) score += 2;
        });
      return score;
    };

    const sorted = [...candidates].sort((a, b) => scoreModule(b) - scoreModule(a));
    if (sorted.length > 0 && scoreModule(sorted[0]) > 2) {
      return sorted[0];
    }
    return streamCandidates[0] || CURRICULUM_MODULES[0];
  }

  function generateOfflineSocraticReply(promptText, chipKind) {
    const profile = getActiveProfile();
    const langMeta = LANGUAGES[profile.lang] || LANGUAGES.en;
    const labels = langMeta.mentorLabels || LANGUAGES.en.mentorLabels;
    const stageMeta = EDUCATION_STAGES[profile.stage];
    const streamMeta = STREAMS[profile.stream];
    const lower = promptText.toLowerCase();

    const matchedMod = findBestModuleForPrompt(promptText, profile);
    const matchedProj =
      ZERO_COST_PROJECTS.find((p) => p.stream === profile.stream && p.stages.includes(profile.stage)) ||
      ZERO_COST_PROJECTS.find((p) => p.stream === profile.stream) ||
      ZERO_COST_PROJECTS[0];
    const roadmap = CAREER_ROADMAPS[profile.stream];

    // Determine intent from chip OR natural language keywords
    const isQuizIntent = chipKind === "quiz" || /\b(quiz|test me|question|mcq)\b/i.test(lower);
    const isProjectIntent = chipKind === "project" || /\b(project|experiment|practical|zero[- ]cost|build|diy)\b/i.test(lower);
    const isCareerIntent = chipKind === "career" || /\b(career|job|exam|scholarship|future|degree|scope)\b/i.test(lower);
    const isExampleIntent = chipKind === "example" || /\b(example|village|daily life|analogy|story)\b/i.test(lower);

    if (isQuizIntent && matchedMod && matchedMod.quiz && matchedMod.quiz.length > 0) {
      const qObj = matchedMod.quiz[Math.floor(Math.random() * matchedMod.quiz.length)];
      return {
        source: "Offline Socratic Engine",
        text: `${langMeta.greeting}\n\n**${matchedMod.title}** (${stageMeta.range}):\n\n**Q:** ${qObj.q}\n\n${labels.quizPrompt}`,
        quiz: qObj
      };
    }

    if (isProjectIntent && matchedProj) {
      return {
        source: "Offline Socratic Engine",
        text: `${langMeta.greeting}\n\n**${labels.project}** — **${stageMeta.name}** (${streamMeta.name}):\n\n**${matchedProj.title}** (~${matchedProj.timeMin} min)\n• **${labels.materials}:** ${matchedProj.materials.join("; ")}\n• **${labels.firstStep}:** ${matchedProj.steps[0]}\n• **${labels.goal}:** ${matchedProj.nepOutcome}\n\n${langMeta.socraticClosing}`
      };
    }

    if (isCareerIntent && roadmap) {
      return {
        source: "Offline Socratic Engine",
        text: `${langMeta.greeting}\n\n**${labels.career}** — **${roadmap.title}** (${stageMeta.range}):\n\n• **${labels.exams}:** ${roadmap.steps[1].detail}\n• **${labels.scholarships}:** ${roadmap.steps[2].detail}\n• **${labels.careers}:** ${roadmap.steps[3].detail}\n\n${langMeta.socraticClosing}`
      };
    }

    if (isExampleIntent && matchedMod) {
      const stagePrefix =
        profile.stage === "primary"
          ? "Imagine observing this right outside your kitchen or courtyard:"
          : profile.stage === "secondary"
          ? `Notice how this ${matchedMod.boardTag} concept works in everyday Indian life:`
          : `At the ${stageMeta.range} level, notice the practical field mechanics here:`;

      return {
        source: "Offline Socratic Engine",
        text: `${langMeta.greeting}\n\n${stagePrefix}\n\n**${matchedMod.title}**\n• **${labels.example}:** ${matchedMod.indianExample}\n• **${labels.keyIdea}:** ${matchedMod.concepts[0]}\n• **${labels.tryThis}:** ${matchedMod.activity}\n\n${langMeta.socraticClosing}`
      };
    }

    // Default Socratic Concept Tutor Reply
    return {
      source: "Offline Socratic Engine",
      text: `${langMeta.greeting}\n\n**${matchedMod.title}** (${matchedMod.boardTag}):\n\n1. ${matchedMod.concepts[0]}\n2. ${matchedMod.concepts[1]}\n\n**${labels.example}:** ${matchedMod.indianExample}\n\n${langMeta.socraticClosing}`
    };
  }

  async function callGeminiSocratic(promptText) {
    const apiKey = getActiveApiKey();
    const model = getActiveModel();
    const profile = getActiveProfile();
    const stageMeta = EDUCATION_STAGES[profile.stage];
    const streamMeta = STREAMS[profile.stream];
    const langMeta = LANGUAGES[profile.lang] || LANGUAGES.en;

    const systemInstruction = [
      `You are VidyaSetu AI, a patient, encouraging Indian Socratic mentor helping a student in a rural or low-resource setting.`,
      `Student Profile: ${profile.name}, Stage: ${stageMeta.name} (${stageMeta.range}, ${stageMeta.framework}).`,
      `Stream Focus: ${streamMeta.name}.`,
      `Tone Rule: ${stageMeta.mentorTone}`,
      `Language Rule: Respond clearly in ${langMeta.native} (${langMeta.code}). If using a non-English script, keep technical board terms readable in parentheses.`,
      `Pedagogy Rules: Use relatable Indian daily-life examples (farming, local markets, kitchen science, Kabaddi/Cricket, Gram Panchayat). Never dump huge walls of text; keep response concise (<170 words) and ALWAYS end with 1 thoughtful Socratic follow-up question.`
    ].join(" ");

    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent?key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        system_instruction: { parts: [{ text: systemInstruction }] },
        contents: [{ role: "user", parts: [{ text: promptText }] }],
        generationConfig: { temperature: 0.65, maxOutputTokens: 320 }
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }
    const data = await response.json();
    const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
    if (!text) throw new Error("Empty Gemini response");
    return { source: `Gemini Live (${model})`, text: text.trim() };
  }

  async function sendMentorMessage(promptText, chipKind = null) {
    const trimmed = promptText.trim();
    if (!trimmed || isMentorSending) return;

    const profile = getActiveProfile();
    const history = getProfileChatHistory();
    history.push({ role: "user", text: trimmed });
    saveState();
    renderChatMessages();

    const apiKey = getActiveApiKey();
    const shouldCallLive = !state.offlineMode && Boolean(apiKey) && chipKind !== "quiz";

    isMentorSending = true;
    renderChatMessages();
    try {
      let reply;
      if (shouldCallLive) {
        try {
          reply = await callGeminiSocratic(trimmed);
        } catch (err) {
          const fallback = generateOfflineSocraticReply(trimmed, chipKind);
          reply = {
            ...fallback,
            source: "Offline Fallback (API unavailable)",
            text: `${fallback.text}\n\n*(Live API fallback triggered: ${err.message})*`
          };
        }
      } else {
        reply = generateOfflineSocraticReply(trimmed, chipKind);
      }

      history.push({
        role: "mentor",
        source: reply.source,
        text: reply.text,
        quiz: reply.quiz || null
      });
      if (state.dataSaver) addSavedKb(8);
      saveState();
    } finally {
      isMentorSending = false;
      renderChatMessages();
    }
  }

  /* ------------------------------------------------------------------------
     Zero-Cost Practical Project Generator ("Resource-Aware Lab")
     ------------------------------------------------------------------------ */
  function getMatchingProjects() {
    const profile = getActiveProfile();
    const selectedSet = new Set(state.selectedResources);

    return ZERO_COST_PROJECTS.filter((proj) => {
      if (state.labStreamFilter !== "all" && proj.stream !== state.labStreamFilter) {
        return false;
      }
      return proj.requiredResources.every((req) => selectedSet.has(req));
    }).sort((a, b) => {
      const aStage = a.stages.includes(profile.stage) ? 1 : 0;
      const bStage = b.stages.includes(profile.stage) ? 1 : 0;
      return bStage - aStage;
    });
  }

  function renderProjectLab() {
    const profile = getActiveProfile();
    const checklistEl = document.getElementById("resource-checklist");
    checklistEl.innerHTML = RESOURCES.map((res) => {
      const checked = state.selectedResources.includes(res.id);
      return `
        <label class="resource-check-item">
          <input type="checkbox" data-resource="${res.id}" ${checked ? "checked" : ""} />
          <span>
            <strong>${escapeHtml(res.label)}</strong>
            <small>${escapeHtml(res.hint)}</small>
          </span>
        </label>
      `;
    }).join("");

    document.getElementById("lab-stream-select").value = state.labStreamFilter;

    const matches = getMatchingProjects();
    const featuredBox = document.getElementById("featured-project-box");
    const featured = matches.find((p) => p.id === state.featuredProjectId);

    if (featured) {
      const done = profile.completedProjects.includes(featured.id);
      featuredBox.hidden = false;
      featuredBox.innerHTML = `
        <div style="display:flex; flex-wrap:wrap; justify-content:space-between; gap:10px; align-items:center;">
          <div>
            <span class="cost-pill">Tailored ₹0 Match · ${escapeHtml(STREAMS[featured.stream].name)}</span>
            <h3 style="margin:6px 0 4px;">${escapeHtml(featured.title)}</h3>
          </div>
          <button type="button" class="btn btn-sm ${done ? "btn-success" : "btn-primary"}" data-action="toggle-complete-project" data-id="${featured.id}">
            ${done ? `Badge Earned: ${escapeHtml(featured.badgeName)}` : "Mark Project Completed"}
          </button>
        </div>
        <p style="margin:6px 0; font-size:0.88rem;"><strong>NEP Outcome:</strong> ${escapeHtml(featured.nepOutcome)}</p>
        <div class="materials-list">
          ${featured.materials.map((m) => `<span class="material-chip">${escapeHtml(m)}</span>`).join("")}
        </div>
        <ol class="project-steps">
          ${featured.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
        </ol>
      `;
    } else {
      featuredBox.hidden = true;
      featuredBox.innerHTML = "";
    }

    const grid = document.getElementById("projects-grid");
    if (matches.length === 0) {
      grid.innerHTML = `
        <div class="project-card" style="grid-column: 1 / -1;">
          <h3>No projects match current resource selection</h3>
          <p class="section-desc">Try checking at least <strong>Pen &amp; Paper</strong> or <strong>Household / Kitchen items</strong>, or switch Stream Filter to All 5 Streams.</p>
        </div>
      `;
    } else {
      grid.innerHTML = matches
        .map((proj) => {
          const done = profile.completedProjects.includes(proj.id);
          const stageFit = proj.stages.includes(profile.stage);
          const sMeta = STREAMS[proj.stream];
          return `
            <article class="project-card">
              <div>
                <div class="project-badges-top">
                  <span class="board-tag" style="color:${sMeta.accent};">${escapeHtml(sMeta.shortName)}</span>
                  <span class="cost-pill">₹0 Cost · ${proj.timeMin}m</span>
                  ${stageFit ? `<span class="status-pill cached">Stage Match</span>` : ""}
                </div>
                <h3 class="module-title">${escapeHtml(proj.title)}</h3>
                <p class="module-summary">${escapeHtml(proj.nepOutcome)}</p>
                <div class="materials-list">
                  ${proj.materials.map((m) => `<span class="material-chip">${escapeHtml(m)}</span>`).join("")}
                </div>
                <ol class="project-steps">
                  ${proj.steps.map((s) => `<li>${escapeHtml(s)}</li>`).join("")}
                </ol>
              </div>
              <div class="module-actions">
                <button type="button" class="btn btn-sm ${done ? "btn-success" : "btn-primary"}" data-action="toggle-complete-project" data-id="${proj.id}">
                  ${done ? "Completed · Badge Earned" : "Mark Project Completed"}
                </button>
              </div>
            </article>
          `;
        })
        .join("");
    }

    renderPortfolioSidebar();
  }

  function renderPortfolioSidebar() {
    const profile = getActiveProfile();
    const stageMeta = EDUCATION_STAGES[profile.stage];

    document.getElementById("portfolio-summary").innerHTML = `
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:8px;">
        <span class="avatar-dot" style="background-color:${profile.avatarBg}; width:34px; height:34px; font-size:0.85rem;">
          ${escapeHtml(profile.initials)}
        </span>
        <div>
          <strong>${escapeHtml(profile.name)}</strong>
          <div style="font-size:0.78rem; color:var(--ink-muted);">${escapeHtml(stageMeta.name)} (${escapeHtml(stageMeta.range)})</div>
        </div>
      </div>
      <div style="font-size:0.84rem; color:var(--ink-secondary); font-variant-numeric:tabular-nums;">
        <strong>${profile.completedProjects.length}</strong> zero-cost projects · <strong>${profile.completedLessons.length}</strong> lessons · <strong>${profile.badges.length}</strong> badges
      </div>
    `;

    const badgesGrid = document.getElementById("portfolio-badges");
    if (profile.badges.length === 0) {
      badgesGrid.innerHTML = `<p class="section-desc">Complete any zero-cost project to earn your first skill badge!</p>`;
    } else {
      badgesGrid.innerHTML = profile.badges
        .map(
          (b) => `
          <div class="badge-tile">
            ${BADGE_SVG}
            <span>${escapeHtml(b)}</span>
          </div>`
        )
        .join("");
    }

    const listEl = document.getElementById("portfolio-projects-list");
    if (profile.completedProjects.length === 0) {
      listEl.innerHTML = `<li>No completed projects recorded yet.</li>`;
    } else {
      listEl.innerHTML = profile.completedProjects
        .map((pid) => {
          const proj = ZERO_COST_PROJECTS.find((p) => p.id === pid);
          return proj ? `<li><strong>${escapeHtml(proj.title)}</strong> (${escapeHtml(STREAMS[proj.stream].shortName)})</li>` : "";
        })
        .join("");
    }
  }

  function toggleCompleteProject(projId) {
    const profile = getActiveProfile();
    const proj = ZERO_COST_PROJECTS.find((p) => p.id === projId);
    if (!proj) return;

    const idx = profile.completedProjects.indexOf(projId);
    if (idx >= 0) {
      profile.completedProjects.splice(idx, 1);
      profile.badges = profile.badges.filter((b) => b !== proj.badgeName);
      showToast(`Removed "${proj.title}" from completed projects.`);
    } else {
      profile.completedProjects.push(projId);
      if (!profile.badges.includes(proj.badgeName)) {
        profile.badges.push(proj.badgeName);
      }
      showToast(`Earned badge: "${proj.badgeName}"!`);
    }
    saveState();
    updateTopbarStatus();
    renderProjectLab();
  }

  /* ------------------------------------------------------------------------
     Curiosity Explorer (4-Question Assessment) & Career Roadmap
     ------------------------------------------------------------------------ */
  function renderExplorerView() {
    const profile = getActiveProfile();
    const body = document.getElementById("curiosity-body");
    const stepPill = document.getElementById("curiosity-step-pill");

    if (profile.talentBlendKey && STREAM_BLENDS[profile.talentBlendKey]) {
      const blend = STREAM_BLENDS[profile.talentBlendKey];
      const [s1, s2] = profile.talentBlendKey.split("+");
      stepPill.textContent = "Result Ready";
      body.innerHTML = `
        <div class="blend-result-card">
          <div style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:8px;">
            <span class="board-tag">${escapeHtml(STREAMS[s1].name)}</span>
            <span class="board-tag">+</span>
            <span class="board-tag">${escapeHtml(STREAMS[s2].name)}</span>
          </div>
          <h3 style="margin:0 0 8px; color:var(--brand);">${escapeHtml(blend.title)}</h3>
          <p style="margin:0 0 10px; font-size:0.92rem;">${escapeHtml(blend.summary)}</p>
          <p style="margin:0 0 8px; font-size:0.86rem;"><strong>Indian Career Matches:</strong> ${blend.careers.map(escapeHtml).join(" · ")}</p>
          <p style="margin:0 0 14px; font-size:0.86rem; color:var(--green);"><strong>Next Step:</strong> ${escapeHtml(blend.starterTip)}</p>
          <div style="display:flex; flex-wrap:wrap; gap:8px;">
            <button type="button" class="btn btn-sm btn-primary" data-action="explorer-to-roadmap" data-stream="${s1}">
              View ${escapeHtml(STREAMS[s1].shortName)} Roadmap
            </button>
            <button type="button" class="btn btn-sm btn-secondary" data-action="explorer-to-mentor" data-blend="${escapeHtml(blend.title)}">
              Ask AI Mentor About This Path
            </button>
            <button type="button" class="btn btn-sm btn-outline" id="btn-retake-curiosity">
              Retake Assessment
            </button>
          </div>
        </div>
      `;
    } else {
      const qIndex = Math.min(state.curiosityStep, CURIOSITY_QUESTIONS.length - 1);
      const q = CURIOSITY_QUESTIONS[qIndex];
      const pct = Math.round(((qIndex + 1) / CURIOSITY_QUESTIONS.length) * 100);
      stepPill.textContent = `Question ${qIndex + 1} of ${CURIOSITY_QUESTIONS.length}`;

      body.innerHTML = `
        <div class="curiosity-progress-track" aria-hidden="true">
          <div class="curiosity-progress-fill" style="width:${pct}%;"></div>
        </div>
        <h3 style="margin:0 0 6px; font-size:1.05rem;">${escapeHtml(q.question)}</h3>
        <div class="curiosity-options">
          ${q.options
            .map(
              (opt, idx) => `
            <button type="button" class="curiosity-opt-btn ${Array.isArray(state.curiosityAnswers) && state.curiosityAnswers[qIndex] === idx ? "is-selected" : ""}" data-action="answer-curiosity" data-opt="${idx}">
              ${escapeHtml(opt.text)}
            </button>`
            )
            .join("")}
        </div>
        ${
          qIndex > 0
            ? `<div style="margin-top:12px;"><button type="button" class="btn btn-sm btn-outline" id="btn-curiosity-prev">Back</button></div>`
            : ""
        }
      `;
    }

    renderCareerRoadmap();
  }

  function recomputeCuriosityScores() {
    const scores = { arts: 0, commerce: 0, science: 0, engineering: 0, sports: 0 };
    (state.curiosityAnswers || []).forEach((optIdx, qIdx) => {
      const q = CURIOSITY_QUESTIONS[qIdx];
      const opt = q && q.options[optIdx];
      if (!opt) return;
      opt.streams.forEach((s) => {
        scores[s] = (scores[s] || 0) + 1;
      });
    });
    state.curiosityScores = scores;
    return scores;
  }

  function answerCuriosityOption(optIdx) {
    const q = CURIOSITY_QUESTIONS[state.curiosityStep];
    if (!q || !q.options[optIdx]) return;

    if (!Array.isArray(state.curiosityAnswers)) state.curiosityAnswers = [];
    state.curiosityAnswers[state.curiosityStep] = optIdx;
    const scores = recomputeCuriosityScores();

    if (state.curiosityStep < CURIOSITY_QUESTIONS.length - 1) {
      state.curiosityStep += 1;
    } else {
      const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
      const pairKey = [sorted[0][0], sorted[1][0]].sort().join("+");
      const profile = getActiveProfile();
      profile.talentBlendKey = STREAM_BLENDS[pairKey] ? pairKey : "science+engineering";
      state.careerStream = sorted[0][0];
      showToast("Hidden talent profile discovered!");
    }
    saveState();
    renderExplorerView();
  }

  function renderCareerRoadmap() {
    const pillsEl = document.getElementById("career-stream-pills");
    pillsEl.innerHTML = Object.values(STREAMS)
      .map(
        (s) => `
        <button type="button" class="career-pill ${state.careerStream === s.id ? "active" : ""}" data-career-stream="${s.id}">
          ${escapeHtml(s.shortName)}
        </button>`
      )
      .join("");

    const roadmap = CAREER_ROADMAPS[state.careerStream] || CAREER_ROADMAPS.science;
    document.getElementById("career-roadmap-timeline").innerHTML = `
      <h3 style="margin:0 0 4px; font-size:1rem;">${escapeHtml(roadmap.title)}</h3>
      ${roadmap.steps
        .map(
          (st, i) => `
        <div class="timeline-step">
          <span class="timeline-num">${i + 1}</span>
          <div>
            <strong style="display:block; font-size:0.9rem;">${escapeHtml(st.stage)}</strong>
            <span style="font-size:0.86rem; color:var(--ink-secondary);">${escapeHtml(st.detail)}</span>
          </div>
        </div>`
        )
        .join("")}
    `;
  }

  /* ------------------------------------------------------------------------
     Hackathon Judge Demo Dashboard / Impact View
     ------------------------------------------------------------------------ */
  function renderJudgeView() {
    const profile = getActiveProfile();
    const totalCachedAll = state.profiles.reduce((sum, p) => sum + (p.cachedPacks?.length || 0), 0);
    const totalLessonsDone = state.profiles.reduce((sum, p) => sum + (p.completedLessons?.length || 0), 0);
    const totalProjectsDone = state.profiles.reduce((sum, p) => sum + (p.completedProjects?.length || 0), 0);
    const activeReadiness = Math.round((profile.cachedPacks.length / CURRICULUM_MODULES.length) * 100);

    document.getElementById("impact-metrics-row").innerHTML = `
      <div class="impact-kpi">
        <div class="impact-kpi-label">Initial Wire Footprint</div>
        <div class="impact-kpi-val">~${BASE_FOOTPRINT_KB} KB gzip</div>
        <div class="impact-kpi-note">299 KB raw · 96% lighter than a typical 2.5 MB React SPA</div>
      </div>
      <div class="impact-kpi">
        <div class="impact-kpi-label">Data-Saver Bandwidth Saved</div>
        <div class="impact-kpi-val">${state.savedKb} KB</div>
        <div class="impact-kpi-note">Text-first SVG shell + zero heavy media</div>
      </div>
      <div class="impact-kpi">
        <div class="impact-kpi-label">Active Profile Offline Cache</div>
        <div class="impact-kpi-val">${profile.cachedPacks.length} / ${CURRICULUM_MODULES.length}</div>
        <div class="impact-kpi-note">${activeReadiness}% total curriculum cached locally (${totalCachedAll} device-wide)</div>
      </div>
      <div class="impact-kpi">
        <div class="impact-kpi-label">Household Outcomes (${state.profiles.length} learners)</div>
        <div class="impact-kpi-val">${totalLessonsDone} lessons · ${totalProjectsDone} labs</div>
        <div class="impact-kpi-note">Isolated sibling progress on 1 shared device</div>
      </div>
    `;

    document.getElementById("household-analytics-body").innerHTML = state.profiles
      .map((p) => {
        const stg = EDUCATION_STAGES[p.stage] || EDUCATION_STAGES.secondary;
        const lng = LANGUAGES[p.lang] || LANGUAGES.en;
        const qTot = p.quizHistory?.total || 0;
        const acc = qTot > 0 ? `${Math.round((p.quizHistory.correct / qTot) * 100)}%` : "—";
        return `
          <tr>
            <td><strong>${escapeHtml(p.name)}</strong>${p.id === profile.id ? " (Active)" : ""}</td>
            <td>${escapeHtml(stg.range)}</td>
            <td>${escapeHtml(lng.native)}</td>
            <td class="num-col">${(p.cachedPacks || []).length}</td>
            <td class="num-col">${(p.completedLessons || []).length}</td>
            <td class="num-col">${(p.completedProjects || []).length}</td>
            <td class="num-col">${acc}</td>
          </tr>
        `;
      })
      .join("");
  }

  function runJudgeDemoPreset(presetId) {
    if (presetId === "meera-offline") {
      state.activeProfileId = "meera";
      const meera = getActiveProfile();
      meera.stage = "primary";
      meera.lang = "hi";
      meera.stream = "arts";
      state.offlineMode = true;
      state.dataSaver = false;
      state.activeModuleId = "arts-pri-1";
      saveState();
      applyTranslations();
      updateTopbarStatus();
      renderCurriculumView();
      switchTab("curriculum");
      showToast("Demo: Meera (Class 4, Hindi, Offline Simulator ON)");
    } else if (presetId === "aarav-datasaver") {
      state.activeProfileId = "aarav";
      const aarav = getActiveProfile();
      aarav.stage = "secondary";
      aarav.lang = "ta";
      aarav.stream = "science";
      state.offlineMode = false;
      state.dataSaver = true;
      addSavedKb(140);
      saveState();
      applyTranslations();
      updateTopbarStatus();
      renderCurriculumView();
      switchTab("mentor");
      showToast("Demo: Aarav (Class 9, Tamil, Data-Saver ON)");
    } else if (presetId === "karthik-ug") {
      state.activeProfileId = "karthik";
      const karthik = getActiveProfile();
      karthik.stage = "university";
      karthik.lang = "kn";
      karthik.stream = "engineering";
      state.offlineMode = false;
      state.dataSaver = false;
      state.labStreamFilter = "engineering";
      saveState();
      applyTranslations();
      updateTopbarStatus();
      renderCurriculumView();
      switchTab("lab");
      showToast("Demo: Karthik (UG Diploma, Kannada, Zero-Cost Lab)");
    }
  }

  /* ------------------------------------------------------------------------
     Shared-Device Student Profile Modal & Settings Modal
     ------------------------------------------------------------------------ */
  function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    if (id === "profile-modal") renderProfileModal();
    if (id === "settings-modal") renderSettingsModal();
    modal.hidden = false;
  }

  function closeModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.hidden = true;
    if (id === "profile-modal") {
      pendingPinProfileId = null;
      pendingPinAction = "switch";
      document.getElementById("pin-verify-form").hidden = true;
      document.getElementById("pin-verify-error").hidden = true;
    }
  }

  function renderProfileModal() {
    const active = getActiveProfile();
    document.getElementById("profile-list").innerHTML = state.profiles
      .map((p) => {
        const isCurrent = p.id === active.id;
        const stg = EDUCATION_STAGES[p.stage] || EDUCATION_STAGES.secondary;
        const pinHint = DEMO_PROFILE_IDS.has(p.id) ? ` (Demo: ${escapeHtml(p.pin)})` : "";
        return `
          <div class="profile-item ${isCurrent ? "active" : ""}">
            <div class="profile-item-left">
              <span class="avatar-dot" style="background-color:${p.avatarBg}; width:32px; height:32px;">${escapeHtml(p.initials)}</span>
              <div>
                <strong>${escapeHtml(p.name)}</strong>
                <div style="font-size:0.78rem; color:var(--ink-muted);">
                  ${escapeHtml(stg.range)} · ${p.cachedPacks.length} ${p.cachedPacks.length === 1 ? "offline pack" : "offline packs"} · ${p.badges.length} ${p.badges.length === 1 ? "badge" : "badges"}
                  ${p.pinEnabled ? ` · PIN Protected${pinHint}` : ""}
                </div>
              </div>
            </div>
            <div class="profile-item-actions">
              <button type="button" class="btn btn-sm btn-outline" data-action="toggle-profile-pin" data-id="${p.id}">
                ${p.pinEnabled ? "Disable PIN" : "Lock PIN"}
              </button>
              <button type="button" class="btn btn-sm ${isCurrent ? "btn-success" : "btn-primary"}" data-action="select-profile" data-id="${p.id}" ${isCurrent ? "disabled" : ""}>
                ${isCurrent ? "Active" : "Switch"}
              </button>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function finishSwitchProfile(target) {
    state.activeProfileId = target.id;
    state.activeModuleId = null;
    state.curiosityStep = 0;
    state.curiosityAnswers = [];
    state.curiosityScores = { arts: 0, commerce: 0, science: 0, engineering: 0, sports: 0 };
    saveState();
    closeModal("profile-modal");
    applyTranslations();
    updateTopbarStatus();
    renderCurriculumView();
    if (state.activeTab === "mentor") renderMentorView();
    if (state.activeTab === "lab") renderProjectLab();
    if (state.activeTab === "explorer") renderExplorerView();
    if (state.activeTab === "judge") renderJudgeView();
  }

  function promptPinForProfile(target, actionMode) {
    pendingPinProfileId = target.id;
    pendingPinAction = actionMode;
    const box = document.getElementById("pin-verify-form");
    const demoHint = DEMO_PROFILE_IDS.has(target.id) ? ` (Demo PIN: ${target.pin})` : "";
    const verb = actionMode === "disable-pin" ? "disable PIN lock for" : "unlock";
    document.getElementById("pin-verify-prompt").textContent =
      `Enter 4-digit PIN to ${verb} ${target.name}${demoHint}:`;
    document.getElementById("pin-verify-input").value = "";
    document.getElementById("pin-verify-error").hidden = true;
    box.hidden = false;
    document.getElementById("pin-verify-input").focus();
  }

  function activateProfile(profileId) {
    const target = state.profiles.find((p) => p.id === profileId);
    if (!target) return;

    if (target.pinEnabled && target.pin && target.id !== state.activeProfileId) {
      promptPinForProfile(target, "switch");
      return;
    }

    finishSwitchProfile(target);
    showToast(`Switched to ${target.name} (${EDUCATION_STAGES[target.stage].range}).`);
  }

  function renderSettingsModal() {
    const key = getActiveApiKey();
    const model = getActiveModel();
    document.getElementById("gemini-key-input").value = key;
    document.getElementById("gemini-model-select").value = model;
    document.getElementById("api-status-line").textContent = key
      ? `Current Mode: Gemini Live API Configured (${model})${state.offlineMode ? " — paused while Offline Simulator is ON" : ""}`
      : "Current Mode: Offline Socratic Engine Active (Zero API key required)";
  }

  /* ------------------------------------------------------------------------
     Event Wiring
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Stage switcher
    document.querySelector(".stage-selector").addEventListener("click", (e) => {
      const btn = e.target.closest(".stage-btn");
      if (!btn) return;
      const profile = getActiveProfile();
      profile.stage = btn.dataset.stage;
      state.activeModuleId = null;
      saveState();
      updateTopbarStatus();
      renderCurriculumView();
      if (state.activeTab === "mentor") renderMentorView();
      if (state.activeTab === "lab") renderProjectLab();
      if (state.activeTab === "explorer") renderExplorerView();
      if (state.activeTab === "judge") renderJudgeView();
      if (state.activeModuleId) renderLessonReader();
    });

    // Main workspace tabs + Left/Right keyboard accessibility
    const workspaceTabsEl = document.querySelector(".workspace-tabs");
    workspaceTabsEl.addEventListener("click", (e) => {
      const btn = e.target.closest(".tab-btn");
      if (!btn) return;
      switchTab(btn.dataset.tab);
    });
    workspaceTabsEl.addEventListener("keydown", (e) => {
      if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
      const tabs = [...workspaceTabsEl.querySelectorAll(".tab-btn")];
      const idx = tabs.indexOf(document.activeElement);
      if (idx < 0) return;
      e.preventDefault();
      const next = tabs[(idx + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
      next.focus();
      switchTab(next.dataset.tab);
    });

    // Language selector
    document.getElementById("lang-select").addEventListener("change", (e) => {
      const profile = getActiveProfile();
      profile.lang = e.target.value;
      saveState();
      applyTranslations();
      updateTopbarStatus();
      renderCurriculumView();
      if (state.activeTab === "mentor") renderMentorView();
      if (state.activeTab === "explorer") renderExplorerView();
      if (state.activeTab === "judge") renderJudgeView();
      showToast(`Language changed to ${LANGUAGES[profile.lang].native}`);
    });

    // Offline Simulator toggle
    document.getElementById("btn-offline-toggle").addEventListener("click", () => {
      state.offlineMode = !state.offlineMode;
      saveState();
      updateTopbarStatus();
      renderCurriculumView();
      if (state.activeTab === "mentor") renderMentorView();
      showToast(state.offlineMode ? "Offline Simulator ON — reading cached packs" : "Online Mode Restored");
    });

    // Data-Saver toggle
    document.getElementById("btn-datasaver-toggle").addEventListener("click", () => {
      state.dataSaver = !state.dataSaver;
      if (state.dataSaver) {
        if (!state.dataSaverInitialApplied) {
          state.dataSaverInitialApplied = true;
          addSavedKb(140);
        } else {
          saveState();
          updateTopbarStatus();
        }
        showToast("Data-Saver ON — lightweight text-first UI active");
      } else {
        saveState();
        updateTopbarStatus();
        showToast("Standard visual mode restored");
      }
      if (state.activeTab === "judge") renderJudgeView();
      if (state.activeModuleId) renderLessonReader();
    });

    // Hero buttons
    document.getElementById("btn-hero-mentor").addEventListener("click", () => switchTab("mentor"));
    document.getElementById("btn-hero-curiosity").addEventListener("click", () => switchTab("explorer"));

    // Curriculum panel actions
    document.getElementById("stream-selector").addEventListener("click", (e) => {
      const pill = e.target.closest(".stream-pill");
      if (!pill) return;
      const profile = getActiveProfile();
      profile.stream = pill.dataset.stream;
      state.activeModuleId = null;
      saveState();
      renderCurriculumView();
    });

    document.getElementById("btn-cache-stream").addEventListener("click", cacheEntireActiveStream);

    document.getElementById("panel-curriculum").addEventListener("click", (e) => {
      const target = e.target.closest("[data-action], #btn-close-reader, #btn-reader-go-online");
      if (!target) return;

      if (target.id === "btn-close-reader") {
        state.activeModuleId = null;
        saveState();
        renderCurriculumView();
        return;
      }

      if (target.id === "btn-reader-go-online") {
        state.offlineMode = false;
        if (state.activeModuleId) {
          const prof = getActiveProfile();
          const mod = CURRICULUM_MODULES.find((m) => m.id === state.activeModuleId);
          if (mod && !prof.cachedPacks.includes(mod.id)) {
            prof.cachedPacks.push(mod.id);
            addSavedKb(mod.packSizeKb);
          }
        }
        saveState();
        updateTopbarStatus();
        renderCurriculumView();
        return;
      }

      const action = target.dataset.action;
      const id = target.dataset.id;

      if (action === "open-module") {
        state.activeModuleId = id;
        saveState();
        renderCurriculumView();
        const reader = document.getElementById("lesson-reader");
        reader.scrollIntoView({ behavior: state.dataSaver ? "auto" : "smooth", block: "nearest" });
      } else if (action === "toggle-cache") {
        toggleModuleCache(id);
      } else if (action === "toggle-complete-lesson") {
        toggleCompleteLesson(id);
      } else if (action === "ask-module-mentor") {
        const mod = CURRICULUM_MODULES.find((m) => m.id === id);
        if (mod) {
          const profile = getActiveProfile();
          profile.stream = mod.stream;
          saveState();
          switchTab("mentor");
          sendMentorMessage(`Teach me "${mod.title}" using a simple everyday example and check my understanding.`, "example");
        }
      } else if (action === "answer-lesson-quiz") {
        const modId = target.dataset.mod;
        const qIdx = Number(target.dataset.qidx);
        const oIdx = Number(target.dataset.oidx);
        const profile = getActiveProfile();
        const qKey = `${profile.id}:${modId}:${qIdx}`;
        if (typeof state.answeredQuizKeys[qKey] === "number") return;

        const mod = CURRICULUM_MODULES.find((m) => m.id === modId);
        if (!mod || !mod.quiz[qIdx]) return;
        state.answeredQuizKeys[qKey] = oIdx;
        profile.quizHistory.total += 1;
        if (oIdx === mod.quiz[qIdx].answer) {
          profile.quizHistory.correct += 1;
        }
        saveState();
        updateTopbarStatus();
        renderLessonReader();
      }
    });

    // AI Mentor Panel Events
    document.getElementById("mentor-stream-select").addEventListener("change", (e) => {
      const profile = getActiveProfile();
      profile.stream = e.target.value;
      saveState();
      renderMentorView();
      renderCurriculumView();
    });

    document.getElementById("smart-prompt-chips").addEventListener("click", (e) => {
      const chip = e.target.closest(".chip-btn");
      if (!chip) return;
      const kind = chip.dataset.chip;
      const profile = getActiveProfile();
      const firstMod = CURRICULUM_MODULES.find((m) => m.stage === profile.stage && m.stream === profile.stream);
      const topicName = firstMod ? firstMod.title : STREAMS[profile.stream].name;
      const promptMap = {
        example: `Explain "${topicName}" using a village or daily-life Indian example.`,
        quiz: `Quiz me on "${topicName}"!`,
        project: `Suggest a zero-cost practical project in ${STREAMS[profile.stream].name}.`,
        career: `Show career paths and scholarships in India for ${STREAMS[profile.stream].name}.`
      };
      sendMentorMessage(promptMap[kind] || chip.textContent, kind);
    });

    document.getElementById("mentor-topic-pills").addEventListener("click", (e) => {
      const pill = e.target.closest("[data-action='mentor-topic']");
      if (!pill) return;
      sendMentorMessage(`Can you explain "${pill.dataset.title}" step by step?`);
    });

    document.getElementById("btn-clear-chat").addEventListener("click", () => {
      const profile = getActiveProfile();
      delete state.chatHistories[profile.id];
      saveState();
      renderMentorView();
    });

    document.getElementById("chat-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const input = document.getElementById("chat-input");
      const val = input.value;
      if (!val.trim()) return;
      input.value = "";
      sendMentorMessage(val);
    });

    document.getElementById("chat-messages").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action='chat-quiz-answer']");
      if (!btn) return;
      const msgIdx = Number(btn.dataset.msgIdx);
      const optIdx = Number(btn.dataset.optIdx);
      const history = getProfileChatHistory();
      const msg = history[msgIdx];
      if (!msg || !msg.quiz || typeof msg.quizAnswered === "number") return;

      msg.quizAnswered = optIdx;
      const profile = getActiveProfile();
      profile.quizHistory.total += 1;
      const isRight = optIdx === msg.quiz.answer;
      if (isRight) profile.quizHistory.correct += 1;

      history.push({
        role: "mentor",
        source: "Offline Socratic Engine",
        text: isRight
          ? `Well reasoned! **${msg.quiz.options[optIdx]}** is right.\n\n${msg.quiz.explanation}\n\nReady for a tougher question or a daily-life example?`
          : `Good attempt! Actually, the right answer is **${msg.quiz.options[msg.quiz.answer]}**.\n\n${msg.quiz.explanation}\n\nWhat clue in the question helps connect to that answer?`
      });

      saveState();
      updateTopbarStatus();
      renderChatMessages();
    });

    // Zero-Cost Project Lab Events
    document.getElementById("resource-checklist").addEventListener("change", (e) => {
      const cb = e.target.closest("input[data-resource]");
      if (!cb) return;
      const resId = cb.dataset.resource;
      if (cb.checked && !state.selectedResources.includes(resId)) {
        state.selectedResources.push(resId);
      } else if (!cb.checked) {
        state.selectedResources = state.selectedResources.filter((r) => r !== resId);
      }
      saveState();
      renderProjectLab();
    });

    document.getElementById("lab-stream-select").addEventListener("change", (e) => {
      state.labStreamFilter = e.target.value;
      state.featuredProjectId = null;
      saveState();
      renderProjectLab();
    });

    document.getElementById("btn-generate-project").addEventListener("click", () => {
      const matches = getMatchingProjects();
      if (matches.length === 0) {
        showToast("Check at least Pen & Paper or Household items to generate a project.");
        return;
      }
      const nextIdx = (matches.findIndex((m) => m.id === state.featuredProjectId) + 1) % matches.length;
      state.featuredProjectId = matches[nextIdx].id;
      saveState();
      renderProjectLab();
      showToast(`Generated tailored ₹0 project: "${matches[nextIdx].title}"`);
    });

    document.getElementById("panel-lab").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action='toggle-complete-project']");
      if (!btn) return;
      toggleCompleteProject(btn.dataset.id);
    });

    // Curiosity Explorer & Career Roadmap Events
    document.getElementById("panel-explorer").addEventListener("click", (e) => {
      const opt = e.target.closest("[data-action='answer-curiosity']");
      if (opt) {
        answerCuriosityOption(Number(opt.dataset.opt));
        return;
      }
      if (e.target.id === "btn-curiosity-prev") {
        state.curiosityStep = Math.max(0, state.curiosityStep - 1);
        saveState();
        renderExplorerView();
        return;
      }
      if (e.target.id === "btn-retake-curiosity") {
        const profile = getActiveProfile();
        profile.talentBlendKey = null;
        state.curiosityStep = 0;
        state.curiosityAnswers = [];
        state.curiosityScores = { arts: 0, commerce: 0, science: 0, engineering: 0, sports: 0 };
        saveState();
        renderExplorerView();
        return;
      }
      const toRoadmap = e.target.closest("[data-action='explorer-to-roadmap']");
      if (toRoadmap) {
        state.careerStream = toRoadmap.dataset.stream;
        saveState();
        renderCareerRoadmap();
        return;
      }
      const toMentor = e.target.closest("[data-action='explorer-to-mentor']");
      if (toMentor) {
        switchTab("mentor");
        sendMentorMessage(`My talent blend is "${toMentor.dataset.blend}". Show career paths and first steps in India!`, "career");
        return;
      }
      const careerPill = e.target.closest("[data-career-stream]");
      if (careerPill) {
        state.careerStream = careerPill.dataset.careerStream;
        saveState();
        renderCareerRoadmap();
      }
    });

    // Judge Dashboard Preset Buttons
    document.getElementById("panel-judge").addEventListener("click", (e) => {
      const presetBtn = e.target.closest("[data-demo]");
      if (!presetBtn) return;
      runJudgeDemoPreset(presetBtn.dataset.demo);
    });

    // Modals Open / Close
    document.getElementById("btn-profile-open").addEventListener("click", () => openModal("profile-modal"));
    document.getElementById("btn-settings-open").addEventListener("click", () => openModal("settings-modal"));

    document.querySelectorAll("[data-close-modal]").forEach((btn) => {
      btn.addEventListener("click", () => closeModal(btn.dataset.closeModal));
    });

    document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
      backdrop.addEventListener("click", (e) => {
        if (e.target === backdrop) closeModal(backdrop.id);
      });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal("profile-modal");
        closeModal("settings-modal");
      }
    });

    // Profile Modal Actions
    document.getElementById("profile-list").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn) return;
      const action = btn.dataset.action;
      const id = btn.dataset.id;

      if (action === "select-profile") {
        activateProfile(id);
      } else if (action === "toggle-profile-pin") {
        const prof = state.profiles.find((p) => p.id === id);
        if (!prof) return;
        if (!prof.pin) prof.pin = "1234";
        if (prof.pinEnabled && prof.id !== state.activeProfileId) {
          promptPinForProfile(prof, "disable-pin");
          return;
        }
        prof.pinEnabled = !prof.pinEnabled;
        saveState();
        renderProfileModal();
        const pinNotice = DEMO_PROFILE_IDS.has(prof.id) ? ` (PIN: ${prof.pin})` : "";
        showToast(prof.pinEnabled ? `PIN lock enabled for ${prof.name}${pinNotice}` : `PIN lock disabled for ${prof.name}`);
      }
    });

    document.getElementById("pin-verify-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const target = state.profiles.find((p) => p.id === pendingPinProfileId);
      const entered = document.getElementById("pin-verify-input").value.trim();
      if (target && entered === target.pin) {
        if (pendingPinAction === "disable-pin") {
          target.pinEnabled = false;
          pendingPinProfileId = null;
          pendingPinAction = "switch";
          document.getElementById("pin-verify-form").hidden = true;
          document.getElementById("pin-verify-error").hidden = true;
          saveState();
          renderProfileModal();
          showToast(`PIN lock disabled for ${target.name}.`);
        } else {
          target.pinEnabled = true;
          finishSwitchProfile(target);
          showToast(`Unlocked ${target.name}'s profile!`);
        }
      } else {
        document.getElementById("pin-verify-error").hidden = false;
      }
    });

    document.getElementById("btn-pin-cancel").addEventListener("click", () => {
      pendingPinProfileId = null;
      pendingPinAction = "switch";
      document.getElementById("pin-verify-form").hidden = true;
    });

    document.getElementById("add-profile-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("new-profile-name").value.trim();
      const stage = document.getElementById("new-profile-stage").value;
      const lang = document.getElementById("new-profile-lang").value;
      const pin = document.getElementById("new-profile-pin").value.trim();
      if (!name) return;

      const colors = ["#C2410C", "#157347", "#1D4ED8", "#9D174D", "#0F766E"];
      const initials = name
        .split(/\s+/)
        .map((w) => w[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);

      const newId = `student-${Date.now()}`;
      state.profiles.push({
        id: newId,
        name,
        subtitle: EDUCATION_STAGES[stage].range,
        avatarBg: colors[state.profiles.length % colors.length],
        initials: initials || "ST",
        pin: pin.length === 4 ? pin : "1234",
        pinEnabled: pin.length === 4,
        stage,
        stream: "science",
        lang,
        cachedPacks: [],
        completedLessons: [],
        completedProjects: [],
        badges: [],
        quizHistory: { correct: 0, total: 0 },
        talentBlendKey: null
      });

      document.getElementById("new-profile-name").value = "";
      document.getElementById("new-profile-pin").value = "";
      state.activeProfileId = newId;
      saveState();
      closeModal("profile-modal");
      applyTranslations();
      updateTopbarStatus();
      renderCurriculumView();
      showToast(`Created & switched to ${name}'s profile!`);
    });

    // Settings Modal Form
    document.getElementById("api-settings-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const key = document.getElementById("gemini-key-input").value.trim();
      const model = document.getElementById("gemini-model-select").value;
      try {
        if (key) localStorage.setItem(API_KEY_STORAGE, key);
        else localStorage.removeItem(API_KEY_STORAGE);
        localStorage.setItem(MODEL_STORAGE, model);
      } catch {
        // Ignore storage restrictions
      }
      renderSettingsModal();
      if (state.activeTab === "mentor") renderMentorView();
      closeModal("settings-modal");
      showToast(key ? "Gemini runtime key saved locally." : "Using Offline Socratic Engine.");
    });

    document.getElementById("btn-clear-api-key").addEventListener("click", () => {
      document.getElementById("gemini-key-input").value = "";
      try {
        localStorage.removeItem(API_KEY_STORAGE);
      } catch {
        // Ignore
      }
      renderSettingsModal();
      if (state.activeTab === "mentor") renderMentorView();
      showToast("Runtime API key cleared.");
    });

    document.getElementById("btn-reset-demo").addEventListener("click", () => {
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore
      }
      state = loadState();
      closeModal("settings-modal");
      applyTranslations();
      updateTopbarStatus();
      renderCurriculumView();
      switchTab("curriculum");
      showToast("Demo data reset to defaults.");
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    bindEvents();
    applyTranslations();
    updateTopbarStatus();
    renderCurriculumView();
    switchTab(state.activeTab || "curriculum");
  }

  document.addEventListener("DOMContentLoaded", init);
})();
