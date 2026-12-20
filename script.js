/* ---------- FOOTER YEAR ---------- */
const yearElement = document.getElementById("y");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

/* ---------- THEME TOGGLE ---------- */
const root = document.documentElement;
const themeBtn = document.getElementById("theme-toggle");

themeBtn?.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("theme", next);
});

/* ---------- MOBILE MENU ---------- */
const navToggle = document.getElementById("nav-toggle");
document.querySelectorAll(".nav nav a").forEach((link) => {
  link.addEventListener("click", () => {
    if (navToggle) {
      navToggle.checked = false;
    }
  });
});

/* ---------- BACK TO TOP + SCROLL INDICATOR ---------- */
const toTop = document.getElementById("to-top");
const scrollDown = document.querySelector(".scroll-down");

window.addEventListener("scroll", () => {
  const scrollPosition = window.scrollY;
  toTop?.classList.toggle("show", scrollPosition > 400);
  scrollDown?.classList.toggle("hide", scrollPosition > 80);
});

toTop?.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* ---------- PROJECT CARD GLOW ---------- */
document.querySelectorAll(".card.project").forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty("--x", `${event.clientX - rect.left}px`);
    card.style.setProperty("--y", `${event.clientY - rect.top}px`);
  });
});

/* ---------- CUSTOM CURSOR ---------- */
if (window.matchMedia("(pointer: fine)").matches) {
  document.body.classList.add("cursor-enabled");

  const dot = document.createElement("div");
  dot.className = "cursor-dot";

  const ring = document.createElement("div");
  ring.className = "cursor-ring";

  // Keep the custom cursor visible above the popup.
  dot.style.zIndex = "10001";
  ring.style.zIndex = "10001";

  document.body.append(dot, ring);

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  window.addEventListener("mousemove", (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.left = `${mouseX}px`;
    dot.style.top = `${mouseY}px`;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.15;
    ringY += (mouseY - ringY) * 0.15;
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }

  animateRing();

  // Event delegation also supports links created inside the popup.
  const interactiveSelector = "a, button, label, input, .card.project";

  document.addEventListener("mouseover", (event) => {
    if (
      event.target instanceof Element &&
      event.target.closest(interactiveSelector)
    ) {
      ring.classList.add("hovered");
    }
  });

  document.addEventListener("mouseout", (event) => {
    if (!(event.target instanceof Element)) return;
    if (!event.target.closest(interactiveSelector)) return;

    const nextTarget =
      event.relatedTarget instanceof Element
        ? event.relatedTarget.closest(interactiveSelector)
        : null;

    if (!nextTarget) {
      ring.classList.remove("hovered");
    }
  });
}

/* ---------- TYPING ANIMATION ---------- */
const phrases = [
  "Python Developer.",
  "Backend Learner.",
  "Automation Enthusiast.",
  "Future Problem Solver."
];

const typedEl = document.getElementById("typed-text");

if (typedEl) {
  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function type() {
    const current = phrases[phraseIndex];

    if (!deleting) {
      typedEl.textContent = current.slice(0, charIndex + 1);
      charIndex++;

      if (charIndex === current.length) {
        deleting = true;
        setTimeout(type, 1400);
        return;
      }
    } else {
      typedEl.textContent = current.slice(0, charIndex - 1);
      charIndex--;

      if (charIndex === 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    }

    setTimeout(type, deleting ? 40 : 80);
  }

  type();
}

/* ---------- PROJECT DETAILS DATA ---------- */
const projectDetails = {
  "grade-calculator": {
    kicker: "PROJECT 01 // LIVE",
    title: "Grade Calculator",
    description:
      "Marks in, grade out. Enter a name and marks for three subjects and the program works out the average and the grade (A+ to F) for you, so there is no adding up by hand and no slip in the maths.",
    features: [
      "Takes the student's name and three subject names.",
      "Accepts marks for each subject.",
      "Calculates the average marks.",
      "Assigns a grade using conditional statements."
    ],
    learning: [
      "Getting user input with input().",
      "Converting input with int().",
      "Variables and arithmetic operations.",
      "Using if, elif, and else.",
      "Comparing values with operators."
    ],
    sample:
      "Enter your name: Porbo\n" +
      "enter subject 1 name: Math\n" +
      "Math marks: 85\n" +
      "enter subject 2 name: English\n" +
      "English marks: 78\n" +
      "enter subject 3 name: Science\n" +
      "Science marks: 91\n" +
      "total average: 84.66666666666667\n" +
      "your grade is A+",
    sourceUrl:
      "https://github.com/miporbo/python-projects/tree/main/Grade-Calculator",
    sourceLabel: "View source code"
  },

  "quiz-game": {
    kicker: "PROJECT 02 // LIVE",
    title: "Quiz Game",
    description:
      "A ready-made practice round: five questions asked one by one, answers checked on the spot (capitals and extra spaces do not matter), the score counted for you, and a replay option at the end.",
    features: [
      "Displays five quiz questions.",
      "Checks the player's answers, ignoring capital letters and extra spaces.",
      "Keeps track of the score.",
      "Shows a message based on the final score.",
      "Allows the player to play again."
    ],
    learning: [
      "Storing questions in a list of dictionaries.",
      "Using for and while loops.",
      "Checking answers with if and else.",
      "Tracking score with variables.",
      "Using functions to organize code."
    ],
    caseStudy: {
      how: "Five questions live as a list of dictionaries, each with a question and an answer. A for loop asks them one by one; answers are compared with strip().lower(), so extra spaces and capital letters do not matter. A wrong answer shows the correct one, and the final score out of 5 comes with a message based on the result. Answering 'yes' to play again calls run_quiz() again.",
      choices: "Questions are data, not code: adding one means adding a dictionary. The case-insensitive compare never punishes 'Dhaka' vs 'dhaka'.",
      note: "The five questions are fixed in the code — no shuffle, and new ones need a file edit. Next step: load questions from a file and shuffle them."
    },
    sample:
      "Welcome to the quiz! Please answer the following questions:\n" +
      "What is the capital of Bangladesh? dhaka\n" +
      "Correct!\n" +
      "Which language are we learning? Java\n" +
      "Incorrect! The correct answer is: Python\n" +
      "What is 5 + 3? 8\n" +
      "Correct!\n" +
      "Which is the largest planet? Jupiter\n" +
      "Correct!\n" +
      "How many days are in a week? 7\n" +
      "Correct!\n" +
      "Your final score is: 4/5\n" +
      "Good job! You got more than half of the answers correct!\n" +
      "Do you want to play again? (yes/no) no\n" +
      "Goodbye!",
    sourceUrl:
      "https://github.com/miporbo/python-projects/tree/main/Quiz%20Game",
    sourceLabel: "View source code"
  },

  "todo-app": {
    kicker: "PROJECT 03 // LIVE",
    title: "To-Do App",
    description:
      "A task list that remembers. Add, view and delete tasks from a numbered menu; the list is saved to a text file, so it is still there the next time you open the program. Wrong menu choices are caught, not crashed on.",
    features: [
      "Menu-based interface: add, view, delete, or exit.",
      "Shows tasks with numbers (1, 2, 3...).",
      "Deletes a task by its number.",
      "Handles invalid input without crashing.",
      "Saves tasks to a text file and loads them on start."
    ],
    learning: [
      "Storing tasks in a list.",
      "Organizing code with functions.",
      "Using a while loop to keep a menu running.",
      "Handling errors with try and except.",
      "Reading and writing text files."
    ],
    caseStudy: {
      how: "A menu loop (add / view / delete / exit) built from small functions. Tasks live in a list; viewing numbers them with enumerate, deleting pops one by its number. Wrong input is caught with try and except, so the program never crashes. On exit with option 4 the list is written to tasks.txt and read back on the next start, so tasks survive between runs.",
      choices: "A plain text file instead of a database: simple and readable. One function per job instead of one long script.",
      note: "Tasks save only when you exit with option 4, and there is no edit option yet. The menu used to run twice because main() was called twice — fixed Dec 2026 by removing the duplicate call."
    },
    sample:
      "To-Do List Application\n" +
      "1. Add Task\n" +
      "2. View Tasks\n" +
      "3. Delete Task\n" +
      "4. Exit\n" +
      "Enter your choice (1-4): 1\n" +
      "Enter a new task: Buy milk\n" +
      "Task added successfully!\n" +
      "\n" +
      "Enter your choice (1-4): 2\n" +
      "Your tasks:\n" +
      "1. Buy milk\n" +
      "\n" +
      "Enter your choice (1-4): 4\n" +
      "Tasks saved to tasks.txt\n" +
      "Exiting the application. Goodbye!",
    sourceUrl:
      "https://github.com/miporbo/python-projects/tree/main/TO%20DO%20APP",
    sourceLabel: "View source code"
  },

  "number-guessing-game": {
    kicker: "PROJECT 04 // LIVE",
    title: "Number Guessing Game",
    description:
      "A small interactive game: the computer picks a secret number from 1 to 100 and answers every guess with a higher-or-lower hint, counting your attempts until you land it. Typing letters by mistake does not count as a guess.",
    features: [
      "Picks a random secret number from 1 to 100.",
      "Gives a hint (too low or too high) after every guess.",
      "Counts how many attempts the player used.",
      "Handles invalid input without counting it as a guess.",
      "Lets the player play again."
    ],
    learning: [
      "Using the random module.",
      "Repeating with a while loop, with break and continue.",
      "Handling errors with try and except.",
      "Putting the game inside a function.",
      "Keeping game values inside the function so every round starts fresh."
    ],
    sample:
      "I'm thinking of a number between 1 and 100.\n" +
      "Your guess: 50\n" +
      "Too low! Try again.\n" +
      "Your guess: abc\n" +
      "Please enter a whole number.\n" +
      "Your guess: 75\n" +
      "Too high! Try again.\n" +
      "Your guess: 62\n" +
      "Correct! You guessed it in 3 attempts.\n" +
      "Do you want to play again? (yes/no): no\n" +
      "Thanks for playing!",
    sourceUrl:
      "https://github.com/miporbo/python-projects/tree/main/Number-Guessing-Game",
    sourceLabel: "View source code"
  },

  "password-generator": {
    kicker: "PROJECT 05 // LIVE",
    title: "Password Generator",
    description:
      "Strong passwords without thinking one up. Choose a length and get a random mix of letters, digits and symbols in one command — a different password for every account instead of the same weak one everywhere. A wrong length just gets asked again.",
    features: [
      "Asks for the password length.",
      "Mixes lowercase letters, uppercase letters, digits, and symbols.",
      "Asks again if the input is text, zero, or negative.",
      "Generates the password inside a separate function."
    ],
    learning: [
      "Using the random and string modules.",
      "Building text step by step with a for loop.",
      "Checking input with try, except, and a while loop.",
      "Writing a function with a parameter and a return value."
    ],
    sample:
      "Enter the length of the password: abc\n" +
      "Please enter a valid integer.\n" +
      "Enter the length of the password: 0\n" +
      "Please enter a positive integer.\n" +
      "Enter the length of the password: 12\n" +
      "Your password: k9#Tq2!mPz@L",
    sourceUrl:
      "https://github.com/miporbo/python-projects/tree/main/Password-Generator",
    sourceLabel: "View source code"
  }
};

/* ---------- PROJECT DETAILS POPUP ---------- */
const projectModal = document.getElementById("project-modal");
const modalPanel = projectModal?.querySelector(".project-modal-panel");
const modalCloseBtn = document.getElementById("project-modal-close");
const modalKicker = document.getElementById("project-modal-kicker");
const modalTitle = document.getElementById("project-modal-title");
const modalDescription = document.getElementById("project-modal-description");
const modalFeatures = document.getElementById("project-modal-features");
const modalLearning = document.getElementById("project-modal-learning");
const modalSample = document.getElementById("project-modal-sample");
const modalLinks = document.getElementById("project-modal-links");
const modalCaseStudy = document.getElementById("project-modal-casestudy");
const modalHow = document.getElementById("project-modal-how");
const modalChoices = document.getElementById("project-modal-choices");
const modalNote = document.getElementById("project-modal-note");

let lastFocusedElement = null;

/* ---------- MODAL SAMPLE DEMO (added 2026-12-03, batch 4) ----------
   The modal's Sample Output plays as a typed terminal demo when the
   modal opens: the real sample transcript appears line by line, with
   a blinking cursor and a replay() button. Reduced motion shows the
   full text at once. The timer pauses while the tab is hidden, and
   stops when the modal closes. Height is reserved by measuring the
   full text once, so the links below never jump. */
const modalOutputPre = document.getElementById("project-modal-output");
const modalReplayBtn = document.getElementById("project-modal-replay");
const demoReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const demoCursor = document.createElement("span");
demoCursor.className = "demo-cursor";
demoCursor.textContent = "\u258b";
let demoTimer = null;
let demoLines = [];
let demoIndex = 0;
let demoCurrentSample = "";

function demoStop() {
  if (demoTimer !== null) {
    clearTimeout(demoTimer);
    demoTimer = null;
  }
}

function demoTick() {
  demoTimer = null;
  if (!modalSample || demoIndex >= demoLines.length) {
    // Typing is done: leave the cursor blinking after the last line.
    return;
  }
  if (document.hidden) {
    demoTimer = setTimeout(demoTick, 300);
    return;
  }
  demoCursor.remove();
  const last = demoIndex === demoLines.length - 1;
  modalSample.appendChild(document.createTextNode(demoLines[demoIndex] + (last ? "" : "\n")));
  modalSample.appendChild(demoCursor);
  demoIndex++;
  demoTimer = setTimeout(demoTick, 130);
}

function demoStart() {
  demoStop();
  if (!modalSample || !modalOutputPre) return;
  demoLines = demoCurrentSample.split("\n");
  // Reserve the height first: render the full text, measure it, then
  // clear it and reveal line by line. The modal is open by now, so
  // the measure sees the real layout (border-box, so offsetHeight
  // is the exact min-height to hold). Reduced motion keeps the full
  // text and never starts the timer.
  modalSample.textContent = demoCurrentSample;
  if (demoReduceMotion) {
    // Static cursor only: no blinking when reduced motion is on.
    modalSample.appendChild(demoCursor);
  }
  modalOutputPre.style.minHeight = modalOutputPre.offsetHeight + "px";
  if (demoReduceMotion) return;
  modalSample.textContent = "";
  demoIndex = 0;
  demoTimer = setTimeout(demoTick, 250);
}

modalReplayBtn?.addEventListener("click", demoStart);

/* Fill a list with project details */
function fillModalList(listElement, items) {
  if (!listElement) return;

  listElement.replaceChildren();

  items.forEach((item) => {
    const li = document.createElement("li");
    li.textContent = item;
    listElement.appendChild(li);
  });
}

/* Open the popup */
function openProjectModal(projectId, triggerElement) {
  if (
    !projectModal ||
    !modalPanel ||
    !modalTitle ||
    !modalDescription ||
    !modalFeatures ||
    !modalLearning ||
    !modalSample ||
    !modalLinks
  ) {
    return;
  }

  const project = projectDetails[projectId];
  if (!project) return;

  lastFocusedElement = triggerElement || document.activeElement;

  if (modalKicker) {
    modalKicker.textContent = project.kicker;
  }

  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  demoCurrentSample = project.sample;

  fillModalList(modalFeatures, project.features);
  fillModalList(modalLearning, project.learning);
 
  // Show the case study only for projects that have one.
  if (modalCaseStudy && modalHow && modalChoices && modalNote && project.caseStudy) {
    modalHow.textContent = project.caseStudy.how;
    modalChoices.textContent = project.caseStudy.choices;
    modalNote.textContent = project.caseStudy.note;
    modalCaseStudy.hidden = false;
  } else if (modalCaseStudy) {
    modalCaseStudy.hidden = true;
  }

  // Create the source link safely.
  modalLinks.replaceChildren();

  const sourceLink = document.createElement("a");
  sourceLink.href = project.sourceUrl;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.className = "btn btn-ghost";
  sourceLink.textContent = project.sourceLabel;
  modalLinks.appendChild(sourceLink);

  projectModal.classList.add("is-open");
  demoStart();
  projectModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("modal-open");

  modalCloseBtn?.focus();
}

/* Close the popup */
function closeProjectModal() {
  if (!projectModal || !projectModal.classList.contains("is-open")) {
    return;
  }

  projectModal.classList.remove("is-open");
  demoStop();
  if (modalOutputPre) modalOutputPre.style.minHeight = "";
  projectModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("modal-open");

  if (
    lastFocusedElement instanceof HTMLElement &&
    lastFocusedElement.isConnected
  ) {
    lastFocusedElement.focus();
  }

  lastFocusedElement = null;
}

/* Connect each project button to its details */
document.querySelectorAll(".project-details-btn").forEach((button) => {
  button.addEventListener("click", () => {
    const projectId = button.dataset.project;

    if (projectId) {
      openProjectModal(projectId, button);
    }
  });
});

/* Close when clicking the close button or backdrop */
modalCloseBtn?.addEventListener("click", closeProjectModal);

projectModal?.addEventListener("click", (event) => {
  if (
    event.target instanceof Element &&
    event.target.closest("[data-modal-close]")
  ) {
    closeProjectModal();
  }
});

/* Escape key + keyboard focus management */
document.addEventListener("keydown", (event) => {
  if (!projectModal?.classList.contains("is-open")) return;

  if (event.key === "Escape") {
    closeProjectModal();
    return;
  }

  if (event.key !== "Tab" || !modalPanel) return;

  const focusableElements = Array.from(
    modalPanel.querySelectorAll(
      'button:not([disabled]), a[href], input:not([disabled]), [tabindex]:not([tabindex="-1"])'
    )
  ).filter((element) => element.getClientRects().length > 0);

  if (focusableElements.length === 0) {
    event.preventDefault();
    modalPanel.focus();
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (
    !event.shiftKey &&
    document.activeElement === lastElement
  ) {
    event.preventDefault();
    firstElement.focus();
  }
});

/* ---------- PROJECT CAROUSEL ---------- */
const carouselTrack = document.getElementById("carousel-track");
const carouselPrev = document.getElementById("carousel-prev");
const carouselNext = document.getElementById("carousel-next");
const carouselCount = document.getElementById("carousel-count");

if (carouselTrack && carouselPrev && carouselNext) {
  const slides = Array.from(carouselTrack.children);
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  // Distance from one card to the next (card width + gap).
  function slideStep() {
    if (slides.length < 2) return carouselTrack.clientWidth;
    return slides[1].offsetLeft - slides[0].offsetLeft;
  }

  function updateCarousel() {
    const step = slideStep();
    const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;
    const gap = step - slides[0].offsetWidth;
    const visible = Math.max(1, Math.floor((carouselTrack.clientWidth + gap + 1) / step));
    const first = Math.min(
      Math.floor((carouselTrack.scrollLeft + 2) / step),
      Math.max(0, slides.length - visible)
    );
    const last = Math.min(first + visible, slides.length);

    carouselPrev.disabled = carouselTrack.scrollLeft <= 2;
    carouselNext.disabled = carouselTrack.scrollLeft >= maxScroll - 2;

    if (carouselCount) {
      carouselCount.textContent =
        first + 1 === last
          ? `${last} / ${slides.length}`
          : `${first + 1}-${last} / ${slides.length}`;
    }
  }

  function moveCarousel(direction) {
    carouselTrack.scrollBy({
      left: direction * slideStep(),
      behavior: reduceMotion.matches ? "auto" : "smooth"
    });
  }

  carouselPrev.addEventListener("click", () => moveCarousel(-1));
  carouselNext.addEventListener("click", () => moveCarousel(1));

  carouselTrack.addEventListener(
    "scroll",
    () => requestAnimationFrame(updateCarousel),
    { passive: true }
  );

  window.addEventListener("resize", updateCarousel);
  updateCarousel();

  /* ---------- AUTO-ADVANCE (added 2026-12-03) ----------
     One card every 2s. Pauses on hover/focus, when the tab is
     hidden, when the carousel is off-screen, and for reduced
     motion. Any manual Prev/Next click restarts the 2s timer. */
  const AUTO_MS = 2000;
  const carouselWrap = document.getElementById("project-carousel");
  let autoTimer = null;
  let autoPaused = false;
  let carouselInView = false;

  /* Self-scheduling setTimeout chain (fixed 2026-12-03): each tick advances
     one card, then schedules the next tick 2s later. startAuto() never
     restarts a running timer, so hover/focus/scroll events can no longer
     reset the clock before it fires. */
  function stopAuto() {
    if (autoTimer !== null) {
      clearTimeout(autoTimer);
      autoTimer = null;
    }
  }

  function autoCanRun() {
    return !reduceMotion.matches && !autoPaused && !document.hidden && carouselInView;
  }

  function scheduleAuto() {
    if (autoTimer !== null || !autoCanRun()) return;
    autoTimer = setTimeout(autoTick, AUTO_MS);
  }

  function autoTick() {
    autoTimer = null;
    if (!autoCanRun()) return;
    const maxScroll = carouselTrack.scrollWidth - carouselTrack.clientWidth;
    if (carouselTrack.scrollLeft >= maxScroll - 2) {
      carouselTrack.scrollTo({
        left: 0,
        behavior: reduceMotion.matches ? "auto" : "smooth"
      });
    } else {
      moveCarousel(1);
    }
    scheduleAuto();
  }

  function startAuto() {
    scheduleAuto();
  }

  function restartAuto() {
    stopAuto();
    scheduleAuto();
  }

  if (carouselWrap) {
    carouselWrap.addEventListener("pointerenter", () => { autoPaused = true; stopAuto(); });
    carouselWrap.addEventListener("pointerleave", () => { autoPaused = false; startAuto(); });
    carouselWrap.addEventListener("focusin", () => { autoPaused = true; stopAuto(); });
    carouselWrap.addEventListener("focusout", (event) => {
      if (carouselWrap.contains(event.relatedTarget)) return;
      autoPaused = false;
      startAuto();
    });

    /* Keyboard: ArrowLeft / ArrowRight move one card, Home / End jump to
       the first / last card. Works when the carousel (or anything inside
       it) has keyboard focus. */
    carouselWrap.addEventListener("keydown", (event) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        moveCarousel(1);
        restartAuto();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveCarousel(-1);
        restartAuto();
      } else if (event.key === "Home") {
        event.preventDefault();
        carouselTrack.scrollTo({ left: 0, behavior: reduceMotion.matches ? "auto" : "smooth" });
        restartAuto();
      } else if (event.key === "End") {
        event.preventDefault();
        carouselTrack.scrollTo({ left: carouselTrack.scrollWidth, behavior: reduceMotion.matches ? "auto" : "smooth" });
        restartAuto();
      }
    });

    if ("IntersectionObserver" in window) {
      const carouselObserver = new IntersectionObserver(
        (entries) => {
          carouselInView = entries[0].isIntersecting;
          if (carouselInView) startAuto();
          else stopAuto();
        },
        { threshold: 0.1 }
      );
      carouselObserver.observe(carouselWrap);
    } else {
      carouselInView = true;
    }
  } else {
    carouselInView = true;
  }

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stopAuto();
    else startAuto();
  });

  carouselPrev.addEventListener("click", restartAuto);
  carouselNext.addEventListener("click", restartAuto);

  startAuto();
}

