/**
 * adaptly-app.js
 * ─────────────────────────────────────────────────────────────────────────
 * Main Frontend Application Controller for step2.html (Home, 3 Learning
 * Options, Common Activity Workflow, and Secondary Views).
 * ─────────────────────────────────────────────────────────────────────────
 */

document.addEventListener("DOMContentLoaded", () => {
  const esc = AdaptlyShell.escapeHTML;
  const root = document.getElementById("appViewRoot");
  const modal = document.getElementById("appModal");
  const modalContent = document.getElementById("appModalContent");

  let currentView = "home";
  let pendingUploadFile = null; // { fileName, fileSize, mock }

  const VIEW_TITLES = {
    "home": "Home",
    "topic-learning": "Topic-Based Learning",
    "upload-material": "Upload Study Material",
    "job-prep": "Job Preparation",
    "learning-path": "My Learning Path",
    "courses": "My Courses / Topics",
    "assessments": "My Assessments",
    "current-learning": "Current Learning",
    "progress": "My Progress",
    "profile": "Profile",
    "settings": "Settings"
  };

  function navigate(viewPath) {
    const clean = (viewPath || "home").replace(/^#/, "");
    currentView = clean;
    if (window.location.hash !== `#${clean}`) {
      window.location.hash = clean;
    }
    renderApp();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function refreshShell(activeNavKey, breadcrumb) {
    AdaptlyShell.renderSidebar(activeNavKey, navigate);
    AdaptlyShell.renderTopbar(breadcrumb, navigate);
  }

  function showModal(html) {
    if (!modal || !modalContent) return;
    modalContent.innerHTML = html;
    modal.hidden = false;
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }

  function statusClass(status) {
    if (status === "Completed") return "status-completed";
    if (status === "Cancelled") return "status-cancelled";
    if (status === "Pending") return "status-pending";
    return "status-in-progress";
  }

  // ── Router ──────────────────────────────────────────────────────────────
  function renderApp() {
    if (currentView.startsWith("activity/")) {
      const actId = currentView.slice("activity/".length);
      const act = AdaptlyUser.getActivity(actId);
      if (!act) {
        navigate("home");
        return;
      }
      const navKey = act.optionType === "upload"
        ? "upload-material"
        : act.optionType === "job"
          ? "job-prep"
          : "current-learning";
      refreshShell(navKey, act.title);
      renderActivityWorkflow(act);
      return;
    }

    const title = VIEW_TITLES[currentView] || "Home";
    refreshShell(currentView, title);

    switch (currentView) {
      case "topic-learning":  renderTopicSetup(); break;
      case "upload-material": renderUploadSetup(); break;
      case "job-prep":        renderJobPrepSetup(); break;
      case "learning-path":   renderLearningPathView(); break;
      case "courses":         renderCoursesView(); break;
      case "assessments":     renderAssessmentsView(); break;
      case "current-learning":renderCurrentLearningView(); break;
      case "progress":        renderProgressView(); break;
      case "profile":         renderProfileView(); break;
      case "settings":        renderSettingsView(); break;
      default:                renderHomeView(); break;
    }
  }

  // =========================================================================
  // 1. HOME VIEW
  // =========================================================================
  function renderHomeView() {
    const userData = AdaptlyUser.getOrInitData();
    const fullName = (userData.name || AdaptlyUser.currentName() || "Learner").trim();
    const activities = userData.activities || [];
    const active = activities.filter(a => a.status === "In Progress" || a.status === "Pending");

    const activeStrip = active.length === 0 ? "" : `
      <section class="panel section-gap" aria-label="Resume learning">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">PICK UP WHERE YOU LEFT OFF</p>
            <h2>Active & Pending Learning</h2>
          </div>
          <a href="dashboard.html" class="panel-link">View all in Dashboard <i class="fa-solid fa-arrow-right"></i></a>
        </div>
        <div class="priority-list">
          ${active.slice(0, 3).map(a => `
            <div class="priority-item">
              <span class="priority-icon"><i class="fa-solid fa-play"></i></span>
              <div>
                <h3>${esc(a.title)} <span class="status-badge ${statusClass(a.status)}">${esc(a.status)}</span></h3>
                <p>${esc(a.mode)} · ${a.progressPct}% Completed</p>
              </div>
              <button type="button" class="btn btn-primary btn-sm" data-resume-id="${esc(a.id)}">Continue</button>
            </div>
          `).join("")}
        </div>
      </section>
    `;

    root.innerHTML = `
      <section class="welcome-section">
        <div class="welcome-copy">
          <div class="eyebrow">
            <span class="eyebrow-dot"></span>
            ADAPTIVE LEARNING HUB
          </div>
          <h1>Welcome back, ${esc(fullName)}!</h1>
          <p style="font-size:16px;font-weight:700;color:var(--ink);margin-bottom:6px;">
            What would you like to do today?
          </p>
          <p>
            Choose a learning option below to assess your skills, study from your uploaded notes, or prepare for your target job role. Your progress is saved automatically.
          </p>
        </div>
        <div class="welcome-art" aria-hidden="true">
          <div class="art-orbit orbit-one"></div>
          <div class="art-orbit orbit-two"></div>
          <div class="art-center">
            <i class="fa-solid fa-graduation-cap" style="font-size:28px;"></i>
          </div>
          <span class="art-star star-one">✦</span>
          <span class="art-star star-two">✧</span>
        </div>
      </section>

      <section aria-label="Three main learning options">
        <div class="options-grid">
          <!-- OPTION 1 -->
          <article class="option-card">
            <div>
              <span class="option-badge">Option 1</span>
              <div class="option-icon" style="margin-top:12px;"><i class="fa-solid fa-layer-group"></i></div>
              <h3>Topic-Based Learning &amp; Skill Assessment</h3>
              <p>Pick a topic like Java, Python, Data Structures, Machine Learning, or Web Development.</p>
              <ul class="option-bullets" style="margin-top:12px;">
                <li><i class="fa-solid fa-check"></i> Evaluate First, Then Learn</li>
                <li><i class="fa-solid fa-check"></i> Learn First, Then Evaluate</li>
                <li><i class="fa-solid fa-check"></i> Skill gaps &amp; personalised path</li>
              </ul>
            </div>
            <button type="button" class="btn btn-primary" id="openOption1Btn">
              Explore Topics <i class="fa-solid fa-arrow-right"></i>
            </button>
          </article>

          <!-- OPTION 2 -->
          <article class="option-card">
            <div>
              <span class="option-badge">Option 2</span>
              <div class="option-icon" style="margin-top:12px;"><i class="fa-solid fa-file-arrow-up"></i></div>
              <h3>Upload Study Material</h3>
              <p>Select a PDF or DOCX document to preview simulated topic extraction and practice diagnostics.</p>
              <ul class="option-bullets" style="margin-top:12px;">
                <li><i class="fa-solid fa-check"></i> PDF &amp; DOCX file selection</li>
                <li><i class="fa-solid fa-check"></i> Sample extracted-content preview</li>
                <li><i class="fa-solid fa-check"></i> Sample assessment &amp; learning path</li>
              </ul>
            </div>
            <button type="button" class="btn btn-primary" id="openOption2Btn">
              Upload Material <i class="fa-solid fa-arrow-right"></i>
            </button>
          </article>

          <!-- OPTION 3 -->
          <article class="option-card">
            <div>
              <span class="option-badge">Option 3</span>
              <div class="option-icon" style="margin-top:12px;"><i class="fa-solid fa-briefcase"></i></div>
              <h3>Job Role Preparation</h3>
              <p>Target a career role and complete a role-based diagnostic, skill-gap check, and roadmap.</p>
              <ul class="option-bullets" style="margin-top:12px;">
                <li><i class="fa-solid fa-check"></i> 8 curated engineering &amp; data roles</li>
                <li><i class="fa-solid fa-check"></i> Skill-wise performance breakdown</li>
                <li><i class="fa-solid fa-check"></i> Personalised prep roadmap</li>
              </ul>
            </div>
            <button type="button" class="btn btn-primary" id="openOption3Btn">
              Select Job Role <i class="fa-solid fa-arrow-right"></i>
            </button>
          </article>
        </div>
      </section>

      ${activeStrip}
    `;

    document.getElementById("openOption1Btn").addEventListener("click", () => navigate("topic-learning"));
    document.getElementById("openOption2Btn").addEventListener("click", () => navigate("upload-material"));
    document.getElementById("openOption3Btn").addEventListener("click", () => navigate("job-prep"));
    root.querySelectorAll("[data-resume-id]").forEach(btn => {
      btn.addEventListener("click", () => navigate(`activity/${btn.getAttribute("data-resume-id")}`));
    });
  }

  // =========================================================================
  // 2. OPTION 1 SETUP — TOPIC-BASED LEARNING
  // =========================================================================
  function renderTopicSetup() {
    const topics = AdaptlyMockData.getTopicNames();
    const userSettings = AdaptlyUser.getOrInitData().settings || {};
    let selectedTopic = topics[0];
    let selectedFlow = userSettings.preferredMode === "Learn First, Then Evaluate"
      ? "learn-first"
      : "evaluate-first";

    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">OPTION 1 · TOPIC-BASED LEARNING</p>
            <h2>Choose a Topic &amp; Learning Flow</h2>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="backHomeBtn">
            <i class="fa-solid fa-house"></i> Return to Home
          </button>
        </div>

        <div class="demo-banner">
          <i class="fa-solid fa-circle-info"></i>
          <span>Demonstration Mode: Sample questions, evaluation scores, and skill-gap insights use realistic frontend mock data.</span>
        </div>

        <label style="font-weight:700;font-size:13px;display:block;">1. Select a sample topic or enter your own</label>
        <div class="chip-grid" id="topicChipGrid">
          ${topics.map((t, i) => `
            <button type="button" class="select-chip ${i === 0 ? "active" : ""}" data-topic="${esc(t)}">
              <i class="${esc(AdaptlyMockData.TOPICS[t].icon)}"></i> ${esc(t)}
            </button>
          `).join("")}
        </div>

        <div style="margin-top:12px;max-width:420px;">
          <input type="text" id="customTopicInput" class="field-input" placeholder="Or type a custom topic (e.g., React, SQL, Operating Systems)..." />
        </div>

        <label style="font-weight:700;font-size:13px;display:block;margin-top:22px;">2. Choose your learning mode</label>
        <div class="mode-grid">
          <button type="button" class="mode-card ${selectedFlow === "evaluate-first" ? "active" : ""}" data-flow="evaluate-first">
            <h4><i class="fa-solid fa-crosshairs" style="color:var(--purple);"></i> Evaluate First, Then Learn</h4>
            <p>Topic Selection → Initial Assessment → Sample Evaluation Results → Skill Gap Analysis → Personalised Learning Path → Learning Concepts → Practice Questions → Reassessment → Completion</p>
          </button>
          <button type="button" class="mode-card ${selectedFlow === "learn-first" ? "active" : ""}" data-flow="learn-first">
            <h4><i class="fa-solid fa-book-open" style="color:var(--purple);"></i> Learn First, Then Evaluate</h4>
            <p>Topic Selection → Learning Content → Concept Completion → Assessment → Evaluation Results → Skill Gap Analysis → Learning Path → Practice → Reassessment → Completion</p>
          </button>
        </div>

        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="savePendingTopicBtn">
            <i class="fa-regular fa-clock"></i> Save as Pending
          </button>
          <button type="button" class="btn btn-primary" id="startTopicBtn">
            Start Learning Activity <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    const customInput = document.getElementById("customTopicInput");
    root.querySelectorAll("[data-topic]").forEach(btn => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-topic]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedTopic = btn.getAttribute("data-topic");
        customInput.value = "";
      });
    });

    customInput.addEventListener("input", () => {
      if (customInput.value.trim()) {
        root.querySelectorAll("[data-topic]").forEach(b => b.classList.remove("active"));
      }
    });

    root.querySelectorAll("[data-flow]").forEach(card => {
      card.addEventListener("click", () => {
        root.querySelectorAll("[data-flow]").forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        selectedFlow = card.getAttribute("data-flow");
      });
    });

    function createTopicActivity(startNow) {
      const chosenTopic = customInput.value.trim() || selectedTopic;
      const isEvalFirst = selectedFlow === "evaluate-first";
      const modeLabel = isEvalFirst ? "Evaluate First, Then Learn" : "Learn First, Then Evaluate";

      const steps = isEvalFirst
        ? [
            { id: "select", label: "Topic Selection", type: "intro" },
            { id: "initial-assessment", label: "Initial Assessment", type: "assessment" },
            { id: "eval-results", label: "Evaluation Results", type: "evaluation" },
            { id: "skill-gaps", label: "Skill Gap Analysis", type: "gaps" },
            { id: "learning-path", label: "Personalised Path", type: "path" },
            { id: "learn-concepts", label: "Learning Concepts", type: "learn" },
            { id: "practice", label: "Practice Questions", type: "practice" },
            { id: "reassessment", label: "Reassessment", type: "reassessment" },
            { id: "completion", label: "Completion", type: "complete" }
          ]
        : [
            { id: "select", label: "Topic Selection", type: "intro" },
            { id: "learn-concepts", label: "Learning Content", type: "learn" },
            { id: "concept-done", label: "Concept Completion", type: "concept-confirm" },
            { id: "initial-assessment", label: "Assessment", type: "assessment" },
            { id: "eval-results", label: "Evaluation Results", type: "evaluation" },
            { id: "skill-gaps", label: "Skill Gap Analysis", type: "gaps" },
            { id: "learning-path", label: "Learning Path", type: "path" },
            { id: "practice", label: "Practice", type: "practice" },
            { id: "reassessment", label: "Reassessment", type: "reassessment" },
            { id: "completion", label: "Completion", type: "complete" }
          ];

      const act = AdaptlyUser.createActivity({
        title: `${chosenTopic} Programming`,
        optionType: "topic",
        mode: modeLabel,
        steps,
        meta: { topicName: chosenTopic, flow: selectedFlow },
        startImmediately: startNow
      });

      if (startNow) {
        navigate(`activity/${act.id}`);
      } else {
        window.location.href = "dashboard.html";
      }
    }

    document.getElementById("backHomeBtn").addEventListener("click", () => navigate("home"));
    document.getElementById("startTopicBtn").addEventListener("click", () => createTopicActivity(true));
    document.getElementById("savePendingTopicBtn").addEventListener("click", () => createTopicActivity(false));
  }

  // =========================================================================
  // 3. OPTION 2 SETUP — UPLOAD STUDY MATERIAL
  // =========================================================================
  function renderUploadSetup() {
    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">OPTION 2 · UPLOAD STUDY MATERIAL</p>
            <h2>Upload PDF or DOCX Notes</h2>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="backHomeBtn">
            <i class="fa-solid fa-house"></i> Return to Home
          </button>
        </div>

        <div class="demo-banner">
          <i class="fa-solid fa-flask"></i>
          <span>Demonstration Mock Workflow: File selection is real in the browser, while extracted content, topics, questions, and skill gaps are simulated mock responses until backend AI integration is connected.</span>
        </div>

        <div class="upload-zone" id="uploadZone">
          <i class="fa-solid fa-cloud-arrow-up" style="font-size:34px;color:var(--purple);margin-bottom:10px;"></i>
          <h3>Drop your PDF or DOCX file here, or click to browse</h3>
          <p style="font-size:12px;color:var(--muted);margin-top:4px;">Supported formats: .pdf, .docx</p>
          <input type="file" id="materialFileInput" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" hidden />
        </div>

        <div id="uploadPreviewBox" style="margin-top:18px;" ${pendingUploadFile ? "" : "hidden"}></div>
      </div>
    `;

    const uploadZone = document.getElementById("uploadZone");
    const fileInput = document.getElementById("materialFileInput");
    const previewBox = document.getElementById("uploadPreviewBox");

    function handleFile(file) {
      if (!file) return;
      const ext = (file.name.split(".").pop() || "").toLowerCase();
      if (ext !== "pdf" && ext !== "docx") {
        previewBox.hidden = false;
        previewBox.innerHTML = `<p style="color:#a33434;font-weight:700;">Please select a .pdf or .docx file.</p>`;
        return;
      }
      pendingUploadFile = {
        fileName: file.name,
        fileSize: file.size,
        mock: AdaptlyMockData.buildMockUploadData(file.name, file.size)
      };
      renderUploadPreview();
    }

    function renderUploadPreview() {
      if (!pendingUploadFile) return;
      const m = pendingUploadFile.mock;
      previewBox.hidden = false;
      previewBox.innerHTML = `
        <div class="priority-item" style="margin-bottom:14px;">
          <span class="priority-icon"><i class="fa-solid fa-file-lines"></i></span>
          <div>
            <h3>${esc(m.fileName)}</h3>
            <p>${esc(m.fileType)} Document · ${esc(m.fileSizeLabel)} · Ready for demonstration flow</p>
          </div>
          <span class="status-badge status-in-progress">Selected</span>
        </div>

        <div class="dash-grid" style="margin-bottom:14px;">
          <div class="panel" style="padding:16px;">
            <p class="panel-kicker">SAMPLE EXTRACTED-CONTENT PREVIEW (MOCK)</p>
            <ul class="option-bullets" style="margin-top:10px;">
              ${m.extractedPreview.map(line => `<li><i class="fa-solid fa-align-left"></i> <span>${esc(line)}</span></li>`).join("")}
            </ul>
          </div>
          <div class="panel" style="padding:16px;">
            <p class="panel-kicker">SAMPLE GENERATED TOPICS (MOCK)</p>
            <div class="chip-grid" style="margin-top:10px;">
              ${m.generatedTopics.map(t => `<span class="select-chip active">${esc(t.name)}</span>`).join("")}
            </div>
          </div>
        </div>

        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="clearUploadBtn">Choose Another File</button>
          <button type="button" class="btn btn-primary" id="startUploadActivityBtn">
            Start Study Material Workflow <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      `;

      document.getElementById("clearUploadBtn").addEventListener("click", () => {
        pendingUploadFile = null;
        fileInput.value = "";
        previewBox.hidden = true;
      });

      document.getElementById("startUploadActivityBtn").addEventListener("click", () => {
        const steps = [
          { id: "upload-select", label: "Material Preview", type: "upload-preview" },
          { id: "gen-topics", label: "Generated Topics", type: "upload-topics" },
          { id: "initial-assessment", label: "Sample Assessment", type: "assessment" },
          { id: "skill-gaps", label: "Skill-Gap Results", type: "gaps" },
          { id: "learning-path", label: "Sample Learning Path", type: "path" },
          { id: "completion", label: "Completion", type: "complete" }
        ];

        const act = AdaptlyUser.createActivity({
          title: `Study: ${m.fileName}`,
          optionType: "upload",
          mode: "Study Material Analysis",
          steps,
          meta: { uploadMock: m },
          startImmediately: true
        });
        navigate(`activity/${act.id}`);
      });
    }

    if (pendingUploadFile) renderUploadPreview();

    uploadZone.addEventListener("click", () => fileInput.click());
    fileInput.addEventListener("change", () => handleFile(fileInput.files[0]));
    uploadZone.addEventListener("dragover", (e) => { e.preventDefault(); uploadZone.classList.add("dragover"); });
    uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("dragover"));
    uploadZone.addEventListener("drop", (e) => {
      e.preventDefault();
      uploadZone.classList.remove("dragover");
      handleFile(e.dataTransfer.files[0]);
    });

    document.getElementById("backHomeBtn").addEventListener("click", () => navigate("home"));
  }

  // =========================================================================
  // 4. OPTION 3 SETUP — JOB ROLE PREPARATION
  // =========================================================================
  function renderJobPrepSetup() {
    const roles = AdaptlyMockData.getRoleNames();
    let selectedRole = roles[0];

    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">OPTION 3 · JOB ROLE PREPARATION</p>
            <h2>Select Your Target Role</h2>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" id="backHomeBtn">
            <i class="fa-solid fa-house"></i> Return to Home
          </button>
        </div>

        <div class="demo-banner">
          <i class="fa-solid fa-circle-info"></i>
          <span>Demonstration Mode: Role-based questions, skill-wise evaluation, and roadmaps use realistic mock data for frontend testing.</span>
        </div>

        <div class="role-grid">
          ${roles.map((r, idx) => {
            const roleData = AdaptlyMockData.getRoleData(r);
            return `
              <button type="button" class="role-card ${idx === 0 ? "active" : ""}" data-role="${esc(r)}">
                <i class="${esc(roleData.icon)}"></i>
                <strong style="font-size:14px;color:var(--ink);">${esc(r)}</strong>
                <span style="font-size:11px;color:var(--muted);line-height:1.4;">${esc(roleData.summary)}</span>
              </button>
            `;
          }).join("")}
        </div>

        <div class="workflow-footer">
          <span style="font-size:12px;color:var(--muted);">Selected role: <strong id="selectedRoleLabel">${esc(selectedRole)}</strong></span>
          <button type="button" class="btn btn-primary" id="startRoleBtn">
            Start Role Preparation <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      </div>
    `;

    const label = document.getElementById("selectedRoleLabel");
    root.querySelectorAll("[data-role]").forEach(btn => {
      btn.addEventListener("click", () => {
        root.querySelectorAll("[data-role]").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        selectedRole = btn.getAttribute("data-role");
        label.textContent = selectedRole;
      });
    });

    document.getElementById("backHomeBtn").addEventListener("click", () => navigate("home"));
    document.getElementById("startRoleBtn").addEventListener("click", () => {
      const steps = [
        { id: "role-select", label: "Role Selection", type: "intro" },
        { id: "initial-assessment", label: "Role Assessment", type: "assessment" },
        { id: "eval-results", label: "Skill Performance", type: "evaluation" },
        { id: "skill-gaps", label: "Skill-Gap Analysis", type: "gaps" },
        { id: "learning-path", label: "Personalised Roadmap", type: "path" },
        { id: "practice", label: "Practice", type: "practice" },
        { id: "reassessment", label: "Reassessment", type: "reassessment" },
        { id: "completion", label: "Completion", type: "complete" }
      ];

      const act = AdaptlyUser.createActivity({
        title: `${selectedRole} Prep`,
        optionType: "job",
        mode: "Job Role Preparation",
        steps,
        meta: { roleName: selectedRole },
        startImmediately: true
      });
      navigate(`activity/${act.id}`);
    });
  }

  // =========================================================================
  // 5. COMMON LEARNING ACTIVITY WORKFLOW
  // =========================================================================
  function getQuestionsForActivity(act, isReassessment = false) {
    if (act.optionType === "upload") {
      return (act.meta.uploadMock && act.meta.uploadMock.sampleQuestions) || [];
    }
    if (act.optionType === "job") {
      const r = AdaptlyMockData.getRoleData(act.meta.roleName);
      return isReassessment ? (r.practiceQuestions || r.questions) : r.questions;
    }
    const t = AdaptlyMockData.getTopicData(act.meta.topicName);
    return isReassessment ? t.reassessmentQuestions : t.initialQuestions;
  }

  function getPracticeQuestionsForActivity(act) {
    if (act.optionType === "upload") {
      return (act.meta.uploadMock && act.meta.uploadMock.sampleQuestions) || [];
    }
    if (act.optionType === "job") {
      return AdaptlyMockData.getRoleData(act.meta.roleName).practiceQuestions || [];
    }
    return AdaptlyMockData.getTopicData(act.meta.topicName).practiceQuestions || [];
  }

  function getConceptsForActivity(act) {
    if (act.optionType === "upload") {
      const m = act.meta.uploadMock;
      return (m.generatedTopics || []).map((t, i) => ({
        id: `up-c-${i}`,
        title: t.name,
        prereq: i === 0 ? "Document Overview" : m.generatedTopics[i - 1].name,
        summary: `Simulated study module generated from ${m.fileName} (${t.difficulty}).`,
        points: m.extractedPreview,
        snippet: ""
      }));
    }
    if (act.optionType === "job") {
      const r = AdaptlyMockData.getRoleData(act.meta.roleName);
      return r.skills.map((s, i) => ({
        id: `job-c-${i}`,
        title: s,
        prereq: i === 0 ? "Role Foundation" : r.skills[i - 1],
        summary: `Core competency required for ${r.name}: ${s}.`,
        points: [`Review interview & production scenarios for ${s}.`, `Practice applied questions targeting ${s}.`],
        snippet: ""
      }));
    }
    return AdaptlyMockData.getTopicData(act.meta.topicName).concepts;
  }

  function evaluateAnswers(questions, answersMap) {
    let correct = 0;
    const conceptMap = {};
    questions.forEach(q => {
      if (!conceptMap[q.concept]) conceptMap[q.concept] = { correct: 0, total: 0 };
      conceptMap[q.concept].total += 1;
      if (answersMap && Number(answersMap[q.id]) === q.correctAnswer) {
        correct += 1;
        conceptMap[q.concept].correct += 1;
      }
    });

    const conceptScores = Object.entries(conceptMap).map(([name, c]) => ({
      name,
      correct: c.correct,
      total: c.total,
      pct: Math.round((c.correct / c.total) * 100)
    }));

    const gaps = conceptScores.filter(c => c.pct < 80).map(c => c.name);
    const mastered = conceptScores.filter(c => c.pct >= 80).map(c => c.name);
    const total = questions.length || 1;

    return {
      score: correct,
      total: questions.length,
      pct: Math.round((correct / total) * 100),
      conceptScores,
      gaps,
      mastered
    };
  }

  function renderActivityWorkflow(act) {
    const step = act.steps[act.currentStepIndex] || act.steps[0];
    const pct = AdaptlyUser.computeActivityProgress(act);
    const completedCount = act.completedSteps.length;
    const remainingCount = Math.max(0, act.steps.length - completedCount);

    const headerHtml = `
      <div class="workflow-header">
        <div class="workflow-top">
          <div>
            <div class="workflow-badges">
              <span class="option-badge">${esc(act.mode)}</span>
              <span class="status-badge ${statusClass(act.status)}">${esc(act.status)}</span>
              ${act.attemptNumber > 1 ? `<span class="option-badge">Attempt #${act.attemptNumber}</span>` : ""}
            </div>
            <h1 style="font-size:22px;font-weight:800;color:var(--ink);">${esc(act.title)}</h1>
            <p style="font-size:13px;color:var(--muted);margin-top:2px;">
              Current Step (${act.currentStepIndex + 1} of ${act.steps.length}): <strong>${esc(step.label)}</strong>
              · Completed: ${completedCount} · Remaining: ${remainingCount}
            </p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-secondary btn-sm" id="wfReturnHomeBtn">
              <i class="fa-solid fa-house"></i> Return to Home
            </button>
            ${act.status !== "Completed" && act.status !== "Cancelled" ? `
              <button type="button" class="btn btn-danger btn-sm" id="wfCancelBtn">
                <i class="fa-solid fa-ban"></i> Cancel Activity
              </button>
            ` : ""}
          </div>
        </div>

        <div class="workflow-progress-wrap">
          <div class="workflow-progress-meta">
            <span>Workflow Progress</span>
            <span>${pct}% Completed</span>
          </div>
          <div class="workflow-progress-bar">
            <div class="workflow-progress-fill" style="width:${pct}%"></div>
          </div>
        </div>

        <div class="stepper">
          ${act.steps.map((s, idx) => {
            const isDone = act.completedSteps.includes(s.id);
            const isCurrent = idx === act.currentStepIndex;
            const cls = isCurrent ? "current" : isDone ? "done" : "";
            return `
              <button type="button" class="step-pill ${cls}" data-jump-step="${idx}">
                ${isDone && !isCurrent ? '<i class="fa-solid fa-check"></i>' : `${idx + 1}.`} ${esc(s.label)}
              </button>
            `;
          }).join("")}
        </div>
      </div>
    `;

    const bodyHtml = buildStepBody(act, step);

    root.innerHTML = `
      ${headerHtml}
      <div class="panel" id="workflowStepPanel">
        ${bodyHtml}
      </div>
    `;

    // Wire header actions
    document.getElementById("wfReturnHomeBtn").addEventListener("click", () => {
      // Saving happens automatically on every step; returning home does NOT cancel/complete.
      navigate("home");
    });

    const cancelBtn = document.getElementById("wfCancelBtn");
    if (cancelBtn) {
      cancelBtn.addEventListener("click", () => {
        showModal(`
          <h3 style="margin-bottom:8px;">Cancel this activity?</h3>
          <p style="font-size:13px;color:var(--muted);margin-bottom:18px;">
            Cancelling <strong>${esc(act.title)}</strong> will mark its status as <strong>Cancelled</strong> and keep it in your Dashboard history.
          </p>
          <div style="display:flex;justify-content:flex-end;gap:10px;">
            <button type="button" class="btn btn-secondary" id="modalKeepBtn">Keep Activity</button>
            <button type="button" class="btn btn-danger" id="modalConfirmCancelBtn">Yes, Cancel Activity</button>
          </div>
        `);
        document.getElementById("modalKeepBtn").addEventListener("click", closeModal);
        document.getElementById("modalConfirmCancelBtn").addEventListener("click", () => {
          AdaptlyUser.cancelActivity(act.id);
          closeModal();
          navigate("home");
        });
      });
    }

    root.querySelectorAll("[data-jump-step]").forEach(btn => {
      btn.addEventListener("click", () => {
        const idx = Number(btn.getAttribute("data-jump-step"));
        AdaptlyUser.goToStep(act.id, idx);
        renderApp();
      });
    });

    wireStepInteractions(act, step);
  }

  function buildStepBody(act, step) {
    const isLast = act.currentStepIndex === act.steps.length - 1;
    const concepts = getConceptsForActivity(act);

    if (step.type === "intro" || step.type === "upload-preview") {
      const m = act.meta.uploadMock;
      return `
        <p class="panel-kicker">STEP OVERVIEW</p>
        <h2 style="margin-bottom:10px;">${esc(step.label)} — ${esc(act.title)}</h2>
        <p style="color:var(--text);margin-bottom:14px;">
          ${m ? esc(m.isMockNotice) : `You are in <strong>${esc(act.mode)}</strong> mode. Complete each step below to track progress and unlock personalised insights.`}
        </p>
        ${m ? `
          <div class="panel" style="background:var(--surface-soft);padding:14px;margin-bottom:16px;">
            <strong>Simulated Extracted Content (${esc(m.fileName)}):</strong>
            <ul class="option-bullets" style="margin-top:8px;">
              ${m.extractedPreview.map(line => `<li><i class="fa-solid fa-file-lines"></i> <span>${esc(line)}</span></li>`).join("")}
            </ul>
          </div>
        ` : ""}
        <div class="workflow-footer">
          <span></span>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">
            Continue to ${esc(act.steps[act.currentStepIndex + 1]?.label || "Next")} <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      `;
    }

    if (step.type === "upload-topics") {
      const topics = (act.meta.uploadMock && act.meta.uploadMock.generatedTopics) || [];
      return `
        <div class="demo-banner"><i class="fa-solid fa-flask"></i> Sample Generated Topics (Demonstration Mock Data)</div>
        <h2 style="margin-bottom:12px;">Topics Extracted from Your Material</h2>
        <div class="priority-list">
          ${topics.map(t => `
            <div class="priority-item">
              <span class="priority-icon"><i class="fa-solid fa-tag"></i></span>
              <div>
                <h3>${esc(t.name)}</h3>
                <p>${esc(t.difficulty)} · ${esc(t.confidence)}</p>
              </div>
              <span class="status-badge status-in-progress">Mock Topic</span>
            </div>
          `).join("")}
        </div>
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">Continue to Sample Assessment →</button>
        </div>
      `;
    }

    if (step.type === "assessment" || step.type === "reassessment") {
      const isRe = step.type === "reassessment";
      const questions = getQuestionsForActivity(act, isRe);
      const savedMap = isRe ? (act.reassessmentAnswers || {}) : (act.assessmentAnswers || {});

      return `
        <div class="demo-banner">
          <i class="fa-solid fa-circle-info"></i>
          <span>${isRe ? "Reassessment" : "Diagnostic Assessment"} (Demonstration Questions) — Select an answer for each question to compute your evaluation.</span>
        </div>
        <h2 style="margin-bottom:14px;">${esc(step.label)}</h2>
        ${questions.map((q, qi) => `
          <div class="question-card" data-q-id="${esc(q.id)}">
            <span class="option-badge">${esc(q.concept)}</span>
            <h4>Q${qi + 1}. ${esc(q.question)}</h4>
            <div class="option-list">
              ${q.options.map((opt, oi) => {
                const checked = Number(savedMap[q.id]) === oi;
                return `
                  <label class="answer-option ${checked ? "selected" : ""}">
                    <input type="radio" name="q_${esc(q.id)}" value="${oi}" ${checked ? "checked" : ""} />
                    <span>${esc(opt)}</span>
                  </label>
                `;
              }).join("")}
            </div>
          </div>
        `).join("")}
        <p id="assessmentErrorMsg" style="color:#a33434;font-weight:700;font-size:12px;" hidden></p>
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfSubmitQuizBtn">
            Submit &amp; View Results <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      `;
    }

    if (step.type === "evaluation") {
      const ev = act.evaluation || evaluateAnswers(getQuestionsForActivity(act, false), act.assessmentAnswers);
      return `
        <div class="demo-banner"><i class="fa-solid fa-chart-pie"></i> Sample Evaluation Results calculated from your responses.</div>
        <h2 style="margin-bottom:8px;">Evaluation Results: ${ev.score}/${ev.total} (${ev.pct}%)</h2>
        <p style="color:var(--muted);margin-bottom:16px;">Skill-wise performance across evaluated concepts:</p>
        <ul class="concept-list">
          ${ev.conceptScores.map(c => {
            const cls = c.pct >= 80 ? "fill high" : c.pct < 60 ? "fill low" : "fill";
            return `
              <li class="concept-row">
                <span class="concept-name">${esc(c.name)}</span>
                <div class="bar"><span class="${cls}" style="--w:${c.pct}%"></span></div>
                <span class="concept-pct">${c.pct}%</span>
              </li>
            `;
          }).join("")}
        </ul>
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">Continue to Skill Gap Analysis →</button>
        </div>
      `;
    }

    if (step.type === "gaps") {
      const ev = act.evaluation || evaluateAnswers(getQuestionsForActivity(act, false), act.assessmentAnswers);
      return `
        <h2 style="margin-bottom:10px;">Skill Gap Analysis</h2>
        <p style="color:var(--muted);margin-bottom:16px;">Concepts below 80% are flagged as priority focus areas.</p>
        <div class="dash-grid">
          <div class="panel" style="padding:16px;">
            <p class="panel-kicker">MASTERED CONCEPTS</p>
            ${ev.mastered.length === 0
              ? `<p style="color:var(--muted);margin-top:8px;">None mastered yet — let's build your foundation next.</p>`
              : `<ul class="option-bullets" style="margin-top:10px;">${ev.mastered.map(m => `<li><i class="fa-solid fa-circle-check" style="color:#1f6f43;"></i> ${esc(m)}</li>`).join("")}</ul>`}
          </div>
          <div class="panel" style="padding:16px;">
            <p class="panel-kicker">PRIORITY SKILL GAPS</p>
            ${ev.gaps.length === 0
              ? `<p style="color:#1f6f43;margin-top:8px;font-weight:700;">Great job! No major gaps detected.</p>`
              : `<ul class="option-bullets" style="margin-top:10px;">${ev.gaps.map(g => `<li><i class="fa-solid fa-bullseye" style="color:#a33434;"></i> ${esc(g)}</li>`).join("")}</ul>`}
          </div>
        </div>
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">View Personalised Learning Path →</button>
        </div>
      `;
    }

    if (step.type === "path") {
      const ev = act.evaluation;
      const gapSet = new Set(ev ? ev.gaps : []);
      return `
        <h2 style="margin-bottom:10px;">Personalised Learning Path</h2>
        <p style="color:var(--muted);margin-bottom:16px;">Ordered to close your weak areas first while reinforcing foundations.</p>
        <ol class="path-steps">
          ${concepts.map((c, idx) => {
            const isGap = gapSet.has(c.title);
            return `
              <li class="path-step ${isGap ? "current" : "done"}">
                <span class="step-num">${idx + 1}</span>
                <div>
                  <h3>${esc(c.title)}</h3>
                  <p>Prerequisite: ${esc(c.prereq)}</p>
                </div>
                <span class="step-state">${isGap ? "PRIORITY" : "ON TRACK"}</span>
              </li>
            `;
          }).join("")}
        </ol>
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">Continue →</button>
        </div>
      `;
    }

    if (step.type === "learn") {
      const doneSet = new Set(act.conceptsCompleted || []);
      return `
        <h2 style="margin-bottom:10px;">Learning Concepts</h2>
        <p style="color:var(--muted);margin-bottom:16px;">Review each concept and mark it understood as you go.</p>
        ${concepts.map(c => {
          const isRead = doneSet.has(c.id);
          return `
            <div class="question-card">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
                <div>
                  <span class="option-badge">Prereq: ${esc(c.prereq)}</span>
                  <h4 style="margin-top:6px;">${esc(c.title)}</h4>
                </div>
                <button type="button" class="btn ${isRead ? "btn-secondary" : "btn-primary"} btn-sm" data-toggle-concept="${esc(c.id)}">
                  ${isRead ? '<i class="fa-solid fa-check"></i> Completed' : "Mark as Learned"}
                </button>
              </div>
              <p style="font-size:13px;color:var(--text);margin-top:6px;">${esc(c.summary)}</p>
              <ul class="option-bullets" style="margin-top:10px;">
                ${c.points.map(p => `<li><i class="fa-solid fa-circle-dot"></i> <span>${esc(p)}</span></li>`).join("")}
              </ul>
              ${c.snippet ? `<pre class="code-snippet">${esc(c.snippet)}</pre>` : ""}
            </div>
          `;
        }).join("")}
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">Continue →</button>
        </div>
      `;
    }

    if (step.type === "concept-confirm") {
      const learnedCount = (act.conceptsCompleted || []).length;
      return `
        <h2 style="margin-bottom:10px;">Concept Completion Check</h2>
        <p style="color:var(--text);margin-bottom:16px;">
          You have reviewed <strong>${learnedCount} of ${concepts.length}</strong> concepts in ${esc(act.title)}. You're ready to take the diagnostic assessment!
        </p>
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Review Concepts</button>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">Proceed to Assessment →</button>
        </div>
      `;
    }

    if (step.type === "practice") {
      const pq = getPracticeQuestionsForActivity(act);
      const savedPractice = act.practiceAnswers || {};
      return `
        <h2 style="margin-bottom:10px;">Practice Questions</h2>
        <p style="color:var(--muted);margin-bottom:16px;">Select an option to check instant feedback and explanations.</p>
        ${pq.map((q, qi) => {
          const picked = savedPractice[q.id];
          const hasPicked = picked !== undefined;
          return `
            <div class="question-card">
              <span class="option-badge">${esc(q.concept)}</span>
              <h4>Practice ${qi + 1}. ${esc(q.question)}</h4>
              <div class="option-list">
                ${q.options.map((opt, oi) => {
                  let cls = "answer-option";
                  if (hasPicked) {
                    if (oi === q.correctAnswer) cls += " correct";
                    else if (Number(picked) === oi) cls += " wrong";
                  }
                  return `
                    <label class="${cls}">
                      <input type="radio" name="prac_${esc(q.id)}" value="${oi}" ${Number(picked) === oi ? "checked" : ""} data-prac-q="${esc(q.id)}" />
                      <span>${esc(opt)}</span>
                    </label>
                  `;
                }).join("")}
              </div>
              ${hasPicked ? `<p style="margin-top:10px;font-size:12px;color:var(--purple-dark);font-weight:600;">${esc(q.explanation)}</p>` : ""}
            </div>
          `;
        }).join("")}
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfNextStepBtn">Proceed to Reassessment →</button>
        </div>
      `;
    }

    if (step.type === "complete" || isLast) {
      const initialEv = act.evaluation;
      const reEv = act.reassessmentEvaluation;
      return `
        <div style="text-align:center;padding:12px 0;">
          <div class="option-icon" style="margin:0 auto 14px;width:56px;height:56px;font-size:24px;">
            <i class="fa-solid fa-trophy"></i>
          </div>
          <h2>Ready to Complete: ${esc(act.title)}</h2>
          <p style="color:var(--muted);max-width:520px;margin:8px auto 18px;">
            All workflow steps are complete. Click <strong>Complete Activity</strong> to mark this activity as <strong>Completed (100%)</strong> and return to Home.
          </p>
          ${initialEv || reEv ? `
            <div class="dash-grid" style="text-align:left;max-width:620px;margin:0 auto 18px;">
              ${initialEv ? `<div class="panel" style="padding:14px;"><p class="panel-kicker">INITIAL SCORE</p><h3>${initialEv.score}/${initialEv.total} (${initialEv.pct}%)</h3></div>` : ""}
              ${reEv ? `<div class="panel" style="padding:14px;"><p class="panel-kicker">REASSESSMENT SCORE</p><h3>${reEv.score}/${reEv.total} (${reEv.pct}%)</h3></div>` : ""}
            </div>
          ` : ""}
        </div>
        <div class="workflow-footer">
          <button type="button" class="btn btn-secondary" id="wfPrevStepBtn">← Previous</button>
          <button type="button" class="btn btn-primary" id="wfFinishActivityBtn">
            <i class="fa-solid fa-circle-check"></i> Complete Activity &amp; Return Home
          </button>
        </div>
      `;
    }

    return "";
  }

  function wireStepInteractions(act, step) {
    const prevBtn = document.getElementById("wfPrevStepBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        AdaptlyUser.goToStep(act.id, act.currentStepIndex - 1);
        renderApp();
      });
    }

    const nextBtn = document.getElementById("wfNextStepBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        AdaptlyUser.completeStep(act.id, step.id, act.currentStepIndex + 1);
        AdaptlyUser.addStudyMinutes(5);
        renderApp();
      });
    }

    // Concept toggle
    root.querySelectorAll("[data-toggle-concept]").forEach(btn => {
      btn.addEventListener("click", () => {
        const cid = btn.getAttribute("data-toggle-concept");
        AdaptlyUser.updateActivity(act.id, (a) => {
          if (!Array.isArray(a.conceptsCompleted)) a.conceptsCompleted = [];
          if (a.conceptsCompleted.includes(cid)) {
            a.conceptsCompleted = a.conceptsCompleted.filter(x => x !== cid);
          } else {
            a.conceptsCompleted.push(cid);
          }
        });
        renderApp();
      });
    });

    // Practice radio immediate feedback
    root.querySelectorAll("[data-prac-q]").forEach(input => {
      input.addEventListener("change", () => {
        const qid = input.getAttribute("data-prac-q");
        AdaptlyUser.updateActivity(act.id, (a) => {
          if (!a.practiceAnswers) a.practiceAnswers = {};
          a.practiceAnswers[qid] = Number(input.value);
        });
        renderApp();
      });
    });

    // Assessment / Reassessment submission
    const submitQuizBtn = document.getElementById("wfSubmitQuizBtn");
    if (submitQuizBtn) {
      root.querySelectorAll('.question-card input[type="radio"]').forEach(r => {
        r.addEventListener("change", () => {
          const card = r.closest(".question-card");
          card.querySelectorAll(".answer-option").forEach(l => l.classList.remove("selected"));
          r.closest(".answer-option").classList.add("selected");
        });
      });

      submitQuizBtn.addEventListener("click", () => {
        const isRe = step.type === "reassessment";
        const questions = getQuestionsForActivity(act, isRe);
        const answers = {};
        let missing = 0;

        questions.forEach(q => {
          const checked = root.querySelector(`input[name="q_${q.id}"]:checked`);
          if (!checked) missing++;
          else answers[q.id] = Number(checked.value);
        });

        const errEl = document.getElementById("assessmentErrorMsg");
        if (missing > 0) {
          errEl.textContent = `Please answer all ${questions.length} questions before submitting (${missing} remaining).`;
          errEl.hidden = false;
          return;
        }

        const ev = evaluateAnswers(questions, answers);
        AdaptlyUser.updateActivity(act.id, (a) => {
          if (isRe) {
            a.reassessmentAnswers = answers;
            a.reassessmentEvaluation = ev;
          } else {
            a.assessmentAnswers = answers;
            a.evaluation = ev;
          }
        });

        AdaptlyUser.saveAssessmentResult({
          topic: `${act.title} (${isRe ? "Reassessment" : "Diagnostic"})`,
          score: ev.score,
          total: ev.total,
          pct: ev.pct,
          conceptBreakdown: ev.conceptScores.map(c => ({
            name: c.name,
            correct: c.correct,
            total: c.total,
            pct: c.pct
          })),
          timestamp: new Date().toISOString()
        });
        AdaptlyUser.addStudyMinutes(10);
        AdaptlyUser.completeStep(act.id, step.id, act.currentStepIndex + 1);
        renderApp();
      });
    }

    const finishBtn = document.getElementById("wfFinishActivityBtn");
    if (finishBtn) {
      finishBtn.addEventListener("click", () => {
        AdaptlyUser.completeActivity(act.id);
        AdaptlyUser.addStudyMinutes(5);
        navigate("home");
      });
    }
  }

  // =========================================================================
  // 6. SECONDARY FRONTEND VIEWS (8. OTHER FRONTEND PAGES)
  // =========================================================================
  function renderLearningPathView() {
    const data = AdaptlyUser.getOrInitData();
    const stats = AdaptlyUser.computeStats(data);
    const path = AdaptlyUser.computeLearningPath(stats.conceptMastery);
    const weak = stats.conceptMastery.filter(c => c.pct < 80);

    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">MY LEARNING PATH</p>
            <h2>Concept Mastery &amp; Next Steps</h2>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="lpStartBtn">Start Topic Assessment</button>
        </div>
        ${path.length === 0 ? `
          <div class="empty-state">
            <i class="fa-solid fa-route"></i>
            <h3>No learning path generated yet</h3>
            <p>Complete an assessment in Topic-Based Learning, Upload Material, or Job Prep to map your completed, current, upcoming, and weak concepts.</p>
            <button type="button" class="btn btn-primary" id="lpEmptyBtn">Choose a Learning Option</button>
          </div>
        ` : `
          <ol class="path-steps">
            ${path.map(step => `
              <li class="path-step ${step.status === "done" ? "done" : step.status === "current" ? "current" : ""}">
                <span class="step-num">${step.status === "done" ? '<i class="fa-solid fa-check"></i>' : step.num}</span>
                <div>
                  <h3>${esc(step.name)}</h3>
                  <p>Mastery: ${step.pct}% · Prerequisite check: ${step.status === "done" ? "Satisfied" : "Review recommended"}</p>
                </div>
                <span class="step-state">${step.status === "done" ? "COMPLETED" : step.status === "current" ? "CURRENT" : "UPCOMING"}</span>
              </li>
            `).join("")}
          </ol>
          ${weak.length ? `
            <p class="tip"><strong>Weak Concepts to Prioritize:</strong> ${weak.map(w => `${esc(w.name)} (${w.pct}%)`).join(", ")}</p>
          ` : ""}
        `}
      </div>
    `;
    const btn1 = document.getElementById("lpStartBtn");
    if (btn1) btn1.addEventListener("click", () => navigate("topic-learning"));
    const btn2 = document.getElementById("lpEmptyBtn");
    if (btn2) btn2.addEventListener("click", () => navigate("home"));
  }

  function renderCoursesView() {
    const activities = AdaptlyUser.getActivities();
    const inProgress = activities.filter(a => a.status === "In Progress");
    const completed = activities.filter(a => a.status === "Completed");
    const startedTitles = new Set(activities.map(a => a.title.toLowerCase()));
    const notStarted = AdaptlyMockData.getTopicNames().filter(
      t => !startedTitles.has(`${t} programming`.toLowerCase()) && !startedTitles.has(t.toLowerCase())
    );

    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">MY COURSES / TOPICS</p>
            <h2>Your Topic Library</h2>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="coursesNewBtn">+ Start Topic</button>
        </div>

        <h3 style="margin:12px 0 8px;">Currently Learning (${inProgress.length})</h3>
        ${inProgress.length === 0 ? `<p style="color:var(--muted);font-size:13px;">No courses currently in progress.</p>` : `
          <div class="priority-list" style="margin-bottom:18px;">
            ${inProgress.map(a => `
              <div class="priority-item">
                <span class="priority-icon"><i class="fa-solid fa-spinner"></i></span>
                <div>
                  <h3>${esc(a.title)}</h3>
                  <p>${esc(a.mode)} · ${a.progressPct}% Completed</p>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-open-act="${esc(a.id)}">Continue</button>
              </div>
            `).join("")}
          </div>
        `}

        <h3 style="margin:18px 0 8px;">Completed (${completed.length})</h3>
        ${completed.length === 0 ? `<p style="color:var(--muted);font-size:13px;">No completed courses yet.</p>` : `
          <div class="priority-list" style="margin-bottom:18px;">
            ${completed.map(a => `
              <div class="priority-item">
                <span class="priority-icon"><i class="fa-solid fa-check"></i></span>
                <div>
                  <h3>${esc(a.title)}</h3>
                  <p>${esc(a.mode)} · 100% Completed</p>
                </div>
                <span class="status-badge status-completed">Completed</span>
              </div>
            `).join("")}
          </div>
        `}

        <h3 style="margin:18px 0 8px;">Not Started (${notStarted.length})</h3>
        <div class="chip-grid">
          ${notStarted.map(t => `
            <button type="button" class="select-chip" data-quick-topic="${esc(t)}">
              <i class="${esc(AdaptlyMockData.TOPICS[t].icon)}"></i> ${esc(t)} — Start
            </button>
          `).join("")}
        </div>
      </div>
    `;

    document.getElementById("coursesNewBtn").addEventListener("click", () => navigate("topic-learning"));
    root.querySelectorAll("[data-open-act]").forEach(b => {
      b.addEventListener("click", () => navigate(`activity/${b.getAttribute("data-open-act")}`));
    });
    root.querySelectorAll("[data-quick-topic]").forEach(b => {
      b.addEventListener("click", () => navigate("topic-learning"));
    });
  }

  function renderAssessmentsView() {
    const assessments = AdaptlyUser.getOrInitData().assessments || [];
    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">MY ASSESSMENTS</p>
            <h2>Assessment History</h2>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="assNewBtn">Take New Assessment</button>
        </div>
        ${assessments.length === 0 ? `
          <div class="empty-state">
            <i class="fa-solid fa-clipboard-check"></i>
            <h3>No assessments completed yet</h3>
            <p>Start a topic assessment or job role diagnostic to see scores, mastered concepts, and areas needing improvement.</p>
            <button type="button" class="btn btn-primary" id="assEmptyBtn">Start Assessment</button>
          </div>
        ` : `
          <div class="table-wrap">
            <table class="activity-table">
              <thead>
                <tr>
                  <th>Assessment</th>
                  <th>Date</th>
                  <th>Score</th>
                  <th>Concepts Mastered</th>
                  <th>Needs Improvement</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                ${assessments.map((r, i) => {
                  const mastered = (r.conceptBreakdown || []).filter(c => c.pct >= 80).map(c => c.name);
                  const weak = (r.conceptBreakdown || []).filter(c => c.pct < 80).map(c => c.name);
                  return `
                    <tr>
                      <td><strong>${esc(r.topic || "Diagnostic")}</strong></td>
                      <td>${r.timestamp ? new Date(r.timestamp).toLocaleDateString() : "—"}</td>
                      <td><strong>${r.score}/${r.total} (${r.pct}%)</strong></td>
                      <td>${mastered.length ? esc(mastered.join(", ")) : "—"}</td>
                      <td>${weak.length ? esc(weak.join(", ")) : "None"}</td>
                      <td><button type="button" class="btn btn-secondary btn-sm" data-view-ass="${i}">View Results</button></td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>
        `}
      </div>
    `;
    const newBtn = document.getElementById("assNewBtn");
    if (newBtn) newBtn.addEventListener("click", () => navigate("topic-learning"));
    const emptyBtn = document.getElementById("assEmptyBtn");
    if (emptyBtn) emptyBtn.addEventListener("click", () => navigate("topic-learning"));

    root.querySelectorAll("[data-view-ass]").forEach(btn => {
      btn.addEventListener("click", () => {
        const r = assessments[Number(btn.getAttribute("data-view-ass"))];
        if (!r) return;
        showModal(`
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
            <h3>${esc(r.topic)}</h3>
            <button type="button" class="btn btn-secondary btn-sm" id="closeModalBtn">Close</button>
          </div>
          <p style="margin-bottom:12px;">Score: <strong>${r.score}/${r.total} (${r.pct}%)</strong> · Correct: ${r.score} · Incorrect: ${Math.max(0, r.total - r.score)}</p>
          <ul class="concept-list">
            ${(r.conceptBreakdown || []).map(c => `
              <li class="concept-row">
                <span class="concept-name">${esc(c.name)}</span>
                <div class="bar"><span class="fill ${c.pct >= 80 ? "high" : c.pct < 60 ? "low" : ""}" style="--w:${c.pct}%"></span></div>
                <span class="concept-pct">${c.pct}%</span>
              </li>
            `).join("")}
          </ul>
        `);
        document.getElementById("closeModalBtn").addEventListener("click", closeModal);
      });
    });
  }

  function renderCurrentLearningView() {
    const active = AdaptlyUser.getActivities().filter(a => a.status === "In Progress" || a.status === "Pending");
    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">CURRENT LEARNING</p>
            <h2>Active &amp; Pending Sessions</h2>
          </div>
          <button type="button" class="btn btn-primary btn-sm" id="clHomeBtn">Start New Activity</button>
        </div>
        ${active.length === 0 ? `
          <div class="empty-state">
            <i class="fa-solid fa-spinner"></i>
            <h3>No active learning sessions</h3>
            <p>Start a topic, upload study material, or prepare for a job role from Home.</p>
            <button type="button" class="btn btn-primary" id="clEmptyHomeBtn">Go to Home</button>
          </div>
        ` : `
          <div class="priority-list">
            ${active.map(a => `
              <div class="priority-item">
                <span class="priority-icon"><i class="fa-solid fa-play"></i></span>
                <div>
                  <h3>${esc(a.title)} <span class="status-badge ${statusClass(a.status)}">${esc(a.status)}</span></h3>
                  <p>${esc(a.mode)} · ${a.progressPct}% Completed · Step ${a.currentStepIndex + 1}/${a.steps.length}</p>
                </div>
                <button type="button" class="btn btn-primary btn-sm" data-cl-id="${esc(a.id)}">Continue Learning</button>
              </div>
            `).join("")}
          </div>
        `}
      </div>
    `;
    document.getElementById("clHomeBtn").addEventListener("click", () => navigate("home"));
    const emptyBtn = document.getElementById("clEmptyHomeBtn");
    if (emptyBtn) emptyBtn.addEventListener("click", () => navigate("home"));
    root.querySelectorAll("[data-cl-id]").forEach(b => {
      b.addEventListener("click", () => navigate(`activity/${b.getAttribute("data-cl-id")}`));
    });
  }

  function renderProgressView() {
    const data = AdaptlyUser.getOrInitData();
    const stats = AdaptlyUser.computeStats(data);
    const totalMins = (data.weekActivity || []).reduce((s, m) => s + (m || 0), 0);

    const improvedActivities = (data.activities || []).filter(a => a.evaluation && a.reassessmentEvaluation);

    root.innerHTML = `
      <section class="stats-grid" aria-label="Progress summary">
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">Activities completed</span><span class="stat-icon purple-icon"><i class="fa-solid fa-flag-checkered"></i></span></div>
          <div class="stat-number">${String(stats.activityCounts.completed).padStart(2, "0")}</div>
          <p class="stat-foot">Out of ${stats.activityCounts.total} total activities</p>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">Concepts mastered</span><span class="stat-icon lavender-icon"><i class="fa-solid fa-circle-check"></i></span></div>
          <div class="stat-number">${String(stats.mastered).padStart(2, "0")}</div>
          <p class="stat-foot">Score ≥ 80%</p>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">Assessments taken</span><span class="stat-icon blush-icon"><i class="fa-solid fa-clipboard-list"></i></span></div>
          <div class="stat-number">${String((data.assessments || []).length).padStart(2, "0")}</div>
          <p class="stat-foot">Recorded evaluations</p>
        </article>
        <article class="stat-card">
          <div class="stat-top"><span class="stat-label">Study time this week</span><span class="stat-icon taupe-icon"><i class="fa-solid fa-clock"></i></span></div>
          <div class="stat-number">${totalMins} <small>min</small></div>
          <p class="stat-foot">Streak: ${data.streakDays || 1} day(s)</p>
        </article>
      </section>

      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">LEARNING IMPROVEMENT</p>
            <h2>Initial Assessment vs Reassessment</h2>
          </div>
        </div>
        ${improvedActivities.length === 0 ? `
          <p style="color:var(--muted);">Complete both an initial assessment and a reassessment inside any learning activity to measure your improvement.</p>
        ` : `
          <div class="priority-list">
            ${improvedActivities.map(a => {
              const delta = a.reassessmentEvaluation.pct - a.evaluation.pct;
              return `
                <div class="priority-item">
                  <span class="priority-icon"><i class="fa-solid fa-arrow-trend-up"></i></span>
                  <div>
                    <h3>${esc(a.title)}</h3>
                    <p>Initial: ${a.evaluation.pct}% → Reassessment: ${a.reassessmentEvaluation.pct}%</p>
                  </div>
                  <span class="status-badge ${delta >= 0 ? "status-completed" : "status-pending"}">${delta >= 0 ? `+${delta}%` : `${delta}%`}</span>
                </div>
              `;
            }).join("")}
          </div>
        `}
      </div>
    `;
  }

  function renderProfileView() {
    const data = AdaptlyUser.getOrInitData();
    const stats = AdaptlyUser.computeStats(data);
    const fullName = data.name || AdaptlyUser.currentName() || "Learner";

    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">TEST USER PROFILE</p>
            <h2>${esc(fullName)}</h2>
          </div>
          <span class="option-badge">Frontend Demo Account</span>
        </div>
        <div class="priority-list">
          <div class="priority-item">
            <span class="priority-icon"><i class="fa-solid fa-envelope"></i></span>
            <div><h3>Email</h3><p>${esc(data.email || AdaptlyUser.currentEmail())}</p></div>
          </div>
          <div class="priority-item">
            <span class="priority-icon"><i class="fa-solid fa-calendar"></i></span>
            <div><h3>Joined Date</h3><p>${esc(data.joinedAt || "Today")}</p></div>
          </div>
          <div class="priority-item">
            <span class="priority-icon"><i class="fa-solid fa-layer-group"></i></span>
            <div><h3>Activity Summary</h3><p>${stats.activityCounts.completed} Completed · ${stats.activityCounts.inProgress} In Progress · ${stats.activityCounts.cancelled} Cancelled</p></div>
          </div>
        </div>
      </div>
    `;
  }

  function renderSettingsView() {
    const data = AdaptlyUser.getOrInitData();
    const s = data.settings || {};

    root.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div>
            <p class="panel-kicker">PREFERENCES &amp; TESTING</p>
            <h2>Settings</h2>
          </div>
        </div>

        <div style="display:grid;gap:16px;max-width:480px;">
          <div>
            <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Daily Learning Goal (minutes)</label>
            <input type="number" id="setGoalInput" class="field-input" min="5" max="180" value="${Number(s.dailyGoalMinutes || 30)}" />
          </div>

          <div>
            <label style="font-weight:700;font-size:13px;display:block;margin-bottom:6px;">Default Topic Learning Mode</label>
            <select id="setModeSelect" class="field-select">
              <option value="Evaluate First, Then Learn" ${s.preferredMode === "Evaluate First, Then Learn" ? "selected" : ""}>Evaluate First, Then Learn</option>
              <option value="Learn First, Then Evaluate" ${s.preferredMode === "Learn First, Then Evaluate" ? "selected" : ""}>Learn First, Then Evaluate</option>
            </select>
          </div>

          <label style="display:flex;align-items:center;gap:10px;font-size:13px;font-weight:600;cursor:pointer;">
            <input type="checkbox" id="setNotifCheck" ${s.notificationsEnabled !== false ? "checked" : ""} />
            Enable in-app activity notifications
          </label>

          <div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center;">
            <button type="button" class="btn btn-primary" id="saveSettingsBtn">Save Settings</button>
            <span id="settingsSavedMsg" style="font-size:12px;color:#1f6f43;font-weight:700;" hidden>Settings saved!</span>
          </div>
        </div>

        <hr style="border:none;border-top:1px solid var(--border);margin:24px 0;" />

        <div>
          <h3 style="margin-bottom:6px;">Reset Demonstration Data</h3>
          <p style="font-size:13px;color:var(--muted);margin-bottom:12px;">
            Clears all activities, progress, and assessment history for <strong>${esc(data.email)}</strong> so you can re-test from a clean slate.
          </p>
          <button type="button" class="btn btn-danger" id="resetDemoDataBtn">
            <i class="fa-solid fa-rotate-left"></i> Reset My Demonstration Data
          </button>
        </div>
      </div>
    `;

    document.getElementById("saveSettingsBtn").addEventListener("click", () => {
      AdaptlyUser.updateSettings({
        dailyGoalMinutes: Math.max(5, Number(document.getElementById("setGoalInput").value) || 30),
        preferredMode: document.getElementById("setModeSelect").value,
        notificationsEnabled: document.getElementById("setNotifCheck").checked
      });
      const msg = document.getElementById("settingsSavedMsg");
      msg.hidden = false;
      setTimeout(() => { msg.hidden = true; }, 2000);
    });

    document.getElementById("resetDemoDataBtn").addEventListener("click", () => {
      showModal(`
        <h3 style="margin-bottom:8px;">Reset demonstration data?</h3>
        <p style="font-size:13px;color:var(--muted);margin-bottom:18px;">
          This will clear all activities and assessment results for the current test user only.
        </p>
        <div style="display:flex;justify-content:flex-end;gap:10px;">
          <button type="button" class="btn btn-secondary" id="cancelResetBtn">Cancel</button>
          <button type="button" class="btn btn-danger" id="confirmResetBtn">Reset Data</button>
        </div>
      `);
      document.getElementById("cancelResetBtn").addEventListener("click", closeModal);
      document.getElementById("confirmResetBtn").addEventListener("click", () => {
        AdaptlyUser.resetUserData();
        closeModal();
        navigate("home");
      });
    });
  }

  // ── Hash sync ───────────────────────────────────────────────────────────
  window.addEventListener("hashchange", () => {
    const h = window.location.hash.replace(/^#/, "") || "home";
    if (h !== currentView) {
      currentView = h;
      renderApp();
    }
  });

  currentView = window.location.hash.replace(/^#/, "") || "home";
  renderApp();
});
