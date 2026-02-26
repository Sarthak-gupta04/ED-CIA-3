/* ============================================================
   SAVINGS.JS — Savings Jar
   ============================================================ */
const GOALS_KEY = 'aajpagar-goals';

const goalForm = document.getElementById('goal-form');
const goalNameInput = document.getElementById('goalName');
const goalTargetInput = document.getElementById('goalTarget');
const goalMessage = document.getElementById('goal-message');
const goalsList = document.getElementById('goals-list');
const presetChips = document.querySelectorAll('.preset-chip');

let goals = [];

function formatINR(v) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(v);
}

function setMsg(el, text, type = 'neutral') {
  el.textContent = text;
  el.classList.remove('error', 'success');
  if (type === 'error') el.classList.add('error');
  if (type === 'success') el.classList.add('success');
}

function loadGoals() {
  try { goals = JSON.parse(localStorage.getItem(GOALS_KEY)) || []; } catch { goals = []; }
}

function saveGoals() {
  localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
}

function generateId() {
  return 'g_' + Date.now() + '_' + Math.random().toString(36).slice(2, 6);
}

/* ---- Render all goal cards ---- */
function renderGoals() {
  goalsList.innerHTML = '';

  if (!goals.length) {
    goalsList.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:2rem 0;font-weight:600">No savings goals yet. Create one above! 🏺</p>';
    return;
  }

  goals.forEach(goal => {
    const pct = Math.min(100, Math.round((goal.saved / goal.target) * 100));
    const reached = pct >= 100;
    const card = document.createElement('div');
    card.className = 'goal-card';
    card.innerHTML = `
      <div class="goal-card-head">
        <h3>${escapeHtml(goal.name)}</h3>
        <span class="goal-pct">${pct}%</span>
      </div>
      <div class="goal-jar">
        <div class="goal-jar-fill" style="width:${pct}%"></div>
      </div>
      <div class="goal-stats">
        <span>Saved: <strong>${formatINR(goal.saved)}</strong></span>
        <span>Target: <strong>${formatINR(goal.target)}</strong></span>
      </div>
      ${reached
        ? '<div class="goal-reached">🎉 Goal Reached!</div>'
        : `<form class="goal-deposit-form" data-id="${goal.id}">
            <div class="input-group compact">
              <span class="input-icon">₹</span>
              <input type="number" min="1" step="1" placeholder="Deposit ₹" required />
            </div>
            <button class="btn btn-secondary btn-sm" type="submit">+ Add</button>
          </form>`
      }
      <button class="btn-danger-sm" data-delete="${goal.id}">🗑️ Remove Goal</button>
    `;
    goalsList.appendChild(card);
  });

  // Bind deposit forms
  goalsList.querySelectorAll('.goal-deposit-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const id = form.dataset.id;
      const input = form.querySelector('input');
      const amount = Number(input.value);
      if (!amount || amount <= 0) return;

      const goal = goals.find(g => g.id === id);
      if (!goal) return;

      goal.saved = Math.min(goal.target, Number((goal.saved + amount).toFixed(2)));
      saveGoals();
      renderGoals();
    });
  });

  // Bind delete buttons
  goalsList.querySelectorAll('.btn-danger-sm').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.delete;
      goals = goals.filter(g => g.id !== id);
      saveGoals();
      renderGoals();
    });
  });
}

/* ---- Create goal ---- */
goalForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = goalNameInput.value.trim();
  const target = Number(goalTargetInput.value);

  if (!name) { setMsg(goalMessage, 'Enter a goal name.', 'error'); return; }
  if (!target || target < 100) { setMsg(goalMessage, 'Target must be at least ₹100.', 'error'); return; }

  goals.push({ id: generateId(), name, target, saved: 0 });
  saveGoals();
  renderGoals();
  goalForm.reset();
  setMsg(goalMessage, `🎯 "${name}" goal created! Start saving now.`, 'success');
});

/* ---- Preset chips ---- */
presetChips.forEach(chip => {
  chip.addEventListener('click', () => {
    goalNameInput.value = chip.dataset.name;
    goalTargetInput.value = chip.dataset.target;
    goalNameInput.focus();
  });
});

/* ---- Utility ---- */
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/* ---- INIT ---- */
loadGoals();
renderGoals();
