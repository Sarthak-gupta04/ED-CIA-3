/* ============================================================
   HEALTH.JS — Financial Health Score
   ============================================================ */
const WALLET_KEY = 'aajpagar-wallet';

const gaugeEl = document.getElementById('gauge');
const gaugeFill = document.getElementById('gauge-fill');
const gaugeScore = document.getElementById('gauge-score');
const gaugeRating = document.getElementById('gauge-rating');
const gaugeDesc = document.getElementById('gauge-desc');
const improveTips = document.getElementById('improve-tips');

/* ---- Gather data from all localStorage sources ---- */
function gatherData() {
  const wallet = JSON.parse(localStorage.getItem(WALLET_KEY) || '{}');
  const bills = JSON.parse(localStorage.getItem('aajpagar-bills') || '[]');
  const expenses = JSON.parse(localStorage.getItem('aajpagar-expenses') || '[]');
  const goals = JSON.parse(localStorage.getItem('aajpagar-goals') || '[]');
  const rewards = JSON.parse(localStorage.getItem('aajpagar-rewards') || '{}');

  return { wallet, bills, expenses, goals, rewards };
}

/* ---- Calculate score components (each 0-25) ---- */
function calculateScore(data) {
  const { wallet, bills, expenses, goals, rewards } = data;
  const salary = wallet.salary || 30000;

  // 1. Savings Rate (0-25)
  const totalSaved = goals.reduce((s, g) => s + (g.saved || 0), 0);
  const savingsRatio = Math.min(1, totalSaved / (salary * 0.2)); // 20% of salary = perfect
  const savingsScore = Math.round(savingsRatio * 25);

  // 2. Bill Payment Consistency (0-25)
  const billCount = bills.length;
  const billScore = Math.min(25, Math.round(billCount * 5)); // 5 bills = perfect

  // 3. Spending Discipline (0-25)
  const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
  const spendRatio = salary > 0 ? totalExpenses / salary : 0;
  // Best if spending 40-70% of salary
  let spendScore;
  if (spendRatio === 0) spendScore = 5; // no tracking = low
  else if (spendRatio <= 0.7) spendScore = 25;
  else if (spendRatio <= 0.9) spendScore = 15;
  else spendScore = 5;

  // 4. Credit Passport (0-25)
  const creditConsent = Boolean(wallet.creditConsent);
  const creditScoreVal = wallet.creditScore || 0;
  let creditScore = 0;
  if (creditConsent) creditScore += 10;
  if (creditScoreVal > 0) creditScore += Math.min(15, Math.round((creditScoreVal / 850) * 15));

  const total = savingsScore + billScore + spendScore + creditScore;

  return {
    total: Math.min(100, total),
    savings: { score: savingsScore, pct: Math.round((savingsScore / 25) * 100) },
    bills: { score: billScore, pct: Math.round((billScore / 25) * 100) },
    spending: { score: spendScore, pct: Math.round((spendScore / 25) * 100) },
    credit: { score: creditScore, pct: Math.round((creditScore / 25) * 100) },
  };
}

/* ---- Rating ---- */
function getRating(score) {
  if (score >= 80) return { label: '🌟 Excellent', color: '#22c55e', desc: 'Outstanding! You\'re managing your finances brilliantly.' };
  if (score >= 60) return { label: '👍 Good', color: '#3b82f6', desc: 'You\'re on the right track. A few improvements and you\'ll be excellent!' };
  if (score >= 40) return { label: '😐 Average', color: '#f59e0b', desc: 'There\'s room for improvement. Follow the tips below to boost your score.' };
  return { label: '📈 Needs Improvement', color: '#ef4444', desc: 'Let\'s work on your financial habits. Small changes make a big difference!' };
}

