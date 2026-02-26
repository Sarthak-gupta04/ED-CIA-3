/* ============================================================
   CHAT.JS — AajPagar Buddy (Demo AI Financial Assistant)
   ============================================================ */
const chatMessages = document.getElementById('chat-messages');
const chatForm = document.getElementById('chat-form');
const chatInput = document.getElementById('chat-input');
const quickReplies = document.getElementById('quick-replies');

const BOT_NAME = 'AajPagar Buddy';
const TYPING_DELAY = 800;

/* ---- Knowledge base (keyword → response) ---- */
const RESPONSES = [
  {
    keywords: ['hello', 'hi', 'hey', 'namaste', 'hola'],
    reply: "Namaste! 🙏 I'm AajPagar Buddy, your personal financial assistant. How can I help you today? You can ask me about saving money, managing salary, bills, or any issues you're facing."
  },
  {
    keywords: ['save', 'saving', 'savings', 'bachao', 'bachat'],
    reply: "Great question! Here are my top saving tips:\n\n💰 **50-30-20 Rule**: Allocate 50% to needs, 30% to wants, 20% to savings.\n🏺 Use AajPagar's **Savings Jar** to set goals and auto-save.\n📱 Pay bills on time to avoid late fees.\n🛒 Use our **Partner Coupons** to save on Zomato, Swiggy & more!\n\nWant me to explain any of these in detail?"
  },
  {
    keywords: ['salary', 'manage', 'budget', 'month'],
    reply: "Here's how to manage your salary smartly:\n\n1️⃣ **Day 1**: Transfer 20% to Savings Jar immediately\n2️⃣ **Day 1**: Pay rent and fixed bills\n3️⃣ **Week 1-2**: Set weekly spending limits for food & transport\n4️⃣ **Week 3-4**: Review expenses in the Expense Tracker\n5️⃣ **Month-end**: Check your Financial Health Score\n\nWould you like to open the Expense Tracker?"
  },
  {
    keywords: ['complaint', 'issue', 'problem', 'grievance', 'help', 'support'],
    reply: "I'm sorry you're facing an issue! 😔 Here's how I can help:\n\n🎫 **Raise a ticket**: Go to Help & Support → Submit your issue with details.\n📞 **Call us**: 1800-123-AAJP (toll-free, 24/7)\n📧 **Email**: support@aajpagar.app\n\nCommon issues I can help with:\n• Withdrawal not received\n• Bill payment failed\n• Coupon not working\n• Account login problems\n\nWhat's the specific issue you're facing?"
  },
  {
    keywords: ['withdraw', 'withdrawal', 'money', 'transfer'],
    reply: "About withdrawals:\n\n✅ You can withdraw up to **50% of your earned salary**\n⚡ Transfers are **instant** via UPI/IMPS\n💸 **Zero fees** — always free!\n\nIf your withdrawal is stuck:\n1. Check your bank details are correct\n2. Ensure you haven't exceeded the 50% limit\n3. Raise a support ticket if it's been >5 minutes\n\nNeed more help?"
  },
  {
    keywords: ['health', 'score', 'financial health'],
    reply: "Your **Financial Health Score** (0-100) measures your overall financial well-being:\n\n📊 **4 Factors**:\n• 🏦 Savings Rate (25 pts)\n• 📱 Bill Payment Consistency (25 pts)\n• 💸 Spending Discipline (25 pts)\n• 🛡️ Credit Passport (25 pts)\n\n**Score Ranges**:\n• 80-100: Excellent 🌟\n• 60-79: Good 👍\n• 40-59: Average 😐\n• 0-39: Needs Improvement 📈\n\nCheck yours at the Financial Health page!"
  },
  {
    keywords: ['coupon', 'discount', 'offer', 'zomato', 'swiggy', 'partner'],
    reply: "We have **12+ brand partnerships** offering exclusive coupons! 🎟️\n\n🍔 **Food**: Zomato (25% off), Swiggy (₹75 off)\n🛍️ **Shopping**: Flipkart (₹200 off), Amazon (10% cashback), Myntra (30% off)\n🥦 **Grocery**: BigBasket (₹100 off)\n🚗 **Transport**: Ola (₹50 off), Uber (20% off)\n💳 **Payments**: PhonePe (₹25 cashback), Paytm (₹30 cashback)\n\nVisit the **Partner Coupons** page to grab them! You also earn **+15 coins** per coupon used."
  },
  {
    keywords: ['reward', 'coin', 'points', 'cashback', 'earn'],
    reply: "Here's how the reward system works:\n\n🪙 **Earn Coins**:\n• Pay a bill → +10 coins\n• UPI payment → +5 coins\n• Refer a friend → +50 coins\n• Savings deposit → +8 coins\n• Daily login → +2 coins\n• Use partner coupon → +15 coins\n\n💰 **Redeem**: 1 coin = ₹0.10. Minimum 100 coins to redeem!\n\nVisit the Rewards page to see your balance and achievements!"
  },
  {
    keywords: ['bill', 'recharge', 'electricity', 'mobile', 'dth'],
    reply: "You can pay **6 types of bills** through AajPagar:\n\n📱 Mobile Recharge\n💡 Electricity\n📺 DTH\n💧 Water\n🔥 Gas\n🌐 Broadband\n\n**Zero convenience fee** on all payments! Plus earn **10 coins** per bill paid.\n\nGo to Bill Payments from the Quick Actions!"
  },
  {
    keywords: ['upi', 'qr', 'pay', 'send', 'scan'],
    reply: "AajPagar supports **UPI payments**:\n\n📸 **Scan QR**: Upload a QR image or use camera\n✍️ **Manual**: Enter UPI ID + amount to send money\n📋 **Your UPI ID**: Generated from your employee ID\n\nEach UPI payment earns you **+5 coins**! Visit UPI/QR Pay from the dashboard."
  },
  {
    keywords: ['expense', 'track', 'spend', 'analysis', 'chart'],
    reply: "The **Expense Tracker** helps you understand your spending:\n\n📊 **Donut Chart**: Visual breakdown by category\n📈 **Bar Chart**: Compare spending across categories\n📝 **Add expenses**: Food, Rent, Transport, Shopping, Bills, Entertainment, Health\n\nPro tip: Track expenses daily for the most accurate Financial Health Score!\n\nVisit the Expense Tracker page now!"
  },
  {
    keywords: ['loan', 'credit', 'borrow', 'emi'],
    reply: "AajPagar helps you build credit, not take on debt!\n\n🏦 **Credit Passport**: Verified employment data helps you get better loan terms\n📊 **Credit Score**: Built from your AajPagar usage\n\n⚠️ Tips:\n• Avoid payday loans (30%+ interest!)\n• Build emergency fund first (3 months expenses)\n• Only take loans you can repay from 50% salary\n\nEnable Credit Passport on the dashboard!"
  },
  {
    keywords: ['invest', 'sip', 'mutual fund', 'stock'],
    reply: "Smart investing tips for beginners:\n\n📈 **Start small**: SIPs from ₹100/month\n🔒 **Emergency first**: Build 3-month buffer before investing\n📊 **Diversify**: Don't put all eggs in one basket\n🏦 **Use AajPagar**: Activate Wealth Starter SIP from the Marketplace\n\nRemember: Investing is a marathon, not a sprint! 🏃"
  },
  {
    keywords: ['thank', 'thanks', 'dhanyavaad', 'shukriya'],
    reply: "You're welcome! 😊 I'm always here to help. Remember:\n\n💰 Save regularly\n📊 Track your expenses\n🎟️ Use partner coupons to save\n🪙 Earn coins on every action\n\nAnything else you'd like to know?"
  },
  {
    keywords: ['bye', 'goodbye', 'quit', 'exit'],
    reply: "Goodbye! 👋 Remember to check your Financial Health Score today. Stay financially healthy with AajPagar! ⚡\n\nCome back anytime you need financial advice. 😊"
  },
];

