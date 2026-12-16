import { useEffect, useRef, useState } from 'react'
import { usePageMotion } from './motion'
import Header from './components/Header'
import Hero from './components/Hero'
import FrontDesk from './components/FrontDesk'
import Services, { services } from './components/Services'
import { Process, FAQ, Footer } from './components/Company'
import { Pricing, Testimonials } from './components/Practice'
import Consultation from './components/Consultation'
import { ProductPage } from './components/Denzif'
import { About, Contact, Privacy } from './components/InfoPages'
import ServicePage, { ServiceIndex } from './components/ServicePage'
import { pages } from './routes'

const path = location.pathname.replace(/\/index\.html$|\/$/, '') || '/'
const service = services.find(item => item.path === path)
if (pages[path]) {
  document.title = pages[path][0] + ' | MedBiz Pluse'
  document.querySelector('meta[name="description"]').content = pages[path][1]
}

function Page({ consult, onContact }) {
  if (service) return <ServicePage service={service} onContact={onContact}/>
  switch (path) {
    case '/about': return <About consult={consult}/>
    case '/contact': return <Contact consult={consult}/>
    case '/privacy-policy': return <Privacy/>
    case '/pricing':
    case '/denzif': return <ProductPage pricing={path === '/pricing'} onContact={onContact}/>
    case '/services': return <ServiceIndex consult={consult}/>
    case '/': return <>
      <Hero consult={consult}/>
      <FrontDesk/>
      <Services/>
      <Process consult={consult}/>
      <Pricing onContact={onContact}/>
      <Testimonials/>
      <FAQ consult={consult}/>
    </>
    default: return <div className="wrap band page-lead"><h1>Page not found</h1><a href="/">Return home</a></div>
  }
}

export default function App() {
  const root = useRef(null)
  const [request, setRequest] = useState(null)
  const onContact = (topic, scope) => setRequest({ topic, scope })
  const consult = () => onContact(service?.title || 'General consultation')
  usePageMotion(root)
  useEffect(() => {
    // Cross-page anchors may resolve before React has mounted the target.
    const target = document.getElementById(location.hash.slice(1))
    if (!target) return
    const frame = requestAnimationFrame(() => {
      document.fonts.ready.then(() => {
        if (target.isConnected && location.hash === '#' + target.id) {
          target.scrollIntoView({ behavior: 'instant' })
        }
      })
    })
    return () => cancelAnimationFrame(frame)
  }, [])
  return <div id="top" ref={root}>
    <a className="skip" href="#main">Skip to content</a>
    <Header consult={consult} services={services} path={path}/>
    <main id="main"><Page consult={consult} onContact={onContact}/></main>
    <Footer consult={consult}/>
    {request && <Consultation {...request} close={() => setRequest(null)}/>}
  </div>
}
