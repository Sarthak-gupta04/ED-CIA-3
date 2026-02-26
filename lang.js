/* ============================================================
   AajPagar — Multi-language Support
   ============================================================ */
const LANG_KEY = 'aajpagar-lang';

const TRANSLATIONS = {
  en: {
    brand: '⚡ AajPagar',
    tagline: 'Zero-fee Early Wage Access',
    back: 'Back',
    langLabel: 'EN',
    // Onboarding
    heroTitle: 'Get your salary before payday.',
    heroLead: 'Employers register employees in seconds. The app calculates an instant advance limit of up to 50% of monthly salary — with absolutely zero charges.',
    trustSecurity: 'Bank-grade security',
    trustSecuritySub: '256-bit encrypted',
    trustRBI: 'RBI compliant',
    trustRBISub: 'Escrow protected',
    trustZero: 'Zero charges',
    trustZeroSub: 'No hidden fees',
    statAccess: 'Salary access',
    statInterest: 'Interest rate',
    statFee: 'Processing fee',
    statTransfer: 'Instant transfer',
    registerTitle: 'Register an employee',
    registerSub: 'Fill the details below to create an employee wallet instantly.',
    phCompany: 'Company Name',
    phEmployee: 'Employee Full Name',
    phEmpId: 'Employee ID',
    phSalary: 'Monthly Salary (₹)',
    btnCreate: 'Create Employee Wallet',
    btnOpenExisting: 'Open Existing Employee App',
    // Employee Home
    greetMorning: 'Good morning',
    greetAfternoon: 'Good afternoon',
    greetEvening: 'Good evening',
    availableLabel: 'Available to Withdraw',
    limitLabel: 'advance limit (50% salary)',
    salary: 'Monthly Salary',
    totalWithdrawn: 'Total Withdrawn',
    youPay: 'You Pay',
    withdrawTitle: 'Withdraw Wages',
    withdrawSub: 'Instant transfer to your bank',
    phWithdraw: 'Enter amount to withdraw',
    btnWithdraw: 'Withdraw Now — ₹0 charges',
    recentWithdrawals: 'Recent Withdrawals',
    payTitle: 'AajPagar Pay',
    paySub: 'RuPay Card · Digital Wallet',
    merchantSpend: 'Merchant Spend',
    transactions: 'Transactions',
    phSpend: 'Add merchant spend ₹',
    btnAddSpend: 'Add Spend',
    marketplaceTitle: 'Financial Marketplace',
    marketplaceSub: 'Curated financial products',
    microInsurance: 'Micro-Insurance',
    microInsuranceSub: 'Affordable coverage for you & family',
    wealthSIP: 'Wealth Starter SIP',
    wealthSIPSub: 'Start investing from ₹100/month',
    creditTitle: 'Credit Passport',
    creditSub: 'Boost your loan eligibility',
    consentText: 'I consent to share verified employment data for external credit checks.',
    consentStatus: 'Consent Status',
    creditScore: 'Credit Passport Score',
    notGranted: 'Not Granted',
    granted: 'Granted',
    // Quick Actions
    quickActions: 'Quick Actions',
    billPayTitle: 'Bill Payments',
    billPaySub: 'Recharge & pay bills',
    upiTitle: 'UPI / QR Pay',
    upiSub: 'Scan & pay anyone',
    savingsTitle: 'Savings Jar',
    savingsSub: 'Save for your goals',
    // Tips
    tipsTitle: '💡 Financial Tips',
    // Referral
    referralTitle: '🎁 Refer & Earn',
    referralText: 'Invite your colleagues to AajPagar. Both of you get ₹50 credit!',
    referralCode: 'Your Referral Code',
    btnCopy: 'Copy Code',
    btnShare: 'Share via WhatsApp',
    copied: 'Copied!',
    // Footer
    footerText: '© 2026 AajPagar. Zero-cost Early Wage Access.',
    aboutUs: 'About Us',
    contact: 'Contact',
    privacy: 'Privacy Policy',
    terms: 'Terms of Service',
    // Bills page
    billsPageTitle: 'Bill Payments & Recharges',
    billsPageSub: 'Pay your everyday bills — zero convenience fee',
    selectCategory: 'Select a category',
    mobile: 'Mobile Recharge',
    electricity: 'Electricity',
    dth: 'DTH',
    water: 'Water',
    gas: 'Gas',
    broadband: 'Broadband',
    phBillerId: 'Enter number / consumer ID',
    phBillAmount: 'Amount (₹)',
    btnPayBill: 'Pay Now — ₹0 fee',
    billHistory: 'Recent Bill Payments',
    noBills: 'No bill payments yet.',
    // UPI page
    upiPageTitle: 'UPI / QR Pay',
    upiPageSub: 'Scan any QR code to pay merchants instantly',
    yourUPI: 'Your AajPagar UPI ID',
    scanQR: 'Scan QR Code',
    scanSub: 'Point your camera or upload a QR image',
    btnUpload: 'Upload QR Image',
    btnCamera: 'Open Camera',
    orPayManual: 'Or enter UPI ID manually',
    phUpiId: 'Enter UPI ID (e.g. name@upi)',
    phUpiAmount: 'Amount (₹)',
    btnSendMoney: 'Send Money',
    recentUPI: 'Recent Contacts',
    // Savings page
    savingsPageTitle: 'Savings Jar',
    savingsPageSub: 'Set a goal. Save small. Reach big.',
    goalName: 'Goal Name',
    goalTarget: 'Target Amount (₹)',
    btnCreateGoal: 'Create Savings Goal',
    phDeposit: 'Deposit amount (₹)',
    btnDeposit: 'Add to Jar',
    saved: 'Saved',
    target: 'Target',
    remaining: 'Remaining',
    goalReached: '🎉 Goal reached!',
    noGoals: 'Create your first savings goal above!',
    deleteGoal: 'Remove Goal',
  },
  hi: {
    brand: '⚡ आजपगार',
    tagline: 'ज़ीरो-फ़ीस अर्ली वेज एक्सेस',
    back: 'वापस',
    langLabel: 'HI',
    heroTitle: 'पेडे से पहले अपनी सैलरी पाएं।',
    heroLead: 'एम्प्लॉयर सेकंड्स में एम्प्लॉइज़ को रजिस्टर करते हैं। ऐप मंथली सैलरी का 50% तक तुरंत एडवांस लिमिट कैलकुलेट करता है — बिल्कुल ज़ीरो चार्ज।',
    trustSecurity: 'बैंक-ग्रेड सुरक्षा',
    trustSecuritySub: '256-बिट एन्क्रिप्टेड',
    trustRBI: 'RBI अनुपालन',
    trustRBISub: 'एस्क्रो प्रोटेक्टेड',
    trustZero: 'ज़ीरो चार्ज',
    trustZeroSub: 'कोई छुपी फ़ीस नहीं',
    statAccess: 'सैलरी एक्सेस',
    statInterest: 'ब्याज दर',
    statFee: 'प्रोसेसिंग फ़ीस',
    statTransfer: 'तुरंत ट्रांसफर',
    registerTitle: 'एम्प्लॉई रजिस्टर करें',
    registerSub: 'एम्प्लॉई वॉलेट तुरंत बनाने के लिए नीचे डिटेल्स भरें।',
    phCompany: 'कंपनी का नाम',
    phEmployee: 'एम्प्लॉई का पूरा नाम',
    phEmpId: 'एम्प्लॉई ID',
    phSalary: 'मासिक वेतन (₹)',
    btnCreate: 'एम्प्लॉई वॉलेट बनाएं',
    btnOpenExisting: 'मौजूदा एम्प्लॉई ऐप खोलें',
    greetMorning: 'सुप्रभात',
    greetAfternoon: 'नमस्कार',
    greetEvening: 'शुभ संध्या',
    availableLabel: 'निकासी के लिए उपलब्ध',
    limitLabel: 'एडवांस लिमिट (50% सैलरी)',
    salary: 'मासिक वेतन',
    totalWithdrawn: 'कुल निकासी',
    youPay: 'आप देते हैं',
    withdrawTitle: 'वेतन निकालें',
    withdrawSub: 'आपके बैंक में तुरंत ट्रांसफर',
    phWithdraw: 'निकासी राशि दर्ज करें',
    btnWithdraw: 'अभी निकालें — ₹0 चार्ज',
    recentWithdrawals: 'हाल की निकासी',
    payTitle: 'आजपगार पे',
    paySub: 'RuPay कार्ड · डिजिटल वॉलेट',
    merchantSpend: 'मर्चेंट खर्च',
    transactions: 'ट्रांज़ैक्शन',
    phSpend: 'मर्चेंट खर्च जोड़ें ₹',
    btnAddSpend: 'खर्च जोड़ें',
    marketplaceTitle: 'फाइनेंशियल मार्केटप्लेस',
    marketplaceSub: 'क्यूरेटेड फाइनेंशियल प्रोडक्ट्स',
    microInsurance: 'माइक्रो-इंश्योरेंस',
    microInsuranceSub: 'आप और परिवार के लिए किफ़ायती कवरेज',
    wealthSIP: 'वेल्थ स्टार्टर SIP',
    wealthSIPSub: '₹100/माह से निवेश शुरू',
    creditTitle: 'क्रेडिट पासपोर्ट',
    creditSub: 'अपनी लोन पात्रता बढ़ाएं',
    consentText: 'मैं बाहरी क्रेडिट चेक के लिए सत्यापित रोजगार डेटा साझा करने की सहमति देता/देती हूं।',
    consentStatus: 'सहमति स्थिति',
    creditScore: 'क्रेडिट पासपोर्ट स्कोर',
    notGranted: 'सहमति नहीं',
    granted: 'सहमति दी',
    quickActions: 'त्वरित कार्य',
    billPayTitle: 'बिल पेमेंट',
    billPaySub: 'रिचार्ज और बिल भरें',
    upiTitle: 'UPI / QR पे',
    upiSub: 'स्कैन करें और पे करें',
    savingsTitle: 'सेविंग्स जार',
    savingsSub: 'अपने लक्ष्यों के लिए बचत करें',
    tipsTitle: '💡 फाइनेंशियल टिप्स',
    referralTitle: '🎁 रेफर करें और कमाएं',
    referralText: 'अपने सहकर्मियों को आजपगार पर आमंत्रित करें। दोनों को ₹50 क्रेडिट मिलेगा!',
    referralCode: 'आपका रेफरल कोड',
    btnCopy: 'कोड कॉपी करें',
    btnShare: 'WhatsApp पर शेयर करें',
    copied: 'कॉपी हो गया!',
    footerText: '© 2026 आजपगार. ज़ीरो-कॉस्ट अर्ली वेज एक्सेस।',
    aboutUs: 'हमारे बारे में',
    contact: 'संपर्क',
    privacy: 'गोपनीयता नीति',
    terms: 'सेवा शर्तें',
    billsPageTitle: 'बिल पेमेंट और रिचार्ज',
    billsPageSub: 'अपने रोज़ाना के बिल भरें — ज़ीरो सुविधा शुल्क',
    selectCategory: 'कैटेगरी चुनें',
    mobile: 'मोबाइल रिचार्ज',
    electricity: 'बिजली',
    dth: 'DTH',
    water: 'पानी',
    gas: 'गैस',
    broadband: 'ब्रॉडबैंड',
    phBillerId: 'नंबर / कंज़्यूमर ID दर्ज करें',
    phBillAmount: 'राशि (₹)',
    btnPayBill: 'अभी भुगतान करें — ₹0 शुल्क',
    billHistory: 'हाल के बिल भुगतान',
    noBills: 'अभी तक कोई बिल भुगतान नहीं।',
    upiPageTitle: 'UPI / QR पे',
    upiPageSub: 'किसी भी QR कोड को स्कैन करके मर्चेंट को तुरंत पे करें',
    yourUPI: 'आपकी आजपगार UPI ID',
    scanQR: 'QR कोड स्कैन करें',
    scanSub: 'अपना कैमरा दिखाएं या QR इमेज अपलोड करें',
    btnUpload: 'QR इमेज अपलोड करें',
    btnCamera: 'कैमरा खोलें',
    orPayManual: 'या UPI ID मैनुअली डालें',
    phUpiId: 'UPI ID दर्ज करें (जैसे name@upi)',
    phUpiAmount: 'राशि (₹)',
    btnSendMoney: 'पैसे भेजें',
    recentUPI: 'हाल के संपर्क',
    savingsPageTitle: 'सेविंग्स जार',
    savingsPageSub: 'लक्ष्य रखें। छोटे-छोटे बचत करें। बड़ा हासिल करें।',
    goalName: 'लक्ष्य का नाम',
    goalTarget: 'लक्ष्य राशि (₹)',
    btnCreateGoal: 'सेविंग्स गोल बनाएं',
    phDeposit: 'जमा राशि (₹)',
    btnDeposit: 'जार में जोड़ें',
    saved: 'बचत',
    target: 'लक्ष्य',
    remaining: 'शेष',
    goalReached: '🎉 लक्ष्य पूरा!',
    noGoals: 'ऊपर अपना पहला सेविंग्स गोल बनाएं!',
    deleteGoal: 'गोल हटाएं',
  },
  ta: {
    brand: '⚡ ஆஜ்பகார்',
    tagline: 'ஜீரோ-ஃபீஸ் ஏர்லி வேஜ் ஆக்சஸ்',
    back: 'பின்',
    langLabel: 'TA',
    heroTitle: 'சம்பள நாளுக்கு முன் உங்கள் சம்பளத்தைப் பெறுங்கள்.',
    heroLead: 'தொழில்முதலாளிகள் சில நொடிகளில் ஊழியர்களைப் பதிவு செய்கிறார்கள். 50% சம்பளம் வரை முன்பணம் — பூஜ்ய கட்டணத்துடன்.',
    registerTitle: 'ஊழியரைப் பதிவு செய்யுங்கள்',
    registerSub: 'ஊழியர் வாலட்டை உடனடியாக உருவாக்க கீழே விவரங்களை நிரப்புங்கள்.',
    phCompany: 'நிறுவனத்தின் பெயர்',
    phEmployee: 'ஊழியர் முழு பெயர்',
    phEmpId: 'ஊழியர் ID',
    phSalary: 'மாத சம்பளம் (₹)',
    btnCreate: 'ஊழியர் வாலட் உருவாக்கு',
    footerText: '© 2026 ஆஜ்பகார். ஜீரோ-காஸ்ட் ஏர்லி வேஜ் ஆக்சஸ்.',
  },
  te: {
    brand: '⚡ ఆజ్‌పగార్',
    tagline: 'జీరో-ఫీజ్ ఎర్లీ వేజ్ యాక్సెస్',
    back: 'వెనుకకు',
    langLabel: 'TE',
    heroTitle: 'జీతం రోజు ముందే మీ జీతాన్ని పొందండి.',
    heroLead: 'యజమానులు సెకన్లలో ఉద్యోగులను నమోదు చేస్తారు. 50% జీతం వరకు అడ్వాన్స్ — జీరో ఛార్జ్‌తో.',
    registerTitle: 'ఉద్యోగిని నమోదు చేయండి',
    phCompany: 'కంపెనీ పేరు',
    phEmployee: 'ఉద్యోగి పూర్తి పేరు',
    phEmpId: 'ఉద్యోగి ID',
    phSalary: 'నెలా జీతం (₹)',
    btnCreate: 'ఉద్యోగి వాలెట్ సృష్టించు',
    footerText: '© 2026 ఆజ్‌పగార్. జీరో-కాస్ట్ ఎర్లీ వేజ్ యాక్సెస్.',
  },
  mr: {
    brand: '⚡ आजपगार',
    tagline: 'झीरो-फी अर्ली वेज ऍक्सेस',
    back: 'मागे',
    langLabel: 'MR',
    heroTitle: 'पगाराच्या दिवसापूर्वी तुमचा पगार मिळवा.',
    heroLead: 'नोकरीदाते सेकंदात कर्मचाऱ्यांची नोंदणी करतात. ५०% पगारापर्यंत अडव्हान्स — शून्य शुल्कासह.',
    registerTitle: 'कर्मचारी नोंदणी करा',
    phCompany: 'कंपनीचे नाव',
    phEmployee: 'कर्मचाऱ्याचे पूर्ण नाव',
    phEmpId: 'कर्मचारी ID',
    phSalary: 'मासिक पगार (₹)',
    btnCreate: 'कर्मचारी वॉलेट बनवा',
    footerText: '© 2026 आजपगार. झीरो-कॉस्ट अर्ली वेज ऍक्सेस.',
  },
  bn: {
    brand: '⚡ আজপাগার',
    tagline: 'জিরো-ফি আর্লি ওয়েজ অ্যাক্সেস',
    back: 'পিছনে',
    langLabel: 'BN',
    heroTitle: 'বেতন দিনের আগেই আপনার বেতন পান।',
    heroLead: 'নিয়োগকর্তারা সেকেন্ডে কর্মচারীদের নিবন্ধন করেন। ৫০% বেতন পর্যন্ত অগ্রিম — শূন্য চার্জে।',
    registerTitle: 'কর্মচারী নিবন্ধন করুন',
    phCompany: 'কোম্পানির নাম',
    phEmployee: 'কর্মচারীর পূর্ণ নাম',
    phEmpId: 'কর্মচারী ID',
    phSalary: 'মাসিক বেতন (₹)',
    btnCreate: 'কর্মচারী ওয়ালেট তৈরি করুন',
    footerText: '© 2026 আজপাগার. জিরো-কস্ট আর্লি ওয়েজ অ্যাক্সেস।',
  },
  kn: {
    brand: '⚡ ಆಜ್‌ಪಗಾರ್',
    tagline: 'ಝೀರೋ-ಫೀ ಅರ್ಲಿ ವೇಜ್ ಆಕ್ಸೆಸ್',
    back: 'ಹಿಂದೆ',
    langLabel: 'KN',
    heroTitle: 'ಸಂಬಳ ದಿನಕ್ಕೆ ಮುನ್ನ ನಿಮ್ಮ ಸಂಬಳ ಪಡೆಯಿರಿ.',
    heroLead: 'ಉದ್ಯೋಗದಾತರು ಸೆಕೆಂಡ್‌ಗಳಲ್ಲಿ ಉದ್ಯೋಗಿಗಳನ್ನು ನೋಂದಾಯಿಸುತ್ತಾರೆ. 50% ಸಂಬಳದವರೆಗೆ ಅಡ್ವಾನ್ಸ್ — ಶೂನ್ಯ ಶುಲ್ಕ.',
    registerTitle: 'ಉದ್ಯೋಗಿಯನ್ನು ನೋಂದಣಿ ಮಾಡಿ',
    phCompany: 'ಕಂಪನಿ ಹೆಸರು',
    phEmployee: 'ಉದ್ಯೋಗಿ ಪೂರ್ಣ ಹೆಸರು',
    phEmpId: 'ಉದ್ಯೋಗಿ ID',
    phSalary: 'ಮಾಸಿಕ ವೇತನ (₹)',
    btnCreate: 'ಉದ್ಯೋಗಿ ವಾಲೆಟ್ ರಚಿಸಿ',
    footerText: '© 2026 ಆಜ್‌ಪಗಾರ್. ಝೀರೋ-ಕಾಸ್ಟ್ ಅರ್ಲಿ ವೇಜ್ ಆಕ್ಸೆಸ್.',
  },
};

