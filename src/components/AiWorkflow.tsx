import { FaTerminal } from 'react-icons/fa'
import { SiClaude, SiOpenai } from 'react-icons/si'

const tools = [
  { name: 'Claude Code', icon: SiClaude, color: '#D97757' },
  { name: 'Codex', icon: SiOpenai, color: 'currentColor' },
  { name: 'T3 Code', icon: FaTerminal, color: 'currentColor' },
]

const steps = [
  { title: 'Plan', description: 'Claude Opus plans the work and assigns each task.' },
  { title: 'Build', description: 'Claude Sonnet writes the code and fixes.' },
  { title: 'Review', description: 'Codex reviews it, so the code is checked by a different model from the one that wrote it.' },
  { title: 'Approve', description: 'I test the result and approve it before it ships.' },
]

function AiWorkflow() {
  return (
    <div className="surface-card mt-16 p-6 md:p-8">
      <h3 className="text-center text-2xl font-semibold text-gray-800 dark:text-gray-100">AI-Assisted Development</h3>
      <p className="mx-auto mt-3 max-w-2xl text-center text-gray-600 dark:text-gray-300">
        I created a structured workflow for using several AI coding tools together. I configured skills and rules for the agents, and each model has one job.
      </p>

      <ul className="mt-5 flex flex-wrap justify-center gap-2">
        {tools.map(({ name, icon: Icon, color }) => (
          <li key={name} className="flex items-center gap-2 rounded-full bg-gray-100 px-4 py-2 font-medium text-gray-700 dark:bg-gray-700 dark:text-gray-200">
            <Icon className="shrink-0 text-lg" style={{ color }} />
            {name}
          </li>
        ))}
      </ul>

      <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <li key={step.title} className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/80">
            <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
              <span className="text-sky-700 dark:text-sky-300">{index + 1}.</span> {step.title}
            </h4>
            <p className="mt-2 text-gray-600 dark:text-gray-300">{step.description}</p>
          </li>
        ))}
      </ol>
    </div>
  )
}

export default AiWorkflow
