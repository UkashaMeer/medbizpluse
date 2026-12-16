import { useState } from 'react'
import { ArrowDown, ArrowUpRight, CalendarDays, ClipboardList, CreditCard, MessagesSquare, Headset, ShieldCheck } from 'lucide-react'
import { FAQ } from './Company'
import { Pricing } from './Practice'
import { customTopic } from '../../shared/catalog'

const modules = [
  [CalendarDays, 'Scheduling', 'A chair and a provider for every visit',
    'Create, reschedule, confirm or cancel visits in the daily schedule. Set clinic hours, appointment types and availability rules. Check patients in, follow up on recalls and fill gaps from the waitlist.',
    'Denzif checks chair and provider conflicts even during simultaneous edits. Online requests from new patients may still need staff follow-up.'],
  [ClipboardList, 'Clinical records', 'From a patient history to a phased plan',
    'Keep medical and dental history, allergies, medications, notes, images, reports and consents on the chart. Organize procedures into cases and plan phases, priorities, CDT codes, fees and estimated insurance and patient portions.',
    'Manual periodontal charting is available. Voice perio charting is unavailable. Patient acceptance and financing workflows are incomplete.'],
  [CreditCard, 'Billing & insurance', 'Track invoices and payments',
    'Create invoices, record payments and review billing status. Capture primary and secondary coverage. Eligible plans and integrations support eligibility checks, dental claims, payer responses and electronic remittance advice.',
    'Some payment review is manual. Card storage, text-to-pay, payment plans and a complete family ledger and accounts receivable reporting suite are unavailable.'],
  [MessagesSquare, 'Portal & messages', 'Share the right details with each patient',
    'Patients can view selected appointments, reports and treatment plans. Clinics can connect WhatsApp and configure Telnyx SMS for consent preferences, STOP and HELP, confirmation replies and reschedule requests.',
    'US texting requires provider setup and registration. Calls, messages and alerts remain separate. Full self-service forms, payments, messaging and patient-led scheduling are still in progress.'],
  [Headset, 'AI assistance', 'Give routine calls a clear next step',
    'The configured phone receptionist can answer clinic questions, verify returning patients, check slots and handle supported booking changes. It can collect new-patient and insurance details, add verified patients to a waitlist, transfer calls or create callbacks.',
    'The agent follows configured emergency instructions. It cannot diagnose, promise benefits, process payments or sign notes. Staff must review AI voice notes and drafts of prescriptions and consent forms. Fully automated intake, insurance and revenue workflows are not available.'],
  [ShieldCheck, 'Administration', 'Control access by role and clinic',
    'Manage providers, staff, chairs, office hours, subscriptions, Denzif invoices and feature access. Controls include one-time passcodes, session controls, clinic-level access checks, audit logs, protected files and backup tools.',
    'Technical controls alone do not establish HIPAA compliance. Review vendor agreements, policies, risk analysis and deployment-specific safeguards before using patient data.'],
]

export function FeatureGuide() {
  const [selected, setSelected] = useState(0)
  const [Icon, , heading, copy, note] = modules[selected]
  return <section className="ocean" id="features">
    <div className="wrap band">
      <h2>Inside <em>Denzif</em></h2>
      <div className="module-layout">
        <div className="module-buttons" role="group" aria-label="Denzif features">
          {modules.map(([Symbol, name], i) =>
            <button key={name} aria-pressed={i === selected} onClick={() => setSelected(i)}><Symbol/>{name}</button>)}
        </div>
        <article aria-live="polite" className="module-panel">
          <Icon/><h3>{heading}</h3><p>{copy}</p><p>{note}</p>
        </article>
      </div>
    </div>
  </section>
}

const questions = [
  ['What does the annual price save?', 'Twelve monthly payments of $450 total $5,400. A year at $3,500 saves $1,900 over that period.'],
  ['Can I move data from my current system?', 'Patient imports and duplicate merging are available. Full migrations from Open Dental, Dentrix and Eaglesoft are incomplete. Review your export formats, mapping and validation needs with us first.'],
  ['Are AI and insurance included automatically?', 'Confirm the feature list for your clinic before signing up. Phone answering needs clinic instructions, insurance features require supported plans and integrations, and production SMS needs provider setup and registration.'],
  ['Can I buy a website or marketing separately?', 'Yes. Each MedBiz Pluse service has a separate scope and quotation. Advertising spend is separate from campaign management and Denzif subscriptions.'],
  ['Does choosing a plan charge my card?', 'No. This site lets you request a consultation. We’ll confirm the time by email and discuss your requirements before you commit.'],
]

export function ProductPage({ onContact, pricing }) {
  const consult = () => onContact(customTopic)
  return <>
    {pricing ? <Pricing standalone onContact={onContact}/> :
      <section className="product-intro">
        <div className="wrap">
          <span className="kicker">Denzif · Dental practice software</span>
          <h1>From the front desk<br/>to the <em>dental chair.</em></h1>
          <p>Manage appointments, clinical records, billing and patient communication in one dental practice management system.</p>
          <div className="actions">
            <a className="btn primary" href="#pricing">See pricing <ArrowDown/></a>
            <a className="btn secondary" href="https://denzif.com" target="_blank" rel="noreferrer">Visit Denzif <ArrowUpRight/></a>
          </div>
        </div>
      </section>}
    <FeatureGuide/>
    {!pricing && <Pricing onContact={onContact}/>}
    <FAQ consult={consult} questions={questions}/>
  </>
}
