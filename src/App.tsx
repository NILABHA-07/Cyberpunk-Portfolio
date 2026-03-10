import { useEffect, useRef, useState } from 'react'
import Scene from './components/Scene'
import BootSequence from './components/BootSequence'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import SkillsSection from './components/SkillsSection'
import ProjectsSection from './components/ProjectsSection'
import ExperienceSection from './components/ExperienceSection'
import ContactSection from './components/ContactSection'

function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const move = (e: MouseEvent) => {
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
        if (!visible) setVisible(true)
      }
    }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [visible])

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
      style={{ opacity: visible ? 1 : 0 }}
    />
  )
}

export default function App() {
  return (
    <>
      <BootSequence />
      <CustomCursor />
      <Scene />
      <Navbar />
      <main className="relative" style={{ zIndex: 1, isolation: 'isolate' }}>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <ContactSection />
      </main>
    </>
  )
}
