import { Link } from 'react-router-dom'
import { getNextPath } from '@/data/caseStudies'

export default function CaseStudyFooter({ currentSlug }) {
  return (
    <div className="max-w-[1100px] mx-auto px-6 md:px-8 py-20 flex flex-col md:flex-row md:items-center justify-between gap-6">
      <div>
        <h2 className="font-[family-name:var(--font-display)] text-2xl md:text-3xl mb-1.5">Like what you see?</h2>
        <p className="text-stone-600">I’m open to front-end dev and UX/UI roles. Let’s chat.</p>
      </div>
      <div className="flex items-center gap-3">
        <Link to={getNextPath(currentSlug)} className="inline-flex items-center min-h-12 bg-white text-stone-900 font-semibold px-6 rounded-xl border border-stone-300 hover:bg-stone-50 transition-colors no-underline">
          Next case study
        </Link>
        <a href="mailto:abikilborn@gmail.com" className="inline-flex items-center min-h-12 bg-brand-600 text-white font-semibold px-6 rounded-xl hover:bg-brand-700 transition-colors no-underline">
          Let’s talk
        </a>
      </div>
    </div>
  )
}
