const employerBenefits = [
  'Strengthens employee financial stability and workplace focus',
  'Reduces absenteeism linked to end-of-month cash stress',
  'Lowers flight risk and improves retention without payroll disruption',
  'Eliminates onboarding friction with seamless HR/HCM integration',
]

const employeeBenefits = [
  'Zero cost access to your already-earned salary',
  'No interest rates, no processing fees, no hidden charges',
  'No debt trap, no credit score impact, no payday anxiety',
  'Transfer directly to your bank account in minutes',
]

const steps = [
  {
    title: 'Secure API Integration',
    description:
      "AajPagar connects safely with your existing HR/HCM stack using enterprise-grade APIs.",
  },
  {
    title: 'Real-Time Wage Tracking',
    description:
      'Employees can view accrued earnings live in the app as they complete work shifts and days.',
  },
  {
    title: 'Instant Wage Transfer',
    description:
      'Users can withdraw up to 50% of earned wages instantly to their bank account before payday.',
  },
]

function App() {
  return (
    <div className="bg-slate-50 text-slate-900">
      <header className="bg-navy-950 text-white">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="text-lg font-bold tracking-tight sm:text-xl">AajPagar</div>
          <a
            href="#cta"
            className="rounded-full border border-white/20 px-4 py-2 text-sm font-semibold transition hover:bg-white hover:text-navy-900"
          >
            Talk to Sales
          </a>
        </div>
      </header>

      <main>
        <section className="bg-gradient-to-b from-navy-950 via-navy-900 to-navy-800 text-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 py-16 sm:px-6 md:py-20 lg:flex-row lg:items-center lg:gap-14 lg:px-8 lg:py-24">
            <div className="max-w-2xl">
              <p className="mb-3 inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-emerald-300 sm:text-sm">
                Enterprise Earned Wage Access Platform
              </p>
              <h1 className="text-3xl font-extrabold leading-tight sm:text-4xl md:text-5xl">
                Escape the 30-day pay cycle with instant access to earned wages.
              </h1>
              <p className="mt-5 text-base text-slate-100 sm:text-lg">
                AajPagar works like an invisible guardian in your payroll ecosystem—zero friction for HR,
                zero cost for employees, and zero debt traps for families.
              </p>

              <div id="cta" className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
                <a
                  href="#book-demo"
                  className="inline-flex items-center justify-center rounded-xl bg-trust-600 px-5 py-3 text-sm font-bold text-white shadow-soft transition hover:bg-trust-700 sm:text-base"
                >
                  Book a Demo
                </a>
                <a
                  href="#get-app"
                  className="inline-flex items-center justify-center rounded-xl border border-white/40 bg-white/10 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-navy-900 sm:text-base"
                >
                  Get the App
                </a>
              </div>
            </div>

            <div className="w-full rounded-2xl bg-white/10 p-5 backdrop-blur sm:p-6 lg:max-w-md">
              <h2 className="text-lg font-bold sm:text-xl">A zero-cost liquidity lifeline</h2>
              <p className="mt-2 text-sm text-slate-100 sm:text-base">
                Built for India’s blue and grey-collar workforce, while giving HR leaders a measurable
                retention and productivity advantage.
              </p>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-2xl font-extrabold text-emerald-300">0%</p>
                  <p className="text-xs text-slate-100 sm:text-sm">Interest rates</p>
                </div>
                <div className="rounded-xl bg-white/10 p-3">
                  <p className="text-2xl font-extrabold text-emerald-300">₹0</p>
                  <p className="text-xs text-slate-100 sm:text-sm">Processing fees</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-red-600">The 30-Day Liquidity Trap</p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              80% of Indian employees run out of money before month-end.
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-700 sm:text-base">
              When salary timing does not match real-life expenses, workers are pushed toward predatory
              alternatives—often with annualized costs exceeding 300% APR. AajPagar replaces that stress
              with responsible, instant access to wages already earned.
            </p>
          </div>
        </section>

        <section className="bg-white py-14">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <p className="text-xs font-semibold uppercase tracking-wide text-navy-800">How It Works</p>
            <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
              Three steps to deploy, activate, and deliver impact.
            </h2>
            <div className="mt-8 grid gap-4 md:grid-cols-3 md:gap-5">
              {steps.map((step, index) => (
                <article
                  key={step.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50 p-5 shadow-soft"
                >
                  <p className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-navy-900 text-sm font-bold text-white">
                    {index + 1}
                  </p>
                  <h3 className="mt-4 text-lg font-bold text-slate-900">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700">{step.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-navy-800">Dual-Sided Benefits</p>
          <h2 className="mt-2 text-2xl font-extrabold text-slate-900 sm:text-3xl">
            High-value outcomes for both employees and employers.
          </h2>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <h3 className="text-lg font-bold text-emerald-900">For Employees</h3>
              <ul className="mt-4 space-y-3 text-sm text-emerald-950 sm:text-base">
                {employeeBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-trust-600" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </article>

            <article className="rounded-2xl border border-blue-200 bg-blue-50 p-6">
              <h3 className="text-lg font-bold text-blue-900">For Employers & HR Heads</h3>
              <ul className="mt-4 space-y-3 text-sm text-blue-950 sm:text-base">
                {employerBenefits.map((benefit) => (
                  <li key={benefit} className="flex items-start gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-navy-900" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </section>

        <section className="bg-navy-950 py-10 text-white">
          <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl border border-white/20 bg-white/5 p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-wide text-emerald-300">
                Trust, Privacy & Compliance
              </p>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">Built for RBI readiness and DPDPA alignment.</h2>
              <p className="mt-3 max-w-3xl text-sm text-slate-100 sm:text-base">
                AajPagar is designed with strict data governance standards, enterprise-grade security controls,
                and 100% commitment to user privacy. Your workforce data stays protected at every step.
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-gradient-to-r from-trust-600 to-trust-700 p-6 text-white shadow-soft sm:p-8">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Give your workforce financial breathing room—today.</h2>
            <p className="mt-3 max-w-3xl text-sm text-emerald-50 sm:text-base">
              Enable zero-cost early wage access for your teams and transform payroll from a fixed date to a
              flexible financial safety net.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <a
                id="book-demo"
                href="#"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-bold text-trust-700 transition hover:bg-emerald-50 sm:text-base"
              >
                Book a Demo
              </a>
              <a
                id="get-app"
                href="#"
                className="inline-flex items-center justify-center rounded-xl border border-white/60 px-5 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-trust-700 sm:text-base"
              >
                Get the App
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} AajPagar. All rights reserved.</p>
          <nav className="flex flex-wrap gap-4">
            <a href="#" className="hover:text-navy-900">
              About Us
            </a>
            <a href="#" className="hover:text-navy-900">
              Contact
            </a>
            <a href="#" className="hover:text-navy-900">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-navy-900">
              Terms of Service
            </a>
          </nav>
        </div>
      </footer>
    </div>
  )
}

export default App
