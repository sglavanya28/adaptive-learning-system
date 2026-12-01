/**
 * adaptly-shell.js
 * ─────────────────────────────────────────────────────────────────────────
 * Renders the consistent Left Sidebar (12 items + Current Learning section)
 * and Top Navigation (Search, Notifications, Profile dropdown) across pages.
 * ─────────────────────────────────────────────────────────────────────────
 */

const AdaptlyShell = (() => {
  function escapeHTML(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderSidebar(activeKey, onNavigate) {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar) return;

    const activities = AdaptlyUser.getActivities();
    const activeLearning = activities.filter(a => a.status === "In Progress");

    const navHref = (view) => (onNavigate ? `#${view}` : `step2.html#${view}`);
    const navAttr = (view) => `data-nav-view="${view}"`;

    const currentLearningHtml = activeLearning.length === 0
      ? `<p class="sidebar-empty-learning">No active learning sessions yet. Start an option from Home to track progress here.</p>`
      : activeLearning.map(act => {
          const pct = AdaptlyUser.computeActivityProgress(act);
          return `
            <div class="sidebar-activity-card">
              <div class="sidebar-activity-title">${escapeHTML(act.title)}</div>
              <div class="sidebar-activity-mode">${escapeHTML(act.mode)}</div>
              <div class="sidebar-activity-meta">
                <span>${pct}% Completed</span>
                <span class="status-badge status-in-progress">In Progress</span>
              </div>
              <div class="sidebar-activity-bar">
                <span class="sidebar-activity-fill" style="width:${pct}%"></span>
              </div>
              <button type="button" class="sidebar-continue-btn" data-continue-id="${escapeHTML(act.id)}">
                Continue Learning
              </button>
            </div>
          `;
        }).join("");

    sidebar.innerHTML = `
      <a href="${navHref("home")}" ${navAttr("home")} class="brand">
        <span class="brand-mark">a.</span>
        <span>adaptly</span>
        <span class="brand-tag">AI</span>
      </a>

      <div class="sidebar-section">
        <p class="sidebar-label">LEARN & WORKSPACE</p>
        <nav class="sidebar-nav" aria-label="Main navigation">
          <a href="${navHref("home")}" ${navAttr("home")} class="nav-item ${activeKey === "home" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-house"></i></span>
            <span class="nav-text">Home</span>
          </a>
          <a href="dashboard.html" class="nav-item ${activeKey === "dashboard" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-table-columns"></i></span>
            <span class="nav-text">Dashboard</span>
          </a>
          <a href="${navHref("learning-path")}" ${navAttr("learning-path")} class="nav-item ${activeKey === "learning-path" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-route"></i></span>
            <span class="nav-text">My Learning Path</span>
          </a>
          <a href="${navHref("courses")}" ${navAttr("courses")} class="nav-item ${activeKey === "courses" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-book-open"></i></span>
            <span class="nav-text">My Courses / Topics</span>
          </a>
          <a href="${navHref("assessments")}" ${navAttr("assessments")} class="nav-item ${activeKey === "assessments" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-clipboard-check"></i></span>
            <span class="nav-text">My Assessments</span>
          </a>
          <a href="${navHref("upload-material")}" ${navAttr("upload-material")} class="nav-item ${activeKey === "upload-material" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-file-arrow-up"></i></span>
            <span class="nav-text">Upload Study Material</span>
          </a>
          <a href="${navHref("job-prep")}" ${navAttr("job-prep")} class="nav-item ${activeKey === "job-prep" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-briefcase"></i></span>
            <span class="nav-text">Job Preparation</span>
          </a>
          <a href="${navHref("current-learning")}" ${navAttr("current-learning")} class="nav-item ${activeKey === "current-learning" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-spinner"></i></span>
            <span class="nav-text">Current Learning</span>
          </a>
          <a href="${navHref("progress")}" ${navAttr("progress")} class="nav-item ${activeKey === "progress" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-arrow-trend-up"></i></span>
            <span class="nav-text">My Progress</span>
          </a>
        </nav>
      </div>

      <div class="current-learning-box" aria-label="Current learning activities">
        <div class="current-learning-header">
          <span>Current Learning</span>
          <span class="current-learning-count">${activeLearning.length}</span>
        </div>
        <div class="sidebar-activity-list">
          ${currentLearningHtml}
        </div>
      </div>

      <div class="sidebar-section">
        <p class="sidebar-label">ACCOUNT</p>
        <nav class="sidebar-nav" aria-label="Account navigation">
          <a href="${navHref("profile")}" ${navAttr("profile")} class="nav-item ${activeKey === "profile" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-user"></i></span>
            <span class="nav-text">Profile</span>
          </a>
          <a href="${navHref("settings")}" ${navAttr("settings")} class="nav-item ${activeKey === "settings" ? "active" : ""}">
            <span class="nav-icon"><i class="fa-solid fa-sliders"></i></span>
            <span class="nav-text">Settings</span>
          </a>
          <button type="button" id="sidebarLogoutBtn" class="nav-item logout-nav" style="width:100%;border:none;background:transparent;text-align:left;">
            <span class="nav-icon"><i class="fa-solid fa-right-from-bracket"></i></span>
            <span class="nav-text">Logout</span>
          </button>
        </nav>
      </div>
    `;

    // Bind navigation inside SPA shell
    if (onNavigate) {
      sidebar.querySelectorAll("[data-nav-view]").forEach(el => {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          const view = el.getAttribute("data-nav-view");
          sidebar.classList.remove("sidebar-open");
          onNavigate(view);
        });
      });
    }

    // Continue buttons inside Current Learning
    sidebar.querySelectorAll("[data-continue-id]").forEach(btn => {
      btn.addEventListener("click", () => {
        const id = btn.getAttribute("data-continue-id");
        sidebar.classList.remove("sidebar-open");
        if (onNavigate) {
          onNavigate(`activity/${id}`);
        } else {
          window.location.href = `step2.html#activity/${id}`;
        }
      });
    });

    const logoutBtn = document.getElementById("sidebarLogoutBtn");
    if (logoutBtn) {
      logoutBtn.addEventListener("click", () => AdaptlyUser.logout("index.html"));
    }
  }

  function renderTopbar(breadcrumbLabel, onNavigate) {
    const topbar = document.getElementById("appTopbar");
    if (!topbar) return;

    const userData = AdaptlyUser.getOrInitData();
    const fullName = (userData.name || AdaptlyUser.currentName() || "Learner").trim();
    const email = userData.email || AdaptlyUser.currentEmail() || "";
    const initial = fullName.charAt(0).toUpperCase() || "L";
    const notifications = AdaptlyUser.getNotifications();

    topbar.innerHTML = `
      <div class="topbar-left">
        <button class="menu-button" id="menuButton" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="sidebar">
          <i class="fa-solid fa-bars"></i>
        </button>
        <div class="breadcrumb">
          Adaptly <span>/</span> <strong id="crumbCurrent">${escapeHTML(breadcrumbLabel)}</strong>
        </div>
      </div>

      <div class="topbar-search">
        <i class="fa-solid fa-magnifying-glass"></i>
        <input type="search" id="globalSearchInput" placeholder="Search topics, roles, activities..." aria-label="Search topics, roles, or activities" autocomplete="off" />
        <div class="search-results-popover" id="searchResultsPopover" hidden></div>
      </div>

      <div class="topbar-actions">
        <div style="position:relative;">
          <button type="button" class="icon-pill-btn" id="notifToggleBtn" aria-label="Notifications" aria-expanded="false">
            <i class="fa-regular fa-bell"></i>
            <span class="notif-badge">${notifications.length}</span>
          </button>
          <div class="dropdown-menu" id="notifDropdown" hidden>
            <div class="dropdown-header">
              <strong>Notifications</strong>
              <span>Recent activity updates</span>
            </div>
            ${notifications.map(n => `
              <a href="${escapeHTML(n.href)}" class="notif-item" data-notif-href="${escapeHTML(n.href)}">
                <i class="${escapeHTML(n.icon)}"></i>
                <span>${escapeHTML(n.text)}</span>
              </a>
            `).join("")}
          </div>
        </div>

        <div class="profile-dropdown-wrap">
          <button type="button" class="profile-trigger" id="profileToggleBtn" aria-expanded="false">
            <div class="top-avatar">${escapeHTML(initial)}</div>
            <span class="profile-name">${escapeHTML(fullName)}</span>
            <i class="fa-solid fa-chevron-down" style="font-size:10px;color:var(--muted);"></i>
          </button>
          <div class="dropdown-menu" id="profileDropdown" hidden>
            <div class="dropdown-header">
              <strong>${escapeHTML(fullName)}</strong>
              <span>${escapeHTML(email)}</span>
            </div>
            <button type="button" class="dropdown-item" data-profile-nav="profile">
              <i class="fa-solid fa-user"></i> Profile
            </button>
            <button type="button" class="dropdown-item" data-profile-nav="settings">
              <i class="fa-solid fa-sliders"></i> Settings
            </button>
            <a href="dashboard.html" class="dropdown-item">
              <i class="fa-solid fa-table-columns"></i> Dashboard
            </a>
            <button type="button" class="dropdown-item danger" id="topLogoutBtn">
              <i class="fa-solid fa-right-from-bracket"></i> Logout
            </button>
          </div>
        </div>
      </div>
    `;

    // Mobile drawer toggle
    const sidebar = document.getElementById("sidebar");
    const menuBtn = document.getElementById("menuButton");
    if (menuBtn && sidebar) {
      menuBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = sidebar.classList.toggle("sidebar-open");
        menuBtn.setAttribute("aria-expanded", String(open));
      });
    }

    // Notifications & Profile dropdown toggles
    const notifBtn = document.getElementById("notifToggleBtn");
    const notifMenu = document.getElementById("notifDropdown");
    const profBtn = document.getElementById("profileToggleBtn");
    const profMenu = document.getElementById("profileDropdown");

    if (notifBtn && notifMenu) {
      notifBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (profMenu) profMenu.hidden = true;
        notifMenu.hidden = !notifMenu.hidden;
        notifBtn.setAttribute("aria-expanded", String(!notifMenu.hidden));
      });
    }

    if (profBtn && profMenu) {
      profBtn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (notifMenu) notifMenu.hidden = true;
        profMenu.hidden = !profMenu.hidden;
        profBtn.setAttribute("aria-expanded", String(!profMenu.hidden));
      });
    }

    topbar.querySelectorAll("[data-profile-nav]").forEach(btn => {
      btn.addEventListener("click", () => {
        const target = btn.getAttribute("data-profile-nav");
        if (profMenu) profMenu.hidden = true;
        if (onNavigate) onNavigate(target);
        else window.location.href = `step2.html#${target}`;
      });
    });

    const topLogoutBtn = document.getElementById("topLogoutBtn");
    if (topLogoutBtn) {
      topLogoutBtn.addEventListener("click", () => AdaptlyUser.logout("index.html"));
    }

    // Global Search
    const searchInput = document.getElementById("globalSearchInput");
    const searchPopover = document.getElementById("searchResultsPopover");
    if (searchInput && searchPopover) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        if (!q) {
          searchPopover.hidden = true;
          return;
        }
        const results = [];
        AdaptlyUser.getActivities().forEach(a => {
          if (a.title.toLowerCase().includes(q) || a.mode.toLowerCase().includes(q)) {
            results.push({ label: a.title, tag: a.status, action: () => navigateTo(`activity/${a.id}`) });
          }
        });
        if (typeof AdaptlyMockData !== "undefined") {
          AdaptlyMockData.getTopicNames().forEach(t => {
            if (t.toLowerCase().includes(q)) {
              results.push({ label: t, tag: "Topic", action: () => navigateTo("topic-learning") });
            }
          });
          AdaptlyMockData.getRoleNames().forEach(r => {
            if (r.toLowerCase().includes(q)) {
              results.push({ label: r, tag: "Job Role", action: () => navigateTo("job-prep") });
            }
          });
        }
        if (results.length === 0) {
          searchPopover.innerHTML = `<div class="search-result-item" style="color:var(--muted);">No matches for "${escapeHTML(q)}"</div>`;
        } else {
          searchPopover.innerHTML = results.slice(0, 6).map((r, i) => `
            <button type="button" class="search-result-item" data-search-idx="${i}">
              <span>${escapeHTML(r.label)}</span>
              <span class="search-result-tag">${escapeHTML(r.tag)}</span>
            </button>
          `).join("");
          searchPopover.querySelectorAll("[data-search-idx]").forEach(btn => {
            btn.addEventListener("click", () => {
              const idx = Number(btn.getAttribute("data-search-idx"));
              searchPopover.hidden = true;
              searchInput.value = "";
              results[idx].action();
            });
          });
        }
        searchPopover.hidden = false;
      });
    }

    function navigateTo(view) {
      if (onNavigate) onNavigate(view);
      else window.location.href = `step2.html#${view}`;
    }

    // Close popovers on outside click
    if (!window._adaptlyShellOutsideBound) {
      window._adaptlyShellOutsideBound = true;
      document.addEventListener("click", (e) => {
        const nMenu = document.getElementById("notifDropdown");
        const pMenu = document.getElementById("profileDropdown");
        const sPop = document.getElementById("searchResultsPopover");
        const sb = document.getElementById("sidebar");
        const mb = document.getElementById("menuButton");
        if (nMenu && !nMenu.contains(e.target)) nMenu.hidden = true;
        if (pMenu && !pMenu.contains(e.target)) pMenu.hidden = true;
        if (sPop && !e.target.closest(".topbar-search")) sPop.hidden = true;
        if (window.innerWidth <= 760 && sb && sb.classList.contains("sidebar-open") && !sb.contains(e.target) && mb && !mb.contains(e.target)) {
          sb.classList.remove("sidebar-open");
          mb.setAttribute("aria-expanded", "false");
        }
      });
    }
  }

  return {
    escapeHTML,
    renderSidebar,
    renderTopbar
  };
})();
