export interface CvExperience {
  role: string
  organization: string
  location: string
  period: string
  highlights: string[]
}

export interface CvEntry {
  title: string
  organization: string
  period: string
  description: string
}

export const cvProfile = {
  name: 'Jhon Carlo L. Loguiber',
  role: 'Full-stack Developer · IT Operations Professional',
  location: 'Tagum City, Philippines',
  email: 'jcarlo.loguiber@gmail.com',
  summary:
    'Full-stack developer and IT operations professional with hands-on experience building web applications and supporting production systems. My work spans technical leadership, incident response, infrastructure support, and end-to-end delivery.',
}

export const cvExperience: CvExperience[] = [
  {
    role: 'IT Supervisor',
    organization: 'Northman Gaming Corporation',
    location: 'Tagum City, Davao del Norte',
    period: 'Mar 2026 — Present',
    highlights: [
      'Lead and supervise a two-person IT team, assigning work, monitoring performance, and providing technical guidance.',
      'Oversee system administration, network management, user support, incident response, escalation, and root-cause analysis.',
      'Plan system improvements, infrastructure upgrades, security measures, documentation, operating procedures, and IT policy compliance.',
    ],
  },
  {
    role: 'IT Staff',
    organization: 'Northman Gaming Corporation',
    location: 'Tagum City, Davao del Norte',
    period: 'Jun 2025 — Mar 2026',
    highlights: [
      'Supported hardware, software, and network troubleshooting; maintained computer systems, servers, Ubuntu Server environments, and local area networks.',
      'Developed and maintained company websites and full-stack applications using Vite, React, Express.js, Node.js, and Python.',
      'Managed PostgreSQL and MySQL databases and supported network configuration, performance monitoring, system upgrades, data management, and IT security.',
    ],
  },
  {
    role: 'IT Intern Practicum',
    organization: 'City Hall of Tagum City',
    location: 'Davao del Norte',
    period: 'Oct 2023 — Jan 2024',
    highlights: [
      'Assisted with maintenance and troubleshooting of computer systems and office networks across city departments.',
      'Supported database management, records digitization, hardware setup, software installation, system updates, and IT projects.',
    ],
  },
]

export const cvEducation = {
  degree: 'BS Information Technology',
  school: 'University of Mindanao — Tagum Branch',
  period: '2021 — 2025',
  details:
    'Coursework included programming, database management, networking, systems analysis, web technologies, software development, and IT infrastructure.',
}

export const cvLeadership: CvEntry[] = [
  {
    title: 'Employee of the Year',
    organization: 'Northman Gaming Corporation',
    period: 'Dec 2026',
    description: 'Recognized for exceptional performance, exemplary dedication, and outstanding contributions throughout the year.',
  },
  {
    title: 'Department Top Performing Employee',
    organization: 'Northman Gaming Corporation',
    period: 'Dec 2025',
    description: 'Recognized for technical competency and contributions to IT department goals.',
  },
  {
    title: 'Editor-in-Chief',
    organization: 'AURIUM Official Collegiate Yearbook',
    period: '2025',
    description: 'Directed editorial and creative production, led a 10-person team, and coordinated with university stakeholders.',
  },
  {
    title: 'Managing Editor',
    organization: 'AURIUM',
    period: '2024 — 2025',
    description: 'Supported editorial workflow, quality control, and coordination between editorial and production teams.',
  },
  {
    title: 'Public Information Officer',
    organization: 'Council of Student Organizations',
    period: '2023 — 2024',
    description: 'Managed communications, announcements, and publication materials.',
  },
  {
    title: 'President',
    organization: 'Computer Debuggers Society',
    period: '2023 — 2024',
    description: 'Led technology, programming, and student-development activities, including training, workshops, and events.',
  },
]

export const cvSkills = [
  {
    title: 'Development',
    items: 'JavaScript, TypeScript, Python, VB.NET, React, React Native, Next.js, Vite',
  },
  {
    title: 'Backend & mobile',
    items: 'Node.js, Express.js, Fastify, Socket.IO, Telegram bots, Android development, Android MDM (Device Owner)',
  },
  {
    title: 'Data & integration',
    items: 'PostgreSQL, PgBouncer, MySQL, SQLite, REST APIs, JSON, webhooks, Ollama',
  },
  {
    title: 'Infrastructure & support',
    items: 'Ubuntu Server, PM2, local area networks, user support, incident response, Git, GitHub',
  },
  {
    title: 'Design & productivity',
    items: 'Adobe Photoshop, Canva, Adobe Premiere Pro, Adobe After Effects, Adobe Acrobat, Microsoft Office',
  },
]
