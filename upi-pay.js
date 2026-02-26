/* ============================================================
   UPI-PAY.JS — UPI / QR Pay
   ============================================================ */
const UPI_HISTORY_KEY = 'aajpagar-upi-history';
const WALLET_KEY = 'aajpagar-wallet';

const upiIdDisplay = document.getElementById('upi-id-display');
const btnCopyUpi = document.getElementById('btn-copy-upi');
const qrUpload = document.getElementById('qr-upload');
const btnCamera = document.getElementById('btn-camera');
const qrMessage = document.getElementById('qr-message');
const qrPreview = document.getElementById('qr-preview');
const qrPreviewImg = document.getElementById('qr-preview-img');
const upiManualForm = document.getElementById('upi-manual-form');
const upiIdInput = document.getElementById('upiIdInput');
const upiAmountInput = document.getElementById('upiAmountInput');
const upiMessage = document.getElementById('upi-message');
const contactsGrid = document.getElementById('contacts-grid');

let upiHistory = [];

function formatINR(v) {
  return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 2 }).format(v);
}

function setMsg(el, text, type = 'neutral') {
  el.textContent = text;
  el.classList.remove('error', 'success');
  if (type === 'error') el.classList.add('error');
  if (type === 'success') el.classList.add('success');
}

function loadData() {
  try { upiHistory = JSON.parse(localStorage.getItem(UPI_HISTORY_KEY)) || []; } catch { upiHistory = []; }
}

function saveData() {
  localStorage.setItem(UPI_HISTORY_KEY, JSON.stringify(upiHistory));
}

/* ---- Generate UPI ID from wallet state ---- */
function generateUpiId() {
  try {
    const wallet = JSON.parse(localStorage.getItem(WALLET_KEY));
    if (wallet && wallet.employeeId) {
      return wallet.employeeId.toLowerCase().replace(/\s+/g, '') + '@aajpagar';
    }
  } catch { /* fallback */ }
  return 'user@aajpagar';
}

/* ---- Copy UPI ID ---- */
btnCopyUpi.addEventListener('click', () => {
  const upi = upiIdDisplay.textContent;
  navigator.clipboard.writeText(upi).then(() => {
    btnCopyUpi.textContent = '✅ Copied!';
    setTimeout(() => { btnCopyUpi.textContent = '📋 Copy'; }, 1500);
  }).catch(() => {
    /* Fallback for older browsers */
    const ta = document.createElement('textarea');
    ta.value = upi;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    btnCopyUpi.textContent = '✅ Copied!';
    setTimeout(() => { btnCopyUpi.textContent = '📋 Copy'; }, 1500);
  });
});

/* ---- QR Upload ---- */
qrUpload.addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = ev => {
    qrPreviewImg.src = ev.target.result;
    qrPreview.classList.remove('hidden');
    setMsg(qrMessage, '✅ QR image uploaded! Ready to pay.', 'success');
  };
  reader.readAsDataURL(file);
});

/* ---- Camera button ---- */
btnCamera.addEventListener('click', () => {
  // On mobile this will open camera; on desktop it falls back to file picker
  const cameraInput = document.createElement('input');
  cameraInput.type = 'file';
  cameraInput.accept = 'image/*';
  cameraInput.capture = 'environment';
  cameraInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      qrPreviewImg.src = ev.target.result;
      qrPreview.classList.remove('hidden');
      setMsg(qrMessage, '✅ QR captured from camera! Ready to pay.', 'success');
    };
    reader.readAsDataURL(file);
  });
  cameraInput.click();
});

/* ---- Manual UPI form ---- */
upiManualForm.addEventListener('submit', e => {
  e.preventDefault();
  const receiverUpi = upiIdInput.value.trim();
  const amount = Number(upiAmountInput.value);

  if (!receiverUpi || !receiverUpi.includes('@')) {
    setMsg(upiMessage, 'Enter a valid UPI ID (e.g. name@upi).', 'error');
    return;
  }
  if (!amount || amount <= 0) {
    setMsg(upiMessage, 'Enter a valid amount.', 'error');
    return;
  }

  const entry = {
    to: receiverUpi,
    amount,
    date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
  };

  upiHistory.push(entry);
  saveData();
  upiManualForm.reset();
  setMsg(upiMessage, `✅ ${formatINR(amount)} sent to ${receiverUpi} successfully!`, 'success');
  renderContacts();
});

/* ---- Render recent contacts ---- */
const GRADIENTS = [
  'linear-gradient(135deg,#f59e0b,#ef4444)',
  'linear-gradient(135deg,#8b5cf6,#06b6d4)',
  'linear-gradient(135deg,#22c55e,#16a34a)',
  'linear-gradient(135deg,#ec4899,#f43f5e)',
  'linear-gradient(135deg,#6366f1,#8b5cf6)',
  'linear-gradient(135deg,#0ea5e9,#2dd4bf)',
];

function renderContacts() {
  // Combine hardcoded + history contacts, deduplicate
  const hardcoded = ['rahul@upi', 'priya@paytm', 'shop123@ybl', 'amit@okaxis'];
  const fromHistory = upiHistory.map(h => h.to);
  const all = [...new Set([...fromHistory.reverse(), ...hardcoded])].slice(0, 8);

  contactsGrid.innerHTML = '';
  all.forEach((upi, i) => {
    const chip = document.createElement('div');
    chip.className = 'contact-chip';
    chip.innerHTML = `
      <div class="contact-avatar" style="background:${GRADIENTS[i % GRADIENTS.length]}">${upi.charAt(0).toUpperCase()}</div>
      <span>${upi}</span>`;
    chip.addEventListener('click', () => {
      upiIdInput.value = upi;
      upiIdInput.focus();
      upiAmountInput.focus();
    });
    contactsGrid.appendChild(chip);
  });
}

/* ---- INIT ---- */
loadData();
upiIdDisplay.textContent = generateUpiId();
renderContacts();
