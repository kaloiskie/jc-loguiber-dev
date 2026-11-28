import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#f5f5ef] pb-16 pt-12 sm:pb-24 sm:pt-20 lg:pb-28 lg:pt-24">
      <div className="section-container grid min-h-[min(70vh,44rem)] items-center gap-12 lg:grid-cols-[1.16fr_.84fr] lg:gap-16">
        <div className="max-w-3xl" data-enter>
          <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d9ddd7] bg-[#fffefa] px-4 py-2 text-sm text-[#52615a]">
            <span className="size-2 rounded-full bg-[#cc5839]" />
            Independent software developer · Philippines · UTC+8
          </p>
          <h1 className="max-w-3xl font-display text-[clamp(3.3rem,8vw,7.1rem)] font-semibold leading-[.96] tracking-[-.055em] text-[#1e2b27]">
            Make everyday work run <span className="text-[#cc5839]">better.</span>
          </h1>
          <p className="mt-8 max-w-[42rem] text-lg leading-8 text-[#52615a] sm:text-xl">
            I build the software behind everyday operations: internal tools, connected systems, and automation for teams whose current tools make work harder than it needs to be.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link to="/contact" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-[#183d35] px-6 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#28584c]">
              Tell me what needs to work <ArrowUpRight size={16} />
            </Link>
            <Link to="/projects" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-[#bdc7c0] px-6 text-sm font-semibold text-[#183d35] transition hover:-translate-y-0.5 hover:bg-white">
              See selected work
            </Link>
          </div>
          <div className="mt-14 flex items-center gap-4 border-t border-[#d9ddd7] pt-5 text-sm text-[#5a6660]">
            <ArrowDownRight size={18} className="text-[#a8452a]" />
            <span>From one stubborn workflow to a complete operational platform</span>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[31rem] lg:mr-0" data-enter>
          <div className="absolute bottom-16 left-4 z-10 max-w-[12rem] rounded-2xl bg-[#183d35] p-4 text-sm leading-6 text-white shadow-xl shadow-[#183d35]/10 sm:left-6">
            Built around real people, real processes, and the day after launch.
          </div>
          <div className="overflow-hidden rounded-[2rem] bg-[#e0e3da]">
            <img src="/portrait-client.jpg" alt="Jhon Carlo L. Loguiber" width="960" height="960" className="aspect-square w-full object-cover object-center" />
          </div>
          <div className="mt-4 flex items-center justify-between px-1 text-xs uppercase tracking-[.15em] text-[#5a6660]">
            <span>Build · connect · improve</span>
            <span>Jhon Carlo Loguiber</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
