import { useEffect } from 'react'
import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Writing from './components/Writing'
import Education from './components/Education'
import Achievements from './components/Achievements'
import RecruiterFit from './components/RecruiterFit'
import Contact from './components/Contact'

export default function App() {
  // highlighter marks sweep in when they scroll into view
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add('in')
            io.unobserve(e.target)
          }
        }
      },
      { threshold: 0.6 },
    )
    document.querySelectorAll('.hl').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Skills />
        <Writing />
        <Education />
        <Achievements />
        <RecruiterFit />
      </main>
      <Contact />
    </>
  )
}
