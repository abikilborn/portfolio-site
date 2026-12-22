import myResume from '../assets/pdfs/Abigail_Kilborn_Resume.pdf'

export default function About() {

  return (
    <div className="bg-white border-y border-stone-200">
      <div id="about" className="max-w-[1100px] mx-auto px-6 md:px-8 py-20">
      <div className="mb-10">
        <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold tracking-tight">
          We'd make a great team!
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-12 lg:gap-16 items-start">

        {/* Left: bio */}
        <div className="space-y-4">
          {[
            `I'm a front-end developer and UX/UI designer based in Colorado. I graduated from Western Oregon University in 2020 with a BS in Computer Science and went straight to work at a startup. That's where I found out I could do both design and development in the same job, and I've been doing both ever since.`,
            `I usually build the things I design. It helps a lot, because I know what will be hard to code while I'm still in Figma, and I know why the design works the way it does when I'm writing the code.`,
            `Outside of work, I like to scrapbook, read and spend time with my husband and our baby.`,
          ].map((p, i) => (
            <p key={i} className="text-[0.93rem] text-stone-500 leading-[1.75]">{p}</p>
          ))}
        </div>

        {/* Right: contact card */}
        <div>
          <div className="bg-white border border-stone-200 rounded-2xl p-7 shadow-sm sticky top-20">
            <a href="mailto:abikilborn@gmail.com"
              className="block text-center text-sm font-semibold text-brand-600 bg-brand-50 border border-brand-100 rounded-xl py-3 mb-3 hover:bg-brand-100 hover:-translate-y-px transition-all no-underline">
              abikilborn@gmail.com
            </a>

            <div className="grid grid-cols-2 gap-2 mb-3">
              {[
                { label: 'LinkedIn', href: 'https://www.linkedin.com/in/abigail-kilborn-8170521ab/' },
                { label: 'GitHub',   href: 'https://github.com/abikilborn' },
              ].map(b => (
                <a key={b.label} href={b.href} target="_blank" rel="noreferrer"
                  className="text-center text-[0.75rem] font-semibold text-stone-700 bg-white border border-stone-200 py-2.5 rounded-lg hover:bg-stone-50 transition-colors no-underline">
                  {b.label}
                </a>
              ))}
            </div>

            <a href={myResume} download="Abigail_Kilborn_Resume.pdf"
              className="flex items-center justify-center gap-1.5 w-full text-[0.75rem] font-semibold text-stone-700 bg-white border border-stone-200 py-2.5 rounded-lg hover:bg-stone-50 transition-colors no-underline">
              Download Resume
            </a>

            <hr className="border-stone-100 my-5" />
            <p className="text-center text-[0.7rem] text-stone-400">BS Computer Science, Western Oregon University, 2020</p>
          </div>
        </div>

      </div>
    </div>
    </div>
  )
}
