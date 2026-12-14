import { CalendarCheck2, Check, CheckCheck, Clock3, MessageSquareText, PhoneMissed, Bell } from 'lucide-react'
import { Waveform } from './Hero'

function MissedCall() {
  return <>
    <div className="call-log"><PhoneMissed/><div>Missed call<small>New caller · 8:42 AM</small></div><Waveform/></div>
    <div className="sms">Sorry we missed you. Would you like an appointment or a call back?<CheckCheck/></div>
    <div className="sms incoming">Can I come in this week?</div>
  </>
}

function Openings() {
  return <>
    <div className="availability"><CalendarCheck2/> Next available visits</div>
    <div className="openings">
      <span>Thursday, May 14<strong>10:00 AM <Check/></strong></span>
      <span>Friday, May 15<strong>2:00 PM</strong></span>
    </div>
    <div className="sms incoming">Thursday at 10 works for me.</div>
  </>
}

function Booked() {
  return <>
    <div className="visit"><div>May<strong>14</strong></div>
      <span>New patient visit<small><Clock3/>10:00 – 10:30 AM</small></span><Check/>
    </div>
    <div className="sent"><CheckCheck/>Confirmation sent<time>8:49 AM</time></div>
    <div className="sent"><Bell/>Text reminder<time>May 13</time></div>
  </>
}

const moments = [
  { time: '8:42 AM', Icon: PhoneMissed, title: 'A call goes unanswered',
    copy: 'The receptionist is checking someone in. A text goes out to the caller right away, offering a visit or a call back.', Preview: MissedCall },
  { time: '8:45 AM', Icon: MessageSquareText, title: 'The caller picks a time',
    copy: 'The caller sees two openings by text. Their reply lands in the front desk inbox with the original request.', Preview: Openings },
  { time: '8:49 AM', Icon: CalendarCheck2, title: 'The team confirms the visit',
    copy: 'The receptionist books the visit. The patient gets a confirmation now and a reminder the day before.', Preview: Booked },
]

export default function FrontDesk() {
  return <section className="ocean front-desk" id="solutions" aria-labelledby="desk-title">
    <div className="wrap band desk-layout">
      <div className="desk-intro">
        <h2 id="desk-title">From missed call to <em>booked visit</em></h2>
        <p>Here’s what seven minutes at the front desk can look like when your phone, inbox and calendar work together.</p>
        <ol aria-hidden="true">
          {moments.map(({ time, title }) => <li key={time}><time>{time}</time>{title}</li>)}
        </ol>
      </div>
      <div className="desk-stack" style={{ '--steps': moments.length }}>
        {moments.map(({ time, Icon, title, copy, Preview }, i) =>
          <article className="desk-card" key={time} style={{ '--step': i }}>
            <div className="desk-time"><Icon/>{time}<span>0{i + 1} / 03</span></div>
            <h3>{title}</h3><p>{copy}</p>
            <div className="desk-demo" aria-hidden="true"><Preview/></div>
          </article>)}
      </div>
    </div>
  </section>
}
