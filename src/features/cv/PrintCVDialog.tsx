import { useEffect, useRef, useState } from 'react'
import { Printer, X } from 'lucide-react'
import type { CvPaperSize } from './cv.types'

const paperSizes = [
  { value: 'A4', dimensions: '210 × 297 mm' },
  { value: 'Letter', dimensions: '8.5 × 11 in' },
  { value: 'Legal', dimensions: '8.5 × 14 in' },
] satisfies { value: CvPaperSize; dimensions: string }[]

function PrintCVDialog({ paperSize, onPaperSizeChange }: { paperSize: CvPaperSize; onPaperSizeChange: (size: CvPaperSize) => void }) {
  const [isOpen, setIsOpen] = useState(false)
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen && !dialog.open) dialog.showModal()
    if (!isOpen && dialog.open) dialog.close()
  }, [isOpen])

  const printCV = () => {
    dialogRef.current?.close()
    setIsOpen(false)
    window.print()
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#183d35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#28584c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc5839] print:hidden"
      >
        <Printer size={16} aria-hidden="true" /> Print CV
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="print-cv-title"
        onClose={() => setIsOpen(false)}
        onClick={(event) => {
          if (event.target === dialogRef.current) setIsOpen(false)
        }}
        className="max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[32rem] overflow-y-auto rounded-2xl border border-[#e5e7eb] bg-white p-0 font-sans text-[#030712] shadow-2xl backdrop:bg-black/45 print:hidden"
      >
        <div className="p-5 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2 id="print-cv-title" className="text-xl font-semibold tracking-tight">Print your CV</h2>
              <p className="mt-1 text-sm leading-6 text-[#4b5563]">Choose a paper size for printing or saving as a PDF.</p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex size-11 shrink-0 items-center justify-center rounded-full text-[#4b5563] transition-colors hover:bg-[#f3f4f6] hover:text-[#111827] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc5839]"
              aria-label="Close print options"
            >
              <X size={18} aria-hidden="true" />
            </button>
          </div>

          <fieldset className="mt-6">
            <legend className="mb-3 text-sm font-semibold text-[#111827]">Paper size</legend>
            <div className="grid gap-2">
              {paperSizes.map((size) => (
                <label
                  key={size.value}
                  className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 transition-colors ${paperSize === size.value ? 'border-[#183d35] bg-[#f1f5f2]' : 'border-[#d1d5db] hover:bg-[#f9fafb]'}`}
                >
                  <input
                    type="radio"
                    name="cv-paper-size"
                    value={size.value}
                    checked={paperSize === size.value}
                    onChange={() => onPaperSizeChange(size.value)}
                    className="size-4 accent-[#183d35]"
                  />
                  <span className="flex flex-1 flex-wrap items-baseline justify-between gap-x-3 gap-y-0.5">
                    <span className="font-semibold">{size.value}</span>
                    <span className="text-sm text-[#6b7280]">{size.dimensions}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <p className="mt-4 text-xs leading-5 text-[#6b7280]">Your browser’s print window lets you choose a printer or save the CV as a PDF. Printer settings can override the selected size.</p>

          <div className="mt-6 flex flex-wrap justify-end gap-3">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-[#d1d5db] px-5 text-sm font-semibold text-[#374151] transition-colors hover:bg-[#f9fafb] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc5839]"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={printCV}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-[#183d35] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#28584c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#cc5839]"
            >
              <Printer size={15} aria-hidden="true" /> Continue to print
            </button>
          </div>
        </div>
      </dialog>
    </>
  )
}

export { PrintCVDialog }
