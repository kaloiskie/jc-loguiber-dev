import express from 'express'
import { readFileSync } from 'node:fs'
import { dirname, join, sep } from 'node:path'
import { fileURLToPath } from 'node:url'
import { githubRouter } from './api/github.mjs'
import { getRepositoryFlows } from './services/github-flows.mjs'
import { isKnownPath, renderDocument } from './services/project-metadata.mjs'

const app = express()
const port = Number.parseInt(process.env.PORT ?? '3002', 10)
const host = process.env.HOST ?? '0.0.0.0'
const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..')
const distPath = join(projectRoot, 'dist')
const indexDocument = readFileSync(join(distPath, 'index.html'), 'utf8')

if (!Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error('PORT must be a valid TCP port')
}

app.disable('x-powered-by')
app.use((_request, response, next) => {
  response.set({
    'X-Content-Type-Options': 'nosniff',
    'X-Frame-Options': 'DENY',
    'Referrer-Policy': 'strict-origin-when-cross-origin',
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  })
  next()
})

app.use('/api/github', githubRouter)
app.use(express.static(distPath, {
  index: false,
  maxAge: '1h',
  setHeaders(response, filePath) {
    if (filePath.endsWith('.html')) response.setHeader('Cache-Control', 'no-cache')
    else if (filePath.includes(`${sep}assets${sep}`)) response.setHeader('Cache-Control', 'public, max-age=31536000, immutable')
  },
}))

app.use((request, response) => {
  if (request.path.startsWith('/api/')) {
    response.status(404).json({ error: 'API route not found' })
    return
  }

  if (request.method !== 'GET' && request.method !== 'HEAD') {
    response.sendStatus(405)
    return
  }

  response.set('Cache-Control', 'no-cache')
  if (!isKnownPath(request.path)) {
    response.status(404).type('html').send(indexDocument.replace('</head>', '    <meta name="robots" content="noindex" />\n  </head>'))
    return
  }

  response.type('html').send(renderDocument(indexDocument, request.path))
})

app.listen(port, host, () => {
  console.log(`Portfolio server listening on ${host}:${port}`)
  getRepositoryFlows().catch(() => {})
})
