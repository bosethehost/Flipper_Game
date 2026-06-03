const STORAGE_KEY = "superloop-demo-state";

const routes = ["S1", "S2", "S3"];
const redeemRates = {
  cash: { label: "Cash", rate: 0.0001, suffix: "withdrawn", impact: "Bank transfer", min: 1000 },
  voucher: { label: "Voucher", rate: 0.0002, suffix: "voucher value", impact: "Local shop credit", min: 1000 },
  charity: { label: "Charity", rate: 0.0002, suffix: "donated", impact: "Approved donation", min: 1000 },
};

const quizQuestions = [
  {
    prompt: "How should Superloop treat journey credits?",
    answers: ["Client-calculated", "Server-verified", "Hidden in the UI", "Optional only"],
    correct: 1,
  },
  {
    prompt: "What’s the safest social scope for v1?",
    answers: ["Always-on public chat", "Global leaderboard chat", "Opt-in on-bus chat only", "No social controls"],
    correct: 2,
  },
  {
    prompt: "What should every redemption show?",
    answers: ["A surprise fee", "A clear receipt", "Nothing until later", "Only the total balance"],
    correct: 1,
  },
];

const fallbackState = {
  theme: "light",
  settings: {
    tracking: true,
    social: true,
    analytics: false,
    reducedMotion: false,
  },
  balance: 8240,
  pending: 120,
  weekCredit: 1020,
  lifetimeCredit: 8240,
  gamesWon: 3,
  totalKm: 6340,
  journeys: [
    { route: "S1", date: "2026-06-03T08:10:00Z", distance: 22, slc: 120, impact: 0.06, note: "Morning commute" },
    { route: "S2", date: "2026-06-02T18:35:00Z", distance: 18, slc: 100, impact: 0.05, note: "Returned home" },
    { route: "S3", date: "2026-06-02T12:20:00Z", distance: 14, slc: 90, impact: 0.04, note: "Lunch trip" },
    { route: "S1", date: "2026-06-01T08:12:00Z", distance: 22, slc: 120, impact: 0.06, note: "Morning commute" },
  ],
  redemptions: [
    { type: "charity", amount: 1000, value: 0.2, status: "Completed", detail: "Trees for Cities", date: "2026-05-29" },
    { type: "voucher", amount: 1500, value: 0.3, status: "Ready", detail: "Corner Café voucher", date: "2026-05-25" },
  ],
  activity: [
    { title: "Journey credited", detail: "Route S1 added 120 SLC", meta: "2 hours ago" },
    { title: "Game bonus paid", detail: "Quiz win added 120 SLC", meta: "Yesterday" },
    { title: "Charity donation queued", detail: "Trees for Cities donation confirmed", meta: "3 days ago" },
  ],
  game: {
    joined: false,
    answersGiven: [],
    correctCount: 0,
    bonus: 0,
    completed: false,
  },
  redemptionType: "cash",
};

const state = loadState();

const els = {
  html: document.documentElement,
  body: document.body,
  todayDate: document.getElementById("today-date"),
  nextRoute: document.getElementById("next-route"),
  balanceValue: document.getElementById("balance-value"),
  balanceCopy: document.getElementById("balance-copy"),
  weekCredit: document.getElementById("week-credit"),
  lifetimeCredit: document.getElementById("lifetime-credit"),
  pendingCredit: document.getElementById("pending-credit"),
  impactValue: document.getElementById("impact-value"),
  impactCopy: document.getElementById("impact-copy"),
  journeyCount: document.getElementById("journey-count"),
  gamesWon: document.getElementById("games-won"),
  activityFeed: document.getElementById("activity-feed"),
  journeyList: document.getElementById("journey-list"),
  redemptionList: document.getElementById("redemption-list"),
  conversionCard: document.getElementById("conversion-card"),
  redeemAmount: document.getElementById("redeem-amount"),
  confirmRedeem: document.getElementById("confirm-redeem"),
  simulateJourney: document.getElementById("simulate-journey"),
  openInvite: document.getElementById("open-invite"),
  inviteModal: document.getElementById("invite-modal"),
  closeInvite: document.getElementById("close-invite"),
  laterInvite: document.getElementById("later-invite"),
  acceptInvite: document.getElementById("accept-invite"),
  joinGame: document.getElementById("join-game"),
  skipGame: document.getElementById("skip-game"),
  lobbyStatus: document.getElementById("lobby-status"),
  participantRow: document.getElementById("participant-row"),
  quizArea: document.getElementById("quiz-area"),
  gameProgress: document.getElementById("game-progress"),
  resultsCard: document.getElementById("results-card"),
  baseScore: document.getElementById("base-score"),
  accuracyBonus: document.getElementById("accuracy-bonus"),
  totalGameBonus: document.getElementById("total-game-bonus"),
  themeToggle: document.getElementById("theme-toggle"),
  toggleTracking: document.getElementById("toggle-tracking"),
  toggleSocial: document.getElementById("toggle-social"),
  toggleAnalytics: document.getElementById("toggle-analytics"),
  toggleMotion: document.getElementById("toggle-motion"),
};

