import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '@/shared/PageMeta'

const engagements = [
  { size: 'A small, focused start', title: 'Find the useful next step.', description: 'For a team with one frustrating process, an aging tool, or an unclear technical decision.', scope: ['Map the current workflow and its failure points', 'Review the existing code or system where relevant', 'Deliver a prioritized recommendation and a scoped next step'], proof: 'Grounded in production operations, incident response, and systems maintenance.' },
  { size: 'A contained build', title: 'Make one part of the operation easier.', description: 'For a specific need that can be delivered as a clear, standalone improvement.', scope: ['Internal dashboard or reporting view', 'API integration, scheduled report, or workflow automation', 'A queue-backed process that should not block the user'], proof: 'Informed by delivered dashboards, reporting bots, async queues, and system integrations.' },
  { size: 'A team-wide tool', title: 'Give a department one dependable workspace.', description: 'For teams outgrowing spreadsheets, message threads, and disconnected approval steps.', scope: ['Role-aware internal application', 'Requests, approvals, status, and audit history', 'Data model and APIs designed around the actual handoffs'], proof: 'Shaped by employee workflows and multi-role operational systems.' },
  { size: 'A larger operational platform', title: 'Connect the system behind the service.', description: 'For a growing operation that needs several workflows, services, and data sources to work together.', scope: ['Plan the system in phases with explicit boundaries', 'Connect frontend, backend, databases, jobs, and live events', 'Roll out incrementally with operational handover'], proof: 'Built from experience with real-time platforms, role-based access, databases, workers, and production support.' },
]

function ServicesPage() {
  return (
    <>
      <PageMeta title="Services — Jhon Carlo Loguiber" description="Ways I can help: from a focused workflow review to internal tools, automation, integrations, and larger operational software." path="/services" />
      <header className="bg-[#e9ede5] py-20 sm:py-28">
        <div className="section-container grid gap-8 lg:grid-cols-[1.1fr_.9fr] lg:items-end">
          <div>
            <p className="mb-5 text-sm font-semibold text-[#a8452a]">Ways I can help</p>
            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">Start with the size of the problem.</h1>
          </div>
          <p className="max-w-xl text-lg leading-8 text-[#52615a]">You do not need a full platform proposal to start. I can help clarify one workflow, build a contained improvement, or plan a larger system in stages.</p>
        </div>
      </header>

      <div className="bg-[#fffefa] py-16 sm:py-24">
        <div className="section-container">
          <div className="divide-y divide-[#d9ddd7] border-y border-[#d9ddd7]">
            {engagements.map((item, index) => (
              <article key={item.title} className="grid gap-6 py-9 lg:grid-cols-[.7fr_1fr_1fr] lg:gap-12 lg:py-12">
                <div><span className="text-sm font-semibold text-[#a8452a]">{item.size}</span><p className="mt-3 font-mono text-xs text-[#5a6660]">ENGAGEMENT 0{index + 1}</p></div>
                <div><h2 className="font-display text-2xl font-semibold text-[#1e2b27] sm:text-3xl">{item.title}</h2><p className="mt-3 leading-7 text-[#5a6660]">{item.description}</p></div>
                <div><ul className="space-y-3 text-sm leading-6 text-[#52615a]">{item.scope.map((line) => <li key={line} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#cc5839]" />{line}</li>)}</ul><p className="mt-5 border-t border-[#e5e7e1] pt-4 text-sm leading-6 text-[#5a6660]">{item.proof}</p></div>
              </article>
            ))}
          </div>
        </div>
      </div>

      <section className="bg-[#f5f5ef] py-16 sm:py-24">
        <div className="section-container grid gap-10 lg:grid-cols-[.8fr_1.2fr]">
          <div><p className="mb-4 text-sm font-semibold text-[#a8452a]">What a proposal includes</p><h2 className="font-display text-4xl font-semibold leading-tight tracking-[-.04em] text-[#1e2b27]">A clear decision before a big commitment.</h2></div>
          <div className="grid gap-0 sm:grid-cols-2 sm:border-l sm:border-t sm:border-[#d9ddd7]">
            {['What is included and what is not', 'Milestones, dependencies, and review points', 'Assumptions and client-side responsibilities', 'Handover, documentation, and support options'].map((line) => <div key={line} className="border-t border-[#d9ddd7] py-5 text-[#52615a] sm:border-l sm:px-6">{line}</div>)}
          </div>
        </div>
      </section>

      <section className="bg-[#183d35] py-16 text-white sm:py-20">
        <div className="section-container flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-end">
          <div className="max-w-3xl"><h2 className="font-display text-4xl font-semibold leading-tight tracking-[-.04em] sm:text-5xl">Not sure what the project is yet?</h2><p className="mt-4 leading-7 text-white/75">Describe the current process and the part you want to improve. I’ll help turn that into a sensible scope before proposing a build.</p></div>
          <Link to="/contact" className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full bg-[#fffefa] px-6 font-semibold text-[#183d35]">Talk through the problem <ArrowUpRight size={16} /></Link>
        </div>
      </section>
    </>
  )
}

export { ServicesPage }
