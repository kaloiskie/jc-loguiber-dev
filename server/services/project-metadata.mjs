const BASE_URL = 'https://jc-loguiber.site'

const PROJECT_METADATA = new Map([
  ['northman-gaming-dashboard', {
    title: 'Northman Gaming Dashboard - Project Case Study',
    description: 'A production gaming operations platform for ticket verification, multi-role approvals, live sales data, and agent device provisioning.',
    image: '/websites/northmangaming%20operation%20dashboard.png',
    imageWidth: 1349,
    imageHeight: 609,
  }],
  ['hr-dashboard', {
    title: 'HR Dashboard - Project Case Study',
    description: 'A multi-outlet HR platform for attendance, DTR, leave, overtime, payslip monitoring, and auditable approval workflows.',
    image: '/websites/hr.dashboard.png',
    imageWidth: 1350,
    imageHeight: 615,
  }],
  ['suki-rewards', {
    title: 'Suki Rewards - Project Case Study',
    description: 'A bilingual, mobile-first loyalty platform connecting ticket submission, points, leaderboards, and live raffle activity.',
    image: '/websites/sukirewards.png',
    imageWidth: 1360,
    imageHeight: 616,
  }],
  ['toktok-nabunturan-fare', {
    title: 'Toktok Nabunturan Rider Fare - Project Case Study',
    description: 'A mobile-first rider fare and booking concept with Nabunturan route presets, transparent sample pricing, and reusable fare logic.',
    image: '/websites/toktok-nabunturan.png',
    imageWidth: 1440,
    imageHeight: 900,
    imageAlt: 'Toktok Nabunturan live rider fare concept interface',
  }],
])

const PAGE_METADATA = new Map([
  ['/services', {
    title: 'Services - Jhon Carlo Loguiber',
    description: 'Ways I can help: from a focused workflow review to internal tools, automation, integrations, and larger operational software.',
  }],
  ['/about', {
    title: 'About - Jhon Carlo Loguiber',
    description: 'Profile, technical range, education, and recognition for Jhon Carlo Loguiber, an independent developer of operational software.',
  }],
  ['/experience', {
    title: 'Experience - Jhon Carlo Loguiber',
    description: 'Work experience and leadership history across software development, IT supervision, and production operations.',
  }],
  ['/projects', {
    title: 'Projects - Jhon Carlo Loguiber',
    description: 'Selected operational platforms and shipped work, with the role and contribution behind each project.',
  }],
  ['/flows', {
    title: 'System architecture - Jhon Carlo Loguiber',
    description: 'Public project diagrams showing how system components connect and move information.',
  }],
  ['/contact', {
    title: 'Discuss a project - Jhon Carlo Loguiber',
    description: 'Tell me about the workflow, internal tool, integration, or operational system you want to improve.',
  }],
  ['/cv', {
    title: 'CV - Jhon Carlo Loguiber',
    description: 'Resume of Jhon Carlo Loguiber: experience, skills, education, and recognition.',
  }],
])

function escapeAttribute(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function replaceMeta(document, attribute, name, content) {
  const expression = new RegExp(`<meta\\s+${attribute}="${name}"\\s+content="[^"]*"\\s*/?>`, 'i')
  const tag = `<meta ${attribute}="${name}" content="${escapeAttribute(content)}" data-rh="true" />`
  return expression.test(document)
    ? document.replace(expression, tag)
    : document.replace('</head>', `    ${tag}\n  </head>`)
}

function renderPage(document, metadata, pathname, type) {
  const canonicalUrl = `${BASE_URL}${pathname}`
  let rendered = document.replace(
    /<title>[^<]*<\/title>/i,
    `<title data-rh="true">${escapeAttribute(metadata.title)}</title>`,
  )
  rendered = rendered.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${canonicalUrl}" data-rh="true" />`,
  )
  rendered = replaceMeta(rendered, 'name', 'description', metadata.description)
  rendered = replaceMeta(rendered, 'property', 'og:title', metadata.title)
  rendered = replaceMeta(rendered, 'property', 'og:description', metadata.description)
  rendered = replaceMeta(rendered, 'property', 'og:url', canonicalUrl)
  rendered = replaceMeta(rendered, 'property', 'og:type', type)
  rendered = replaceMeta(rendered, 'name', 'twitter:title', metadata.title)
  rendered = replaceMeta(rendered, 'name', 'twitter:description', metadata.description)
  return rendered
}

function normalizePath(pathname) {
  return pathname === '/' ? '/' : pathname.replace(/\/+$/, '')
}

export function isKnownPath(pathname) {
  const normalizedPath = normalizePath(pathname)
  if (normalizedPath === '/' || PAGE_METADATA.has(normalizedPath)) return true
  const projectMatch = /^\/projects\/([a-z0-9-]+)$/.exec(normalizedPath)
  return Boolean(projectMatch && PROJECT_METADATA.has(projectMatch[1]))
}

export function renderDocument(document, pathname) {
  const normalizedPath = normalizePath(pathname)
  const projectMatch = /^\/projects\/([a-z0-9-]+)$/.exec(normalizedPath)

  if (projectMatch) {
    const metadata = PROJECT_METADATA.get(projectMatch[1])
    if (!metadata) return document

    const imageUrl = `${BASE_URL}${metadata.image}`
    let rendered = renderPage(document, metadata, normalizedPath, 'article')
    rendered = replaceMeta(rendered, 'property', 'og:image', imageUrl)
    rendered = replaceMeta(rendered, 'property', 'og:image:secure_url', imageUrl)
    rendered = replaceMeta(rendered, 'property', 'og:image:width', String(metadata.imageWidth))
    rendered = replaceMeta(rendered, 'property', 'og:image:height', String(metadata.imageHeight))
    const imageAlt = metadata.imageAlt ?? `${metadata.title} production interface`
    rendered = replaceMeta(rendered, 'property', 'og:image:alt', imageAlt)
    rendered = replaceMeta(rendered, 'name', 'twitter:image', imageUrl)
    rendered = replaceMeta(rendered, 'name', 'twitter:image:alt', imageAlt)
    return rendered
  }

  const pageMetadata = PAGE_METADATA.get(normalizedPath)
  if (!pageMetadata) return document

  return renderPage(document, pageMetadata, normalizedPath, 'website')
}
