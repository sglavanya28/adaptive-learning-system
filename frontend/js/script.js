/* =========================================
   ADAPTLY — MAIN JAVASCRIPT
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {
  /* -----------------------------------------
     1. MOBILE NAVIGATION
     ----------------------------------------- */

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
    navLinks.classList.remove("open");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute("aria-expanded", String(!isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
      );

      navLinks.classList.toggle("open", !isOpen);
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    document.addEventListener("click", (event) => {
      const clickedInsideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        closeMenu();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 640) {
        closeMenu();
      }
    });
  }

  /* -----------------------------------------
     2. AI LEARNING ORBIT
     ----------------------------------------- */

  const orbitStage = document.getElementById("orbitStage");

  if (orbitStage) {
    const orbitNodes = [
      ...orbitStage.querySelectorAll(".orbit-node")
    ];

    const orbitNumber = document.getElementById("orbitNumber");
    const orbitSymbol = document.getElementById("orbitSymbol");
    const orbitKicker = document.getElementById("orbitKicker");
    const orbitTitle = document.getElementById("orbitTitle");
    const orbitDescription =
      document.getElementById("orbitDescription");
    const orbitNote = document.getElementById("orbitNote");
    const orbitNext = document.getElementById("orbitNext");

    const conceptOrder = [
      "functions",
      "arrays",
      "loops",
      "trees",
      "recursion"
    ];

    const conceptData = {
      functions: {
        symbol: "ƒ",
        kicker: "BUILDING BLOCK",
        title: "Functions",
        description:
          "Functions help you organise reusable instructions. Understanding them makes it easier to build larger programs.",
        note:
          "Functions can work with arrays, loops and other concepts. Strengthening this foundation supports your next learning step."
      },

      arrays: {
        symbol: "[ ]",
        kicker: "DATA FOUNDATION",
        title: "Arrays",
        description:
          "Arrays store multiple values together. They help you organise and access data efficiently.",
        note:
          "Arrays are often used with loops and functions. Learn how to store and access data before moving to more complex structures."
      },

      loops: {
        symbol: "↻",
        kicker: "REPEATED LOGIC",
        title: "Loops",
        description:
          "Loops repeat instructions without requiring you to write the same code again and again.",
        note:
          "Loops are commonly used to process array elements. Strengthening your understanding of arrays can make loop-based problems easier."
      },

      trees: {
        symbol: "⌘",
        kicker: "DATA STRUCTURE",
        title: "Trees",
        description:
          "Trees organise information in a hierarchy of connected nodes, such as parent and child elements.",
        note:
          "Understanding functions and basic data structures can help you approach tree problems with more confidence."
      },

      recursion: {
        symbol: "∞",
        kicker: "ADVANCED CONCEPT",
        title: "Recursion",
        description:
          "Recursion happens when a function calls itself to solve a problem in smaller steps.",
        note:
          "Recursion is useful for solving tree problems. Practise functions and base cases before tackling more complex examples."
      }
    };

    function selectConcept(conceptKey) {
      const concept = conceptData[conceptKey];

      if (!concept) return;

      orbitNodes.forEach((node) => {
        const isSelected =
          node.dataset.concept === conceptKey;

        node.classList.toggle("active", isSelected);
        node.setAttribute(
          "aria-pressed",
          String(isSelected)
        );
      });

      const conceptIndex = conceptOrder.indexOf(conceptKey);

      if (orbitNumber) {
        orbitNumber.textContent =
          `${String(conceptIndex + 1).padStart(2, "0")} / ` +
          `${String(conceptOrder.length).padStart(2, "0")}`;
      }

      if (orbitSymbol) orbitSymbol.textContent = concept.symbol;
      if (orbitKicker) orbitKicker.textContent = concept.kicker;
      if (orbitTitle) orbitTitle.textContent = concept.title;

      if (orbitDescription) {
        orbitDescription.textContent = concept.description;
      }

      if (orbitNote) {
        orbitNote.textContent = concept.note;
      }
    }

    orbitNodes.forEach((node) => {
      node.addEventListener("click", () => {
        selectConcept(node.dataset.concept);
      });
    });

    if (orbitNext) {
      orbitNext.addEventListener("click", () => {
        const activeNode = orbitNodes.find((node) =>
          node.classList.contains("active")
        );

        const currentKey =
          activeNode?.dataset.concept || conceptOrder[0];

        const currentIndex = conceptOrder.indexOf(currentKey);

        const nextIndex =
          (currentIndex + 1) % conceptOrder.length;

        selectConcept(conceptOrder[nextIndex]);
      });
    }

    selectConcept("functions");
  }

  /* -----------------------------------------
     3. LEARNING INPUT TABS
     ----------------------------------------- */

  const learningForm = document.getElementById("learningForm");
  const domainTab = document.getElementById("domainTab");
  const uploadTab = document.getElementById("uploadTab");
  const domainPanel = document.getElementById("domainPanel");
  const uploadPanel = document.getElementById("uploadPanel");
  const domainSelect = document.getElementById("domainSelect");
  const materialInput = document.getElementById("materialInput");
  const fileStatus = document.getElementById("fileStatus");
  const formMessage = document.getElementById("formMessage");

  let currentMode = "domain";
  let selectedFile = null;

  function showFormMessage(message, type = "") {
    if (!formMessage) return;

    formMessage.textContent = message;
    formMessage.classList.remove("error", "success");

    if (type) {
      formMessage.classList.add(type);
    }
  }

  function setInputMode(mode) {
    currentMode = mode;

    const isDomainMode = mode === "domain";

    if (domainTab) {
      domainTab.classList.toggle("active", isDomainMode);
      domainTab.setAttribute(
        "aria-selected",
        String(isDomainMode)
      );
    }

    if (uploadTab) {
      uploadTab.classList.toggle("active", !isDomainMode);
      uploadTab.setAttribute(
        "aria-selected",
        String(!isDomainMode)
      );
    }

    if (domainPanel) {
      domainPanel.hidden = !isDomainMode;
    }

    if (uploadPanel) {
      uploadPanel.hidden = isDomainMode;
    }

    showFormMessage("");
  }

  if (domainTab) {
    domainTab.addEventListener("click", () => {
      setInputMode("domain");
    });
  }

  if (uploadTab) {
    uploadTab.addEventListener("click", () => {
      setInputMode("upload");
    });
  }

  /* -----------------------------------------
     4. FILE SELECTION AND VALIDATION
     ----------------------------------------- */

  const maxFileSize = 10 * 1024 * 1024;

  if (materialInput) {
    materialInput.addEventListener("change", () => {
      const file = materialInput.files?.[0];

      selectedFile = null;

      if (!file) {
        if (fileStatus) {
          fileStatus.textContent = "No file selected";
        }

        showFormMessage("");
        return;
      }

      const extension = file.name
        .split(".")
        .pop()
        .toLowerCase();

      const allowedExtensions = ["pdf", "txt"];

      if (!allowedExtensions.includes(extension)) {
        materialInput.value = "";

        if (fileStatus) {
          fileStatus.textContent = "No file selected";
        }

        showFormMessage(
          "Please choose a PDF or TXT file.",
          "error"
        );
        return;
      }

      if (file.size > maxFileSize) {
        materialInput.value = "";

        if (fileStatus) {
          fileStatus.textContent = "No file selected";
        }

        showFormMessage(
          "Your file must be 10 MB or smaller.",
          "error"
        );
        return;
      }

      selectedFile = file;

      if (fileStatus) {
        fileStatus.textContent =
          `${file.name} (${formatFileSize(file.size)})`;
      }

      showFormMessage(
        "File selected. It has not been uploaded or analysed.",
        "success"
      );
    });
  }

  function formatFileSize(bytes) {
    if (bytes < 1024) {
      return `${bytes} B`;
    }

    if (bytes < 1024 * 1024) {
      return `${(bytes / 1024).toFixed(1)} KB`;
    }

    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }

  /* -----------------------------------------
     5. LEARNING FORM PROTOTYPE
     ----------------------------------------- */

  if (learningForm) {
    learningForm.addEventListener("submit", (event) => {
      event.preventDefault();

      if (currentMode === "domain") {
        const selectedDomain = domainSelect?.value;

        if (!selectedDomain) {
          showFormMessage(
            "Please select a learning domain first.",
            "error"
          );

          domainSelect?.focus();
          return;
        }

        const selectedLabel =
          domainSelect.options[domainSelect.selectedIndex].text;

        showFormMessage(
          `Your selected domain is "${selectedLabel}". ` +
          "The assessment and personalised learning path will be available after the backend is connected.",
          "success"
        );

        return;
      }

      if (!selectedFile) {
        showFormMessage(
          "Please choose a valid PDF or TXT file first.",
          "error"
        );

        materialInput?.focus();
        return;
      }

      showFormMessage(
        `"${selectedFile.name}" is selected. ` +
        "File upload, concept extraction, and assessment generation need to be connected to the backend.",
        "success"
      );
    });
  }

  /* -----------------------------------------
     6. FOOTER YEAR
     ----------------------------------------- */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }

  
});
