import { useState } from 'react'
import { Tape } from '@/components/TapedPrint'
import ZoomImage, { Lightbox, Pins } from '@/components/ZoomImage'

// Full screenshots, shown as straight prints so the pins stay readable
export function BrowserFrame({ img, pins, smallPins, tone, tapeColor, className = '' }) {
  return (
    <figure className={`photo-print relative bg-white p-2 sm:p-2.5 ${className}`}>
      {tapeColor && <Tape tapeColor={tapeColor} className="left-[40%] z-20" />}
      <div className="relative">
        <ZoomImage img={img} pins={pins} tone={tone} />
        {pins && <Pins pins={pins} tone={tone} isSmall={smallPins} />}
      </div>
    </figure>
  )
}

// Components shown without browser chrome (modals, cards, nav).
// img.maxWidth sets the display width; it shrinks to fit when needed.
export function Shot({ img, className = '' }) {
  return (
    <figure className={`min-w-0 ${className}`} style={{ width: img.maxWidth, maxWidth: '100%' }}>
      <ZoomImage img={img} />
    </figure>
  )
}

// Phone frame: scrolls in place on desktop; on small screens it's a
// fixed preview that opens the full page, so it never fights page scroll
export function PhoneFrame({ img, className = '' }) {
  const [open, setOpen] = useState(false)
  return (
    <figure className={`bg-stone-900 rounded-[2.2rem] p-2 shadow-xl ${className}`}>
      <div className="relative h-[440px] sm:h-[500px] rounded-[1.7rem] overflow-hidden bg-white">
        <div
          tabIndex={0}
          aria-label={`${img.alt} (scrollable)`}
          className="h-full overflow-hidden lg:overflow-y-auto overscroll-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <img src={img.src} alt={img.alt} width={img.width} height={img.height} className="block w-full h-auto" />
        </div>
        <button
          onClick={() => setOpen(true)}
          aria-label={`View full page: ${img.alt}`}
          className="lg:hidden absolute inset-0 flex items-end justify-center pb-5 bg-linear-to-t from-white via-transparent to-transparent"
        >
          <span className="text-[0.75rem] font-semibold text-white bg-stone-900/85 px-3 py-1.5 rounded-full">View full page</span>
        </button>
      </div>
      {open && <Lightbox img={img} onClose={() => setOpen(false)} />}
    </figure>
  )
}
