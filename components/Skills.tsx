'use client'
import { useEffect, useRef } from 'react'

const skillGroups = [
  { category: 'Languages & Frameworks', icon: '⚡', skills: ['Java', 'Kotlin', 'PHP', 'HTML5', 'CSS3', 'JavaScript'] },
  { category: 'Frontend', icon: '🎨', skills: ['Angular', 'React', 'Node.js'] },
  { category: 'DevOps & Cloud', icon: '☁️', skills: ['Docker', 'Kubernetes', 'AWS', 'CI/CD', 'Virtual Machines', 'Containers'] },
  { category: 'Engineering', icon: '🔧', skills: ['Code Debugging', 'Troubleshooting', 'Incident Response', 'Documentation'] },
]

const allSkills = [
  'Java', 'Angular', 'Kotlin', 'React', 'PHP', 'Node.js',
  'Docker', 'Kubernetes', 'HTML5', 'CSS3', 'JavaScript',
  'AWS', 'CI/CD', 'Virtual Machines', 'Containers',
  'Code Debugging', 'Troubleshooting', 'Incident Response',
]

export default function Skills() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.08 }
    )
    sectionRef.current?.querySelectorAll('.section-reveal, .reveal-scale, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" ref={sectionRef} className="py-24 max-w-6xl mx-auto px-6">
      <div className="section-reveal mb-16">
        <p className="text-[#60a5fa] text-sm font-medium tracking-widest uppercase mb-2">Toolkit</p>
        <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Skills</h2>
        <div className="heading-line" />
      </div>

      {/* Skill cloud */}
      <div className="section-reveal mb-12 flex flex-wrap gap-3 justify-center">
        {allSkills.map((skill, i) => (
          <span
            key={skill}
            className="skill-badge px-4 py-2 rounded-full border border-[#1e1e2e] bg-[#16161f] text-gray-300 text-sm cursor-default"
            style={{ transitionDelay: `${i * 0.04}s`, animationDelay: `${i * 0.05}s` }}
          >
            <span>{skill}</span>
          </span>
        ))}
      </div>

      {/* Grouped cards */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 stagger">
        {skillGroups.map((group, i) => (
          <div
            key={i}
            className="reveal-scale card-hover bg-[#16161f] border border-[#1e1e2e] rounded-xl p-5"
          >
            <div className="text-2xl mb-3 animate-bounce" style={{ animationDelay: `${i * 0.2}s`, animationDuration: '2s' }}>
              {group.icon}
            </div>
            <h3 className="text-white font-semibold text-sm mb-3">{group.category}</h3>
            <div className="flex flex-wrap gap-1.5">
              {group.skills.map(s => (
                <span key={s} className="text-xs px-2 py-1 bg-[#0a0a0f] text-gray-400 rounded-md border border-[#1e1e2e] hover:border-[#2E74B5]/40 hover:text-[#60a5fa] transition-all duration-200">
                  {s}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Languages */}
      <div className="reveal-left mt-10 bg-[#16161f] border border-[#1e1e2e] rounded-xl p-6 flex flex-wrap gap-6 items-center">
        <div>
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">Languages</p>
          <div className="flex gap-4">
            {['English', 'Sinhala'].map(lang => (
              <div key={lang} className="flex items-center gap-2 group">
                <div className="w-2 h-2 rounded-full bg-[#2E74B5] group-hover:scale-150 transition-transform duration-300" />
                <span className="text-white text-sm font-medium">{lang}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="h-10 w-px bg-[#1e1e2e] hidden sm:block" />
        <div>
          <p className="text-gray-500 text-xs uppercase tracking-widest mb-2">Nationality</p>
          <span className="text-white text-sm font-medium">🇱🇰 Sri Lankan</span>
        </div>
      </div>
    </section>
  )
}