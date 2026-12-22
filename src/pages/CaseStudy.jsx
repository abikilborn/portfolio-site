import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { caseStudies, getCaseStudy } from '../data/caseStudies'
import { BrowserFrame, Collage, PhoneFrame, Shot } from '../components/Frames'

function Chapter({ title, text }) {
  return (
    <div className="pt-24 mb-10 max-w-3xl">
      <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-[2.6rem] leading-[1.1] font-bold tracking-tight mb-4">{title}</h2>
      <p className="text-[1.02rem] text-stone-500 leading-relaxed">{text}</p>
    </div>
  )
}

function Compare({ before, after }) {
  const label = 'text-sm font-semibold mb-3'
  return (
    <div className="grid grid-cols-1 md:grid-cols-[0.85fr_1fr] gap-6 md:gap-8 items-start">
      <div>
        <p className={`${label} text-stone-400`}>Before</p>
        <BrowserFrame img={before} />
      </div>
      <div>
        <p className={`${label} text-brand-600`}>After</p>
        <BrowserFrame img={after} className="shadow-lg shadow-brand-900/5" />
      </div>
    </div>
  )
}

function Changes({ items }) {
  return (
    <div className="mt-10">
      <p className="text-sm font-semibold text-stone-900 mb-2">What changed</p>
      <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-px bg-stone-200 border border-stone-200 rounded-2xl overflow-hidden">
        {items.map((item, i) => (
          <li key={item.title} className="bg-white p-6">
            <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-brand-50 text-brand-600 text-[0.7rem] font-bold mb-3">{i + 1}</span>
            <h3 className="text-[0.95rem] font-semibold text-stone-900 mb-1.5">{item.title}</h3>
            <p className="text-sm text-stone-500 leading-relaxed">{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Showcase({ title, text, main, phone }) {
  return (
    <div className="mt-16 mb-12 bg-white border border-stone-200 rounded-3xl p-6 md:p-10">
      <div className="max-w-2xl mb-8">
        <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold tracking-tight mb-3">{title}</h3>
        <p className="text-[0.95rem] text-stone-500 leading-relaxed">{text}</p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_250px] gap-8 items-start">
        <div>
          <p className="text-sm font-semibold text-stone-900 mb-2">Page builder</p>
          <BrowserFrame img={main} />
        </div>
        <div className="max-w-[250px] mx-auto w-full">
          <p className="text-sm font-semibold text-stone-900 mb-2">Mobile<span className="hidden lg:inline"> (scroll it)</span></p>
          <PhoneFrame img={phone} />
        </div>
      </div>
    </div>
  )
}

function Feature({ title, text, images }) {
  return (
    <div className="mt-16 bg-white border border-stone-200 rounded-3xl p-6 md:p-10 grid grid-cols-1 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] gap-8 lg:gap-12 items-center">
      <div>
        <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold tracking-tight mb-3">{title}</h3>
        <p className="text-[0.95rem] text-stone-500 leading-relaxed">{text}</p>
      </div>
      <div className="bg-stone-100 rounded-2xl p-5 md:p-8 flex flex-col sm:flex-row items-center justify-center gap-6">
        {images.map((img) => <Shot key={img.src} img={img} className="drop-shadow-sm" />)}
      </div>
    </div>
  )
}

function Spotlight({ img, items }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] gap-8 lg:gap-12 items-start">
      <BrowserFrame
        img={img}
        pins={items.every((it) => it.x != null) ? items : null}
        className="shadow-lg shadow-brand-900/5"
      />
      <ol className="divide-y divide-stone-200 border-y border-stone-200">
        {items.map((item, i) => (
          <li key={item.title} className="flex gap-3.5 py-4">
            <span className="shrink-0 mt-0.5 w-6 h-6 rounded-md bg-brand-50 text-brand-600 text-[0.7rem] font-bold flex items-center justify-center">{i + 1}</span>
            <div>
              <h3 className="text-[0.95rem] font-semibold text-stone-900 mb-1">{item.title}</h3>
              <p className="text-sm text-stone-500 leading-relaxed">{item.text}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  )
}

// Compact "before" summary: a few numbers and the old step order
function OldFlow({ tally, steps }) {
  return (
    <div className="mt-12 pt-10 border-t border-stone-200 grid grid-cols-1 lg:grid-cols-[auto_minmax(0,1fr)] gap-8 lg:gap-14 items-center">
      <dl className="grid grid-cols-3 gap-6 lg:gap-10">
        {tally.map((t) => (
          <div key={t.label} className="max-w-[130px]">
            <dt className="sr-only">{t.label}</dt>
            <dd className="text-4xl font-bold tracking-tight text-stone-900 leading-none mb-1.5">{t.value}</dd>
            <dd aria-hidden="true" className="text-[0.75rem] text-stone-500 leading-snug">{t.label}</dd>
          </div>
        ))}
      </dl>
      <div>
        <p className="text-sm font-semibold text-stone-900 mb-3">The old wizard</p>
        <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-1.5">
              <span className="inline-flex items-center gap-2 text-[0.8rem] font-medium text-stone-600 bg-stone-50 border border-stone-200 rounded-full pl-1 pr-3 py-1">
                <span className="w-5 h-5 rounded-full bg-white border border-stone-200 text-[0.65rem] font-bold text-stone-500 flex items-center justify-center">{i + 1}</span>
                {step}
              </span>
              {i < steps.length - 1 && <span aria-hidden="true" className="text-stone-300 text-xs">→</span>}
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}

// Design + code split shown under the case study header
function Split({ design, code }) {
  const item = 'flex gap-2.5 text-sm leading-relaxed'
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
      <div className="bg-white border border-stone-200 rounded-2xl p-6">
        <p className="text-lg font-semibold text-stone-900 mb-4">Design</p>
        <ul className="space-y-2.5">
          {design.map((d) => <li key={d} className={`${item} text-stone-600`}><span className="shrink-0 mt-[0.5rem] w-1.5 h-1.5 rounded-full bg-brand-400" />{d}</li>)}
        </ul>
      </div>
      <div className="bg-stone-900 border border-stone-900 rounded-2xl p-6">
        <p className="text-lg font-semibold text-stone-50 mb-4">Code</p>
        <ul className="space-y-2.5">
          {code.map((c) => <li key={c} className={`${item} text-stone-300`}><span className="shrink-0 mt-[0.5rem] w-1.5 h-1.5 rounded-full bg-brand-300" />{c}</li>)}
        </ul>
      </div>
    </div>
  )
}

// Front-end talking points: what went into the code, not just the screens
function Build({ title, text, points }) {
  return (
    <div className="mt-24 bg-white border border-stone-200 rounded-3xl p-6 md:p-10">
      <div className="max-w-2xl mb-8">
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-3">{title}</h2>
        <p className="text-[0.95rem] text-stone-500 leading-relaxed">{text}</p>
      </div>
      <ul className={`grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-6 ${points.length % 3 === 0 ? 'lg:grid-cols-3' : ''}`}>
        {points.map((pt) => (
          <li key={pt.title} className="border-t border-stone-200 pt-4">
            <p className="font-semibold text-stone-900 mb-1">
              {pt.title}
            </p>
            <p className="text-sm text-stone-600 leading-relaxed">{pt.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

function NoteList({ notes, tone }) {
  const dot = tone === 'before' ? 'bg-red-500' : 'bg-brand-600'
  return (
    <ol className="mt-4 space-y-2.5">
      {notes.map((n, i) => (
        <li key={n.text} className="flex gap-3 text-sm text-stone-600 leading-relaxed">
          <span className={`shrink-0 mt-px w-5 h-5 rounded-full ${dot} text-white text-[0.65rem] font-bold flex items-center justify-center`}>{i + 1}</span>
          {n.text}
        </li>
      ))}
    </ol>
  )
}

// Before/after with numbered markers on both screenshots
function Annotated({ before, after }) {
  const label = 'text-sm font-semibold mb-3'
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 items-start">
      <div>
        <p className={`${label} text-red-600`}>Before: where it caused friction</p>
        <BrowserFrame img={before.img} pins={before.notes} tone="before" />
        <NoteList notes={before.notes} tone="before" />
      </div>
      <div>
        <p className={`${label} text-brand-600`}>After: how the design fixes it</p>
        <BrowserFrame img={after.img} pins={after.notes} tone="after" className="shadow-lg shadow-brand-900/5" />
        <NoteList notes={after.notes} tone="after" />
      </div>
    </div>
  )
}

// Who the design serves, framed as jobs to be done
function Jobs({ title, text, groups, note }) {
  return (
    <div className="pt-20">
      <div className="max-w-2xl mb-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-3">{title}</h2>
        {text && <p className="text-[0.95rem] text-stone-500 leading-relaxed">{text}</p>}
      </div>
      <div className={`grid grid-cols-1 gap-4 ${groups.length > 1 ? 'md:grid-cols-2' : ''}`}>
        {groups.map((g) => (
          <div key={g.who} className="bg-white border border-stone-200 rounded-2xl p-6">
            <p className="text-sm font-semibold text-stone-900 mb-4">{g.who}</p>
            <ul className="space-y-3 list-disc pl-4 marker:text-stone-400">
              {g.jobs.map((j) => (
                <li key={j} className="text-sm text-stone-600 leading-relaxed">{j}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      {note && <p className="text-xs text-stone-400 mt-3">{note}</p>}
    </div>
  )
}

// Before/after user flow, drawn as step boxes
function FlowLane({ lane }) {
  const bad = lane.tone === 'before'
  return (
    <div>
      <p className={`text-sm font-semibold mb-3 ${bad ? 'text-red-600' : 'text-brand-600'}`}>
        {lane.label}
      </p>
      <ol className="flex flex-col lg:flex-row lg:items-stretch gap-2">
        {lane.steps.map((st, i) => (
          <li key={st.title} className="flex flex-col lg:flex-row items-stretch gap-2 lg:flex-1 min-w-0">
            <div className={`flex-1 rounded-xl border p-4 ${st.flag ? (bad ? 'border-red-300 bg-red-50' : 'border-brand-300 bg-brand-50') : 'border-stone-200 bg-white'}`}>
              <p className="text-xs font-semibold text-stone-500 mb-1">{i + 1}</p>
              <p className="text-sm font-semibold text-stone-900 leading-snug mb-1">{st.title}</p>
              {st.text && <p className="text-xs text-stone-500 leading-relaxed">{st.text}</p>}
              {st.items && (
                <ul className="mt-2 space-y-1">
                  {st.items.map((it) => (
                    <li key={it.label} className={`text-xs rounded-md px-2 py-1 ${it.flag ? 'bg-brand-600 text-white font-semibold' : 'bg-stone-100 text-stone-600'}`}>{it.label}</li>
                  ))}
                </ul>
              )}
              {st.flag && <p className={`mt-2 text-[0.7rem] font-semibold ${bad ? 'text-red-600' : 'text-brand-700'}`}>{st.flag}</p>}
            </div>
            {i < lane.steps.length - 1 && (
              <span aria-hidden="true" className="self-center text-stone-300 text-sm lg:px-0.5"><span className="lg:hidden">↓</span><span className="hidden lg:inline">→</span></span>
            )}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Flow({ title, text, lanes, note }) {
  return (
    <div className="pt-20">
      <div className="max-w-2xl mb-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-3">{title}</h2>
        {text && <p className="text-[0.95rem] text-stone-500 leading-relaxed">{text}</p>}
      </div>
      <div className="bg-stone-100/70 border border-stone-200 rounded-3xl p-5 md:p-8 space-y-8">
        {lanes.map((lane) => <FlowLane key={lane.label} lane={lane} />)}
      </div>
      {note && <p className="text-xs text-stone-400 mt-3">{note}</p>}
    </div>
  )
}

// Where the answers to organizers' questions live, before vs after
function Answers({ title, text, items }) {
  return (
    <div className="mt-16">
      <div className="max-w-2xl mb-6">
        <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold tracking-tight mb-3">{title}</h3>
        {text && <p className="text-[0.95rem] text-stone-500 leading-relaxed">{text}</p>}
      </div>
      <div className="border border-stone-200 rounded-2xl overflow-hidden bg-white divide-y divide-stone-200">
        <div className="hidden md:grid grid-cols-[1.1fr_1fr_1.3fr] gap-6 px-6 py-3 bg-stone-50 text-sm font-semibold ">
          <span className="text-stone-500">Organizer's question</span>
          <span className="text-red-600">Before</span>
          <span className="text-brand-600">After</span>
        </div>
        {items.map((it) => (
          <div key={it.q} className="grid grid-cols-1 md:grid-cols-[1.1fr_1fr_1.3fr] gap-1.5 md:gap-6 px-6 py-4">
            <p className="text-sm font-semibold text-stone-900">“{it.q}”</p>
            <p className="text-sm text-stone-500"><span className="md:hidden font-semibold text-red-600">Before: </span>{it.before}</p>
            <p className="text-sm text-stone-700"><span className="md:hidden font-semibold text-brand-600">After: </span>{it.after}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

// Design decisions with the reasoning and the road not taken
function Decisions({ items }) {
  return (
    <div className="mt-24">
      <div className="max-w-2xl mb-6">
        <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight">Why it works this way</h2>
      </div>
      <ol className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((d) => (
          <li key={d.title} className="bg-white border border-stone-200 rounded-2xl p-6">
            <h3 className="text-base font-semibold text-stone-900 mb-2">{d.title}</h3>
            <p className="text-sm text-stone-600 leading-relaxed mb-3">{d.why}</p>
            <p className="text-xs text-stone-500 leading-relaxed border-t border-stone-100 pt-3">
              <span className="font-semibold text-stone-700">Instead of: </span>{d.instead}
            </p>
          </li>
        ))}
      </ol>
    </div>
  )
}

function Block({ block }) {
  switch (block.type) {
    case 'chapter': return <Chapter {...block} />
    case 'compare': return <Compare {...block} />
    case 'changes': return <Changes {...block} />
    case 'showcase': return <Showcase {...block} />
    case 'feature': return <Feature {...block} />
    case 'spotlight': return <Spotlight {...block} />
    case 'build': return <Build {...block} />
    case 'annotated': return <Annotated {...block} />
    case 'jobs': return <Jobs {...block} />
    case 'flow': return <Flow {...block} />
    case 'answers': return <Answers {...block} />
    case 'decisions': return <Decisions {...block} />
    default: return null
  }
}

export default function CaseStudyPage() {
  const { slug } = useParams()
  const study = getCaseStudy(slug)
  useEffect(() => { window.scrollTo(0, 0) }, [slug])

  if (!study) return <Navigate to="/" replace />

  const idx = caseStudies.indexOf(study)
  const next = caseStudies[(idx + 1) % caseStudies.length]

  return (
    <main className="pt-24 md:pt-28">
      <div className="max-w-[1100px] mx-auto px-6 md:px-8">

        <Link to="/#projects" className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-400 hover:text-stone-700 hover:bg-stone-100 -ml-3 px-3 py-1.5 rounded-lg transition-colors no-underline mb-8">
          All work
        </Link>

        <header className="mb-10">
          <h1 className="font-[family-name:var(--font-display)] text-[2.6rem] md:text-6xl lg:text-7xl leading-[1.02] font-bold tracking-tight mb-6">
            {study.title}<br />
            {study.titleAccent}
          </h1>
          <p className="text-[1.05rem] text-stone-500 leading-relaxed max-w-2xl">{study.summary}</p>
        </header>

        <dl className="grid grid-cols-2 md:grid-cols-4 gap-y-5 gap-x-6 border-y border-stone-200 py-6 mb-12">
          {study.meta.map((m) => (
            <div key={m.label}>
              <dt className="text-xs font-semibold text-stone-500 mb-1">{m.label}</dt>
              <dd className="text-sm font-medium text-stone-800 leading-snug">{m.value}</dd>
            </div>
          ))}
        </dl>

        {study.split && <Split {...study.split} />}

        <div className="">
          <Collage {...study.collage} className="aspect-[4/3] md:aspect-[16/9]" />
        </div>
      </div>

      {/* Problem */}
      <section className="bg-white border-y border-stone-200 mt-20">
        <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-16 md:py-20 grid grid-cols-1 lg:grid-cols-[0.8fr_1.4fr] gap-10 lg:gap-16">
          <div>
            <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-4">{study.problem.title}</h2>
            <p className="text-[0.95rem] text-stone-500 leading-relaxed">{study.problem.text}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {study.problem.groups.map((g) => (
              <div key={g.label} className="bg-stone-50 border border-stone-200 rounded-2xl p-6">
                <p className="text-sm font-semibold text-stone-900 mb-4">{g.label}</p>
                <ul className="space-y-3">
                  {g.items.map((item) => (
                    <li key={item} className="flex gap-2.5 text-sm text-stone-500 leading-relaxed">
                      <span className="shrink-0 mt-[0.45rem] w-1.5 h-1.5 rounded-full bg-red-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        {study.problem.flow && (
          <div className="max-w-[1100px] mx-auto px-6 md:px-8 pb-16 md:pb-20 -mt-4">
            <OldFlow {...study.problem.flow} />
          </div>
        )}
      </section>

      <div className="max-w-[1100px] mx-auto px-6 md:px-8">
        {study.body.map((block, i) => <Block key={i} block={block} />)}

        {/* Results */}
        <div className="mt-24 bg-stone-900 text-stone-50 rounded-3xl p-8 md:p-12">
          <h2 className="font-[family-name:var(--font-display)] text-3xl md:text-4xl font-bold tracking-tight mb-10 max-w-xl">
            {study.results.title}
          </h2>
          <div className={`grid grid-cols-1 gap-8 md:gap-10 ${study.results.stat ? 'md:grid-cols-[1.3fr_1fr_1fr]' : study.results.items.length === 4 ? 'md:grid-cols-2' : 'md:grid-cols-3'}`}>
            {study.results.stat && (
              <div className="border-t border-brand-400 pt-5">
                <p className="font-[family-name:var(--font-display)] text-6xl md:text-7xl font-semibold tracking-tight text-brand-300 leading-none mb-2">
                  {study.results.stat.value}
                </p>
                <p className="text-xl font-semibold tracking-tight mb-1.5">{study.results.stat.label}</p>
                <p className="text-sm text-stone-400 leading-relaxed">{study.results.stat.text}</p>
              </div>
            )}
            {study.results.items.map((r) => (
              <div key={r.title} className="border-t border-stone-700 pt-5">
                <p className="text-xl font-semibold tracking-tight mb-1.5">{r.title}</p>
                <p className="text-sm text-stone-400 leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 py-20">
          <div>
            <h3 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl font-bold tracking-tight mb-1.5">Like what you see?</h3>
            <p className="text-sm text-stone-500">I'm open to front-end dev and UX/UI roles. Let's chat.</p>
          </div>
          <div className="flex items-center gap-3">
            {next !== study && (
              <Link to={`/work/${next.slug}`} className="inline-flex items-center bg-white text-stone-900 text-sm font-semibold px-5 py-2.5 rounded-xl border border-stone-300 hover:bg-stone-50 transition-colors no-underline">
                Next case study
              </Link>
            )}
            <a href="mailto:abikilborn@gmail.com" className="inline-flex items-center gap-1.5 bg-brand-600 text-white text-sm font-semibold px-5 py-2.5 rounded-xl hover:bg-brand-700 transition-opacity no-underline">
              Let's talk
            </a>
          </div>
        </div>
      </div>
    </main>
  )
}
