import { Link } from '@tanstack/react-router'
import type { ProjectCaseStudy } from '@/data/projects'
import { RedCircle } from './RedPenMarks'

export function CaseFileSheet({ project }: { project: ProjectCaseStudy }) {
  const { reel } = project

  return (
    <article className="sheet">
      <header className="sheet-head mono">
        <span>{reel.caseNumber}</span>
        <span>{project.role}</span>
      </header>
      <p className="mono kicker">The wall</p>
      <h4 className="sheet-h">{reel.wallHeadline}</h4>
      <p className="sheet-p">{reel.wallBody}</p>
      <ol className="calls">
        <li className="x">
          <span className="t pen-strike">{reel.rejectedA}</span>
        </li>
        <li className="x">
          <span className="t pen-strike">{reel.rejectedB}</span>
        </li>
        <li className="o">
          <span className="t">
            {reel.acceptedPrefix}
            <b className="pen-circle">
              {reel.acceptedHighlight}
              <RedCircle />
            </b>
            {reel.acceptedSuffix}
          </span>
        </li>
      </ol>
      <p className="sheet-cost">
        <span className="mono">Cost —</span> {reel.cost}
      </p>
      <dl className="metrics">
        {reel.metrics.map((metric) => (
          <div key={metric.label}>
            <dt>
              {metric.prefix ?? ''}
              <span data-count={metric.value} data-dec={metric.decimals ?? 0}>
                0
              </span>
            </dt>
            <dd>{metric.label}</dd>
          </div>
        ))}
      </dl>
      <Link
        to="/work/$slug"
        params={{ slug: project.slug }}
        className="sheet-link mono"
        data-cursor="Read"
      >
        Read the case file ↗
      </Link>
    </article>
  )
}
