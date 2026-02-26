/* ============================================================
   COUPONS.JS — Partner Coupons
   ============================================================ */
const COUPONS_KEY = 'aajpagar-used-coupons';

const couponsGrid = document.getElementById('coupons-grid');
const filterTabs = document.querySelectorAll('.filter-tab');

const COUPONS = [
  {
    brand: 'Zomato',
    category: 'food',
    color: '#e23744',
    logo: '🍕',
    tagline: 'Food Delivery',
    offer: 'Flat 25% OFF up to ₹120',
    code: 'AAJPAGAR25',
    minOrder: '₹249',
    expiry: '31 Mar 2026',
    terms: 'Valid on orders above ₹249. Once per user per month.',
  },
  {
    brand: 'Swiggy',
    category: 'food',
    color: '#fc8019',
    logo: '🛵',
    tagline: 'Food & Instamart',
    offer: '₹75 OFF on first 3 orders',
    code: 'AAJSWIGGY75',
    minOrder: '₹199',
    expiry: '31 Mar 2026',
    terms: 'Valid for first 3 orders this month.',
  },
  {
    brand: 'BigBasket',
    category: 'grocery',
    color: '#84c225',
    logo: '🥦',
    tagline: 'Online Grocery',
    offer: '₹100 OFF on grocery orders',
    code: 'AAJBB100',
    minOrder: '₹500',
    expiry: '28 Mar 2026',
    terms: 'Min order ₹500. Once per user.',
  },
  {
    brand: 'Flipkart',
    category: 'shopping',
    color: '#2874f0',
    logo: '🛒',
    tagline: 'Online Shopping',
    offer: '₹200 OFF on orders above ₹999',
    code: 'AAJFLIP200',
    minOrder: '₹999',
    expiry: '31 Mar 2026',
    terms: 'Electronics & fashion. Once per user.',
  },
  {
    brand: 'Amazon',
    category: 'shopping',
    color: '#ff9900',
    logo: '📦',
    tagline: 'Everything Store',
    offer: '10% Cashback up to ₹150',
    code: 'AAJAMZ10',
    minOrder: '₹499',
    expiry: '31 Mar 2026',
    terms: 'Cashback as Amazon Pay balance. Once per user.',
  },
  {
    brand: 'Myntra',
    category: 'shopping',
    color: '#ff3f6c',
    logo: '👗',
    tagline: 'Fashion & Lifestyle',
    offer: 'Flat 30% OFF on fashion',
    code: 'AAJMYNTRA30',
    minOrder: '₹799',
    expiry: '31 Mar 2026',
    terms: 'On select brands. Min ₹799.',
  },
  {
    brand: 'Ola',
    category: 'transport',
    color: '#1c8c44',
    logo: '🚕',
    tagline: 'Ride Hailing',
    offer: '₹50 OFF on next 3 rides',
    code: 'AAJOLA50',
    minOrder: '₹150',
    expiry: '28 Mar 2026',
    terms: 'Auto & Mini category. City rides only.',
  },
  {
    brand: 'Uber',
    category: 'transport',
    color: '#000000',
    logo: '🚗',
    tagline: 'Rides & Delivery',
    offer: '20% OFF up to ₹80',
    code: 'AAJUBER20',
    minOrder: '₹100',
    expiry: '31 Mar 2026',
    terms: 'UberGo & Auto. 2 rides per user.',
  },
  {
    brand: 'PhonePe',
    category: 'payments',
    color: '#5f259f',
    logo: '💜',
    tagline: 'UPI Payments',
    offer: '₹25 Cashback on recharge',
    code: 'AAJPE25',
    minOrder: '₹199',
    expiry: '31 Mar 2026',
    terms: 'On mobile recharge ≥₹199. Once per user.',
  },
  {
    brand: 'Paytm',
    category: 'payments',
    color: '#00baf2',
    logo: '💳',
    tagline: 'Payments Bank',
    offer: '₹30 Cashback on bill payment',
    code: 'AAJPTM30',
    minOrder: '₹300',
    expiry: '31 Mar 2026',
    terms: 'On electricity/gas bill ≥₹300.',
  },
  {
    brand: 'Croma',
    category: 'shopping',
    color: '#2d9f3f',
    logo: '📱',
    tagline: 'Electronics',
    offer: '₹500 OFF on electronics',
    code: 'AAJCROMA500',
    minOrder: '₹4999',
    expiry: '15 Mar 2026',
    terms: 'On purchase ≥₹4999. Select products.',
  },
  {
    brand: 'BookMyShow',
    category: 'entertainment',
    color: '#c4242b',
    logo: '🎬',
    tagline: 'Movies & Events',
    offer: 'Buy 1 Get 1 FREE on movies',
    code: 'AAJBMS',
    minOrder: '₹0',
    expiry: '31 Mar 2026',
    terms: 'On non-premium seats. Weekdays only.',
  },
];

