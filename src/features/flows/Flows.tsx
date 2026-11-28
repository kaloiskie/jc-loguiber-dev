import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { fetchFlows } from './flows.data'
import type { ProjectFlow } from './flows.data'
import { MermaidChart } from './MermaidChart'

type LoadStatus = 'loading' | 'error' | 'ready'

function Flows() {
  const [flows, setFlows] = useState<ProjectFlow[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()
    fetchFlows(controller.signal).then((result) => {
      if (controller.signal.aborted) return
      if (result === null) { setStatus('error'); return }
      setFlows(result)
      setStatus('ready')
    })
    return () => controller.abort()
  }, [attempt])

  return (
    <>
      <header className="bg-[#e9ede5] py-16 sm:py-24"><div className="section-container grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end"><div><p className="mb-5 text-sm font-semibold text-[#a8452a]">Behind the work</p><h1 className="max-w-4xl font-display text-5xl font-semibold leading-[1.03] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">How information moves through a system.</h1></div><div><p className="text-lg leading-8 text-[#52615a]">Architecture diagrams published in public project READMEs, shown as a closer look at how parts connect.</p><Link to="/projects" className="mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-[#183d35]">Back to selected work <ArrowUpRight size={16} /></Link></div></div></header>
      <div className="bg-[#fffefa] py-14 sm:py-20"><div className="section-container">
        {status === 'loading' && <p className="py-10 text-[#5a6660]" aria-live="polite">Loading public project diagrams…</p>}
        {status === 'error' && <div role="alert" className="max-w-2xl rounded-2xl bg-[#f7ebe4] p-6"><p className="font-semibold text-[#1e2b27]">Project diagrams are temporarily unavailable.</p><p className="mt-2 text-sm leading-6 text-[#5a6660]">Try again in a moment, or view the project summaries instead.</p><div className="mt-5 flex gap-5"><button type="button" onClick={() => { setStatus('loading'); setAttempt((value) => value + 1) }} className="min-h-11 font-semibold text-[#9c4229] underline underline-offset-4">Retry</button><Link to="/projects" className="inline-flex min-h-11 items-center gap-2 font-semibold text-[#183d35]">Projects <ArrowUpRight size={15} /></Link></div></div>}
        {status === 'ready' && flows.length === 0 && <div className="border-y border-[#d9ddd7] py-10"><h2 className="font-display text-2xl font-semibold text-[#1e2b27]">No public diagrams found.</h2><p className="mt-2 text-[#5a6660]">The architecture view only includes diagrams available in the public project catalog.</p></div>}
        {status === 'ready' && flows.length > 0 && <div className="space-y-10">{flows.map((flow, flowIndex) => <article key={flow.id} id={`flow-${flow.id}`} className="rounded-[1.5rem] border border-[#d9ddd7] bg-white p-5 sm:p-8"><header className="mb-7 max-w-3xl border-b border-[#d9ddd7] pb-6"><p className="text-xs font-semibold uppercase tracking-[.12em] text-[#a8452a]">{flow.charts.length} {flow.charts.length === 1 ? 'diagram' : 'diagrams'} from public README</p><h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2b27]">{flow.title}</h2><p className="mt-2 text-sm text-[#5a6660]">{flow.subtitle}</p><p className="mt-4 leading-7 text-[#52615a]">{flow.description}</p></header><details open={flowIndex < 2} className="group"><summary className="mb-5 flex min-h-11 cursor-pointer list-none items-center gap-2 font-semibold text-[#183d35] [&::-webkit-details-marker]:hidden"><span aria-hidden="true" className="inline-block transition-transform group-open:rotate-90 motion-reduce:transition-none">▸</span><span className="group-open:hidden">Show diagrams</span><span className="hidden group-open:inline">Hide diagrams</span></summary><div className="space-y-6">{flow.charts.map((chart, index) => <MermaidChart key={`${flow.id}-${index}`} code={chart.code} type={chart.type} />)}</div></details></article>)}</div>}
      </div></div>
    </>
  )
}

export { Flows }