/* ---------- PROJECT CARD TERMINAL RUNS (added 2026-12-20) ----------
   Each card's mini terminal plays its real sample output: the
   first line types itself, the rest appear one by one, the final
   result line holds, then the run loops after a pause. Only cards
   actually on screen animate (IntersectionObserver also accounts
   for carousel clipping), starts are staggered by card order, and
   everything stops back to the full static output when a card
   leaves the screen, the tab hides, or the project modal opens.
   Reduced motion / no IntersectionObserver = static full output,
   exactly as before. The terminal is aria-hidden decoration; the
   card title and description carry the meaning for screen readers.
   Fixed body height in CSS, so lines appearing never shift layout. */
(function () {
  const bodies = Array.from(document.querySelectorAll(".card-term-body"));
  if (!bodies.length) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!("IntersectionObserver" in window)) return;

  const TYPE_MS = 26;      // per character, first line only
  const LINE_MS = 430;     // pause between output lines
  const HOLD_MS = 2800;    // final result stays readable
  const REST_MS = 750;     // blank pause before the next run
  const STAGGER_MS = 450;  // offset per card so runs do not sync up

  const runs = bodies.map((body, cardIndex) => {
    const lines = Array.from(body.querySelectorAll("p"));
    return {
      body,
      lines,
      texts: lines.map((line) => line.textContent),
      delay: cardIndex * STAGGER_MS,
      timer: null,
      inView: false,
      step: 0,
      chars: 0
    };
  }).filter((run) => run.lines.length > 1);
  if (!runs.length) return;

  function showFull(run) {
    run.lines.forEach((line, i) => {
      line.textContent = run.texts[i];
      line.classList.remove("term-typing");
      line.classList.add("term-show");
    });
  }

  function stop(run) {
    if (run.timer !== null) {
      clearTimeout(run.timer);
      run.timer = null;
    }
    run.step = 0;
    run.chars = 0;
    showFull(run);
  }

  function canRun(run) {
    return run.inView && !document.hidden &&
      !document.body.classList.contains("modal-open");
  }

  function schedule(run, ms) {
    run.timer = setTimeout(() => tick(run), ms);
  }

  function tick(run) {
    run.timer = null;
    if (!canRun(run)) {
      // Paused (off-screen / hidden tab / modal open): rest on the
      // full static output and check again shortly if still in view.
      showFull(run);
      if (run.inView) schedule(run, 600);
      return;
    }

    const first = run.lines[0];

    if (run.step === 0) {
      // Start of a run: clear every line, type the first one.
      run.lines.forEach((line) => line.classList.remove("term-show"));
      first.classList.add("term-show", "term-typing");
      run.chars = 0;
      first.textContent = "";
      run.step = 1;
      schedule(run, TYPE_MS);
      return;
    }

    if (run.step === 1) {
      run.chars++;
      first.textContent = run.texts[0].slice(0, run.chars);
      if (run.chars < run.texts[0].length) {
        schedule(run, TYPE_MS);
      } else {
        first.classList.remove("term-typing");
        run.step = 2;
        schedule(run, LINE_MS);
      }
      return;
    }

    if (run.step >= 2 && run.step < run.lines.length + 1) {
      // Reveal output lines one by one; the last is the result.
      run.lines[run.step - 1].classList.add("term-show");
      run.step++;
      schedule(run, run.step < run.lines.length + 1 ? LINE_MS : HOLD_MS);
      return;
    }

    // Hold finished: blank the terminal, rest, then run it again.
    run.lines.forEach((line) => line.classList.remove("term-show"));
    run.step = 0;
    schedule(run, REST_MS);
  }

  function start(run) {
    if (run.timer !== null) return;
    run.step = 0;
    schedule(run, run.delay);
  }

  runs.forEach((run) => run.body.classList.add("term-anim"));
  runs.forEach(showFull);

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const run = runs.find((r) => r.body === entry.target);
        if (!run) return;
        run.inView = entry.isIntersecting;
        if (run.inView) start(run);
        else stop(run);
      });
    },
    { threshold: 0.35 }
  );
  runs.forEach((run) => observer.observe(run.body));

  document.addEventListener("visibilitychange", () => {
    runs.forEach((run) => {
      if (document.hidden) stop(run);
      else if (run.inView) start(run);
    });
  });
})();

