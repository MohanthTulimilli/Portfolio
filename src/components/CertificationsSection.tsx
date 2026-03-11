import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Cloud, Trophy, ExternalLink } from 'lucide-react'

export function CertificationsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="certifications" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Achievements</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-16 leading-tight">
            Certifications & <span className="gradient-text">Leadership</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="premium-card p-8 rounded-3xl bg-card border border-border group"
          >
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-accent-amber/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Cloud size={26} className="text-accent-amber" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="text-lg font-black text-foreground">AWS Cloud Practitioner</h4>
                </div>
                <p className="text-sm text-muted-foreground mb-3">CLF-C02 Certification</p>
                <span className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-accent-amber/10 text-accent-amber">
                  2025
                </span>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="premium-card p-8 rounded-3xl bg-card border border-border group"
          >
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 rounded-2xl bg-accent-emerald/10 flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-300">
                <Trophy size={26} className="text-accent-emerald" />
              </div>
              <div>
                <h4 className="text-lg font-black text-foreground mb-1">Design Thinking & Innovation</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Led a cross-functional team and secured <span className="text-accent-emerald font-semibold">first place</span> in a Design Thinking & Innovation competition.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
