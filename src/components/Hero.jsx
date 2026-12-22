import { Link } from "react-router-dom";
import heroShot from "../assets/imgs/events/registration-after.webp";
import phoneShot from "../assets/imgs/events/registration-mobile.webp";

const skillList = [
  "Vue 3",
  "React",
  "Nuxt",
  "JavaScript",
  "TypeScript",
  "Tailwind",
  "Figma",
  "UX/UI Design",
  "Design Systems",
  "Storybook",
  "Cypress",
  "Claude",
  "v0",
  "AI Prototyping",
];
// Repeated so the strip loops without a gap on wide screens
const scrollCopies = [0, 1, 2, 3];

// Desktop and mobile screens, linked to the case study
function HeroScreens() {
  return (
    <Link
      to="/work/event-setup-redesign"
      className="group relative block no-underline pb-12 sm:pb-14"
      aria-label="Read the event form case study"
    >
      <div className="rounded-2xl overflow-hidden border-[1.5px] border-stone-900 bg-white offset-shadow aspect-[16/11]">
        <img
          src={heroShot}
          alt="The redesigned event registration page"
          width={1920}
          height={1731}
          className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.02]"
        />
      </div>

      <div className="absolute bottom-0 left-2 sm:-left-6 w-[24%] aspect-[9/19] rounded-[1rem] sm:rounded-[1.4rem] border-[4px] sm:border-[6px] border-stone-900 bg-white overflow-hidden shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
        <img src={phoneShot} alt="" className="absolute inset-0 w-full h-full object-cover object-top" />
      </div>
    </Link>
  );
}

export default function Hero() {
  return (
    <>
      <section className="max-w-[1100px] mx-auto px-6 md:px-8 pt-28 md:pt-36 pb-16 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] gap-14 items-center">
          <div>
            <h1 className="font-[family-name:var(--font-display)] text-[2.6rem] sm:text-6xl lg:text-[3.6rem] leading-[1.04] tracking-tight font-bold mb-6">
              Making complex products feel simple.
            </h1>

            <p className="text-[1.05rem] text-stone-500 max-w-[470px] leading-relaxed mb-8">
              Hey, I'm{" "}
              <span className="text-stone-900 font-semibold">Abi Kilborn</span>,
              a front-end developer and UX/UI designer who takes products
              from Figma all the way to production. Based in Colorado, working
              everywhere.
            </p>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href="#projects"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-brand-600 text-white text-sm font-semibold px-6 py-3 rounded-xl shadow-sm hover:bg-brand-700 hover:-translate-y-px transition-all no-underline"
              >
                See my work
              </a>
              <a
                href="mailto:abikilborn@gmail.com"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 bg-white text-stone-900 text-sm font-semibold px-6 py-3 rounded-xl border border-stone-300 shadow-xs hover:bg-stone-50 hover:-translate-y-px transition-all no-underline"
              >
                Let's talk
              </a>
            </div>

          </div>

          <div className="px-2 sm:px-8 lg:px-0">
            <HeroScreens />
          </div>
        </div>
      </section>

      {/* Scrolling skills */}
      <div className="border-y border-stone-200 bg-white overflow-hidden py-3">
        <div className="animate-marquee flex w-max">
          {scrollCopies.map((copyIndex) => (
            <ul key={copyIndex} aria-hidden={copyIndex > 0} className="flex">
              {skillList.map((skillName) => (
                <li key={skillName} className="text-[0.8rem] font-medium text-stone-500 px-7 border-r border-stone-200 whitespace-nowrap leading-none">
                  {skillName}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </>
  );
}