const LANG_NAMES = {
  en: 'English',
  hi: 'हिन्दी',
  ta: 'தமிழ்',
  te: 'తెలుగు',
  mr: 'मराठी',
  bn: 'বাংলা',
  kn: 'ಕನ್ನಡ',
};

function getCurrentLang() {
  return localStorage.getItem(LANG_KEY) || 'en';
}

function setLang(lang) {
  localStorage.setItem(LANG_KEY, lang);
  applyTranslations();
}

function t(key) {
  const lang = getCurrentLang();
  return (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) || TRANSLATIONS.en[key] || key;
}

function applyTranslations() {
  const lang = getCurrentLang();
  document.documentElement.lang = lang;

  // Update all elements with data-i18n attribute
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const translated = t(key);
    if (translated) el.textContent = translated;
  });

  // Update all placeholders with data-i18n-ph attribute
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => {
    const key = el.getAttribute('data-i18n-ph');
    const translated = t(key);
    if (translated) el.placeholder = translated;
  });

  // Update lang selector display
  const langDisplay = document.getElementById('lang-current');
  if (langDisplay) {
    langDisplay.textContent = (lang || 'en').toUpperCase();
  }
}

function createLangSelector() {
  const current = getCurrentLang();
  const wrapper = document.createElement('div');
  wrapper.className = 'lang-selector';
  wrapper.innerHTML = `
    <button class="lang-toggle" id="lang-toggle" aria-label="Change language">
      🌐 <span id="lang-current">${current.toUpperCase()}</span>
      <svg width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></svg>
    </button>
    <div class="lang-dropdown" id="lang-dropdown">
      ${Object.entries(LANG_NAMES)
        .map(
          ([code, name]) =>
            `<button class="lang-option${code === current ? ' active' : ''}" data-lang="${code}">${name}</button>`,
        )
        .join('')}
    </div>
  `;
  return wrapper;
}

// Initialize language selector on page load
document.addEventListener('DOMContentLoaded', () => {
  // Insert language selector into nav
  const nav = document.querySelector('.nav-wrap');
  if (nav) {
    const selector = createLangSelector();
    // Insert before the last child (back button or tagline)
    const lastChild = nav.lastElementChild;
    nav.insertBefore(selector, lastChild);
  }

  // Toggle dropdown
  document.addEventListener('click', (e) => {
    const toggle = e.target.closest('#lang-toggle');
    const dropdown = document.getElementById('lang-dropdown');
    if (!dropdown) return;

    if (toggle) {
      dropdown.classList.toggle('open');
      return;
    }

    const option = e.target.closest('.lang-option');
    if (option) {
      const lang = option.dataset.lang;
      setLang(lang);
      dropdown.classList.remove('open');
      // Update active state
      dropdown.querySelectorAll('.lang-option').forEach((btn) => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
      });
      return;
    }

    dropdown.classList.remove('open');
  });

  applyTranslations();
});
