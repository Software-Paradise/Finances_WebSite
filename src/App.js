import NavBar from './component/Navbar.component'
import Hero from './component/Hero.component'
import About from './component/About.component'
import Feature from './component/Features.component'
// import Carrousel from './component/carrousel.component'
import CallToAction from './component/CallToAction.component'
import Footer from './component/footer.component'

function App() {
  return (
    <div className="App">
      <NavBar />
      <Hero />
      <About />
      <Feature />
      {/* <Carrousel /> */}
      <CallToAction />
      <Footer />
    </div>
  )
}

export default App
