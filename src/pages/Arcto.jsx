import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import CaseStudyFooter from '@/components/CaseStudyFooter'
import { BrowserFrame } from '@/components/Frames'
import TapedPrint, { HandNote } from '@/components/TapedPrint'
import arctoLogo from '@/assets/imgs/arcto/logo.png'
import reviewShot from '@/assets/imgs/arcto/review-screen.webp'
import reviewOptions from '@/assets/imgs/arcto/review-options.webp'
import clientPortal from '@/assets/imgs/arcto/client-portal.webp'
import dashboardShot from '@/assets/imgs/arcto/dashboard.webp'
import roundsShot from '@/assets/imgs/arcto/rounds.webp'
import posterImage from '@/assets/imgs/arcto/poster.webp'
import requestForm from '@/assets/imgs/arcto/request-form.webp'
import requestInbox from '@/assets/imgs/arcto/request-inbox.webp'
import chooseButton from '@/assets/imgs/arcto/choose-button.webp'
import approvalBox from '@/assets/imgs/arcto/approval-box.webp'
import sendFeedback from '@/assets/imgs/arcto/send-feedback.webp'

const pageWrap = 'max-w-[1100px] mx-auto px-6 md:px-8'
const bodyText = 'text-[1.06rem] text-stone-700 leading-relaxed max-w-[37em]'
const sectionHeading = 'font-[family-name:var(--font-display)] text-[1.75rem] md:text-[2.6rem] leading-[1.12] text-balance'

const colorTests = [
  { captionText: 'what Arcto uses', panelStyle: 'bg-[#f4f5f6] text-brand-700', altText: 'A muted green poster on Arcto’s light gray' },
  { captionText: 'in a dark mode', panelStyle: 'bg-[#14161b] text-white', altText: 'The same poster on near black, where it looks lighter' },
  { captionText: 'on the purple from my first version', panelStyle: 'bg-[#5b5bd6] text-white', altText: 'The same poster on bright purple, where it looks more yellow' },
]

const smallFixes = [
  { imageSrc: chooseButton, tiltAngle: -1.6, printWidth: 'w-[210px]', altText: 'A button that says Choose this one', fixText: 'Clients missed the small circle for picking a design, so it became a real button.' },
  { imageSrc: approvalBox, tiltAngle: 1.3, printWidth: 'w-full max-w-[320px]', altText: 'A box that says the designer needs your approval', fixText: 'They were texting me their approvals, so the page now says up front that it needs one.' },
  { imageSrc: sendFeedback, tiltAngle: -1.2, printWidth: 'w-full max-w-[320px]', altText: 'A blue button that says Send feedback, 2 comments', fixText: 'They left comments and stopped there, so the main button now changes to “Send feedback.”' },
]

