
const design = [
  { title: 'Start with the people closest to users', text: 'I work with customer support and account reps to learn what users actually struggle with, what they care about and what they ignore.' },
  { title: 'Map the flow before the screens', text: 'User flows come first, built around how the audience thinks about the task, not how the database is shaped.' },
  { title: 'Design with the build in mind', text: 'In Figma I design real components, states and mobile layouts, so nothing gets reinvented during development.' },
  { title: 'Review early, with both sides', text: 'Designs go back to support and engineering before build, so feedback lands while it’s still cheap to change.' },
]

const development = [
  { title: 'Plan the structure while designing', text: 'By the time a design is done, I already know which components, props and data it needs.' },
  { title: 'Build on shared components', text: 'Reusable components and shared partials instead of one-off markup, so new features stay consistent and the codebase gets smaller, not bigger.' },
  { title: 'Ship it solid', text: 'Consistent validation, accessible markup, responsive layouts and end-to-end tests with Cypress.' },
  { title: 'Keep the codebase healthy', text: 'I review code, mentor developers on UI standards and remove what’s no longer needed, like old parallel flows.' },
]

function Column({ label, steps, dark }) {
  return (
    <div className={`rounded-2xl p-6 md:p-8 border ${dark ? 'bg-stone-900 border-stone-900' : 'bg-white border-stone-200'}`}>
      <h3 className={`font-[family-name:var(--font-display)] text-2xl mb-6 ${dark ? 'text-stone-50' : 'text-stone-900'}`}>{label}</h3>
      <ul className="space-y-5">
        {steps.map((s) => (
          <li key={s.title}>
              <h4 className={`text-[0.95rem] font-semibold mb-1 ${dark ? 'text-stone-50' : 'text-stone-900'}`}>{s.title}</h4>
              <p className={`text-sm leading-relaxed ${dark ? 'text-stone-400' : 'text-stone-500'}`}>{s.text}</p>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Process() {

  return (
    <div id="process" className="max-w-[1100px] mx-auto px-6 md:px-8">
      <div className="border-t border-stone-200 py-20">
        <div className="mb-10">
          <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-5xl font-bold tracking-tight">
            How I work
          </h2>
          <p className="text-stone-500 text-[0.95rem] mt-2 max-w-lg leading-relaxed">
            I usually work on a feature from start to finish, from talking with support about what users need to designing it in Figma and building it.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Column label="Design" steps={design} />
          <Column label="Development" steps={development} dark />
        </div>
      </div>
    </div>
  )
}
