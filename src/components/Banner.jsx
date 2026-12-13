import SpecularButton, { Mark, darkGlass } from './SpecularButton.jsx'
import { shell, title } from '../tw.js'

export default function Banner() {
  return (
    <section id="solutions" data-motion="section" className="relative isolate min-h-80 overflow-clip bg-navy text-foam lg:min-h-[22rem]" aria-labelledby="solutions-title">
      <img
        className="absolute inset-0 h-full w-full max-w-none object-cover object-center"
        src="/images/skyline.jpg"
        alt="New York skyline across the river at blue hour"
        width="1600"
        height="900"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-navy to-navy-fade lg:bg-gradient-to-r lg:from-navy lg:from-[38%] lg:to-navy-fade" />
      <div className={`${shell} relative z-[1] py-16 lg:py-24`}>
        <div className="max-w-xl">
          <h2 id="solutions-title" className={`${title} text-foam`}>Powering healthcare across the USA</h2>
          <p className="mt-4 max-w-[46ch] text-foam-soft">
            From small clinics to large practices, we’re proud to support healthcare providers across the United States.
          </p>
          <p className="mt-3 text-foam-soft">Office #04, 15500 Voss Rd, Sugar Land, TX 77498.</p>
          <SpecularButton {...darkGlass} className="mt-6" href="#products">
            <Mark src="/icons/trending-up.svg" />
            Our impact
          </SpecularButton>
        </div>
      </div>
    </section>
  )
}
