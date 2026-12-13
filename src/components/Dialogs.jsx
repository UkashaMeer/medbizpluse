import { useEffect, useId, useRef, useState } from 'react'
import SpecularButton, { Mark, lightGlass } from './SpecularButton.jsx'
import { field, panel } from '../tw.js'

function useDialog(open, onClose) {
  const ref = useRef(null)
  useEffect(() => {
    if (!open) return undefined
    const node = ref.current
    const previous = document.activeElement
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'clip'
    const items = () => [...node.querySelectorAll('a, button, input, select, textarea')].filter((el) => !el.disabled)
    items()[0]?.focus()
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key !== 'Tab') return
      const list = items()
      if (!list.length) return
      const first = list[0]
      const last = list[list.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = previousOverflow
      previous?.focus?.()
    }
  }, [open, onClose])
  return ref
}

function Shell({ open, onClose, titleId, title, children }) {
  const ref = useDialog(open, onClose)
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <button className="absolute inset-0 bg-navy/70" type="button" aria-label="Close dialog" onClick={onClose} />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className={`${panel} relative z-10 w-full max-w-lg p-6`}
      >
        <div className="flex items-start justify-between gap-4">
          <h2 id={titleId} className="text-[2rem] leading-[1.15]">{title}</h2>
          <SpecularButton {...lightGlass} size="sm" onClick={onClose}>Close</SpecularButton>
        </div>
        {children}
      </div>
    </div>
  )
}

export function DemoDialog({ open, onClose }) {
  const titleId = useId()
  const [help, setHelp] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.elements.email
    const ok = form.checkValidity()
    Array.from(form.elements).forEach((el) => {
      if (el.name) el.toggleAttribute('aria-invalid', !el.checkValidity())
    })
    if (!ok) {
      email.setAttribute('aria-describedby', 'demo-help')
      setHelp('That address looks incomplete. Write it as name@example.com.')
      email.focus()
      return
    }
    email.removeAttribute('aria-invalid')
    setHelp('Nothing was sent: this form is not connected yet.')
  }

  return (
    <Shell open={open} onClose={onClose} titleId={titleId} title="Book a demo">
      <p className="mt-2 text-ink-soft">Tell us the practice. We will set a time.</p>
      <form className="mt-4 grid gap-3" data-endpoint="" onSubmit={onSubmit} noValidate>
        <label className="grid gap-1 text-sm text-ink-soft" htmlFor="demo-name">
          Name
          <input id="demo-name" className={field} name="name" type="text" autoComplete="name" required />
        </label>
        <label className="grid gap-1 text-sm text-ink-soft" htmlFor="demo-email">
          Email
          <input id="demo-email" className={field} name="email" type="email" autoComplete="email" required />
        </label>
        <label className="grid gap-1 text-sm text-ink-soft" htmlFor="demo-phone">
          Phone
          <input id="demo-phone" className={field} name="phone" type="tel" autoComplete="tel" />
        </label>
        <label className="grid gap-1 text-sm text-ink-soft" htmlFor="demo-practice">
          Practice type
          <select id="demo-practice" className={field} name="practice" defaultValue="dental">
            <option value="dental">Dental</option>
            <option value="medical">Medical</option>
            <option value="specialty">Specialty</option>
            <option value="other">Other</option>
          </select>
        </label>
        <label className="grid gap-1 text-sm text-ink-soft" htmlFor="demo-message">
          What should we cover
          <textarea id="demo-message" className={`${field} min-h-28 resize-y py-3`} name="message" rows="4" />
        </label>
        <SpecularButton {...lightGlass} type="submit">
          <Mark src="/icons/calendar-check.svg" />
          Book a demo
        </SpecularButton>
        <p className="min-h-6 text-sm text-ink-soft" id="demo-help" aria-live="polite">{help}</p>
        <p className="text-sm text-ink-soft">
          Or call <a href="tel:+12527871035">+1 252 787 1035</a> or email <a href="mailto:info@medbizpluse.com">info@medbizpluse.com</a>.
        </p>
      </form>
    </Shell>
  )
}

export function FilmDialog({ open, onClose, onDemo }) {
  const titleId = useId()
  return (
    <Shell open={open} onClose={onClose} titleId={titleId} title="The clinic film">
      <figure className="mt-4 aspect-[16/9] overflow-clip rounded-clinic">
        <img className="h-full w-full object-cover" src="/images/doctor.jpg" alt="Physician in a white coat, the still used in place of the film" width="900" height="600" />
      </figure>
      <p className="mt-4 text-ink-soft">The walkthrough is booked with a demo. Nothing plays on this page yet.</p>
      <SpecularButton
        {...lightGlass}
        className="mt-4"
        onClick={() => {
          onClose()
          onDemo()
        }}
      >
        <Mark src="/icons/calendar-check.svg" />
        Book a demo
      </SpecularButton>
    </Shell>
  )
}
