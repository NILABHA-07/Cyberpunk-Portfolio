import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function HeroSection() {
  /* ── Typewriter ── */
  const fullText = 'SDE @ ITC Infotech // Java · Spring Boot · React'
  const [typed, setTyped] = useState('')
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    if (charIndex < fullText.length) {
      const t = setTimeout(() => {
        setTyped(prev => prev + fullText[charIndex])
        setCharIndex(i => i + 1)
      }, 50)
      return () => clearTimeout(t)
    }
  }, [charIndex])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center text-center px-6"
      style={{ zIndex: 1, isolation: 'isolate' }}
    >
      {/* Status line */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3.2, duration: 0.6 }}
        className="mb-6"
      >
        <span
          className="inline-block text-xs tracking-[0.3em] px-4 py-2 rounded-full border"
          style={{
            fontFamily: 'var(--font-label)',
            color: '#00f5ff',
            borderColor: 'rgba(0,245,255,0.3)',
            background: 'rgba(0,245,255,0.05)',
            boxShadow: '0 0 20px rgba(0,245,255,0.1)',
          }}
        >
          ● SYSTEM ONLINE — PORTFOLIO ACTIVE
        </span>
      </motion.div>

      {/* Glitch name */}
      <motion.h1
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 3.4, duration: 0.8, ease: 'easeOut' }}
        className="glitch text-4xl sm:text-5xl md:text-7xl lg:text-8xl mb-4"
        data-text="NILABHA GHOSH"
        style={{
          fontFamily: 'var(--font-display)',
          color: 'white',
          textShadow: '0 0 20px rgba(0,245,255,0.3), 0 0 60px rgba(0,245,255,0.1)',
        }}
      >
        NILABHA GHOSH
      </motion.h1>

      {/* Title */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.8, duration: 0.6 }}
        className="text-sm md:text-base tracking-[0.2em] mb-6"
        style={{
          fontFamily: 'var(--font-label)',
          color: 'rgba(157,0,255,0.8)',
          textShadow: '0 0 10px rgba(157,0,255,0.3)',
        }}
      >
        SOFTWARE DEVELOPMENT ENGINEER // FULL-STACK ARCHITECT
      </motion.p>

      {/* Typewriter subtitle */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.0, duration: 0.6 }}
        className="mb-10"
      >
        <span
          className="text-sm md:text-lg inline-block"
          style={{
            fontFamily: 'var(--font-mono)',
            color: 'rgba(0,245,255,0.7)',
            borderRight: '2px solid #00f5ff',
            paddingRight: '4px',
            animation: 'blink-caret 0.75s step-end infinite',
          }}
        >
          {typed}
        </span>
      </motion.div>

      {/* Tagline */}
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.3, duration: 0.6 }}
        className="text-xs md:text-sm tracking-widest mb-10 max-w-lg"
        style={{
          fontFamily: 'var(--font-mono)',
          color: 'rgba(224,224,224,0.4)',
        }}
      >
        "Scaling systems. Crafting experiences. Engineering the future."
      </motion.p>

      {/* CTA */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 4.5, duration: 0.6 }}
        className="px-8 py-3 rounded-full text-sm tracking-[0.2em] font-semibold transition-all duration-300"
        style={{
          fontFamily: 'var(--font-label)',
          border: '1px solid rgba(0,245,255,0.5)',
          color: '#00f5ff',
          background: 'rgba(0,245,255,0.05)',
          animation: 'neon-pulse 2s ease-in-out infinite',
        }}
        whileHover={{
          scale: 1.05,
          boxShadow: '0 0 30px rgba(0,245,255,0.4)',
        }}
        whileTap={{ scale: 0.95 }}
      >
        VIEW MY WORK ↓
      </motion.a>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 5, duration: 0.6 }}
        className="absolute bottom-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          className="w-5 h-8 rounded-full border-2 flex justify-center pt-1"
          style={{ borderColor: 'rgba(0,245,255,0.3)' }}
        >
          <div className="w-1 h-2 rounded-full" style={{ background: '#00f5ff', boxShadow: '0 0 6px #00f5ff' }} />
        </motion.div>
      </motion.div>
    </section>
  )
}
