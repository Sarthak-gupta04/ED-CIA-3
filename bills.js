/* ============================================================
   BILLS.JS — Bill Payments & Recharges
   ============================================================ */
const BILLS_KEY = 'aajpagar-bills';

const categoryCards = document.querySelectorAll('.category-card');
const billForm = document.getElementById('bill-form');
const billFormTitle = document.getElementById('bill-form-title');
const billerIdInput = document.getElementById('billerId');
const billAmountInput = document.getElementById('billAmount');
const billMessage = document.getElementById('bill-message');
const billHistoryList = document.getElementById('bill-history-list');

const CATEGORIES = {
  mobile:      { label: 'Mobile Recharge', icon: '📱', placeholder: 'Enter 10-digit mobile number' },
  electricity: { label: 'Electricity',     icon: '💡', placeholder: 'Enter consumer number' },
  dth:         { label: 'DTH',             icon: '📺', placeholder: 'Enter subscriber ID' },
  water:       { label: 'Water',           icon: '💧', placeholder: 'Enter consumer number' },
  gas:         { label: 'Gas',             icon: '🔥', placeholder: 'Enter customer ID' },
  broadband:   { label: 'Broadband',       icon: '🌐', placeholder: 'Enter account number' },
};

let selectedCategory = 'mobile';
let billHistory = [];

function formatINR(v) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(v);
}

function setMessage(el, text, type = 'neutral') {
  el.textContent = text;
  el.classList.remove('error', 'success');
  if (type === 'error') el.classList.add('error');
  if (type === 'success') el.classList.add('success');
}

function loadHistory() {
  try {
    billHistory = JSON.parse(localStorage.getItem(BILLS_KEY)) || [];
  } catch { billHistory = []; }
}

function saveHistory() {
  localStorage.setItem(BILLS_KEY, JSON.stringify(billHistory));
}

function selectCategory(cat) {
  selectedCategory = cat;
  categoryCards.forEach(c => c.classList.toggle('active', c.dataset.category === cat));
  const info = CATEGORIES[cat];
  billFormTitle.textContent = `${info.icon} ${info.label}`;
  billerIdInput.placeholder = info.placeholder;
  billerIdInput.value = '';
  billAmountInput.value = '';
  billMessage.textContent = '';
}

function renderHistory() {
  billHistoryList.innerHTML = '';
  if (!billHistory.length) {
    const li = document.createElement('li');
    li.textContent = 'No bill payments yet.';
    li.className = 'history-empty';
    billHistoryList.appendChild(li);
    return;
  }
  billHistory.slice().reverse().forEach(entry => {
    const li = document.createElement('li');
    li.className = 'history-item';
    const catInfo = CATEGORIES[entry.category] || { icon: '📄', label: entry.category };
    li.innerHTML = `
      <div style="display:flex;align-items:center;gap:0.5rem">
        <span style="font-size:1.2rem">${catInfo.icon}</span>
        <div>
          <strong style="font-size:0.88rem">${catInfo.label}</strong>
          <span style="display:block;font-size:0.75rem;color:#94a3b8">${entry.billerId} · ${entry.date}</span>
        </div>
      </div>
      <strong style="color:#16a34a">${formatINR(entry.amount)}</strong>`;
    billHistoryList.appendChild(li);
  });
}

// EVENT — Category click
categoryCards.forEach(card => {
  card.addEventListener('click', () => selectCategory(card.dataset.category));
});

// EVENT — Form submit
billForm.addEventListener('submit', e => {
  e.preventDefault();
  const billerId = billerIdInput.value.trim();
  const amount = Number(billAmountInput.value);

  if (!billerId) { setMessage(billMessage, 'Please enter the biller ID / number.', 'error'); return; }
  if (!amount || amount <= 0) { setMessage(billMessage, 'Please enter a valid amount.', 'error'); return; }

  const entry = {
    category: selectedCategory,
    billerId,
    amount,
    date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
  };

  billHistory.push(entry);
  saveHistory();
  renderHistory();
  billForm.reset();

  const catInfo = CATEGORIES[selectedCategory];
  setMessage(billMessage, `✅ ${catInfo.label} payment of ${formatINR(amount)} successful! Zero fee charged.`, 'success');
});

// INIT
loadHistory();
renderHistory();
selectCategory('mobile');
