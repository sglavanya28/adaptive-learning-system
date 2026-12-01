document.addEventListener("DOMContentLoaded", () => {
  // ==========================================
  // ELEMENTS
  // ==========================================

  const quizDomain = document.getElementById("quizDomain");
  const questionCount = document.getElementById("questionCount");
  const sidebarTotal = document.getElementById("sidebarTotal");

  const quizMessage = document.getElementById("quizMessage");
  const quizForm = document.getElementById("quizForm");
  const questionsContainer = document.getElementById("questionsContainer");
  const questionNavPills = document.getElementById("questionNavPills");

  const currentQuestionNumber = document.getElementById("currentQuestionNumber");
  const progressLabel = document.getElementById("progressLabel");
  const quizProgressBar = document.getElementById("quizProgressBar");
  const sidebarProgressBar = document.getElementById("sidebarProgressBar");
  const sidebarProgressText = document.getElementById("sidebarProgressText");

  const answeredCount = document.getElementById("answeredCount");
  const unansweredCount = document.getElementById("unansweredCount");
  const reviewCount = document.getElementById("reviewCount");

  const previousQuestion = document.getElementById("previousQuestion");
  const nextQuestion = document.getElementById("nextQuestion");
  const clearResponse = document.getElementById("clearResponse");
  const markReview = document.getElementById("markReview");

  const headerSubmit = document.getElementById("headerSubmit");
  const confirmationModal = document.getElementById("confirmationModal");
  const cancelAssessment = document.getElementById("cancelAssessment");
  const startAssessment = document.getElementById("startAssessment");

  const modalAnswered = document.getElementById("modalAnswered");
  const modalUnanswered = document.getElementById("modalUnanswered");
  const modalReview = document.getElementById("modalReview");
  const modalWarning = document.getElementById("modalWarning");

  const examTimer = document.getElementById("examTimer");
  const timerBox = document.getElementById("timerBox");
  const toastMessage = document.getElementById("toastMessage");

  const resultsSection = document.getElementById("resultsSection");
  const resultsTitle = document.getElementById("resultsTitle");
  const resultsDescription = document.getElementById("resultsDescription");
  const scoreValue = document.getElementById("scoreValue");
  const scorePercentPill = document.getElementById("scorePercentPill");
  const scoreProgressBar = document.getElementById("scoreProgressBar");
  const conceptResults = document.getElementById("conceptResults");
  const conceptsEvaluatedCount = document.getElementById("conceptsEvaluatedCount");
  const validateGaps = document.getElementById("validateGaps");
  const targetedMessage = document.getElementById("targetedMessage");

  // ==========================================
  // CONFIGURATION
  // ==========================================

  // Address of your FastAPI backend
  const API_URL = "http://127.0.0.1:8000";

  let setup = {};

  try {
    setup = JSON.parse(
      sessionStorage.getItem("adaptlyAssessmentSetup") || "{}"
    );
  } catch (error) {
    console.warn("Could not read Adaptly assessment setup.", error);
  }

  const domainTitle =
    sessionStorage.getItem("adaptly_domain_title") ||
    setup.domain ||
    "Data Structures and Algorithms";

  const sourceType = setup.mode ||
    sessionStorage.getItem("adaptly_source_type") ||
    "domain";

  const uploadedFilename =
    sessionStorage.getItem("adaptly_uploaded_filename") || "";

  // Topics the student confirmed on the assessment page
  const configuredConcepts = Array.isArray(setup.concepts)
    ? setup.concepts
    : [];

  const selectedLanguage = setup.language || "";

  console.log("Assessment setup read by quiz page:", setup);

  // ==========================================
  // SAMPLE QUESTIONS
  // Only used for uploaded-material assessments,
  // which the backend does not generate yet.
  // ==========================================

  const fallbackQuestions = [
    {
      id: 1,
      concept: "Arrays",
      difficulty: "Easy",
      question: "Which of the following best describes an array?",
      options: [
        { letter: "A", text: "A collection of elements stored under one variable name" },
        { letter: "B", text: "A function that calls itself" },
        { letter: "C", text: "A structure that stores only one value" },
        { letter: "D", text: "A loop that runs forever" }
      ],
      correctAnswer: "A"
    },
    {
      id: 2,
      concept: "Loops",
      difficulty: "Easy",
      question: "Which loop is commonly used when the number of iterations is known in advance?",
      options: [
        { letter: "A", text: "if statement" },
        { letter: "B", text: "for loop" },
        { letter: "C", text: "switch statement" },
        { letter: "D", text: "return statement" }
      ],
      correctAnswer: "B"
    },
    {
      id: 3,
      concept: "Recursion",
      difficulty: "Medium",
      question: "What is essential for a recursive function to stop calling itself?",
      options: [
        { letter: "A", text: "An infinite loop" },
        { letter: "B", text: "A global variable in every case" },
        { letter: "C", text: "A base case" },
        { letter: "D", text: "A second function in every case" }
      ],
      correctAnswer: "C"
    },
    {
      id: 4,
      concept: "Trees",
      difficulty: "Medium",
      question: "In a tree data structure, what is the topmost node called?",
      options: [
        { letter: "A", text: "Leaf" },
        { letter: "B", text: "Edge" },
        { letter: "C", text: "Child" },
        { letter: "D", text: "Root" }
      ],
      correctAnswer: "D"
    },
    {
      id: 5,
      concept: "Sorting",
      difficulty: "Medium",
      question: "What is the primary purpose of a sorting algorithm?",
      options: [
        { letter: "A", text: "To arrange elements in a specified order" },
        { letter: "B", text: "To delete every duplicate element" },
        { letter: "C", text: "To find the memory address of an element" },
        { letter: "D", text: "To convert every value into a string" }
      ],
      correctAnswer: "A"
    }
  ];

  // ==========================================
  // STATE
  // ==========================================

  let questions = [];
  let currentIndex = 0;

  // Maps question ID to the selected option letter.
  const userAnswers = {};

  // Contains IDs of questions marked for review.
  const reviewQuestions = new Set();

  let submitted = false;
  let timerInterval = null;
  let remainingSeconds = 15 * 60;
  let toastTimeout = null;

  // ==========================================
  // HELPERS
  // ==========================================

  function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (character) => {
      const entities = {
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
      };

      return entities[character];
    });
  }

  function padNumber(number) {
    return String(number).padStart(2, "0");
  }

  function getAnsweredTotal() {
    return questions.filter(
      (question) => userAnswers[question.id] !== undefined
    ).length;
  }

  function getUnansweredTotal() {
    return questions.length - getAnsweredTotal();
  }

  function getReviewTotal() {
    return reviewQuestions.size;
  }

  function showToast(message) {
    toastMessage.textContent = message;
    toastMessage.classList.add("is-visible");

    clearTimeout(toastTimeout);

    toastTimeout = setTimeout(() => {
      toastMessage.classList.remove("is-visible");
    }, 2500);
  }

  function updateDomainHeading() {
    quizDomain.textContent =
      sourceType === "upload" && uploadedFilename
        ? uploadedFilename
        : selectedLanguage
          ? `${domainTitle} · ${selectedLanguage}`
          : domainTitle;
  }

  // ==========================================
  // NORMALIZE QUESTION DATA
  // Accepts options as a list of strings, a list of
  // {letter, text} objects, or an {A: "...", B: "..."} object.
  // ==========================================

  function normalizeQuestions(questionList) {
    return questionList.map((question, index) => {
      let rawOptions = question.options;

      if (rawOptions && !Array.isArray(rawOptions) && typeof rawOptions === "object") {
        rawOptions = Object.entries(rawOptions).map(([letter, text]) => ({
          letter,
          text
        }));
      }

      if (!Array.isArray(rawOptions)) rawOptions = [];

      const options = rawOptions.map((option, optionIndex) => {
        if (typeof option === "string") {
          return {
            letter: String.fromCharCode(65 + optionIndex),
            text: option
          };
        }

        return {
          letter: String(
            option.letter ||
            option.label ||
            String.fromCharCode(65 + optionIndex)
          ).replace(/[.)]$/, ""),
          text: String(option.text ?? option.value ?? "")
        };
      });

      const correctAnswer = String(
        question.correctAnswer ??
        question.correct_answer ??
        question.answer ??
        ""
      ).replace(/[.)]$/, "").toUpperCase();

      return {
        id: question.id ?? index + 1,
        concept: question.concept || question.concept_tag || "General",
        difficulty: question.difficulty || "Medium",
        question: question.question || question.question_text || "",
        options,
        correctAnswer
      };
    });
  }

  // ==========================================
  // RENDER QUESTION PALETTE
  // ==========================================

  function renderQuestionPalette() {
    questionNavPills.innerHTML = questions.map((question, index) => {
      const answered = userAnswers[question.id] !== undefined;
      const review = reviewQuestions.has(question.id);
      const current = index === currentIndex;

      const classes = [
        "palette-button",
        answered ? "is-answered" : "",
        review ? "is-review" : "",
        current ? "is-current" : ""
      ].filter(Boolean).join(" ");

      let stateText = "Not answered";

      if (answered) stateText = "Answered";
      if (review) stateText += ", marked for review";
      if (current) stateText += ", current question";

      return `
        <button
          type="button"
          class="${classes}"
          data-question-index="${index}"
          aria-label="Question ${index + 1}: ${stateText}"
          aria-current="${current ? "step" : "false"}"
        >${index + 1}</button>
      `;
    }).join("");
  }

  // ==========================================
  // RENDER CURRENT QUESTION
  // ==========================================

  function renderCurrentQuestion() {
    if (!questions.length || submitted) return;

    const question = questions[currentIndex];
    const selectedAnswer = userAnswers[question.id];
    const isMarkedForReview = reviewQuestions.has(question.id);

    const difficulty = String(question.difficulty).toLowerCase();
    const difficultyClass = ["easy", "medium", "hard"].includes(difficulty)
      ? `difficulty-${difficulty}`
      : "";

    questionsContainer.innerHTML = `
      <article class="question-card" aria-labelledby="questionText">
        <div class="question-card-top">
          <div class="question-label">
            <span class="question-label-number">${padNumber(currentIndex + 1)}</span>
            <span>Question ${currentIndex + 1}</span>
          </div>

          <div class="question-tags">
            <span class="question-tag">${escapeHTML(question.concept)}</span>
            <span class="question-tag ${difficultyClass}">
              ${escapeHTML(question.difficulty)} difficulty
            </span>
          </div>
        </div>

        <h2 class="question-text" id="questionText">
          ${escapeHTML(question.question)}
        </h2>

        <p class="option-instruction">Select one correct answer.</p>

        <div class="options-list">
          ${question.options.map((option, optionIndex) => {
            const checked = selectedAnswer === option.letter;

            return `
              <label class="option-label ${checked ? "selected" : ""}">
                <input
                  type="radio"
                  name="question-${question.id}"
                  value="${escapeHTML(option.letter)}"
                  ${checked ? "checked" : ""}
                  aria-label="Option ${escapeHTML(option.letter)}"
                >

                <span class="option-letter">${escapeHTML(option.letter || String.fromCharCode(65 + optionIndex))}</span>
                <span class="option-content">${escapeHTML(option.text)}</span>
                <i class="fa-solid fa-circle-check option-check" aria-hidden="true"></i>
              </label>
            `;
          }).join("")}
        </div>
      </article>
    `;

    currentQuestionNumber.textContent = padNumber(currentIndex + 1);

    progressLabel.textContent =
      `Question ${currentIndex + 1} of ${questions.length}`;

    const questionProgress = ((currentIndex + 1) / questions.length) * 100;
    quizProgressBar.style.width = `${questionProgress}%`;

    previousQuestion.disabled = currentIndex === 0;

    nextQuestion.innerHTML = currentIndex === questions.length - 1
      ? 'Review answers <i class="fa-solid fa-arrow-right"></i>'
      : 'Next question <i class="fa-solid fa-arrow-right"></i>';

    markReview.classList.toggle("is-active", isMarkedForReview);

    markReview.innerHTML = isMarkedForReview
      ? '<i class="fa-solid fa-bookmark"></i> Remove review mark'
      : '<i class="fa-regular fa-bookmark"></i> Mark for review';

    renderQuestionPalette();
    updateStatistics();
  }

  // ==========================================
  // LIVE ANSWER SELECTION
  // ==========================================

  questionsContainer.addEventListener("change", (event) => {
    const input = event.target;

    if (
      submitted ||
      !input.matches('input[type="radio"]')
    ) {
      return;
    }

    const question = questions[currentIndex];

    if (!question) return;

    userAnswers[question.id] = input.value;

    renderCurrentQuestion();
  });

  // ==========================================
  // NAVIGATION
  // ==========================================

  questionNavPills.addEventListener("click", (event) => {
    const button = event.target.closest("[data-question-index]");

    if (!button || submitted) return;

    const index = Number(button.dataset.questionIndex);

    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= questions.length
    ) {
      return;
    }

    currentIndex = index;
    renderCurrentQuestion();
  });

  previousQuestion.addEventListener("click", () => {
    if (submitted || currentIndex <= 0) return;

    currentIndex--;
    renderCurrentQuestion();
  });

  nextQuestion.addEventListener("click", () => {
    if (submitted) return;

    if (currentIndex < questions.length - 1) {
      currentIndex++;
      renderCurrentQuestion();
      return;
    }

    openSubmissionModal();
  });

  // ==========================================
  // CLEAR RESPONSE
  // ==========================================

  clearResponse.addEventListener("click", () => {
    if (submitted) return;

    const question = questions[currentIndex];

    if (!question) return;

    if (userAnswers[question.id] === undefined) {
      showToast("There is no response to clear.");
      return;
    }

    delete userAnswers[question.id];

    renderCurrentQuestion();
    showToast("Your response has been cleared.");
  });

  // ==========================================
  // MARK FOR REVIEW
  // ==========================================

  markReview.addEventListener("click", () => {
    if (submitted) return;

    const question = questions[currentIndex];

    if (!question) return;

    if (reviewQuestions.has(question.id)) {
      reviewQuestions.delete(question.id);
      showToast("Review mark removed.");
    } else {
      reviewQuestions.add(question.id);
      showToast("Question marked for review.");
    }

    renderCurrentQuestion();
  });

  // ==========================================
  // STATISTICS
  // ==========================================

  function updateStatistics() {
    const answered = getAnsweredTotal();
    const unanswered = getUnansweredTotal();
    const review = getReviewTotal();
    const percentage = questions.length
      ? Math.round((answered / questions.length) * 100)
      : 0;

    answeredCount.textContent = answered;
    unansweredCount.textContent = unanswered;
    reviewCount.textContent = review;

    // These two elements are optional in quiz.html
    if (sidebarProgressText) sidebarProgressText.textContent = `${percentage}%`;
    if (sidebarProgressBar) sidebarProgressBar.style.width = `${percentage}%`;

    questionCount.textContent = padNumber(questions.length);
    sidebarTotal.textContent = padNumber(questions.length);
  }

  // ==========================================
  // SUBMISSION MODAL
  // ==========================================

  function openSubmissionModal() {
    if (submitted) return;

    const answered = getAnsweredTotal();
    const unanswered = getUnansweredTotal();
    const review = getReviewTotal();

    modalAnswered.textContent = answered;
    modalUnanswered.textContent = unanswered;
    modalReview.textContent = review;

    if (unanswered > 0) {
      modalWarning.textContent =
        `You still have ${unanswered} unanswered question${unanswered === 1 ? "" : "s"}. You can return to the test or submit now.`;
    } else if (review > 0) {
      modalWarning.textContent =
        `You have marked ${review} question${review === 1 ? "" : "s"} for review. Check them before submitting if needed.`;
    } else {
      modalWarning.textContent =
        "All questions have been answered. Are you ready to submit?";
    }

    confirmationModal.hidden = false;
    cancelAssessment.focus();
  }

  function closeSubmissionModal() {
    confirmationModal.hidden = true;
    headerSubmit.focus();
  }

  headerSubmit.addEventListener("click", openSubmissionModal);
  cancelAssessment.addEventListener("click", closeSubmissionModal);

  confirmationModal.addEventListener("click", (event) => {
    if (event.target === confirmationModal) {
      closeSubmissionModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      !confirmationModal.hidden &&
      !submitted
    ) {
      closeSubmissionModal();
    }
  });

  // ==========================================
  // SCORE AND CONCEPT ANALYSIS
  // ==========================================

  function calculateResults() {
    let correct = 0;
    const conceptMap = {};

    questions.forEach((question) => {
      const concept = question.concept || "General";

      if (!conceptMap[concept]) {
        conceptMap[concept] = {
          correct: 0,
          total: 0,
          unanswered: 0
        };
      }

      conceptMap[concept].total++;

      const selectedAnswer = userAnswers[question.id];

      if (selectedAnswer === undefined) {
        conceptMap[concept].unanswered++;
      } else if (
        question.correctAnswer &&
        selectedAnswer.toUpperCase() === question.correctAnswer.toUpperCase()
      ) {
        correct++;
        conceptMap[concept].correct++;
      }
    });

    const percentage = questions.length
      ? Math.round((correct / questions.length) * 100)
      : 0;

    return {
      correct,
      percentage,
      conceptMap
    };
  }

  function getConceptStatus(result) {
    // An unanswered question is not evidence of a confirmed gap.
    if (result.correct === 0 && result.unanswered === result.total) {
      return {
        label: "Not enough evidence",
        className: "status-untested",
        description: "No response was recorded for this concept."
      };
    }

    const accuracy = result.total
      ? result.correct / result.total
      : 0;

    if (accuracy >= 0.8) {
      return {
        label: "Promising result",
        className: "status-solid",
        description: "Your responses suggest a good starting understanding. More questions can confirm this."
      };
    }

    if (accuracy >= 0.5) {
      return {
        label: "Needs validation",
        className: "status-partial",
        description: "Your responses are mixed. A few more questions can clarify your understanding."
      };
    }

    return {
      label: "Potential gap",
      className: "status-gap",
      description: "Your responses suggest this concept may need further assessment. This is not a confirmed weakness."
    };
  }

  function renderConceptResults(conceptMap) {
    const entries = Object.entries(conceptMap);

    conceptsEvaluatedCount.textContent = entries.length;

    conceptResults.innerHTML = entries.map(([concept, result]) => {
      const status = getConceptStatus(result);
      const unansweredNote = result.unanswered > 0
        ? ` · ${result.unanswered} unanswered`
        : "";

      return `
        <article class="concept-result">
          <div class="concept-result-top">
            <h4>${escapeHTML(concept)}</h4>
            <span class="concept-status ${status.className}">
              ${escapeHTML(status.label)}
            </span>
          </div>
          <p>
            ${result.correct} of ${result.total} correct${unansweredNote}.
            ${escapeHTML(status.description)}
          </p>
        </article>
      `;
    }).join("");
  }

  function saveResults(results) {
    try {
      sessionStorage.setItem("adaptly_last_score", String(results.correct));
      sessionStorage.setItem("adaptly_total_questions", String(questions.length));
      sessionStorage.setItem("adaptly_diagnostic_complete", "true");

      sessionStorage.setItem(
        "adaptly_diagnostic_results",
        JSON.stringify({
          domain: domainTitle,
          score: results.correct,
          total: questions.length,
          percentage: results.percentage,
          concepts: results.conceptMap,
          questions: questions.map((question) => ({
            id: question.id,
            concept: question.concept,
            difficulty: question.difficulty,
            selectedAnswer: userAnswers[question.id] ?? null,
            correctAnswer: question.correctAnswer || null,
            markedForReview: reviewQuestions.has(question.id)
          }))
        })
      );
      if (typeof AdaptlyUser !== "undefined") {
        const conceptBreakdown = Object.entries(results.conceptMap).map(([name, res]) => ({
          name,
          correct: res.correct,
          total: res.total,
          pct: res.total ? Math.round((res.correct / res.total) * 100) : 0
        }));

        AdaptlyUser.saveAssessmentResult({
          topic: domainTitle,
          score: results.correct,
          total: questions.length,
          pct: results.percentage,
          conceptBreakdown,
          timestamp: new Date().toISOString()
        });

        const elapsedSeconds = Math.max(60, (15 * 60) - (typeof remainingSeconds === "number" ? remainingSeconds : 0));
        const minutesSpent = Math.max(1, Math.round(elapsedSeconds / 60));
        AdaptlyUser.addStudyMinutes(minutesSpent);
      }
    } catch (error) {
      console.warn("Could not save assessment results.", error);
    }
  }

  function finishAssessment() {
    if (submitted) return;

    submitted = true;
    stopTimer();

    const results = calculateResults();

    saveResults(results);

    confirmationModal.hidden = true;
    quizForm.hidden = true;
    quizMessage.hidden = true;
    resultsSection.hidden = false;

    resultsTitle.textContent = "Your diagnostic results";
    resultsDescription.textContent =
      `You answered ${getAnsweredTotal()} of ${questions.length} questions. Use this as a starting point for your learning journey.`;

    scoreValue.textContent = `${results.correct}/${questions.length}`;
    scorePercentPill.textContent = `${results.percentage}% score`;
    scoreProgressBar.style.width = `${results.percentage}%`;

    renderConceptResults(results.conceptMap);

    const potentialGaps = Object.entries(results.conceptMap)
      .filter(([, result]) => {
        return getConceptStatus(result).className === "status-gap";
      })
      .map(([concept]) => concept);

    if (potentialGaps.length) {
      targetedMessage.textContent =
        `Your initial responses suggest that ${potentialGaps.join(", ")} may need closer assessment. A targeted follow-up can gather more evidence before identifying a confirmed gap.`;
    } else {
      targetedMessage.textContent =
        "Your initial assessment has not identified a clear potential gap from the concepts tested. Further questions can provide more evidence, including for concepts not tested here.";
    }

    headerSubmit.hidden = true;

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  }

  startAssessment.addEventListener("click", finishAssessment);

  // ==========================================
  // COUNTDOWN TIMER
  // ==========================================

  function renderTimer() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;

    examTimer.textContent = `${padNumber(minutes)}:${padNumber(seconds)}`;

    timerBox.classList.toggle("timer-warning", remainingSeconds <= 60);
  }

  function stopTimer() {
    if (timerInterval !== null) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
  }

  function startTimer() {
    stopTimer();
    renderTimer();

    timerInterval = setInterval(() => {
      if (submitted) {
        stopTimer();
        return;
      }

      remainingSeconds = Math.max(0, remainingSeconds - 1);
      renderTimer();

      if (remainingSeconds === 0) {
        stopTimer();
        showToast("Time is up. Your assessment is being submitted.");
        finishAssessment();
      }
    }, 1000);
  }

  // ==========================================
  // LOAD QUESTIONS FROM THE BACKEND
  // ==========================================

  const CACHE_KEY = "adaptly_generated_questions";

  async function fetchQuestions() {

        // Questions already generated on the assessment page
    try {
      const preloaded = JSON.parse(
        sessionStorage.getItem("adaptlyGeneratedQuestions") || "null"
      );

      if (
        preloaded &&
        setup.timestamp &&
        preloaded.stamp === setup.timestamp &&
        preloaded.questions?.length
      ) {
        return preloaded.questions;
      }
    } catch (error) {}
    const payload = {
      domain: setup.domain || domainTitle,
      language: selectedLanguage || null,
      topics: configuredConcepts,
      num_questions: setup.questions || 5,
      difficulty: setup.difficulty || "Adaptive"
    };

    console.log("Sending to API:", payload);

    // The cache key covers the whole request, so changing topics always
    // generates new questions, while a page refresh keeps the same set.
    const stamp = JSON.stringify(payload) + (setup.timestamp || "");

    try {
      const cached = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");

      if (cached && cached.stamp === stamp && cached.questions?.length) {
        console.log("Using questions saved for this session.");
        return cached.questions;
      }
    } catch (error) {}

    const response = await fetch(`${API_URL}/generate-questions`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    });

    const data = await response.json().catch(() => ({}));

    console.log("API response:", data);

    if (!response.ok) {
      const detail = Array.isArray(data.detail)
        ? data.detail.map((item) => item.msg).join(", ")
        : data.detail;

      throw new Error(detail || "Unable to generate questions.");
    }

    try {
      sessionStorage.setItem(
        CACHE_KEY,
        JSON.stringify({ stamp, questions: data.questions })
      );
    } catch (error) {}

    return data.questions;
  }

  function showLoading() {
    const topicText = configuredConcepts.length
      ? `Creating questions on ${configuredConcepts.slice(0, 3).join(", ")}${configuredConcepts.length > 3 ? " and more" : ""}...`
      : "Getting your questions ready...";

    quizMessage.hidden = false;
    quizForm.hidden = true;
    quizMessage.innerHTML = `
      <span class="loading-spinner"></span>
      <div>
        <strong>Preparing your assessment</strong>
        <p>${escapeHTML(topicText)}</p>
      </div>
    `;
  }

  function showLoadError(message) {
    quizMessage.hidden = false;
    quizForm.hidden = true;
    quizMessage.innerHTML = `
      <div>
        <strong>We couldn't generate your questions</strong>
        <p>${escapeHTML(message)}</p>
        <button type="button" class="nav-button next-button" id="retryQuestions">
          <i class="fa-solid fa-rotate-right"></i> Try again
        </button>
        <a class="nav-button previous-button" href="assessment.html">Change setup</a>
      </div>
    `;

    document
      .getElementById("retryQuestions")
      .addEventListener("click", initializeAssessment);
  }

  async function initializeAssessment() {
    updateDomainHeading();
    showLoading();

    try {
      // Uploaded materials are not generated by the backend yet.
      const rawQuestions = sourceType === "upload"
        ? fallbackQuestions
        : await fetchQuestions();

      questions = normalizeQuestions(rawQuestions);
    } catch (error) {
      console.error("Question generation failed:", error);

      showLoadError(
        error instanceof TypeError
          ? "Could not reach the server. Make sure the backend is running."
          : error.message
      );
      return;
    }

    if (!questions.length) {
      showLoadError("No questions were returned. Please try again.");
      return;
    }

    // 3 minutes per question (5 questions = 15 minutes)
    remainingSeconds = questions.length * 3 * 60;

    questionCount.textContent = padNumber(questions.length);
    sidebarTotal.textContent = padNumber(questions.length);

    quizMessage.hidden = true;
    quizForm.hidden = false;
    resultsSection.hidden = true;

    currentIndex = 0;
    renderCurrentQuestion();
    startTimer();
  }

  initializeAssessment();

  // Stop the interval if the page is being left.
  window.addEventListener("pagehide", stopTimer);

  // Prevent accidental form submission from reloading
  // the page when Enter is pressed.
  quizForm.addEventListener("submit", (event) => {
    event.preventDefault();
  });

  // ==========================================
  // CONTINUE TO TARGETED ASSESSMENT
  // ==========================================

  validateGaps.addEventListener("click", () => {
    window.location.href = "assessment.html";
  });
});
