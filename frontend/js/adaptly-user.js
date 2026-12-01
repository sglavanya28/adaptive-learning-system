/**
 * adaptly-user.js
 * ─────────────────────────────────────────────────────────────────────────
 * Frontend User, Session & Activity State Management (localStorage / sessionStorage)
 *
 * Clearly separated from backend APIs — all data is scoped per logged-in
 * user email (`adaptly_data_<email>`) so test accounts stay completely isolated.
 * ─────────────────────────────────────────────────────────────────────────
 */

const AdaptlyUser = (() => {
  const SS_LOGGED_IN = "adaptly_logged_in";
  const SS_NAME      = "adaptly_user_name";
  const SS_EMAIL     = "adaptly_user_email";

  function dataKey(email) {
    return "adaptly_data_" + (email || "").toLowerCase().trim();
  }

  // ── Session Helpers ─────────────────────────────────────────────────────
  function isLoggedIn() {
    return sessionStorage.getItem(SS_LOGGED_IN) === "true" && !!currentEmail();
  }

  function currentEmail() {
    return (sessionStorage.getItem(SS_EMAIL) || "").toLowerCase().trim();
  }

  function currentName() {
    return sessionStorage.getItem(SS_NAME) || "";
  }

  function requireAuth(loginPage = "index.html") {
    if (!isLoggedIn()) {
      window.location.replace(loginPage);
    }
  }

  function logout(loginPage = "index.html") {
    sessionStorage.removeItem(SS_LOGGED_IN);
    sessionStorage.removeItem(SS_NAME);
    sessionStorage.removeItem(SS_EMAIL);
    window.location.href = loginPage;
  }

  // ── Date Helpers ────────────────────────────────────────────────────────
  function todayString() {
    return new Date().toISOString().slice(0, 10);
  }

  function mondayOf(dateStr) {
    const d = new Date(dateStr);
    const day = d.getDay();
    const diff = day === 0 ? -6 : 1 - day;
    d.setDate(d.getDate() + diff);
    return d.toISOString().slice(0, 10);
  }

  function todayIndex() {
    const day = new Date().getDay();
    return day === 0 ? 6 : day - 1;
  }

  // ── Storage Read / Write ────────────────────────────────────────────────
  function loadData(email) {
    try {
      const raw = localStorage.getItem(dataKey(email));
      if (raw) return JSON.parse(raw);
    } catch (_) { /* ignore */ }
    return null;
  }

  function saveData(email, data) {
    try {
      localStorage.setItem(dataKey(email), JSON.stringify(data));
    } catch (_) { /* ignore */ }
  }

  function createFreshProfile(email, name) {
    const today = todayString();
    return {
      name,
      email,
      joinedAt: today,
      streakDays: 1,
      lastActiveDate: today,
      weekActivity: [0, 0, 0, 0, 0, 0, 0],
      weekStart: mondayOf(today),
      assessments: [],
      activities: [],
      settings: {
        dailyGoalMinutes: 30,
        preferredMode: "Evaluate First, Then Learn",
        notificationsEnabled: true
      }
    };
  }

  function getOrInitData() {
    const email = currentEmail();
    const name = currentName();
    if (!email) return createFreshProfile("", name || "Learner");

    const today = todayString();
    let data = loadData(email);

    if (!data) {
      data = createFreshProfile(email, name);
    } else {
      if (name) data.name = name;
      if (!Array.isArray(data.assessments)) data.assessments = [];
      if (!Array.isArray(data.activities)) data.activities = [];
      if (!data.settings) {
        data.settings = {
          dailyGoalMinutes: 30,
          preferredMode: "Evaluate First, Then Learn",
          notificationsEnabled: true
        };
      }
    }

    // Streak update
    if (data.lastActiveDate !== today) {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const yStr = yesterday.toISOString().slice(0, 10);
      if (data.lastActiveDate === yStr) {
        data.streakDays = (data.streakDays || 0) + 1;
      } else {
        data.streakDays = 1;
      }
      data.lastActiveDate = today;
    }

    // Weekly activity reset
    const thisMonday = mondayOf(today);
    if (data.weekStart !== thisMonday) {
      data.weekActivity = [0, 0, 0, 0, 0, 0, 0];
      data.weekStart = thisMonday;
    }

    saveData(email, data);
    return data;
  }

  function resetUserData() {
    const email = currentEmail();
    const name = currentName();
    if (!email) return null;
    const fresh = createFreshProfile(email, name);
    saveData(email, fresh);
    return fresh;
  }

  function updateSettings(partial) {
    const email = currentEmail();
    if (!email) return null;
    const data = getOrInitData();
    data.settings = Object.assign({}, data.settings, partial);
    saveData(email, data);
    return data.settings;
  }

  // ── Assessment History (compatible with quiz.js + workflow) ─────────────
  function saveAssessmentResult(result) {
    const email = currentEmail();
    if (!email) return;
    const data = getOrInitData();
    data.assessments.unshift(result);
    if (data.assessments.length > 30) {
      data.assessments = data.assessments.slice(0, 30);
    }
    saveData(email, data);
  }

  function addStudyMinutes(mins) {
    const email = currentEmail();
    if (!email || !mins) return;
    const data = getOrInitData();
    data.weekActivity[todayIndex()] = (data.weekActivity[todayIndex()] || 0) + mins;
    saveData(email, data);
  }

  // ── Activity Workflow Management ────────────────────────────────────────
  function computeActivityProgress(activity) {
    if (!activity || !Array.isArray(activity.steps) || activity.steps.length === 0) {
      return 0;
    }
    if (activity.status === "Completed") return 100;
    const completedCount = Array.isArray(activity.completedSteps)
      ? activity.completedSteps.length
      : 0;
    return Math.min(100, Math.round((completedCount / activity.steps.length) * 100));
  }

  function createActivity({ title, optionType, mode, steps, meta = {}, startImmediately = true, attemptNumber = 1 }) {
    const email = currentEmail();
    if (!email) return null;
    const data = getOrInitData();
    const now = new Date().toISOString();

    const completedSteps = [];
    let currentStepIndex = 0;
    let status = "Pending";

    if (startImmediately) {
      status = "In Progress";
      if (steps.length > 1) {
        completedSteps.push(steps[0].id);
        currentStepIndex = 1;
      }
    }

    const activity = {
      id: "act_" + Date.now() + "_" + Math.random().toString(36).slice(2, 6),
      title,
      optionType,
      mode,
      meta,
      steps,
      currentStepIndex,
      completedSteps,
      status,
      progressPct: 0,
      startedAt: now,
      updatedAt: now,
      assessmentAnswers: {},
      practiceAnswers: {},
      reassessmentAnswers: {},
      evaluation: null,
      reassessmentEvaluation: null,
      conceptsCompleted: [],
      attemptNumber
    };

    activity.progressPct = computeActivityProgress(activity);
    data.activities.unshift(activity);
    saveData(email, data);
    return activity;
  }

  function getActivities() {
    return getOrInitData().activities || [];
  }

  function getActivity(activityId) {
    return getActivities().find(a => a.id === activityId) || null;
  }

  function updateActivity(activityId, mutatorFn) {
    const email = currentEmail();
    if (!email) return null;
    const data = getOrInitData();
    const idx = data.activities.findIndex(a => a.id === activityId);
    if (idx === -1) return null;

    const activity = data.activities[idx];
    mutatorFn(activity);
    activity.updatedAt = new Date().toISOString();
    activity.progressPct = computeActivityProgress(activity);

    saveData(email, data);
    return activity;
  }

  function completeStep(activityId, stepId, nextIndex) {
    return updateActivity(activityId, (act) => {
      if (act.status === "Cancelled" || act.status === "Completed") return;
      if (act.status === "Pending") act.status = "In Progress";

      if (stepId && !act.completedSteps.includes(stepId)) {
        act.completedSteps.push(stepId);
      }

      if (typeof nextIndex === "number") {
        act.currentStepIndex = Math.max(0, Math.min(act.steps.length - 1, nextIndex));
      }
    });
  }

  function goToStep(activityId, index) {
    return updateActivity(activityId, (act) => {
      if (act.status === "Pending") act.status = "In Progress";
      act.currentStepIndex = Math.max(0, Math.min(act.steps.length - 1, index));
    });
  }

  function completeActivity(activityId) {
    return updateActivity(activityId, (act) => {
      if (act.status === "Cancelled") return;
      act.steps.forEach(s => {
        if (!act.completedSteps.includes(s.id)) {
          act.completedSteps.push(s.id);
        }
      });
      act.currentStepIndex = act.steps.length - 1;
      act.status = "Completed";
      act.progressPct = 100;
    });
  }

  function cancelActivity(activityId) {
    return updateActivity(activityId, (act) => {
      if (act.status === "Completed") return;
      act.status = "Cancelled";
    });
  }

  function restartActivity(activityId) {
    const prev = getActivity(activityId);
    if (!prev) return null;

    const sameTitleAttempts = getActivities().filter(a => a.title === prev.title).length;
    return createActivity({
      title: prev.title,
      optionType: prev.optionType,
      mode: prev.mode,
      steps: prev.steps,
      meta: prev.meta,
      startImmediately: true,
      attemptNumber: sameTitleAttempts + 1
    });
  }

  // ── Derived Analytics ───────────────────────────────────────────────────
  function computeStats(data) {
    const assessments = data.assessments || [];
    const activities = data.activities || [];

    const conceptMap = {};

    assessments.forEach(r => {
      (r.conceptBreakdown || []).forEach(c => {
        if (!conceptMap[c.name]) conceptMap[c.name] = { total: 0, count: 0 };
        conceptMap[c.name].total += c.pct;
        conceptMap[c.name].count += 1;
      });
    });

    activities.forEach(act => {
      const ev = act.reassessmentEvaluation || act.evaluation;
      if (ev && Array.isArray(ev.conceptScores)) {
        ev.conceptScores.forEach(c => {
          if (!conceptMap[c.name]) conceptMap[c.name] = { total: 0, count: 0 };
          conceptMap[c.name].total += c.pct;
          conceptMap[c.name].count += 1;
        });
      }
    });

    const conceptMastery = Object.entries(conceptMap)
      .map(([name, v]) => ({
        name,
        pct: Math.round(v.total / v.count)
      }))
      .sort((a, b) => b.pct - a.pct);

    const mastered = conceptMastery.filter(c => c.pct >= 80).length;
    const needsPractice = conceptMastery.filter(c => c.pct < 60).length;

    const activityCounts = {
      total: activities.length,
      completed: activities.filter(a => a.status === "Completed").length,
      inProgress: activities.filter(a => a.status === "In Progress").length,
      pending: activities.filter(a => a.status === "Pending").length,
      cancelled: activities.filter(a => a.status === "Cancelled").length
    };

    return {
      assessed: conceptMastery.length,
      mastered,
      needsPractice,
      conceptMastery,
      activityCounts
    };
  }

  function computeLearningPath(conceptMastery) {
    if (!conceptMastery || conceptMastery.length === 0) return [];
    const sorted = [...conceptMastery].sort((a, b) => {
      if (a.pct >= 80 && b.pct < 80) return -1;
      if (b.pct >= 80 && a.pct < 80) return 1;
      return a.pct - b.pct;
    });

    return sorted.slice(0, 6).map((c, i) => ({
      num: i + 1,
      name: c.name,
      pct: c.pct,
      status: c.pct >= 80 ? "done" : c.pct >= 40 ? "current" : "pending"
    }));
  }

  function getNotifications() {
    const data = getOrInitData();
    const list = [];
    const activities = data.activities || [];

    const inProg = activities.filter(a => a.status === "In Progress");
    inProg.slice(0, 2).forEach(a => {
      list.push({
        icon: "fa-solid fa-play-circle",
        text: `Resume "${a.title}" (${a.progressPct}% completed)`,
        href: `step2.html#activity/${a.id}`
      });
    });

    const completed = activities.filter(a => a.status === "Completed");
    if (completed.length > 0) {
      list.push({
        icon: "fa-solid fa-circle-check",
        text: `Completed "${completed[0].title}"! View your results in Dashboard.`,
        href: "dashboard.html"
      });
    }

    if (list.length === 0) {
      list.push({
        icon: "fa-solid fa-sparkles",
        text: `Welcome to Adaptly, ${(data.name || "Learner").split(/\s+/)[0]}! Choose a learning option to begin.`,
        href: "step2.html#home"
      });
    }

    return list;
  }

  return {
    isLoggedIn,
    currentEmail,
    currentName,
    requireAuth,
    logout,
    todayIndex,
    getOrInitData,
    resetUserData,
    updateSettings,
    saveAssessmentResult,
    addStudyMinutes,
    computeActivityProgress,
    createActivity,
    getActivities,
    getActivity,
    updateActivity,
    completeStep,
    goToStep,
    completeActivity,
    cancelActivity,
    restartActivity,
    computeStats,
    computeLearningPath,
    getNotifications
  };
})();
