import { useEffect, useState } from 'react'
import { useInView } from 'react-intersection-observer'

type MermaidApi = typeof import('mermaid')['default']

let mermaidPromise: Promise<MermaidApi> | null = null
let renderQueue: Promise<unknown> = Promise.resolve()
let diagramSequence = 0

function loadMermaid(): Promise<MermaidApi> {
  mermaidPromise ??= import('mermaid').then(({ default: mermaid }) => {
    mermaid.initialize({
      startOnLoad: false,
      securityLevel: 'strict',
      suppressErrorRendering: true,
      theme: 'base',
      fontFamily: "'JetBrains Mono', ui-monospace, monospace",
      themeVariables: {
        background: '#f5f5ef',
        mainBkg: '#e9ede5',
        primaryColor: '#e9ede5',
        primaryTextColor: '#1e2b27',
        primaryBorderColor: '#183d35',
        lineColor: '#52615a',
        secondaryColor: '#f7ebe4',
        tertiaryColor: '#fffefa',
        textColor: '#1e2b27',
        edgeLabelBackground: '#f5f5ef',
        clusterBkg: '#fffefa',
        clusterBorder: '#cbd2c8',
        titleColor: '#1e2b27',
        nodeBorder: '#183d35',
      },
      flowchart: { useMaxWidth: false, htmlLabels: true, curve: 'basis' },
    })
    return mermaid
  })
  return mermaidPromise
}

function scheduleRender(code: string) {
  const task = renderQueue.then(async () => {
    const mermaid = await loadMermaid()
    diagramSequence += 1
    return mermaid.render(`flow-chart-${diagramSequence}`, code)
  })
  renderQueue = task.catch(() => undefined)
  return task
}

const TYPE_LABELS: Record<string, string> = {
  graph: 'Architecture graph',
  flowchart: 'Flow chart',
}

function MermaidChart({ code, type }: { code: string; type: string }) {
  const [containerRef, inView] = useInView({ triggerOnce: true, rootMargin: '400px 0px' })
  const [svg, setSvg] = useState('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    if (!inView) return undefined
    let cancelled = false

    scheduleRender(code).then(
      (result) => {
        if (!cancelled) setSvg(result.svg)
      },
      () => {
        if (!cancelled) setFailed(true)
      },
    )

    return () => {
      cancelled = true
    }
  }, [inView, code])

  return (
    <figure ref={containerRef} className="rounded-2xl border border-[#d9ddd7] bg-[#f5f5ef] p-4 sm:p-6">
      <figcaption className="mb-4 font-mono text-xs uppercase tracking-wider text-[#a8452a]">
        {TYPE_LABELS[type] ?? 'README chart'}
      </figcaption>

      {failed ? (
        <pre className="overflow-x-auto font-mono text-xs leading-relaxed whitespace-pre text-[#52615a]">
          {code}
        </pre>
      ) : svg ? (
        <>
          <div
            role="region"
            tabIndex={0}
            aria-label={`${TYPE_LABELS[type] ?? 'README chart'}, scrollable`}
            className="overflow-x-auto rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#183d35] [&_svg]:mx-auto [&_svg]:h-auto"
            dangerouslySetInnerHTML={{ __html: svg }}
          />
          <p className="mt-3 text-xs text-[#5a6660]">Scroll sideways if the diagram is wider than the screen.</p>
        </>
      ) : inView ? (
        <div className="flex min-h-32 items-center gap-3 text-sm text-[#5a6660]" role="status">
          <span className="size-2 rounded-full bg-[#cc5839] motion-safe:animate-pulse" aria-hidden="true" />
          Rendering diagram…
        </div>
      ) : (
        <div className="min-h-32" aria-hidden="true" />
      )}
    </figure>
  )
}

export { MermaidChart }
