import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const pinTone = {
  before: 'bg-red-500 text-white ring-red-500/25',
  after: 'bg-brand-600 text-white ring-brand-600/25',
}

// Numbered markers over a screenshot; x/y are percentages of the image
export function Pins({ pins, tone = 'after', isSmall = false }) {
  return pins.map((pinItem, pinIndex) => (
    <span
      key={pinIndex}
      aria-hidden="true"
      style={{ left: `${pinItem.x}%`, top: `${pinItem.y}%` }}
      className={`pointer-events-none absolute z-10 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full flex items-center justify-center text-[0.65rem] font-bold shadow-lg ring-2 ${isSmall ? '' : 'sm:w-7 sm:h-7 sm:text-xs sm:ring-4'} ${pinTone[tone]}`}
    >
      {pinIndex + 1}
    </span>
  ))
}

// Full-size image overlay, closes on Esc or click.
// Rendered on the body so tilted prints don't trap it.
export function Lightbox({ img, pins, tone, onClose }) {
  useEffect(() => {
    function handleKey(event) {
      if (event.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', handleKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', handleKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return createPortal(
    <div
      role="dialog" aria-modal="true" aria-label={img.alt}
      onClick={onClose}
      className="fixed inset-0 z-[60] bg-stone-950/85 backdrop-blur-sm overflow-y-auto cursor-zoom-out"
    >
      <button
        autoFocus
        onClick={onClose}
        className="fixed z-20 top-3 right-4 bg-stone-900 hover:bg-stone-700 text-white text-sm font-semibold px-3 py-1.5 rounded-lg transition-colors"
      >
        Close ✕
      </button>
      <div className="relative w-fit mx-auto my-14">
        <img
          src={img.src} alt={img.alt}
          width={img.width} height={img.height}
          className="block w-auto max-w-[min(92vw,1600px)] h-auto rounded-lg shadow-2xl"
        />
        {pins && <Pins pins={pins} tone={tone} />}
      </div>
    </div>,
    document.body
  )
}

// Image that opens the lightbox on click
export default function ZoomImage({ img, pins, tone }) {
  const [isOpen, setIsOpen] = useState(false)
  const openButton = useRef(null)

  function closeLightbox() {
    setIsOpen(false)
    openButton.current?.focus({ preventScroll: true })
  }

  return (
    <>
      <button ref={openButton} onClick={() => setIsOpen(true)} className="group/zoom relative block w-full cursor-zoom-in" aria-label={`Enlarge: ${img.alt}`}>
        <img src={img.src} alt={img.alt} width={img.width} height={img.height} className="block w-full h-auto" />
        <span className="absolute bottom-3 right-3 text-[0.68rem] font-semibold text-white bg-stone-900/75 px-2 py-1 rounded-md opacity-0 group-hover/zoom:opacity-100 group-focus-visible/zoom:opacity-100 transition-opacity">
          Click to enlarge
        </span>
      </button>
      {isOpen && <Lightbox img={img} pins={pins} tone={tone} onClose={closeLightbox} />}
    </>
  )
}
