import { useState } from 'react'
import { ArrowUp, ArrowUpRight, Check, Mail, MapPin, Phone, Plus } from 'lucide-react'
import { services } from './Services'

const phases = [
  { heading: 'Walk through a busy day', image: 'calls', output: 'Workflow review',
    text: 'Show us where work gets stuck. If calls go unanswered at lunch, we’ll look at what happens to each inquiry when the team returns.' },
  { heading: 'Agree on a plan and price', image: 'reports', output: 'Scope and estimate',
    text: 'We check what your phone and scheduling tools support, then lay out what we’ll build, who’s involved and what it costs.' },
  { heading: 'Try it with your team', image: 'training', output: 'Staff walkthrough',
    text: 'Your staff runs through sample calls and bookings before launch. We adjust the messages and handoffs based on their feedback.' },
  { heading: 'Review the first results', image: 'review', output: 'Follow-up review',
    text: 'We compare how quickly callers hear back and how many requests turn into visits. Together we decide what to change next.' },
]

export function Process({ consult }) {
  return <section className="ocean" id="about" aria-labelledby="process-heading">
    <div className="band wrap process">
      <div className="process-intro">
        <h2 id="process-heading">How we <em>work</em></h2>
        <div className="phase-image" aria-hidden="true">
          {phases.map(({ image, output }) => <div key={image}>
            <i className={`practice-photo ${image}`}/>
            <span><Check/>{output}</span>
          </div>)}
        </div>
      </div>
      <div className="phase-list">
        {phases.map(({ heading, text }, i) => <article key={heading}>
          <span>0{i + 1}</span><div><h3>{heading}</h3><p>{text}</p></div>
        </article>)}
        <button className="btn pearl" onClick={consult}>Meet with our team <ArrowUpRight/></button>
      </div>
    </div>
  </section>
}

const commonQuestions = [
  ['Who do you work with?', 'We work with medical and dental teams across the US, from independent offices to practices with multiple locations. Our team is based in Sugar Land, Texas.'],
  ['Can we start with just one service?', 'Yes. We can scope a single project, such as a website, a referral tracker or an appointment reminder workflow.'],
  ['Can we keep our current software?', 'We’ll review what your software supports and flag any limitations before proposing an integration or a replacement.'],
  ['Does Denzif pricing include marketing?', 'Denzif pricing covers dental practice software. We quote marketing separately, and you set a separate budget for ad platforms.'],
  ['Which messages can we automate?', 'You decide which reminders and routine replies go out automatically and which questions go straight to your staff.'],
  ['What should I bring to a consultation?', 'Bring a goal, a list of your current tools and one example of a task that takes too long. Leave out patient names and health information.'],
  ['What happens after I choose a time?', 'Our team will email you to confirm the time or suggest another opening. The calendar shows US Central Time.'],
]

export function FAQ({ consult, questions = commonQuestions }) {
  const [open, setOpen] = useState(0)
  return <section id="faq" className="band wrap faq" aria-labelledby="faq-heading">
    <div className="faq-intro">
      <h2 id="faq-heading">Common <em>questions</em></h2>
      <p>Wondering how this would work with your current setup?</p>
      <button className="text-link" onClick={consult}>Ask our team <ArrowUpRight/></button>
    </div>
    <div className="answers">
      {questions.map(([question, answer], i) =>
        <div className="answer" key={question}>
          <h3><button aria-expanded={open === i} aria-controls={`answer-${i}`}
            onClick={() => setOpen(open === i ? -1 : i)}>
            {question}<Plus/>
          </button></h3>
          <div id={`answer-${i}`} aria-hidden={open !== i}><div><p>{answer}</p></div></div>
        </div>)}
    </div>
  </section>
}

export function Footer({ consult }) {
  return <footer id="contact" className="ocean">
    <div className="wrap">
      <div className="closing" data-reveal>
        <div><h2>Let’s talk about <em>your practice</em></h2>
          <p>Bring one challenge to a 30-minute call with our team.</p>
          <button className="btn pearl" onClick={consult}>Book a consultation <ArrowUpRight/></button>
        </div>
      </div>
      <div className="footer-links">
        <div>
          <a className="footer-logo" href="/"><span className="brand-mark"/>MedBiz Pluse</a>
          <p>Healthcare software and marketing for US practices.</p>
        </div>
        <nav aria-label="Services"><strong>Services</strong>
          {services.map(({ title, id, path }) => <a key={id} href={path}>{title}</a>)}
        </nav>
        <nav aria-label="Explore"><strong>Explore</strong>
          <a href="/denzif">Denzif</a><a href="/about">About us</a>
          <a href="/pricing">Pricing</a><a href="/services">All services</a>
          <a href="/contact">Contact us</a><a href="/privacy-policy">Privacy policy</a>
          <a href="/#faq">FAQs</a>
        </nav>
        <div>
          <strong>Get in touch</strong>
          <a href="mailto:info@medbizpluse.com"><Mail/>info@medbizpluse.com</a>
          <a href="tel:+12527871035"><Phone/>+1 (252) 787-1035</a>
          <p><MapPin/>15500 Voss Rd, Office #04<br/>Sugar Land, TX 77498</p>
        </div>
      </div>
      <div className="legal"><span>© {new Date().getFullYear()} MedBiz Pluse</span><a href="#top">Back to top <ArrowUp/></a></div>
      <svg className="wordmark" aria-hidden="true" viewBox="0 0 1200 180" preserveAspectRatio="none">
        <text x="0" y="156" textLength="1200" lengthAdjust="spacingAndGlyphs">MedBiz Pluse</text>
      </svg>
    </div>
  </footer>
}
