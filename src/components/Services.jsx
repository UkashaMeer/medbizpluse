import { ArrowUpRight, CalendarDays, Check, CodeXml, Cross, Globe2, Inbox, MapPin, Megaphone, MessageSquareText, Search, Send, Workflow, MousePointer2, Clock3, Route } from 'lucide-react'

function Website() {
  return <div className="site-demo">
    <div><Cross/>Westlake Medical <span>Care</span><span>Our team</span></div>
    <section>
      <strong>Family care,<br/>close to home.</strong>
      <span>Book a visit <ArrowUpRight/></span>
      <MousePointer2 className="cursor"/>
      <div className="web-book"><CalendarDays/>Thursday, May 14 <b>10 AM</b><Check/></div>
    </section>
  </div>
}

function Automation() {
  return <div className="flow-demo">
      <i className="practice-photo dental-scene"/>
    <span className="flow-track"/>
    <div><CalendarDays/>Visit scheduled<time>9:00 AM</time></div>
    <div><Send/>Text reminder sent<Check/></div>
    <div><MessageSquareText/>Patient confirmed<Check/></div>
  </div>
}

function Software() {
  return <div className="queue-demo">
    <strong><Inbox/>Referral inbox<small>Today</small></strong>
    <aside><Clock3/>Ready to schedule</aside>
    {['Review referral', 'Verify coverage', 'Schedule visit'].map(label =>
      <div key={label}><span><Check/></span>{label}</div>)}
  </div>
}

function LocalSearch() {
  return <div className="search-demo">
    <div><Search/><span>Dentist near me</span></div>
    <div><img src="/images/dental.jpg" alt="" loading="lazy"/>
      <span>Oak Park Dental<small>Open today · 0.6 mi</small></span><MapPin/></div>
    <aside><Route/>Directions <b>4 min</b></aside>
  </div>
}

function Marketing() {
  return <div className="ads-demo">
    <aside>Friday · 12 requests</aside>
    <strong>Appointment requests</strong><small>Last 7 days</small>
    <div>{[32,51,40,61,72,60,92].map((value, i) => <span key={i}>
      <i style={{ height: value + '%', animationDelay: i * .16 + 's' }}/>{'MTWTFSS'[i]}
    </span>)}</div>
  </div>
}

export const services = [
  { title: 'Website development', id: 'websites', Icon: Globe2, Art: Website, summary: 'Service pages and booking',
    copy: 'Show patients who they’ll see, what to bring and how to request a visit from their phone.' },
  { title: 'AI automation', id: 'automation', Icon: Workflow, Art: Automation, summary: 'Reminders and follow-up',
    copy: 'Follow up on missed calls, send reminders and route questions that need a person to the right team member.' },
  { title: 'Custom software', id: 'software', Icon: CodeXml, Art: Software, summary: 'Staff portals and integrations',
    copy: 'Track intake forms and referrals in a shared queue your staff can use across locations.' },
  { title: 'Local SEO', id: 'seo', Icon: Search, Art: LocalSearch, summary: 'Maps and local search',
    copy: 'Help nearby patients find the right office with accurate listings, hours and location pages.' },
  { title: 'Marketing & paid ads', id: 'marketing', Icon: Megaphone, Art: Marketing, summary: 'Search and social campaigns',
    copy: 'Connect ad spend to calls and appointment requests so you know which campaigns to keep.' },
]

export default function Services({ onContact }) {
  return <section className="band wrap" id="services" aria-labelledby="services-title">
    <div className="section-heading" data-reveal>
      <h2 id="services-title">Practice <em>services</em></h2>
      <p>Start with a single task or connect the steps between a patient’s first search and their next visit.</p>
    </div>
    <div className="service-grid">
      {services.map(({ title, id, Art, copy }) => <article key={id} id={id} data-reveal>
        <div className="service-art" aria-hidden="true"><Art/></div>
        <div className="service-body">
          <h3>{title}</h3><p>{copy}</p>
          <button onClick={() => onContact(title)} aria-label={`Discuss ${title}`}><ArrowUpRight/></button>
        </div>
      </article>)}
    </div>
  </section>
}
