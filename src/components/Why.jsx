import { CheckIcon } from './Icons.jsx'
import SpecularButton, { Mark, lightGlass } from './SpecularButton.jsx'

const POINTS = [
  'Specialized in US healthcare',
  'AI-powered solutions',
  'Proven results',
  'Dedicated support',
]

export default function Why({ onDemo }) {
  return (
    <section id="about" data-motion="section" className="bg-paper py-16 lg:py-24" aria-labelledby="about-title">
      <div className="shell why-grid">
        <div className="flex flex-col items-start gap-5">
          <p className="text-base text-tide">Why MedBiz Pluse</p>
          <h2 id="about-title" className="section-title">Built for healthcare. Designed for growth.</h2>
          <p className="max-w-[46ch] text-ink-soft">
            We combine cutting-edge technology with industry expertise to help you grow.
          </p>
          <ul className="flex flex-col gap-3">
            {POINTS.map((point) => (
              <li key={point} className="flex items-center gap-3 text-tide">
                <CheckIcon />
                <span className="text-ink">{point}</span>
              </li>
            ))}
          </ul>
          <SpecularButton {...lightGlass} onClick={onDemo}>
            <Mark src="/icons/icon-demo.png" />
            Get started
          </SpecularButton>
        </div>
        <div className="collage">
          <figure className="photo building aspect-[16/9]" data-slot="clinic">
            <img src="/images/clinic.jpg" alt="Modern white clinic building in daylight" width="1200" height="800" />
          </figure>
          <figure className="photo aspect-[4/3]" data-slot="dental">
            <img src="/images/dental.jpg" alt="Pale blue dental chair in a treatment room" width="1200" height="900" loading="lazy" />
          </figure>
          <figure className="photo relative aspect-square" data-slot="stethoscope">
            <img src="/images/scope.jpg" alt="Stethoscope on a white surface" width="800" height="800" loading="lazy" />
            <p className="panel absolute bottom-3 left-3 right-3 px-3 py-2 text-sm font-medium text-ink">
              Trusted by 50+ clinics
            </p>
          </figure>
        </div>
      </div>
    </section>
  )
}
