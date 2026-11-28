import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { SiteNavigation } from '@/features/navigation'
import { SiteFooter } from './SiteFooter'

function SiteLayout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView()
        return
      }
    }

    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <div className="min-h-screen bg-[#f5f5ef] text-[#1e2b27]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-[#183d35] focus:px-5 focus:py-3 focus:text-white"
      >
        Skip to content
      </a>
      <SiteNavigation />
      <main id="main-content" tabIndex={-1}>
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

export { SiteLayout }
