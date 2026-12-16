import { useState } from 'react'
import { ArrowRight, CalendarCheck, Clock, Headset, MapPin, Phone, UserRound } from 'lucide-react'

function SiteMap() {
  const routes = [
    [UserRound, 'Who will I see?', 'Provider profile', 'Credentials, specialties, office days and a link to the services this clinician offers.'],
    [MapPin, 'Where do I go?', 'Location page', 'A map pin for the entrance, parking instructions, current hours and a direct number.'],
    [CalendarCheck, 'Can I book online?', 'Visit request', 'The right scheduler for the selected office, plus a clear explanation of what staff will confirm.'],
  ]
  return <>
    <h2>Build navigation around <em>patient questions.</em></h2>
    <div className="site-map">{routes.map(([Icon, question, page, answer]) =>
      <article key={page}><Icon/><span>{question}</span><ArrowRight/><h3>{page}</h3><p>{answer}</p></article>)}</div>
  </>
}

function CallRouting() {
  return <>
    <h2>Who takes <em>the call?</em></h2>
    <p>Compare three example routing rules. Your practice sets the hours, escalation contacts and scripts for each line.</p>
    <div className="call-rules">
      {[
        [Phone, 'Office open', 'Ring reception first', 'After an unanswered call, offer a callback or a supported scheduling action.'],
        [Clock, 'Lunch break', 'Cover routine questions', 'Use approved hours and directions. Send requests that require a person to a named callback queue.'],
        [Headset, 'After hours', 'Follow the on-call policy', 'Explain reopening times and follow the clinic’s instructions for urgent calls. Keep clinical judgment with staff.'],
      ].map(([Icon, label, rule, copy]) =>
        <article key={label}><span><Icon/>{label}</span><h3>{rule}</h3><p>{copy}</p></article>)}
    </div>
  </>
}

function AccessMap() {
  return <>
    <h2>Who can change <em>what?</em></h2>
    <p>A sample access review for a referral tracker. Your team approves the permissions and location boundaries for each role.</p>
    <div className="access-map">
      {[
        ['Intake coordinator', 'Create referrals and request missing documents', 'One assigned office'],
        ['Reviewer', 'Review files and return incomplete cases', 'Assigned cases only'],
        ['Scheduler', 'Contact cleared referrals and record outcomes', 'Ready-to-book queue'],
        ['Practice manager', 'Review overdue work and reassign tasks', 'Authorized locations'],
      ].map(([role, task, limit]) =>
        <article key={role}><strong>{role}</strong><p>{task}</p><span>{limit}</span></article>)}
    </div>
  </>
}

function ListingCheck() {
  const checks = ['The map pin points to the patient entrance.', 'The phone rings at the listed office.', 'The website and listing show the same hours.', 'The booking link opens the correct location.', 'Former addresses are marked as moved or closed.']
  const [checked, setChecked] = useState([])
  return <div className="listing-check">
    <div><h2>Check your <em>listing.</em></h2>
      <p>Open one public business profile and check each detail against your office information. This checklist stays in your browser until you leave the page.</p>
      <strong aria-live="polite">{checked.length} of {checks.length} checked</strong>
      <progress value={checked.length} max={checks.length} aria-label="Listing checks completed"/>
    </div>
    <div>{checks.map(check => <label key={check}>
      <input type="checkbox" checked={checked.includes(check)} onChange={e => setChecked(e.target.checked ? [...checked, check] : checked.filter(item => item !== check))}/>{check}
    </label>)}</div>
  </div>
}

function CostCalculator() {
  const [spend, setSpend] = useState(1200)
  const [bookings, setBookings] = useState(12)
  const cost = (spend / bookings).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
  return <div className="cost-calculator">
    <div><h2>What does a <em>booking cost?</em></h2>
      <p>Use your media spend and the number of appointments booked from those ads over the same period. This calculation excludes management fees.</p></div>
    <div>
      <label>Ad spend (USD)<input type="number" min="0" value={spend} onChange={e => setSpend(e.target.value)}/></label>
      <label>Bookings<input type="number" min="1" step="1" value={bookings} onChange={e => setBookings(e.target.value)}/></label>
      <output>{spend !== '' && spend >= 0 && bookings > 0 && Number.isInteger(Number(bookings))
        ? <><strong>{cost}</strong> per booking</> : 'Enter a nonnegative spend and at least one whole booking.'}</output>
    </div>
  </div>
}

const tools = { websites: SiteMap, automation: CallRouting, software: AccessMap, seo: ListingCheck, marketing: CostCalculator }

export default function ServiceTool({ id }) {
  const Tool = tools[id]
  return <section className="practice-tool"><div className="wrap band"><Tool/></div></section>
}
