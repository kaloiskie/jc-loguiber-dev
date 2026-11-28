import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '@/features/hero'
import { PageMeta } from '@/shared/PageMeta'
import { projects } from '@/features/projects/projects.data'

const offers = [
  { title: 'A workflow that keeps breaking', body: 'I trace the handoffs, find where work gets stuck, then build a focused tool or automation around the real process.', fit: 'A clear first project' },
  { title: 'Tools that do not work together', body: 'I connect APIs, databases, background jobs, and live updates so information moves reliably between the systems you already use.', fit: 'Integration and automation' },
  { title: 'An operation ready for its own platform', body: 'I shape dashboards, role-based workflows, and the backend services that help teams run a growing operation in one place.', fit: 'A staged system build' },
]

function HomePageLayout() {
  const featured = projects.filter((project) => project.featured).slice(0, 3)

  return (
    <>
      <PageMeta title="Jhon Carlo Loguiber — Software for better-running operations" description="I build operational software, internal tools, integrations, and automation for teams that need their systems to work together." path="/" type="profile" />
      <Hero />

      <section className="bg-[#fffefa] py-20 sm:py-28">
        <div className="section-container">
          <div className="grid gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
            <div>
              <p className="mb-4 text-sm font-semibold text-[#a8452a]">Start with the problem</p>
              <h2 className="max-w-md font-display text-4xl font-semibold leading-tight tracking-[-.04em] text-[#1e2b27] sm:text-5xl">What would run better if the right system existed?</h2>
            </div>
            <div className="divide-y divide-[#d9ddd7] border-y border-[#d9ddd7]">
              {offers.map((offer, index) => (
                <article key={offer.title} className="grid gap-3 py-6 sm:grid-cols-[3rem_1fr_auto] sm:items-start sm:gap-5">
                  <span className="font-mono text-sm text-[#a8452a]">0{index + 1}</span>
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#1e2b27]">{offer.title}</h3>
                    <p className="mt-2 max-w-2xl leading-7 text-[#5a6660]">{offer.body}</p>
                  </div>
                  <span className="text-sm text-[#5a6660] sm:pt-1">{offer.fit}</span>
                </article>
              ))}
              <Link to="/services" className="inline-flex min-h-14 items-center gap-2 font-semibold text-[#183d35] hover:text-[#a8452a]">Explore ways to work together <ArrowUpRight size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#e9ede5] py-20 sm:py-28">
        <div className="section-container">
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <div className="max-w-2xl">
              <p className="mb-4 text-sm font-semibold text-[#a8452a]">Selected work</p>
              <h2 className="font-display text-4xl font-semibold tracking-[-.04em] text-[#1e2b27] sm:text-5xl">Built where software meets the day-to-day.</h2>
            </div>
            <Link to="/projects" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#183d35]">All projects <ArrowUpRight size={16} /></Link>
          </div>
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featured.map((project) => (
              <Link to={project.slug ? `/projects/${project.slug}` : '/projects'} key={project.title} className="group flex flex-col overflow-hidden rounded-[1.5rem] bg-[#fffefa] transition hover:-translate-y-1">
                {project.image && <img src={project.image} alt={`${project.title} interface`} loading="lazy" className="aspect-[1.55] w-full object-cover object-top" />}
                <div className="flex flex-1 flex-col p-6">
                  <span className="text-xs font-semibold uppercase tracking-[.12em] text-[#a8452a]">{project.status} · {project.role}</span>
                  <h3 className="mt-3 font-display text-2xl font-semibold text-[#1e2b27]">{project.title}</h3>
                  <p className="mt-3 flex-1 leading-7 text-[#5a6660]">{project.result ?? project.description}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-[#183d35]">View the work <ArrowUpRight size={15} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#183d35] py-20 text-white sm:py-24">
        <div className="section-container grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold text-[#f2a186]">A practical first step</p>
            <h2 className="font-display text-4xl font-semibold leading-tight tracking-[-.04em] sm:text-6xl">Bring me the messy workflow. I’ll help shape a useful next step.</h2>
            <p className="mt-5 max-w-2xl leading-7 text-white/75">Tell me what people do today, where it slows down, and what a better result would look like. I’ll respond with questions and a clear way to scope the work.</p>
          </div>
          <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#fffefa] px-6 font-semibold text-[#183d35] transition hover:-translate-y-0.5">Start a conversation <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}

export { HomePageLayout }
