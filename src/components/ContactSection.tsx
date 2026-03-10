import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

export default function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
    setFormData({ name: '', email: '', message: '' })
  }

  return (
    <section id="contact" className="relative py-32 md:py-44 px-6 md:px-12" style={{ zIndex: 1, isolation: 'isolate' }}>
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="section-heading">CONTACT</h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Form */}
          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 space-y-5"
          >
            <div className="text-xs tracking-[0.2em] mb-2" style={{ fontFamily: 'var(--font-label)', color: '#00f5ff' }}>
              {'// SEND A MESSAGE'}
            </div>
            <div>
              <label className="block text-xs tracking-widest mb-2" style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.5)' }}>
                NAME
              </label>
              <input
                type="text"
                className="neon-input"
                placeholder="Your name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest mb-2" style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.5)' }}>
                EMAIL
              </label>
              <input
                type="email"
                className="neon-input"
                placeholder="your@email.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-xs tracking-widest mb-2" style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.5)' }}>
                MESSAGE
              </label>
              <textarea
                className="neon-input resize-none"
                rows={4}
                placeholder="Your message..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                required
              />
            </div>
            <motion.button
              type="submit"
              className="w-full py-3 rounded-lg text-sm tracking-[0.2em] font-semibold transition-all duration-300 relative overflow-hidden"
              style={{
                fontFamily: 'var(--font-label)',
                border: '1px solid rgba(0,245,255,0.5)',
                color: submitted ? '#050508' : '#00f5ff',
                background: submitted ? '#00f5ff' : 'rgba(0,245,255,0.05)',
              }}
              whileHover={{
                boxShadow: '0 0 30px rgba(0,245,255,0.3)',
                background: 'rgba(0,245,255,0.1)',
              }}
              whileTap={{ scale: 0.98 }}
            >
              {submitted ? '✓ MESSAGE SENT' : 'TRANSMIT ⟩'}
            </motion.button>
          </motion.form>

          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-col gap-4"
          >
            <div className="glass-card p-6">
              <div className="text-xs tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-label)', color: '#ff0090' }}>
                {'// DIRECT LINKS'}
              </div>
              <div className="space-y-4">
                {/* Email */}
                <a
                  href="mailto:nilabhaghosh8@gmail.com"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{
                      border: '1px solid rgba(0,245,255,0.2)',
                      background: 'rgba(0,245,255,0.05)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#00f5ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
                      <polyline points="22,6 12,13 2,6"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs tracking-widest mb-0.5" style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.4)' }}>
                      EMAIL
                    </div>
                    <div className="text-sm group-hover:text-[#00f5ff] transition-colors" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.7)' }}>
                      nilabhaghosh8@gmail.com
                    </div>
                  </div>
                </a>

                {/* Phone */}
                <div className="flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center"
                    style={{
                      border: '1px solid rgba(255,0,144,0.2)',
                      background: 'rgba(255,0,144,0.05)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ff0090" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs tracking-widest mb-0.5" style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.4)' }}>
                      PHONE
                    </div>
                    <div className="text-sm" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.7)' }}>
                      +91 6295166865
                    </div>
                  </div>
                </div>

                {/* GitHub */}
                <a
                  href="https://github.com/NILABHA-07"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{
                      border: '1px solid rgba(157,0,255,0.2)',
                      background: 'rgba(157,0,255,0.05)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#9d00ff">
                      <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs tracking-widest mb-0.5" style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.4)' }}>
                      GITHUB
                    </div>
                    <div className="text-sm group-hover:text-[#9d00ff] transition-colors" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.7)' }}>
                      github.com/nilabhaghosh
                    </div>
                  </div>
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/nilabha-ghosh/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{
                      border: '1px solid rgba(0,245,255,0.2)',
                      background: 'rgba(0,245,255,0.05)',
                    }}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="#00f5ff">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs tracking-widest mb-0.5" style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.4)' }}>
                      LINKEDIN
                    </div>
                    <div className="text-sm group-hover:text-[#00f5ff] transition-colors" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.7)' }}>
                      https://www.linkedin.com/in/nilabha-ghosh/
                    </div>
                  </div>
                </a>
              </div>
            </div>

            {/* Terminal-style status */}
            <div className="glass-card p-6">
              <div className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,245,255,0.4)' }}>
                <div className="mb-1">&gt; system.status</div>
                <div style={{ color: '#00f5ff' }}>AVAILABLE FOR OPPORTUNITIES</div>
                <div className="mt-2 mb-1">&gt; preferred.stack</div>
                <div style={{ color: '#ff0090' }}>Java · Spring Boot · React · Microservices</div>
                <div className="mt-2 mb-1">&gt; location</div>
                <div style={{ color: '#9d00ff' }}>Bangalore, India</div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-20 pt-8"
          style={{ borderTop: '1px solid rgba(0,245,255,0.1)' }}
        >
          <p className="text-xs tracking-widest" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.3)' }}>
            © 2025 NILABHA GHOSH — DESIGNED & BUILT WITH ⚡
          </p>
        </motion.div>
      </div>
    </section>
  )
}
