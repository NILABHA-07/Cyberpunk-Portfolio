import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const experiences = [
  {
    company: 'ITC Infotech',
    location: 'Bangalore',
    role: 'Software Development Engineer',
    period: 'Aug 2023 – Present',
    color: '#00f5ff',
    highlights: [
      'Building scalable backend systems with Java & Spring Boot, handling 10K+ daily transactions',
      'Achieved 30% reduction in API load times through query optimization and caching strategies',
      'Full-stack integration across services with RESTful API design and microservice architecture',
    ],
  },
  {
    company: 'Persistent Systems',
    location: 'Hyderabad',
    role: 'SDE Intern',
    period: 'Jun – Sept 2022',
    color: '#ff0090',
    highlights: [
      'Developed reusable web components and responsive UI elements',
      'Implemented OOP-based modular architecture for frontend codebase',
    ],
  },
  {
    company: 'HighRadius',
    location: 'Hyderabad',
    role: 'SDE Intern',
    period: 'Jan – Apr 2022',
    color: '#9d00ff',
    highlights: [
      'Built React-based B2B fintech features for enterprise clients',
      'Implemented predictive data analysis modules and backend integration',
    ],
  },
]

const education = {
  degree: 'B.Tech in Computer Science & Engineering',
  institute: 'Narula Institute of Technology',
  period: '2019 – 2023',
  cgpa: 'CGPA: 8.6/10',
}

const certifications = [
  'Data Structures & Algorithms — Coding Ninjas',
  'Competitive Programming — Coding Ninjas',
  'Data Science — Coursera',
]

export default function ExperienceSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="relative py-32 md:py-44 px-6 md:px-12" style={{ zIndex: 1, isolation: 'isolate' }}>
      <div className="max-w-4xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="section-heading">EXPERIENCE</h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative overflow-hidden" style={{ isolation: 'isolate' }}>
          {/* Vertical glowing line */}
          <div
            className="absolute left-4 md:left-6 top-0 bottom-0 w-px"
            style={{
              background: 'linear-gradient(180deg, #00f5ff, #ff0090, #9d00ff, transparent)',
              boxShadow: '0 0 8px rgba(0,245,255,0.3)',
            }}
          />

          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.2 }}
              className="relative pl-14 md:pl-20 mb-16 last:mb-0"
            >
              {/* Pulsing node */}
              <div
                className="absolute left-2.5 md:left-4.5 top-1 w-3 h-3 rounded-full"
                style={{
                  background: exp.color,
                  boxShadow: `0 0 10px ${exp.color}, 0 0 20px ${exp.color}50`,
                  animation: 'neon-pulse 2s ease-in-out infinite',
                }}
              />

              {/* Content card */}
              <div className="glass-card p-6 md:p-8">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-1">
                  <h3
                    className="text-lg font-bold"
                    style={{
                      fontFamily: 'var(--font-display)',
                      color: exp.color,
                      textShadow: `0 0 10px ${exp.color}30`,
                      fontSize: '1rem',
                    }}
                  >
                    {exp.company}
                  </h3>
                  <span
                    className="text-xs tracking-widest"
                    style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.4)' }}
                  >
                    {exp.period}
                  </span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <span
                    className="text-xs tracking-wider"
                    style={{ fontFamily: 'var(--font-label)', color: 'rgba(224,224,224,0.6)' }}
                  >
                    {exp.role}
                  </span>
                  <span style={{ color: 'rgba(224,224,224,0.2)' }}>·</span>
                  <span
                    className="text-xs"
                    style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.4)' }}
                  >
                    {exp.location}
                  </span>
                </div>
                <ul className="space-y-3">
                  {exp.highlights.map((h, hi) => (
                    <li key={hi} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(224,224,224,0.7)' }}>
                      <span
                        className="mt-1.5 w-1 h-1 rounded-full flex-shrink-0"
                        style={{ background: `${exp.color}80` }}
                      />
                      <span style={{ fontFamily: 'var(--font-mono)' }}>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Education & Certifications */}
        <div className="grid md:grid-cols-2 gap-8 mt-20">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="glass-card p-6"
          >
            <div className="text-xs tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-label)', color: '#00f5ff' }}>
              {'// EDUCATION'}
            </div>
            <h4
              className="text-sm font-bold mb-1"
              style={{ fontFamily: 'var(--font-display)', color: 'white', fontSize: '0.85rem' }}
            >
              {education.degree}
            </h4>
            <p className="text-xs mb-1" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.6)' }}>
              {education.institute}
            </p>
            <div className="flex gap-3 mt-2">
              <span className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(0,245,255,0.6)' }}>
                {education.period}
              </span>
              <span style={{ color: 'rgba(0,245,255,0.3)' }}>|</span>
              <span className="text-xs font-semibold" style={{ fontFamily: 'var(--font-mono)', color: '#00f5ff' }}>
                {education.cgpa}
              </span>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.7 }}
            className="glass-card p-6"
          >
            <div className="text-xs tracking-[0.2em] mb-4" style={{ fontFamily: 'var(--font-label)', color: '#ff0090' }}>
              {'// CERTIFICATIONS'}
            </div>
            <ul className="space-y-3">
              {certifications.map((cert, ci) => (
                <li key={ci} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(224,224,224,0.7)' }}>
                  <span
                    className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                    style={{ background: '#ff0090', boxShadow: '0 0 4px #ff0090' }}
                  />
                  <span style={{ fontFamily: 'var(--font-mono)' }}>{cert}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
