'use client'
import { useEffect, useRef } from 'react'
import { Trophy, Star, Zap } from 'lucide-react'

const achievements = [
  { year: '2016', icon: <Star size={16} />, title: 'Australian National Chemistry Quiz', description: 'Junior Division Participation — 2016', color: 'from-yellow-500/20 to-transparent', border: 'border-yellow-500/30', iconColor: 'text-yellow-400' },
  { year: '2018', icon: <Trophy size={16} />, title: 'Silver Medal — Sports Festival', description: '2018 Inter District Sports Competition', color: 'from-gray-400/20 to-transparent', border: 'border-gray-400/30', iconColor: 'text-gray-300' },
  { year: '2018', icon: <Trophy size={16} />, title: 'Bronze Medal — Taekwondo', description: "Korean Ambassador's & Kukkiwon Cup Championship — Poomse 2018", color: 'from-orange-500/20 to-transparent', border: 'border-orange-500/30', iconColor: 'text-orange-400' },
  { year: '2018', icon: <Trophy size={16} />, title: 'Bronze Medal — Youth Taekwondo', description: '3rd Youth National Taekwondo Championship 2018', color: 'from-orange-500/20 to-transparent', border: 'border-orange-500/30', iconColor: 'text-orange-400' },
  { year: '2019', icon: <Trophy size={16} />, title: 'Gold Medal — National Sports Festival', description: "Ministry of Telecommunication XLV National Sports Festival 2019 — Inter Divisional Secretariat", color: 'from-yellow-400/20 to-transparent', border: 'border-yellow-400/40', iconColor: 'text-yellow-300' },
  { year: '2019', icon: <Zap size={16} />, title: 'Bronze Medal — Schools Taekwondo', description: "Sri Lanka Schools' Taekwondo Senior Championship 2019", color: 'from-orange-500/20 to-transparent', border: 'border-orange-500/30', iconColor: 'text-orange-400' },
]

export default function Achievements() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.section-reveal, .reveal-scale').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="achievements" ref={sectionRef} className="py-24 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal mb-16">
          <p className="text-[#60a5fa] text-sm font-medium tracking-widest uppercase mb-2">Beyond Code</p>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Achievements</h2>
          <div className="heading-line" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 stagger">
          {achievements.map((a, i) => (
            <div
              key={i}
              className={`reveal-scale card-hover bg-gradient-to-br ${a.color} bg-[#16161f] border ${a.border} rounded-xl p-5`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`p-2 rounded-lg bg-[#0a0a0f] ${a.iconColor} transition-transform duration-300 hover:scale-110`}>
                  {a.icon}
                </div>
                <span className="text-xs text-gray-500 bg-[#0a0a0f] px-2 py-1 rounded-md border border-[#1e1e2e] font-mono-custom">
                  {a.year}
                </span>
              </div>
              <h3 className="text-white font-semibold text-sm mb-1">{a.title}</h3>
              <p className="text-gray-500 text-xs leading-relaxed">{a.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}