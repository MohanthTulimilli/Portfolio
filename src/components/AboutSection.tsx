import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Code2, Zap, Users, Cloud } from 'lucide-react'

const highlights = [
  { icon: Code2, label: 'Full-Stack Dev', desc: 'Java, Python, Django, Spring Boot', color: 'text-accent-blue', bg: 'bg-accent-blue/10' },
  { icon: Zap, label: 'Problem Solver', desc: 'Optimizing performance & debugging', color: 'text-accent-amber', bg: 'bg-accent-amber/10' },
  { icon: Users, label: 'Team Leader', desc: '1st place in Design Thinking competition', color: 'text-accent-emerald', bg: 'bg-accent-emerald/10' },
  { icon: Cloud, label: 'AWS Certified', desc: 'Cloud Practitioner (CLF-C02)', color: 'text-accent-purple', bg: 'bg-accent-purple/10' },
]

export function AboutSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="py-28 px-6 relative" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">About Me</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-8 leading-tight">
            Passionate about building<br />
            <span className="gradient-text">impactful software</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl leading-relaxed mb-16">
            I am a Software Developer with strong expertise in C, Java, Python, Django, and Spring Boot. I have hands-on experience building full-stack applications, automation tools, and scalable backend systems. I excel in problem-solving, debugging, and optimizing code performance — always passionate about learning new technologies and solving real-world problems.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {highlights.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="premium-card p-6 rounded-2xl bg-card border border-border group cursor-default"
            >
              <div className={`w-12 h-12 rounded-2xl ${item.bg} flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110`}>
                <item.icon size={22} className={item.color} />
              </div>
              <h4 className="font-bold text-foreground mb-1.5 text-lg">{item.label}</h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
