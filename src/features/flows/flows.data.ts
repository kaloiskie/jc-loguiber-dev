export interface FlowChart {
  type: string
  code: string
}

export interface ProjectFlow {
  id: string
  title: string
  subtitle: string
  description: string
  charts: FlowChart[]
}

export async function fetchFlows(signal?: AbortSignal): Promise<ProjectFlow[] | null> {
  try {
    const response = await fetch('/api/github/flows', {
      headers: { Accept: 'application/json' },
      signal,
    })
    if (!response.ok) return null

    const payload: unknown = await response.json()
    if (!isFlowPayload(payload)) return null
    return payload.flows
  } catch {
    return null
  }
}

function isFlowPayload(value: unknown): value is { flows: ProjectFlow[] } {
  if (typeof value !== 'object' || value === null || !('flows' in value)) return false
  if (!Array.isArray(value.flows)) return false

  return value.flows.every((flow: unknown) => {
    if (typeof flow !== 'object' || flow === null) return false
    if (!('id' in flow) || typeof flow.id !== 'string') return false
    if (!('title' in flow) || typeof flow.title !== 'string') return false
    if (!('charts' in flow) || !Array.isArray(flow.charts)) return false

    return flow.charts.every((chart: unknown) => (
      typeof chart === 'object'
      && chart !== null
      && 'type' in chart
      && typeof chart.type === 'string'
      && 'code' in chart
      && typeof chart.code === 'string'
      && chart.code.trim().length > 0
    ))
  })
}
