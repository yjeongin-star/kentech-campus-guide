/* =========================================================
   script.js — page logic
   Every page loads this file. Each init function first checks
   whether its elements exist, so it only runs on its own page.
   Data (buildings, quiz, FAQ) comes from data.js.
   ========================================================= */

/* ---------- Small helpers ---------- */
const $ = (selector) => document.querySelector(selector);

// Escape user-typed text before putting it into HTML (prevents broken markup / XSS)
function escapeHTML(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function statusClass(status) {
  return { Open: "open", New: "new", Planned: "planned" }[status] || "";
}

/* =========================================================
   1. Mobile navigation (all pages)
   ========================================================= */
function initNav() {
  const btn = $("#menuBtn");
  const links = $("#navLinks");
  if (!btn || !links) return;

  btn.addEventListener("click", () => {
    const isOpen = links.classList.toggle("open");
    btn.setAttribute("aria-expanded", isOpen);
  });
}

/* =========================================================
   2. Campus Explorer (campus.html)
      - category filter chips
      - live text search
      - detail modal
   ========================================================= */
function initCampus() {
  const grid = $("#buildingGrid");
  if (!grid) return;

  const chipsBox = $("#filterChips");
  const searchInput = $("#buildingSearch");
  const countText = $("#resultCount");
  let currentCategory = "all";

  // Build one filter chip per category
  Object.entries(CATEGORY_LABELS).forEach(([key, label]) => {
    const chip = document.createElement("button");
    chip.className = "chip" + (key === "all" ? " active" : "");
    chip.textContent = label;
    chip.dataset.category = key;
    chip.addEventListener("click", () => {
      currentCategory = key;
      chipsBox.querySelectorAll(".chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      render();
    });
    chipsBox.appendChild(chip);
  });

  searchInput.addEventListener("input", render);

  // Draw the cards that match the current filter + search word
  function render() {
    const word = searchInput.value.trim().toLowerCase();

    const list = BUILDINGS.filter((b) => {
      const matchCategory = currentCategory === "all" || b.category === currentCategory;
      const searchable = (b.name + " " + b.summary + " " + b.details.join(" ")).toLowerCase();
      const matchWord = word === "" || searchable.includes(word);
      return matchCategory && matchWord;
    });

    countText.textContent = `Showing ${list.length} of ${BUILDINGS.length} buildings`;

    if (list.length === 0) {
      grid.innerHTML = `<div class="empty" style="grid-column:1/-1">No buildings match "${escapeHTML(word)}". Try another word or filter.</div>`;
      return;
    }

    grid.innerHTML = list.map((b) => `
      <article class="card building-card" data-id="${b.id}" tabindex="0">
        <div class="meta">
          <span class="tag ${statusClass(b.status)}">${b.status}</span>
          <span class="tag">${CATEGORY_LABELS[b.category]}</span>
          <span class="tag">Since ${b.since}</span>
        </div>
        <h3>${b.name}</h3>
        <p>${b.summary}</p>
        <span class="more">View details →</span>
      </article>
    `).join("");
  }

  // One listener on the grid handles clicks on any card (event delegation)
  grid.addEventListener("click", (e) => {
    const card = e.target.closest(".building-card");
    if (card) openModal(card.dataset.id);
  });
  grid.addEventListener("keydown", (e) => {
    const card = e.target.closest(".building-card");
    if (card && e.key === "Enter") openModal(card.dataset.id);
  });

  // ----- Modal -----
  const modal = $("#modal");
  const modalBody = $("#modalBody");

  function openModal(id) {
    const b = BUILDINGS.find((item) => item.id === id);
    if (!b) return;
    modalBody.innerHTML = `
      <div class="meta" style="display:flex; gap:8px; margin-bottom:10px">
        <span class="tag ${statusClass(b.status)}">${b.status}</span>
        <span class="tag">Since ${b.since}</span>
      </div>
      <h2 id="modalTitle">${b.name}</h2>
      <p style="color:var(--muted)">${b.summary}</p>
      <ul>${b.details.map((d) => `<li>${d}</li>`).join("")}</ul>
      <div class="tip"><strong>Visit tip:</strong> ${b.visitTip}</div>
    `;
    modal.classList.add("open");
    $("#modalClose").focus();
  }

  function closeModal() {
    modal.classList.remove("open");
  }

  $("#modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal(); // click outside the white box
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  render();
}

/* =========================================================
   3. Field Finder quiz (fields.html)
      - one question at a time with a progress bar
      - points are added per answer, Back button undoes it
      - result shows best match + score bars for all fields
   ========================================================= */
function initQuiz() {
  const quizCard = $("#quizCard");
  if (!quizCard) return;

  let current = 0;          // index of the current question
  let answers = [];         // chosen option index for each question

  const qCount = $("#qCount");
  const qText = $("#qText");
  const qOptions = $("#qOptions");
  const progress = $("#quizProgress");
  const backBtn = $("#backBtn");
  const resultBox = $("#quizResult");

  function showQuestion() {
    const item = QUIZ[current];
    qCount.textContent = `Question ${current + 1} of ${QUIZ.length}`;
    qText.textContent = item.q;
    progress.style.width = `${(current / QUIZ.length) * 100}%`;
    backBtn.style.visibility = current === 0 ? "hidden" : "visible";

    qOptions.innerHTML = "";
    item.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "option";
      btn.textContent = opt.text;
      btn.addEventListener("click", () => choose(i));
      qOptions.appendChild(btn);
    });
  }

  function choose(optionIndex) {
    answers[current] = optionIndex;
    current++;
    if (current < QUIZ.length) {
      showQuestion();
    } else {
      showResult();
    }
  }

  backBtn.addEventListener("click", () => {
    if (current > 0) {
      current--;
      answers = answers.slice(0, current);
      showQuestion();
    }
  });

  // Add up the points of every chosen answer
  function calculateScores() {
    const scores = {};
    Object.keys(FIELDS).forEach((key) => (scores[key] = 0));
    answers.forEach((optIndex, qIndex) => {
      const points = QUIZ[qIndex].options[optIndex].points;
      Object.entries(points).forEach(([field, value]) => (scores[field] += value));
    });
    return scores;
  }

  function showResult() {
    const scores = calculateScores();
    // Sort fields from highest to lowest score
    const ranked = Object.entries(scores).sort((a, b) => b[1] - a[1]);
    const topScore = ranked[0][1];
    const maxScore = topScore || 1;

    // Bug fix: two fields can share the top score -> show every tied field
    const winners = ranked.filter(([, value]) => value === topScore).map(([key]) => FIELDS[key]);
    const best = winners[0];
    const isTie = winners.length > 1;

    quizCard.style.display = "none";
    resultBox.innerHTML = `
      <div class="card result-hero" style="border-top-color:${best.color}">
        <span class="q-count">${isTie ? "It's a tie! Your best matches" : "Your best match"}</span>
        <h2>${winners.map((f) => f.name).join(" & ")}</h2>
        ${winners.map((f) => `
          <p style="margin-top:8px"><strong>${f.name}:</strong> ${f.short}<br><em>Why it fits:</em> ${f.goodFor}</p>`).join("")}
        <h3 style="margin:22px 0 8px; font-size:16px">Your scores</h3>
        ${ranked.map(([key, value]) => `
          <div class="score-row">
            <span class="label">${FIELDS[key].name}</span>
            <div class="bar"><div class="fill" style="width:${(value / maxScore) * 100}%; background:${FIELDS[key].color}"></div></div>
            <span>${value}</span>
          </div>`).join("")}
        <div class="hero-actions">
          <button class="btn btn-outline" id="retryBtn">Try again</button>
          <a class="btn btn-primary" href="visit.html">Plan a visit</a>
        </div>
      </div>
    `;
    $("#retryBtn").addEventListener("click", () => {
      current = 0;
      answers = [];
      resultBox.innerHTML = "";
      quizCard.style.display = "block";
      showQuestion();
    });
  }

  // Overview cards of all six fields
  $("#fieldGrid").innerHTML = Object.values(FIELDS).map((f) => `
    <div class="card field-card" style="--accent:${f.color}">
      <h3>${f.name}</h3>
      <p>${f.short}</p>
      <ul>${f.topics.map((t) => `<li>${t}</li>`).join("")}</ul>
    </div>
  `).join("");

  showQuestion();
}

/* =========================================================
   4. Visit Planner + FAQ (visit.html)
      - form input -> personalised checklist
      - checklist state saved in localStorage
      - FAQ accordion with keyword filter
   ========================================================= */
const STORAGE_KEY = "kentechVisitPlan";

function initPlanner() {
  const form = $("#planForm");
  if (!form) return;

  const interestGroup = $("#interestGroup");
  const output = $("#planOutput");
  const errorText = $("#formError");

  // Create one checkbox per interest
  Object.entries(INTERESTS).forEach(([key, item]) => {
    const label = document.createElement("label");
    label.className = "check";
    label.innerHTML = `<input type="checkbox" value="${key}"> ${item.label}`;
    interestGroup.appendChild(label);
  });

  // Extra stops depending on who is visiting
  const TYPE_EXTRA = {
    student: { title: "Talk to a current student", text: "Ask about classes, RC life and undergraduate research." },
    parent: { title: "Check living and dining facilities", text: "The RC and the Welfare Building show daily student life." },
    visitor: { title: "Take a walk around the main sports field", text: "The open field gives a good view of the whole campus." }
  };

  form.addEventListener("submit", (e) => {
    e.preventDefault(); // stop the page from reloading

    const name = $("#visitorName").value.trim();
    const type = $("#visitorType").value;
    const chosen = [...interestGroup.querySelectorAll("input:checked")].map((c) => c.value);

    // Validation: at least one interest must be selected
    if (chosen.length === 0) {
      errorText.textContent = "Please choose at least one thing you want to see.";
      return;
    }
    errorText.textContent = "";

    // Collect building stops without duplicates (Set keeps order)
    const stopIds = [...new Set(chosen.flatMap((key) => INTERESTS[key].stops))];
    const items = stopIds.map((id) => {
      const b = BUILDINGS.find((x) => x.id === id);
      return { title: b.name, text: b.visitTip, done: false };
    });
    items.push({ ...TYPE_EXTRA[type], done: false });

    const plan = { name, type, items };
    savePlan(plan);
    renderPlan(plan);
  });

  function savePlan(plan) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(plan));
  }

  function loadPlan() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY));
    } catch {
      return null; // broken data in storage -> start fresh
    }
  }

  function renderPlan(plan) {
    const doneCount = plan.items.filter((i) => i.done).length;
    const percent = Math.round((doneCount / plan.items.length) * 100);
    const who = plan.name ? `${escapeHTML(plan.name)}'s` : "Your";

    output.innerHTML = `
      <h3>${who} checklist</h3>
      <p class="plan-progress-text">${doneCount} / ${plan.items.length} stops done (${percent}%)</p>
      <div class="progress"><div class="progress-bar" style="width:${percent}%"></div></div>
      <div id="planList">
        ${plan.items.map((item, i) => `
          <label class="plan-item ${item.done ? "done" : ""}">
            <input type="checkbox" data-index="${i}" ${item.done ? "checked" : ""}>
            <div><h4>${item.title}</h4><p>${item.text}</p></div>
          </label>`).join("")}
      </div>
      ${percent === 100 ? `<div class="tip" style="margin-top:12px">🎉 All done! Enjoy the rest of your time at KENTECH.</div>` : ""}
      <button class="btn btn-outline" id="resetPlan" style="margin-top:16px">Reset checklist</button>
    `;

    // Tick / untick a stop -> update storage and redraw
    output.querySelectorAll("#planList input").forEach((box) => {
      box.addEventListener("change", () => {
        plan.items[box.dataset.index].done = box.checked;
        savePlan(plan);
        renderPlan(plan);
      });
    });

    $("#resetPlan").addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEY);
      form.reset();
      output.innerHTML = `<h3>Your checklist</h3><p class="section-sub" style="margin:4px 0 0">Fill in the form to create a checklist.</p>`;
    });
  }

  // If a checklist was saved before, show it again
  const saved = loadPlan();
  if (saved && Array.isArray(saved.items)) renderPlan(saved);
}

