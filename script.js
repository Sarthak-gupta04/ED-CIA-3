const STORAGE_KEY = 'aajpagar-wallet';

const onboardingForm = document.getElementById('onboarding-form');
const formMessage = document.getElementById('form-message');
const openExisting = document.getElementById('open-existing');

let state = {
  companyName: '',
  employeeName: '',
  employeeId: '',
  salary: 0,
  limit: 0,
  withdrawn: 0,
  history: [],
};

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function loadState() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return;

  try {
    const parsed = JSON.parse(saved);
    if (parsed && parsed.employeeId && parsed.salary > 0) {
      state = {
        ...state,
        ...parsed,
      };
    }
  } catch {
    localStorage.removeItem(STORAGE_KEY);
  }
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

function bootstrapFormValues() {
  onboardingForm.companyName.value = state.companyName || '';
  onboardingForm.employeeName.value = state.employeeName || '';
  onboardingForm.employeeId.value = state.employeeId || '';
  onboardingForm.salary.value = state.salary || '';
}

onboardingForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const companyName = onboardingForm.companyName.value.trim();
  const employeeName = onboardingForm.employeeName.value.trim();
  const employeeId = onboardingForm.employeeId.value.trim();
  const salary = Number(onboardingForm.salary.value);

  if (!companyName || !employeeName || !employeeId || !salary || salary <= 0) {
    setMessage(formMessage, 'Please fill company name, employee name, ID, and valid salary.', 'error');
    return;
  }

  state = {
    companyName,
    employeeName,
    employeeId,
    salary,
    limit: Number((salary * 0.5).toFixed(2)),
    withdrawn: 0,
    history: [],
  };

  saveState();
  setMessage(formMessage, 'Employee wallet created. Opening employee app...', 'success');
  window.location.href = 'employee-home.html';
});

loadState();
bootstrapFormValues();

if (state.employeeId) {
  setMessage(formMessage, 'Existing employee wallet found. Open employee app.', 'success');
  openExisting.classList.remove('hidden');
}
