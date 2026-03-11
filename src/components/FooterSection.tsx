import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react'

export function FooterSection() {
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const handle = () => setShowTop(window.scrollY > 500)
    window.addEventListener('scroll', handle, { passive: true })
    return () => window.removeEventListener('scroll', handle)
  }, [])

  const socials = [
    { icon: Github, href: 'https://github.com/MohanthTulimilli', label: 'GitHub' },
    { icon: Linkedin, href: 'https://www.linkedin.com/in/mohanth', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:mohanthtulimilli.11t@gmail.com', label: 'Email' },
  ]

  return (
    <>
      <footer className="py-16 px-6 border-t border-border relative">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="text-center sm:text-left">
              <p className="text-sm text-muted-foreground flex items-center gap-1.5 justify-center sm:justify-start">
                Designed & built with <Heart size={14} className="text-destructive fill-destructive" /> by
                <span className="font-semibold text-foreground">Tulimilli Mohanth</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">© {new Date().getFullYear()} All rights reserved.</p>
            </div>

            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="p-3 rounded-2xl glass text-muted-foreground hover:text-foreground transition-all duration-300 hover:scale-110"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>

      {/* Scroll to top */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={showTop ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-8 right-8 p-3.5 rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25 hover:scale-110 transition-transform duration-300 z-40"
        aria-label="Scroll to top"
      >
        <ArrowUp size={18} />
      </motion.button>
    </>
  )
}
