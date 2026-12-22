import { useState } from 'react'

// Drag to compare two screenshots of the same screen
export default function BeforeAfter({ before, after, label }) {
  const [splitValue, setSplitValue] = useState(50)
  // Matches the 44px slider thumb, which stays inside the track
  const splitLeft = `calc(${splitValue}% + ${22 - splitValue * 0.44}px)`
  const imageClass = 'absolute inset-0 w-full h-full object-cover object-left-top select-none'

  return (
    <div className="relative aspect-square sm:aspect-[16/9] rounded-lg overflow-hidden bg-white shadow-xl">
      <img src={after.src} alt={after.alt} className={imageClass} />
      <img src={before.src} alt={before.alt} className={imageClass} style={{ clipPath: `inset(0 calc(100% - (${splitLeft})) 0 0)` }} />

      <div aria-hidden="true" className="absolute inset-y-0 w-[3px] -translate-x-1/2 bg-brand-600" style={{ left: splitLeft }}>
        <span className="absolute top-1/2 left-1/2 -translate-1/2 w-11 h-11 rounded-full bg-brand-600 border-[3px] border-white shadow-md flex items-center justify-center">
          <svg width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 1 1 6l5 5M14 1l5 5-5 5" />
          </svg>
        </span>
      </div>

      <input
        type="range" min="0" max="100"
        value={splitValue}
        onChange={(event) => setSplitValue(Number(event.target.value))}
        aria-label={label}
        aria-valuetext={`${splitValue}% before, ${100 - splitValue}% after`}
        className="compare-range absolute inset-0 w-full h-full m-0 rounded-lg"
      />
    </div>
  )
}
