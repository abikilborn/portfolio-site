import { HandNote } from "@/components/TapedPrint";

const jobHistory = [
  {
    companyName: "Campaign Nucleus",
    jobDates: "2023 to now",
    jobSummary:
      "I design and build features for a political tech platform, from the first Figma file through production. I redesigned how organizers create and track their events, working closely with our support team and customer reps. I also do code reviews for my peers’ PRs.",
  },
  {
    companyName: "BackIt",
    jobDates: "2022 to 2023",
    jobSummary:
      "I joined an early startup to build the product’s interface from the ground up, and I owned the design system and user flows.",
  },
  {
    companyName: "Veedback",
    jobDates: "2020 to 2022",
    jobSummary:
      "My first professional role, on a video feedback platform. This is where I found out I could do both design and development.",
  },
];

export default function Experience() {
  return (
    <section id="work" className="bg-white">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-14 md:py-18">
        <h2 className="font-[family-name:var(--font-display)] text-[1.65rem] md:text-[2.1rem] leading-tight mb-2">
          Six years of doing both design and development
        </h2>
        <p className="text-[1.06rem] text-stone-700 mb-3">
          Front-End Developer & UX/UI Designer at all three companies
        </p>
        <HandNote className="text-3xl text-brand-700 mb-8">
          just in case AI explodes, I know what I’m doing
        </HandNote>

        <div className="grid grid-cols-1 md:grid-cols-[1.7fr_1fr_1fr] gap-7 md:gap-11">
          {jobHistory.map((jobEntry) => (
            <div
              key={jobEntry.companyName}
              className="border-t-2 border-stone-900 pt-4"
            >
              <h3 className="font-[family-name:var(--font-display)] text-xl mb-0.5">
                {jobEntry.companyName}
              </h3>
              <p className="text-[0.94rem] text-stone-600 mb-2.5">
                {jobEntry.jobDates}
              </p>
              <p className="text-stone-700 leading-relaxed">
                {jobEntry.jobSummary}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
