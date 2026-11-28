import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PageMeta } from '@/shared/PageMeta'
import { projects } from './projects.data'

function ProjectCaseStudyPage() {
  const { slug } = useParams()
  const project = projects.find((candidate) => candidate.slug === slug)

  if (!project?.featured || !project.slug || !project.caseStudy) return <Navigate to="/projects" replace />

  return (
    <>
      <PageMeta title={`${project.title} — Selected work`} description={project.description} path={`/projects/${project.slug}`} type="article" image={project.image ? `https://jc-loguiber.site${project.image}` : undefined} />
      <header className="bg-[#f5f5ef] py-16 sm:py-24">
        <div className="section-container">
          <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#183d35]"><ArrowLeft size={16} /> Back to selected work</Link>
          <div className="mt-12 grid gap-8 lg:grid-cols-[1fr_.65fr] lg:items-end">
            <div><p className="mb-4 text-sm font-semibold text-[#a8452a]">{project.status} · {project.role}</p><h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">{project.title}</h1></div>
            <div><p className="text-lg leading-8 text-[#52615a]">{project.description}</p>{project.result && <p className="mt-5 border-t border-[#d9ddd7] pt-4 font-medium leading-7 text-[#183d35]">{project.result}</p>}</div>
          </div>
        </div>
      </header>
      {project.image && <div className="bg-[#e9ede5] py-8 sm:py-12"><div className="section-container"><img src={project.image} alt={`${project.title} interface`} className="max-h-[680px] w-full rounded-[1.5rem] object-cover object-top" /></div></div>}
      <div className="bg-[#fffefa] py-16 sm:py-24">
        <div className="section-container grid gap-12 lg:grid-cols-[.65fr_1.35fr]">
          <aside className="self-start rounded-[1.5rem] bg-[#edf1e8] p-6"><h2 className="font-display text-xl font-semibold text-[#1e2b27]">My contribution</h2><p className="mt-3 leading-7 text-[#52615a]">{project.role}</p><h3 className="mt-7 border-t border-[#d2d9d0] pt-5 text-sm font-semibold text-[#183d35]">Tools and technologies</h3><ul className="mt-3 flex flex-wrap gap-2">{project.tech.map((tech) => <li key={tech} className="rounded-full bg-white px-3 py-1 text-xs text-[#52615a]">{tech}</li>)}</ul>{project.url && <a href={project.url} target="_blank" rel="noopener noreferrer" className="mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#183d35]">View live project <ArrowUpRight size={15} /></a>}</aside>
          <div className="space-y-14">
            <section><p className="mb-3 text-sm font-semibold text-[#a8452a]">The client perspective</p><h2 className="font-display text-3xl font-semibold text-[#1e2b27]">What the system needed to make easier</h2><p className="mt-5 max-w-3xl text-lg leading-8 text-[#52615a]">{project.caseStudy.context}</p><blockquote className="mt-6 border-l-2 border-[#cc5839] pl-5 text-lg leading-8 text-[#183d35]">{project.caseStudy.challenge}</blockquote></section>
            <section><p className="mb-3 text-sm font-semibold text-[#a8452a]">How I approached it</p><h2 className="font-display text-3xl font-semibold text-[#1e2b27]">Decisions shaped by the day-to-day</h2><div className="mt-6 divide-y divide-[#d9ddd7] border-y border-[#d9ddd7]">{project.caseStudy.decisions.map((decision) => <article key={decision.title} className="py-5"><h3 className="font-semibold text-[#183d35]">{decision.title}</h3><p className="mt-2 leading-7 text-[#5a6660]">{decision.description}</p></article>)}</div></section>
            <section><p className="mb-3 text-sm font-semibold text-[#a8452a]">What the solution had to respect</p><h2 className="font-display text-3xl font-semibold text-[#1e2b27]">Constraints built into the work</h2><ul className="mt-6 grid gap-3 sm:grid-cols-2">{project.caseStudy.constraints.map((constraint) => <li key={constraint} className="rounded-2xl bg-[#f5f5ef] p-5 leading-7 text-[#52615a]">{constraint}</li>)}</ul></section>
            <section><p className="mb-3 text-sm font-semibold text-[#a8452a]">What this could mean for your project</p><h2 className="font-display text-3xl font-semibold text-[#1e2b27]">Start with your workflow.</h2><p className="mt-4 max-w-2xl leading-7 text-[#5a6660]">This project is one example of the kind of problem I can help solve. Your proposal would begin with your users, current tools, constraints, and desired outcome.</p><Link to="/contact" className="mt-6 inline-flex min-h-12 items-center gap-2 rounded-full bg-[#183d35] px-6 font-semibold text-white">Discuss a similar need <ArrowUpRight size={16} /></Link></section>
          </div>
        </div>
      </div>
    </>
  )
}

export default ProjectCaseStudyPage
