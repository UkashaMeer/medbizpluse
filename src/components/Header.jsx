import { useState } from 'react'
import SpecularButton, { Mark, lightGlass } from './SpecularButton.jsx'

const LINKS = [
  ['Products', '#products'],
  ['Services', '#services'],
  ['Solutions', '#solutions'],
  ['About', '#about'],
  ['Resources', '#resources'],
]

export default function Header({ onDemo }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <header id="top" data-motion="header" className="site-header hero-surface">
      <div className="header-pill hero-surface">
        <a className="brand" href="#top" aria-label="MedBiz Pluse home">
          <img src="/logo.png" alt="MedBiz Pluse" width="420" height="140" />
        </a>
        <nav className="nav-desk" aria-label="Primary">
          {LINKS.map(([label, href]) => (
            <a key={label} href={href}>{label}</a>
          ))}
        </nav>
        <SpecularButton {...lightGlass} size="sm" className="header-demo" onClick={onDemo}>
          <Mark src="/icons/icon-demo.png" />
          Book a demo
        </SpecularButton>
        <button
          className="btn btn-quiet menu-btn"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? 'Close' : 'Menu'}
        </button>
      </div>
      <nav id="mobile-nav" className={`nav-mobile hero-surface ${open ? 'is-open' : ''}`} aria-label="Mobile">
        {LINKS.map(([label, href]) => (
          <a key={label} href={href} onClick={close}>{label}</a>
        ))}
        <SpecularButton {...lightGlass} size="sm" onClick={() => { close(); onDemo() }}>
          <Mark src="/icons/icon-demo.png" />
          Book a demo
        </SpecularButton>
      </nav>
    </header>
  )
}
