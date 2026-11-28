import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function SiteFooter() {
  return (
    <footer className="bg-[#183d35] py-10 text-white">
      <div className="section-container flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <div><Link to="/" className="font-display text-lg font-semibold">Jhon Carlo Loguiber</Link><p className="mt-2 text-sm text-white/65">Independent software developer · Philippines · UTC+8</p><p className="mt-5 text-xs text-white/70">© {new Date().getFullYear()} Jhon Carlo L. Loguiber</p></div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-white/75"><Link to="/services" className="inline-flex min-h-10 items-center hover:text-white">Services</Link><Link to="/projects" className="inline-flex min-h-10 items-center hover:text-white">Work</Link><Link to="/flows" className="inline-flex min-h-10 items-center hover:text-white">Architecture</Link><Link to="/about" className="inline-flex min-h-10 items-center hover:text-white">About</Link><Link to="/cv" className="inline-flex min-h-10 items-center hover:text-white">CV</Link><Link to="/contact" className="inline-flex min-h-10 items-center gap-1 font-semibold text-white">Discuss a project <ArrowUpRight size={14} /></Link></nav>
      </div>
    </footer>
  )
}

export { SiteFooter }
