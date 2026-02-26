/* ============================================================
   SUPPORT.JS — Help & Support / Grievance System
   ============================================================ */
const TICKETS_KEY = 'aajpagar-tickets';

const ticketForm = document.getElementById('ticket-form');
const ticketName = document.getElementById('ticketName');
const ticketCategory = document.getElementById('ticketCategory');
const ticketDesc = document.getElementById('ticketDesc');
const ticketMessage = document.getElementById('ticket-message');
const ticketsList = document.getElementById('tickets-list');
const faqAccordion = document.getElementById('faq-accordion');

let tickets = [];

function setMsg(el, text, type = 'neutral') {
  el.textContent = text;
  el.classList.remove('error', 'success');
  if (type === 'error') el.classList.add('error');
  if (type === 'success') el.classList.add('success');
}

function loadTickets() {
  try { tickets = JSON.parse(localStorage.getItem(TICKETS_KEY)) || []; } catch { tickets = []; }
}

function saveTickets() {
  localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
}

const STATUS_COLORS = {
  open: '#f59e0b',
  'in-progress': '#3b82f6',
  resolved: '#22c55e',
};

const STATUS_LABELS = {
  open: '🟡 Open',
  'in-progress': '🔵 In Progress',
  resolved: '🟢 Resolved',
};

function renderTickets() {
  ticketsList.innerHTML = '';
  if (!tickets.length) {
    ticketsList.innerHTML = '<p style="text-align:center;color:#94a3b8;padding:1.5rem;font-weight:600">No tickets raised yet. We hope everything is perfect! 😊</p>';
    return;
  }

  tickets.slice().reverse().forEach(t => {
    const div = document.createElement('div');
    div.className = 'ticket-item';
    div.innerHTML = `
      <div class="ticket-header">
        <span class="ticket-id">#${t.id}</span>
        <span class="ticket-status" style="color:${STATUS_COLORS[t.status]}">${STATUS_LABELS[t.status]}</span>
      </div>
      <div class="ticket-body">
        <strong>${escapeHtml(t.category)}</strong>
        <p>${escapeHtml(t.description)}</p>
        <span class="ticket-date">📅 ${t.date} · 👤 ${escapeHtml(t.name)}</span>
      </div>`;
    ticketsList.appendChild(div);
  });
}

/* ---- Submit ticket ---- */
ticketForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = ticketName.value.trim();
  const category = ticketCategory.value;
  const desc = ticketDesc.value.trim();

  if (!name) { setMsg(ticketMessage, 'Please enter your name.', 'error'); return; }
  if (!category) { setMsg(ticketMessage, 'Please select an issue category.', 'error'); return; }
  if (!desc) { setMsg(ticketMessage, 'Please describe your issue.', 'error'); return; }

  const ticket = {
    id: 'TKT' + String(Date.now()).slice(-6),
    name,
    category,
    description: desc,
    status: 'open',
    date: new Date().toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }),
  };

  tickets.push(ticket);
  saveTickets();
  renderTickets();
  ticketForm.reset();
  setMsg(ticketMessage, `✅ Ticket #${ticket.id} submitted! We'll get back to you within 24 hours.`, 'success');

  // Simulate status change after 5 seconds (demo)
  setTimeout(() => {
    const t = tickets.find(x => x.id === ticket.id);
    if (t) {
      t.status = 'in-progress';
      saveTickets();
      renderTickets();
    }
  }, 5000);

  // Simulate resolved after 12 seconds (demo)
  setTimeout(() => {
    const t = tickets.find(x => x.id === ticket.id);
    if (t) {
      t.status = 'resolved';
      saveTickets();
      renderTickets();
    }
  }, 12000);
});

/* ---- FAQ Accordion ---- */
faqAccordion.addEventListener('click', e => {
  const question = e.target.closest('.faq-question');
  if (!question) return;

  const item = question.parentElement;
  const isOpen = item.classList.contains('open');

  // Close all
  faqAccordion.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));

  // Toggle clicked
  if (!isOpen) item.classList.add('open');
});

/* ---- Utility ---- */
function escapeHtml(str) {
  const d = document.createElement('div');
  d.textContent = str;
  return d.innerHTML;
}

/* ---- Init ---- */
loadTickets();
renderTickets();
