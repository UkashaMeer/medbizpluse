import { useRef, useState } from 'react'
import { usePageMotion } from './motion.js'
import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Flagship from './components/Flagship.jsx'
import Services from './components/Services.jsx'
import Why from './components/Why.jsx'
import Banner from './components/Banner.jsx'
import Quotes from './components/Quotes.jsx'
import CloseBand from './components/CloseBand.jsx'
import Footer from './components/Footer.jsx'
import { DemoDialog } from './components/Dialogs.jsx'

export default function App() {
  const root = useRef(null)
  const [demo, setDemo] = useState(false)
  usePageMotion(root)
  const openDemo = () => setDemo(true)

  return (
    <div ref={root}>
      <div className="edge-line edge-line-left" aria-hidden="true" />
      <div className="edge-line edge-line-right" aria-hidden="true" />
      <div className="page-frame">
        <a className="skip" href="#main">Skip to content</a>
        <Header onDemo={openDemo} />
        <main id="main">
          <Hero onDemo={openDemo} />
          <Flagship />
          <Services onDemo={openDemo} />
          <Why onDemo={openDemo} />
          <Banner />
          <Quotes />
          <CloseBand onDemo={openDemo} />
        </main>
        <Footer onDemo={openDemo} />
      </div>
      <DemoDialog open={demo} onClose={() => setDemo(false)} />
    </div>
  )
}
