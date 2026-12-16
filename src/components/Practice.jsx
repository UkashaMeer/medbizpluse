import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, CalendarDays, CalendarRange, Check } from 'lucide-react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { plans, customTopic } from '../../shared/catalog'

const usd = amount => '$' + amount.toLocaleString('en-US')
const savings = usd(plans[0].amount * 12 - plans[1].amount)

export function Pricing({ onContact, standalone = false }) {
  const Title = standalone ? 'h1' : 'h2'
  return <section id="pricing" className="wrap band" aria-labelledby="pricing-title">
    <div className="section-heading" data-reveal>
      <div>
        <Title id="pricing-title">Denzif <em>pricing</em></Title>
        <p>Dental practice management software. Choose how often you pay, in USD.</p>
      </div>
      <a className="text-link" href="/denzif">Explore Denzif features <ArrowUpRight/></a>
    </div>
    <div className="offers" data-reveal>
      {plans.map(({ name, amount, period, topic }, i) => <article key={name}>
        <div className="plan-top">
          <h3>{i ? <CalendarRange/> : <CalendarDays/>}{name}</h3>
          <p>{i ? 'Save ' + savings + ' compared with 12 monthly payments.' : 'Pay one month at a time.'}</p>
          <div className="price"><strong>{usd(amount)}</strong> / {period}</div>
          <button className={i ? 'btn pearl' : 'btn primary'} onClick={() => onContact(topic)}>
            Discuss {name.toLowerCase()} plan <ArrowUpRight/>
          </button>
        </div>
      </article>)}
    </div>
    <div className="plan-features">
      {['Appointments and recalls', 'Patient records and treatment plans', 'Invoicing and payment tracking'].map(item =>
        <span key={item}><Check/>{item}</span>)}
    </div>
    <p className="plan-terms">Ask about AI phone service, messaging and insurance before choosing a plan. Availability depends on your plan, integrations and provider setup.</p>
    <div className="pricing-note">
      <div><h3>Need a custom quotation?</h3><p>Tell us about your locations, integrations and team requirements.</p></div>
      <button className="btn secondary" onClick={() => onContact(customTopic)}>Request a quote <ArrowUpRight/></button>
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
