import { PulseIcon } from './Icons.jsx'
import SpecularButton, { Mark, darkGlass } from './SpecularButton.jsx'

export default function CloseBand({ onDemo }) {
  return (
    <section data-motion="section" className="close-band" aria-labelledby="close-title">
      <div className="shell flex flex-col items-start justify-between gap-8 py-16 lg:flex-row lg:items-center lg:py-20">
        <div className="max-w-2xl">
          <p className="text-foam-soft">Ready to grow your practice?</p>
          <h2 id="close-title" className="section-title mt-2 text-foam">Let’s build a healthier future together</h2>
          <p className="mt-4 max-w-[48ch] text-foam-soft">
            Book a free demo and discover how MedBiz Pluse can help your practice.
          </p>
          <SpecularButton {...darkGlass} className="mt-6" lineColor="#7dffe0" baseColor="#0C9084" onClick={onDemo}>
            <Mark src="/icons/icon-demo.png" />
            Book a demo
          </SpecularButton>
        </div>
        <div className="text-foam" aria-hidden="true">
          <PulseIcon />
        </div>
      </div>
    </section>
  )
}
