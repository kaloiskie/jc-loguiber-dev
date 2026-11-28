import { ArrowUpRight, Mail } from 'lucide-react'
import { PageMeta } from '@/shared/PageMeta'

function ContactPage() {
  const subject = encodeURIComponent('Project conversation')
  const body = encodeURIComponent('Hi Jhon,\n\nI would like to talk about a project.\n\nWhat we are trying to improve:\n\nHow the process works today:\n\nWhat a useful result would look like:\n\n')
  const email = `mailto:jcarlo.loguiber@gmail.com?subject=${subject}&body=${body}`

  return (
    <>
      <PageMeta title="Discuss a project — Jhon Carlo Loguiber" description="Tell me about the workflow, internal tool, integration, or operational system you want to improve." path="/contact" />
      <div className="bg-[#f5f5ef] py-20 sm:py-28">
        <div className="section-container grid gap-12 lg:grid-cols-[1fr_.75fr] lg:gap-20">
          <div>
            <p className="mb-5 text-sm font-semibold text-[#a8452a]">Start a project conversation</p>
            <h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">Tell me what is getting in the way.</h1>
            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#52615a]">A rough brief is enough to start. Share how the work happens today, what is frustrating, and what you would like to be easier. I can help shape a small first step or a larger proposal.</p>
            <a href={email} className="mt-9 inline-flex min-h-13 items-center gap-3 rounded-full bg-[#183d35] px-6 py-3 font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#28584c]">Write a project brief <Mail size={17} /></a>
            <p className="mt-4 text-sm text-[#5a6660]">This opens your email app with a few prompts. No form data is sent from this site.</p>
            <p className="mt-2 text-sm text-[#5a6660]">No email app? Write to <a href="mailto:jcarlo.loguiber@gmail.com" className="font-semibold text-[#183d35] underline underline-offset-4">jcarlo.loguiber@gmail.com</a>.</p>
            <div className="mt-12 flex flex-wrap gap-6 border-t border-[#d9ddd7] pt-6"><a href="https://github.com/kaloiskie" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#183d35]">GitHub <ArrowUpRight size={15} /></a><a href="https://www.linkedin.com/in/jhon-carlo-loguiber-28070136b/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#183d35]">LinkedIn <ArrowUpRight size={15} /></a></div>
          </div>
          <aside className="self-start rounded-[1.5rem] bg-[#e9ede5] p-7 sm:p-9">
            <h2 className="font-display text-2xl font-semibold text-[#1e2b27]">A few useful details</h2>
            <ul className="mt-6 space-y-5 text-sm leading-6 text-[#52615a]">
              <li><strong className="block text-[#183d35]">The people involved</strong>Who does the work and who needs to approve or use the result?</li>
              <li><strong className="block text-[#183d35]">The current process</strong>What tools, handoffs, or manual steps are part of it today?</li>
              <li><strong className="block text-[#183d35]">The change you want</strong>What would a better day or outcome look like?</li>
              <li><strong className="block text-[#183d35]">Any constraints</strong>Budget range, timing, existing systems, or data requirements you already know.</li>
            </ul>
            <p className="mt-7 border-t border-[#cbd2c8] pt-5 text-sm text-[#5a6660]">I work from the Philippines (UTC+8) and can discuss remote projects.</p>
          </aside>
        </div>
      </div>
    </>
  )
}

export { ContactPage }
