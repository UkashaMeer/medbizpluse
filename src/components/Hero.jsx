import SpecularButton, { Mark, lightGlass, pillGlass } from './SpecularButton.jsx'

const POINTS = [
  { label: 'Denzif for the practice', icon: '/icons/point-denzif.png' },
  { label: 'Follow-up that runs itself', icon: '/icons/point-followup.png' },
  { label: 'Growth for US clinics', icon: '/icons/point-growth.png' },
]

export default function Hero({ onDemo }) {
  return (
    <section className="hero-wash hero-surface" aria-labelledby="hero-title">
      <div className="hero-stage">
        <div className="hero-copy">
          <SpecularButton data-motion="hero-item" as="p" {...pillGlass}>
            <Mark src="/icons/subtitle-pulse.png" />
            Healthcare technology. Growth partner.
          </SpecularButton>
          <h1 id="hero-title" data-motion="hero-item">
            Smarter healthcare

            for a <br /> <span className="mark">Healthier</span> tomorrow
          </h1>
          <p data-motion="hero-item" className="hero-lead">
            Denzif, automation, and marketing for clinics across the United States.
          </p>
          <div data-motion="hero-item" className="hero-actions">
            <SpecularButton {...lightGlass} onClick={onDemo}>
              <Mark src="/icons/icon-demo.png" />
              Book a demo
            </SpecularButton>
            <SpecularButton {...lightGlass} href="#services">
              <Mark src="/icons/icon-explore.png" />
              Explore our solutions
            </SpecularButton>
          </div>
        </div>
      </div>
      <ul data-motion="hero-item" className="hero-points">
        {POINTS.map((point) => (
          <li key={point.label}>
            <Mark src={point.icon} point />
            {point.label}
          </li>
        ))}
      </ul>
    </section>
  )
}
