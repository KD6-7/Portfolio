import './index.css'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Writing from './components/Writing'
import Experience from './components/Experience'
import Education from './components/Education'
import Achievements from './components/Achievements'
import RecruiterFit from './components/RecruiterFit'
import Contact from './components/Contact'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Writing />
        <Experience />
        <Education />
        <Achievements />
        <RecruiterFit />
      </main>
      <Contact />
    </>
  )
}
