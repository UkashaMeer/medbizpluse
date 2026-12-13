import { ArrowDown, ArrowUpRight, CalendarDays, Check, CheckCheck, ChevronLeft, ChevronRight, MessageSquareText, PhoneIncoming } from 'lucide-react'

function Schedule() {
  return <div className="schedule">
    <div className="schedule-top">
      <CalendarDays/><strong>Thursday, May 14</strong>
      <ChevronLeft/><ChevronRight/>
    </div>
    <div className="week">
      {['Mon', 'Tue', 'Wed', 'Thu', 'Fri'].map((day, i) =>
        <span key={day}>{day}<b>{i + 11}</b></span>)}
    </div>
    <div className="slot"><time>9:30</time><div>Follow-up visit</div></div>
    <div className="slot new-slot">
      <time>10:00</time><small>Available</small><div><span>New patient visit</span><Check/></div>
    </div>
    <div className="slot"><time>10:30</time><div>Annual exam</div></div>
  </div>
}

export function Waveform() {
  return <span className="waveform">
    {Array.from({ length: 42 }, (_, i) =>
      <i key={i} style={{ height: (18 + 78 * Math.abs(Math.sin(i * .68) * Math.cos(i * .17))) + '%',
        animationDelay: (-i * .09) + 's' }} />)}
  </span>
}

function ActivityPreview() {
  return <div className="hero-stage" aria-hidden="true">
    <div className="call-preview">
      <div className="preview-label"><PhoneIncoming/>New patient call<small>8:42</small></div>
      <Waveform/>
    </div>
    <Schedule/>
    <div className="message-preview">
      <div className="preview-label"><MessageSquareText/>Confirmation<small>8:49</small></div>
      <div className="preview-status">Waiting for booking</div>
      <div className="preview-bubble">See you Thursday at 10 AM! <CheckCheck/></div>
    </div>
  </div>
}

export default function Hero({ consult }) {
  return <section className="hero" aria-labelledby="headline">
    <div className="scenery"><img src="/images/courtyard.jpg" alt="" fetchPriority="high"/></div>
    <div className="hero-copy">
      <h1 id="headline">More time for <em>patients.</em><br/>Less work at the desk.</h1>
      <p>We build software, automate patient follow-up and run marketing campaigns for US medical and dental practices.</p>
      <div className="actions">
        <button className="btn primary" onClick={consult}>Book a consultation <ArrowUpRight/></button>
        <a className="btn secondary" href="#services">Explore services <ArrowDown/></a>
      </div>
    </div>
    <ActivityPreview/>
  </section>
}
