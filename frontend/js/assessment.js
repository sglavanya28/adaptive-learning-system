/**
 * ============================================================================
 * ADAPTLY — SMART ASSESSMENT ENGINE
 * Handles interactive domain search, topic selection modal,
 * language picking, document upload, and assessment launch workflow.
 * ============================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // Domain search & selection elements
  const domainSearch = $("#domainSearch");
  const clearSearchBtn = $("#clearSearch");
  const domainOptions = $$(".domain-option");
  const noDomainNotice = $("#noDomainNotice");
  const selectedDomainCard = $("#selectedDomain");
  const selectedDomainName = $("#selectedDomainName");
  const changeDomainBtn = $("#changeDomainBtn");

  // Language selector
  const languageSection = $("#languageSection");
  const languageOptions = $$(".language-option");
  const programmingLanguageInput = $("#programmingLanguage");

  // Cards
  const cardDomain = $("#cardDomain");
  const cardUpload = $("#cardUpload");

  // Upload elements
  const materialUpload = $("#materialUpload");
  const uploadArea = $("#uploadArea");
  const uploadedFilesContainer = $("#uploadedFiles");
  const uploadMessage = $("#uploadMessage");

  // Step 2: Topic selector elements
  const topicSection = $("#topicSection");
  const topicSearch = $("#topicSearch");
  const topicResults = $("#topicResults");
  const topicCount = $("#topicCount");
  const noTopicNotice = $("#noTopicNotice");
  const customTopicInput = $("#customTopicInput");
  const addCustomTopicBtn = $("#addCustomTopic");
  const customTopicMessage = $("#customTopicMessage");
  const selectedTopicsContainer = $("#selectedTopics");

  // Topic selection state
  let selectedTopics = [];
  let customTopics = [];

  // Topic Selection Modal elements
  const topicModal = $("#topicModal");
  const topicModalBackdrop = $("#topicModalBackdrop");
  const closeTopicModalBtn = $("#closeTopicModal");
  const cancelTopicSelectionBtn = $("#cancelTopicSelection");
  const confirmTopicSelectionBtn = $("#confirmTopicSelection");

  // Action & Modal elements
  const inputMessage = $("#inputMessage");
  const actionStatus = $("#actionStatus");
  const generateButton = $("#generateAssessment");
  const confirmationModal = $("#confirmationModal");
  const modalBackdrop = $("#modalBackdrop");
  const closeModalBtn = $("#closeModalBtn");
  const cancelAssessmentBtn = $("#cancelAssessment");
  const startAssessmentBtn = $("#startAssessment");

  // Modal Summary elements
  const summaryDomain = $("#summaryDomain");
  const summaryLangRow = $("#summaryLangRow");
  const summaryLanguage = $("#summaryLanguage");

  // State
  let selectedMode = "domain"; // "domain" | "upload"
  let selectedDomain = "";
  let selectedLanguage = "";
  let selectedQuestions = 5;
  let selectedDifficulty = "Adaptive";
  let selectedFiles = [];

  const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
  const ALLOWED_EXTENSIONS = [".pdf", ".txt"];

  /**
   * Concept Map: Primary Diagnostic Anchor Pillars & Granular Subtopics
   */
  const conceptMap = {
    "Data Structures and Algorithms": [
      {
        name: "Arrays & Sequential Memory",
        badge: "Anchor Pillar",
        description: "Evaluates indexing, linear traversals, amortized insertion, and contiguous memory boundaries.",
        subtopics: ["Dynamic Arrays", "Two-Pointer Strategy", "Sliding Window", "Prefix Sums", "Memory Locality", "Kadane's Algorithm", "Binary Boundaries"]
      },
      {
        name: "Linked Lists & Pointers",
        badge: "Anchor Pillar",
        description: "Evaluates pointer manipulation, dynamic node linking, memory references, and structural mutation.",
        subtopics: ["Singly & Doubly Linked", "Fast & Slow Pointers", "Cycle Detection", "List Inversions", "Merge Sequences", "Sentinel Nodes"]
      },
      {
        name: "Stacks & Queues (LIFO/FIFO)",
        badge: "Anchor Pillar",
        description: "Evaluates ordered buffering, call stack mechanics, queue priority, and monotonic sequences.",
        subtopics: ["Monotonic Stacks", "Double-ended Queues", "Parentheses Parsing", "Sliding Window Maximum", "Call-Stack Emulation"]
      },
      {
        name: "Trees & Hierarchies",
        badge: "Anchor Pillar",
        description: "Evaluates hierarchical branching, balanced trees, logarithmic search, and recursive traversals.",
        subtopics: ["Binary Search Trees", "AVL & Red-Black Balancing", "Tries & Prefix Trees", "Tree Traversals (DFS/BFS)", "Lowest Common Ancestor", "Segment Trees"]
      },
      {
        name: "Graph Theory & Networks",
        badge: "Anchor Pillar",
        description: "Evaluates interconnected nodes, cycle detection, optimal paths, and network flows.",
        subtopics: ["Adjacency Graphs", "Breadth & Depth First Search", "Dijkstra's Shortest Path", "Topological Ordering", "Disjoint Set Union (DSU)", "Bipartite Validation"]
      },
      {
        name: "Sorting & Search Strategies",
        badge: "Anchor Pillar",
        description: "Evaluates algorithm time/space complexity, partitioning, logarithmic boundaries, and optimization.",
        subtopics: ["Binary Search Invariants", "Divide & Conquer", "Quicksort & Mergesort", "Heap Structures", "Counting / Radix Sort", "Ternary Search"]
      }
    ],
    "Artificial Intelligence": [
      {
        name: "Informed Search & Heuristics",
        badge: "Anchor Pillar",
        description: "Explores state spaces, informed heuristic guidance, adversarial games, and tree pruning.",
        subtopics: ["A* Heuristic Search", "Minimax Game Trees", "Alpha-Beta Pruning", "Greedy Best-First", "Constraint Satisfaction", "Admissibility Rules"]
      },
      {
        name: "Knowledge & Formal Logic",
        badge: "Anchor Pillar",
        description: "Evaluates symbolic logic, ontologies, automated inference, and deterministic rules.",
        subtopics: ["Propositional Logic", "First-Order Predicates", "Ontologies & Semantics", "Inference Engines", "Resolution Theorem Proving"]
      },
      {
        name: "Machine Learning Foundations",
        badge: "Anchor Pillar",
        description: "Evaluates supervised & unsupervised patterns, objective loss functions, and optimization.",
        subtopics: ["Supervised Classifiers", "Gradient Descent", "Loss & Cost Functions", "Bias-Variance Tradeoff", "Regularization (L1/L2)", "k-Means Clustering"]
      },
      {
        name: "Neural Nets & Deep Learning",
        badge: "Anchor Pillar",
        description: "Evaluates artificial neurons, multilayer perceptrons, backpropagation, and representation learning.",
        subtopics: ["Perceptrons & Backpropagation", "Activation Functions", "Convolutional Layers (CNN)", "Transformer Attention", "Latent Vector Embeddings"]
      },
      {
        name: "Probabilistic Reasoning",
        badge: "Anchor Pillar",
        description: "Evaluates reasoning under uncertainty, conditional probabilities, and sequential transitions.",
        subtopics: ["Bayesian Networks", "Markov Decision Processes (MDP)", "Conditional Probability", "Hidden Markov Models", "Monte Carlo Sampling"]
      },
      {
        name: "AI Safety & Alignment",
        badge: "Anchor Pillar",
        description: "Evaluates algorithmic fairness, explainability, safety guardrails, and model robustness.",
        subtopics: ["Algorithmic Bias Mitigation", "Explainability (SHAP/LIME)", "Reward Hacking", "Safety Guardrails", "Adversarial Robustness"]
      }
    ],
    "Data Science": [
      {
        name: "Statistical Inference",
        badge: "Anchor Pillar",
        description: "Evaluates probability distributions, variance, hypothesis testing, and quantitative certainty.",
        subtopics: ["Central Limit Theorem", "Normal & Skewed Distributions", "Hypothesis Testing & p-values", "Confidence Intervals", "ANOVA & Chi-Square"]
      },
      {
        name: "Data Wrangling & Cleaning",
        badge: "Anchor Pillar",
        description: "Evaluates preprocessing, imputation strategies, outlier removal, and data hygiene.",
        subtopics: ["Missing Value Imputation", "Outlier Detection (IQR/Z-Score)", "String Normalization", "Deduplication", "Type Coercion"]
      },
      {
        name: "Exploratory Data Analysis (EDA)",
        badge: "Anchor Pillar",
        description: "Evaluates pattern discovery, multivariate correlation, distribution inspection, and visual insight.",
        subtopics: ["Correlation & Covariance", "Multivariate Visualizations", "Distribution Skew", "Interaction Effects", "Feature Collinearity"]
      },
      {
        name: "Feature Engineering",
        badge: "Anchor Pillar",
        description: "Evaluates dimensional transformation, encoding, feature scaling, and representation quality.",
        subtopics: ["One-Hot & Target Encoding", "Min-Max & Standard Scaling", "Principal Component Analysis (PCA)", "Polynomial Features", "Log Scaling"]
      },
      {
        name: "Predictive Modeling",
        badge: "Anchor Pillar",
        description: "Evaluates model architectures across regression, decision trees, ensembling, and clustering.",
        subtopics: ["Linear & Logistic Regression", "Decision Trees & Forests", "Gradient Boosting (XGBoost)", "Support Vector Machines", "Clustering Algorithms"]
      },
      {
        name: "Model Validation & Metrics",
        badge: "Anchor Pillar",
        description: "Evaluates generalizability, precision/recall tradeoffs, cross-validation, and performance scores.",
        subtopics: ["Confusion Matrices", "Precision, Recall & F1-Score", "ROC-AUC Curves", "k-Fold Cross Validation", "Data Leakage Prevention"]
      }
    ],
    "Web Development": [
      {
        name: "Semantic HTML & Accessibility",
        badge: "Anchor Pillar",
        description: "Evaluates document structuring, accessibility compliance (WCAG), and semantic markup.",
        subtopics: ["Document Semantics", "ARIA Roles & Accessibility", "Forms & Native Validation", "SEO Meta & Open Graph", "Web Components"]
      },
      {
        name: "CSS Architecture & Layouts",
        badge: "Anchor Pillar",
        description: "Evaluates responsive layouts, modern grid systems, cascade rules, and dynamic styling.",
        subtopics: ["Flexbox & CSS Grid", "CSS Custom Properties (Variables)", "Responsive Media Queries", "Specificity & Inheritance", "Transitions & Keyframes"]
      },
      {
        name: "Modern JavaScript (ES6+)",
        badge: "Anchor Pillar",
        description: "Evaluates asynchronous execution, event loop, scope binding, and modern language paradigms.",
        subtopics: ["Closures & Lexical Scope", "Promises & Async/Await", "Event Loop & Call Stack", "Destructuring & Modules", "Functional Methods (map, filter)"]
      },
      {
        name: "DOM API & Event Handling",
        badge: "Anchor Pillar",
        description: "Evaluates client-side DOM manipulation, event delegation, and dynamic rendering.",
        subtopics: ["Event Delegation & Bubbling", "Dynamic Node Mutation", "DocumentFragment Optimization", "Intersection Observer API", "Custom Events"]
      },
      {
        name: "HTTP & Client-Server APIs",
        badge: "Anchor Pillar",
        description: "Evaluates RESTful architecture, HTTP status conventions, API fetches, and data transport.",
        subtopics: ["Fetch API & Request Headers", "RESTful Architecture", "Status Codes & Error Handling", "CORS & Preflight Requests", "JWT & Cookies"]
      },
      {
        name: "Web Performance & Engines",
        badge: "Anchor Pillar",
        description: "Evaluates critical rendering path, code splitting, asset caching, and Core Web Vitals.",
        subtopics: ["Core Web Vitals", "Critical Rendering Path", "Lazy Loading & Code Splitting", "Browser Caching & Service Workers", "Asset Bundling"]
      }
    ],
    "Programming Fundamentals": [
      {
        name: "Variables, Types & Memory",
        badge: "Anchor Pillar",
        description: "Evaluates type systems, memory allocation, immutability, and variable lifecycles.",
        subtopics: ["Primitive vs Reference Types", "Stack vs Heap Allocation", "Variable Scope & Hoisting", "Type Casting & Coercion", "Immutability & Constants"]
      },
      {
        name: "Control Flow & Logic",
        badge: "Anchor Pillar",
        description: "Evaluates conditional branching, Boolean logic expressions, and guard clauses.",
        subtopics: ["Boolean Algebra", "Ternary Expressions", "Conditional Branching", "Switch-Case Pattern Matching", "Guard Clauses"]
      },
      {
        name: "Loops & Iteration Mechanics",
        badge: "Anchor Pillar",
        description: "Evaluates iteration constructs, traversal boundaries, and loop optimization.",
        subtopics: ["While & For Loops", "Iterators & Generators", "Break & Continue Rules", "Nested Loop Efficiency", "Range Traversals"]
      },
      {
        name: "Functions & Modular Code",
        badge: "Anchor Pillar",
        description: "Evaluates functional modularity, parameter passing, recursion, and pure abstractions.",
        subtopics: ["Pass by Value vs Reference", "Return Semantics", "Recursion & Base Cases", "Higher-Order Functions", "Pure Functions & Side Effects"]
      },
      {
        name: "Data Collections & Containers",
        badge: "Anchor Pillar",
        description: "Evaluates data structures like arrays, hash maps, sets, and associative collections.",
        subtopics: ["Linear Lists & Arrays", "Key-Value Hash Maps", "Sets & Deduplication", "Tuple Immutability", "Collection Protocols"]
      },
      {
        name: "Defensive Code & Exceptions",
        badge: "Anchor Pillar",
        description: "Evaluates error handling, defensive guards, and exception propagation.",
        subtopics: ["Exception Catching & Bubbling", "Raising Custom Errors", "Finally Cleanup Blocks", "Input Validation", "Defensive Assertions"]
      }
    ]
  };

  // ==========================================
  // STEP 2: TOPIC SELECTOR FUNCTIONS
  // ==========================================

  function getTopicsForDomain(domain) {
    const concepts = conceptMap[domain] || [];
    const topics = concepts.flatMap(concept => [
      concept.name,
      ...(concept.subtopics || [])
    ]);

    // Remove duplicate topic names
    return [...new Map(
      topics.map(topic => [topic.trim().toLowerCase(), topic.trim()])
    ).values()];
  }

  function renderTopics(domain) {
    if (!topicResults) return;

    // Fixed topics for the domain + any custom topics the student added
    const topics = [...getTopicsForDomain(domain), ...customTopics];
    const searchTerm = topicSearch.value.trim().toLowerCase();

    const filteredTopics = topics.filter(topic =>
      topic.toLowerCase().includes(searchTerm)
    );

    topicResults.innerHTML = "";

    noTopicNotice.hidden = filteredTopics.length > 0;

    filteredTopics.forEach(topic => {
      const isSelected = selectedTopics.some(
        selected => selected.toLowerCase() === topic.toLowerCase()
      );

      const button = document.createElement("button");
      button.type = "button";
      button.className = `topic-option${isSelected ? " selected" : ""}`;
      button.setAttribute("aria-pressed", String(isSelected));

      button.innerHTML = `
        <span class="topic-option-name"></span>
        <span class="topic-option-check">
          <i class="fa-solid fa-check"></i>
        </span>
      `;

      button.querySelector(".topic-option-name").textContent = topic;

      button.addEventListener("click", () => {
        toggleTopic(topic);
        renderTopics(domain);
      });

      topicResults.appendChild(button);
    });

    renderSelectedTopics();
  }

  function toggleTopic(topic) {
    const existingIndex = selectedTopics.findIndex(
      selected => selected.toLowerCase() === topic.toLowerCase()
    );

    if (existingIndex >= 0) {
      selectedTopics.splice(existingIndex, 1);
    } else {
      selectedTopics.push(topic);
    }

    renderSelectedTopics();
  }

  function renderSelectedTopics() {
    if (!selectedTopicsContainer) return;

    topicCount.textContent = `${selectedTopics.length} selected`;

    selectedTopicsContainer.innerHTML = "";

    if (selectedTopics.length === 0) {
      selectedTopicsContainer.innerHTML =
        '<p class="no-selected-topics">No topics selected yet.</p>';
      return;
    }

    selectedTopics.forEach(topic => {
      const chip = document.createElement("span");
      chip.className = "selected-topic-chip";

      const name = document.createElement("span");
      name.textContent = topic;

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.className = "selected-topic-remove";
      removeButton.setAttribute("aria-label", `Remove ${topic}`);
      removeButton.innerHTML = '<i class="fa-solid fa-xmark"></i>';

      removeButton.addEventListener("click", () => {
        selectedTopics = selectedTopics.filter(
          selected => selected.toLowerCase() !== topic.toLowerCase()
        );

        renderTopics(selectedDomain);
      });

      chip.append(name, removeButton);
      selectedTopicsContainer.appendChild(chip);
    });
  }

  function resetTopicSelection() {
    selectedTopics = [];
    customTopics = [];

    if (topicSearch) topicSearch.value = "";
    if (customTopicInput) customTopicInput.value = "";
    if (customTopicMessage) {
      customTopicMessage.textContent = "Can't find your topic? Add it here.";
    }

    renderSelectedTopics();
  }

  // ==========================================
  // TOPIC SELECTION MODAL
  // ==========================================

  function openTopicModal(domain) {
    if (!topicModal) return;

    topicModal.hidden = false;
    topicSection.hidden = false;

    if (topicSearch) topicSearch.value = "";

    const description = $("#topicModalDescription");
    if (description) {
      description.textContent =
        `Select the ${domain} concepts you want to be assessed on, or add your own.`;
    }

    renderTopics(domain);

    if (customTopicMessage) {
      customTopicMessage.textContent = "Can't find your topic? Add it here.";
    }

    document.body.classList.add("topic-modal-open");
  }

  function closeTopicModal() {
    if (!topicModal) return;

    topicModal.hidden = true;
    document.body.classList.remove("topic-modal-open");
  }

  // Close using the X button
  if (closeTopicModalBtn) {
    closeTopicModalBtn.addEventListener("click", closeTopicModal);
  }

  // Close by clicking the backdrop
  if (topicModalBackdrop) {
    topicModalBackdrop.addEventListener("click", closeTopicModal);
  }

  // Close using Cancel
  if (cancelTopicSelectionBtn) {
    cancelTopicSelectionBtn.addEventListener("click", closeTopicModal);
  }

  // Close with the Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && topicModal && !topicModal.hidden) {
      closeTopicModal();
    }
  });

  // Confirm the selected topics
  if (confirmTopicSelectionBtn) {
    confirmTopicSelectionBtn.addEventListener("click", () => {
      if (selectedTopics.length === 0) {
        if (customTopicMessage) {
          customTopicMessage.textContent =
            "Please select at least one topic to continue.";
        }
        return;
      }

      closeTopicModal();
      updateReadiness();
    });
  }

  // Search topics as the user types
  if (topicSearch) {
    topicSearch.addEventListener("input", () => {
      renderTopics(selectedDomain);
    });
  }

  // Add a custom topic
  if (addCustomTopicBtn) {
    addCustomTopicBtn.addEventListener("click", () => {
      const topic = customTopicInput.value.trim();

      if (!topic) {
        customTopicMessage.textContent = "Please enter a topic name.";
        return;
      }

      const alreadyExists = [
        ...getTopicsForDomain(selectedDomain),
        ...customTopics,
        ...selectedTopics
      ].some(existing =>
        existing.toLowerCase() === topic.toLowerCase()
      );

      if (alreadyExists) {
        customTopicMessage.textContent =
          "This topic already exists or is selected.";
        return;
      }

      customTopics.push(topic);
      selectedTopics.push(topic);
      customTopicInput.value = "";
      customTopicMessage.textContent = "Topic added successfully.";

      // Clear the search so the new topic is visible in the list
      if (topicSearch) topicSearch.value = "";

      renderTopics(selectedDomain);
    });
  }

  // Allow Enter to add a custom topic
  if (customTopicInput) {
    customTopicInput.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        addCustomTopicBtn.click();
      }
    });
  }

  /**
   * Domain Selection Handler
   */
  function selectDomain(domain) {
    // Switching to a different domain clears the previous topics
    if (domain !== selectedDomain) resetTopicSelection();

    selectedDomain = domain;
    selectedMode = "domain";

    cardDomain.classList.add("card-selected");
    cardUpload.classList.remove("card-selected");

    domainOptions.forEach(opt => {
      const isSelected = opt.dataset.domain === domain;
      opt.classList.toggle("selected", isSelected);
      opt.setAttribute("aria-checked", String(isSelected));
    });

    selectedDomainName.textContent = domain;
    selectedDomainCard.classList.add("visible");

    if (domain === "Programming Fundamentals") {
      languageSection.hidden = false;
      if (!selectedLanguage) {
        programmingLanguageInput.value = "";
      }
    } else {
      languageSection.hidden = true;
      selectedLanguage = "";
      programmingLanguageInput.value = "";
      languageOptions.forEach(btn => btn.classList.remove("active"));
    }

    updateReadiness();

    // Open the topic selection modal for the selected domain
    openTopicModal(domain);
  }

  changeDomainBtn.addEventListener("click", () => {
    selectedDomain = "";
    selectedDomainCard.classList.remove("visible");
    domainOptions.forEach(opt => {
      opt.classList.remove("selected");
      opt.setAttribute("aria-checked", "false");
    });
    languageSection.hidden = true;
    selectedLanguage = "";
    programmingLanguageInput.value = "";
    languageOptions.forEach(btn => btn.classList.remove("active"));

    closeTopicModal();
    resetTopicSelection();

    cardDomain.classList.remove("card-selected");
    updateReadiness();
    domainSearch.focus();
  });

  domainSearch.addEventListener("input", () => {
    const query = domainSearch.value.trim().toLowerCase();
    clearSearchBtn.classList.toggle("visible", query.length > 0);

    let matchCount = 0;
    domainOptions.forEach(opt => {
      const title = opt.querySelector(".domain-title").textContent.toLowerCase();
      const subtitle = opt.querySelector(".domain-subtitle").textContent.toLowerCase();
      const matches = title.includes(query) || subtitle.includes(query);
      opt.style.display = matches ? "flex" : "none";
      if (matches) matchCount++;
    });

    noDomainNotice.hidden = matchCount > 0;
  });

  clearSearchBtn.addEventListener("click", () => {
    domainSearch.value = "";
    clearSearchBtn.classList.remove("visible");
    domainOptions.forEach(opt => (opt.style.display = "flex"));
    noDomainNotice.hidden = true;
    domainSearch.focus();
  });

  domainOptions.forEach(btn => {
    btn.addEventListener("click", () => selectDomain(btn.dataset.domain));
  });

  languageOptions.forEach(btn => {
    btn.addEventListener("click", () => {
      languageOptions.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      selectedLanguage = btn.dataset.language;
      programmingLanguageInput.value = selectedLanguage;
      updateReadiness();
    });
  });

  function handleFiles(files) {
    const accepted = [];
    const errors = [];

    for (const file of files) {
      const ext = file.name.slice(file.name.lastIndexOf(".")).toLowerCase();

      if (!ALLOWED_EXTENSIONS.includes(ext)) {
        errors.push(`"${file.name}" is not a PDF or TXT.`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        errors.push(`"${file.name}" exceeds 10 MB limit.`);
        continue;
      }

      const duplicate = [...selectedFiles, ...accepted].some(
        f => f.name === file.name && f.size === file.size
      );

      if (!duplicate) {
        accepted.push(file);
      }
    }

    selectedFiles = [...selectedFiles, ...accepted];
    renderUploadedFiles();

    if (errors.length > 0) {
      uploadMessage.innerHTML = `<span style="color: #b84b55;"><i class="fa-solid fa-triangle-exclamation"></i> ${errors.join(" ")}</span>`;
    } else if (selectedFiles.length > 0) {
      uploadMessage.innerHTML = `<span style="color: #3b875a;"><i class="fa-solid fa-check"></i> ${selectedFiles.length} file(s) ready for multi-branch assessment.</span>`;
    } else {
      uploadMessage.textContent = "";
    }

    if (selectedFiles.length > 0) {
      selectedMode = "upload";
      cardUpload.classList.add("card-selected");
      if (!selectedDomain) cardDomain.classList.remove("card-selected");
    }

    updateReadiness();
  }

  function renderUploadedFiles() {
    uploadedFilesContainer.innerHTML = "";

    selectedFiles.forEach((file, index) => {
      const isPdf = file.name.toLowerCase().endsWith(".pdf");
      const sizeFormatted = (file.size / (1024 * 1024)).toFixed(2) > 0.1
        ? `${(file.size / (1024 * 1024)).toFixed(2)} MB`
        : `${(file.size / 1024).toFixed(1)} KB`;

      const card = document.createElement("div");
      card.className = "uploaded-file";
      card.innerHTML = `
        <div class="file-type-icon ${isPdf ? 'pdf-type' : ''}">
          <i class="fa-solid ${isPdf ? 'fa-file-pdf' : 'fa-file-lines'}"></i>
        </div>
        <div class="file-details">
          <span class="file-name" title="${file.name}">${file.name}</span>
          <div class="file-meta-row">
            <span class="file-size">${sizeFormatted}</span>
            <span class="file-ready-tag">● Ready</span>
          </div>
        </div>
        <button type="button" class="remove-file" aria-label="Remove ${file.name}">
          <i class="fa-solid fa-xmark"></i>
        </button>
      `;

      card.querySelector(".remove-file").addEventListener("click", () => {
        selectedFiles.splice(index, 1);
        renderUploadedFiles();
        if (selectedFiles.length === 0) {
          cardUpload.classList.remove("card-selected");
          uploadMessage.textContent = "";
        }
        updateReadiness();
      });

      uploadedFilesContainer.appendChild(card);
    });
  }

  materialUpload.addEventListener("change", () => {
    handleFiles([...materialUpload.files]);
    materialUpload.value = "";
  });

  uploadArea.addEventListener("dragover", (e) => {
    e.preventDefault();
    uploadArea.classList.add("drag-over");
  });

  uploadArea.addEventListener("dragleave", () => {
    uploadArea.classList.remove("drag-over");
  });

  uploadArea.addEventListener("drop", (e) => {
    e.preventDefault();
    uploadArea.classList.remove("drag-over");
    if (e.dataTransfer && e.dataTransfer.files) {
      handleFiles([...e.dataTransfer.files]);
    }
  });

  function updateReadiness() {
    const hasDomain = Boolean(selectedDomain);
    const hasFiles = selectedFiles.length > 0;
    const isLangNeeded = selectedDomain === "Programming Fundamentals";
    const hasLang = isLangNeeded ? Boolean(selectedLanguage) : true;

    if (!hasDomain && !hasFiles) {
      generateButton.disabled = true;
      inputMessage.innerHTML = `Choose a domain or upload materials to unlock your assessment.`;
      actionStatus.style.borderColor = "#ebdff5";
      return;
    }

    if (hasDomain && isLangNeeded && !hasLang) {
      generateButton.disabled = true;
      inputMessage.innerHTML = `<span style="color: #a84752;"><strong>Language required:</strong> Please select Python, C, C++, or Java.</span>`;
      actionStatus.style.borderColor = "#f5d3d3";
      return;
    }

    // A domain needs at least one chosen topic before continuing
    if (hasDomain && selectedTopics.length === 0) {
      generateButton.disabled = true;
      inputMessage.innerHTML = `<strong>${selectedDomain}</strong> selected. Click it again to choose your topics.`;
      actionStatus.style.borderColor = "#ebdff5";
      return;
    }

    generateButton.disabled = false;
    actionStatus.style.borderColor = "#d0e8d6";

    const label = hasDomain
      ? `${selectedDomain} · ${selectedTopics.length} topic(s)`
      : `${selectedFiles.length} Uploaded Material(s)`;
    inputMessage.innerHTML = `Ready to begin: <strong>${label}</strong>`;
  }

  generateButton.addEventListener("click", () => {
    const isLangNeeded = selectedDomain === "Programming Fundamentals";

    summaryDomain.textContent = selectedDomain || `${selectedFiles.length} Custom Study Notes`;

    if (isLangNeeded && selectedLanguage) {
      summaryLangRow.hidden = false;
      summaryLanguage.textContent = selectedLanguage;
    } else {
      summaryLangRow.hidden = true;
    }

    confirmationModal.hidden = false;
  });

  function closeModal() {
    confirmationModal.hidden = true;
  }

  if (modalBackdrop) modalBackdrop.addEventListener("click", closeModal);
  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (cancelAssessmentBtn) cancelAssessmentBtn.addEventListener("click", closeModal);

   // ==========================================
  // GENERATE QUESTIONS, THEN OPEN THE QUIZ
  // ==========================================

  const API_URL = "http://127.0.0.1:8000";

  const generatingOverlay = $("#generatingOverlay");
  const generatingCard = $("#generatingCard");
  const generatingStatus = $("#generatingStatus");
  const generatingError = $("#generatingError");
  const generatingErrorText = $("#generatingErrorText");
  const generatingClose = $("#generatingClose");
  const generatingRetry = $("#generatingRetry");

  const loadingMessages = [
    "Analyzing your selected topics...",
    "Crafting questions for each topic...",
    "Preparing answer options...",
    "Checking everything is ready...",
    "Almost there..."
  ];

  let messageTimer = null;
  let pendingSetup = null;

  function showGenerating() {
    confirmationModal.hidden = true;
    generatingCard.classList.remove("has-error");
    generatingError.hidden = true;
    generatingOverlay.hidden = false;
    document.body.classList.add("topic-modal-open");

    let index = 0;
    generatingStatus.textContent = loadingMessages[0];

    clearInterval(messageTimer);
    messageTimer = setInterval(() => {
      index = Math.min(index + 1, loadingMessages.length - 1);
      generatingStatus.textContent = loadingMessages[index];
    }, 4000);
  }

  function hideGenerating() {
    clearInterval(messageTimer);
    generatingOverlay.hidden = true;
    document.body.classList.remove("topic-modal-open");
  }

  function showGeneratingError(message) {
    clearInterval(messageTimer);
    generatingErrorText.textContent = message;
    generatingCard.classList.add("has-error");
    generatingError.hidden = false;
  }

  function goToQuiz() {
    window.location.href = "quiz.html";
  }

  async function generateQuestionsAndStart(setup) {
    showGenerating();

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);

    try {
      const response = await fetch(`${API_URL}/generate-questions`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          domain: setup.domain,
          language: setup.language,
          topics: setup.concepts,
          num_questions: setup.questions,
          difficulty: setup.difficulty
        }),
        signal: controller.signal
      });

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map(item => item.msg).join(", ")
          : data.detail;

        throw new Error(detail || "Unable to generate questions.");
      }

      if (!Array.isArray(data.questions) || data.questions.length === 0) {
        throw new Error("No questions were returned. Please try again.");
      }

      // The quiz page picks these up, so it opens with the questions ready
      sessionStorage.setItem(
        "adaptlyGeneratedQuestions",
        JSON.stringify({
          stamp: setup.timestamp,
          questions: data.questions
        })
      );

      clearTimeout(timeout);
      clearInterval(messageTimer);
      generatingStatus.textContent = "Your assessment is ready!";

      setTimeout(goToQuiz, 300);

    } catch (error) {
      clearTimeout(timeout);
      console.error("Question generation failed:", error);

      if (error.name === "AbortError") {
        showGeneratingError("This is taking longer than expected. Please try again.");
      } else if (error instanceof TypeError) {
        showGeneratingError("Could not reach the server. Make sure the backend is running.");
      } else {
        showGeneratingError(error.message);
      }
    }
  }

  startAssessmentBtn.addEventListener("click", () => {
    const setup = {
      mode: selectedDomain ? "domain" : "upload",
      domain: selectedDomain || "Custom Document Assessment",
      language: selectedLanguage || null,
      questions: selectedQuestions,
      difficulty: selectedDifficulty,
      concepts: selectedDomain
        ? selectedTopics
        : ["Core Concepts", "Analysis", "Application"],
      timestamp: new Date().toISOString()
    };

    try {
      sessionStorage.setItem("adaptlyAssessmentSetup", JSON.stringify(setup));
      sessionStorage.removeItem("adaptlyGeneratedQuestions");
    } catch (e) {
      console.error("Error saving assessment setup", e);
    }

    // Uploaded materials are not generated by the backend yet
    if (!selectedDomain) {
      goToQuiz();
      return;
    }

    pendingSetup = setup;
    generateQuestionsAndStart(setup);
  });

  if (generatingRetry) {
    generatingRetry.addEventListener("click", () => {
      if (pendingSetup) generateQuestionsAndStart(pendingSetup);
    });
  }

  if (generatingClose) {
    generatingClose.addEventListener("click", hideGenerating);
  }
  updateReadiness();
});
