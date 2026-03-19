'use client'
import { useEffect, useRef } from 'react'
import { GraduationCap, Calendar } from 'lucide-react'

const education = [
  {
    degree: 'BEng (Hons) Software Engineering',
    institution: 'University of Westminster, UK',
    period: 'Sep 2021 – Sep 2026',
    details: ['Level 4 – Year 1: 120/120 Credits', 'Level 5 – Year 2: 120/120 Credits', 'Level 6 – Year 4: In Progress'],
    highlight: true,
  },
  {
    degree: 'G.C.E. (A/L) Examination',
    institution: 'KU/Maliyadewa Balika Maha Vidyalaya, Kurunegala',
    period: 'Jan 2017 – Aug 2020',
    details: ['Physics: S', 'Chemistry: S', 'Biology: C'],
    highlight: false,
  },
  {
    degree: 'G.C.E. (O/L) Examination',
    institution: 'KU/Maliyadeva Balika Maha Vidyalaya, Kurunegala',
    period: 'Jan 2006 – Dec 2016',
    details: ['9 Subjects — All A Grades', 'Including Mathematics, Science, English'],
    highlight: false,
  },
]

export default function Education() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.section-reveal, .reveal-scale').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="education" ref={sectionRef} className="py-24 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="section-reveal mb-16">
          <p className="text-[#60a5fa] text-sm font-medium tracking-widest uppercase mb-2">Background</p>
          <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Education</h2>
          <div className="heading-line" />
        </div>

        <div className="grid md:grid-cols-3 gap-6 stagger">
          {education.map((edu, i) => (
            <div
              key={i}
              className={`reveal-scale card-hover rounded-xl p-6 border ${
                edu.highlight
                  ? 'bg-gradient-to-br from-[#16161f] to-[#111a2e] border-[#2E74B5]/40'
                  : 'bg-[#16161f] border-[#1e1e2e]'
              }`}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className={`p-2 rounded-lg transition-all duration-300 ${edu.highlight ? 'bg-[#2E74B5]/20' : 'bg-[#0a0a0f]'}`}>
                  <GraduationCap size={18} className="text-[#60a5fa]" />
                </div>
                {edu.highlight && (
                  <span className="text-xs px-2 py-0.5 bg-[#2E74B5]/20 text-[#60a5fa] rounded-full border border-[#2E74B5]/30 pulse-badge">
                    Current
                  </span>
                )}
              </div>
              <h3 className="text-white font-semibold text-base mb-1">{edu.degree}</h3>
              <p className="text-[#60a5fa] text-sm mb-1">{edu.institution}</p>
              <div className="flex items-center gap-1.5 text-gray-500 font-mono-custom mb-4">
                <Calendar size={11} />
                {edu.period}
              </div>
              <ul className="space-y-1.5">
                {edu.details.map((d, j) => (
                  <li key={j} className="text-gray-400 text-sm flex gap-2">
                    <span className="text-[#2E74B5] shrink-0">▸</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}