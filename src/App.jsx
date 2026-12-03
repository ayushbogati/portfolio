import { MotionConfig } from 'framer-motion'
import Background from './components/Background'
import LoadingScreen from './components/LoadingScreen'
import CustomCursor from './components/CustomCursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Education from './components/Education'
import DesignGallery from './components/DesignGallery'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'

export default function App() {
  const { theme, toggle } = useTheme()
  return (
    // reducedMotion="user" makes Framer Motion drop transform animations when the OS asks for less motion
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[300] focus:rounded-full focus:bg-primary focus:px-5 focus:py-3 focus:text-white">
        Skip to content
      </a>
      <LoadingScreen />
      <Background />
      <CustomCursor />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Education />
        <DesignGallery />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