/* ---- Animate gauge ---- */
function animateGauge(score) {
  const rating = getRating(score);
  const degrees = (score / 100) * 360;

  // Animate from 0 to target
  let current = 0;
  const step = Math.max(1, Math.floor(score / 40));
  const interval = setInterval(() => {
    current = Math.min(current + step, score);
    const deg = (current / 100) * 360;

    let gradColor;
    if (current < 40) gradColor = '#ef4444';
    else if (current < 60) gradColor = '#f59e0b';
    else if (current < 80) gradColor = '#3b82f6';
    else gradColor = '#22c55e';

    gaugeFill.style.background = `conic-gradient(${gradColor} ${deg}deg, #f1f5f9 ${deg}deg)`;
    gaugeScore.textContent = current;

    if (current >= score) {
      clearInterval(interval);
      gaugeRating.textContent = rating.label;
      gaugeRating.style.color = rating.color;
      gaugeDesc.textContent = rating.desc;
    }
  }, 25);
}

/* ---- Render breakdown ---- */
function renderBreakdown(result) {
  // Savings
  document.getElementById('bd-savings-pct').textContent = result.savings.pct + '%';
  document.getElementById('bd-savings-bar').style.width = result.savings.pct + '%';
  document.getElementById('bd-savings-tip').textContent =
    result.savings.pct >= 80 ? '✅ Great savings habit!' :
    result.savings.pct >= 50 ? 'Good progress! Try to save 20% of salary.' :
    '💡 Start a Savings Jar goal to improve this score.';

  // Bills
  document.getElementById('bd-bills-pct').textContent = result.bills.pct + '%';
  document.getElementById('bd-bills-bar').style.width = result.bills.pct + '%';
  document.getElementById('bd-bills-tip').textContent =
    result.bills.pct >= 80 ? '✅ Excellent bill payment record!' :
    result.bills.pct >= 40 ? 'Keep paying bills on time via AajPagar.' :
    '💡 Pay more bills through AajPagar to improve.';

  // Spending
  document.getElementById('bd-spend-pct').textContent = result.spending.pct + '%';
  document.getElementById('bd-spend-bar').style.width = result.spending.pct + '%';
  document.getElementById('bd-spend-tip').textContent =
    result.spending.pct >= 80 ? '✅ Disciplined spending!' :
    result.spending.pct >= 40 ? 'Track expenses daily for better control.' :
    '💡 Use the Expense Tracker to monitor spending.';

  // Credit
  document.getElementById('bd-credit-pct').textContent = result.credit.pct + '%';
  document.getElementById('bd-credit-bar').style.width = result.credit.pct + '%';
  document.getElementById('bd-credit-tip').textContent =
    result.credit.pct >= 80 ? '✅ Credit Passport fully active!' :
    result.credit.pct >= 40 ? 'Keep using AajPagar Pay for a higher score.' :
    '💡 Enable Credit Passport on the dashboard for a big boost.';
}

/* ---- Render improvement tips ---- */
function renderTips(result) {
  const tips = [];

  if (result.savings.pct < 80) tips.push({ icon: '🏺', text: 'Create a savings goal and deposit regularly. Aim to save 20% of your salary.' });
  if (result.bills.pct < 80) tips.push({ icon: '📱', text: 'Pay 5+ bills through AajPagar each month to max out this score.' });
  if (result.spending.pct < 80) tips.push({ icon: '📊', text: 'Track all expenses in the Expense Tracker. Keep spending under 70% of salary.' });
  if (result.credit.pct < 80) tips.push({ icon: '🛡️', text: 'Enable Credit Passport and make regular merchant spends with AajPagar Pay.' });
  if (result.total >= 80) tips.push({ icon: '🌟', text: 'You\'re doing amazing! Maintain your habits and refer friends to earn more rewards.' });

  improveTips.innerHTML = '';
  tips.forEach(tip => {
    const div = document.createElement('div');
    div.className = 'improve-tip';
    div.innerHTML = `<span class="improve-icon">${tip.icon}</span><p>${tip.text}</p>`;
    improveTips.appendChild(div);
  });
}

/* ---- Init ---- */
const data = gatherData();
const result = calculateScore(data);
renderBreakdown(result);
renderTips(result);

// Animate after a brief delay for visual effect
setTimeout(() => animateGauge(result.total), 400);