function loadState() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return structuredClone(fallbackState);
    const parsed = JSON.parse(saved);
    return {
      ...structuredClone(fallbackState),
      ...parsed,
      settings: { ...fallbackState.settings, ...(parsed.settings || {}) },
    };
  } catch {
    return structuredClone(fallbackState);
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function fmt(n) {
  return new Intl.NumberFormat("en-GB").format(Math.round(n));
}

function fmtDate(dateLike) {
  return new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    month: "short",
    day: "numeric",
  }).format(new Date(dateLike));
}

function fmtTime(dateLike) {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(dateLike));
}

function applyTheme() {
  els.html.dataset.theme = state.theme;
  els.body.classList.toggle("reduce-motion", state.settings.reducedMotion);
}

function setView(view) {
  document.querySelectorAll(".nav__item").forEach((btn) => {
    btn.classList.toggle("is-active", btn.dataset.view === view);
  });
  document.querySelectorAll(".view").forEach((panel) => {
    panel.classList.toggle("is-active", panel.dataset.viewPanel === view);
  });
}

function renderHeader() {
  els.todayDate.textContent = new Intl.DateTimeFormat("en-GB", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(new Date());
  els.nextRoute.textContent = `Next Superloop route: ${routes[0]} at 18:40`;
}

function renderDashboard() {
  els.balanceValue.textContent = fmt(state.balance);
  els.balanceCopy.textContent = `You’ve earned credits from ${state.journeys.length} journeys and ${state.gamesWon} games.`;
  els.weekCredit.textContent = fmt(state.weekCredit);
  els.lifetimeCredit.textContent = fmt(state.lifetimeCredit);
  els.pendingCredit.textContent = fmt(state.pending);
  els.impactValue.textContent = `${(state.totalKm * 0.000303).toFixed(2)}t CO₂`;
  els.impactCopy.textContent = `Estimated from ${fmt(state.totalKm)} km travelled on eligible routes.`;
  els.journeyCount.textContent = fmt(state.journeys.length);
  els.gamesWon.textContent = fmt(state.gamesWon);

  els.activityFeed.innerHTML = state.activity
    .map(
      (item) => `
      <article class="feed-item">
        <strong>${item.title}</strong>
        <p class="muted">${item.detail}</p>
        <span class="muted">${item.meta}</span>
      </article>`,
    )
    .join("");
}

function renderJourneys(filter = "all") {
  const journeys = filter === "all" ? state.journeys : state.journeys.filter((journey) => journey.route === filter);
  const rows = journeys
    .map(
      (journey) => `
        <div class="journey-row">
          <strong>${journey.route}</strong>
          <span>${fmtDate(journey.date)} · ${fmtTime(journey.date)}</span>
          <span>${fmt(journey.distance)} km · ${journey.note}</span>
          <strong>${fmt(journey.slc)} SLC</strong>
          <span>${journey.impact.toFixed(2)}t</span>
        </div>`,
    )
    .join("");

  els.journeyList.innerHTML = `
    <div class="table-head">
      <span>Route</span>
      <span>Date</span>
      <span>Trip</span>
      <span>Credit</span>
      <span>Impact</span>
    </div>
    ${rows || `<div class="feed-item"><strong>No journeys found</strong><p class="muted">Try a different filter.</p></div>`}
  `;
}

function renderParticipants() {
  const participants = ["Aisha", "Callum", "Mina", "Dylan", "You", "Leila"];
  els.participantRow.innerHTML = participants
    .map(
      (name, index) => `
      <div class="participant">
        <strong>${name}</strong>
        <span>${index % 2 === 0 ? "Ready" : "Waiting"}</span>
      </div>`,
    )
    .join("");
}

function renderQuiz() {
  els.quizArea.innerHTML = quizQuestions
    .map((question, questionIndex) => {
      const answered = state.game.answersGiven[questionIndex] !== undefined;
      return `
        <article class="question-card">
          <h4>${questionIndex + 1}. ${question.prompt}</h4>
          <div class="answer-grid">
            ${question.answers
              .map(
                (answer, answerIndex) => `
                  <button
                    class="answer-btn ${answered && answerIndex === question.correct ? "correct" : ""} ${answered && state.game.answersGiven[questionIndex] === answerIndex && answerIndex !== question.correct ? "wrong" : ""}"
                    data-question="${questionIndex}"
                    data-answer="${answerIndex}"
                    ${answered ? "disabled" : ""}
                  >
                    ${answer}
                  </button>`,
              )
              .join("")}
          </div>
        </article>`;
    })
    .join("");

  els.gameProgress.textContent = `${state.game.answersGiven.length} / ${quizQuestions.length}`;
  els.baseScore.textContent = fmt(state.game.answersGiven.length * 50);
  els.accuracyBonus.textContent = fmt(state.game.correctCount * 40);
  els.totalGameBonus.textContent = `${fmt(state.game.bonus)} SLC`;
  els.lobbyStatus.textContent = state.game.joined ? "In lobby" : "Waiting";
  els.joinGame.textContent = state.game.completed ? "Replay game" : state.game.joined ? "In game" : "Join game";
  els.resultsCard.querySelector("p").textContent = state.game.completed
    ? "Nice work — your bonus has been credited and added to the activity feed."
    : "Finish the quiz to earn your game bonus and receipt.";
}

function renderRedemptions() {
  els.redemptionList.innerHTML = state.redemptions
    .map(
      (item) => `
      <article class="redemption-item">
        <strong>${redeemRates[item.type].label} · ${fmt(item.amount)} SLC</strong>
        <p class="muted">${item.detail}</p>
        <p class="muted">${item.status} · ${item.date}</p>
        <strong>${item.type === "cash" ? `£${item.value.toFixed(2)}` : `£${item.value.toFixed(2)} value`}</strong>
      </article>`,
    )
    .join("");
}

function renderConversion() {
  const type = state.redemptionType;
  const amount = Number(els.redeemAmount.value || 0);
  const config = redeemRates[type];
  const value = amount * config.rate;
  els.conversionCard.innerHTML = `
    <strong>${config.label} redemption</strong>
    <p class="muted">Rate: 1,000 SLC = £${(config.rate * 1000).toFixed(2)}</p>
    <p class="muted">Minimum: ${fmt(config.min)} SLC</p>
    <p><strong>${fmt(amount)} SLC</strong> → <strong>£${value.toFixed(2)}</strong></p>
    <p class="muted">${config.impact} · ${config.suffix}</p>
  `;
}

function syncSettingsUI() {
  els.toggleTracking.checked = state.settings.tracking;
  els.toggleSocial.checked = state.settings.social;
  els.toggleAnalytics.checked = state.settings.analytics;
  els.toggleMotion.checked = state.settings.reducedMotion;
}

function persistAndRerender() {
  saveState();
  applyTheme();
  renderDashboard();
  renderJourneys(currentFilter);
  renderParticipants();
  renderQuiz();
  renderRedemptions();
  renderConversion();
  syncSettingsUI();
}

let currentFilter = "all";

function openInvite() {
  els.inviteModal.hidden = false;
}

function closeInvite() {
  els.inviteModal.hidden = true;
}

function addActivity(title, detail, meta) {
  state.activity.unshift({ title, detail, meta });
  state.activity = state.activity.slice(0, 6);
}

function simulateJourney() {
  const route = routes[Math.floor(Math.random() * routes.length)];
  const distance = route === "S1" ? 22 : route === "S2" ? 18 : 14;
  const slc = route === "S1" ? 120 : route === "S2" ? 100 : 90;
  const impact = Number((distance * 0.0024).toFixed(2));
  const journey = {
    route,
    date: new Date().toISOString(),
    distance,
    slc,
    impact,
    note: "Auto-credited journey",
  };
  state.journeys.unshift(journey);
  state.balance += slc;
  state.weekCredit += slc;
  state.lifetimeCredit += slc;
  state.totalKm += distance;
  addActivity("Journey credited", `Route ${route} added ${fmt(slc)} SLC`, "Just now");
  persistAndRerender();
}

function joinGame() {
  state.game.joined = true;
  if (state.game.completed) {
    state.game.answersGiven = [];
    state.game.correctCount = 0;
    state.game.bonus = 0;
    state.game.completed = false;
  }
  addActivity("Lobby joined", "You joined the S1 quiz lobby", "Just now");
  persistAndRerender();
}

function finishGame() {
  const base = state.game.answersGiven.length * 50;
  const accuracy = state.game.correctCount * 40;
  const bonus = 120 + base + accuracy;
  state.game.bonus = bonus;
  state.game.completed = true;
  state.game.joined = false;
  state.balance += bonus;
  state.gamesWon += 1;
  addActivity("Game bonus paid", `Quiz win added ${fmt(bonus)} SLC`, "Just now");
  persistAndRerender();
}

function answerQuestion(questionIndex, answerIndex) {
  if (state.game.answersGiven[questionIndex] !== undefined) return;
  state.game.answersGiven[questionIndex] = answerIndex;
  if (answerIndex === quizQuestions[questionIndex].correct) {
    state.game.correctCount += 1;
  }
  if (state.game.answersGiven.length === quizQuestions.length) {
    finishGame();
    return;
  }
  persistAndRerender();
}

function confirmRedemption() {
  const amount = Number(els.redeemAmount.value);
  const config = redeemRates[state.redemptionType];
  if (!Number.isFinite(amount) || amount < config.min) {
    alert(`Minimum redemption is ${config.min} SLC.`);
    return;
  }
  if (amount > state.balance) {
    alert("You do not have enough SLC for this redemption.");
    return;
  }

  const value = amount * config.rate;
  state.balance -= amount;
  state.redemptions.unshift({
    type: state.redemptionType,
    amount,
    value,
    status: "Completed",
    detail:
      state.redemptionType === "cash"
        ? "Bank transfer queued"
        : state.redemptionType === "voucher"
          ? "Voucher code generated"
          : "Donation receipt issued",
    date: new Date().toISOString().slice(0, 10),
  });
  addActivity(
    `${config.label} redeemed`,
    `${fmt(amount)} SLC converted into ${state.redemptionType === "cash" ? `£${value.toFixed(2)}` : `${config.impact}`}`,
    "Just now",
  );
  persistAndRerender();
}

function applyGameJoinState() {
  if (state.game.completed) {
    els.joinGame.textContent = "Replay game";
  } else if (state.game.joined) {
    els.joinGame.textContent = "In game";
  } else {
    els.joinGame.textContent = "Join game";
  }
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => {
    setView(button.dataset.view);
    if (button.dataset.view === "play") {
      renderQuiz();
    }
  });
});

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    if (button.dataset.action === "add-journey") simulateJourney();
  });
});

