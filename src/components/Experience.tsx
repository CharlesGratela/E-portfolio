import { useId, useState } from 'react'
import { education, experiences, type Experience as Job } from '../data/experience'

function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2 text-gray-600 dark:text-gray-300">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600 dark:bg-blue-400" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

function JobDrawer({ job, startsOpen }: { job: Job; startsOpen: boolean }) {
  const [isOpen, setIsOpen] = useState(startsOpen)
  const detailsId = useId()

  return (
    <li className="surface-card">
      <div className="group relative flex items-center gap-4 p-6 md:p-8">
        <div className="grid grow gap-3 md:grid-cols-[12rem_1fr] md:gap-10">
          <div>
            <p className="font-semibold text-sky-700 dark:text-sky-300">{job.period}</p>
            {job.location && <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">{job.location}</p>}
          </div>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">
              {/* The ::after covers the whole header, so a click anywhere on it works. */}
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={detailsId}
                onClick={() => setIsOpen((prev) => !prev)}
                className="cursor-pointer text-left after:absolute after:inset-0 after:rounded-[28px] focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-inset focus-visible:after:ring-sky-500"
              >
                {job.role}
              </button>
            </h3>
            <p className="mt-1 font-medium text-gray-600 dark:text-gray-300">{job.company}</p>
          </div>
        </div>
        {/* Once rotated, the arrow sits above the button's click area, so clicks have to pass through it. */}
        <svg
          aria-hidden="true"
          className={`pointer-events-none h-6 w-6 shrink-0 text-slate-500 transition-transform duration-300 group-hover:text-sky-700 motion-reduce:transition-none dark:text-slate-400 dark:group-hover:text-sky-300 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </div>

      {/* Animating the grid row from 0fr to 1fr slides the details open without a fixed height. */}
      <div
        id={detailsId}
        inert={!isOpen}
        className={`grid transition-[grid-template-rows] duration-300 ease-in-out motion-reduce:transition-none ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
      >
        <div className="overflow-hidden">
          <div className="px-6 pb-6 md:pb-8 md:pl-[16.5rem] md:pr-8">
            <BulletList items={job.highlights} />
            {job.projects && (
              <div className="mt-6 space-y-4">
                <h4 className="text-lg font-semibold text-gray-800 dark:text-gray-100">Key Projects</h4>
                {job.projects.map((project) => (
                  <div key={project.name} className="rounded-2xl border border-slate-200/80 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/80">
                    <h5 className="font-semibold text-gray-800 dark:text-gray-100">{project.name}</h5>
                    {project.description && <p className="mt-1 text-gray-600 dark:text-gray-300">{project.description}</p>}
                    <p className="mt-3 text-gray-600 dark:text-gray-300">
                      <span className="font-semibold text-gray-800 dark:text-gray-100">My role:</span> {project.role}
                    </p>
                    <p className="mb-2 mt-3 font-semibold text-gray-800 dark:text-gray-100">Accomplishments:</p>
                    <BulletList items={project.accomplishments} />
                  </div>
                ))}
              </div>
            )}
            {job.technologies && (
              <div className="mt-5 flex flex-wrap gap-2">
                {job.technologies.map((tech) => (
                  <span key={tech} className="rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700 dark:bg-gray-600 dark:text-gray-200">
                    {tech}
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </li>
  )
}

function Experience() {
  return (
    <section id="experience" className="section-shell py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="text-center">
          <span className="section-kicker">Career</span>
          <h2 className="section-title">Experience</h2>
          <p className="section-subtitle mt-4">
            Where I&apos;ve worked and what I&apos;ve been responsible for. Select a role to see the details.
          </p>
        </div>

        <ol className="mt-12 space-y-6">
          {/* The newest job comes first and starts open, so visitors who only skim still see it. */}
          {experiences.map((job, index) => (
            <JobDrawer key={`${job.company}-${job.period}`} job={job} startsOpen={index === 0} />
          ))}
        </ol>

        <div className="surface-card mt-6 grid gap-3 p-6 md:grid-cols-[12rem_1fr] md:gap-10 md:p-8">
          <p className="font-semibold text-sky-700 dark:text-sky-300">Education</p>
          <div>
            <h3 className="text-xl font-semibold text-gray-800 dark:text-gray-100">{education.degree}</h3>
            <p className="mt-1 font-medium text-gray-600 dark:text-gray-300">{education.school}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Experience
