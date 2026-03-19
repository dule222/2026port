import { Linkedin, Mail, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="border-t border-[#1e1e2e] bg-[#0a0a0f] py-10 px-6">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-center md:text-left">
          <p className="font-display text-xl text-white">DW<span className="text-[#2E74B5]">.</span></p>
          <p className="text-gray-500 text-xs mt-1">Duleesha Wijesiri · Associate Software Engineer</p>
        </div>
        <div className="flex items-center gap-5">
          <a href="https://linkedin.com/in/duleesha-w-76733b223" target="_blank" rel="noreferrer"
            className="text-gray-500 hover:text-[#60a5fa] transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="mailto:wijesiriduleesha@gmail.com"
            className="text-gray-500 hover:text-[#60a5fa] transition-colors">
            <Mail size={18} />
          </a>
          <a href="tel:+94779933656"
            className="text-gray-500 hover:text-[#60a5fa] transition-colors">
            <Phone size={18} />
          </a>
        </div>
        <p className="text-gray-600 text-xs">© {new Date().getFullYear()} Duleesha Wijesiri</p>
      </div>
    </footer>
  )
}
