import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'

const skills = [
  { name: 'C', level: 85, color: 'from-accent-blue to-accent-cyan', desc: 'Systems Programming' },
  { name: 'Java', level: 90, color: 'from-accent-amber to-accent-rose', desc: 'Enterprise Applications' },
  { name: 'Python', level: 88, color: 'from-accent-emerald to-accent-cyan', desc: 'Automation & Web Dev' },
  { name: 'Django', level: 85, color: 'from-accent-emerald to-accent-blue', desc: 'Web Framework' },
  { name: 'Spring Boot', level: 82, color: 'from-accent-emerald to-accent-amber', desc: 'Microservices' },
  { name: 'MySQL', level: 80, color: 'from-accent-blue to-accent-purple', desc: 'Database Design' },
  { name: 'AWS', level: 75, color: 'from-accent-amber to-accent-purple', desc: 'Cloud Infrastructure' },
]

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const [transform, setTransform] = useState('')
  const cardRef = useRef<HTMLDivElement>(null)

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2
    const rotateX = (y - centerY) / 12
    const rotateY = (centerX - x) / 12
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`)
  }

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)')
  }

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ transform, transition: 'transform 0.15s ease-out' }}
      className={className}
    >
      {children}
    </div>
  )
}

export function SkillsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="py-28 px-6 relative" ref={ref}>
      {/* Background accent */}
      <div className="absolute inset-0 bg-secondary/30 pointer-events-none" />
      
      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Skills</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 leading-tight">
            Technical <span className="gradient-text">Toolkit</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mb-16">Technologies I work with daily to build scalable and performant applications.</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((skill, i) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <TiltCard className="p-6 rounded-2xl bg-card border border-border premium-card cursor-default group">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h4 className="text-lg font-bold text-foreground">{skill.name}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{skill.desc}</p>
                  </div>
                  <span className="text-sm font-mono font-semibold text-primary">{skill.level}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${skill.level}%` } : {}}
                    transition={{ duration: 1.2, delay: 0.3 + i * 0.08, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className={`h-full rounded-full bg-gradient-to-r ${skill.color}`}
                  />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        {/* Soft skills row */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-10 flex flex-wrap gap-3 justify-center"
        >
          {['Leadership', 'Problem Solving', 'Collaboration', 'Communication'].map((s) => (
            <span key={s} className="px-5 py-2.5 rounded-full glass text-sm font-medium text-foreground hover:scale-105 transition-transform cursor-default">
              {s}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
