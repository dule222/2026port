'use client'
import { useEffect, useRef, useState } from 'react'
import { Mail, Phone, MapPin, Linkedin, Send, CheckCircle, Loader2 } from 'lucide-react'

// 1. Go to https://www.emailjs.com and create a free account
// 2. Create a Service (Gmail), Template, and get your Public Key
// 3. Replace the three values below:
const EMAILJS_SERVICE_ID = 'service_3d9gjho'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID'
const EMAILJS_PUBLIC_KEY = 'YOUR_PUBLIC_KEY'

export default function Contact() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle')
  const [form, setForm] = useState({ name: '', email: '', message: '' })

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }) },
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.section-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('sending')

    try {
      const emailjs = (await import('@emailjs/browser')).default

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
          to_email: 'wijesiriduleesha@gmail.com',
        },
        EMAILJS_PUBLIC_KEY
      )

      setStatus('sent')
      setForm({ name: '', email: '', message: '' })
      setTimeout(() => setStatus('idle'), 5000)
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
      setTimeout(() => setStatus('idle'), 4000)
    }
  }

  const contacts = [
    { icon: <Mail size={18} />, label: 'Email', value: 'wijesiriduleesha@gmail.com', href: 'mailto:wijesiriduleesha@gmail.com' },
    { icon: <Phone size={18} />, label: 'Phone', value: '+94 779 933 656', href: 'tel:+94779933656' },
    { icon: <MapPin size={18} />, label: 'Location', value: 'Ranala, Sri Lanka', href: null },
    { icon: <Linkedin size={18} />, label: 'LinkedIn', value: 'duleesha-w-76733b223', href: 'https://linkedin.com/in/duleesha-w-76733b223' },
  ]

  return (
    <section id="contact" ref={sectionRef} className="py-24 max-w-6xl mx-auto px-6">
      <div className="section-reveal mb-16">
        <p className="text-[#60a5fa] text-sm font-medium tracking-widest uppercase mb-2">Let&apos;s Talk</p>
        <h2 className="font-display text-4xl md:text-5xl text-white">Get in Touch</h2>
        <div className="mt-4 w-16 h-1 bg-[#2E74B5] rounded-full" />
      </div>

      <div className="grid md:grid-cols-2 gap-12">
        {/* Left */}
        <div className="section-reveal">
          <p className="text-gray-400 text-base leading-relaxed mb-8">
            I&apos;m currently open to new opportunities and collaborations.
            Whether you have a project in mind, a question, or just want to say hello — feel free to reach out!
          </p>

          <div className="space-y-4">
            {contacts.map((c, i) => (
              <div key={i} className="flex items-center gap-4 group">
                <div className="p-2.5 rounded-lg bg-[#16161f] border border-[#1e1e2e] text-[#60a5fa] group-hover:bg-[#2E74B5]/20 group-hover:border-[#2E74B5]/40 transition-all">
                  {c.icon}
                </div>
                <div>
                  <p className="text-gray-500 text-xs">{c.label}</p>
                  {c.href ? (
                    <a href={c.href} target={c.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer"
                      className="text-white text-sm hover:text-[#60a5fa] transition-colors">
                      {c.value}
                    </a>
                  ) : (
                    <p className="text-white text-sm">{c.value}</p>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Reference */}
          <div className="mt-10 p-5 bg-[#16161f] border border-[#1e1e2e] rounded-xl">
            <p className="text-[#60a5fa] text-xs uppercase tracking-widest mb-2">Reference</p>
            <p className="text-white font-semibold text-sm">Dr. Naomi Krishnarajah</p>
            <p className="text-gray-400 text-xs mt-0.5">Dean — School of Computing</p>
            <p className="text-gray-400 text-xs">Informatics Institute of Technology, Colombo</p>
            <a href="mailto:naomi.kr@iit.ac.lk" className="text-[#60a5fa] text-xs hover:underline mt-1 block">
              naomi.kr@iit.ac.lk
            </a>
          </div>
        </div>

        {/* Right — Contact form */}
        <div className="section-reveal">
          <form onSubmit={handleSubmit} className="gradient-border spotlight p-6 space-y-4">

            {status === 'sent' && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-green-500/10 border border-green-500/30 text-green-400 text-sm">
                <CheckCircle size={16} />
                Message sent! I&apos;ll get back to you soon.
              </div>
            )}
            {status === 'error' && (
              <div className="flex items-center gap-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">
                Something went wrong. Please email directly instead.
              </div>
            )}

            <div>
              <label className="text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">Your Name</label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#2E74B5] transition-colors"
                placeholder="John Doe"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">Email Address</label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#2E74B5] transition-colors"
                placeholder="john@example.com"
              />
            </div>
            <div>
              <label className="text-gray-400 text-xs uppercase tracking-wider mb-1.5 block">Message</label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })}
                className="w-full bg-[#0a0a0f] border border-[#1e1e2e] rounded-lg px-4 py-3 text-white text-sm placeholder-gray-600 focus:outline-none focus:border-[#2E74B5] transition-colors resize-none"
                placeholder="Hi Duleesha, I'd like to connect about..."
              />
            </div>

            <button
              type="submit"
              disabled={status === 'sending'}
              className="btn-primary w-full flex items-center justify-center gap-2 py-3 text-white rounded-lg font-medium text-sm disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {status === 'sending' ? (
                <><Loader2 size={16} className="animate-spin" /> Sending...</>
              ) : status === 'sent' ? (
                <><CheckCircle size={16} /> Sent!</>
              ) : (
                <><Send size={16} /> Send Message</>
              )}
            </button>

            <p className="text-gray-600 text-xs text-center">
              Or email directly at{' '}
              <a href="mailto:wijesiriduleesha@gmail.com" className="text-[#60a5fa] hover-underline">
                wijesiriduleesha@gmail.com
              </a>
            </p>
          </form>
        </div>
      </div>
    </section>
  )
}