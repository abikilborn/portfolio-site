import { Link } from 'react-router-dom'
import TapedPrint, { HandNote } from '@/components/TapedPrint'
import oldForm from '@/assets/imgs/forms/before-step1-general.webp'
import newForm from '@/assets/imgs/forms/quick-create.webp'
import reviewShot from '@/assets/imgs/arcto/review-screen.webp'
import dashboardShot from '@/assets/imgs/events/overview-after.webp'

const projectList = [
  {
    projectTitle: 'Event form redesign',
    projectPath: '/work/event-setup-redesign',
    problemText: 'A form organizers edit constantly was built like a one-time wizard, with the most-used settings buried in the last step and no room to add new features.',
    solutionText: 'I designed and built a two-step create flow, grouped the settings vertically, and added a page builder with a live preview and our first upsell path.',
    resultText: 'Creating an event went from 32 inputs to 4',
    toolTags: ['Figma', 'Vue 3', 'Tailwind'],
    projectPrints: (
      <>
        <TapedPrint imageSrc={oldForm} tiltAngle={-2} tapeColor="pink" captionText="before" className="w-[60%]" altText="The old event form: step one of five, with a long list of fields" />
        <TapedPrint imageSrc={newForm} tiltAngle={1.4} tapeColor="yellow" captionText="after" className="w-[72%] ml-auto -mt-[14%]" altText="The new event form with only a name, start, end and location" />
      </>
    ),
  },
  {
    projectTitle: 'Arcto',
    titleBadge: 'my own app',
    projectPath: '/work/arcto',
    problemText: 'Designers send options over email and text, and the feedback comes back scattered. It’s hard to tell which version a client actually approved.',
    solutionText: 'I designed and built an app where clients open one link, leave notes on the artwork, and approve the one they want. The interface is black and white on purpose, so it doesn’t change how the artwork looks.',
    resultText: 'In early access now',
    toolTags: ['React', 'Tailwind', 'Product design'],
    projectPrints: (
      <TapedPrint imageSrc={reviewShot} tiltAngle={1.4} tapeColor="yellow" captionText="clients leave notes right on the design" altText="Arcto’s review screen with two numbered comments pinned to a design" />
    ),
  },
  {
    projectTitle: 'Event dashboard redesign',
    projectPath: '/work/events-redesign',
    problemText: 'Organizers had eight equally weighted numbers and a wall of links, and they had to dig through menus to find basic details about their own event.',
    solutionText: 'I designed and built it around what customers told our reps they care about, with useful graphs, regrouped information and clearer labels.',
    toolTags: ['Figma', 'Vue 3', 'Tailwind'],
    projectPrints: (
      <TapedPrint imageSrc={dashboardShot} imageRatio="1512 / 1230" tiltAngle={-1.3} tapeColor="blue" altText="The redesigned event dashboard with four key numbers, a signups chart and traffic sources" />
    ),
  },
]

function ProjectCard({ projectEntry, isFlipped }) {
  return (
    <article className={`bg-white p-6 md:p-9 grid grid-cols-1 gap-8 md:gap-10 ${isFlipped ? 'md:grid-cols-[1.25fr_1fr]' : 'md:grid-cols-[1fr_1.25fr]'}`}>
      <div className="flex flex-col items-start gap-4">
        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-2">
          <h3 className="font-[family-name:var(--font-display)] text-[1.7rem] leading-tight">{projectEntry.projectTitle}</h3>
          {projectEntry.titleBadge && <HandNote className="bg-[#ffc740] text-2xl px-3 pt-1 pb-0.5 -rotate-3">{projectEntry.titleBadge}</HandNote>}
        </div>
        <div>
          <p className="font-semibold mb-1">The problem</p>
          <p className="text-stone-600 leading-relaxed">{projectEntry.problemText}</p>
        </div>
        <div>
          <p className="font-semibold mb-1">The solution</p>
          <p className="text-stone-600 leading-relaxed">{projectEntry.solutionText}</p>
        </div>
        {projectEntry.resultText && <p className="font-semibold text-brand-700">{projectEntry.resultText}</p>}
        <ul className="flex flex-wrap gap-1.5">
          {projectEntry.toolTags.map((toolName) => (
            <li key={toolName} className="text-[0.8rem] font-medium text-stone-600 bg-stone-100 px-2.5 py-1 rounded-md">{toolName}</li>
          ))}
        </ul>
        <Link to={projectEntry.projectPath} aria-label={`Read the ${projectEntry.projectTitle} case study`} className="py-2.5 font-semibold text-brand-700 underline underline-offset-4 hover:text-brand-900">
          Read the case study
        </Link>
      </div>
      <Link
        to={projectEntry.projectPath}
        aria-label={`Open the ${projectEntry.projectTitle} case study`}
        className={`block self-center bg-brand-50 hover:bg-brand-100 transition-colors rounded-2xl px-[5%] pt-9 pb-8 text-stone-900 no-underline ${isFlipped ? 'md:order-first' : ''}`}
      >
        {projectEntry.projectPrints}
      </Link>
    </article>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="bg-stone-100">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-16 md:py-24">
        <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl mb-3">My work</h2>
        <p className="text-[1.06rem] text-stone-700 leading-relaxed mb-10">Two redesigns from my day job, plus an app I designed and built on my own.</p>
        <div className="border border-stone-300 rounded-2xl overflow-hidden divide-y divide-stone-300">
          {projectList.map((projectEntry, projectIndex) => (
            <ProjectCard key={projectEntry.projectPath} projectEntry={projectEntry} isFlipped={projectIndex % 2 === 1} />
          ))}
        </div>
      </div>
    </section>
  )
}
