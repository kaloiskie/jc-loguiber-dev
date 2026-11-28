import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { SiteLayout } from '@/features/layout'
import { HomePageLayout } from './features/home/HomePageLayout'
import { AboutPage } from '@/pages/AboutPage'
import { ContactPage } from '@/pages/ContactPage'
import { ExperiencePage } from '@/pages/ExperiencePage'
import { ProjectsPage } from '@/pages/ProjectsPage'
import { ServicesPage } from '@/pages/ServicesPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { SmoothScroll } from '@/shared/SmoothScroll'
import { ScrollReveals } from '@/shared/ScrollReveals'

const ProjectCaseStudyPage = lazy(() => import('@/features/projects/ProjectCaseStudyPage'))
const FlowsPage = lazy(() => import('@/pages/FlowsPage').then((module) => ({ default: module.FlowsPage })))
const LiveCVPage = lazy(() => import('@/features/cv').then((module) => ({ default: module.LiveCVPage })))

function App() {
  return (
    <>
      <SmoothScroll />
      <ScrollReveals />
      <Suspense fallback={<div className="route-loading" role="status" aria-live="polite">Loading page...</div>}>
      <Routes>
        <Route path="/cv" element={<LiveCVPage />} />
        <Route element={<SiteLayout />}>
          <Route path="/" element={<HomePageLayout />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/experience" element={<ExperiencePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/projects/:slug" element={<ProjectCaseStudyPage />} />
          <Route path="/flows" element={<FlowsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      </Suspense>
    </>
  )
}

export default App
