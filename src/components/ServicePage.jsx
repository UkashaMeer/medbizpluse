import { useState } from 'react'
import { ArrowDown, ArrowRight, ArrowUpRight, Check, MapPin, MessageSquareText, MousePointer2, Phone, Search } from 'lucide-react'
import { serviceContent } from '../serviceContent'
import { FAQ } from './Company'
import ServiceTool from './ServiceTools'
import Services, { services } from './Services'

export function ServiceIndex({ consult }) {
  return <>
    <div className="page-lead"><div className="wrap">
      <span className="kicker">MedBiz Pluse services</span>
      <h1>What does your <em>practice need?</em></h1>
      <p>Explore five services for medical and dental offices. Each has its own project scope and custom quotation, separate from Denzif subscriptions.</p>
      <a className="text-link" href="/pricing">Looking for Denzif pricing? <ArrowUpRight/></a>
    </div></div>
    <Services/>
    <FAQ consult={consult}/>
  </>
}

function Example({ id, step }) {
  switch (id) {
    case 'websites':
      return <div className="example-site">
        <div>Family Dental <Phone/></div>
        <img src="/images/dental.jpg" alt="" loading="lazy"/>
        <h3>{['Care for all ages', 'Choose a location', 'Request received'][step]}</h3>
        <span>{['Plan your first visit', 'West office · View hours', 'Staff will confirm by phone'][step]} <MousePointer2/></span>
      </div>
    case 'automation':
      return <div className="example-chat">
        <strong><MessageSquareText/>Appointment reminder</strong>
        <p>Your visit is Thursday at 10 AM. Reply C to confirm or R to request a change. Reply STOP to opt out.</p>
        <b>{['C', 'R', 'STOP'][step]}</b>
        <span><Check/>{['Visit confirmed', 'Sent to scheduling', 'Opt-out recorded'][step]}</span>
      </div>
    case 'software':
      return <div className="example-queue"><strong>Referral #1042</strong>
        {['Check referral details', 'Review documents', 'Ready to schedule'].map((item, i) =>
          <div key={item} data-current={i === step}><i>{step > i ? <Check/> : i + 1}</i>{item}</div>)}
      </div>
    case 'seo':
      return <div className="example-listing">
        <strong><Search/> Dentist near me</strong>
        <div><MapPin/></div><h3>Westside Dental</h3>
        <span>{['Check address and map pin', 'Review location page', 'Verify live listing'][step]}</span>
      </div>
    case 'marketing':
      return <div className="example-spend">
        <strong>Example · $1,200 ad spend</strong>
        <h3>{['$10', '$50', '$100'][step]} <small>per {['click', 'inquiry', 'booking'][step]}</small></h3>
        {['Clicks', 'Inquiries', 'Bookings'].map((item, i) =>
          <div key={item} data-current={step === i}>{item}<i style={{ width: [55, 24, 12][i] + '%' }}/>{[120, 24, 12][i]}</div>)}
      </div>
  }
}

function Walkthrough({ service, content }) {
  const [step, setStep] = useState(0)
  return <section className="ocean" id="example">
    <div className="wrap band scenario">
      <div>
        <span className="kicker">Example workflow</span>
        <h2>{content.story[0]} <em>{content.story[1]}</em></h2>
        <p>{content.story[2]}</p>
        <div className="scenario-options" role="group" aria-label="Explore the example">
          {content.steps.map(([name], i) =>
            <button key={name} aria-pressed={step === i} onClick={() => setStep(i)}>
              <span>0{i + 1}</span>{name}<ArrowRight/>
            </button>)}
        </div>
      </div>
      <div className="scenario-view" aria-live="polite">
        <div className="example-art"><Example id={service.id} step={step}/></div>
        <p>{content.steps[step][1]}</p>
      </div>
    </div>
  </section>
}

function Quote({ service, content, onContact }) {
  const [scope, setScope] = useState([])
  return <section id="service-pricing" className="band wrap quote-layout">
    <div>
      <span className="kicker">{service.title} pricing</span>
      <h2>{content.plan}</h2>
      <p>{content.factors}</p>
      <h3>What to bring</h3>
      <p>{content.prepare}</p>
    </div>
    <div className="scope-builder">
      <span>{content.basis}</span><h3>Custom quotation</h3>
      <fieldset><legend>Choose what to include in your consultation.</legend>
        {service.options.map(item =>
          <label key={item}>
            <input type="checkbox" checked={scope.includes(item)}
              onChange={e => setScope(e.target.checked ? [...scope, item] : scope.filter(value => value !== item))}/>
            {item}
          </label>)}
      </fieldset>
      <button className="btn pearl" onClick={() => onContact(service.title, scope)}>Request a quote <ArrowUpRight/></button>
      <small>We’ll confirm the scope on a call before quoting a price.</small>
    </div>
  </section>
}

export default function ServicePage({ service, onContact }) {
  const { id, title, Icon, Art } = service
  const content = serviceContent[id]
  const next = services[(services.indexOf(service) + 1) % services.length]
  const consult = () => onContact(title)
  return <div className={'service-page page-' + id}>
    <section className="service-hero">
      <div className="wrap">
        <div>
          <a className="kicker" href="/services"><Icon/>{title}</a>
          <h1>{content.headline[0]} <em>{content.headline[1]}</em></h1>
          <p>{content.intro}</p>
          <div className="actions">
            <a className="btn primary" href="#service-pricing">Plan & pricing <ArrowDown/></a>
            <button className="btn secondary" onClick={consult}>Talk to us <ArrowUpRight/></button>
          </div>
        </div>
        <div className="hero-art" id={id} aria-hidden="true">
          <img src={'/images/' + content.photo + '.jpg'} alt="" fetchPriority="high"/>
          <div className="service-art"><Art/></div>
        </div>
      </div>
    </section>
    <nav className="chapter-nav" aria-label="On this page">
      <a href="#scope">Overview</a><a href="#example">Example</a><a href="#process">Process</a><a href="#service-pricing">Pricing</a><a href="#faq">FAQs</a>
    </nav>
    <section id="scope" className="wrap band capabilities">
      <h2>{content.scope[0]} <em>{content.scope[1]}</em></h2>
      <div>{content.features.map(([heading, copy], i) => <article key={heading} data-reveal>
        <span>0{i + 1}</span><h3>{heading}</h3><p>{copy}</p>
      </article>)}</div>
    </section>
    <Walkthrough service={service} content={content}/>
    <section className="wrap band project" id="process">
      <div>
        <span className="kicker">{content.project[0]}</span><h2>{content.project[1]}</h2>
        <div className="project-photo"><i className={'practice-photo ' + content.people}/></div>
      </div>
      <div>{content.work.map(([heading, copy], i) => <article key={heading} data-reveal>
        <span>0{i + 1}</span><div><h3>{heading}</h3><p>{copy}</p></div>
      </article>)}</div>
    </section>
    <aside className="field-note">
      <div className="wrap" data-reveal><span className="kicker"><Icon/>Practice check</span><p>{content.example}</p></div>
    </aside>
    <Quote service={service} content={content} onContact={onContact}/>
    <ServiceTool id={id}/>
    <FAQ consult={consult} questions={content.faq}/>
    <div className="wrap next-page"><a href="/services">All services</a>
      <a className="text-link" href={next.path}>{next.title} <ArrowRight/></a>
    </div>
  </div>
}
