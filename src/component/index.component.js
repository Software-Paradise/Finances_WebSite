import React from 'react'
import NavBar from './Navbar.component'
import Hero from './Hero.component'
import About from './About.component'
import Features from './Features.component'
import CallToAction from './CallToAction.component'
import Footer from './footer.component'

function Layout() {
  return (
    <div>
      <NavBar />
      <Hero />
      <About />
      <Features />
      <CallToAction />
      <Footer />
    </div>
  )
}
export default React.memo(Layout)
