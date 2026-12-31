import TapedPrint, { HandNote } from '@/components/TapedPrint'
import myResume from '@/assets/pdfs/Abigail_Kilborn_Resume.pdf'
import abiPhoto from '@/assets/imgs/abi.webp'

const bioParagraphs = [
  'I graduated from Western Oregon University in 2020 with a degree in computer science and went straight to work at a startup. That’s where I found out I could do both design and development in the same job, and I’ve been doing both ever since.',
  'I usually build the things I design. It helps a lot, because I know what will be hard to code while I’m still in Figma, and I know why the design works the way it does when I’m writing the code.',
  'Outside of work, I like to scrapbook, read and spend time with my husband and our baby.',
]

// Top of the stack first
const bookStack = [
  { bookTitle: 'Throne of Glass', bookAuthor: 'Sarah J. Maas', spineStyle: 'w-[78%] ml-[9%] bg-brand-200 text-stone-900' },
  { bookTitle: 'The Night We Met', bookAuthor: 'Abby Jimenez', spineStyle: 'w-[92%] ml-[2%] bg-brand-700 text-white' },
  { bookTitle: 'In His Presence', bookAuthor: 'E.W. Kenyon', spineStyle: 'w-[84%] ml-[7%] bg-brand-900 text-white' },
]

const outlineButton = 'inline-flex items-center min-h-12 bg-white text-stone-900 font-semibold px-6 rounded-xl border border-stone-300 hover:bg-stone-50 transition-colors no-underline'

export default function About() {
  return (
    <section id="about" className="bg-white overflow-hidden">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-[1.3fr_1fr] gap-14 lg:gap-18 items-start">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl leading-[1.08] text-balance mb-6">We’d make a great team!</h2>
          <div className="space-y-4 mb-7 max-w-[36em]">
            {bioParagraphs.map((bioText) => (
              <p key={bioText} className="text-[1.06rem] text-stone-700 leading-relaxed">{bioText}</p>
            ))}
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="mailto:abikilborn@gmail.com" className="inline-flex items-center min-h-12 bg-brand-600 text-white font-semibold px-6 rounded-xl hover:bg-brand-700 transition-colors no-underline">Email me</a>
            <a href="https://www.linkedin.com/in/abigail-kilborn-8170521ab/" target="_blank" rel="noreferrer" className={outlineButton}>LinkedIn</a>
            <a href="https://github.com/abikilborn" target="_blank" rel="noreferrer" className={outlineButton}>GitHub</a>
            <a href={myResume} download="Abigail_Kilborn_Resume.pdf" className={outlineButton}>Resume</a>
          </div>
        </div>

        <div>
          <TapedPrint imageSrc={abiPhoto} altText="Abi Kilborn outside in front of fall leaves" tiltAngle={2.2} tapeColor="yellow" captionText="me, not at my desk" className="w-[72%] max-w-[270px] mx-auto mb-13" />

          <HandNote className="text-3xl text-brand-700 mb-3">what I’m reading</HandNote>
          <ul className="border-b-[3px] border-stone-900">
            {bookStack.map((bookEntry) => (
              <li key={bookEntry.bookTitle} className={`book-spine h-[46px] px-4 flex items-center justify-between gap-2.5 whitespace-nowrap ${bookEntry.spineStyle}`}>
                <span className="font-[family-name:var(--font-display)] text-[0.94rem]">{bookEntry.bookTitle}</span>
                <span className="text-[0.82rem] font-medium">{bookEntry.bookAuthor}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
