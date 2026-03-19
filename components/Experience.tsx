'use client'
import { useEffect, useRef } from 'react'
import { Briefcase, Calendar } from 'lucide-react'

const experiences = [
  {
    title: 'DevOps Engineer — Internship',
    company: 'Pulse Id',
    period: 'Sep 2025 – Feb 2026',
    description: [
      'Contributed to DevOps operations and infrastructure management.',
      'Supported continuous integration and deployment pipelines.',
      'Collaborated with engineering teams to maintain reliable development environments.',
    ],
    tags: ['DevOps', 'CI/CD', 'Docker'],
    current: true,
  },
  {
    title: 'Software Engineer — Internship',
    company: 'i-Context (Pvt) Ltd, Nugegoda',
    period: 'Feb 2024 – Jul 2024',
    description: [
      'Developed software solutions alongside a team of senior engineers.',
      'Assisted in the debugging and troubleshooting of code for multiple projects.',
      'Collaborated with quality assurance team to ensure software quality and performance.',
    ],
    tags: ['Java', 'Angular', 'QA'],
    current: false,
  },
  {
    title: 'DevOps Engineer — Internship',
    company: 'Axiata Digital Labs, Colombo',
    period: 'Jan 2023 – Jul 2023',
    description: [
      'Assisted in management and configuration of server infrastructures for CI/CD.',
      'Participated in monitoring and incident response to ensure smooth operation.',
      'Supported the development team by setting up and maintaining VMs and containers.',
      'Contributed to documentation of DevOps best practices and guidelines.',
    ],
    tags: ['DevOps', 'VM', 'Infrastructure', 'CI/CD'],
    current: false,
  },
]

export default function Experience() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.section-reveal, .reveal-left, .reveal-right').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="experience" ref={sectionRef} className="py-24 max-w-6xl mx-auto px-6">
      <div className="section-reveal mb-16">
        <p className="text-[#60a5fa] text-sm font-medium tracking-widest uppercase mb-2">Career</p>
        <h2 className="font-display text-4xl md:text-5xl text-white mb-4">Work Experience</h2>
        <div className="heading-line" />
      </div>

      <div className="relative pl-8 timeline-line space-y-2">
        {experiences.map((exp, i) => (
          <div
            key={i}
            className={`${i % 2 === 0 ? 'reveal-left' : 'reveal-right'} gradient-border spotlight card-hover relative p-6 ml-6`}
            style={{ transitionDelay: `${i * 0.15}s` }}
          >
            {/* Timeline dot */}
            <div className={`absolute -left-[3.25rem] top-6 w-4 h-4 rounded-full border-2 transition-all duration-500 ${
              exp.current ? 'bg-[#2E74B5] border-[#60a5fa] glow-anim' : 'bg-[#16161f] border-[#2E74B5]'
            }`} />

            <div className="flex flex-wrap items-start justify-between gap-4 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Briefcase size={14} className="text-[#60a5fa]" />
                  <h3 className="text-white font-semibold text-lg">{exp.title}</h3>
                  {exp.current && (
                    <span className="text-xs px-2 py-0.5 bg-[#2E74B5]/20 text-[#60a5fa] rounded-full border border-[#2E74B5]/30 pulse-badge">
                      Latest
                    </span>
                  )}
                </div>
                <p className="text-[#60a5fa] font-medium text-sm">{exp.company}</p>
              </div>
              <div className="flex items-center gap-1.5 text-gray-500 bg-[#0a0a0f] px-3 py-1.5 rounded-lg border border-[#1e1e2e] font-mono-custom">
                <Calendar size={12} />
                {exp.period}
              </div>
            </div>

            <ul className="space-y-1.5 mb-4">
              {exp.description.map((d, j) => (
                <li key={j} className="text-gray-400 text-sm flex gap-2">
                  <span className="text-[#2E74B5] mt-1.5 shrink-0">▸</span>
                  {d}
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {exp.tags.map(tag => (
                <span key={tag} className="tag-chip px-2.5 py-1 bg-[#0a0a0f] text-gray-400 rounded-md border border-[#1e1e2e] cursor-default">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}