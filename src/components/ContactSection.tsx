import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Send, MapPin, Mail, Phone, CheckCircle2, Loader2 } from 'lucide-react'
import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().trim().min(1, 'Name is required').max(100),
  email: z.string().trim().email('Please enter a valid email').max(255),
  message: z.string().trim().min(1, 'Message is required').max(2000),
})

export function ContactSection() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)
  const [focused, setFocused] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrors({})

    const result = contactSchema.safeParse(form)
    if (!result.success) {
      const fieldErrors: Record<string, string> = {}
      result.error.errors.forEach(err => {
        if (err.path[0]) fieldErrors[err.path[0] as string] = err.message
      })
      setErrors(fieldErrors)
      return
    }

    setSending(true)
    try {
      const res = await fetch('https://formspree.io/f/mreyqzpy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: result.data.name,
          email: result.data.email,
          message: result.data.message,
          _replyto: result.data.email,
        }),
      })
      if (res.ok) {
        setSent(true)
        setForm({ name: '', email: '', message: '' })
      } else {
        setErrors({ form: 'Something went wrong. Please try again.' })
      }
    } catch {
      setErrors({ form: 'Network error. Please try again.' })
    } finally {
      setSending(false)
    }
  }

  const info = [
    { icon: MapPin, label: 'Vijayawada, Andhra Pradesh, India' },
    { icon: Mail, label: 'mohanthtulimilli.11t@gmail.com', href: 'mailto:mohanthtulimilli.11t@gmail.com' },
    { icon: Phone, label: '+91 9030670230', href: 'tel:+919030670230' },
  ]

  const inputClass = (field: string) =>
    `w-full px-5 py-4 rounded-2xl bg-secondary/50 border text-foreground placeholder-transparent focus:outline-none focus:ring-2 focus:ring-primary/30 transition-all duration-300 peer ${
      errors[field] ? 'border-destructive' : 'border-border focus:border-primary/50'
    }`

  return (
    <section id="contact" className="py-28 px-6 relative" ref={ref}>
      <div className="absolute inset-0 bg-secondary/30 pointer-events-none" />

      <div className="relative max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-[0.2em] mb-4 block">Contact</span>
          <h2 className="text-4xl sm:text-5xl font-black tracking-tight mb-16 leading-tight">
            Let's <span className="gradient-text">Connect</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-2 space-y-8"
          >
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm always open to discussing new opportunities, interesting projects, or just having a chat about tech.
            </p>
            <div className="space-y-4">
              {info.map(item => (
                <div key={item.label} className="flex items-center gap-4 group">
                  <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-300">
                    <item.icon size={18} className="text-primary" />
                  </div>
                  {item.href ? (
                    <a href={item.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors duration-300">{item.label}</a>
                  ) : (
                    <span className="text-sm text-muted-foreground">{item.label}</span>
                  )}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-3"
          >
            {sent ? (
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="p-12 rounded-3xl bg-card border border-border text-center"
              >
                <div className="w-16 h-16 rounded-full bg-accent-emerald/10 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle2 size={32} className="text-accent-emerald" />
                </div>
                <h4 className="text-2xl font-black text-foreground mb-2">Message Sent!</h4>
                <p className="text-muted-foreground mb-6">Thank you for reaching out. I'll get back to you soon.</p>
                <button onClick={() => setSent(false)} className="text-sm font-medium text-primary hover:underline">
                  Send another message
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="p-8 sm:p-10 rounded-3xl bg-card border border-border space-y-6">
                {/* Name */}
                <div className="relative">
                  <input
                    id="name"
                    type="text"
                    value={form.name}
                    onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                    onFocus={() => setFocused('name')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('name')}
                    placeholder="Name"
                  />
                  <label
                    htmlFor="name"
                    className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                      form.name || focused === 'name'
                        ? 'top-1 text-[10px] font-semibold text-primary'
                        : 'top-4 text-sm text-muted-foreground'
                    }`}
                  >
                    Name
                  </label>
                  {errors.name && <p className="text-xs text-destructive mt-1.5 ml-1">{errors.name}</p>}
                </div>

                {/* Email */}
                <div className="relative">
                  <input
                    id="email"
                    type="email"
                    value={form.email}
                    onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                    onFocus={() => setFocused('email')}
                    onBlur={() => setFocused(null)}
                    className={inputClass('email')}
                    placeholder="Email"
                  />
                  <label
                    htmlFor="email"
                    className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                      form.email || focused === 'email'
                        ? 'top-1 text-[10px] font-semibold text-primary'
                        : 'top-4 text-sm text-muted-foreground'
                    }`}
                  >
                    Email
                  </label>
                  {errors.email && <p className="text-xs text-destructive mt-1.5 ml-1">{errors.email}</p>}
                </div>

                {/* Message */}
                <div className="relative">
                  <textarea
                    id="message"
                    rows={5}
                    value={form.message}
                    onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused(null)}
                    className={`${inputClass('message')} resize-none`}
                    placeholder="Message"
                  />
                  <label
                    htmlFor="message"
                    className={`absolute left-5 transition-all duration-300 pointer-events-none ${
                      form.message || focused === 'message'
                        ? 'top-1 text-[10px] font-semibold text-primary'
                        : 'top-4 text-sm text-muted-foreground'
                    }`}
                  >
                    Message
                  </label>
                  {errors.message && <p className="text-xs text-destructive mt-1.5 ml-1">{errors.message}</p>}
                </div>

                {errors.form && <p className="text-sm text-destructive text-center">{errors.form}</p>}

                <button
                  type="submit"
                  disabled={sending}
                  className="w-full flex items-center justify-center gap-2.5 px-8 py-4 bg-primary text-primary-foreground rounded-2xl font-semibold transition-all duration-300 hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-60 disabled:pointer-events-none"
                >
                  {sending ? (
                    <>
                      <Loader2 size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send size={18} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