document.querySelectorAll("[data-filter]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-filter]").forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");
    currentFilter = button.dataset.filter;
    renderJourneys(currentFilter);
  });
});

document.querySelectorAll("[data-redeem-type]").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll("[data-redeem-type]").forEach((chip) => chip.classList.remove("is-active"));
    button.classList.add("is-active");
    state.redemptionType = button.dataset.redeemType;
    renderConversion();
    saveState();
  });
});

els.simulateJourney.addEventListener("click", simulateJourney);
els.openInvite.addEventListener("click", openInvite);
els.closeInvite.addEventListener("click", closeInvite);
els.laterInvite.addEventListener("click", closeInvite);
els.acceptInvite.addEventListener("click", () => {
  closeInvite();
  setView("play");
  joinGame();
});
els.joinGame.addEventListener("click", joinGame);
els.skipGame.addEventListener("click", () => {
  state.game.joined = false;
  addActivity("Invite skipped", "No pressure, no penalty.", "Just now");
  persistAndRerender();
});
els.redeemAmount.addEventListener("input", renderConversion);
els.confirmRedeem.addEventListener("click", confirmRedemption);
els.themeToggle.addEventListener("click", () => {
  state.theme = state.theme === "light" ? "dark" : "light";
  persistAndRerender();
});
els.toggleTracking.addEventListener("change", () => {
  state.settings.tracking = els.toggleTracking.checked;
  saveState();
});
els.toggleSocial.addEventListener("change", () => {
  state.settings.social = els.toggleSocial.checked;
  saveState();
});
els.toggleAnalytics.addEventListener("change", () => {
  state.settings.analytics = els.toggleAnalytics.checked;
  saveState();
});
els.toggleMotion.addEventListener("change", () => {
  state.settings.reducedMotion = els.toggleMotion.checked;
  persistAndRerender();
});

els.quizArea.addEventListener("click", (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) return;
  const questionIndex = Number(target.dataset.question);
  const answerIndex = Number(target.dataset.answer);
  answerQuestion(questionIndex, answerIndex);
});

els.inviteModal.addEventListener("click", (event) => {
  if (event.target === els.inviteModal) closeInvite();
});

applyTheme();
renderHeader();
renderDashboard();
renderJourneys();
renderParticipants();
renderQuiz();
renderRedemptions();
renderConversion();
syncSettingsUI();
applyGameJoinState();

window.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !els.inviteModal.hidden) {
    closeInvite();
  }
});