function initFAQ() {
  const list = $("#faqList");
  if (!list) return;

  list.innerHTML = FAQ.map((item) => `
    <div class="faq-item">
      <button class="faq-q" aria-expanded="false">${item.q}</button>
      <div class="faq-a"><p>${item.a}</p></div>
    </div>
  `).join("");

  // Open / close one answer at a time
  list.addEventListener("click", (e) => {
    const btn = e.target.closest(".faq-q");
    if (!btn) return;
    const item = btn.parentElement;
    const wasOpen = item.classList.contains("open");
    list.querySelectorAll(".faq-item").forEach((el) => {
      el.classList.remove("open");
      el.querySelector(".faq-q").setAttribute("aria-expanded", "false");
    });
    if (!wasOpen) {
      item.classList.add("open");
      btn.setAttribute("aria-expanded", "true");
    }
  });

  // Hide questions that don't contain the search word
  $("#faqSearch").addEventListener("input", (e) => {
    const word = e.target.value.trim().toLowerCase();
    list.querySelectorAll(".faq-item").forEach((el) => {
      el.style.display = el.textContent.toLowerCase().includes(word) ? "" : "none";
    });
  });
}

/* ---------- Start everything once the page has loaded ---------- */
document.addEventListener("DOMContentLoaded", () => {
  initNav();
  initCampus();
  initQuiz();
  initPlanner();
  initFAQ();
});
