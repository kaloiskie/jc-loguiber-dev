import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { PageMeta } from '@/shared/PageMeta'

function NotFoundPage() {
  return (
    <>
      <PageMeta title="Page not found — Jhon Carlo Loguiber" description="This page does not exist." path="/" />
      <Helmet>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="bg-[#f5f5ef] py-24 sm:py-32">
        <div className="section-container">
          <p className="mb-5 text-sm font-semibold text-[#a8452a]">Error 404</p>
          <h1 className="max-w-3xl font-display text-5xl font-semibold leading-[1.02] tracking-[-.05em] text-[#1e2b27] sm:text-7xl">That page does not exist.</h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-[#52615a]">The link may be old or mistyped. These pages are a good place to start.</p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Link to="/" className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#183d35] px-6 font-semibold text-white transition hover:bg-[#28584c]">Go to the home page <ArrowUpRight size={16} /></Link>
            <Link to="/projects" className="inline-flex min-h-12 items-center gap-2 rounded-full border border-[#cbd2c8] px-6 font-semibold text-[#183d35] transition hover:bg-[#e9ede5]">See selected work</Link>
          </div>
        </div>
      </div>
    </>
  )
}

export { NotFoundPage }
