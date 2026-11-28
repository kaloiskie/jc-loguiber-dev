import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '@/shared/PageMeta'
import { projects } from '@/features/projects/projects.data'

function ProjectsPage() {
  return (
    <>
      <PageMeta title="Selected work — Jhon Carlo Loguiber" description="Operational software, internal tools, integrations, and automation developed or led by Jhon Carlo Loguiber." path="/projects" />
      <header className="bg-[#f5f5ef] py-20 sm:py-28"><div className="section-container grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><p className="mb-5 text-sm font-semibold text-[#a8452a]">Selected work</p><h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.03] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">Systems shaped around real work.</h1></div><p className="max-w-xl text-lg leading-8 text-[#52615a]">These examples show the kinds of operational challenges I’ve worked on. Each project describes my role and the system contribution; the scope of a new engagement would be agreed around your own needs.</p></div></header>
      <div className="bg-[#fffefa] py-14 sm:py-20"><div className="section-container"><div className="grid gap-6 md:grid-cols-2">{projects.map((project) => <article key={project.title} className="overflow-hidden rounded-[1.5rem] border border-[#d9ddd7] bg-white">{project.image && <img src={project.image} alt={`${project.title} interface`} loading="lazy" className="aspect-[1.65] w-full object-cover object-top" />}<div className="p-6 sm:p-8"><div className="flex flex-wrap gap-x-3 gap-y-1 text-xs font-semibold uppercase tracking-[.1em] text-[#a8452a]"><span>{project.status}</span>{project.role && <span>· {project.role}</span>}</div><h2 className="mt-3 font-display text-2xl font-semibold text-[#1e2b27] sm:text-3xl">{project.title}</h2><p className="mt-3 leading-7 text-[#5a6660]">{project.result ?? project.description}</p><div className="mt-5 flex flex-wrap gap-2">{project.tech.slice(0, 5).map((tech) => <span key={tech} className="rounded-full bg-[#edf1e8] px-3 py-1 text-xs text-[#52615a]">{tech}</span>)}</div><div className="mt-6 flex flex-wrap gap-x-6 gap-y-3">{project.featured && project.slug && project.caseStudy && <Link to={`/projects/${project.slug}`} className="inline-flex items-center gap-2 text-sm font-semibold text-[#183d35]">How it was shaped <ArrowUpRight size={15} /></Link>}{project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-[#183d35]">Visit project <ArrowUpRight size={15} /></a>}</div></div></article>)}</div><p className="mt-10 max-w-3xl text-sm leading-6 text-[#5a6660]">Some examples were built as part of my role at Northman Gaming Corporation. Project pages identify my contribution; they do not imply that I own the organization’s systems or that every project is available as a product.</p><Link to="/flows" className="mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-[#183d35]">Explore architecture diagrams <ArrowUpRight size={16} /></Link></div></div>
    </>
  )
}

export { ProjectsPage }
