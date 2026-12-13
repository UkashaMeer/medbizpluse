import { useState } from 'react'
import { FacebookIcon, InstagramIcon, LinkedIcon, XIcon } from './Icons.jsx'
import SpecularButton, { darkGlass } from './SpecularButton.jsx'
import { field, shell } from '../tw.js'

const SOCIAL = [
  ['Facebook', FacebookIcon],
  ['X', XIcon],
  ['LinkedIn', LinkedIcon],
  ['Instagram', InstagramIcon],
]

export default function Footer({ onDemo }) {
  const [help, setHelp] = useState('')

  function onSubmit(event) {
    event.preventDefault()
    const email = event.currentTarget.elements.email
    const ok = email.checkValidity()
    email.toggleAttribute('aria-invalid', !ok)
    if (!ok) {
      email.setAttribute('aria-describedby', 'news-help')
      setHelp('That address looks incomplete. Write it as name@example.com.')
      email.focus()
      return
    }
    email.removeAttribute('aria-invalid')
    setHelp('Nothing was sent: this form is not connected yet.')
  }

  return (
    <footer className="bg-navy py-16 text-foam">
      <div className={`${shell} grid gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.8fr)_minmax(0,0.8fr)_minmax(0,0.9fr)_minmax(0,1.15fr)]`}>
        <div>
          <a href="#top" aria-label="MedBiz Pluse home">
            <img className="h-12 w-auto" src="/logo-light.png" alt="MedBiz Pluse" width="420" height="140" />
          </a>
          <p className="mt-4 max-w-[36ch] text-sm text-foam-soft">
            Healthcare technology and marketing for clinics in the United States.
          </p>
          <p className="mt-4 text-sm text-foam-soft">
            <a className="text-foam" href="mailto:info@medbizpluse.com">info@medbizpluse.com</a>
            <br />
            <a className="text-foam" href="tel:+12527871035">+1 252 787 1035</a>
            <br />
            Office #04, 15500 Voss Rd, Sugar Land, TX 77498
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIAL.map(([label, Icon]) => (
              <a
                key={label}
                href="#contact"
                aria-label={`${label}, profile is not published on this page`}
                className="inline-flex h-10 w-10 items-center justify-center rounded-clinic border border-foam-soft text-foam"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
        <div>
          <h3 className="text-sm font-medium text-foam-soft">Products</h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li><a href="#products">Denzif</a></li>
            <li><a href="#services">Automation</a></li>
            <li><a href="#services">Marketing</a></li>
          </ul>
        </div>
        <div id="resources">
          <h3 className="text-sm font-medium text-foam-soft">Resources</h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li><a href="#services">Blog</a></li>
            <li><a href="#services">Case studies</a></li>
            <li><a href="mailto:info@medbizpluse.com">Help center</a></li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-medium text-foam-soft">Company</h3>
          <ul className="mt-3 flex flex-col gap-2 text-sm">
            <li><a href="#about">About</a></li>
            <li>
              <button className="m-0 cursor-pointer border-0 bg-transparent p-0 text-left text-inherit" type="button" onClick={onDemo}>
                Book a demo
              </button>
            </li>
            <li><a href="#contact">Contact</a></li>
          </ul>
        </div>
        <form id="contact" data-endpoint="" onSubmit={onSubmit} noValidate>
          <h3 className="text-sm font-medium text-foam-soft">Stay updated</h3>
          <p className="mt-3 text-sm text-foam-soft">Notes from the studio. Nothing sends until this field is connected.</p>
          <label className="mt-3 block text-sm" htmlFor="news-email">
            Email
            <input id="news-email" className={`${field} mt-2`} name="email" type="email" autoComplete="email" required />
          </label>
          <SpecularButton {...darkGlass} className="mt-3" type="submit" size="sm">Send</SpecularButton>
          <p className="mt-2 min-h-6 text-sm text-foam-soft" id="news-help" aria-live="polite">{help}</p>
        </form>
      </div>
      <div className={`${shell} mt-12 flex flex-wrap justify-between gap-3 border-t border-navy-2 pt-6 text-sm text-foam-soft`}>
        <p>© 2026 MedBiz Pluse. Sugar Land, Texas.</p>
        <p>Privacy and terms are published with the practice agreement.</p>
        <p>Clinic photographs on this page are generated stand-ins.</p>
      </div>
    </footer>
  )
}
