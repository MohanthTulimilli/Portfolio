import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { GraduationCap, Calendar, Award } from 'lucide-react'

export function EducationSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="education" className="py-28 px-6 relative" ref={ref}>
      <div className="absolute inset-0 bg-secondary/30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Education</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-16 leading-tight">
            Academic <span className="gradient-text">Journey</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative max-w-3xl"
        >
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-border hidden sm:block" />

          <div className="flex gap-6 sm:gap-8">
            {/* Timeline dot */}
            <div className="hidden sm:flex flex-col items-center">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 relative z-10">
                <GraduationCap size={28} className="text-primary" />
              </div>
              <motion.div
                initial={{ height: 0 }}
                animate={inView ? { height: '100%' } : {}}
                transition={{ duration: 1, delay: 0.5 }}
                className="w-px bg-gradient-to-b from-primary/50 to-transparent flex-1"
              />
            </div>

            <div className="premium-card p-8 rounded-3xl bg-card border border-border flex-1">
              <div className="flex items-center gap-2 mb-1 sm:hidden">
                <GraduationCap size={20} className="text-primary" />
              </div>
              <h4 className="text-2xl font-black text-foreground mb-2">B.Tech in Computer Science</h4>
              <p className="text-lg text-primary font-semibold mb-4">Koneru Lakshmiah University</p>

              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary">
                  <Calendar size={14} />
                  Sept 2023 – May 2027
                </span>
                <span className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-emerald/10 text-accent-emerald font-semibold">
                  <Award size={14} />
                  CGPA: 8.96/10
                </span>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Pursuing a comprehensive Computer Science curriculum with focus on software development, data structures, algorithms, and cloud computing.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
