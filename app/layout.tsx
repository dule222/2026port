import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Duleesha Wijesiri | Associate Software Engineer',
  description: 'Portfolio of Duleesha Wijesiri — Associate Software Engineer specializing in full-stack development and DevOps.',
  keywords: ['software engineer', 'devops', 'react', 'java', 'angular', 'kotlin', 'docker', 'kubernetes'],
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body>{children}</body>
    </html>
  )
}
