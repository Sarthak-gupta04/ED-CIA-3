const STORAGE_KEY = 'aajpagar-wallet';

const withdrawForm = document.getElementById('withdraw-form');
const withdrawMessage = document.getElementById('withdraw-message');
const historyList = document.getElementById('history-list');
const spendForm = document.getElementById('spend-form');
const spendMessage = document.getElementById('spend-message');
const spendAmountInput = document.getElementById('spendAmount');
const offersList = document.getElementById('offers-list');
const marketplaceMessage = document.getElementById('marketplace-message');
const creditConsent = document.getElementById('creditConsent');

const outCompany = document.getElementById('out-company');
const outEmployee = document.getElementById('out-employee');
const outEmployeeId = document.getElementById('out-employee-id');
const outSalary = document.getElementById('out-salary');
const outLimit = document.getElementById('out-limit');
const outAvailable = document.getElementById('out-available');
const outWithdrawn = document.getElementById('out-withdrawn');
const outSpend = document.getElementById('out-spend');
const outSpendTx = document.getElementById('out-spend-tx');
const outConsent = document.getElementById('out-consent');
const outCreditScore = document.getElementById('out-credit-score');

let state = {
  companyName: '',
  employeeName: '',
  employeeId: '',
  salary: 0,
  limit: 0,
  withdrawn: 0,
  history: [],
  merchantSpend: 0,
  spendTxCount: 0,
  marketplaceLeads: {
    'micro-insurance': false,
    'wealth-starter': false,
  },
  creditConsent: false,
  creditScore: null,
};

function formatINR(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function setMessage(element, text, type = 'neutral') {
  element.textContent = text;
  element.classList.remove('error', 'success');

  if (type === 'error') {
    element.classList.add('error');
  }

  if (type === 'success') {
    element.classList.add('success');
  }
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    window.location.href = 'index.html';
    return;
  }

  try {
    const parsed = JSON.parse(saved);

    if (!parsed || !parsed.employeeId || !(parsed.salary > 0)) {
      window.location.href = 'index.html';
      return;
    }

    state = {
      ...state,
      ...parsed,
    };
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    window.location.href = 'index.html';
  }
}

function getAvailableAmount() {
  return Number((state.limit - state.withdrawn).toFixed(2));
}

function renderHistory() {
  historyList.innerHTML = '';

  if (!state.history.length) {
    const item = document.createElement('li');
    item.textContent = 'No withdrawals yet.';
    item.className = 'history-empty';
    historyList.appendChild(item);
    return;
  }

  state.history
    .slice()
    .reverse()
    .forEach((entry) => {
      const item = document.createElement('li');
      item.className = 'history-item';
      item.innerHTML = `<span>${entry.date}</span><strong>${formatINR(entry.amount)}</strong>`;
      historyList.appendChild(item);
    });
}

function renderWallet() {
  outCompany.textContent = state.companyName;
  outEmployee.textContent = state.employeeName;
  outEmployeeId.textContent = state.employeeId;
  outSalary.textContent = formatINR(state.salary);
  outLimit.textContent = formatINR(state.limit);
  outAvailable.textContent = formatINR(getAvailableAmount());
  outWithdrawn.textContent = formatINR(state.withdrawn);
  outSpend.textContent = formatINR(state.merchantSpend || 0);
  outSpendTx.textContent = String(state.spendTxCount || 0);

  // Avatar — first letter of employee name
  const avatarEl = document.getElementById('avatar');
  if (avatarEl) {
    avatarEl.textContent = (state.employeeName || '?').charAt(0).toUpperCase();
  }

  // Greeting name — time-based greeting, keep the span intact
  const greetNameEl = document.querySelector('.greeting-name');
  if (greetNameEl) {
    const hour = new Date().getHours();
    const timeGreet = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';
    // Only update the text before the span
    const nameSpan = greetNameEl.querySelector('#out-employee');
    if (nameSpan) {
      greetNameEl.childNodes[0].textContent = `${timeGreet}, `;
    }
  }

  // Balance bar — shows percentage of limit still available
  const balanceBar = document.getElementById('balance-bar');
  if (balanceBar) {
    const pct = state.limit > 0 ? ((getAvailableAmount() / state.limit) * 100) : 100;
    balanceBar.style.width = pct.toFixed(1) + '%';
  }

  const consentGranted = Boolean(state.creditConsent);
  creditConsent.checked = consentGranted;
  outConsent.textContent = consentGranted ? 'Granted' : 'Not Granted';
  outCreditScore.textContent = consentGranted && state.creditScore ? String(state.creditScore) : '--';

  const offerButtons = offersList.querySelectorAll('.offer-btn');
  offerButtons.forEach((button) => {
    const offer = button.dataset.offer;
    const enabled = Boolean(state.marketplaceLeads?.[offer]);
    button.classList.toggle('active', enabled);

    // Update the strong text inside the button (keep icon + description intact)
    const strongEl = button.querySelector('strong');
    if (strongEl) {
      strongEl.textContent = enabled
        ? `✓ ${offer === 'micro-insurance' ? 'Micro-Insurance Activated' : 'Wealth SIP Activated'}`
        : offer === 'micro-insurance'
          ? 'Activate Micro-Insurance'
          : 'Activate Wealth Starter SIP';
    }
  });

  renderHistory();
}

function calculateCreditScore() {
  const salaryBand = Math.min(100, Math.round((state.salary / 1000) * 3));
  const withdrawalDiscipline = Math.max(0, 100 - Math.round((state.withdrawn / Math.max(state.limit, 1)) * 45));
  const spendBehavior = Math.min(100, Math.round((state.spendTxCount || 0) * 6));
  const base = 550;

  return Math.min(850, base + Math.round((salaryBand + withdrawalDiscipline + spendBehavior) * 1.15));
}

withdrawForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const amount = Number(withdrawForm.withdrawAmount.value);
  const available = getAvailableAmount();

  if (!amount || amount <= 0) {
    setMessage(withdrawMessage, 'Enter a valid withdrawal amount.', 'error');
    return;
  }

  if (amount > available) {
    setMessage(
      withdrawMessage,
      `You can withdraw up to ${formatINR(available)} only (50% salary limit).`,
      'error',
    );
    return;
  }

  state.withdrawn = Number((state.withdrawn + amount).toFixed(2));
  state.history.push({
    amount,
    date: new Date().toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
  });

  saveState();
  renderWallet();
  withdrawForm.reset();
  setMessage(withdrawMessage, `Success! ${formatINR(amount)} transferred. Charges paid: ₹0.00`, 'success');
});

spendForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const spendValue = Number(spendAmountInput.value);

  if (!spendValue || spendValue <= 0) {
    setMessage(spendMessage, 'Enter a valid merchant spend amount.', 'error');
    return;
  }

  state.merchantSpend = Number((state.merchantSpend + spendValue).toFixed(2));
  state.spendTxCount = Number((state.spendTxCount || 0) + 1);

  if (state.creditConsent) {
    state.creditScore = calculateCreditScore();
  }

  saveState();
  renderWallet();
  spendForm.reset();
  setMessage(spendMessage, `Merchant spend added: ${formatINR(spendValue)}.`, 'success');
});

offersList.addEventListener('click', (event) => {
  const target = event.target;
  if (!(target instanceof HTMLButtonElement)) {
    return;
  }

  const offer = target.dataset.offer;
  if (!offer) {
    return;
  }

  state.marketplaceLeads = {
    ...state.marketplaceLeads,
    [offer]: true,
  };

  saveState();
  renderWallet();
  setMessage(
    marketplaceMessage,
    offer === 'micro-insurance'
      ? 'Micro-Insurance lead captured. Our partner will contact the employee.'
      : 'Wealth Starter SIP lead captured. Investment partner callback initiated.',
    'success',
  );
});

creditConsent.addEventListener('change', () => {
  state.creditConsent = creditConsent.checked;
  state.creditScore = state.creditConsent ? calculateCreditScore() : null;

  saveState();
  renderWallet();
});

loadState();
renderWallet();
renderTips();
initReferral();
setMessage(withdrawMessage, 'You pay ₹0.00 on every withdrawal.', 'success');
setMessage(spendMessage, 'Track wallet/card merchant usage here.', 'neutral');

/* ============================================================
   FINANCIAL TIPS CAROUSEL
   ============================================================ */
function renderTips() {
  const carousel = document.getElementById('tips-carousel');
  if (!carousel) return;

  const tips = [
    { icon: '💰', title: 'Save First, Spend Later', text: 'Transfer at least 10% of your salary to savings the moment you receive it.', color: 'tip-green' },
    { icon: '📊', title: 'Track Every Rupee', text: 'Use AajPagar\'s spending tracker to know where your money goes each month.', color: 'tip-violet' },
    { icon: '🛡️', title: 'Build an Emergency Fund', text: 'Aim for 3 months of expenses as a safety net before investing elsewhere.', color: 'tip-cyan' },
    { icon: '🚫', title: 'Avoid High-Interest Debt', text: 'Stay away from payday loans charging 30%+ interest. AajPagar charges ₹0!', color: 'tip-amber' },
    { icon: '📱', title: 'Go Digital', text: 'Use UPI for payments to get cashback offers and avoid carrying cash.', color: 'tip-green' },
    { icon: '🎯', title: 'Set Savings Goals', text: 'People who set specific goals save 2x more. Try our Savings Jar feature!', color: 'tip-violet' },
  ];

  carousel.innerHTML = '';
  tips.forEach(tip => {
    const card = document.createElement('div');
    card.className = `tip-card ${tip.color}`;
    card.innerHTML = `
      <div class="tip-card-icon">${tip.icon}</div>
      <h4>${tip.title}</h4>
      <p>${tip.text}</p>`;
    carousel.appendChild(card);
  });
}

/* ============================================================
   REFERRAL SYSTEM
   ============================================================ */
function initReferral() {
  const codeEl = document.getElementById('referral-code');
  const btnCopy = document.getElementById('btn-copy-referral');
  const btnShare = document.getElementById('btn-share-whatsapp');

  if (!codeEl) return;

  // Generate referral code from employee ID
  const empId = (state.employeeId || 'USER').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 4);
  const code = 'AAJP-' + (empId || 'XXXX') + Math.floor(Math.random() * 90 + 10);
  codeEl.textContent = code;

  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      navigator.clipboard.writeText(code).then(() => {
        btnCopy.querySelector('span').textContent = 'Copied!';
        setTimeout(() => { btnCopy.querySelector('span').textContent = 'Copy Code'; }, 1500);
      }).catch(() => {
        const ta = document.createElement('textarea');
        ta.value = code;
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
        btnCopy.querySelector('span').textContent = 'Copied!';
        setTimeout(() => { btnCopy.querySelector('span').textContent = 'Copy Code'; }, 1500);
      });
    });
  }

  if (btnShare) {
    btnShare.addEventListener('click', () => {
      const msg = encodeURIComponent(
        `Hey! I use AajPagar to access my earned wages instantly with ZERO fees. Use my referral code ${code} and we both get ₹50 credit! 🎉\n\nDownload now: https://aajpagar.app`
      );
      window.open(`https://wa.me/?text=${msg}`, '_blank');
    });
  }
}