/* ---------- SCROLL REVEAL ANIMATION (reworked 2026-12-03, batch 2) ----------
   Once-only, smoother (14px rise, .6s), and progressively enhanced:
   the hidden start state exists only when JS adds html.js-reveal, which
   happens only if IntersectionObserver exists AND the user has no
   reduced-motion preference. No JS / no observer / reduced motion =
   everything stays visible. Once revealed, an element is unobserved
   and never hides again. */
const revealElements = document.querySelectorAll(".reveal");
const revealReduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!("IntersectionObserver" in window) || revealReduceMotion) {
  revealElements.forEach((element) => {
    element.classList.add("visible");
  });
} else {
  document.documentElement.classList.add("js-reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
}

/* ---------- 3D TILT (added 2026-12-03, controls removed same day) ----------
   Light 3D, always on at max tilt: project + service card tilt, hero terminal
   parallax, skill-chip tilt. No buttons: tilt is always on, except
   for reduced-motion users, who get the flat look. If this whole
   block is deleted, the site works exactly as before. */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  const cards = Array.from(document.querySelectorAll(".card.project, .card.service"));
  const hero = document.querySelector(".hero");
  const codePanel = document.querySelector(".hero .terminal");
  const heroTerminals = [codePanel, document.getElementById("hero-terminal")].filter(Boolean);
  const photoFigure = document.querySelector(".about-photo");
  const chips = Array.from(document.querySelectorAll(".chips span"));

  // Max tilt: the old slider's maximum (1.5x).
  const strength = 1.5;
  const enabled = !reduceMotion;

  function resetVars(el, names) {
    names.forEach((name) => el.style.setProperty(name, "0deg"));
  }

  function resetAll() {
    cards.forEach((card) => resetVars(card, ["--rx", "--ry"]));
    heroTerminals.forEach((term) => resetVars(term, ["--tx", "--ty"]));
    if (photoFigure) resetVars(photoFigure, ["--tx", "--ty"]);
    chips.forEach((chip) => resetVars(chip, ["--cx", "--cy"]));
  }

  // Tilt from pointer position: -max..max degrees.
  function tiltFromEvent(el, event, max, rxName, ryName) {
    const rect = el.getBoundingClientRect();
    const px = Math.max(-0.5, Math.min(0.5, (event.clientX - rect.left) / rect.width - 0.5));
    const py = Math.max(-0.5, Math.min(0.5, (event.clientY - rect.top) / rect.height - 0.5));
    el.style.setProperty(ryName, `${(px * 2 * max * strength).toFixed(2)}deg`);
    el.style.setProperty(rxName, `${(-py * 2 * max * strength).toFixed(2)}deg`);
  }

  if (enabled) {
    document.body.classList.add("fx-3d-on");
  }

  if (enabled && finePointer) {
    cards.forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        tiltFromEvent(card, event, 7, "--rx", "--ry");
      });
      card.addEventListener("pointerleave", () => resetVars(card, ["--rx", "--ry"]));
    });

    // Code panel: track the pointer across the WHOLE hero, so the
    // panel answers even when the mouse is over the hero copy
    // (most of the hero — with panel-only listeners the tilt
    // looked dead there). px/py are measured against the panel's
    // rect and CLAMPED in tiltFromEvent, so the panel can never
    // swing past +/-6deg (max 4 x strength 1.5): the old -16deg
    // swing came from the missing clamp, not from the hero-wide
    // listener. Mouse over the far-left copy pins the panel at
    // -6deg; crossing the panel sweeps it to +6deg.
    if (hero && codePanel) {
      hero.addEventListener("pointermove", (event) => {
        tiltFromEvent(codePanel, event, 4, "--tx", "--ty");
      });
      hero.addEventListener("pointerleave", () => resetVars(codePanel, ["--tx", "--ty"]));
    }

    // Interactive terminal: same tilt, following the pointer over
    // the terminal itself.
    const interactiveTerm = document.getElementById("hero-terminal");
    if (interactiveTerm) {
      interactiveTerm.addEventListener("pointermove", (event) => {
        tiltFromEvent(interactiveTerm, event, 4, "--tx", "--ty");
      });
      interactiveTerm.addEventListener("pointerleave", () => resetVars(interactiveTerm, ["--tx", "--ty"]));
    }

    if (photoFigure) {
      photoFigure.addEventListener("pointermove", (event) => {
        tiltFromEvent(photoFigure, event, 4, "--tx", "--ty");
      });
      photoFigure.addEventListener("pointerleave", () => resetVars(photoFigure, ["--tx", "--ty"]));
    }

    chips.forEach((chip) => {
      chip.addEventListener("pointermove", (event) => {
        tiltFromEvent(chip, event, 6, "--cx", "--cy");
      });
      chip.addEventListener("pointerleave", () => resetVars(chip, ["--cx", "--cy"]));
    });
  }
})();

