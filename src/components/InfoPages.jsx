import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { Process, FAQ } from './Company'

export function About({ consult }) {
  return <>
    <section className="wrap about-lead">
      <div><span className="kicker">About MedBiz Pluse</span>
        <h1>Built around a <em>practice day.</em></h1>
        <p>We’re a healthcare software and marketing team based in Sugar Land, Texas. We work with US medical and dental practices on the everyday details that connect a first inquiry to a visit.</p>
        <a href="/contact" className="btn primary">Contact us <ArrowUpRight/></a>
      </div>
      <div className="about-photo"><i className="practice-photo training"/></div>
    </section>
    <section className="about-paths"><div className="wrap band">
      <article><h2>Dental <em>software</em></h2>
        <p>Denzif brings scheduling, clinical records, billing and communication into one dental practice system. We’ll walk through the tools your team needs and check what depends on an integration.</p>
        <a className="text-link" href="/denzif">Meet Denzif <ArrowUpRight/></a>
      </article>
      <article><h2>Practice <em>services</em></h2>
        <p>We build websites and custom tools, set up front desk automation and manage local search and advertising. Each project starts with a specific problem your staff can describe.</p>
        <a className="text-link" href="/services">Explore services <ArrowUpRight/></a>
      </article>
    </div></section>
    <Process consult={consult}/>
    <FAQ consult={consult}/>
  </>
}

export function Contact({ consult }) {
  return <>
    <section className="contact-lead"><div className="wrap">
      <span className="kicker">Contact us</span>
      <h1>Let’s talk about <em>your practice.</em></h1>
      <p>Tell us what your staff would like to change. We can discuss Denzif, review a service quotation or help you decide where to start.</p>
      <button className="btn primary" onClick={consult}>Request a 30-minute call <ArrowUpRight/></button>
    </div></section>
    <div className="wrap contact-methods">
      <a href="mailto:info@medbizpluse.com"><Mail/><h3>Email us</h3>info@medbizpluse.com</a>
      <a href="tel:+12527871035"><Phone/><h3>Call us</h3>+1 (252) 787-1035</a>
      <address><MapPin/><h3>Our office</h3>15500 Voss Rd, Office #04<br/>Sugar Land, TX 77498</address>
    </div>
    <section className="wrap band call-guide">
      <h2>Before <em>your call</em></h2>
      <div><p>Choose a time in US Central Time. Our team will email to confirm or suggest another opening. For a quote, bring your goals, current tools and the number of offices involved.</p>
        <p>Please share business information only. Contact your own care provider for appointments, records or medical advice.</p>
        <a className="text-link" href="/privacy-policy">Read our privacy policy <ArrowUpRight/></a>
      </div>
    </section>
  </>
}

const privacy = [
  ['Where this policy applies', 'This policy describes the MedBiz Pluse marketing website and consultation requests. Denzif clinic accounts, patient portals and the records a practice maintains are separate. Contact your practice for questions about your patient information.'],
  ['Information you share', 'When you request a call, we ask for your name, practice, work email, preferred date and time, and consultation topic. You may include a phone number and project options. Direct emails and phone calls can also include information you choose to share. Please leave out patient details and medical records.'],
  ['How we use it', 'We use these details to respond, arrange a consultation, understand the requested services and prepare a quotation. Submitting a form requests a time. Our team confirms it separately.'],
  ['Technical information', 'The site receives technical information such as your network address when you connect. The booking server temporarily counts submissions by network address over a ten-minute window to limit abuse. Hosting providers may retain request logs. The consultation form does not require advertising cookies.'],
  ['Delivery and storage', 'The booking form sends your request to our team by email through a mail provider. The form handler does not create a separate customer database. Messages may remain in team inboxes and provider backups. Hosting and email providers process information to operate these services.'],
  ['Retention and requests', 'Retention can vary by correspondence, service provider and applicable recordkeeping obligations. To ask about access, correction or deletion, contact us using the details below. We may need to verify your identity and consider applicable legal requirements before responding.'],
  ['Security and outside links', 'Email and internet transfers carry risks. Use this site only for business inquiries. Other websites, including linked product sites, have their own privacy practices. Review their notices before sharing information.'],
  ['Changes and contact', 'We may update this page as the website changes. For questions about this notice or a privacy request, contact MedBiz Pluse at 15500 Voss Rd, Office #04, Sugar Land, TX 77498.'],
]

export function Privacy() {
  return <>
    <div className="page-lead"><div className="wrap">
      <span className="kicker">MedBiz Pluse website</span><h1>Privacy <em>policy</em></h1>
      <p>How we handle information when you visit this site or ask us to contact you.</p>
    </div></div>
    <div className="wrap band privacy-layout">
      <nav aria-label="Privacy policy contents">{privacy.map(([name], i) => <a key={name} href={'#policy-' + i}>{name}</a>)}</nav>
      <article>{privacy.map(([name, body], i) => <section key={name} id={'policy-' + i}><h2>{name}</h2><p>{body}</p></section>)}
        <a className="text-link" href="mailto:info@medbizpluse.com">info@medbizpluse.com <ArrowUpRight/></a>
      </article>
    </div>
  </>
}
