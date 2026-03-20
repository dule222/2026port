'use client'
import { useEffect, useRef } from 'react'
import { ExternalLink, Github, Star } from 'lucide-react'

const featured = [
  {
    title: 'DevOps Pipeline Automation',
    description:
      'A fully automated CI/CD pipeline system built for containerized microservices. Handles build, test, and deployment stages with rollback support, real-time monitoring dashboards, and Slack notifications on deployment events.',
    tags: ['Docker', 'Kubernetes', 'Jenkins', 'AWS', 'Terraform', 'Prometheus'],
    github: 'https://github.com/duleesha-w',
    demo: null,
    featured: true,
    gradient: 'from-[#2E74B5]/20 via-[#16161f] to-[#16161f]',
    label: 'DevOps',
  },
  {
    title: 'Smart Inventory Management System',
    description:
      'Full-stack web application for real-time inventory tracking with role-based access control, automated reorder alerts, detailed analytics dashboard, and export to PDF/Excel. Built with a RESTful API backend and Angular frontend.',
    tags: ['Java', 'Spring Boot', 'Angular', 'MySQL', 'JWT', 'Docker'],
    github: 'https://github.com/duleesha-w',
    demo: null,
    featured: true,
    gradient: 'from-[#1d5a9a]/20 via-[#16161f] to-[#16161f]',
    label: 'Full Stack',
  },
]

const projects = [
  {
    title: 'E-Commerce Platform',
    description:
      'A scalable e-commerce platform with product management, cart, checkout, and payment integration using Stripe. Includes an admin dashboard for order management.',
    tags: ['React', 'Node.js', 'MongoDB', 'Stripe', 'Tailwind'],
    github: 'https://github.com/duleesha-w',
    demo: null,
    label: 'Web App',
  },
  {
    title: 'Task Management App',
    description:
      'Kanban-style task manager with drag-and-drop boards, team collaboration, real-time updates, and deadline notifications built with a Kotlin Android app.',
    tags: ['Kotlin', 'Android', 'Firebase', 'Material UI'],
    github: 'https://github.com/duleesha-w',
    demo: null,
    label: 'Mobile',
  },
  {
    title: 'Cloud Infrastructure Monitor',
    description:
      'AWS infrastructure monitoring tool that tracks EC2, S3, and Lambda metrics. Sends alerts via email/SMS when thresholds are breached.',
    tags: ['AWS', 'Python', 'CloudWatch', 'SNS', 'Lambda'],
    github: 'https://github.com/dule222/aws-monitor-dashboard',
    demo: null,
    label: 'Cloud',
  },
  {
    title: 'Student Result Portal',
    description:
      'Web portal for university students to view results, track GPA, and download transcripts. Admins can upload batch results via CSV with validation.',
    tags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/duleesha-w',
    demo: null,
    label: 'Web',
  },
  {
    title: 'Microservices Auth Service',
    description:
      'Standalone JWT authentication microservice with refresh token rotation, OAuth2 support, rate limiting, and audit logging. Dockerized and Kubernetes-ready.',
    tags: ['Java', 'Spring Security', 'JWT', 'Docker', 'Redis'],
    github: 'https://github.com/duleesha-w',
    demo: null,
    label: 'Backend',
  },
]

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => { entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }) },
      { threshold: 0.1 }
    )
    sectionRef.current?.querySelectorAll('.section-reveal').forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section id="projects" ref={sectionRef} className="py-24 bg-[#0d0d14]">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <div className="section-reveal mb-16">
          <p className="text-[#60a5fa] text-sm font-medium tracking-widest uppercase mb-2">Work</p>
          <h2 className="font-display text-4xl md:text-5xl text-white">Projects</h2>
          <div className="mt-4 w-16 h-1 bg-[#2E74B5] rounded-full" />
        </div>

        {/* Featured — 2 large cards */}
        <div className="section-reveal grid md:grid-cols-2 gap-6 mb-6">
          {featured.map((p, i) => (
            <div
              key={i}
              className={`gradient-border spotlight card-hover bg-gradient-to-br ${p.gradient} p-6 flex flex-col justify-between min-h-[260px]`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Star size={14} className="text-[#60a5fa] fill-[#60a5fa]" />
                    <span className="text-[#60a5fa] text-xs font-mono-custom uppercase tracking-widest">
                      Featured · {p.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer"
                        className="p-1.5 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e] text-gray-500 hover:text-[#60a5fa] hover:border-[#2E74B5]/40 transition-all">
                        <ExternalLink size={13} />
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e] text-gray-500 hover:text-[#60a5fa] hover:border-[#2E74B5]/40 transition-all">
                      <Github size={13} />
                    </a>
                  </div>
                </div>

                <h3 className="text-white font-display text-xl mb-3">{p.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{p.description}</p>
              </div>

              <div className="flex flex-wrap gap-2 mt-5">
                {p.tags.map(tag => (
                  <span key={tag} className="tag-chip px-2.5 py-1 bg-[#0a0a0f] text-gray-400 rounded-md border border-[#1e1e2e] text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Grid — smaller project cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((p, i) => (
            <div
              key={i}
              className="section-reveal gradient-border spotlight card-hover p-5 flex flex-col justify-between"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div>
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[#60a5fa] text-xs font-mono-custom uppercase tracking-widest">
                    {p.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {p.demo && (
                      <a href={p.demo} target="_blank" rel="noreferrer"
                        className="p-1.5 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e] text-gray-500 hover:text-[#60a5fa] transition-all">
                        <ExternalLink size={12} />
                      </a>
                    )}
                    <a href={p.github} target="_blank" rel="noreferrer"
                      className="p-1.5 rounded-lg bg-[#0a0a0f] border border-[#1e1e2e] text-gray-500 hover:text-[#60a5fa] transition-all">
                      <Github size={12} />
                    </a>
                  </div>
                </div>

                <h3 className="text-white font-semibold text-base mb-2">{p.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{p.description}</p>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-4">
                {p.tags.map(tag => (
                  <span key={tag} className="tag-chip px-2 py-0.5 bg-[#0a0a0f] text-gray-500 rounded border border-[#1e1e2e] text-xs">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div className="section-reveal mt-12 text-center">
          <p className="text-gray-500 text-sm mb-4">Want to see more of my work?</p>
          <a
            href="https://github.com/dule222?tab=repositories"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 border border-[#1e1e2e] hover:border-[#2E74B5]/50 text-gray-300 hover:text-white rounded-lg text-sm font-medium transition-all hover:bg-[#2E74B5]/10 hover:-translate-y-0.5"
          >
            <Github size={16} />
            View all on GitHub
          </a>
        </div>

      </div>
    </section>
  )
}