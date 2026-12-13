import { ArrowIcon } from './Icons.jsx'

const MODULES = ['Overview', 'Appointments', 'Patients', 'Billing', 'Reports', 'Settings']

function Board() {
  return (
    <div className="board" aria-label="Denzif dashboard">
      <div className="flex flex-col gap-1 p-4">
        <p className="mb-3 text-lg font-bold">Denzif</p>
        {MODULES.map((item, index) => (
          <p
            key={item}
            className={`rounded-[12px] px-3 py-2 text-sm ${index === 0 ? 'bg-navy-2 text-foam' : 'text-foam-soft'}`}
            aria-current={index === 0 ? 'page' : undefined}
          >
            {item}
          </p>
        ))}
      </div>
      <div className="bg-paper p-4 text-ink sm:p-6">
        <h3 className="text-lg">Dashboard</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          <div className="rounded-[12px] bg-sky p-4">
            <p className="text-sm text-ink-soft">Appointments</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">
              1,248 <span className="text-base font-medium text-rise">+12%</span>
            </p>
          </div>
          <div className="rounded-[12px] bg-sky p-4">
            <p className="text-sm text-ink-soft">Patients</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">3,560</p>
          </div>
          <div className="rounded-[12px] bg-sky p-4">
            <p className="text-sm text-ink-soft">Revenue</p>
            <p className="mt-1 text-2xl font-bold tabular-nums">$34,780</p>
          </div>
        </div>
        <svg viewBox="0 0 320 100" className="mt-4 h-24 w-full" role="img" aria-label="Appointments rising across the week">
          <path d="M8 78 C 48 74, 70 36, 112 46 S 168 18, 210 30 270 12, 312 22" fill="none" stroke="var(--color-blue)" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <div className="mt-2 flex items-center justify-between gap-3 rounded-[12px] bg-mist px-4 py-3">
          <p className="text-sm">Next appointment</p>
          <p className="text-sm font-medium">Today, 10:30 AM</p>
        </div>
      </div>
    </div>
  )
}

export default function Flagship() {
  return (
    <section id="products" data-motion="section" className="bg-paper py-16 lg:py-24" aria-labelledby="products-title">
      <div className="shell flag-grid">
        <div className="flex flex-col items-start gap-5">
          <p className="inline-flex rounded-[12px] bg-tide-soft px-4 py-2 text-base text-tide">Our flagship product</p>
          <h2 id="products-title" className="product-name">Denzif</h2>
          <h3 className="text-2xl font-medium">A complete healthcare management software</h3>
          <p className="max-w-[48ch] text-ink-soft">
            Streamline operations, automate workflows, and deliver better patient care with Denzif.
          </p>
          <p className="text-ink">Plans from $165 a month on denzif.com.</p>
          <a className="font-medium text-blue" href="https://denzif.com" target="_blank" rel="noreferrer">
            <span className="inline-flex items-center gap-2">Learn more <ArrowIcon /></span>
          </a>
        </div>
        <Board />
      </div>
    </section>
  )
}
