import { useEffect, useState, type ReactNode } from 'react'
import { ArrowLeft, ExternalLink, Mail, MapPin } from 'lucide-react'
import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa'
import { PageMeta } from '@/shared/PageMeta'
import { cvEducation, cvExperience, cvLeadership, cvProfile, cvReferences, cvSkills } from './cv.data'
import { PrintCVDialog } from './PrintCVDialog'
import type { CvPaperSize } from './cv.types'

function SectionHeading({ children, id }: { children: ReactNode; id: string }) {
  return (
    <div className="my-8 flex items-center gap-4 text-center">
      <span aria-hidden="true" className="h-px flex-1 bg-[#e5e7eb]" />
      <h2 id={id} className="text-sm font-semibold uppercase tracking-[.08em] text-[#111827]">{children}</h2>
      <span aria-hidden="true" className="h-px flex-1 bg-[#e5e7eb]" />
    </div>
  )
}

function LiveCVPage() {
  const [paperSize, setPaperSize] = useState<CvPaperSize>('A4')

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [])

  return (
    <>
      <PageMeta
        title="Jhon Carlo Loguiber — CV"
        description="Professional CV for Jhon Carlo Loguiber, full-stack developer and IT operations professional."
        path="/cv"
        type="profile"
      />
      <main data-cv-print-page={paperSize} className="min-h-screen bg-[#f8f9fb] px-4 py-8 font-sans text-[#030712] sm:px-6 sm:py-14 print:min-h-0 print:bg-white print:px-0 print:py-0">
        <div className="mx-auto max-w-[52rem] print:max-w-none">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3 print:hidden">
            <Link
              to="/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#4b5563] transition-colors hover:text-[#111827]"
            >
              <ArrowLeft size={16} aria-hidden="true" /> Back to portfolio
            </Link>
            <PrintCVDialog paperSize={paperSize} onPaperSizeChange={setPaperSize} />
          </div>

          <article className="rounded-xl border border-[#e5e7eb] bg-white px-5 py-8 shadow-sm sm:px-12 sm:py-12 print:rounded-none print:border-0 print:px-0 print:py-0 print:shadow-none">
            <header className="grid gap-7 sm:grid-cols-[12rem_minmax(0,1fr)] sm:items-center">
              <img
                src="/portrait-client.jpg"
                alt="Portrait of Jhon Carlo L. Loguiber"
                width="960"
                height="960"
                className="mx-auto aspect-square w-full max-w-[19rem] rounded-full border-[6px] border-white object-cover shadow-md sm:size-48 sm:max-w-none print:size-32 print:border-0 print:shadow-none"
              />
              <div>
                <h1 className="font-semibold leading-[1.08] tracking-[-.03em] text-[#030712] text-4xl sm:text-[2.75rem]">
                  {cvProfile.name}
                </h1>
                <p className="mt-2 text-lg leading-7 text-[#4b5563]">{cvProfile.role}</p>
                <p className="mt-5 text-[.98rem] leading-7 text-[#4b5563]">{cvProfile.summary}</p>

                <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1 border-t border-[#e5e7eb] pt-3 text-sm text-[#4b5563]">
                  <a
                    href={`mailto:${cvProfile.email}`}
                    className="inline-flex min-h-11 items-center gap-2 break-all hover:text-[#030712]"
                  >
                    <Mail size={15} aria-hidden="true" /> {cvProfile.email}
                  </a>
                  <span className="inline-flex min-h-11 items-center gap-2">
                    <MapPin size={15} aria-hidden="true" /> {cvProfile.location}
                  </span>
                  <a
                    href="https://github.com/kaloiskie"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 hover:text-[#030712]"
                  >
                    <FaGithub size={15} aria-hidden="true" /> GitHub <ExternalLink size={12} aria-hidden="true" />
                  </a>
                  <a
                    href="https://www.linkedin.com/in/jhon-carlo-loguiber-28070136b/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 hover:text-[#030712]"
                  >
                    <FaLinkedinIn size={15} aria-hidden="true" /> LinkedIn <ExternalLink size={12} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </header>

            <section aria-labelledby="cv-experience">
              <SectionHeading id="cv-experience">Professional Experience</SectionHeading>
              <div className="space-y-6">
                {cvExperience.map((item) => (
                  <article key={`${item.role}-${item.period}`} className="break-inside-avoid border-b border-[#e5e7eb] pb-6 last:border-0 last:pb-0 print:break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-semibold text-[#111827]">
                        {item.role}
                      </h3>
                      <span className="text-sm text-[#6b7280]">{item.period}</span>
                    </div>
                    <p className="mt-1 text-sm font-medium text-[#4b5563]">
                      {item.organization} <span className="font-normal">· {item.location}</span>
                    </p>
                    <ul className="mt-3 list-disc space-y-1.5 pl-5 text-[.95rem] leading-6 text-[#4b5563] marker:text-[#6b7280]">
                      {item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
                    </ul>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-education">
              <SectionHeading id="cv-education">Education</SectionHeading>
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-semibold text-[#111827]">{cvEducation.degree}</h3>
                <span className="text-sm text-[#6b7280]">{cvEducation.period}</span>
              </div>
              <p className="mt-1 text-sm font-medium text-[#4b5563]">{cvEducation.school}</p>
              <p className="mt-3 text-[.95rem] leading-6 text-[#4b5563]">{cvEducation.details}</p>
            </section>

            <section aria-labelledby="cv-leadership">
              <SectionHeading id="cv-leadership">Leadership &amp; Recognition</SectionHeading>
              <div className="divide-y divide-[#e5e7eb]">
                {cvLeadership.map((item) => (
                  <article key={`${item.title}-${item.period}`} className="break-inside-avoid py-4 first:pt-0 last:pb-0 print:break-inside-avoid">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <h3 className="font-semibold text-[#111827]">{item.title}</h3>
                      <span className="text-sm text-[#6b7280]">{item.period}</span>
                    </div>
                    <p className="mt-1 text-sm text-[#4b5563]">{item.organization}</p>
                    <p className="mt-2 text-[.95rem] leading-6 text-[#4b5563]">{item.description}</p>
                  </article>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-skills">
              <SectionHeading id="cv-skills">Skills &amp; Expertise</SectionHeading>
              <div className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
                {cvSkills.map((group) => (
                  <div key={group.title} className="border-t border-[#e5e7eb] pt-3">
                    <h3 className="font-semibold text-[#111827]">{group.title}</h3>
                    <p className="mt-2 text-[.95rem] leading-6 text-[#4b5563]">{group.items}</p>
                  </div>
                ))}
              </div>
            </section>

            <section aria-labelledby="cv-references">
              <SectionHeading id="cv-references">References</SectionHeading>
              <div className="divide-y divide-[#e5e7eb]">
                {cvReferences.map((reference) => (
                  <article key={reference.name} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-4 first:pt-0 last:pb-0">
                    <h3 className="font-semibold text-[#111827]">{reference.name}</h3>
                    <p className="text-sm text-[#4b5563]">{reference.role}</p>
                  </article>
                ))}
              </div>
              <p className="mt-4 text-sm text-[#6b7280]">Contact details are available on request.</p>
            </section>
          </article>
        </div>
      </main>
    </>
  )
}

export { LiveCVPage }
