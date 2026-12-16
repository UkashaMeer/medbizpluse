import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, CalendarCheck2, ChevronLeft, ChevronRight, Clock3, Globe2, LoaderCircle, Phone, X } from 'lucide-react'
import { bookingWeeks, displayDate, displayTime, schedule, topics } from '../../shared/booking'
import './Consultation.css'

function DatePicker({ weeks, date, time, onChoose }) {
  const index = weeks.findIndex(week => week.some(day => day.date === date))
  const week = weeks[index]
  const day = week.find(item => item.date === date)
  const start = displayDate(week[0].date, { month: 'short', day: 'numeric' })
  const end = displayDate(week[4].date, { month: 'short', day: 'numeric', year: 'numeric' })
  function moveWeek(amount) {
    onChoose(weeks[index + amount].find(item => item.times.length).date, '')
  }

  return <>
    <div className="week-header">
      <button type="button" aria-label="Previous week" disabled={!index} onClick={() => moveWeek(-1)}><ChevronLeft/></button>
      <strong aria-live="polite">{start} – {end}</strong>
      <button type="button" aria-label="Next week" disabled={index === weeks.length - 1} onClick={() => moveWeek(1)}><ChevronRight/></button>
    </div>
    <div className="date-grid" role="group" aria-label="Preferred date">
      {week.map(({ date: value, times }) => <button key={value} type="button"
        aria-pressed={value === date} aria-label={displayDate(value)} disabled={!times.length}
        onClick={() => { if (value !== date) onChoose(value, '') }}>
        {displayDate(value, { weekday: 'short' })}
        <strong>{Number(value.slice(-2))}</strong>
      </button>)}
    </div>
    <div className="time-heading"><strong>Start time</strong><span><Globe2/>{schedule.zoneLabel}</span></div>
    <div className="time-grid" role="group" aria-label="Preferred start time">
      {day.times.map(value => <button key={value} type="button" aria-pressed={time === value}
        onClick={() => onChoose(date, value)}>{displayTime(value)}</button>)}
    </div>
  </>
}

export default function Consultation({ topic, scope, close }) {
  const dialog = useRef(null)
  const title = useRef(null)
  const [weeks, setWeeks] = useState(bookingWeeks)
  const [date, setDate] = useState(() => weeks[0].find(day => day.times.length).date)
  const [time, setTime] = useState('')
  const [step, setStep] = useState('slot')
  const [error, setError] = useState('')
  const [sending, setSending] = useState(false)
  const [interest, setInterest] = useState(topic)
  const selected = interest === topic ? scope : undefined

  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  useEffect(() => {
    title.current.focus({ preventScroll: true })
    dialog.current.scrollTop = 0
  }, [step])

  function choose(nextDate, nextTime) {
    setDate(nextDate)
    setTime(nextTime)
    setError('')
  }

  async function submit(event) {
    event.preventDefault()
    if (step !== 'details' || sending) return
    const details = Object.fromEntries(new FormData(event.currentTarget))
    setSending(true)
    setError('')
    try {
      const response = await fetch('/api/consultations', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...details, date, time, scope: selected }),
      })
      const result = await response.json()
      if (response.status === 409) {
        const refreshed = bookingWeeks()
        setWeeks(refreshed)
        choose(refreshed[0].find(day => day.times.length).date, '')
        setStep('slot')
      }
      if (response.ok && result.ok) setStep('sent')
      else setError(result.error || 'We couldn’t submit your request. Please call us to schedule.')
    } catch {
      setError('We couldn’t verify your request. Please check your connection or call us.')
    } finally {
      setSending(false)
    }
  }

  const summary = time && <div className="booking-summary">
    <CalendarCheck2/><span>{displayDate(date)} · {displayTime(time)} CT</span>
    {step === 'details' && <button type="button" disabled={sending} onClick={() => { setError(''); setStep('slot') }}>Change</button>}
  </div>

  return <dialog ref={dialog} className="booking" aria-labelledby="consultation-title"
    onCancel={e => { if (sending) e.preventDefault(); else close() }}
    onClick={e => { if (!sending && e.target === dialog.current) close() }}>
    <div className="consultation">
      <button className="close" aria-label="Close dialog" disabled={sending} onClick={close}><X/></button>
      <div className="booking-meta"><Clock3/>{schedule.duration} minutes {step !== 'sent' && <span>· Step {step === 'slot' ? 1 : 2} of 2</span>}</div>
      <h2 ref={title} tabIndex={-1} id="consultation-title">
        {step === 'slot' ? (interest === 'General consultation' ? 'Book a consultation' : interest) : step === 'details' ? 'Your contact details' : 'Request sent'}
      </h2>
      {step === 'sent' ? <>
        <p>Thanks for getting in touch. Our team will email you to confirm your requested time or offer an alternative.</p>
        {summary}
        <button className="btn primary" onClick={close}>Done</button>
      </> : <>
        {step === 'slot' && <>
          <p>Choose a preferred date and time. We’ll confirm by email.</p>
          <DatePicker weeks={weeks} date={date} time={time} onChoose={choose}/>
        </>}
        <form hidden={step !== 'details'} onSubmit={submit} id="booking-form">
          {step === 'details' && summary}
          <fieldset disabled={sending}>
            <label>Full name<input name="name" autoComplete="name" required maxLength="100" pattern=".*\S.*"/></label>
            <label>Work email<input name="email" type="email" required autoComplete="email" maxLength="254"/></label>
            <label>Practice name<input name="practice" autoComplete="organization" required maxLength="150" pattern=".*\S.*"/></label>
            <label>Phone <span>(optional)</span><input name="phone" type="tel" autoComplete="tel" maxLength="30"/></label>
            <label>Consultation topic<select name="topic" value={interest} onChange={event => setInterest(event.target.value)}>
              {topics.map(value => <option key={value}>{value}</option>)}
            </select></label>
          </fieldset>
          {selected?.length > 0 && <p>Requested scope · {selected.join(', ')}</p>}
          <p>Use business details only. Leave out patient information. <a className="text-link" href="/privacy-policy" target="_blank" rel="noreferrer">Privacy policy</a></p>
        </form>
        {error && <div role="alert">{error} <a href="tel:+12527871035"><Phone/> (252) 787-1035</a></div>}
        <div className="booking-actions">
          {step === 'slot'
            ? <button className="btn primary" disabled={!time} onClick={() => setStep('details')}>Continue <ArrowRight/></button>
            : <>
              <button className="text-link" disabled={sending} onClick={() => { setError(''); setStep('slot') }}><ArrowLeft/>Back</button>
              <button type="submit" form="booking-form" className="btn primary" disabled={sending}>
                {sending ? <>Sending… <LoaderCircle className="spinner"/></> : <>Request consultation <ArrowRight/></>}
              </button>
            </>}
        </div>
      </>}
    </div>
  </dialog>
}