const FALLBACK = "I'm not sure I understand that completely, but I'm learning! 🤖\n\nHere are things I can help with:\n• 💰 Salary management & budgeting\n• 🏦 Savings tips\n• 📊 Financial health score\n• 🎟️ Partner coupons & rewards\n• 📱 Bill payments & UPI\n• 😤 Complaints & grievances\n\nTry asking about any of these topics!";

/* ---- Helpers ---- */
function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

function formatBotText(text) {
  // Bold **text**
  let html = escapeHtml(text)
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br>');
  return html;
}

function scrollToBottom() {
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

/* ---- Add messages ---- */
function addUserMessage(text) {
  const div = document.createElement('div');
  div.className = 'chat-msg user-msg';
  div.innerHTML = `<div class="msg-bubble user-bubble">${escapeHtml(text)}</div>`;
  chatMessages.appendChild(div);
  scrollToBottom();
}

function addBotMessage(text) {
  const div = document.createElement('div');
  div.className = 'chat-msg bot-msg';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-bubble bot-bubble">${formatBotText(text)}</div>`;
  chatMessages.appendChild(div);
  scrollToBottom();
}

function showTyping() {
  const div = document.createElement('div');
  div.className = 'chat-msg bot-msg typing-indicator';
  div.id = 'typing';
  div.innerHTML = `
    <div class="msg-avatar">🤖</div>
    <div class="msg-bubble bot-bubble typing-dots">
      <span></span><span></span><span></span>
    </div>`;
  chatMessages.appendChild(div);
  scrollToBottom();
}

function removeTyping() {
  const el = document.getElementById('typing');
  if (el) el.remove();
}

/* ---- Find response ---- */
function getResponse(input) {
  const lower = input.toLowerCase();
  for (const entry of RESPONSES) {
    if (entry.keywords.some(kw => lower.includes(kw))) {
      return entry.reply;
    }
  }
  return FALLBACK;
}

/* ---- Send message ---- */
function sendMessage(text) {
  if (!text.trim()) return;
  addUserMessage(text);
  chatInput.value = '';
  showTyping();

  setTimeout(() => {
    removeTyping();
    addBotMessage(getResponse(text));
  }, TYPING_DELAY + Math.random() * 600);
}

/* ---- Events ---- */
chatForm.addEventListener('submit', e => {
  e.preventDefault();
  sendMessage(chatInput.value);
});

quickReplies.addEventListener('click', e => {
  const chip = e.target.closest('.quick-chip');
  if (!chip) return;
  sendMessage(chip.dataset.msg);
});

/* ---- Init — welcome message ---- */
setTimeout(() => {
  addBotMessage("Namaste! 🙏 I'm **AajPagar Buddy**, your AI financial assistant.\n\nI can help you with:\n• 💰 Salary & budgeting advice\n• 🏦 Savings tips\n• 📊 Financial health\n• 🎟️ Coupons & rewards info\n• 😤 Resolving complaints\n\nType a message or tap a quick reply below to get started!");
}, 500);
