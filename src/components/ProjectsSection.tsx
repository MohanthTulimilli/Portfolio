import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { ExternalLink, Github, GraduationCap, Video, Leaf } from 'lucide-react'

const projects = [
  {
    title: 'Student Management System',
    description: 'A web application that manages student attendance, course registration, class scheduling, marks entry, and timetables for administrators, teachers, and students.',
    tags: ['Python', 'Django', 'MySQL', 'HTML/CSS'],
    icon: GraduationCap,
    gradient: 'from-accent-blue/20 to-accent-cyan/20',
    iconColor: 'text-accent-blue',
    iconBg: 'bg-accent-blue/10',
  },
  {
    title: 'Video Streaming Platform',
    description: 'A subscription-based platform where users can watch videos and live events. Features include subscriptions, video categories, watch history, and streaming access.',
    tags: ['Java', 'Spring Boot', 'MySQL', 'REST API'],
    icon: Video,
    gradient: 'from-accent-purple/20 to-accent-rose/20',
    iconColor: 'text-accent-purple',
    iconBg: 'bg-accent-purple/10',
  },
  {
    title: 'Farmer Friendly Web App',
    description: 'A platform connecting farmers directly with customers where farmers can list products and buyers can purchase without intermediaries.',
    tags: ['Python', 'Django', 'MySQL', 'Bootstrap'],
    icon: Leaf,
    gradient: 'from-accent-emerald/20 to-accent-amber/20',
    iconColor: 'text-accent-emerald',
    iconBg: 'bg-accent-emerald/10',
  },
]

export function ProjectsSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="projects" className="py-28 px-6" ref={ref}>
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Projects</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-4 leading-tight">
            Things I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mb-16">Real-world applications showcasing full-stack development skills.</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="group premium-card rounded-3xl bg-card border border-border overflow-hidden"
            >
              {/* Card gradient header */}
              <div className={`h-40 bg-gradient-to-br ${project.gradient} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 bg-grid-pattern opacity-5" />
                <project.icon size={48} className={`${project.iconColor} opacity-60 group-hover:scale-110 transition-transform duration-500`} />
              </div>

              <div className="p-7">
                <h4 className="text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors duration-300">
                  {project.title}
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-muted-foreground">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-secondary text-foreground hover:bg-accent transition-all group/btn">
                    <Github size={14} />
                    Code
                    <ExternalLink size={12} className="opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  </button>
                  <button className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-xl bg-primary/10 text-primary hover:bg-primary/20 transition-all">
                    <ExternalLink size={14} />
                    Demo
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
