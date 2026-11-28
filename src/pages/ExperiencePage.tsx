import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '@/shared/PageMeta'
import { experiences } from '@/features/experience/experience.data'

const steps = [
  ['Understand the work', 'I learn how the process works today, who depends on it, and where the friction appears.'],
  ['Agree on a useful scope', 'I shape the requirements, assumptions, milestones, and what a successful handover needs to include.'],
  ['Build in visible steps', 'I deliver a small working slice early, gather feedback, and expand it against the agreed needs.'],
  ['Prepare it for real use', 'I plan permissions, failure states, documentation, rollout, and a support path appropriate to the system.'],
]

function ExperiencePage() {
  return (
    <>
      <PageMeta title="How I work — Jhon Carlo Loguiber" description="A practical delivery approach built from experience developing products and supporting live operations." path="/experience" />
      <header className="bg-[#e9ede5] py-20 sm:py-28"><div className="section-container grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><p className="mb-5 text-sm font-semibold text-[#a8452a]">A practical way to deliver</p><h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.03] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">Good software has to fit the work around it.</h1></div><p className="max-w-xl text-lg leading-8 text-[#52615a]">I bring development and operations into the same conversation, so the proposed system reflects the people, data, and support needs around it.</p></div></header>
      <section className="bg-[#fffefa] py-16 sm:py-24"><div className="section-container"><div className="grid gap-0 lg:grid-cols-2 lg:border-l lg:border-t lg:border-[#d9ddd7]">{steps.map(([title, description], index) => <article key={title} className="border-t border-[#d9ddd7] py-7 sm:py-9 lg:border-l lg:px-8"><span className="font-mono text-sm text-[#a8452a]">0{index + 1}</span><h2 className="mt-3 font-display text-2xl font-semibold text-[#1e2b27] sm:text-3xl">{title}</h2><p className="mt-3 max-w-xl leading-7 text-[#5a6660]">{description}</p></article>)}</div></div></section>
      <section className="bg-[#f5f5ef] py-16 sm:py-24"><div className="section-container grid gap-10 lg:grid-cols-[.7fr_1.3fr]"><div><p className="mb-4 text-sm font-semibold text-[#a8452a]">Experience behind the approach</p><h2 className="font-display text-4xl font-semibold tracking-[-.04em] text-[#1e2b27]">Built through hands-on responsibility.</h2></div><div className="divide-y divide-[#d9ddd7] border-y border-[#d9ddd7]">{experiences.map((item) => <article key={`${item.role}-${item.period}`} className="py-6"><div className="flex flex-wrap justify-between gap-3"><div><h3 className="font-display text-xl font-semibold text-[#1e2b27]">{item.role}</h3><p className="mt-1 text-[#52615a]">{item.company}</p></div><span className="text-sm text-[#5a6660]">{item.period}</span></div><ul className="mt-4 space-y-2 text-sm leading-6 text-[#5a6660]">{item.highlights.map((line) => <li key={line} className="flex gap-3"><span className="mt-2 size-1.5 shrink-0 rounded-full bg-[#cc5839]" />{line}</li>)}</ul></article>)}</div></div></section>
      <section className="bg-[#183d35] py-14 text-white"><div className="section-container flex flex-col justify-between gap-5 sm:flex-row sm:items-center"><p className="max-w-2xl text-lg leading-7">The first proposal should make the scope clearer—not make you commit to a large build.</p><Link to="/services" className="inline-flex min-h-11 items-center gap-2 font-semibold">See engagement options <ArrowUpRight size={16} /></Link></div></section>
    </>
  )
}

export { ExperiencePage }