let usedCoupons = [];
let activeFilter = 'all';

function loadUsed() {
  try { usedCoupons = JSON.parse(localStorage.getItem(COUPONS_KEY)) || []; } catch { usedCoupons = []; }
}

function saveUsed() {
  localStorage.setItem(COUPONS_KEY, JSON.stringify(usedCoupons));
}

function renderCoupons() {
  couponsGrid.innerHTML = '';
  const filtered = activeFilter === 'all' ? COUPONS : COUPONS.filter(c => c.category === activeFilter);

  if (!filtered.length) {
    couponsGrid.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:2rem;font-weight:600;grid-column:1/-1">No coupons in this category</p>';
    return;
  }

  filtered.forEach(coupon => {
    const used = usedCoupons.includes(coupon.code);
    const card = document.createElement('div');
    card.className = `coupon-card ${used ? 'coupon-used' : ''}`;
    card.innerHTML = `
      <div class="coupon-header" style="background:${coupon.color}">
        <span class="coupon-logo">${coupon.logo}</span>
        <div>
          <strong class="coupon-brand">${coupon.brand}</strong>
          <span class="coupon-tagline">${coupon.tagline}</span>
        </div>
      </div>
      <div class="coupon-body">
        <h4 class="coupon-offer">${coupon.offer}</h4>
        <div class="coupon-code-row">
          <code class="coupon-code">${coupon.code}</code>
          <button class="coupon-copy-btn" data-code="${coupon.code}" ${used ? 'disabled' : ''}>
            ${used ? '✅ Used' : '📋 Copy'}
          </button>
        </div>
        <div class="coupon-meta">
          <span>Min: ${coupon.minOrder}</span>
          <span>Expires: ${coupon.expiry}</span>
        </div>
        <p class="coupon-terms">${coupon.terms}</p>
      </div>
      ${!used ? `<div class="coupon-partnership-tag">🤝 Official AajPagar Partner</div>` : '<div class="coupon-partnership-tag used-tag">✅ Coupon Used</div>'}
    `;
    couponsGrid.appendChild(card);
  });

  // Bind copy buttons
  couponsGrid.querySelectorAll('.coupon-copy-btn:not([disabled])').forEach(btn => {
    btn.addEventListener('click', () => {
      const code = btn.dataset.code;
      navigator.clipboard.writeText(code).then(() => {
        btn.textContent = '✅ Copied!';
        usedCoupons.push(code);
        saveUsed();

        // Award reward coins
        try {
          const rewards = JSON.parse(localStorage.getItem('aajpagar-rewards') || '{}');
          rewards.coins = (rewards.coins || 0) + 15;
          rewards.history = rewards.history || [];
          rewards.history.push({ action: 'coupon', coins: 15, date: new Date().toLocaleDateString('en-IN'), desc: `Used ${code} coupon` });
          localStorage.setItem('aajpagar-rewards', JSON.stringify(rewards));
        } catch { /* ignore */ }

        setTimeout(() => renderCoupons(), 1200);
      }).catch(() => {
        btn.textContent = '✅ Copied!';
        usedCoupons.push(code);
        saveUsed();
        setTimeout(() => renderCoupons(), 1200);
      });
    });
  });
}

/* ---- Filter tabs ---- */
filterTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    filterTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    activeFilter = tab.dataset.filter;
    renderCoupons();
  });
});

/* ---- Init ---- */
loadUsed();
renderCoupons();
