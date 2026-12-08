import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { PageMeta } from '@/shared/PageMeta'
import { skillCategories } from '@/features/skills/skills.data'
import { education } from '@/features/education/education.data'
import { awards } from '@/features/awards/awards.data'

function AboutPage() {
  return (
    <>
      <PageMeta title="About — Jhon Carlo Loguiber" description="Meet Jhon Carlo Loguiber: a software developer with hands-on experience building and supporting operational systems." path="/about" type="profile" />
      <header className="bg-[#f5f5ef] py-20 sm:py-28">
        <div className="section-container grid items-center gap-10 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <img src="/portrait-client.jpg" alt="Jhon Carlo L. Loguiber" width="960" height="960" className="mx-auto aspect-square w-full max-w-sm rounded-[2rem] bg-[#e0e3da] object-cover" />
          <div><p className="mb-5 text-sm font-semibold text-[#a8452a]">About me</p><h1 className="font-display text-5xl font-semibold leading-[1.03] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">I work across the software and the operation around it.</h1><div className="mt-7 max-w-2xl space-y-5 text-lg leading-8 text-[#52615a]"><p>I’m Jhon Carlo Loguiber, a full-stack developer and IT operations professional in the Philippines. I build web applications, backend services, automations, and the day-to-day systems that keep them useful.</p><p>My work has grown from developing products to supervising a small IT team and supporting live operations. That means I think about permissions, unreliable networks, handovers, and what happens after launch alongside the interface and code.</p></div><div className="mt-8 flex flex-wrap gap-x-6 gap-y-3"><Link to="/projects" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#183d35]">See what I’ve worked on <ArrowUpRight size={16} /></Link><Link to="/cv" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#183d35]">View my CV <ArrowUpRight size={16} /></Link></div></div>
        </div>
      </header>
      <section className="bg-[#fffefa] py-16 sm:py-24"><div className="section-container grid gap-8 lg:grid-cols-[.7fr_1.3fr]"><h2 className="font-display text-3xl font-semibold tracking-[-.035em] text-[#1e2b27] sm:text-4xl">Tools I use to solve the problem in front of me.</h2><div className="grid gap-8 sm:grid-cols-2">{skillCategories.slice(0, 6).map((group) => <div key={group.title} className="border-t border-[#d9ddd7] pt-4"><h3 className="font-semibold text-[#183d35]">{group.title}</h3><p className="mt-3 leading-7 text-[#5a6660]">{group.items.join(' · ')}</p></div>)}</div></div></section>
      <section className="bg-[#e9ede5] py-16 sm:py-20"><div className="section-container grid gap-10 sm:grid-cols-2"><div><p className="mb-3 text-sm font-semibold text-[#a8452a]">Education</p>{education.map((item) => <div key={item.degree} className="border-t border-[#cbd2c8] pt-4"><h2 className="font-display text-2xl font-semibold text-[#1e2b27]">{item.degree}</h2><p className="mt-2 text-[#52615a]">{item.school}</p><p className="mt-1 text-sm text-[#5a6660]">{item.period}</p></div>)}</div><div><p className="mb-3 text-sm font-semibold text-[#a8452a]">Recognition</p>{awards.map((award) => <div key={award.title} className="border-t border-[#cbd2c8] pt-4 [&+&]:mt-6"><h2 className="font-display text-2xl font-semibold text-[#1e2b27]">{award.title}</h2><p className="mt-2 text-[#52615a]">{award.organization} · {award.date}</p><p className="mt-3 leading-7 text-[#5a6660]">{award.description}</p></div>)}</div></div></section>
    </>
  )
}

export { AboutPage }
