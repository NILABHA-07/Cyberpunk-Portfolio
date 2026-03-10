import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'

const projects = [
  {
    title: 'Hotel Booking System',
    client: 'Pierre & Vacances Center Parcs',
    description:
      'Large-scale hotel booking platform managing the complete booking lifecycle — from searching availability through pricing promotions to campaign code validation and confirmation flows.',
    details: [
      'End-to-end booking lifecycle management with pricing promotions & campaign code validation',
      'XML generation pipelines for inter-system data exchange',
      'SOAP + REST web services integration with SOAP UI validation',
      'Robust error handling and transaction integrity across distributed services',
    ],
    stack: ['Java', 'Spring Boot', 'REST', 'SOAP', 'XML', 'OOP'],
    color: '#00f5ff',
    accent: '#ff0090',
  },
  {
    title: 'B2B Fintech Application',
    client: 'HighRadius',
    description:
      'React-based frontend features for a B2B fintech application with predictive data analysis workflows for enhanced client record management.',
    details: [
      'Developed predictive data analysis workflows for client records',
      'Built interactive UI modules for tracking, editing, and analyzing data',
      'Integrated backend services and database layers for efficient operations',
      'Implemented responsive, data-driven frontend components',
    ],
    stack: ['React', 'JavaScript', 'REST API', 'Database', 'Data Analysis'],
    color: '#39ff14',
    accent: '#bf5af2',
  },
]

function TiltCard({
  children,
  className,
  color,
}: {
  children: React.ReactNode
  className?: string
  color: string
}) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg)')
  const [glare, setGlare] = useState({ x: 50, y: 50 })

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width
    const y = (e.clientY - rect.top) / rect.height
    const rotateX = (y - 0.5) * -10
    const rotateY = (x - 0.5) * 10
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`)
    setGlare({ x: x * 100, y: y * 100 })
  }

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg)')
    setGlare({ x: 50, y: 50 })
  }

  return (
    <div
      ref={cardRef}
      className={className}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform,
        transition: 'transform 0.15s ease-out',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Holographic shimmer overlay */}
      <div
        className="absolute inset-0 pointer-events-none z-10 opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at ${glare.x}% ${glare.y}%, ${color}15 0%, transparent 60%)`,
        }}
      />
      {children}
    </div>
  )
}

export default function ProjectsSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="relative py-32 md:py-44 px-6 md:px-12" style={{ zIndex: 1, isolation: 'isolate' }}>
      <div className="max-w-5xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12"
        >
          <h2 className="section-heading">PROJECTS</h2>
        </motion.div>

        <div className="grid gap-8">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <TiltCard className="glass-card" color={project.color}>
                <div className="p-8 md:p-10 relative z-20">
                  {/* Project header */}
                  <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-4 mb-2">
                    <h3
                      className="text-xl md:text-2xl font-bold"
                      style={{
                        fontFamily: 'var(--font-display)',
                        color: 'white',
                        textShadow: `0 0 15px ${project.color}30`,
                      }}
                    >
                      {project.title}
                    </h3>
                    <span
                      className="text-xs tracking-widest px-3 py-1 rounded-full border self-start"
                      style={{
                        fontFamily: 'var(--font-label)',
                        color: project.accent,
                        borderColor: `${project.accent}40`,
                        background: `${project.accent}10`,
                      }}
                    >
                      {project.client}
                    </span>
                  </div>

                  <p className="text-sm mb-6 leading-relaxed" style={{ color: 'rgba(224,224,224,0.6)', fontFamily: 'var(--font-mono)' }}>
                    {project.description}
                  </p>

                  {/* Detail bullets */}
                  <ul className="mb-6 space-y-2">
                    {project.details.map((detail, di) => (
                      <li key={di} className="flex items-start gap-3 text-sm" style={{ color: 'rgba(224,224,224,0.7)' }}>
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
                          style={{ background: project.color, boxShadow: `0 0 6px ${project.color}` }}
                        />
                        <span style={{ fontFamily: 'var(--font-mono)' }}>{detail}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Stack tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 text-xs rounded-full border transition-all duration-300"
                        style={{
                          fontFamily: 'var(--font-label)',
                          fontWeight: 500,
                          color: project.color,
                          borderColor: `${project.color}30`,
                          background: `${project.color}08`,
                          textShadow: `0 0 8px ${project.color}30`,
                        }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
