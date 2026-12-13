import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, Building2, Check, PanelsTopLeft, TrendingUp } from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

// Illustrative US rates. Replace with approved rates before launch.
const offers = [
  { name: 'Essentials', monthly: 450, Icon: PanelsTopLeft, copy: 'For a single office getting found online.',
    items: ['Website hosting and updates', 'Google Business Profile management', 'Local search optimization', 'Monthly traffic report'] },
  { name: 'Growth', monthly: 900, Icon: TrendingUp, copy: 'For teams turning more inquiries into visits.',
    items: ['Search and social ad management', 'Campaign landing pages', 'Missed call text follow-up', 'Appointment request tracking'] },
  { name: 'Multi-location', monthly: 1800, Icon: Building2, copy: 'For teams coordinating several offices.',
    items: ['Up to three practice locations', 'Local pages for each office', 'Location-based inquiry routing', 'Reporting across offices'] },
]
const usd = amount => '$' + amount.toLocaleString('en-US')

export function Pricing({ onContact }) {
  const [annual, setAnnual] = useState(false)
  return <section id="pricing" className="wrap band" aria-labelledby="pricing-title">
    <div className="section-heading" data-reveal>
      <div>
        <h2 id="pricing-title">Plans and <em>pricing</em></h2>
        <p>Sample rates in USD. We’ll confirm the scope and price on your call.</p>
      </div>
      <div className="billing" role="group" aria-label="Billing frequency">
        <button aria-pressed={!annual} onClick={() => setAnnual(false)}>Monthly</button>
        <button aria-pressed={annual} onClick={() => setAnnual(true)}>Yearly <span>Save 2 months</span></button>
      </div>
    </div>
    <div className="offers" data-reveal>
      {offers.map(({ name, monthly, Icon, copy, items }, i) => <article key={name}>
        <div className="plan-top">
          <h3><Icon/>{name}</h3>
          <p>{copy}</p>
          <div className="price" aria-live="polite">
            <strong>{usd(annual ? monthly * 10 : monthly)}</strong> / {annual ? 'year' : 'month'}
          </div>
          <button className={i === 1 ? 'btn pearl' : 'btn primary'} aria-label={`Discuss the ${name} plan`}
            onClick={() => onContact(name + ' plan')}>Discuss plan <ArrowUpRight/></button>
        </div>
        <div className="inclusions">
          <strong>{i ? `Everything in ${offers[i - 1].name}, plus` : 'What’s included'}</strong>
          <ul>{items.map(item => <li key={item}><Check/>{item}</li>)}</ul>
        </div>
      </article>)}
    </div>
    <div className="pricing-note">
      <p>Ad spend, new website builds and custom software are priced separately.</p>
      <button className="text-link" onClick={() => onContact('General consultation')}>Discuss a custom project <ArrowUpRight/></button>
    </div>
  </section>
}

// Add approved { quote, role, image } entries here. The section stays out of production until then.
const approved = []
const samples = import.meta.env.DEV ? [
  { quote: 'When the phone rings during check-in, we can finish helping the person at the desk and still see who needs a call back.', role: 'Front desk coordinator', image: 'sarah' },
  { quote: 'I used to open three tabs to prepare for our morning meeting. Now I can see the schedule and outstanding balances together.', role: 'Dental practice manager', image: 'james' },
  { quote: 'Our website finally answers the questions we hear every day. New patients know which office to call and what to bring.', role: 'Medical practice owner', image: 'emily' },
] : []

export function Testimonials() {
  const [index, setIndex] = useState(0)
  const ref = useRef(null)
  const stories = approved.length ? approved : samples
  const count = stories.length
  useLayoutEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let current = 0
    const trigger = ScrollTrigger.create({
      trigger: ref.current, start: 'top 48%', end: 'bottom 52%',
      onUpdate: ({ progress }) => {
        // A small dead zone prevents trackpad jitter from reversing a transition.
        const position = progress * count
        if (position < current - .08 || position > current + 1.08) {
          current = Math.min(count - 1, Math.floor(position))
          setIndex(current)
        }
      },
    })
    return () => trigger.kill()
  }, [count])
  if (!count) return null
  const previous = (index + count - 1) % count
  const next = (index + 1) % count
  return <section ref={ref} className="testimonials" aria-label="Testimonials">
    <div className="wrap">
      <strong>{approved.length ? 'Client testimonials' : 'Sample testimonials · Development only'}</strong>
      <div className="story-line">
        {[previous, index, next].map((active, slot) => slot === 1 ?
          <div className="story-stage" key={slot}>
            {stories.map(({ image, role, quote }, i) =>
              <figure key={image} aria-hidden={i !== active}>
                <div><blockquote>“{quote}”</blockquote><figcaption>{role}</figcaption></div>
                <img src={`/images/${image}.jpg`} alt="" loading="lazy"/>
              </figure>)}
          </div> :
          count > 1 && <button key={slot} aria-label={slot ? 'Show next story' : 'Show previous story'} onClick={() => setIndex(active)}>
            {stories.map(({ image }, i) =>
              <img key={image} src={`/images/${image}.jpg`} alt="" loading="lazy" aria-hidden={i !== active}/>)}
          </button>)}
      </div>
      {count > 1 && <div className="story-controls">
        <button aria-label="Previous testimonial" onClick={() => setIndex(previous)}><ArrowLeft/></button>
        <span>{index + 1} / {count}</span>
        <button aria-label="Next testimonial" onClick={() => setIndex(next)}><ArrowRight/></button>
      </div>}
    </div>
  </section>
}
