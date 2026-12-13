import { useState } from 'react'
import { ArrowUpRight, CalendarDays, CalendarCheck2, ChartNoAxesColumn, ClipboardList, LayoutDashboard, Package, ReceiptText, UsersRound } from 'lucide-react'

const modules = [
  { name: 'Dashboard', Icon: LayoutDashboard, title: 'Practice overview',
    copy: 'Review visits, payments, and the day’s schedule before your morning huddle.' },
  { name: 'Appointments', Icon: CalendarDays, title: 'Today’s schedule',
    copy: 'Coordinate providers and chairs in one calendar and catch scheduling conflicts before booking.',
    labels: ['Time', 'Patient', 'Visit', 'Status'],
    rows: [['9:00 AM', 'Alex Morgan', 'Cleaning', 'Completed'], ['10:30 AM', 'Jamie Chen', 'Exam', 'Checked in'], ['1:00 PM', 'Taylor Davis', 'Consultation', 'Confirmed'], ['3:30 PM', 'Sam Jordan', 'Cleaning', 'Confirmed']] },
  { name: 'Patients', Icon: UsersRound, title: 'Patient records',
    copy: 'Keep treatment history, tooth charts, and visit notes in one searchable patient record.',
    labels: ['Patient', 'Chart ID', 'Last visit', 'Next step'],
    rows: [['Alex Morgan', 'PT-0142', 'Today', 'Recall'], ['Jamie Chen', 'PT-0143', 'May 12', 'Exam'], ['Taylor Davis', 'PT-0144', 'May 10', 'Review'], ['Sam Jordan', 'PT-0145', 'Apr 19', 'Cleaning']] },
  { name: 'Billing', Icon: ReceiptText, title: 'Patient billing',
    copy: 'Create invoices from completed treatments, record partial payments, and see what’s outstanding.',
    labels: ['Invoice', 'Patient', 'Amount', 'Status'],
    rows: [['#1084', 'Alex Morgan', '$120', 'Paid'], ['#1083', 'Jamie Chen', '$85', 'Partial'], ['#1082', 'Taylor Davis', '$150', 'Pending'], ['#1081', 'Sam Jordan', '$115', 'Paid']] },
  { name: 'Inventory', Icon: Package, title: 'Inventory overview',
    copy: 'Track supplies and reorder levels so your team can restock before the next procedure.',
    labels: ['Supply', 'On hand', 'Reorder at', 'Status'],
    rows: [['Glove boxes', '18', '5', 'In stock'], ['Masks', '48', '50', 'Reorder'], ['Gauze packs', '24', '10', 'In stock'], ['Dental bibs', '200', '60', 'In stock']] },
]

function Overview() {
  const metrics = [[CalendarCheck2, 'Visits today', '18'], [UsersRound, 'New patients', '4'], [ReceiptText, 'Collected today', '$2,480']]
  return <>
    <div className="metrics">{metrics.map(([Icon, label, value]) => <div key={label}>
      <Icon/><span>{label}</span><strong>{value}</strong>
    </div>)}</div>
    <div className="overview">
      <div className="visit-chart">
        <strong><ChartNoAxesColumn/>Visits this week</strong>
        <div>{[14, 19, 16, 22, 18].map((count, i) => <span key={i}>
          <b style={{ height: count * 4 }}>{count}</b>{['Mon', 'Tue', 'Wed', 'Thu', 'Fri'][i]}
        </span>)}</div>
      </div>
      <div className="next-visits">
        <strong><ClipboardList/>Today’s visits</strong>
        {modules[1].rows.slice(0, 3).map(([time, name, visit]) =>
          <div key={name}><span>{name}<small>{visit}</small></span><time>{time}</time></div>)}
      </div>
    </div>
  </>
}

export default function Flagship({ onContact }) {
  const [current, setCurrent] = useState(0)
  const view = modules[current]
  return <section id="denzif" className="ocean product" aria-labelledby="denzif-heading">
    <div className="wrap band">
      <div className="product-heading" data-reveal>
        <div>
          <span className="kicker">Dental practice software</span>
          <h2 id="denzif-heading">Meet <em>Denzif.</em></h2>
          <p>One place for your dental team to manage visits, patient records, billing, and supplies.</p>
        </div>
        <div className="product-links">
          <button className="btn pearl" onClick={() => onContact('Denzif')}>Book a walkthrough <ArrowUpRight/></button>
          <a className="text-link" href="https://denzif.com/" target="_blank" rel="noreferrer">Visit Denzif <ArrowUpRight/></a>
        </div>
      </div>
      <div className="dashboard">
        <div className="dash-side">
          <strong className="denzif-name">
            <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" aria-hidden="true"><path d="M16 6C8 1 3 5 4 12c1 4 4 16 7 16s1-11 5-11 2 11 5 11 6-12 7-16C29 5 24 1 16 6Zm0 0 5 2" strokeLinecap="round"/></svg>
            DENZIF
          </strong>
          <div role="group" aria-label="Explore Denzif modules">
            {modules.map(({ name, Icon }, i) => <button key={name} aria-pressed={i === current} onClick={() => setCurrent(i)}>
              <Icon/>{name}
            </button>)}
          </div>
        </div>
        <div className="dash-main">
          <div className="dash-top"><span>Oak Park Dental</span><span>Interactive preview · Sample data</span></div>
          <div className="dash-view" key={current} aria-live="polite">
            <h3>{view.title}</h3><p>{view.copy}</p>
            {current === 0 ? <Overview/> : <table>
              <thead><tr>{view.labels.map(label => <th key={label} scope="col">{label}</th>)}</tr></thead>
              <tbody>{view.rows.map(row => <tr key={row[0]}>{row.map((cell, i) =>
                <td key={i} data-label={view.labels[i]}><span>{cell}</span></td>)}</tr>)}</tbody>
            </table>}
          </div>
        </div>
      </div>
    </div>
  </section>
}
