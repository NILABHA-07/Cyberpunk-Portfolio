import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const skillCategories = [
  {
    title: 'LANGUAGES',
    color: '#00f5ff',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'JavaScript', level: 85 },
      { name: 'TypeScript', level: 80 },
      { name: 'Python', level: 75 },
      { name: 'C/C++', level: 70 },
      { name: 'SQL', level: 85 },
    ],
  },
  {
    title: 'BACKEND',
    color: '#ff0090',
    skills: [
      { name: 'Spring Boot', level: 90 },
      { name: 'Hibernate', level: 85 },
      { name: 'REST APIs', level: 90 },
      { name: 'Microservices', level: 80 },
    ],
  },
  {
    title: 'FRONTEND',
    color: '#9d00ff',
    skills: [
      { name: 'Angular', level: 75 },
      { name: 'React', level: 80 },
      { name: 'HTML/CSS', level: 85 },
    ],
  },
  {
    title: 'DATABASES',
    color: '#00f5ff',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'PostgreSQL', level: 80 },
    ],
  },
  {
    title: 'TOOLS',
    color: '#ff0090',
    skills: [
      { name: 'Git', level: 90 },
      { name: 'Maven', level: 85 },
    ],
  },
  {
    title: 'CONCEPTS',
    color: '#9d00ff',
    skills: [
      { name: 'OOP', level: 90 },
      { name: 'API Design', level: 88 },
      { name: 'Full-Stack Dev', level: 85 },
      { name: 'Perf Optimization', level: 82 },
    ],
  },
]

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <div ref={ref} className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs tracking-wider" style={{ fontFamily: 'var(--font-mono)', color: 'rgba(224,224,224,0.7)' }}>
          {name}
        </span>
        <span className="text-xs" style={{ fontFamily: 'var(--font-mono)', color: `${color}99` }}>
          {level}%
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.05)' }}>
        <motion.div
          className="h-full rounded-full"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1, delay: delay, ease: 'easeOut' }}
          style={{
            background: `linear-gradient(90deg, ${color}, ${color}88)`,
            boxShadow: `0 0 10px ${color}40`,
          }}
        />
      </div>
    </div>
  )
}

export default function SkillsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="relative py-32 md:py-44 px-6 md:px-12" style={{ zIndex: 1, isolation: 'isolate' }}>
      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="section-heading">SKILL MATRIX</h2>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: ci * 0.1 }}
              className="glass-card p-6 group hover:scale-[1.02] transition-transform duration-300"
              style={{
                borderColor: `${cat.color}15`,
              }}
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{
                    background: cat.color,
                    boxShadow: `0 0 8px ${cat.color}`,
                  }}
                />
                <h3
                  className="text-xs tracking-[0.25em] font-semibold"
                  style={{
                    fontFamily: 'var(--font-label)',
                    color: cat.color,
                    textShadow: `0 0 10px ${cat.color}30`,
                  }}
                >
                  {cat.title}
                </h3>
              </div>

              {/* Skill bars */}
              {cat.skills.map((skill, si) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  delay={ci * 0.1 + si * 0.05}
                />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
