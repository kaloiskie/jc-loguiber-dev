import { useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import {
  NavigationMenu,
  NavigationMenuItem,
  NavigationMenuList,
} from '@/components/ui/navigation-menu'
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover'
import { cn } from '@/lib/utils'
import { navItems } from '@/shared/navigation'

function SiteNavigation() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      aria-label="Primary navigation"
      className={cn(
        'sticky top-0 z-50 border-b transition-colors duration-200',
        scrolled ? 'border-[#d9ddd7] bg-[#f5f5ef]/95 backdrop-blur-md' : 'border-transparent bg-[#f5f5ef]',
      )}
    >
      <div className="section-container flex h-16 items-center justify-between">
        <Link
          to="/"
          className="flex items-center gap-3 text-left"
          aria-label="Jhon Carlo Loguiber, home"
          onClick={() => setMobileMenuOpen(false)}
        >
          <span className="flex size-9 items-center justify-center rounded-full bg-[#183d35] font-display text-sm font-semibold text-white">JL</span>
          <span className="font-display text-sm font-semibold text-[#1e2b27]">Jhon Carlo Loguiber<span className="ml-2 hidden font-sans font-normal text-[#5a6660] sm:inline">· Independent developer</span></span>
        </Link>

        <div className="flex items-center gap-3">
          <NavigationMenu className="max-lg:hidden">
            <NavigationMenuList className="gap-1">
              {navItems.map((item) => (
                <NavigationMenuItem key={item.to}>
            <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) =>
                      cn(
                        'px-3 py-2 text-sm transition-colors',
                        isActive
                          ? 'text-[#183d35] underline decoration-[#cc5839] decoration-2 underline-offset-8'
                          : 'text-[#5a6660] hover:text-[#183d35]',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          <Button asChild size="sm" className="rounded-full bg-[#183d35] px-5 text-white hover:bg-[#28584c] max-md:hidden">
            <Link to="/contact">Discuss a project <ArrowUpRight size={15} /></Link>
          </Button>

          <Popover open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
            <PopoverTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="size-10 rounded-full text-[#183d35] lg:hidden"
                aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              >
                {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </Button>
            </PopoverTrigger>
            <PopoverContent align="end" className="w-64 rounded-2xl border-[#d9ddd7] bg-[#fffefa] p-2 lg:hidden">
              <div className="flex flex-col">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) =>
                      cn(
                        'w-full px-3 py-2.5 text-left text-sm transition-colors',
                        isActive ? 'bg-[#edf1e8] text-[#183d35]' : 'text-[#5a6660] hover:text-[#183d35]',
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
              </div>
              <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="mt-2 rounded-xl bg-[#183d35] px-3 py-3 text-center text-sm font-medium text-white">Discuss a project <ArrowUpRight className="ml-1 inline" size={15} /></Link>
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </nav>
  )
}

export { SiteNavigation }
