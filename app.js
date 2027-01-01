/**
 * ============================================================================
 * Learn AI for Everyone — The Complete Roadmap
 * Curated & Built by Rohit Gupta
 * Interactive Learning Studio Engine:
 * Tracks, Up-Next Mission Card, Skill Mastery Bars, Concept Checklists,
 * 32-Topic Active Recall Quizzes, Focus Study Timer, Markdown Export & Confetti
 * ============================================================================
 */

(function () {
  "use strict";

  // --------------------------------------------------------------------------
  // LocalStorage Keys
  // --------------------------------------------------------------------------
  const STORAGE_KEYS = {
    completed: "ai_roadmap_completed_v1",
    bookmarks: "ai_roadmap_bookmarks_v1",
    notes: "ai_roadmap_notes_v1",
    concepts: "ai_roadmap_concepts_v1",
    quizzesPassed: "ai_roadmap_quizzes_passed_v1",
    streak: "ai_roadmap_streak_v1",
    timerSprints: "ai_roadmap_timer_sprints_v1",
    activeTrack: "ai_roadmap_active_track_v1",
    theme: "ai_roadmap_theme",
    readingMode: "ai_roadmap_reading_mode",
    readingPaper: "ai_roadmap_reading_paper",
    readingFont: "ai_roadmap_reading_font",
    textSize: "ai_roadmap_text_size",
    viewMode: "ai_roadmap_view_mode",
  };

  const BASE_DOC_TITLE = "Learn AI for Everyone — The Complete AI Roadmap | Curated by Rohit Gupta";

  // --------------------------------------------------------------------------
  // Safe Storage & Helpers
  // --------------------------------------------------------------------------
  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore quota / private browsing errors gracefully
    }
  }

  function escapeHTML(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function padStep(id) {
    return String(id).padStart(2, "0");
  }

  function getLocalDateKey(date = new Date()) {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, "0");
    const d = String(date.getDate()).padStart(2, "0");
    return `${y}-${m}-${d}`;
  }

  // --------------------------------------------------------------------------
  // Application State
  // --------------------------------------------------------------------------
  const state = {
    completed: new Set(readJSON(STORAGE_KEYS.completed, [])),
    bookmarks: new Set(readJSON(STORAGE_KEYS.bookmarks, [])),
    notes: readJSON(STORAGE_KEYS.notes, {}),
    concepts: readJSON(STORAGE_KEYS.concepts, {}), // { [topicId]: number[] }
    quizzesPassed: new Set(readJSON(STORAGE_KEYS.quizzesPassed, [])),
    quizSelections: {}, // in-session selected option index per topic
    streak: readJSON(STORAGE_KEYS.streak, { count: 0, lastDate: null }),
    timerSprints: Number(localStorage.getItem(STORAGE_KEYS.timerSprints) || 0),
    activeTrack: localStorage.getItem(STORAGE_KEYS.activeTrack) || "all",
    theme: localStorage.getItem(STORAGE_KEYS.theme) || "dark",
    readingMode: localStorage.getItem(STORAGE_KEYS.readingMode) === "true",
    readingPaper: localStorage.getItem(STORAGE_KEYS.readingPaper) || "sepia",
    readingFont: localStorage.getItem(STORAGE_KEYS.readingFont) || "sans",
    textSize: localStorage.getItem(STORAGE_KEYS.textSize) || "md",
    viewMode: localStorage.getItem(STORAGE_KEYS.viewMode) || "grid",
    searchQuery: "",
    activeCategory: "All",
    activeStatus: "All",
    activeDifficulty: "All",
    bookmarksOnly: false,
    activeDrawerTopicId: null,
    lastFocusedElement: null,
    resetConfirmArmed: false,
    resetConfirmTimer: null,
    // Pomodoro Focus Timer
    timerDurationSec: 25 * 60,
    timerRemainingSec: 25 * 60,
    timerRunning: false,
    timerInterval: null,
    // PWA / Add Shortcut to Phone state
    deferredInstallPrompt: null,
    installModalOpen: false,
    activeInstallTab: "android",
    isInstalledStandalone:
      window.matchMedia?.("(display-mode: standalone)").matches ||
      window.navigator.standalone === true,
  };

  // --------------------------------------------------------------------------
  // DOM References
  // --------------------------------------------------------------------------
  const els = {
    html: document.documentElement,
    metaThemeColor: document.getElementById("meta-theme-color"),
    confettiCanvas: document.getElementById("confetti-canvas"),
    backToTopBtn: document.getElementById("back-to-top-btn"),
    exploreSection: document.getElementById("explore-section"),
    mobileBottomNav: document.getElementById("mobile-bottom-nav"),
    mobileSavedBadge: document.getElementById("mobile-saved-badge"),
    mobileTimerLabel: document.getElementById("mobile-timer-label"),
    drawerDragZone: document.getElementById("drawer-drag-zone"),

    themeToggle: document.getElementById("theme-toggle"),
    iconSun: document.getElementById("icon-sun"),
    iconMoon: document.getElementById("icon-moon"),
    readingModeToggle: document.getElementById("reading-mode-toggle"),
    readingModeBar: document.getElementById("reading-mode-bar"),
    exitReadingMode: document.getElementById("exit-reading-mode"),
    paperBtns: document.querySelectorAll(".paper-btn"),
    fontBtns: document.querySelectorAll(".font-btn"),
    sizeBtns: document.querySelectorAll(".size-btn"),

    timerToggleBtn: document.getElementById("timer-toggle-btn"),
    timerDot: document.getElementById("timer-dot"),
    timerHeaderDisplay: document.getElementById("timer-header-display"),
    timerPopover: document.getElementById("timer-popover"),
    timerBigDisplay: document.getElementById("timer-big-display"),
    timerSessionsBadge: document.getElementById("timer-sessions-badge"),
    timerPresetBtns: document.querySelectorAll(".timer-preset-btn"),
    timerStartBtn: document.getElementById("timer-start-btn"),
    timerResetBtn: document.getElementById("timer-reset-btn"),
    timerCloseBtn: document.getElementById("timer-close-btn"),

    progressHeadline: document.getElementById("progress-headline"),
    progressMilestone: document.getElementById("progress-milestone"),
    progressBarTrack: document.getElementById("progress-bar-track"),
    progressBarFill: document.getElementById("progress-bar-fill"),
    statHours: document.getElementById("stat-hours"),
    statQuizzes: document.getElementById("stat-quizzes"),
    statBookmarks: document.getElementById("stat-bookmarks"),
    statNotes: document.getElementById("stat-notes"),
    statStreak: document.getElementById("stat-streak"),
    conceptsMasteredStat: document.getElementById("concepts-mastered-stat"),
    domainMasteryGrid: document.getElementById("domain-mastery-grid"),
    upNextCard: document.getElementById("up-next-card"),
    exportNotesBtn: document.getElementById("export-notes-btn"),
    backupJsonBtn: document.getElementById("backup-json-btn"),
    restoreJsonBtn: document.getElementById("restore-json-btn"),
    importBackupInput: document.getElementById("import-backup-input"),
    resetProgressBtn: document.getElementById("reset-progress-btn"),

    learningTracksGrid: document.getElementById("learning-tracks-grid"),
    resetTrackBtn: document.getElementById("reset-track-btn"),

    searchInput: document.getElementById("search-input"),
    searchClearBtn: document.getElementById("search-clear-btn"),
    bookmarksFilterBtn: document.getElementById("bookmarks-filter-btn"),
    bookmarksStarIcon: document.getElementById("bookmarks-star-icon"),
    bookmarksCountBadge: document.getElementById("bookmarks-count-badge"),
    statusFilter: document.getElementById("status-filter"),
    difficultyFilter: document.getElementById("difficulty-filter"),
    viewSwitcher: document.getElementById("view-switcher"),
    viewBtns: document.querySelectorAll(".view-btn"),
    categoryPills: document.getElementById("category-pills"),
    resultsSummary: document.getElementById("results-summary"),
    clearAllFiltersBtn: document.getElementById("clear-all-filters-btn"),

    topicsContainer: document.getElementById("topics-container"),
    emptyState: document.getElementById("empty-state"),
    emptyResetBtn: document.getElementById("empty-reset-btn"),

    shareRoadmapBtn: document.getElementById("share-roadmap-btn"),
    copyEmailBtn: document.getElementById("copy-email-btn"),

    drawerBackdrop: document.getElementById("drawer-backdrop"),
    drawer: document.getElementById("topic-drawer"),
    drawerBody: document.getElementById("drawer-body"),
    drawerCloseBtn: document.getElementById("drawer-close-btn"),
    drawerBookmarkBtn: document.getElementById("drawer-bookmark-btn"),
    drawerStepBadge: document.getElementById("drawer-step-badge"),
    drawerCategory: document.getElementById("drawer-category"),
    drawerTitle: document.getElementById("drawer-title"),
    drawerPlatform: document.getElementById("drawer-platform"),
    drawerDifficulty: document.getElementById("drawer-difficulty"),
    drawerTime: document.getElementById("drawer-time"),
    drawerCompleteCheckbox: document.getElementById("drawer-complete-checkbox"),
    drawerCompleteLabel: document.getElementById("drawer-complete-label"),
    drawerResourceLink: document.getElementById("drawer-resource-link"),
    drawerCopyLinkBtn: document.getElementById("drawer-copy-link-btn"),
    drawerWhat: document.getElementById("drawer-what"),
    drawerWhy: document.getElementById("drawer-why"),
    drawerConceptsProgress: document.getElementById("drawer-concepts-progress"),
    drawerConceptsBar: document.getElementById("drawer-concepts-bar"),
    drawerConcepts: document.getElementById("drawer-concepts"),
    drawerMiniProject: document.getElementById("drawer-mini-project"),
    drawerQuizBadge: document.getElementById("drawer-quiz-badge"),
    drawerQuizQuestion: document.getElementById("drawer-quiz-question"),
    drawerQuizOptions: document.getElementById("drawer-quiz-options"),
    drawerQuizFeedback: document.getElementById("drawer-quiz-feedback"),
    drawerNotesTextarea: document.getElementById("drawer-notes-textarea"),
    drawerNotesStatus: document.getElementById("drawer-notes-status"),
    drawerPrevBtn: document.getElementById("drawer-prev-btn"),
    drawerNextBtn: document.getElementById("drawer-next-btn"),
    drawerPosition: document.getElementById("drawer-position"),

    toastContainer: document.getElementById("toast-container"),

    // Install Shortcut (iOS & Android) elements
    installTriggers: document.querySelectorAll("[data-install-trigger]"),
    installModalBackdrop: document.getElementById("install-modal-backdrop"),
    installModal: document.getElementById("install-modal"),
    installModalClose: document.getElementById("install-modal-close"),
    installDoneBtn: document.getElementById("install-done-btn"),
    installCopyUrlBtn: document.getElementById("install-copy-url-btn"),
    installTabBtns: document.querySelectorAll("[data-install-tab]"),
    installPanelAndroid: document.getElementById("install-panel-android"),
    installPanelIos: document.getElementById("install-panel-ios"),
    installNativePromptBtn: document.getElementById("install-native-prompt-btn"),
  };

  // --------------------------------------------------------------------------
  // Styling Helpers for Badges
  // --------------------------------------------------------------------------
  function getDifficultyBadgeClasses(difficulty) {
    switch (difficulty) {
      case "Beginner":
        return "badge-beginner";
      case "Intermediate":
        return "badge-intermediate";
      case "Advanced":
        return "badge-advanced";
      default:
        return "bg-theme-subtle text-theme-secondary border-theme";
    }
  }

  function getCategoryAccentClasses(category) {
    switch (category) {
      case "Foundations":
        return "cat-foundations";
      case "Core ML & Deep Learning":
        return "cat-core-ml";
      case "Generative AI & LLMs":
        return "cat-genai";
      case "Frameworks & Infra":
        return "cat-frameworks";
      case "Specializations & Safety":
        return "cat-safety";
      case "University & Cloud Platforms":
        return "cat-cloud";
      default:
        return "bg-theme-subtle text-theme-secondary border-theme";
    }
  }

  function getDomainBarColor(accent) {
    const map = {
      sky: "#38bdf8",
      violet: "#a78bfa",
      emerald: "#34d399",
      amber: "#fbbf24",
      rose: "#fb7185",
      cyan: "#22d3ee",
    };
    return map[accent] || "#818cf8";
  }

  // --------------------------------------------------------------------------
  // Study Streak Tracker
  // --------------------------------------------------------------------------
  function recordStudyActivity() {
    const today = getLocalDateKey();
    if (state.streak.lastDate === today) return;

    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = getLocalDateKey(yesterday);

    if (state.streak.lastDate === yesterdayKey) {
      state.streak.count = (state.streak.count || 0) + 1;
    } else {
      state.streak.count = 1;
    }
    state.streak.lastDate = today;
    writeJSON(STORAGE_KEYS.streak, state.streak);
  }

  function getActiveStreakDays() {
    if (!state.streak.lastDate || !state.streak.count) return 0;
    const today = getLocalDateKey();
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayKey = getLocalDateKey(yesterday);
    if (state.streak.lastDate === today || state.streak.lastDate === yesterdayKey) {
      return state.streak.count;
    }
    return 0;
  }

  // --------------------------------------------------------------------------
  // Lightweight Confetti Celebration (Disabled in Reading Mode / Reduced Motion)
  // --------------------------------------------------------------------------
  let confettiAnimId = null;
  function triggerConfetti(particleCount = 46) {
    if (state.readingMode) return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const canvas = els.confettiCanvas;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#818cf8", "#38bdf8", "#34d399", "#fbbf24", "#f472b6"];
    const particles = Array.from({ length: particleCount }, () => ({
      x: canvas.width * (0.3 + Math.random() * 0.4),
      y: canvas.height * 0.35 + (Math.random() - 0.5) * 60,
      vx: (Math.random() - 0.5) * 11,
      vy: -Math.random() * 9 - 3,
      size: Math.random() * 5 + 4,
      color: colors[Math.floor(Math.random() * colors.length)],
      alpha: 1,
      rotation: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.25,
    }));

    if (confettiAnimId) cancelAnimationFrame(confettiAnimId);

    function frame() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let alive = 0;
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.32; // gravity
        p.vx *= 0.99;
        p.rotation += p.vRot;
        p.alpha -= 0.016;
        if (p.alpha > 0) {
          alive++;
          ctx.save();
          ctx.globalAlpha = Math.max(0, p.alpha);
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rotation);
          ctx.fillStyle = p.color;
          ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
          ctx.restore();
        }
      }
      if (alive > 0) {
        confettiAnimId = requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        confettiAnimId = null;
      }
    }

    confettiAnimId = requestAnimationFrame(frame);
  }

  // --------------------------------------------------------------------------
  // Add Shortcut to Phone (PWA Native Android Prompt + iOS Visual Guide)
  // --------------------------------------------------------------------------
  function detectIsIOS() {
    const ua = navigator.userAgent || "";
    return (
      /iPad|iPhone|iPod/.test(ua) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1)
    );
  }

  function syncInstallButtonsUI() {
    els.installTriggers.forEach((btn) => {
      btn.classList.toggle("is-installed", state.isInstalledStandalone);
      const compactLabel = btn.querySelector("[data-install-label]");
      const heroLabel = btn.querySelector("[data-install-hero-label]");
      if (state.isInstalledStandalone) {
        if (compactLabel) compactLabel.textContent = "Installed ✓";
        if (heroLabel) heroLabel.textContent = "Shortcut Installed on Device ✓";
      } else if (state.deferredInstallPrompt) {
        if (compactLabel) compactLabel.textContent = "Install App";
        if (heroLabel) heroLabel.textContent = "Install Shortcut Now (1-Tap)";
      } else {
        if (compactLabel) compactLabel.textContent = "Add Shortcut";
        if (heroLabel) heroLabel.textContent = "Add Shortcut to Your Phone";
      }
    });

    if (els.installNativePromptBtn) {
      els.installNativePromptBtn.classList.toggle("hidden", !state.deferredInstallPrompt);
    }
  }

  function setInstallTab(tab) {
    state.activeInstallTab = tab === "ios" ? "ios" : "android";
    els.installTabBtns.forEach((btn) => {
      btn.setAttribute("aria-selected", String(btn.dataset.installTab === state.activeInstallTab));
    });
    if (els.installPanelAndroid) {
      els.installPanelAndroid.classList.toggle("hidden", state.activeInstallTab !== "android");
    }
    if (els.installPanelIos) {
      els.installPanelIos.classList.toggle("hidden", state.activeInstallTab !== "ios");
    }
  }

  function openInstallModal(defaultTab) {
    if (!els.installModal) return;
    state.installModalOpen = true;
    setInstallTab(defaultTab || (detectIsIOS() ? "ios" : "android"));
    els.installModalBackdrop.classList.add("is-open");
    els.installModalBackdrop.setAttribute("aria-hidden", "false");
    els.installModal.classList.add("is-open");
    els.installModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    setTimeout(() => els.installModalClose?.focus(), 60);
  }

  function closeInstallModal() {
    if (!state.installModalOpen || !els.installModal) return;
    state.installModalOpen = false;
    els.installModalBackdrop.classList.remove("is-open");
    els.installModalBackdrop.setAttribute("aria-hidden", "true");
    els.installModal.classList.remove("is-open");
    els.installModal.setAttribute("aria-hidden", "true");
    if (state.activeDrawerTopicId === null) {
      document.body.style.overflow = "";
    }
  }

  async function triggerNativeInstallPrompt() {
    if (!state.deferredInstallPrompt) return false;
    const promptEvt = state.deferredInstallPrompt;
    try {
      await promptEvt.prompt();
      const choice = await promptEvt.userChoice;
      state.deferredInstallPrompt = null;
      syncInstallButtonsUI();
      if (choice && choice.outcome === "accepted") {
        state.isInstalledStandalone = true;
        closeInstallModal();
        syncInstallButtonsUI();
        triggerConfetti(70);
        showToast("Shortcut added to your Home Screen!", "⚡");
      }
      return true;
    } catch {
      return false;
    }
  }

  async function handleInstallTriggerClick() {
    if (state.isInstalledStandalone) {
      showToast("Learn AI shortcut is already installed on your device!", "✓");
      return;
    }
    // If Android Chrome / Edge / Desktop Chrome native prompt is available, launch it directly!
    if (state.deferredInstallPrompt) {
      await triggerNativeInstallPrompt();
      return;
    }
    // Otherwise open the visual iOS / Android Add-to-Home-Screen guide modal
    openInstallModal(detectIsIOS() ? "ios" : "android");
  }

  // --------------------------------------------------------------------------
  // Toast Notification Utility
  // --------------------------------------------------------------------------
  function showToast(message, icon = "✓") {
    const toast = document.createElement("div");
    toast.className = "toast-item";
    toast.innerHTML = `<span class="text-emerald-400 font-semibold" aria-hidden="true">${escapeHTML(
      icon
    )}</span><span>${escapeHTML(message)}</span>`;
    els.toastContainer.appendChild(toast);

    requestAnimationFrame(() => toast.classList.add("is-visible"));

    setTimeout(() => {
      toast.classList.remove("is-visible");
      setTimeout(() => toast.remove(), 240);
    }, 2800);
  }

  // --------------------------------------------------------------------------
  // Focus Study Timer (Pomodoro + Gentle Web Audio Chime + Tab Title Countdown)
  // --------------------------------------------------------------------------
  function playTimerChime() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const notes = [523.25, 659.25, 783.99]; // C5 -> E5 -> G5 soft major triad
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.value = freq;
        const start = ctx.currentTime + i * 0.14;
        gain.gain.setValueAtTime(0.001, start);
        gain.gain.exponentialRampToValueAtTime(0.14, start + 0.03);
        gain.gain.exponentialRampToValueAtTime(0.001, start + 0.45);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.46);
      });
    } catch {
      // Audio playback blocked or unavailable; toast still notifies
    }
  }

  function formatTime(totalSec) {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  }

  function syncTimerUI() {
    const formatted = formatTime(state.timerRemainingSec);
    els.timerHeaderDisplay.textContent = formatted;
    els.timerBigDisplay.textContent = formatted;
    els.timerStartBtn.textContent = state.timerRunning ? "Pause" : "Start Focus";
    els.timerSessionsBadge.textContent = `${state.timerSprints} sprint${state.timerSprints === 1 ? "" : "s"}`;

    document.title = state.timerRunning ? `(${formatted}) Learn AI for Everyone` : BASE_DOC_TITLE;

    els.timerDot.className = state.timerRunning
      ? "w-2 h-2 rounded-full bg-emerald-400 animate-pulse"
      : "w-2 h-2 rounded-full bg-theme-muted";

    if (els.mobileTimerLabel) {
      els.mobileTimerLabel.textContent = state.timerRunning ? formatted : "Timer";
    }

    els.timerPresetBtns.forEach((btn) => {
      const mins = Number(btn.dataset.timerPreset);
      const isSelected = mins * 60 === state.timerDurationSec;
      btn.classList.toggle("border-indigo-500/50", isSelected);
      btn.classList.toggle("bg-indigo-500/15", isSelected);
      btn.classList.toggle("text-indigo-400", isSelected);
    });
    syncMobileNavUI();
  }

  function startOrPauseTimer() {
    if (state.timerRunning) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
      state.timerRunning = false;
      syncTimerUI();
      return;
    }

    if (state.timerRemainingSec <= 0) {
      state.timerRemainingSec = state.timerDurationSec;
    }

    state.timerRunning = true;
    syncTimerUI();

    state.timerInterval = setInterval(() => {
      state.timerRemainingSec -= 1;
      if (state.timerRemainingSec <= 0) {
        clearInterval(state.timerInterval);
        state.timerInterval = null;
        state.timerRunning = false;
        state.timerRemainingSec = state.timerDurationSec;
        state.timerSprints += 1;
        localStorage.setItem(STORAGE_KEYS.timerSprints, String(state.timerSprints));
        recordStudyActivity();
        updateDashboardUI();
        syncTimerUI();
        playTimerChime();
        triggerConfetti(60);
        showToast("Focus sprint complete! Great AI study session.", "🎉");
        return;
      }
      syncTimerUI();
    }, 1000);
  }

  function resetTimer(minutes) {
    if (state.timerInterval) {
      clearInterval(state.timerInterval);
      state.timerInterval = null;
    }
    state.timerRunning = false;
    if (typeof minutes === "number") {
      state.timerDurationSec = minutes * 60;
    }
    state.timerRemainingSec = state.timerDurationSec;
    syncTimerUI();
  }

  // --------------------------------------------------------------------------
  // Theme, Mobile Chrome Color & Reading Mode Synchronization
  // --------------------------------------------------------------------------
  function syncBrowserThemeColor() {
    if (!els.metaThemeColor) return;
    let color = "#080a0f";
    if (state.readingMode) {
      color = state.readingPaper === "sepia" ? "#fdf6e3" : "#1e1d1b";
    } else if (state.theme === "light") {
      color = "#f5f7fb";
    }
    els.metaThemeColor.setAttribute("content", color);
  }

  function syncMobileNavUI() {
    if (!els.mobileBottomNav) return;
    const savedCount = state.bookmarks.size;
    if (els.mobileSavedBadge) {
      els.mobileSavedBadge.textContent = String(savedCount);
      els.mobileSavedBadge.classList.toggle("hidden", savedCount === 0);
    }

    const timerOpen = !els.timerPopover.classList.contains("hidden");
    els.mobileBottomNav.querySelectorAll("[data-mobile-nav]").forEach((btn) => {
      const action = btn.dataset.mobileNav;
      let isActive = false;
      if (action === "focus") isActive = state.readingMode;
      else if (action === "saved") isActive = state.bookmarksOnly;
      else if (action === "timer") isActive = timerOpen || state.timerRunning;
      else if (action === "explore") isActive = !state.bookmarksOnly && !state.readingMode && !timerOpen;
      btn.classList.toggle("is-active", isActive);
    });
  }

  function syncThemeUI() {
    els.html.setAttribute("data-theme", state.theme);
    localStorage.setItem(STORAGE_KEYS.theme, state.theme);

    const isDark = state.theme === "dark";
    els.iconSun.classList.toggle("hidden", !isDark);
    els.iconMoon.classList.toggle("hidden", isDark);
    els.themeToggle.title = isDark ? "Switch to Light Mode" : "Switch to Dark Mode";
    syncBrowserThemeColor();
  }

  function syncReadingModeUI() {
    els.html.classList.toggle("reading-mode", state.readingMode);
    els.html.setAttribute("data-reading-paper", state.readingPaper);
    els.html.setAttribute("data-reading-font", state.readingFont);
    els.html.setAttribute("data-text-size", state.textSize);

    localStorage.setItem(STORAGE_KEYS.readingMode, String(state.readingMode));
    localStorage.setItem(STORAGE_KEYS.readingPaper, state.readingPaper);
    localStorage.setItem(STORAGE_KEYS.readingFont, state.readingFont);
    localStorage.setItem(STORAGE_KEYS.textSize, state.textSize);

    els.readingModeToggle.setAttribute("aria-pressed", String(state.readingMode));
    els.readingModeBar.classList.toggle("hidden", !state.readingMode);

    if (state.readingMode) {
      els.readingModeToggle.classList.add("bg-indigo-600", "text-white", "border-indigo-500");
      els.readingModeToggle.classList.remove("bg-theme-subtle", "text-theme-primary");
    } else {
      els.readingModeToggle.classList.remove("bg-indigo-600", "text-white", "border-indigo-500");
      els.readingModeToggle.classList.add("bg-theme-subtle", "text-theme-primary");
    }

    els.paperBtns.forEach((btn) => {
      const active = btn.dataset.paperChoice === state.readingPaper;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("bg-amber-600", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("text-theme-secondary", !active);
    });

    els.fontBtns.forEach((btn) => {
      const active = btn.dataset.fontChoice === state.readingFont;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("bg-amber-600", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("text-theme-secondary", !active);
    });

    els.sizeBtns.forEach((btn) => {
      const active = btn.dataset.sizeChoice === state.textSize;
      btn.setAttribute("aria-pressed", String(active));
      btn.classList.toggle("bg-amber-600", active);
      btn.classList.toggle("text-white", active);
      btn.classList.toggle("text-theme-secondary", !active);
    });

    els.viewSwitcher.classList.toggle("opacity-50", state.readingMode);
    syncBrowserThemeColor();
    syncMobileNavUI();
  }

  function syncViewSwitcherUI() {
    localStorage.setItem(STORAGE_KEYS.viewMode, state.viewMode);
    els.viewBtns.forEach((btn) => {
      const active = btn.dataset.view === state.viewMode;
      btn.setAttribute("aria-pressed", String(active));
      if (active) {
        btn.classList.add("bg-indigo-600", "text-white");
        btn.classList.remove("text-theme-secondary");
      } else {
        btn.classList.remove("bg-indigo-600", "text-white");
        btn.classList.add("text-theme-secondary");
      }
    });
  }

  // --------------------------------------------------------------------------
  // Track & Filtering Logic
  // --------------------------------------------------------------------------
  function getActiveTrackObj() {
    return LEARNING_TRACKS.find((t) => t.id === state.activeTrack) || LEARNING_TRACKS[0];
  }

  function getTrackTopics(trackObj) {
    if (!trackObj || !Array.isArray(trackObj.topicIds)) {
      return ROADMAP_TOPICS;
    }
    const map = new Map(ROADMAP_TOPICS.map((t) => [t.id, t]));
    return trackObj.topicIds.map((id) => map.get(id)).filter(Boolean);
  }

  function getFilteredTopics() {
    const query = state.searchQuery.trim().toLowerCase();
    const trackTopics = getTrackTopics(getActiveTrackObj());

    return trackTopics.filter((topic) => {
      if (state.activeCategory !== "All" && topic.category !== state.activeCategory) {
        return false;
      }
      if (state.activeStatus === "Completed" && !state.completed.has(topic.id)) {
        return false;
      }
      if (state.activeStatus === "Incomplete" && state.completed.has(topic.id)) {
        return false;
      }
      if (state.activeDifficulty !== "All" && topic.difficulty !== state.activeDifficulty) {
        return false;
      }
      if (state.bookmarksOnly && !state.bookmarks.has(topic.id)) {
        return false;
      }
      if (query) {
        const haystack = [
          topic.title,
          topic.summary,
          topic.whatItIs,
          topic.miniProject || "",
          topic.domain,
          topic.url,
          topic.platform,
          topic.category,
          topic.difficulty,
          ...topic.keyConcepts,
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });
  }

  function getNextRecommendedTopic() {
    const trackTopics = getTrackTopics(getActiveTrackObj());
    return trackTopics.find((t) => !state.completed.has(t.id)) || null;
  }

  // --------------------------------------------------------------------------
  // Dashboard UI: Progress, Domain Mastery, Up-Next Mission & Tracks
  // --------------------------------------------------------------------------
  function updateDashboardUI() {
    const total = ROADMAP_TOPICS.length;
    const done = state.completed.size;
    const pct = total > 0 ? Math.round((done / total) * 100) : 0;

    els.progressHeadline.textContent = `${done} / ${total} Topics Completed (${pct}%)`;
    els.progressBarTrack.setAttribute("aria-valuemax", String(total));
    els.progressBarTrack.setAttribute("aria-valuenow", String(done));
    els.progressBarFill.style.width = `${pct}%`;

    let milestone = "Ready to start";
    if (done === total && total > 0) milestone = "🎉 AI Roadmap Mastered!";
    else if (pct >= 75) milestone = "Final stretch!";
    else if (pct >= 50) milestone = "Halfway to AI mastery!";
    else if (pct >= 25) milestone = "Strong momentum";
    else if (done > 0) milestone = "Great start!";
    els.progressMilestone.textContent = milestone;

    // Hours learned
    let learnedHours = 0;
    ROADMAP_TOPICS.forEach((t) => {
      if (state.completed.has(t.id)) learnedHours += t.hours || 5;
    });

    const notesCount = Object.values(state.notes).filter((txt) => txt && txt.trim().length > 0).length;
    const totalCheckedConcepts = Object.values(state.concepts).reduce(
      (sum, arr) => sum + (Array.isArray(arr) ? arr.length : 0),
      0
    );
    const totalConcepts = ROADMAP_TOPICS.reduce((sum, t) => sum + t.keyConcepts.length, 0);

    els.statHours.textContent = `⏱ ${learnedHours}h learned`;
    els.statQuizzes.textContent = `✓ ${state.quizzesPassed.size}/${total} Quizzes`;
    els.statBookmarks.textContent = `★ ${state.bookmarks.size} Saved`;
    els.statNotes.textContent = `✎ ${notesCount} Note${notesCount === 1 ? "" : "s"}`;
    const streakDays = getActiveStreakDays();
    els.statStreak.textContent = `🔥 ${streakDays}-day streak`;
    els.conceptsMasteredStat.textContent = `${totalCheckedConcepts} / ${totalConcepts} concepts checked`;

    els.bookmarksCountBadge.textContent = String(state.bookmarks.size);
    els.bookmarksFilterBtn.classList.toggle("is-active", state.bookmarksOnly);
    els.bookmarksFilterBtn.setAttribute("aria-pressed", String(state.bookmarksOnly));
    els.bookmarksStarIcon.textContent = state.bookmarksOnly ? "★" : "☆";

    renderDomainMasteryGrid();
    renderUpNextSpotlight();
    renderLearningTracks();
    syncMobileNavUI();
  }

  function renderDomainMasteryGrid() {
    const domains = ROADMAP_CATEGORIES.filter((c) => c.id !== "All");
    els.domainMasteryGrid.innerHTML = domains
      .map((domain) => {
        const topicsInCat = ROADMAP_TOPICS.filter((t) => t.category === domain.id);
        const doneCount = topicsInCat.filter((t) => state.completed.has(t.id)).length;
        const pct = topicsInCat.length ? Math.round((doneCount / topicsInCat.length) * 100) : 0;
        const isSelected = state.activeCategory === domain.id;
        return `
          <button
            type="button"
            data-domain-jump="${escapeHTML(domain.id)}"
            class="text-left p-2 rounded-xl border transition cursor-pointer ${
              isSelected
                ? "border-indigo-400 bg-indigo-500/10"
                : "border-theme bg-theme-subtle hover:border-theme-strong"
            }"
            title="Filter by ${escapeHTML(domain.label)}"
          >
            <div class="flex items-center justify-between gap-1 text-[11px] mb-1">
              <span class="font-medium text-theme-primary truncate">${escapeHTML(domain.shortLabel)}</span>
              <span class="font-mono-code text-theme-muted shrink-0">${doneCount}/${topicsInCat.length}</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-theme-input overflow-hidden">
              <div class="h-full rounded-full transition-all duration-500" style="width: ${pct}%; background-color: ${getDomainBarColor(
                domain.accent
              )};"></div>
            </div>
          </button>
        `;
      })
      .join("");
  }

  function renderUpNextSpotlight() {
    const track = getActiveTrackObj();
    const nextTopic = getNextRecommendedTopic();

    if (!nextTopic) {
      els.upNextCard.innerHTML = `
        <div>
          <div class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-code bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 mb-3">
            <span>🏆 TRACK COMPLETE</span>
          </div>
          <h2 class="font-display font-extrabold text-xl text-theme-primary mb-2">
            You completed "${escapeHTML(track.name)}"!
          </h2>
          <p class="text-sm text-theme-secondary leading-relaxed">
            Incredible consistency. Export your study notes for revision, try another learning path, or revisit quizzes to sharpen retention.
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-2 pt-2">
          <button
            type="button"
            data-select-track="all"
            class="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white transition cursor-pointer"
          >
            Explore All 32 Steps
          </button>
        </div>
      `;
      return;
    }

    const checkedCount = (state.concepts[nextTopic.id] || []).length;
    const totalConcepts = nextTopic.keyConcepts.length;

    els.upNextCard.innerHTML = `
      <div>
        <div class="flex items-center justify-between gap-2 mb-2.5">
          <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-mono-code font-semibold bg-indigo-500/15 text-indigo-400 border border-indigo-500/30">
            <span class="w-1.5 h-1.5 rounded-full bg-indigo-400 hero-decorative-badge-glow" aria-hidden="true"></span>
            UP NEXT • STEP #${padStep(nextTopic.id)}
          </span>
          <span class="text-[11px] font-mono-code text-theme-muted">
            ⏱ ${escapeHTML(nextTopic.estimatedTime)}
          </span>
        </div>

        <h2 class="font-display font-extrabold text-xl text-theme-primary mb-1.5">
          ${escapeHTML(nextTopic.title)}
        </h2>
        <p class="text-xs font-mono-code text-theme-muted mb-2.5">
          ${escapeHTML(nextTopic.platform)} • ${escapeHTML(nextTopic.difficulty)}
        </p>
        <p class="text-sm text-theme-secondary leading-relaxed line-clamp-2 mb-3">
          ${escapeHTML(nextTopic.whyItMatters)}
        </p>

        ${
          checkedCount > 0
            ? `<div class="text-[11px] font-mono-code text-emerald-400 mb-1">In progress: ${checkedCount}/${totalConcepts} concepts mastered</div>`
            : ""
        }
      </div>

      <div class="flex flex-wrap items-center gap-2 pt-1">
        <a
          href="${escapeHTML(nextTopic.url)}"
          target="_blank"
          rel="noopener noreferrer"
          class="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-600 hover:bg-indigo-500 text-white shadow-md shadow-indigo-500/20 transition"
        >
          <span>Start Learning ↗</span>
        </a>
        <button
          type="button"
          data-open-topic-direct="${nextTopic.id}"
          class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-theme-strong bg-theme-input text-theme-primary hover:border-indigo-400/60 transition cursor-pointer"
        >
          <span>Study Guide &amp; Quiz</span>
        </button>
        <button
          type="button"
          data-quick-complete="${nextTopic.id}"
          class="ml-auto inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-medium border border-emerald-500/35 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 transition cursor-pointer"
          title="Mark this step completed"
        >
          ✓ Done
        </button>
      </div>
    `;
  }

  function renderLearningTracks() {
    els.resetTrackBtn.classList.toggle("hidden", state.activeTrack === "all");

    els.learningTracksGrid.innerHTML = LEARNING_TRACKS.map((track) => {
      const topics = getTrackTopics(track);
      const done = topics.filter((t) => state.completed.has(t.id)).length;
      const pct = topics.length ? Math.round((done / topics.length) * 100) : 0;
      const totalHrs = topics.reduce((sum, t) => sum + (t.hours || 5), 0);
      const isActive = state.activeTrack === track.id;

      return `
        <button
          type="button"
          data-select-track="${escapeHTML(track.id)}"
          aria-pressed="${isActive}"
          class="track-card ${isActive ? "is-active" : ""} text-left rounded-2xl p-3.5 flex flex-col justify-between gap-2.5 cursor-pointer"
        >
          <div>
            <div class="flex items-center justify-between gap-1.5 mb-1.5">
              <span class="text-base" aria-hidden="true">${track.icon}</span>
              <span class="px-2 py-0.5 rounded-full text-[10px] font-mono-code bg-theme-subtle border border-theme text-theme-muted">
                ${escapeHTML(track.badge)}
              </span>
            </div>
            <div class="font-display font-bold text-sm text-theme-primary leading-snug mb-1">
              ${escapeHTML(track.name)}
            </div>
            <p class="text-[11px] text-theme-muted leading-snug line-clamp-2">
              ${escapeHTML(track.tagline)}
            </p>
          </div>

          <div class="pt-1">
            <div class="flex items-center justify-between text-[10px] font-mono-code text-theme-muted mb-1">
              <span>${done}/${topics.length} steps</span>
              <span>~${totalHrs}h</span>
            </div>
            <div class="w-full h-1.5 rounded-full bg-theme-subtle overflow-hidden">
              <div class="progress-fill h-full rounded-full" style="width: ${pct}%"></div>
            </div>
          </div>
        </button>
      `;
    }).join("");
  }

  // --------------------------------------------------------------------------
  // Category Filter Pills
  // --------------------------------------------------------------------------
  function renderCategoryPills() {
    const trackTopics = getTrackTopics(getActiveTrackObj());
    const counts = { All: trackTopics.length };
    trackTopics.forEach((t) => {
      counts[t.category] = (counts[t.category] || 0) + 1;
    });

    els.categoryPills.innerHTML = ROADMAP_CATEGORIES.map((cat) => {
      const count = counts[cat.id] || 0;
      const isActive = state.activeCategory === cat.id;
      const isDisabled = cat.id !== "All" && count === 0 && !isActive;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          data-category="${escapeHTML(cat.id)}"
          ${isDisabled ? 'disabled title="No topics in this category for the current path"' : ""}
          class="filter-pill ${isActive ? "is-active" : ""} shrink-0 inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium cursor-pointer"
        >
          <span>${escapeHTML(cat.label)}</span>
          <span class="font-mono-code text-[11px] opacity-80">(${count})</span>
        </button>
      `;
    }).join("");
  }

  // --------------------------------------------------------------------------
  // Card Renderers: Grid View, Roadmap View, Reading Mode Study View
  // --------------------------------------------------------------------------
  function renderTopicMicroBadges(topic) {
    const hasNote = Boolean(state.notes[topic.id] && state.notes[topic.id].trim().length > 0);
    const quizPassed = state.quizzesPassed.has(topic.id);
    const checkedCount = (state.concepts[topic.id] || []).length;
    const parts = [];

    if (quizPassed) {
      parts.push('<span class="text-emerald-400" title="Knowledge Check passed">⚡ Quiz ✓</span>');
    }
    if (checkedCount > 0) {
      parts.push(
        `<span class="text-sky-400" title="Concepts checked off">${checkedCount}/${topic.keyConcepts.length} concepts</span>`
      );
    }
    if (hasNote) {
      parts.push('<span class="text-indigo-400" title="Personal study notes saved">✎ Notes</span>');
    }
    return parts.join("");
  }

  function renderGridCard(topic, index) {
    const isDone = state.completed.has(topic.id);
    const isSaved = state.bookmarks.has(topic.id);
    const nextTopic = getNextRecommendedTopic();
    const isUpNext = nextTopic && nextTopic.id === topic.id;
    const microBadges = renderTopicMicroBadges(topic);
    const animDelay = Math.min(index * 18, 220);

    return `
      <article
        class="topic-card card-animate ${isDone ? "is-completed" : ""} group rounded-2xl p-5 flex flex-col justify-between gap-4 cursor-pointer"
        style="animation-delay: ${animDelay}ms"
        data-open-topic="${topic.id}"
        tabindex="0"
        role="button"
        aria-label="Open study guide for step ${topic.id}: ${escapeHTML(topic.title)}"
      >
        <div>
          <!-- Top Meta Row -->
          <div class="flex items-start justify-between gap-2 mb-3">
            <div class="flex items-center gap-2 min-w-0 flex-wrap">
              <input
                type="checkbox"
                class="complete-checkbox"
                data-toggle-complete="${topic.id}"
                ${isDone ? "checked" : ""}
                aria-label="Mark ${escapeHTML(topic.title)} as completed"
                title="Mark as completed"
              />
              <span class="font-mono-code text-xs font-semibold text-theme-muted">
                #${padStep(topic.id)}
              </span>
              <span class="px-2 py-0.5 rounded-md text-[11px] font-medium border truncate max-w-[165px] ${getCategoryAccentClasses(
                topic.category
              )}">
                ${escapeHTML(topic.category)}
              </span>
              ${
                isUpNext
                  ? '<span class="px-1.5 py-0.5 rounded text-[10px] font-mono-code font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">NEXT</span>'
                  : ""
              }
            </div>

            <button
              type="button"
              data-toggle-bookmark="${topic.id}"
              class="w-8 h-8 -mt-1 -mr-1 rounded-lg inline-flex items-center justify-center text-base transition cursor-pointer shrink-0 ${
                isSaved ? "text-amber-400" : "text-theme-muted hover:text-amber-400"
              }"
              aria-label="${isSaved ? "Remove bookmark" : "Bookmark"} ${escapeHTML(topic.title)}"
              title="${isSaved ? "Saved in study queue" : "Save to study queue"}"
            >
              ${isSaved ? "★" : "☆"}
            </button>
          </div>

          <!-- Title & Summary -->
          <h3 class="font-display font-bold text-lg text-theme-primary group-hover:text-indigo-400 transition mb-1.5 ${
            isDone ? "line-through decoration-emerald-500/60 opacity-85" : ""
          }">
            ${escapeHTML(topic.title)}
          </h3>
          <p class="text-sm text-theme-secondary leading-relaxed line-clamp-3">
            ${escapeHTML(topic.summary)}
          </p>
        </div>

        <!-- Bottom Metadata & Actions -->
        <div class="pt-3 border-t border-theme space-y-2.5">
          <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span class="px-2 py-0.5 rounded-md font-medium border ${getDifficultyBadgeClasses(topic.difficulty)}">
              ${escapeHTML(topic.difficulty)}
            </span>
            <div class="flex flex-wrap items-center gap-2 text-theme-muted font-mono-code text-[11px]">
              ${microBadges}
              <span>⏱ ${escapeHTML(topic.estimatedTime)}</span>
            </div>
          </div>

          <div class="flex items-center justify-between gap-2">
            <a
              href="${escapeHTML(topic.url)}"
              target="_blank"
              rel="noopener noreferrer"
              data-stop-propagation
              class="resource-link font-mono-code text-xs truncate max-w-[65%]"
              title="Open ${escapeHTML(topic.url)}"
            >
              ${escapeHTML(topic.domain)} ↗
            </a>
            <span class="text-xs font-medium text-theme-muted group-hover:text-theme-primary transition shrink-0">
              Study &amp; Quiz →
            </span>
          </div>
        </div>
      </article>
    `;
  }

  function renderRoadmapItem(topic, index) {
    const isDone = state.completed.has(topic.id);
    const isSaved = state.bookmarks.has(topic.id);
    const nextTopic = getNextRecommendedTopic();
    const isUpNext = nextTopic && nextTopic.id === topic.id;
    const microBadges = renderTopicMicroBadges(topic);
    const animDelay = Math.min(index * 16, 220);

    return `
      <div class="relative flex items-start gap-3.5 sm:gap-5 card-animate" style="animation-delay: ${animDelay}ms">
        <!-- Timeline Step Node -->
        <div
          class="roadmap-node ${isDone ? "is-completed" : isUpNext ? "is-up-next" : ""} w-9 h-9 sm:w-11 sm:h-11 rounded-full shrink-0 flex items-center justify-center font-mono-code text-xs sm:text-sm font-bold mt-2"
          aria-hidden="true"
        >
          ${isDone ? "✓" : padStep(topic.id)}
        </div>

        <!-- Timeline Card -->
        <article
          class="topic-card ${isDone ? "is-completed" : ""} flex-1 min-w-0 group rounded-2xl p-4 sm:p-5 cursor-pointer"
          data-open-topic="${topic.id}"
          tabindex="0"
          role="button"
          aria-label="Open study guide for step ${topic.id}: ${escapeHTML(topic.title)}"
        >
          <div class="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
            <div class="min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-2 mb-1.5">
                ${
                  isUpNext
                    ? '<span class="px-2 py-0.5 rounded-md text-[10px] font-mono-code font-semibold bg-indigo-500/20 text-indigo-300 border border-indigo-400/40">UP NEXT</span>'
                    : ""
                }
                <span class="px-2 py-0.5 rounded-md text-[11px] font-medium border ${getCategoryAccentClasses(
                  topic.category
                )}">
                  ${escapeHTML(topic.category)}
                </span>
                <span class="px-2 py-0.5 rounded-md text-[11px] font-medium border ${getDifficultyBadgeClasses(
                  topic.difficulty
                )}">
                  ${escapeHTML(topic.difficulty)}
                </span>
                <span class="text-[11px] font-mono-code text-theme-muted">
                  ⏱ ${escapeHTML(topic.estimatedTime)}
                </span>
                <span class="inline-flex items-center gap-2 text-[11px] font-mono-code">
                  ${microBadges}
                </span>
              </div>

              <h3 class="font-display font-bold text-lg sm:text-xl text-theme-primary group-hover:text-indigo-400 transition mb-1 ${
                isDone ? "line-through decoration-emerald-500/60 opacity-85" : ""
              }">
                ${escapeHTML(topic.title)}
              </h3>

              <p class="text-sm text-theme-secondary leading-relaxed mb-3">
                ${escapeHTML(topic.summary)}
              </p>

              <div class="flex flex-wrap items-center gap-3 text-xs">
                <a
                  href="${escapeHTML(topic.url)}"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-stop-propagation
                  class="resource-link inline-flex items-center gap-1 font-mono-code"
                >
                  <span>${escapeHTML(topic.domain)}</span>
                  <span aria-hidden="true">↗</span>
                </a>
                <span class="text-theme-muted">•</span>
                <span class="text-theme-muted group-hover:text-theme-primary font-medium transition">
                  Open Study Guide, Project &amp; Quiz →
                </span>
              </div>
            </div>

            <!-- Right Actions -->
            <div class="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-theme">
              <label class="inline-flex items-center gap-2 text-xs font-medium text-theme-secondary cursor-pointer select-none" data-stop-propagation>
                <input
                  type="checkbox"
                  class="complete-checkbox"
                  data-toggle-complete="${topic.id}"
                  ${isDone ? "checked" : ""}
                  aria-label="Mark ${escapeHTML(topic.title)} as completed"
                />
                <span>${isDone ? "Completed" : "Done"}</span>
              </label>

              <button
                type="button"
                data-toggle-bookmark="${topic.id}"
                class="px-2.5 py-1 rounded-lg border border-theme bg-theme-subtle text-xs font-medium transition cursor-pointer ${
                  isSaved ? "text-amber-400 border-amber-500/40" : "text-theme-muted hover:text-amber-400"
                }"
                aria-label="${isSaved ? "Remove bookmark" : "Bookmark"} ${escapeHTML(topic.title)}"
              >
                ${isSaved ? "★ Saved" : "☆ Save"}
              </button>
            </div>
          </div>
        </article>
      </div>
    `;
  }

  /**
   * Reading Mode (Focus Mode) Renderer:
   * Calm, expanded long-form study layout with interactive concept checklists,
   * mini-project challenges, expandable knowledge checks, and inline auto-saved notes.
   */
  function renderReadingQuizInnerHTML(topic) {
    if (!topic.quiz) return "";
    const selectedOpt = state.quizSelections[topic.id];
    const quizOptionsHTML = topic.quiz.options
      .map((opt, idx) => {
        let stateClass = "";
        if (typeof selectedOpt === "number") {
          if (idx === topic.quiz.answerIndex) stateClass = "is-correct";
          else if (idx === selectedOpt) stateClass = "is-wrong";
        }
        return `
          <button
            type="button"
            data-inline-quiz="${topic.id}:${idx}"
            class="quiz-option ${stateClass}"
          >
            <span class="font-mono-code text-xs opacity-70 mt-0.5">${String.fromCharCode(65 + idx)}.</span>
            <span>${escapeHTML(opt)}</span>
          </button>
        `;
      })
      .join("");

    const isRight = typeof selectedOpt === "number" && selectedOpt === topic.quiz.answerIndex;
    const quizFeedbackHTML =
      typeof selectedOpt === "number"
        ? `
          <div class="mt-3 p-3 rounded-xl text-xs leading-relaxed border flex flex-col gap-2 ${
            isRight
              ? "border-emerald-500/40 bg-emerald-500/10 text-theme-primary"
              : "border-rose-500/40 bg-rose-500/10 text-theme-primary"
          }">
            <div>
              <strong>${isRight ? "✓ Correct!" : "✕ Not quite —"}</strong>
              ${escapeHTML(topic.quiz.explanation)}
            </div>
            ${
              !isRight
                ? `<div><button type="button" data-quiz-retry="${topic.id}" class="px-2.5 py-1 rounded-lg border border-theme-strong bg-theme-input text-xs font-medium text-theme-primary hover:border-indigo-400 cursor-pointer">↺ Try Again</button></div>`
                : ""
            }
          </div>
        `
        : "";

    return `
      <p class="text-sm font-medium text-theme-primary mb-3">${escapeHTML(topic.quiz.question)}</p>
      <div class="space-y-2">${quizOptionsHTML}</div>
      ${quizFeedbackHTML}
    `;
  }

  function renderReadingModeArticle(topic) {
    const isDone = state.completed.has(topic.id);
    const isSaved = state.bookmarks.has(topic.id);
    const userNote = state.notes[topic.id] || "";
    const checkedIndices = new Set(state.concepts[topic.id] || []);
    const selectedOpt = state.quizSelections[topic.id];
    const quizPassed = state.quizzesPassed.has(topic.id);

    const conceptsHTML = topic.keyConcepts
      .map((c, idx) => {
        const checked = checkedIndices.has(idx);
        return `
          <li>
            <label class="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                class="complete-checkbox concept-checkbox mt-1"
                data-toggle-concept="${topic.id}:${idx}"
                ${checked ? "checked" : ""}
              />
              <span data-concept-label="${topic.id}:${idx}" class="${checked ? "line-through opacity-70" : ""}">${escapeHTML(c)}</span>
            </label>
          </li>
        `;
      })
      .join("");

    return `
      <article data-reading-article="${topic.id}" class="topic-card ${isDone ? "is-completed" : ""} rounded-2xl p-6 sm:p-8 space-y-5">
        <!-- Header Row -->
        <div class="flex flex-wrap items-start justify-between gap-3 border-b border-theme pb-4">
          <div>
            <div class="flex flex-wrap items-center gap-2 text-xs font-mono-code text-theme-muted mb-2">
              <span>STEP ${padStep(topic.id)} / ${ROADMAP_TOPICS.length}</span>
              <span>•</span>
              <span>${escapeHTML(topic.category)}</span>
              <span>•</span>
              <span>${escapeHTML(topic.difficulty)}</span>
              <span>•</span>
              <span>⏱ ${escapeHTML(topic.estimatedTime)}</span>
            </div>
            <h3 class="font-display font-extrabold text-2xl sm:text-3xl text-theme-primary leading-snug">
              ${escapeHTML(topic.title)}
            </h3>
            <p class="text-xs font-mono-code text-theme-muted mt-1">
              ${escapeHTML(topic.platform)}
            </p>
          </div>

          <div class="flex items-center gap-2">
            <label class="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-theme-subtle border border-theme-strong text-xs font-medium text-theme-primary cursor-pointer select-none">
              <input
                type="checkbox"
                class="complete-checkbox"
                data-toggle-complete="${topic.id}"
                ${isDone ? "checked" : ""}
              />
              <span data-reading-complete-text="${topic.id}">${isDone ? "Completed" : "Mark Completed"}</span>
            </label>
            <button
              type="button"
              data-toggle-bookmark="${topic.id}"
              class="px-2.5 py-1.5 rounded-lg border border-theme-strong bg-theme-subtle text-xs font-medium cursor-pointer ${
                isSaved ? "text-amber-500" : "text-theme-muted"
              }"
              aria-label="${isSaved ? "Remove bookmark" : "Bookmark"} ${escapeHTML(topic.title)}"
            >
              ${isSaved ? "★ Saved" : "☆ Save"}
            </button>
          </div>
        </div>

        <!-- Expanded Reading Prose -->
        <div class="reading-prose space-y-4 text-theme-primary">
          <p class="font-medium">${escapeHTML(topic.whatItIs)}</p>
          <p class="text-theme-secondary">
            <strong class="text-theme-primary">Why it matters:</strong> ${escapeHTML(topic.whyItMatters)}
          </p>

          <div class="pt-1">
            <h4 data-reading-concepts-title="${topic.id}" class="text-xs font-mono-code uppercase tracking-wider text-theme-muted mb-2.5">
              Key Concepts Checklist (${checkedIndices.size}/${topic.keyConcepts.length} mastered)
            </h4>
            <ul class="space-y-2.5 text-theme-secondary">
              ${conceptsHTML}
            </ul>
          </div>

          ${
            topic.miniProject
              ? `
                <div class="p-4 rounded-xl bg-theme-subtle border border-theme">
                  <div class="text-xs font-mono-code uppercase tracking-wider text-theme-muted mb-1">
                    🛠️ Hands-On Mini-Project Challenge
                  </div>
                  <p class="text-theme-primary">${escapeHTML(topic.miniProject)}</p>
                </div>
              `
              : ""
          }
        </div>

        <!-- Expandable Quick Knowledge Check (Patched in-place without scrolling or collapsing other details) -->
        ${
          topic.quiz
            ? `
              <details class="rounded-xl border border-theme-strong bg-theme-subtle p-4" ${
                typeof selectedOpt === "number" ? "open" : ""
              }>
                <summary class="cursor-pointer font-display font-bold text-sm text-theme-primary flex items-center justify-between gap-2 list-none">
                  <span data-reading-quiz-title="${topic.id}">⚡ Quick Knowledge Check ${quizPassed ? "(Passed ✓)" : ""}</span>
                  <span class="text-xs font-mono-code text-theme-muted">Click to toggle</span>
                </summary>
                <div data-reading-quiz-box="${topic.id}" class="mt-3 pt-3 border-t border-theme">
                  ${renderReadingQuizInnerHTML(topic)}
                </div>
              </details>
            `
            : ""
        }

        <!-- Resource Action Link -->
        <div class="flex flex-wrap items-center justify-between gap-3 pt-1">
          <a
            href="${escapeHTML(topic.url)}"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-theme-strong bg-theme-subtle text-theme-primary hover:underline"
          >
            <span>Open Official Free Resource (${escapeHTML(topic.domain)}) ↗</span>
          </a>
        </div>

        <!-- Inline Personal Study Notes -->
        <div class="pt-4 border-t border-theme">
          <div class="flex items-center justify-between mb-2">
            <label for="inline-note-${topic.id}" class="text-xs font-mono-code uppercase tracking-wider text-theme-muted">
              My Study Notes — ${escapeHTML(topic.title)}
            </label>
            <span class="inline-note-status text-[11px] font-mono-code text-theme-muted" data-note-status="${topic.id}">
              ${userNote.trim() ? "Saved locally" : "Auto-saves locally"}
            </span>
          </div>
          <textarea
            id="inline-note-${topic.id}"
            data-inline-note="${topic.id}"
            rows="3"
            placeholder="Write your personal notes and takeaways for ${escapeHTML(topic.title)}..."
            class="w-full rounded-xl p-3 bg-theme-input border border-theme-strong text-sm text-theme-primary placeholder:text-theme-muted leading-relaxed resize-y"
          >${escapeHTML(userNote)}</textarea>
        </div>
      </article>
    `;
  }

  // --------------------------------------------------------------------------
  // Main Render Function
  // --------------------------------------------------------------------------
  function renderTopics() {
    const filtered = getFilteredTopics();
    const track = getActiveTrackObj();
    const trackTotal = getTrackTopics(track).length;
    const hasFilters =
      state.searchQuery.trim() !== "" ||
      state.activeCategory !== "All" ||
      state.activeStatus !== "All" ||
      state.activeDifficulty !== "All" ||
      state.bookmarksOnly ||
      state.activeTrack !== "all";

    const trackLabel = state.activeTrack !== "all" ? ` in "${track.name}"` : "";
    els.resultsSummary.textContent = `Showing ${filtered.length} of ${trackTotal} topics${trackLabel}${
      state.readingMode ? " • Focus Reading Mode" : ""
    }`;
    els.clearAllFiltersBtn.classList.toggle("hidden", !hasFilters);
    els.searchClearBtn.classList.toggle("hidden", state.searchQuery.trim() === "");

    if (filtered.length === 0) {
      els.topicsContainer.innerHTML = "";
      els.emptyState.classList.remove("hidden");
      return;
    }

    els.emptyState.classList.add("hidden");

    if (state.readingMode) {
      els.topicsContainer.innerHTML = `<div class="space-y-7">${filtered
        .map(renderReadingModeArticle)
        .join("")}</div>`;
    } else if (state.viewMode === "roadmap") {
      els.topicsContainer.innerHTML = `<div class="roadmap-timeline space-y-5">${filtered
        .map(renderRoadmapItem)
        .join("")}</div>`;
    } else {
      els.topicsContainer.innerHTML = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 sm:gap-5">${filtered
        .map(renderGridCard)
        .join("")}</div>`;
    }
  }

  // --------------------------------------------------------------------------
  // Topic Detail Slide-Over Drawer (WCAG Focus Trap, Inert Background & Deep Link)
  // --------------------------------------------------------------------------
  function setBackgroundInert(isInert) {
    const regions = [
      document.querySelector("header"),
      document.querySelector("main"),
      document.querySelector("footer"),
      els.mobileBottomNav,
    ];
    regions.forEach((el) => {
      if (!el) return;
      if (isInert) {
        el.setAttribute("inert", "");
        el.setAttribute("aria-hidden", "true");
      } else {
        el.removeAttribute("inert");
        el.removeAttribute("aria-hidden");
      }
    });
  }

  function openDrawer(topicId, options = {}) {
    const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
    if (!topic) return;

    const wasClosed = state.activeDrawerTopicId === null;
    if (wasClosed) {
      state.lastFocusedElement = document.activeElement;
    }

    state.activeDrawerTopicId = topicId;
    populateDrawer(topic);

    els.drawerBackdrop.classList.add("is-open");
    els.drawerBackdrop.setAttribute("aria-hidden", "false");
    els.drawer.classList.add("is-open");
    els.drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    els.drawerBody.scrollTop = 0;
    setBackgroundInert(true);

    // Sync URL hash for deep-linking & mobile hardware Back button support
    if (!options.fromPopState) {
      const targetHash = `#topic-${topicId}`;
      if (window.location.hash !== targetHash) {
        try {
          if (wasClosed) history.pushState({ topicId }, "", targetHash);
          else history.replaceState({ topicId }, "", targetHash);
        } catch {}
      }
    }

    setTimeout(() => els.drawerCloseBtn.focus(), 60);
  }

  function populateDrawer(topic) {
    const isDone = state.completed.has(topic.id);
    const isSaved = state.bookmarks.has(topic.id);
    const idx = ROADMAP_TOPICS.findIndex((t) => t.id === topic.id);

    els.drawerStepBadge.textContent = `STEP ${padStep(topic.id)}`;
    els.drawerCategory.textContent = topic.category;
    els.drawerTitle.textContent = topic.title;
    els.drawerPlatform.textContent = `${topic.platform} • ${topic.domain}`;

    els.drawerDifficulty.textContent = topic.difficulty;
    els.drawerDifficulty.className = `px-2.5 py-1 rounded-lg text-xs font-semibold border ${getDifficultyBadgeClasses(
      topic.difficulty
    )}`;
    els.drawerTime.textContent = `⏱ ${topic.estimatedTime}`;

    els.drawerCompleteCheckbox.checked = isDone;
    els.drawerCompleteLabel.textContent = isDone ? "Completed" : "Mark as Completed";

    els.drawerBookmarkBtn.textContent = isSaved ? "★" : "☆";
    els.drawerBookmarkBtn.classList.toggle("text-amber-400", isSaved);
    els.drawerBookmarkBtn.setAttribute(
      "aria-label",
      isSaved ? "Remove from saved queue" : "Save to study queue"
    );

    els.drawerResourceLink.href = topic.url;
    els.drawerWhat.textContent = topic.whatItIs;
    els.drawerWhy.textContent = topic.whyItMatters;

    // Interactive Concept Mastery Checklist
    const checkedIndices = new Set(state.concepts[topic.id] || []);
    const conceptPct = Math.round((checkedIndices.size / topic.keyConcepts.length) * 100);
    els.drawerConceptsProgress.textContent = `${checkedIndices.size} / ${topic.keyConcepts.length} mastered`;
    els.drawerConceptsBar.style.width = `${conceptPct}%`;

    els.drawerConcepts.innerHTML = topic.keyConcepts
      .map((concept, cIdx) => {
        const isChecked = checkedIndices.has(cIdx);
        return `
          <li>
            <label class="flex items-start gap-2.5 p-2 rounded-xl hover:bg-theme-subtle transition cursor-pointer select-none">
              <input
                type="checkbox"
                class="complete-checkbox concept-checkbox mt-0.5"
                data-drawer-concept="${cIdx}"
                ${isChecked ? "checked" : ""}
              />
              <span class="leading-relaxed ${isChecked ? "line-through opacity-65" : "text-theme-primary"}">
                ${escapeHTML(concept)}
              </span>
            </label>
          </li>
        `;
      })
      .join("");

    // Mini-Project
    els.drawerMiniProject.textContent = topic.miniProject || "";

    // Interactive Quiz
    renderDrawerQuiz(topic);

    // Personal Notes
    els.drawerNotesTextarea.value = state.notes[topic.id] || "";
    els.drawerNotesStatus.textContent = state.notes[topic.id]?.trim()
      ? "Saved locally"
      : "Auto-saves locally";

    els.drawerPosition.textContent = `${idx + 1} / ${ROADMAP_TOPICS.length}`;
    els.drawerPrevBtn.disabled = idx <= 0;
    els.drawerNextBtn.disabled = idx >= ROADMAP_TOPICS.length - 1;
  }

  function renderDrawerQuiz(topic) {
    if (!topic.quiz) return;
    const selectedOpt = state.quizSelections[topic.id];
    const passed = state.quizzesPassed.has(topic.id);

    els.drawerQuizBadge.textContent = passed ? "Passed ✓" : "Active Recall";
    els.drawerQuizBadge.className = passed
      ? "text-[11px] font-mono-code font-semibold text-emerald-400"
      : "text-[11px] font-mono-code text-theme-muted";

    els.drawerQuizQuestion.textContent = topic.quiz.question;
    els.drawerQuizOptions.innerHTML = topic.quiz.options
      .map((opt, idx) => {
        let stateClass = "";
        if (typeof selectedOpt === "number") {
          if (idx === topic.quiz.answerIndex) stateClass = "is-correct";
          else if (idx === selectedOpt) stateClass = "is-wrong";
        }
        return `
          <button type="button" data-drawer-quiz-opt="${idx}" class="quiz-option ${stateClass}">
            <span class="font-mono-code text-xs opacity-70 mt-0.5">${String.fromCharCode(65 + idx)}.</span>
            <span>${escapeHTML(opt)}</span>
          </button>
        `;
      })
      .join("");

    if (typeof selectedOpt === "number") {
      const isRight = selectedOpt === topic.quiz.answerIndex;
      els.drawerQuizFeedback.classList.remove("hidden");
      els.drawerQuizFeedback.className = `mt-3 p-3 rounded-xl text-xs leading-relaxed border flex flex-col gap-2 ${
        isRight
          ? "border-emerald-500/40 bg-emerald-500/10 text-theme-primary"
          : "border-rose-500/40 bg-rose-500/10 text-theme-primary"
      }`;
      els.drawerQuizFeedback.innerHTML = `
        <div><strong>${isRight ? "✓ Spot on!" : "✕ Close —"}</strong> ${escapeHTML(topic.quiz.explanation)}</div>
        ${
          !isRight
            ? `<div><button type="button" data-quiz-retry="${topic.id}" class="px-2.5 py-1 rounded-lg border border-theme-strong bg-theme-input text-xs font-medium text-theme-primary hover:border-indigo-400 cursor-pointer">↺ Try Again</button></div>`
            : ""
        }
      `;
    } else {
      els.drawerQuizFeedback.classList.add("hidden");
      els.drawerQuizFeedback.innerHTML = "";
    }
  }

  function closeDrawer(options = {}) {
    if (state.activeDrawerTopicId === null) return;
    state.activeDrawerTopicId = null;
    els.drawerBackdrop.classList.remove("is-open");
    els.drawerBackdrop.setAttribute("aria-hidden", "true");
    els.drawer.classList.remove("is-open");
    els.drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    setBackgroundInert(false);

    // Clean URL hash cleanly
    if (!options.fromPopState && window.location.hash.startsWith("#topic-")) {
      try {
        history.replaceState(null, "", window.location.pathname + window.location.search);
      } catch {}
    }

    // Restore focus to element that opened the drawer (WCAG compliance)
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === "function") {
      try {
        state.lastFocusedElement.focus({ preventScroll: true });
      } catch {
        state.lastFocusedElement.focus();
      }
      state.lastFocusedElement = null;
    }
  }

  // --------------------------------------------------------------------------
  // State Mutations
  // --------------------------------------------------------------------------
  function toggleCompleted(topicId, forceValue) {
    const willBeDone = typeof forceValue === "boolean" ? forceValue : !state.completed.has(topicId);
    if (willBeDone) {
      state.completed.add(topicId);
      recordStudyActivity();
    } else {
      state.completed.delete(topicId);
    }
    writeJSON(STORAGE_KEYS.completed, Array.from(state.completed));
    updateDashboardUI();

    if (state.readingMode && state.activeStatus === "All") {
      const art = els.topicsContainer.querySelector(`[data-reading-article="${topicId}"]`);
      if (art) {
        art.classList.toggle("is-completed", willBeDone);
        const labelEl = art.querySelector(`[data-reading-complete-text="${topicId}"]`);
        if (labelEl) labelEl.textContent = willBeDone ? "Completed" : "Mark Completed";
        const cb = art.querySelector(`[data-toggle-complete="${topicId}"]`);
        if (cb) cb.checked = willBeDone;
      }
    } else {
      renderTopics();
    }

    if (state.activeDrawerTopicId === topicId) {
      const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
      if (topic) populateDrawer(topic);
    }

    const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
    if (topic && willBeDone) {
      const pct = Math.round((state.completed.size / ROADMAP_TOPICS.length) * 100);
      if (state.completed.size === ROADMAP_TOPICS.length) {
        triggerConfetti(95);
        showToast("🎉 You mastered all 32 AI Roadmap topics!", "🏆");
      } else {
        triggerConfetti(32);
        showToast(`Completed "${topic.title}"! (${pct}% done)`, "✓");
      }
    }
  }

  function toggleBookmark(topicId) {
    const willSave = !state.bookmarks.has(topicId);
    if (willSave) state.bookmarks.add(topicId);
    else state.bookmarks.delete(topicId);

    writeJSON(STORAGE_KEYS.bookmarks, Array.from(state.bookmarks));
    updateDashboardUI();
    renderTopics();

    if (state.activeDrawerTopicId === topicId) {
      const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
      if (topic) populateDrawer(topic);
    }

    const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
    if (topic) {
      showToast(
        willSave ? `Saved "${topic.title}" to your study queue` : `Removed "${topic.title}" from saved`,
        willSave ? "★" : "☆"
      );
    }
  }

  function toggleConceptMastered(topicId, conceptIdx, checked) {
    const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
    if (!topic) return;

    const current = new Set(state.concepts[topicId] || []);
    if (checked) {
      current.add(conceptIdx);
      recordStudyActivity();
    } else {
      current.delete(conceptIdx);
    }
    state.concepts[topicId] = Array.from(current).sort((a, b) => a - b);
    writeJSON(STORAGE_KEYS.concepts, state.concepts);
    updateDashboardUI();

    if (state.readingMode) {
      // Patch Reading Mode DOM in-place so open <details> and scroll position stay untouched
      const titleEl = els.topicsContainer.querySelector(`[data-reading-concepts-title="${topicId}"]`);
      if (titleEl) {
        titleEl.textContent = `Key Concepts Checklist (${current.size}/${topic.keyConcepts.length} mastered)`;
      }
      const labelEl = els.topicsContainer.querySelector(`[data-concept-label="${topicId}:${conceptIdx}"]`);
      if (labelEl) {
        labelEl.classList.toggle("line-through", checked);
        labelEl.classList.toggle("opacity-70", checked);
      }
    } else {
      renderTopics();
    }

    if (state.activeDrawerTopicId === topicId) {
      populateDrawer(topic);
    }

    if (checked && current.size === topic.keyConcepts.length && !state.completed.has(topicId)) {
      showToast(`All concepts mastered in "${topic.title}"! Ready to mark complete.`, "🎯");
    }
  }

  function patchReadingQuizInPlace(topic) {
    const box = els.topicsContainer.querySelector(`[data-reading-quiz-box="${topic.id}"]`);
    if (box) {
      box.innerHTML = renderReadingQuizInnerHTML(topic);
    }
    const summaryTitle = els.topicsContainer.querySelector(`[data-reading-quiz-title="${topic.id}"]`);
    if (summaryTitle) {
      summaryTitle.textContent = `⚡ Quick Knowledge Check ${
        state.quizzesPassed.has(topic.id) ? "(Passed ✓)" : ""
      }`;
    }
  }

  function answerQuiz(topicId, optionIdx) {
    const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
    if (!topic || !topic.quiz) return;

    state.quizSelections[topicId] = optionIdx;
    const isCorrect = optionIdx === topic.quiz.answerIndex;

    if (isCorrect) {
      const newlyPassed = !state.quizzesPassed.has(topicId);
      state.quizzesPassed.add(topicId);
      writeJSON(STORAGE_KEYS.quizzesPassed, Array.from(state.quizzesPassed));
      recordStudyActivity();
      if (newlyPassed) {
        triggerConfetti(36);
        showToast(`Knowledge Check passed for "${topic.title}"!`, "⚡");
      }
    }

    updateDashboardUI();
    if (state.readingMode) {
      patchReadingQuizInPlace(topic);
    } else {
      renderTopics();
    }
    if (state.activeDrawerTopicId === topicId) {
      renderDrawerQuiz(topic);
    }
  }

  function retryQuiz(topicId) {
    const topic = ROADMAP_TOPICS.find((t) => t.id === topicId);
    if (!topic) return;
    delete state.quizSelections[topicId];
    if (state.readingMode) {
      patchReadingQuizInPlace(topic);
    }
    if (state.activeDrawerTopicId === topicId) {
      renderDrawerQuiz(topic);
    }
  }

  function saveTopicNote(topicId, value) {
    state.notes[topicId] = value;
    if (value && value.trim()) recordStudyActivity();
    writeJSON(STORAGE_KEYS.notes, state.notes);
    updateDashboardUI();
  }

  function selectTrack(trackId) {
    state.activeTrack = trackId;
    state.activeCategory = "All";
    localStorage.setItem(STORAGE_KEYS.activeTrack, trackId);
    renderCategoryPills();
    updateDashboardUI();
    renderTopics();

    const track = getActiveTrackObj();
    if (trackId !== "all") {
      showToast(`Path active: ${track.name}`, track.icon);
    }
  }

  function clearAllFilters() {
    state.searchQuery = "";
    state.activeCategory = "All";
    state.activeStatus = "All";
    state.activeDifficulty = "All";
    state.bookmarksOnly = false;
    state.activeTrack = "all";
    localStorage.setItem(STORAGE_KEYS.activeTrack, "all");
    els.searchInput.value = "";
    if (els.statusFilter) els.statusFilter.value = "All";
    els.difficultyFilter.value = "All";
    renderCategoryPills();
    updateDashboardUI();
    renderTopics();
  }

  // --------------------------------------------------------------------------
  // Cross-Device JSON Backup & Restore
  // --------------------------------------------------------------------------
  function exportBackupJSON() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      completed: Array.from(state.completed),
      bookmarks: Array.from(state.bookmarks),
      notes: state.notes,
      concepts: state.concepts,
      quizzesPassed: Array.from(state.quizzesPassed),
      streak: state.streak,
      timerSprints: state.timerSprints,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "learn-ai-roadmap-backup.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Backup JSON downloaded — restore on any device!", "💾");
  }

  function importBackupJSON(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || "{}"));
        if (!parsed || typeof parsed !== "object") throw new Error("Invalid backup");

        if (Array.isArray(parsed.completed)) {
          state.completed = new Set(parsed.completed.map(Number).filter(Boolean));
          writeJSON(STORAGE_KEYS.completed, Array.from(state.completed));
        }
        if (Array.isArray(parsed.bookmarks)) {
          state.bookmarks = new Set(parsed.bookmarks.map(Number).filter(Boolean));
          writeJSON(STORAGE_KEYS.bookmarks, Array.from(state.bookmarks));
        }
        if (parsed.notes && typeof parsed.notes === "object") {
          state.notes = parsed.notes;
          writeJSON(STORAGE_KEYS.notes, state.notes);
        }
        if (parsed.concepts && typeof parsed.concepts === "object") {
          state.concepts = parsed.concepts;
          writeJSON(STORAGE_KEYS.concepts, state.concepts);
        }
        if (Array.isArray(parsed.quizzesPassed)) {
          state.quizzesPassed = new Set(parsed.quizzesPassed.map(Number).filter(Boolean));
          writeJSON(STORAGE_KEYS.quizzesPassed, Array.from(state.quizzesPassed));
        }
        if (parsed.streak && typeof parsed.streak === "object") {
          state.streak = parsed.streak;
          writeJSON(STORAGE_KEYS.streak, state.streak);
        }
        if (typeof parsed.timerSprints === "number") {
          state.timerSprints = parsed.timerSprints;
          localStorage.setItem(STORAGE_KEYS.timerSprints, String(state.timerSprints));
        }

        syncTimerUI();
        updateDashboardUI();
        renderTopics();
        showToast("Progress & notes restored from backup!", "✓");
      } catch {
        showToast("Could not read backup file. Please select a valid .json backup.", "✕");
      }
    };
    reader.readAsText(file);
  }

  // --------------------------------------------------------------------------
  // Export Study Notebook (.md Download)
  // --------------------------------------------------------------------------
  function exportStudyNotebook() {
    const completedCount = state.completed.size;
    const total = ROADMAP_TOPICS.length;
    const pct = Math.round((completedCount / total) * 100);

    const lines = [
      `# Learn AI for Everyone — My Study Notebook`,
      `> Curated Roadmap by Rohit Gupta | Exported on ${new Date().toLocaleDateString()}`,
      ``,
      `- **Overall Progress:** ${completedCount} / ${total} topics completed (${pct}%)`,
      `- **Quizzes Passed:** ${state.quizzesPassed.size} / ${total}`,
      `- **Bookmarked Queue:** ${state.bookmarks.size} topics`,
      ``,
      `---`,
      ``,
    ];

    ROADMAP_TOPICS.forEach((topic) => {
      const done = state.completed.has(topic.id) ? "x" : " ";
      const saved = state.bookmarks.has(topic.id) ? " ★" : "";
      const quizMark = state.quizzesPassed.has(topic.id) ? " | Quiz Passed ✓" : "";
      const note = (state.notes[topic.id] || "").trim();
      const checked = new Set(state.concepts[topic.id] || []);

      lines.push(`## [${done}] ${padStep(topic.id)}. ${topic.title}${saved}`);
      lines.push(
        `**Category:** ${topic.category} | **Level:** ${topic.difficulty} | **Est. Time:** ${topic.estimatedTime}${quizMark}`
      );
      lines.push(`**Resource:** ${topic.url}`);
      lines.push(``);
      lines.push(`### Key Concepts`);
      topic.keyConcepts.forEach((c, idx) => {
        lines.push(`- [${checked.has(idx) ? "x" : " "}] ${c}`);
      });
      if (topic.miniProject) {
        lines.push(``);
        lines.push(`**Mini-Project:** ${topic.miniProject}`);
      }
      if (note) {
        lines.push(``);
        lines.push(`### My Notes`);
        lines.push(note);
      }
      lines.push(``);
    });

    const blob = new Blob([lines.join("\n")], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "learn-ai-for-everyone-study-notes.md";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast("Downloaded your Markdown study notebook!", "↓");
  }

  // --------------------------------------------------------------------------
  // Event Listeners
  // --------------------------------------------------------------------------
  function bindEvents() {
    // Cursor-reactive Spotlight Glow on Topic Cards
    els.topicsContainer.addEventListener("mousemove", (e) => {
      if (state.readingMode) return;
      const card = e.target.closest(".topic-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });

    // Focus Timer Popover & Controls
    els.timerToggleBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = els.timerPopover.classList.contains("hidden");
      els.timerPopover.classList.toggle("hidden", !willOpen);
      els.timerToggleBtn.setAttribute("aria-expanded", String(willOpen));
    });

    document.addEventListener("click", (e) => {
      if (!els.timerPopover.classList.contains("hidden")) {
        const clickedMobileTimer = e.target.closest('[data-mobile-nav="timer"]');
        if (!els.timerPopover.contains(e.target) && !els.timerToggleBtn.contains(e.target) && !clickedMobileTimer) {
          els.timerPopover.classList.add("hidden");
          els.timerToggleBtn.setAttribute("aria-expanded", "false");
          syncMobileNavUI();
        }
      }
    });

    // Mobile Bottom Navigation Bar Actions (Phone Thumb-Zone UX)
    if (els.mobileBottomNav) {
      els.mobileBottomNav.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-mobile-nav]");
        if (!btn) return;
        const action = btn.dataset.mobileNav;

        if (action === "explore") {
          els.timerPopover.classList.add("hidden");
          if (state.bookmarksOnly) {
            state.bookmarksOnly = false;
            updateDashboardUI();
            renderTopics();
          }
          els.exploreSection?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (action === "up-next") {
          els.timerPopover.classList.add("hidden");
          const next = getNextRecommendedTopic();
          if (next) {
            openDrawer(next.id);
          } else {
            showToast("All topics in this path are completed!", "🏆");
          }
        } else if (action === "saved") {
          els.timerPopover.classList.add("hidden");
          state.bookmarksOnly = !state.bookmarksOnly;
          updateDashboardUI();
          renderTopics();
          els.exploreSection?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (action === "focus") {
          els.timerPopover.classList.add("hidden");
          setReadingMode(!state.readingMode, true);
        } else if (action === "timer") {
          const willOpen = els.timerPopover.classList.contains("hidden");
          els.timerPopover.classList.toggle("hidden", !willOpen);
          els.timerToggleBtn.setAttribute("aria-expanded", String(willOpen));
        }

        syncMobileNavUI();
      });
    }

    // Touch Swipe-Down-to-Close Gesture on Mobile Bottom Sheet Drawer
    if (els.drawerDragZone) {
      let dragStartY = 0;
      let currentDeltaY = 0;

      els.drawerDragZone.addEventListener(
        "touchstart",
        (e) => {
          if (window.innerWidth >= 768) return;
          dragStartY = e.touches[0].clientY;
          currentDeltaY = 0;
          els.drawer.classList.add("is-dragging");
        },
        { passive: true }
      );

      els.drawerDragZone.addEventListener(
        "touchmove",
        (e) => {
          if (window.innerWidth >= 768) return;
          currentDeltaY = Math.max(0, e.touches[0].clientY - dragStartY);
          els.drawer.style.transform = `translateY(${currentDeltaY}px)`;
        },
        { passive: true }
      );

      els.drawerDragZone.addEventListener("touchend", () => {
        if (window.innerWidth >= 768) return;
        els.drawer.classList.remove("is-dragging");
        els.drawer.style.transform = "";
        if (currentDeltaY > 90) {
          closeDrawer();
        }
      });
    }

    // Floating Back-to-Top Visibility on Scroll
    if (els.backToTopBtn) {
      window.addEventListener(
        "scroll",
        () => {
          const show = window.scrollY > 480;
          els.backToTopBtn.classList.toggle("is-visible", show);
        },
        { passive: true }
      );

      els.backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    els.timerPresetBtns.forEach((btn) => {
      btn.addEventListener("click", () => resetTimer(Number(btn.dataset.timerPreset)));
    });
    els.timerStartBtn.addEventListener("click", startOrPauseTimer);
    els.timerResetBtn.addEventListener("click", () => resetTimer());
    if (els.timerCloseBtn) {
      els.timerCloseBtn.addEventListener("click", () => {
        els.timerPopover.classList.add("hidden");
        els.timerToggleBtn.setAttribute("aria-expanded", "false");
        syncMobileNavUI();
      });
    }

    // Light / Dark Mode toggle
    els.themeToggle.addEventListener("click", () => {
      if (state.readingMode) {
        state.readingPaper = state.readingPaper === "sepia" ? "dark-paper" : "sepia";
        syncReadingModeUI();
        showToast(
          state.readingPaper === "sepia" ? "Reading paper: Warm Sepia" : "Reading paper: Dark Paper",
          "◐"
        );
        return;
      }
      state.theme = state.theme === "dark" ? "light" : "dark";
      syncThemeUI();
    });

    function setReadingMode(enabled, notify = false) {
      const wasEnabled = state.readingMode;
      state.readingMode = enabled;
      syncReadingModeUI();
      renderTopics();
      // Prevent landing in empty space near footer when exiting tall Reading Mode
      if (wasEnabled && !enabled && els.exploreSection) {
        const exploreTop = els.exploreSection.getBoundingClientRect().top + window.scrollY;
        if (window.scrollY > exploreTop + 120) {
          els.exploreSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
      if (notify) {
        showToast(
          enabled ? "Reading Mode enabled — study distraction-free" : "Reading Mode exited",
          "📖"
        );
      }
    }

    // Reading Mode (Focus Mode) toggle
    els.readingModeToggle.addEventListener("click", () => {
      setReadingMode(!state.readingMode, true);
    });

    els.exitReadingMode.addEventListener("click", () => {
      setReadingMode(false, false);
    });

    els.paperBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.readingPaper = btn.dataset.paperChoice;
        syncReadingModeUI();
      });
    });

    els.fontBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.readingFont = btn.dataset.fontChoice;
        syncReadingModeUI();
      });
    });

    els.sizeBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.textSize = btn.dataset.sizeChoice;
        syncReadingModeUI();
      });
    });

    // View Switcher (Grid vs Roadmap)
    els.viewBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        state.viewMode = btn.dataset.view;
        syncViewSwitcherUI();
        if (state.readingMode) {
          setReadingMode(false, false);
        } else {
          renderTopics();
        }
      });
    });

    // Domain Mastery Quick-Jump
    els.domainMasteryGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-domain-jump]");
      if (!btn) return;
      const cat = btn.dataset.domainJump;
      state.activeCategory = state.activeCategory === cat ? "All" : cat;
      if (state.activeTrack !== "all") {
        state.activeTrack = "all";
        localStorage.setItem(STORAGE_KEYS.activeTrack, "all");
      }
      renderCategoryPills();
      updateDashboardUI();
      renderTopics();
    });

    // Up Next Spotlight Card Actions
    els.upNextCard.addEventListener("click", (e) => {
      const openBtn = e.target.closest("[data-open-topic-direct]");
      if (openBtn) {
        openDrawer(Number(openBtn.dataset.openTopicDirect));
        return;
      }
      const completeBtn = e.target.closest("[data-quick-complete]");
      if (completeBtn) {
        toggleCompleted(Number(completeBtn.dataset.quickComplete), true);
        return;
      }
      const trackBtn = e.target.closest("[data-select-track]");
      if (trackBtn) {
        selectTrack(trackBtn.dataset.selectTrack);
      }
    });

    // Curated Learning Tracks Selector
    els.learningTracksGrid.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-select-track]");
      if (!btn) return;
      selectTrack(btn.dataset.selectTrack);
    });

    els.resetTrackBtn.addEventListener("click", () => selectTrack("all"));

    // Export Notes & Cross-Device JSON Backup/Restore
    els.exportNotesBtn.addEventListener("click", exportStudyNotebook);
    if (els.backupJsonBtn) {
      els.backupJsonBtn.addEventListener("click", exportBackupJSON);
    }
    if (els.restoreJsonBtn && els.importBackupInput) {
      els.restoreJsonBtn.addEventListener("click", () => els.importBackupInput.click());
      els.importBackupInput.addEventListener("change", (e) => {
        const file = e.target.files?.[0];
        if (file) importBackupJSON(file);
        e.target.value = "";
      });
    }

    // Search input
    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderTopics();
    });

    els.searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        if (state.searchQuery) {
          state.searchQuery = "";
          els.searchInput.value = "";
          renderTopics();
        }
        els.searchInput.blur();
      }
    });

    els.searchClearBtn.addEventListener("click", () => {
      state.searchQuery = "";
      els.searchInput.value = "";
      els.searchInput.focus();
      renderTopics();
    });

    // Status filter
    if (els.statusFilter) {
      els.statusFilter.addEventListener("change", (e) => {
        state.activeStatus = e.target.value;
        renderTopics();
      });
    }

    // Difficulty filter
    els.difficultyFilter.addEventListener("change", (e) => {
      state.activeDifficulty = e.target.value;
      renderTopics();
    });

    // Bookmarks filter toggle
    els.bookmarksFilterBtn.addEventListener("click", () => {
      state.bookmarksOnly = !state.bookmarksOnly;
      updateDashboardUI();
      renderTopics();
    });

    // Category filter pills (delegated)
    els.categoryPills.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-category]");
      if (!btn) return;
      state.activeCategory = btn.dataset.category;
      renderCategoryPills();
      updateDashboardUI();
      renderTopics();
    });

    // Clear filters buttons
    els.clearAllFiltersBtn.addEventListener("click", clearAllFilters);
    els.emptyResetBtn.addEventListener("click", clearAllFilters);

    // Reset Progress (two-click safety confirmation; resets completions, concepts, quizzes & streak while preserving notes/bookmarks)
    els.resetProgressBtn.addEventListener("click", () => {
      const hasCheckedConcepts = Object.values(state.concepts).some((arr) => Array.isArray(arr) && arr.length > 0);
      const hasAnyProgress =
        state.completed.size > 0 ||
        state.quizzesPassed.size > 0 ||
        hasCheckedConcepts ||
        getActiveStreakDays() > 0;

      if (!hasAnyProgress) {
        showToast("No learning progress to reset yet.", "ℹ");
        return;
      }

      if (!state.resetConfirmArmed) {
        state.resetConfirmArmed = true;
        els.resetProgressBtn.textContent = "Confirm Reset?";
        els.resetProgressBtn.classList.add("text-rose-400", "border-rose-400/60");

        clearTimeout(state.resetConfirmTimer);
        state.resetConfirmTimer = setTimeout(() => {
          state.resetConfirmArmed = false;
          els.resetProgressBtn.textContent = "Reset Progress";
          els.resetProgressBtn.classList.remove("text-rose-400", "border-rose-400/60");
        }, 4000);
        return;
      }

      clearTimeout(state.resetConfirmTimer);
      state.resetConfirmArmed = false;
      els.resetProgressBtn.textContent = "Reset Progress";
      els.resetProgressBtn.classList.remove("text-rose-400", "border-rose-400/60");

      state.completed.clear();
      state.quizzesPassed.clear();
      state.quizSelections = {};
      state.concepts = {};
      state.streak = { count: 0, lastDate: null };

      writeJSON(STORAGE_KEYS.completed, []);
      writeJSON(STORAGE_KEYS.quizzesPassed, []);
      writeJSON(STORAGE_KEYS.concepts, {});
      writeJSON(STORAGE_KEYS.streak, state.streak);

      updateDashboardUI();
      renderTopics();
      if (state.activeDrawerTopicId !== null) {
        const topic = ROADMAP_TOPICS.find((t) => t.id === state.activeDrawerTopicId);
        if (topic) populateDrawer(topic);
      }
      showToast("Progress reset to 0 / 32 (notes & bookmarks preserved).", "↺");
    });

    // Delegated Change Event inside Topics Container (Completion + Reading Mode Concepts)
    els.topicsContainer.addEventListener("change", (e) => {
      const completeCheckbox = e.target.closest("[data-toggle-complete]");
      if (completeCheckbox) {
        toggleCompleted(Number(completeCheckbox.dataset.toggleComplete), completeCheckbox.checked);
        return;
      }

      const conceptCheckbox = e.target.closest("[data-toggle-concept]");
      if (conceptCheckbox) {
        const [tid, cIdx] = conceptCheckbox.dataset.toggleConcept.split(":").map(Number);
        toggleConceptMastered(tid, cIdx, conceptCheckbox.checked);
      }
    });

    // Delegated Click Events inside Topics Container
    els.topicsContainer.addEventListener("click", (e) => {
      // Bookmark toggle
      const bookmarkBtn = e.target.closest("[data-toggle-bookmark]");
      if (bookmarkBtn) {
        e.stopPropagation();
        toggleBookmark(Number(bookmarkBtn.dataset.toggleBookmark));
        return;
      }

      // Inline Quiz Retry inside Reading Mode
      const retryBtn = e.target.closest("[data-quiz-retry]");
      if (retryBtn) {
        e.stopPropagation();
        retryQuiz(Number(retryBtn.dataset.quizRetry));
        return;
      }

      // Inline Quiz inside Reading Mode
      const inlineQuizBtn = e.target.closest("[data-inline-quiz]");
      if (inlineQuizBtn) {
        e.stopPropagation();
        const [tid, optIdx] = inlineQuizBtn.dataset.inlineQuiz.split(":").map(Number);
        answerQuiz(tid, optIdx);
        return;
      }

      // Do not open topic drawer when interacting with checkboxes, labels, links, summaries, or textareas
      if (
        e.target.closest("[data-stop-propagation]") ||
        e.target.closest("[data-toggle-complete]") ||
        e.target.closest("[data-toggle-concept]") ||
        e.target.closest("label") ||
        e.target.closest("a") ||
        e.target.closest("textarea") ||
        e.target.closest("details")
      ) {
        return;
      }

      // Open topic detail drawer (Grid / Roadmap cards)
      const card = e.target.closest("[data-open-topic]");
      if (card) {
        openDrawer(Number(card.dataset.openTopic));
      }
    });

    // Keyboard activation (Enter / Space) on focused cards
    els.topicsContainer.addEventListener("keydown", (e) => {
      if (e.key !== "Enter" && e.code !== "Enter" && e.key !== " ") return;
      const targetEl = e.target instanceof Element ? e.target : document.activeElement;
      if (!targetEl) return;
      if (targetEl.closest("a, button, input, label, textarea, select, summary")) return;
      const card = targetEl.closest("[data-open-topic]");
      if (!card) return;
      e.preventDefault();
      e.stopPropagation();
      openDrawer(Number(card.dataset.openTopic));
    });

    // Inline Reading Mode notes auto-save
    els.topicsContainer.addEventListener("input", (e) => {
      const textarea = e.target.closest("[data-inline-note]");
      if (!textarea) return;
      const topicId = Number(textarea.dataset.inlineNote);
      saveTopicNote(topicId, textarea.value);
      const statusEl = els.topicsContainer.querySelector(`[data-note-status="${topicId}"]`);
      if (statusEl) statusEl.textContent = "Saved ✓";
    });

    // Drawer Controls
    els.drawerCloseBtn.addEventListener("click", closeDrawer);
    els.drawerBackdrop.addEventListener("click", closeDrawer);

    els.drawerCompleteCheckbox.addEventListener("change", (e) => {
      if (state.activeDrawerTopicId === null) return;
      toggleCompleted(state.activeDrawerTopicId, e.target.checked);
    });

    els.drawerBookmarkBtn.addEventListener("click", () => {
      if (state.activeDrawerTopicId === null) return;
      toggleBookmark(state.activeDrawerTopicId);
    });

    // Drawer Concept Checklist
    els.drawerConcepts.addEventListener("change", (e) => {
      const cb = e.target.closest("[data-drawer-concept]");
      if (!cb || state.activeDrawerTopicId === null) return;
      toggleConceptMastered(state.activeDrawerTopicId, Number(cb.dataset.drawerConcept), cb.checked);
    });

    // Drawer Interactive Quiz & Retry
    els.drawerQuizOptions.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-drawer-quiz-opt]");
      if (!btn || state.activeDrawerTopicId === null) return;
      answerQuiz(state.activeDrawerTopicId, Number(btn.dataset.drawerQuizOpt));
    });

    els.drawerQuizFeedback.addEventListener("click", (e) => {
      const retryBtn = e.target.closest("[data-quiz-retry]");
      if (!retryBtn) return;
      retryQuiz(Number(retryBtn.dataset.quizRetry));
    });

    // Drawer Notes Auto-Save (Avoid rebuilding all 32 cards on every keystroke!)
    els.drawerNotesTextarea.addEventListener("input", (e) => {
      if (state.activeDrawerTopicId === null) return;
      const tid = state.activeDrawerTopicId;
      const hadNote = Boolean(state.notes[tid] && state.notes[tid].trim().length > 0);
      saveTopicNote(tid, e.target.value);
      const hasNote = Boolean(state.notes[tid] && state.notes[tid].trim().length > 0);
      els.drawerNotesStatus.textContent = "Saved ✓";
      if (hadNote !== hasNote) {
        renderTopics();
      }
    });

    els.drawerCopyLinkBtn.addEventListener("click", async () => {
      const topic = ROADMAP_TOPICS.find((t) => t.id === state.activeDrawerTopicId);
      if (!topic) return;
      try {
        await navigator.clipboard.writeText(topic.url);
        showToast(`Copied link for ${topic.title}`, "📋");
      } catch {
        showToast(topic.url, "🔗");
      }
    });

    function navigateDrawer(delta) {
      const idx = ROADMAP_TOPICS.findIndex((t) => t.id === state.activeDrawerTopicId);
      const targetIdx = idx + delta;
      if (targetIdx >= 0 && targetIdx < ROADMAP_TOPICS.length) {
        const next = ROADMAP_TOPICS[targetIdx];
        state.activeDrawerTopicId = next.id;
        populateDrawer(next);
        els.drawerBody.scrollTop = 0;
        try {
          history.replaceState({ topicId: next.id }, "", `#topic-${next.id}`);
        } catch {}
      }
    }

    // Browser / Mobile Hardware Back-Button Drawer Support
    window.addEventListener("popstate", () => {
      const match = window.location.hash.match(/^#topic-(\d+)$/);
      if (match) {
        openDrawer(Number(match[1]), { fromPopState: true });
      } else if (state.activeDrawerTopicId !== null) {
        closeDrawer({ fromPopState: true });
      }
    });

    els.drawerPrevBtn.addEventListener("click", () => navigateDrawer(-1));
    els.drawerNextBtn.addEventListener("click", () => navigateDrawer(1));

    // Share This Roadmap button
    els.shareRoadmapBtn.addEventListener("click", async () => {
      const shareUrl = window.location.href;
      const shareData = {
        title: "Learn AI for Everyone",
        text: "Learn AI for Everyone — The Complete 32-Step Free AI Roadmap curated by Rohit Gupta!",
        url: shareUrl,
      };

      if (navigator.share) {
        try {
          await navigator.share(shareData);
          return;
        } catch {
          // Fallback to clipboard
        }
      }

      try {
        await navigator.clipboard.writeText(shareUrl);
        showToast("Roadmap link copied to clipboard!", "🔗");
      } catch {
        showToast("Copy the URL from your browser address bar to share!", "🔗");
      }
    });

    // Copy Creator Email button
    if (els.copyEmailBtn) {
      els.copyEmailBtn.addEventListener("click", async () => {
        const email = ROADMAP_CONFIG.creatorEmail || "RohitGupta3D@gmail.com";
        try {
          await navigator.clipboard.writeText(email);
          showToast(`Copied ${email} to clipboard!`, "✉");
        } catch {
          showToast(`Email: ${email}`, "✉");
        }
      });
    }

    // PWA Native Install Prompt Capture (Android Chrome / Edge / Samsung Internet / Desktop)
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      state.deferredInstallPrompt = e;
      syncInstallButtonsUI();
    });

    window.addEventListener("appinstalled", () => {
      state.deferredInstallPrompt = null;
      state.isInstalledStandalone = true;
      closeInstallModal();
      syncInstallButtonsUI();
      triggerConfetti(70);
      showToast("Learn AI shortcut added to your Home Screen!", "⚡");
    });

    els.installTriggers.forEach((btn) => {
      btn.addEventListener("click", handleInstallTriggerClick);
    });

    if (els.installModalClose) els.installModalClose.addEventListener("click", closeInstallModal);
    if (els.installDoneBtn) els.installDoneBtn.addEventListener("click", closeInstallModal);
    if (els.installModalBackdrop) els.installModalBackdrop.addEventListener("click", closeInstallModal);

    els.installTabBtns.forEach((btn) => {
      btn.addEventListener("click", () => setInstallTab(btn.dataset.installTab));
    });

    if (els.installNativePromptBtn) {
      els.installNativePromptBtn.addEventListener("click", triggerNativeInstallPrompt);
    }

    if (els.installCopyUrlBtn) {
      els.installCopyUrlBtn.addEventListener("click", async () => {
        const url = ROADMAP_CONFIG.liveUrl || window.location.href;
        try {
          await navigator.clipboard.writeText(url);
          showToast("Link copied! Open in Safari or Chrome to add shortcut.", "📋");
        } catch {
          showToast(url, "🔗");
        }
      });
    }

    // Global Keyboard Shortcuts: "/", "Escape", "← / →", and WCAG Focus Trap inside Drawer
    document.addEventListener("keydown", (e) => {
      const activeTag = document.activeElement?.tagName;
      const isTyping =
        activeTag === "INPUT" ||
        activeTag === "TEXTAREA" ||
        activeTag === "SELECT" ||
        document.activeElement?.isContentEditable;

      // WCAG Modal Focus Trap when Topic Drawer is open
      if (e.key === "Tab" && state.activeDrawerTopicId !== null) {
        const focusables = Array.from(
          els.drawer.querySelectorAll(
            'a[href], button:not([disabled]), input:not([disabled]), textarea:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length > 0) {
          const first = focusables[0];
          const last = focusables[focusables.length - 1];
          if (e.shiftKey) {
            if (document.activeElement === first || !els.drawer.contains(document.activeElement)) {
              e.preventDefault();
              last.focus();
            }
          } else {
            if (document.activeElement === last || !els.drawer.contains(document.activeElement)) {
              e.preventDefault();
              first.focus();
            }
          }
        }
        return;
      }

      if (e.key === "Escape") {
        if (state.installModalOpen) {
          e.preventDefault();
          closeInstallModal();
          return;
        }
        if (!els.timerPopover.classList.contains("hidden")) {
          els.timerPopover.classList.add("hidden");
          els.timerToggleBtn.setAttribute("aria-expanded", "false");
          syncMobileNavUI();
          return;
        }
        if (state.activeDrawerTopicId !== null) {
          e.preventDefault();
          closeDrawer();
          return;
        }
      }

      if (state.activeDrawerTopicId !== null && !isTyping) {
        if (e.key === "ArrowLeft") {
          e.preventDefault();
          navigateDrawer(-1);
          return;
        }
        if (e.key === "ArrowRight") {
          e.preventDefault();
          navigateDrawer(1);
          return;
        }
      }

      if (e.key === "/" && !isTyping && state.activeDrawerTopicId === null) {
        e.preventDefault();
        e.stopPropagation();
        // Defer focus to next frame so synthetic/native keystroke never inserts "/" into search input
        const prevVal = els.searchInput.value;
        requestAnimationFrame(() => {
          els.searchInput.focus();
          if (els.searchInput.value === "/" + prevVal || els.searchInput.value === prevVal + "/") {
            els.searchInput.value = prevVal;
          }
          els.searchInput.select();
        });
      }
    });
  }

  // --------------------------------------------------------------------------
  // Initialize App
  // --------------------------------------------------------------------------
  function init() {
    syncThemeUI();
    syncReadingModeUI();
    syncViewSwitcherUI();
    syncTimerUI();
    syncInstallButtonsUI();
    renderCategoryPills();
    updateDashboardUI();
    renderTopics();
    bindEvents();

    // Support direct URL hash deep-links (e.g. #topic-16 opens RAG immediately)
    const hashMatch = window.location.hash.match(/^#topic-(\d+)$/);
    if (hashMatch) {
      openDrawer(Number(hashMatch[1]), { fromPopState: true });
    }

    // Register lightweight Service Worker for offline reading & high-scale caching
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {});
      });
    }
  }

  init();
})();
