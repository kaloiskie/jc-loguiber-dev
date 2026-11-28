import assert from 'node:assert/strict'
import test from 'node:test'
import { buildFlow, collectFlows, extractCharts } from './github-flows.mjs'

const REPOSITORY = {
  id: 1,
  name: 'sample-service',
  owner: { login: 'kaloiskie' },
  private: false,
  description: 'Gateway to storage.',
  language: 'TypeScript',
  topics: ['fastify', 'postgres'],
  readme_description: 'Sample architecture overview.',
  selected: true,
}

test('extracts every mermaid graph with its original source', () => {
  const readme = [
    '```mermaid',
    'graph TD',
    '    Gateway[Gateway port 4000] --> Backend[Backend port 4001]',
    '```',
    '```mermaid',
    'flowchart LR',
    '    A[Request] --> B{Read or write}',
    '    B -->|Cached read| C[Redis lane]',
    '```',
  ].join('\n')

  const charts = extractCharts(readme)
  assert.equal(charts.length, 2)
  assert.equal(charts[0].type, 'graph')
  assert.match(charts[0].code, /Gateway\[Gateway port 4000\] --> Backend\[Backend port 4001\]/)
  assert.equal(charts[1].type, 'flowchart')
  assert.match(charts[1].code, /B -->\|Cached read\| C\[Redis lane\]/)
})

test('ignores sequence diagrams and readmes without graphs', () => {
  assert.deepEqual(extractCharts('No chart here.'), [])
  assert.deepEqual(extractCharts([
    '```mermaid',
    'sequenceDiagram',
    '    Browser->>Edge: request',
    '```',
  ].join('\n')), [])
  assert.deepEqual(extractCharts([
    '```mermaid',
    'graph TD',
    '    Only[One node]',
    '```',
  ].join('\n')), [])
})

test('builds one flow entry per repository with all charts intact', () => {
  const readme = [
    '```mermaid',
    'graph LR',
    '    A[Small] --> B[Chart]',
    '```',
    '```mermaid',
    'graph TD',
    '    Visitor[Visitor browser] --> Edge[Edge worker]',
    '    Edge --> Backend[Backend API]',
    '```',
  ].join('\n')

  const flow = buildFlow(REPOSITORY, readme)
  assert.equal(flow.id, 'kaloiskie-sample-service')
  assert.equal(flow.title, 'sample-service')
  assert.equal(flow.charts.length, 2)
  assert.match(flow.charts[1].code, /Visitor\[Visitor browser\] --> Edge\[Edge worker\]/)
})

const CHART = ['```mermaid', 'graph TD', '    A[One] --> B[Two]', '```'].join('\n')

test('never publishes charts from private repositories', async () => {
  const repositories = [
    { ...REPOSITORY, name: 'public-one', readme_available: true },
    { ...REPOSITORY, name: 'secret-one', private: true, readme_available: true },
  ]
  const loaded = []
  const flows = await collectFlows(repositories, async (repository) => {
    loaded.push(repository.name)
    return CHART
  })

  assert.deepEqual(loaded, ['public-one'])
  assert.deepEqual(flows.map(flow => flow.title), ['public-one'])
})

test('drops duplicate charts and lists selected repositories first', async () => {
  const repositories = [
    { ...REPOSITORY, name: 'plain', selected: false, readme_available: true },
    { ...REPOSITORY, name: 'mirror', owner: { login: 'other' }, selected: false, readme_available: true },
    { ...REPOSITORY, name: 'featured', selected: true, readme_available: true },
  ]
  const flows = await collectFlows(repositories, async (repository) => (
    repository.name === 'featured' ? CHART.replace('One', 'Featured') : CHART
  ))

  assert.deepEqual(flows.map(flow => flow.title), ['featured', 'plain'])
})

test('returns null when a repository README has no architecture chart', () => {
  assert.equal(buildFlow(REPOSITORY, '# Sample\n\nPlain prose only.'), null)
})
