import TapedPrint, { HandNote } from '@/components/TapedPrint'
import registrationShot from '@/assets/imgs/events/registration-after.webp'
import phoneShot from '@/assets/imgs/events/registration-mobile.webp'
import reviewShot from '@/assets/imgs/arcto/review-screen.webp'

// Handwritten aside with an arrow up to the prints
function ScrapbookNote() {
  return (
    <div className="flex items-start justify-end gap-3 mt-3 text-brand-700">
      <svg aria-hidden="true" viewBox="0 0 64 58" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 w-14 h-auto">
        <path d="M60 46C41 55 19 44 17 9" />
        <path d="M6 20C10 16 14 11 17 6c4 4 8 8 13 11" />
      </svg>
      <HandNote className="text-[1.75rem] text-balance mt-6 -rotate-2">I had to put my scrapbooking hobby somewhere</HandNote>
    </div>
  )
}

export default function Hero() {
  return (
    <section className="bg-stone-100 overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 pt-28 md:pt-32 pb-16 md:pb-24 grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-14 lg:gap-16 items-center">
        <div>
          <HandNote className="text-4xl text-brand-700 -rotate-2 origin-left mb-3">hi, I’m Abi</HandNote>
          <h1 className="font-[family-name:var(--font-display)] text-[2.6rem] sm:text-6xl lg:text-[3.55rem] leading-[1.03] text-balance mb-6">
            Making complex products feel simple.
          </h1>
          <p className="text-lg text-stone-700 max-w-[29em] leading-relaxed mb-8">
            I’m a front-end developer and UX/UI designer who takes products from Figma all the way to production. I’m based in Colorado and work remotely.
          </p>
          <div className="flex flex-wrap gap-3">
            <a href="#projects" className="inline-flex items-center min-h-12 bg-brand-600 text-white font-semibold px-6 rounded-xl hover:bg-brand-700 transition-colors no-underline">
              See my work
            </a>
            <a href="mailto:abikilborn@gmail.com" className="inline-flex items-center min-h-12 bg-white text-stone-900 font-semibold px-6 rounded-xl border border-stone-300 hover:bg-stone-50 transition-colors no-underline">
              Email me
            </a>
          </div>
        </div>

        <div>
          <div className="relative pt-5 pb-[6%]">
            <TapedPrint
              imageSrc={registrationShot} imageRatio="1400 / 904" tiltAngle={-2} tapeColor="yellow" className="w-[90%]"
              altText="The event registration page I redesigned for Campaign Nucleus"
            />
            <TapedPrint
              imageSrc={reviewShot} tiltAngle={2.2} tapeColor="pink" className="w-[66%] ml-auto -mt-[15%]"
              altText="A design being reviewed in Arcto, the approval app I built"
            />
            <div className="absolute left-[7%] bottom-0 w-[21%]">
              <TapedPrint imageSrc={phoneShot} imageRatio="390 / 790" tiltAngle={-4} altText="The same registration page on a phone" />
            </div>
          </div>
          <ScrapbookNote />
        </div>
      </div>
    </section>
  )
}
