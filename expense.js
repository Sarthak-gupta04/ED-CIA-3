/* ============================================================
   EXPENSE.JS — Expense Tracker & Spend Analysis
   ============================================================ */
const EXP_KEY = 'aajpagar-expenses';
const WALLET_KEY = 'aajpagar-wallet';

const expForm = document.getElementById('expense-form');
const expCategory = document.getElementById('expCategory');
const expAmount = document.getElementById('expAmount');
const expNote = document.getElementById('expNote');
const expMessage = document.getElementById('expense-message');
const expList = document.getElementById('expense-list');
const donutChart = document.getElementById('donut-chart');
const donutTotal = document.getElementById('donut-total');
const chartLegend = document.getElementById('chart-legend');
const barChart = document.getElementById('bar-chart');
const expIncome = document.getElementById('exp-income');
const expSpent = document.getElementById('exp-spent');
const expRemaining = document.getElementById('exp-remaining');

const CATEGORIES = {
  food:          { label: 'Food & Dining',  icon: '🍔', color: '#f59e0b' },
  rent:          { label: 'Rent',           icon: '🏠', color: '#6366f1' },
  transport:     { label: 'Transport',      icon: '🚗', color: '#0891b2' },
  shopping:      { label: 'Shopping',       icon: '🛍️', color: '#ec4899' },
  bills:         { label: 'Bills',          icon: '📱', color: '#8b5cf6' },
  entertainment: { label: 'Entertainment',  icon: '🎬', color: '#f43f5e' },
  health:        { label: 'Health',         icon: '🏥', color: '#22c55e' },
  education:     { label: 'Education',      icon: '📚', color: '#0ea5e9' },
  other:         { label: 'Other',          icon: '📦', color: '#64748b' },
};

let expenses = [];

function formatINR(v) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(v);
}

function setMsg(el, text, type = 'neutral') {
  el.textContent = text;
  el.classList.remove('error', 'success');
  if (type === 'error') el.classList.add('error');
  if (type === 'success') el.classList.add('success');
}

function loadData() {
  try { expenses = JSON.parse(localStorage.getItem(EXP_KEY)) || []; } catch { expenses = []; }
}

function saveData() {
  localStorage.setItem(EXP_KEY, JSON.stringify(expenses));
}

function getSalary() {
  try {
    const w = JSON.parse(localStorage.getItem(WALLET_KEY));
    return w && w.salary ? w.salary : 30000;
  } catch { return 30000; }
}

/* ---- Aggregation ---- */
function getCategoryTotals() {
  const totals = {};
  expenses.forEach(e => {
    totals[e.category] = (totals[e.category] || 0) + e.amount;
  });
  return totals;
}

function getTotalSpent() {
  return expenses.reduce((sum, e) => sum + e.amount, 0);
}

/* ---- Donut Chart (CSS conic-gradient) ---- */
function renderDonut() {
  const totals = getCategoryTotals();
  const total = getTotalSpent();
  donutTotal.textContent = formatINR(total);

  if (total === 0) {
    donutChart.style.background = '#f1f5f9';
    chartLegend.innerHTML = '<p style="color:#94a3b8;font-weight:600;text-align:center">Add expenses to see your chart</p>';
    return;
  }

  // Build conic-gradient
  let gradientParts = [];
  let cumulative = 0;
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  entries.forEach(([cat, amt]) => {
    const pct = (amt / total) * 100;
    const info = CATEGORIES[cat] || { color: '#94a3b8' };
    gradientParts.push(`${info.color} ${cumulative}% ${cumulative + pct}%`);
    cumulative += pct;
  });

  donutChart.style.background = `conic-gradient(${gradientParts.join(', ')})`;

  // Legend
  chartLegend.innerHTML = '';
  entries.forEach(([cat, amt]) => {
    const info = CATEGORIES[cat] || { label: cat, icon: '📦', color: '#94a3b8' };
    const pct = Math.round((amt / total) * 100);
    const div = document.createElement('div');
    div.className = 'legend-item';
    div.innerHTML = `
      <span class="legend-dot" style="background:${info.color}"></span>
      <span class="legend-label">${info.icon} ${info.label}</span>
      <span class="legend-val">${formatINR(amt)} (${pct}%)</span>`;
    chartLegend.appendChild(div);
  });
}

/* ---- Bar Chart ---- */
function renderBarChart() {
  const totals = getCategoryTotals();
  const total = getTotalSpent();
  barChart.innerHTML = '';

  if (total === 0) {
    barChart.innerHTML = '<p style="color:#94a3b8;font-weight:600;text-align:center;padding:1rem">No data yet</p>';
    return;
  }

  const maxVal = Math.max(...Object.values(totals));
  const entries = Object.entries(totals).sort((a, b) => b[1] - a[1]);

  entries.forEach(([cat, amt]) => {
    const info = CATEGORIES[cat] || { label: cat, icon: '📦', color: '#94a3b8' };
    const pct = (amt / maxVal) * 100;
    const div = document.createElement('div');
    div.className = 'bar-row';
    div.innerHTML = `
      <span class="bar-label">${info.icon} ${info.label}</span>
      <div class="bar-track">
        <div class="bar-fill" style="width:${pct}%;background:${info.color}"></div>
      </div>
      <span class="bar-value">${formatINR(amt)}</span>`;
    barChart.appendChild(div);
  });
}

/* ---- Expense List ---- */
function renderList() {
  expList.innerHTML = '';
  if (!expenses.length) {
    expList.innerHTML = '<p style="color:#94a3b8;font-weight:600;text-align:center;padding:1.5rem">No expenses recorded yet</p>';
    return;
  }

  expenses.slice().reverse().slice(0, 20).forEach(e => {
    const info = CATEGORIES[e.category] || { label: e.category, icon: '📦', color: '#94a3b8' };
    const div = document.createElement('div');
    div.className = 'expense-item';
    div.innerHTML = `
      <div class="expense-item-left">
        <span class="expense-cat-dot" style="background:${info.color}">${info.icon}</span>
        <div>
          <strong>${info.label}</strong>
          <span class="expense-note">${e.note ? escapeHtml(e.note) : ''} · ${e.date}</span>
        </div>
      </div>
      <strong class="expense-amt">-${formatINR(e.amount)}</strong>`;
    expList.appendChild(div);
  });
}

/* ---- Summary ---- */
function renderSummary() {
  const salary = getSalary();
  const spent = getTotalSpent();
  expIncome.textContent = formatINR(salary);
  expSpent.textContent = formatINR(spent);
  expRemaining.textContent = formatINR(Math.max(0, salary - spent));
}

/* ---- Full render ---- */
function renderAll() {
  renderSummary();
  renderDonut();
  renderBarChart();
  renderList();
}

/* ---- Add expense ---- */
expForm.addEventListener('submit', e => {
  e.preventDefault();
  const category = expCategory.value;
  const amount = Number(expAmount.value);
  const note = expNote.value.trim();

  if (!category) { setMsg(expMessage, 'Select a category.', 'error'); return; }
  if (!amount || amount <= 0) { setMsg(expMessage, 'Enter a valid amount.', 'error'); return; }

  expenses.push({
    category,
    amount,
    note,
    date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
  });

  saveData();
  renderAll();
  expForm.reset();

  const info = CATEGORIES[category];
  setMsg(expMessage, `✅ ${info.icon} ${info.label}: ${formatINR(amount)} recorded!`, 'success');
});

function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* ---- Init ---- */
loadData();
renderAll();
