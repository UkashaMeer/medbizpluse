import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'

export function Logo() {
  return <a href="#top" className="logo" aria-label="MedBiz Pluse home">
    <img width="480" height="160" src="/logo-480.png" alt="MedBiz Pluse" />
  </a>
}

export default function Header({ consult, services }) {
  const [mobile, setMobile] = useState(false)
  const [dropdown, setDropdown] = useState(false)
  const header = useRef(null)
  const toggle = useRef(null)
  const serviceToggle = useRef(null)
  function close() {
    setDropdown(false)
    setMobile(false)
  }
  useEffect(() => {
    function dismiss(e) {
      if (!e.composedPath().includes(header.current) || e.target.closest('a')) close()
    }
    function escape(e) {
      if (e.key !== 'Escape') return
      if (dropdown) {
        setDropdown(false)
        serviceToggle.current.focus()
      } else if (mobile) {
        close()
        toggle.current.focus()
      }
    }
    document.addEventListener('click', dismiss)
    document.addEventListener('keydown', escape)
    return () => {
      document.removeEventListener('click', dismiss)
      document.removeEventListener('keydown', escape)
    }
  }, [dropdown, mobile])

  return <header className="header" ref={header} data-open={mobile}
    onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) close() }}>
    <div className="nav-shell">
      <Logo />
      <button ref={toggle} className="menu" aria-controls="navigation" aria-expanded={mobile}
        onClick={() => { setMobile(!mobile); setDropdown(false) }} aria-label={mobile ? 'Close menu' : 'Open menu'}>
        {mobile ? <X/> : <Menu/>}
      </button>
      <nav id="navigation" className="nav" aria-label="Main">
        <a href="#solutions">Front desk</a>
        <div className="nav-services">
          <button data-section="services" ref={serviceToggle} aria-expanded={dropdown} aria-controls="service-list"
            onClick={() => setDropdown(!dropdown)}>Services <ChevronDown size={15}/></button>
          <div hidden={!dropdown} id="service-list">
            <div className="menu-intro">
              <strong>Practice services</strong>
              <p>Help patients find your office and make the next step easier for your staff.</p>
              <a href="#services">All services <ArrowUpRight/></a>
            </div>
            <div className="menu-links">
              {services.map(({ title, Icon, id, summary }) =>
                <a key={id} href={`#${id}`}><Icon/><span>{title}<small>{summary}</small></span></a>)}
              <a href="#pricing"><ArrowUpRight/><span>Compare plans<small>Pricing and what’s included</small></span></a>
            </div>
            <a className="menu-feature" href="#solutions">
              <img src="/images/dental.jpg" alt="Dental clinic treatment room"/>
              <span>From missed call to booked visit <ArrowUpRight/></span>
            </a>
          </div>
        </div>
        <a href="#about">Our process</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQs</a>
        <a className="nav-denzif" href="https://denzif.com" target="_blank" rel="noreferrer">Visit Denzif <ArrowUpRight/></a>
      </nav>
      <button className="btn primary" aria-label="Book a consultation" onClick={() => { close(); consult() }}>
        <span>Book a consult<span className="long-label">ation</span></span><ArrowUpRight size={17}/>
      </button>
    </div>
  </header>
}
