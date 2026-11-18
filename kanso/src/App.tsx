import './App.css'
import AboutUs from './components/AboutUs'
import Build from './components/Build'
import Cases from './components/Cases'
import DarkVeil from './components/DarkVeil'
import Footer from './components/Footer'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import { SwipeCarousel } from './components/ResponsiveCase'
import Teams from './components/Teams'
import Why from './components/Why'
import Work from './components/Work'

function App() {


  return (
    <>
      <section id="center" className="mx-auto flex min-h-screen w-full max-w-[1320px] flex-col">
        <Navbar/>
        <HeroSection/>
        <AboutUs/>
        <div className="hidden lg:block">
          <Cases/>
        </div>
        <div className="block lg:hidden">
          <SwipeCarousel/>
        </div>
        <Work/>
        <Why/>
        <Teams/>
        <Build/>
        <Footer/>
     </section>
     
    </>
  )
}

export default App
