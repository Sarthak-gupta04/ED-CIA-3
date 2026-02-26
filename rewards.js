/* ============================================================
   REWARDS.JS — Rewards & Cashback System
   ============================================================ */
const REWARDS_KEY = 'aajpagar-rewards';

const coinBalance = document.getElementById('coin-balance');
const btnRedeem = document.getElementById('btn-redeem');
const redeemMessage = document.getElementById('redeem-message');
const badgesGrid = document.getElementById('badges-grid');
const coinHistory = document.getElementById('coin-history');

let rewards = { coins: 0, history: [], badges: [], redeemed: 0 };

const BADGES = [
  { id: 'first-bill',    icon: '📱', name: 'First Bill',       desc: 'Paid your first bill',          check: r => r.history.some(h => h.action === 'bill') },
  { id: 'first-upi',     icon: '📤', name: 'UPI Pioneer',      desc: 'Made your first UPI payment',   check: r => r.history.some(h => h.action === 'upi') },
  { id: 'saver',         icon: '🏺', name: 'Smart Saver',      desc: 'Made a savings deposit',         check: r => r.history.some(h => h.action === 'savings') },
  { id: 'referrer',      icon: '🎁', name: 'Social Star',      desc: 'Referred a friend',              check: r => r.history.some(h => h.action === 'referral') },
  { id: 'streak-7',      icon: '🔥', name: '7-Day Streak',     desc: 'Logged in 7 days in a row',      check: r => (r.loginStreak || 0) >= 7 },
  { id: 'centurion',     icon: '💯', name: 'Centurion',        desc: 'Earned 100+ coins',              check: r => r.coins + r.redeemed >= 100 },
  { id: 'coupon-king',   icon: '🎟️', name: 'Coupon King',      desc: 'Used 3+ partner coupons',        check: r => (r.history.filter(h => h.action === 'coupon').length) >= 3 },
  { id: 'big-spender',   icon: '💎', name: 'Big Redeemer',     desc: 'Redeemed 500+ coins',            check: r => r.redeemed >= 500 },
];

function setMsg(el, text, type = 'neutral') {
  el.textContent = text;
  el.classList.remove('error', 'success');
  if (type === 'error') el.classList.add('error');
  if (type === 'success') el.classList.add('success');
}

function loadRewards() {
  try { rewards = { coins: 0, history: [], badges: [], redeemed: 0, ...JSON.parse(localStorage.getItem(REWARDS_KEY)) }; } catch { /* defaults */ }
}

function saveRewards() {
  localStorage.setItem(REWARDS_KEY, JSON.stringify(rewards));
}

function formatINR(v) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(v);
}

/* ---- Simulate earning coins from other features ---- */
function simulateActivity() {
  // Check localStorage for bills, UPI, savings activity and award coins not yet counted
  const billsHistory = JSON.parse(localStorage.getItem('aajpagar-bills') || '[]');
  const upiHistory = JSON.parse(localStorage.getItem('aajpagar-upi-history') || '[]');
  const goals = JSON.parse(localStorage.getItem('aajpagar-goals') || '[]');

  const countedBills = rewards.history.filter(h => h.action === 'bill').length;
  const countedUpi = rewards.history.filter(h => h.action === 'upi').length;
  const countedSavings = rewards.history.filter(h => h.action === 'savings').length;

  // Award for new bills
  const newBills = billsHistory.length - countedBills;
  for (let i = 0; i < newBills; i++) {
    rewards.coins += 10;
    rewards.history.push({ action: 'bill', coins: 10, date: new Date().toLocaleDateString('en-IN'), desc: 'Bill payment' });
  }

  // Award for new UPI
  const newUpi = upiHistory.length - countedUpi;
  for (let i = 0; i < newUpi; i++) {
    rewards.coins += 5;
    rewards.history.push({ action: 'upi', coins: 5, date: new Date().toLocaleDateString('en-IN'), desc: 'UPI payment' });
  }

  // Award for savings goals with deposits
  const totalDeposits = goals.reduce((sum, g) => sum + (g.saved > 0 ? 1 : 0), 0);
  const newSavings = totalDeposits - countedSavings;
  for (let i = 0; i < newSavings; i++) {
    rewards.coins += 8;
    rewards.history.push({ action: 'savings', coins: 8, date: new Date().toLocaleDateString('en-IN'), desc: 'Savings deposit' });
  }

  // Daily login bonus (once per day)
  const today = new Date().toDateString();
  if (rewards.lastLogin !== today) {
    rewards.coins += 2;
    rewards.history.push({ action: 'login', coins: 2, date: new Date().toLocaleDateString('en-IN'), desc: 'Daily login bonus' });
    rewards.loginStreak = (rewards.lastLogin === new Date(Date.now() - 86400000).toDateString()) ? (rewards.loginStreak || 0) + 1 : 1;
    rewards.lastLogin = today;
  }

  if (newBills || newUpi || newSavings) saveRewards();
}

/* ---- Render ---- */
function renderBalance() {
  coinBalance.textContent = rewards.coins.toLocaleString();
}

function renderBadges() {
  badgesGrid.innerHTML = '';
  BADGES.forEach(badge => {
    const earned = badge.check(rewards);
    const div = document.createElement('div');
    div.className = `badge-card ${earned ? 'badge-earned' : 'badge-locked'}`;
    div.innerHTML = `
      <span class="badge-icon">${earned ? badge.icon : '🔒'}</span>
      <strong>${badge.name}</strong>
      <span class="badge-desc">${badge.desc}</span>`;
    badgesGrid.appendChild(div);
  });
}

function renderHistory() {
  coinHistory.innerHTML = '';
  if (!rewards.history.length) {
    coinHistory.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:1.5rem;font-weight:600">Start earning coins by using AajPagar features!</p>';
    return;
  }

  rewards.history.slice().reverse().slice(0, 15).forEach(h => {
    const div = document.createElement('div');
    div.className = 'coin-history-item';
    div.innerHTML = `
      <div>
        <strong>${h.desc}</strong>
        <span class="coin-date">${h.date}</span>
      </div>
      <span class="coin-delta ${h.coins > 0 ? 'coin-plus' : 'coin-minus'}">${h.coins > 0 ? '+' : ''}${h.coins} 🪙</span>`;
    coinHistory.appendChild(div);
  });
}

/* ---- Redeem ---- */
btnRedeem.addEventListener('click', () => {
  if (rewards.coins < 100) {
    setMsg(redeemMessage, `You need at least 100 coins to redeem. You have ${rewards.coins} coins.`, 'error');
    return;
  }

  const coinsToRedeem = Math.floor(rewards.coins / 100) * 100;
  const cashback = coinsToRedeem * 0.10;

  rewards.redeemed += coinsToRedeem;
  rewards.coins -= coinsToRedeem;
  rewards.history.push({ action: 'redeem', coins: -coinsToRedeem, date: new Date().toLocaleDateString('en-IN'), desc: `Redeemed ${coinsToRedeem} coins for ${formatINR(cashback)} cashback` });

  saveRewards();
  renderAll();
  setMsg(redeemMessage, `🎉 Redeemed ${coinsToRedeem} coins for ${formatINR(cashback)} cashback! Added to your wallet.`, 'success');
});

function renderAll() {
  renderBalance();
  renderBadges();
  renderHistory();
}

/* ---- Init ---- */
loadRewards();
simulateActivity();
saveRewards();
renderAll();