/* ---------- INTERACTIVE HERO TERMINAL (added 2026-12-03) ----------
   A real typeable terminal in the hero. Vanilla JS, no libraries.
   Commands: help, about, projects, skills, experience, services,
   contact, theme, clear, sudo. Output prints instantly (no auto-
   typing), so reduced-motion users get the same experience. */
(function () {
  const terminal = document.getElementById("hero-terminal");
  const form = document.getElementById("hero-term-form");
  const input = document.getElementById("hero-term-input");
  const output = document.getElementById("hero-term-output");
  if (!terminal || !form || !input || !output) return;

  function print(text, cls) {
    const line = document.createElement("p");
    if (cls) line.className = cls;
    line.textContent = text;
    output.appendChild(line);
    output.scrollTop = output.scrollHeight;
  }

  const commands = {
    help: [
      "commands: about · projects · skills · experience · services · contact",
      "theme switches light / dark · clear wipes the screen · sudo is a joke"
    ],
    about: [
      "Md. Majharul Islam Porbo — Python-focused builder.",
      "3rd semester, Computer Technology, Dhaka Polytechnic Institute."
    ],
    projects: [
      "01 Grade Calculator · 02 Quiz Game · 03 To-Do App",
      "04 Number Guessing Game · 05 Password Generator",
      "All Python CLI — see #work for details."
    ],
    skills: [
      "Python · FastAPI · Django · Flask · Pandas · NumPy",
      "SQL · Git · Linux · REST APIs · HTML/CSS · Automation"
    ],
    experience: [
      "2025 — 2030: Diploma in Computer Technology, Dhaka Polytechnic."
    ],
    services: [
      "$ build_cli_tool · $ automate_files · $ solve_with_python",
      "Tell me your task — see #services."
    ],
    contact: [
      "miporbo@gmail.com",
      "github.com/miporbo · linkedin.com/in/miporbo"
    ],
    sudo: [
      "sudo: permission denied — Porbo is the only admin here."
    ]
  };

  print("PY//OS shell — ready.");

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const raw = input.value;
    const cmd = raw.trim().toLowerCase();
    if (cmd) print("$ " + raw.trim(), "hero-term-echo");
    input.value = "";
    if (!cmd) return;
    if (cmd === "clear") {
      output.textContent = "";
      return;
    }
    if (cmd === "theme") {
      const btn = document.getElementById("theme-toggle");
      if (btn) btn.click();
      print("theme: " + document.documentElement.getAttribute("data-theme"));
      return;
    }
    if (commands[cmd]) {
      commands[cmd].forEach((line) => print(line));
      return;
    }
    print("command not found: " + cmd, "hero-term-err");
    print("Type 'help' to see available commands.");
  });

  // Clear button: same as typing "clear".
  const clearBtn = document.getElementById("hero-term-clear");
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      output.textContent = "";
      input.focus();
    });
  }
 
  // Tap anywhere on the terminal to focus the input (mobile friendly).
  terminal.addEventListener("click", () => {
    input.focus();
  });
})();

