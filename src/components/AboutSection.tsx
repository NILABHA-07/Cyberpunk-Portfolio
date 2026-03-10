import { useRef, useState, useEffect } from 'react'
import { motion, useInView } from 'framer-motion'

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const isInView = useInView(ref, { once: true })
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    const duration = 2000
    const steps = 60
    const increment = target / steps
    let current = 0
    const interval = setInterval(() => {
      current += increment
      if (current >= target) {
        setCount(target)
        clearInterval(interval)
      } else {
        setCount(Math.floor(current))
      }
    }, duration / steps)
    return () => clearInterval(interval)
  }, [isInView, target])

  return (
    <span ref={ref} className="tabular-nums">
      {count}{suffix}
    </span>
  )
}

const stats = [
  { value: 2.5, suffix: '+', label: 'Years Experience', color: '#00f5ff' },
  { value: 10, suffix: 'K+', label: 'Daily Transactions', color: '#ff0090' },
  { value: 30, suffix: '%', label: 'Performance Gain', color: '#9d00ff' },
]

export default function AboutSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="relative py-32 md:py-44 px-6 md:px-12" style={{ zIndex: 1, isolation: 'isolate' }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="section-heading">ABOUT ME</h2>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-8">
          {/* Bio card */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="glass-card p-8 md:col-span-3"
          >
            <div className="text-xs tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-label)', color: '#00f5ff' }}>
              {'// WHO AM I'}
            </div>
            <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: 'rgba(224,224,224,0.8)' }}>
              Hi, I'm <strong style={{ color: '#00f5ff' }}>Nilabha Ghosh</strong> — a Software Development Engineer
              at <strong style={{ color: '#ff0090' }}>ITC Infotech, Bangalore</strong>. I specialize in building scalable 
              backend systems with <strong style={{ color: '#9d00ff' }}>Java & Spring Boot</strong>, designing clean 
              RESTful APIs, and crafting full-stack experiences.
            </p>
            <p className="text-sm md:text-base leading-relaxed mb-4" style={{ color: 'rgba(224,224,224,0.6)' }}>
              With a B.Tech in Computer Science and hands-on experience across fintech, enterprise, and hospitality 
              domains, I thrive at the intersection of performance engineering and elegant software design.
            </p>
            <p className="text-sm md:text-base leading-relaxed" style={{ color: 'rgba(224,224,224,0.6)' }}>
              I've handled systems processing <strong style={{ color: '#00f5ff' }}>10K+ daily transactions</strong>, 
              achieved <strong style={{ color: '#ff0090' }}>30% reduction in API load times</strong>, and consistently 
              deliver production-grade code that scales.
            </p>
            <div className="flex gap-4 mt-6">
              <a
                href="mailto:nilabhaghosh8@gmail.com"
                className="text-xs tracking-widest transition-colors duration-300"
                style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,245,255,0.6)' }}
              >
                nilabhaghosh8@gmail.com
              </a>
              <span style={{ color: 'rgba(0,245,255,0.3)' }}>|</span>
              <span
                className="text-xs tracking-widest"
                style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,245,255,0.6)' }}
              >
                +91 6295166865
              </span>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="md:col-span-2 flex flex-col gap-4"
          >
            {stats.map((stat, i) => (
              <div
                key={i}
                className="glass-card p-6 text-center"
                style={{ borderColor: `${stat.color}20` }}
              >
                <div
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{
                    fontFamily: 'var(--font-display)',
                    color: stat.color,
                    textShadow: `0 0 20px ${stat.color}50`,
                  }}
                >
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div
                  className="text-xs tracking-[0.2em]"
                  style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.5)' }}
                >
                  {stat.label.toUpperCase()}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
