'use client'
import { useEffect, useRef } from 'react'
import { ArrowDown, Github, Linkedin, Mail, Phone } from 'lucide-react'
import Image from 'next/image'

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles: { x: number; y: number; vx: number; vy: number; size: number; opacity: number }[] = []
    for (let i = 0; i < 80; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
      })
    }

    let frame: number
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      particles.forEach(p => {
        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width) p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(96, 165, 250, ${p.opacity})`
        ctx.fill()
      })

      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const dist = Math.hypot(p.x - q.x, p.y - q.y)
          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(q.x, q.y)
            ctx.strokeStyle = `rgba(46, 116, 181, ${0.15 * (1 - dist / 120)})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        })
      })

      frame = requestAnimationFrame(animate)
    }
    animate()

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(frame); window.removeEventListener('resize', resize) }
  }, [])

  return (
    <section id="about" className="relative min-h-screen flex items-center justify-center overflow-hidden grid-bg">
      <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#2E74B5]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-[#60a5fa]/8 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#2E74B5]/5 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-32 grid md:grid-cols-2 gap-16 items-center">
        {/* Text */}
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2E74B5]/30 bg-[#2E74B5]/10 mb-6 animate-fade-in">
            <span className="w-1.5 h-1.5 rounded-full bg-[#60a5fa] pulse-badge" />
            <p className="text-[#60a5fa] text-xs font-medium tracking-widest uppercase">
              Available for opportunities
            </p>
          </div>
          <h1 className="font-display text-5xl md:text-7xl text-white leading-tight mb-4 animate-fade-up">
            Duleesha<br />
            <span className="gradient-text">Wijesiri</span>
          </h1>
          <p className="text-xl text-gray-400 mb-2 font-light typewriter" style={{ animationDelay: '0.2s' }}>
            Associate Software Engineer
          </p>
          <p className="text-gray-500 text-sm mb-8 max-w-md leading-relaxed" style={{ animationDelay: '0.3s' }}>
            Final-year Software Engineering student at University of Westminster with hands-on experience in
            full-stack development and DevOps. Passionate about building reliable, scalable systems.
          </p>

          <div className="flex flex-wrap gap-3 mb-10">
            <a
              href="#contact"
              className="btn-primary px-6 py-3 text-white rounded-lg font-medium text-sm glow-anim"
            >
              Get in Touch
            </a>
            <a
              href="#experience"
              className="px-6 py-3 border border-[#1e1e2e] hover:border-[#2E74B5] text-gray-300 hover:text-white rounded-lg font-medium text-sm transition-all hover:bg-[#2E74B5]/10"
            >
              View Experience
            </a>
          </div>

          <div className="flex items-center gap-5">
            <a href="https://linkedin.com/in/duleesha-w-76733b223" target="_blank" rel="noreferrer"
              className="text-gray-500 hover:text-[#60a5fa] transition-colors hover:scale-110 transform">
              <Linkedin size={20} />
            </a>
            <a href="mailto:wijesiriduleesha@gmail.com"
              className="text-gray-500 hover:text-[#60a5fa] transition-colors hover:scale-110 transform">
              <Mail size={20} />
            </a>
            <a href="tel:+94779933656"
              className="text-gray-500 hover:text-[#60a5fa] transition-colors hover:scale-110 transform">
              <Phone size={20} />
            </a>
          </div>
        </div>

        {/* Avatar card */}
        <div className="flex justify-center md:justify-end">
          <div className="relative float-anim">
            {/* Orbit dots */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <span className="orbit-dot w-2.5 h-2.5 rounded-full bg-[#2E74B5] opacity-70 absolute" />
              <span className="orbit-dot-reverse w-2 h-2 rounded-full bg-[#60a5fa] opacity-50 absolute" style={{ animationDelay: '-4s' }} />
            </div>

            <div className="w-64 h-64 md:w-80 md:h-80 rounded-2xl gradient-border flex items-center justify-center overflow-hidden shadow-2xl">
              <div className="relative w-full h-full">
                <Image
                  src="/profile.jpeg"
                  alt="Duleesha Wijesiri"
                  fill
                  className="object-cover object-top"
                  priority
                />
                {/* Overlay info bar at bottom */}
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0a0a0f]/90 to-transparent px-4 py-4 z-10">
                  <p className="text-white font-display text-base">Duleesha W.</p>
                  <p className="text-[#60a5fa] text-xs font-mono-custom">Software Engineer</p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {['React', 'Java', 'Docker', 'AWS'].map(t => (
                      <span key={t} className="tag-chip px-2 py-0.5 bg-[#2E74B5]/30 text-[#60a5fa] rounded-full border border-[#2E74B5]/40 text-xs">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            {/* Decorative rings */}
            <div className="absolute -inset-4 rounded-2xl border border-[#2E74B5]/10 pointer-events-none" />
            <div className="absolute -inset-8 rounded-2xl border border-[#2E74B5]/5 pointer-events-none" />
          </div>
        </div>
      </div>

      <a href="#experience" className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-[#60a5fa] transition-colors animate-bounce">
        <ArrowDown size={20} />
      </a>
    </section>
  )
}