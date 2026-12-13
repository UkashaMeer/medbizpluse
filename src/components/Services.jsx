import { ArrowIcon } from './Icons.jsx'

const SERVICES = [
  {
    title: 'AI automation',
    copy: 'Smart workflows, voice and chat, and patient follow-up that does not wait on a spreadsheet.',
    action: 'Explore automation',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7" fill="none">
        <rect x="6" y="8" width="20" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 20v2M20 20v2M12 14h.1M20 14h.1M13 17h6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'Healthcare marketing',
    copy: 'Get more patients with ads and campaigns aimed at the zip codes and procedures you want.',
    action: 'Explore marketing',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7" fill="none">
        <path d="M8 20 V12l12-4v16L8 20z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="M8 14H6v6h2M20 13c2 1 2 5 0 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    title: 'SEO and growth',
    copy: 'Rank for the treatments people search, then turn that attention into the next visit.',
    action: 'Explore SEO',
    icon: (
      <svg aria-hidden="true" viewBox="0 0 32 32" className="h-7 w-7" fill="none">
        <circle cx="14" cy="14" r="6" stroke="currentColor" strokeWidth="1.6" />
        <path d="M18.5 18.5 24 24M10 14h8M14 10v8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      </svg>
    ),
  },
]

export default function Services({ onDemo }) {
  return (
    <section id="services" data-motion="section" className="bg-sky py-16 lg:py-24" aria-labelledby="services-title">
      <div className="shell">
        <div className="mx-auto mb-10 max-w-3xl text-center">
          <p className="mb-3 text-base text-tide">Our services</p>
          <h2 id="services-title" className="section-title mx-auto">Comprehensive healthcare growth solutions</h2>
          <p className="mx-auto mt-4 max-w-[54ch] text-ink-soft">
            From automation to marketing, we help you grow your practice with solutions tailored for the US market.
          </p>
        </div>
        <div className="service-grid">
          {SERVICES.map((service) => (
            <article key={service.title} className="panel flex flex-col items-start gap-4 p-8">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-[12px] bg-tide-soft text-tide">
                {service.icon}
              </span>
              <h3 className="text-xl">{service.title}</h3>
              <p className="text-ink-soft">{service.copy}</p>
              <button className="mt-auto inline-flex items-center gap-2 font-medium text-blue" type="button" onClick={onDemo}>
                {service.action}
                <ArrowIcon />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
