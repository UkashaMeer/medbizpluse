import SpecularButton, { Mark, darkGlass } from './SpecularButton.jsx'

export default function Banner() {
  return (
    <section id="solutions" data-motion="section" className="banner" aria-labelledby="solutions-title">
      <img src="/images/skyline.jpg" alt="New York skyline across the river at blue hour" width="1600" height="900" />
      <div className="shell py-16 lg:py-24">
        <div className="max-w-xl">
          <h2 id="solutions-title" className="section-title text-foam">Powering healthcare across the USA</h2>
          <p className="mt-4 max-w-[46ch] text-foam-soft">
            From small clinics to large practices, we’re proud to support healthcare providers across the United States.
          </p>
          <p className="mt-3 text-foam-soft">Office #04, 15500 Voss Rd, Sugar Land, TX 77498.</p>
          <SpecularButton {...darkGlass} className="mt-6" href="#products">
            <Mark src="/icons/point-growth.png" />
            Our impact
          </SpecularButton>
        </div>
      </div>
    </section>
  )
}
