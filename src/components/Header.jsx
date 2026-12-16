import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'

export function Logo() {
  return <a href="/" className="logo" aria-label="MedBiz Pluse home">
    <img width="480" height="160" src="/logo-480.png" alt="MedBiz Pluse" />
  </a>
}

export default function Header({ consult, services, path }) {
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
        <a href="/denzif" aria-current={path === '/denzif' ? 'page' : undefined}>Denzif</a>
        <div className="nav-services">
          <button data-section={path === '/' ? 'services' : undefined} aria-current={path.startsWith('/services') ? 'page' : undefined} ref={serviceToggle} aria-expanded={dropdown} aria-controls="service-list"
            onClick={() => setDropdown(!dropdown)}>Services <ChevronDown size={15}/></button>
          <div hidden={!dropdown} id="service-list">
            <div className="menu-intro">
              <strong>Practice services</strong>
              <p>Help patients find your office and make the next step easier for your staff.</p>
              <a href="/pricing">Denzif pricing <ArrowUpRight/></a>
            </div>
            <div className="menu-links">
              {services.map(({ title, Icon, id, summary, path }) =>
                <a key={id} href={path}><Icon/><span>{title}<small>{summary}</small></span></a>)}
              <a href="/services"><ArrowUpRight/><span>All services<small>Compare project scopes</small></span></a>
            </div>
            <a className="menu-feature" href="/#solutions">
              <img src="/images/dental.jpg" alt="Dental clinic treatment room"/>
              <span>From missed call to booked visit <ArrowUpRight/></span>
            </a>
          </div>
        </div>
        {['/about', '/pricing', '/contact'].map((url, i) =>
          <a key={url} href={url} aria-current={path === url ? 'page' : undefined}>{['About', 'Pricing', 'Contact us'][i]}</a>)}
        <a className="nav-denzif" href="https://denzif.com" target="_blank" rel="noreferrer">Visit Denzif <ArrowUpRight/></a>
      </nav>
      <button className="btn primary" aria-label="Book a consultation" onClick={() => { close(); consult() }}>
        <span>Book a consult<span className="long-label">ation</span></span><ArrowUpRight size={17}/>
      </button>
    </div>
  </header>
}