/* ---------- CURSOR SPOTLIGHT (added 2026-12-03) ----------
   A faint cyan glow that follows the mouse. Fine pointers only,
   off for reduced motion. pointer-events: none in CSS, so it never
   blocks clicks or text selection. */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reduceMotion || !finePointer) return;

  let raf = null;
  let latest = null;
  function apply() {
    raf = null;
    if (!latest) return;
    document.documentElement.style.setProperty("--sx", latest.clientX + "px");
    document.documentElement.style.setProperty("--sy", latest.clientY + "px");
    document.body.classList.add("spotlight-on");
  }
  window.addEventListener("pointermove", (event) => {
    latest = event;
    if (!raf) raf = requestAnimationFrame(apply);
  }, { passive: true });
})();

/* ---------- HERO DEPTH PARALLAX (added 2026-12-03) ----------
   The hero heading and the code panel drift a few px in opposite
   directions as the mouse moves. Transform-only, fine pointers
   only, off for reduced motion. The existing 3D tilt is untouched. */
(function () {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (reduceMotion || !finePointer) return;

  const hero = document.querySelector(".hero");
  if (!hero) return;
  document.body.classList.add("fx-depth-on");

  let raf = null;
  let latest = null;
  function apply() {
    raf = null;
    if (!latest) return;
    const rect = hero.getBoundingClientRect();
    const px = (latest.clientX - rect.left) / rect.width - 0.5;
    const py = (latest.clientY - rect.top) / rect.height - 0.5;
    hero.style.setProperty("--hx", (px * 12).toFixed(1) + "px");
    hero.style.setProperty("--hy", (py * 12).toFixed(1) + "px");
  }
  hero.addEventListener("pointermove", (event) => {
    latest = event;
    if (!raf) raf = requestAnimationFrame(apply);
  });
  hero.addEventListener("pointerleave", () => {
    latest = null;
    hero.style.setProperty("--hx", "0px");
    hero.style.setProperty("--hy", "0px");
  });
})();

/* ---------- CONTACT FORM (added 2026-12-03) ----------
   Sends to Formspree with fetch so the page never navigates
   away. Shows a success or error message on the page, and the
   submit button is disabled while sending. */
(function () {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("form-submit");
  const statusEl = document.getElementById("form-status");
  if (!form || !submitBtn || !statusEl) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    submitBtn.disabled = true;
    submitBtn.textContent = "sending...";
    statusEl.textContent = "";
    statusEl.className = "form-status";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Formspree error: " + response.status);
      statusEl.textContent = "> Message sent. Porbo will reply soon.";
      statusEl.classList.add("success");
      form.reset();
    } catch (error) {
      statusEl.textContent = "> Could not send. Please email miporbo@gmail.com directly.";
      statusEl.classList.add("error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send message";
    }
  });
})();
