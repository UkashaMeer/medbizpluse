import { useRef, useState } from 'react'
import { usePageMotion } from './motion'
import Header from './components/Header'
import Hero from './components/Hero'
import FrontDesk from './components/FrontDesk'
import Services, { services } from './components/Services'
import { Process, FAQ, Footer } from './components/Company'
import { Pricing, Testimonials } from './components/Practice'
import Consultation from './components/Consultation'

export default function App() {
  const root = useRef(null)
  const [topic, setTopic] = useState(null)
  const consult = () => setTopic('General consultation')
  usePageMotion(root)

  return (
    <div id="top" ref={root}>
      <a className="skip" href="#main">Skip to content</a>
      <Header consult={consult} services={services} />
      <main id="main">
        <Hero consult={consult} />
        <FrontDesk />
        <Services onContact={setTopic} />
        <Process consult={consult} />
        <Pricing onContact={setTopic} />
        <Testimonials />
        <FAQ consult={consult} />
      </main>
      <Footer consult={consult} />
      {topic && <Consultation topic={topic} close={() => setTopic(null)} />}
    </div>
  )
}
