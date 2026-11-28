import { getRepositories, getRepositoryReadmePreview } from './github-repositories.mjs'

const CACHE_TTL_MS = 15 * 60 * 1000
const README_CONCURRENCY = 6

const MERMAID_BLOCK = /(?:```|~~~)mermaid[^\n]*\n([\s\S]*?)(?:```|~~~)/gi
const GRAPH_START = /^(?:graph|flowchart)\b/i
const ARROW = /\s*(?:-{2,}>|<-->|-{2,}|-\.->|-\.-|={2,}>|={2,}|--[xo])\s*(?:\|([^|]*)\|\s*)?/g
const SKIP_LINE = /^(?:subgraph|end|direction|classDef|class|style|linkStyle|click|accTitle|accDescr|title)\b/i

let cache = null
let refreshPromise = null

function cleanLabel(value) {
  return value
    .replace(/<br\s*\/?>/gi, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/<[^>]+>/g, '')
    .replace(/[*_`~]{1,3}/g, '')
    .replace(/^["']+|["']+$/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function parseNodeExpression(expression) {
  const text = expression.trim().replace(/:::.*$/, '').trim()
  const match = text.match(/^([A-Za-z0-9_][A-Za-z0-9_.-]*)\s*([\s\S]*)$/)
  if (!match) return null

  const id = match[1]
  const rest = match[2].trim()
  const decorator = rest.match(/^[\[({>]+([\s\S]*?)[\])}]+$/)
  const label = cleanLabel(decorator ? decorator[1] : rest)
  return { id, label: label || id }
}

function splitNodeExpressions(line) {
  const parts = []
  let lastIndex = 0
  let match

  ARROW.lastIndex = 0
  while ((match = ARROW.exec(line)) !== null) {
    parts.push(line.slice(lastIndex, match.index))
    lastIndex = ARROW.lastIndex
  }
  parts.push(line.slice(lastIndex))

  return parts.map(part => part.trim()).filter(Boolean)
}

function parseChartBody(body) {
  const lines = body.split('\n')
  const start = lines.find(line => line.trim() !== '')
  if (!start || !GRAPH_START.test(start.trim())) return null

  const type = start.trim().split(/\s+/)[0].toLowerCase()
  const nodes = new Set()

  for (const rawLine of lines.slice(1)) {
    const line = rawLine.replace(/%%.*$/, '').replace(/;+\s*$/, '').trim()
    if (!line || SKIP_LINE.test(line)) continue

    const parsed = splitNodeExpressions(line).map(parseNodeExpression)
    if (parsed.some(node => node === null)) continue
    for (const node of parsed) nodes.add(node.id)
  }

  if (nodes.size < 2) return null

  return { type, code: body.trim() }
}

export function extractCharts(markdown) {
  const charts = []
  for (const match of markdown.matchAll(MERMAID_BLOCK)) {
    const chart = parseChartBody(match[1])
    if (chart) charts.push(chart)
  }
  return charts
}

export function buildFlow(repository, markdown) {
  const charts = extractCharts(markdown)
  if (charts.length === 0) return null

  return {
    id: `${repository.owner.login}/${repository.name}`.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: repository.name,
    subtitle: `${repository.owner.login}/${repository.name} README charts`,
    description: repository.readme_description
      ?? repository.description
      ?? `Mermaid charts extracted from the ${repository.owner.login}/${repository.name} README.`,
    selected: Boolean(repository.selected),
    charts,
  }
}

async function mapWithConcurrency(items, limit, mapper) {
  const results = new Array(items.length)
  let nextIndex = 0

  async function worker() {
    while (nextIndex < items.length) {
      const index = nextIndex
      nextIndex += 1
      results[index] = await mapper(items[index])
    }
  }

  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, worker))
  return results
}

export async function collectFlows(repositories, loadReadme) {
  const candidates = repositories.filter(repository => repository.readme_available && !repository.private)

  const flows = await mapWithConcurrency(candidates, README_CONCURRENCY, async (repository) => {
    try {
      const markdown = await loadReadme(repository)
      return markdown ? buildFlow(repository, markdown) : null
    } catch (error) {
      console.warn(
        `README chart extraction failed for ${repository.owner.login}/${repository.name}:`,
        error instanceof Error ? error.message : 'unknown error',
      )
      return null
    }
  })

  const seen = new Set()
  return flows
    .filter(Boolean)
    .sort((first, second) => Number(second.selected) - Number(first.selected))
    .filter((flow) => {
      const signature = JSON.stringify(flow.charts)
      if (seen.has(signature)) return false
      seen.add(signature)
      return true
    })
}

async function refreshFlows() {
  const repositories = await getRepositories()
  return collectFlows(repositories, async (repository) => {
    const preview = await getRepositoryReadmePreview(repository.owner.login, repository.name)
    return preview?.markdown
  })
}

export async function getRepositoryFlows() {
  if (cache && Date.now() - cache.createdAt < CACHE_TTL_MS) return cache.flows
  if (!refreshPromise) {
    refreshPromise = refreshFlows().then(
      (flows) => {
        cache = { createdAt: Date.now(), flows }
        return flows
      },
      (error) => {
        if (!cache) throw error
        cache.createdAt = Date.now()
        return cache.flows
      },
    ).finally(() => {
      refreshPromise = null
    })
  }

  return refreshPromise
}