export default function ArctoPage() {
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [])

  return (
    <main className="overflow-hidden">
      <section className="relative bg-white">
        <div className={`${pageWrap} pt-28 md:pt-32 pb-20 md:pb-24`}>
          <Link to="/#projects" className="inline-block py-2 mb-6 font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900">All work</Link>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.7fr] gap-12 lg:gap-14 items-center">
            <div>
              <span className="inline-block bg-white rounded-[22px] px-4.5 pt-3.5 pb-3 -rotate-4 shadow-lg ring-1 ring-stone-200 mb-8">
                <img src={arctoLogo} alt="Arcto" className="block w-23 h-auto" />
              </span>
              <h1 className="font-[family-name:var(--font-display)] text-[2.1rem] md:text-5xl leading-[1.08] text-balance mb-6">I got tired of asking clients “which one?” so I built Arcto.</h1>
              <p className="text-lg text-stone-700 leading-relaxed mb-5">Arcto is a web app where a designer sends their client one link. The client looks through the options, leaves notes right on the artwork, and approves the one they want.</p>
              <p className="text-lg text-stone-700 leading-relaxed">I designed it and built it by myself in React and Supabase. It’s in early access now, with a few friends testing it.</p>
            </div>
            <div>
              <TapedPrint canEnlarge imageSrc={reviewShot} tiltAngle={1} tapeColor="yellow" altText="Arcto’s review screen: a poster with two numbered comment pins, the comments listed on the right, and a Send feedback button" />
              <HandNote className="text-3xl text-[#3156ff] mt-7 ml-[8%] -rotate-2">clients tap the artwork to leave a note exactly where they mean it</HandNote>
            </div>
          </div>
        </div>
        {/* Torn paper edge */}
        <svg aria-hidden="true" viewBox="0 0 1200 40" preserveAspectRatio="none" className="absolute left-0 -bottom-px w-full h-[30px]">
          <path className="fill-stone-100" d="M0 40V21l38-6 41 8 52-11 37 7 61-9 44 12 58-7 39 5 66-12 47 9 53-4 42 9 71-11 36 6 59-8 48 12 55-9 40 4 63-10 51 13 46-8 57 5 39-9 57 7V40z" />
        </svg>
      </section>

      <section className="bg-stone-100">
        <div className={`${pageWrap} py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.25fr_1fr] gap-14 lg:gap-18 items-center`}>
          <div className="space-y-4">
            <h2 className={`${sectionHeading} mb-5`}>Designers already have twenty tools, so why add another one?</h2>
            <p className={bodyText}>That’s the question I kept asking myself. The approval tools I found were mostly a small add-on inside a much bigger app, and they felt like an afterthought. I wanted one that treated approval as the main job.</p>
            <p className={bodyText}>It also had to be easy enough that nobody would need to learn it. Clients never make an account. They open one link, usually on their phone, and everything their designer has sent them is there.</p>
          </div>
          {/* Swap in her exact words once she's okayed it */}
          <figure className="taped-print bg-white px-8 pt-11 pb-7" style={{ '--tilt-angle': '1.6deg' }}>
            <p className="font-[family-name:var(--font-display)] text-2xl leading-snug">She told me she couldn’t break it, and that her team had zero questions because it was so intuitive.</p>
            <figcaption className="font-[family-name:var(--font-hand)] text-[1.75rem] leading-[1.1] text-brand-700 pt-4">an early tester, after a couple of weeks using it with her team</figcaption>
            <span aria-hidden="true" className="absolute -top-3.5 left-[36%] h-7 w-28 -rotate-3 bg-[#ffc740]/90" />
          </figure>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${pageWrap} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-4 lg:gap-16 mb-14">
            <h2 className={sectionHeading}>What the client sees</h2>
            <p className={bodyText}>Their link opens to a page with all of their projects, sorted by what needs an answer. When they open a design, the options are side by side and each one has a button to choose it.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-[1fr_250px] gap-10 lg:gap-14 items-center">
            <BrowserFrame tapeColor="yellow" img={{ src: reviewOptions, alt: 'The client’s review page, with three design options and a Choose this one button under each' }} />
            <div className="max-w-[250px] mx-auto w-full">
              <TapedPrint canEnlarge imageSrc={clientPortal} tiltAngle={1.6} tapeColor="pink" captionText="everything they’ve been sent" altText="The client’s projects page on a phone, grouped into needs your approval, being revised and approved" />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-stone-100">
        <div className={`${pageWrap} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-4 lg:gap-16 mb-14">
            <h2 className={sectionHeading}>What the designer sees</h2>
            <p className={bodyText}>The dashboard starts with what needs their attention, then what’s due and which clients they’re still waiting on. Each design keeps its rounds and history together, so they can look back at what a client asked for and when.</p>
          </div>
          {/* Column widths match the image shapes, so both end level */}
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.19fr] gap-10 md:gap-8 items-start">
            <div>
              <BrowserFrame tapeColor="pink" img={{ src: dashboardShot, alt: 'The designer’s dashboard, with next steps, upcoming due dates, recent activity and a list of designs' }} />
              <HandNote className="text-[1.75rem] text-brand-700 mt-5">the first page a designer sees when they sign in</HandNote>
            </div>
            <div>
              <BrowserFrame tapeColor="blue" img={{ src: roundsShot, alt: 'One design’s page, with round 2 and its comments, round 1 below it, and a history of when the client opened it and asked for changes' }} />
              <HandNote className="text-[1.75rem] text-brand-700 mt-5">every round and comment for one design</HandNote>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${pageWrap} py-16 md:py-24`}>
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.45fr] gap-4 lg:gap-16 mb-12">
            <h2 className={sectionHeading}>It’s flat black and white on purpose</h2>
            <p className={bodyText}>Colors change depending on what’s next to them. If the app is full of color, or the background is dark, your eyes adjust to it and the artwork looks different than it really is. People are approving graphics in here, so I kept the interface neutral and used one blue for the main buttons. It’s also why there’s no dark mode.</p>
          </div>
          <div className="grid grid-cols-3 border border-stone-200">
            {colorTests.map((colorTest) => (
              <div key={colorTest.captionText} className={`px-2 sm:px-6 pt-5 md:pt-11 pb-6 text-center ${colorTest.panelStyle}`}>
                <img src={posterImage} alt={colorTest.altText} className="block w-[84%] max-w-[210px] h-auto mx-auto mb-5" />
                <HandNote className="text-[1.4rem] md:text-[1.75rem]">{colorTest.captionText}</HandNote>
              </div>
            ))}
          </div>
          <p className="text-[0.94rem] text-stone-600 mt-4">It’s the same poster file all three times.</p>
        </div>
      </section>

      <section className="bg-stone-100">
        <div className={`${pageWrap} py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1fr_1.3fr] gap-14 lg:gap-18 items-center`}>
          <div className="space-y-4">
            <h2 className={`${sectionHeading} mb-5`}>Letting clients ask for the design in the first place</h2>
            <p className={bodyText}>At first, Arcto only came in once a design was ready to show. I went back and forth on adding requests, because I didn’t want it to slowly turn into a project management app.</p>
            <p className={bodyText}>I added it because it takes a step away instead of adding one. The client fills out a short form, and the designer gets the wording, the date and where it’s going in one place before they start.</p>
          </div>
          <div>
            <TapedPrint canEnlarge imageSrc={requestForm} tiltAngle={-2} tapeColor="blue" className="w-[56%] max-w-[310px]" altText="The client’s request form: what do you need, what is it for, and details" />
            <TapedPrint canEnlarge imageSrc={requestInbox} tiltAngle={1.4} captionText="the client asks, and the designer says yes or no" className="w-[78%] ml-auto -mt-[30%]" altText="The same request in the designer’s inbox, with Accept and Decline buttons" />
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className={`${pageWrap} py-14 md:py-22`}>
          <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl mb-9">Small fixes from watching people use it</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {smallFixes.map((smallFix) => (
              <div key={smallFix.fixText}>
                <div className="md:h-[150px] flex items-center mb-5 md:mb-3">
                  <img src={smallFix.imageSrc} alt={smallFix.altText} className={`taped-print h-auto ${smallFix.printWidth}`} style={{ '--tilt-angle': `${smallFix.tiltAngle}deg` }} />
                </div>
                <p className="text-stone-700 leading-relaxed">{smallFix.fixText}</p>
              </div>
            ))}
          </div>
          <a href="https://arcto.app" target="_blank" rel="noreferrer" className="mt-14 inline-flex items-center min-h-12 bg-[#3156ff] text-white font-semibold px-6 rounded-xl hover:bg-stone-900 transition-colors no-underline">See Arcto</a>
        </div>
      </section>

      <div className="bg-stone-100">
        <CaseStudyFooter currentSlug="arcto" />
      </div>
    </main>
  )
}
