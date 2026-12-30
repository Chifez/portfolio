import { useEffect, useRef } from 'react'
import { Link, createFileRoute, notFound } from '@tanstack/react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { PROJECTS, getProjectBySlug } from '@/data/projects'
import { SITE } from '@/data/site'
import { Nav } from '@/components/Nav'

export const Route = createFileRoute('/work/$slug')({
  loader: ({ params }) => {
    const project = getProjectBySlug(params.slug)
    if (!project) throw notFound()
    const idx = PROJECTS.findIndex((p) => p.slug === project.slug)
    const nextProject = PROJECTS[(idx + 1) % PROJECTS.length]
    return { project, nextProject }
  },
  head: ({ loaderData }) => ({
    meta: [
      {
        title: loaderData
          ? `${loaderData.project.title} — Case File · Emmanuel Nwosu`
          : 'Case File · Emmanuel Nwosu',
      },
      ...(loaderData
        ? [{ name: 'description', content: loaderData.project.deepDive.subtitle }]
        : []),
    ],
  }),
  component: CaseStudyPage,
})

function CaseStudyPage() {
  const { project, nextProject } = Route.useLoaderData()
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.scrollTo(0, 0)
    const root = rootRef.current
    if (!root) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) return

    gsap.registerPlugin(ScrollTrigger)

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
    lenis.on('scroll', ScrollTrigger.update)
    const rafTick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(rafTick)
    gsap.ticker.lagSmoothing(0)

    const cleanups: Array<() => void> = []

    const ctx = gsap.context(() => {
      gsap.set('.pen-strike', { '--p': '0%' })

      gsap.from('.cs-hero-in > *', {
        y: 26,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: 'expo.out',
      })

      gsap.utils.toArray<HTMLElement>('.cs-reveal').forEach((el) => {
        gsap.from(el, {
          y: 28,
          autoAlpha: 0,
          duration: 0.85,
          ease: 'expo.out',
          scrollTrigger: { trigger: el, start: 'top 86%' },
        })
      })

      gsap.utils.toArray<HTMLElement>('.pen-strike').forEach((el) => {
        gsap.to(el, {
          '--p': '100%',
          duration: 0.7,
          ease: 'power2.inOut',
          scrollTrigger: { trigger: el, start: 'top 82%' },
        })
      })

      const nav = root.querySelector<HTMLElement>('.nav')
      const darkEls = Array.from(
        root.querySelectorAll<HTMLElement>('.cs-hero, .cs-quote, .cs-next'),
      )
      const syncNavTheme = () => {
        if (!nav) return
        nav.classList.toggle(
          'is-dark',
          darkEls.some((el) => {
            const r = el.getBoundingClientRect()
            return r.top <= 40 && r.bottom >= 40
          }),
        )
      }

      let navHidden = false
      lenis.on('scroll', ({ direction, scroll }: { direction: number; scroll: number }) => {
        syncNavTheme()
        if (!nav) return
        const hide = direction === 1 && scroll > 140
        if (hide !== navHidden) {
          navHidden = hide
          gsap.to(nav, { yPercent: hide ? -110 : 0, duration: 0.55, ease: 'expo.out' })
        }
      })

      window.addEventListener('scroll', syncNavTheme, { passive: true })
      cleanups.push(() => window.removeEventListener('scroll', syncNavTheme))
      syncNavTheme()

      gsap.to('.chapter-bar i', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: { start: 0, end: 'max', scrub: true },
      })

      ScrollTrigger.refresh()
    }, root)

    return () => {
      cleanups.forEach((fn) => fn())
      ctx.revert()
      gsap.ticker.remove(rafTick)
      lenis.destroy()
    }
  }, [project.slug])

  const { deepDive } = project

  return (
    <div ref={rootRef}>
      <Nav mode="case-study" chapterNumber={project.reel.caseNumber} chapterTitle={project.title} />

      <main>
        {/* ============ HERO ============ */}
        <header className="cs-hero">
          <div className="cs-bg" aria-hidden="true">
            {project.media.type === 'video' ? (
              <video
                src={project.media.src}
                poster={project.media.poster}
                muted
                loop
                playsInline
                autoPlay
              />
            ) : (
              <img src={project.media.src} alt="" />
            )}
          </div>
          <div className="cs-hero-in">
            <Link to="/" className="cs-back mono">
              ← Back to all systems
            </Link>
            <p className="mono cs-eyebrow">
              <span>
                {project.reel.caseNumber} · {project.tags}
              </span>
              <span className={`status-pill status-pill-dark ${project.isLive ? 'is-live' : ''}`}>
                {project.isLive && <i className="status-dot" aria-hidden="true" />}
                {project.statusBadge}
              </span>
            </p>
            <h1 className="cs-title">{project.title}</h1>
            <p className="cs-sub">{deepDive.subtitle}</p>
          </div>

          <dl className="cs-meta">
            <div>
              <dt className="mono">Role</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt className="mono">Stack</dt>
              <dd>{project.stack}</dd>
            </div>
            <div>
              <dt className="mono">Status</dt>
              <dd>{project.status}</dd>
            </div>
            {(project.repoUrl || project.liveUrl) && (
              <div>
                <dt className="mono">Links</dt>
                <dd style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  {project.repoUrl && (
                    <a href={project.repoUrl} target="_blank" rel="noreferrer">
                      {project.repoLabel ?? 'Repository'} ↗
                    </a>
                  )}
                  {project.liveUrl && (
                    <a href={project.liveUrl} target="_blank" rel="noreferrer">
                      Live site ↗
                    </a>
                  )}
                </dd>
              </div>
            )}
          </dl>
        </header>

        <div className="cs-body">
          {/* ============ WHY ============ */}
          <section className="cs-sec">
            <div className="cs-grid">
              <p className="mono label">01 — Context</p>
              <div>
                <h2 className="cs-h2 cs-reveal">Why it had to exist.</h2>
                <div className="cs-prose cs-reveal">
                  {deepDive.why.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>
                {deepDive.attributionNote && (
                  <p className="cs-note cs-reveal">{deepDive.attributionNote}</p>
                )}
                {deepDive.gallery && deepDive.gallery.length > 0 && (
                  <div className="cs-gallery cs-reveal">
                    {deepDive.gallery.map((shot) => (
                      <figure key={shot.src} className="cs-shot">
                        <img src={shot.src} alt={shot.alt} />
                        <figcaption className="mono">{shot.caption}</figcaption>
                      </figure>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* ============ PULL QUOTE ============ */}
          <section className="cs-quote">
            <p className="cs-reveal">{deepDive.pullQuote}</p>
          </section>

          {/* ============ CONSTRAINTS ============ */}
          <section className="cs-sec">
            <div className="cs-grid">
              <p className="mono label">02 — Constraints</p>
              <div>
                <h2 className="cs-h2 cs-reveal">What shaped the answer.</h2>
                <dl className="cs-kv cs-reveal">
                  {deepDive.constraints.map((item) => (
                    <div key={item.label} className="cs-kv-row">
                      <dt className="mono">{item.label}</dt>
                      <dd>{item.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </section>

          {/* ============ ARCHITECTURE ============ */}
          <section className="cs-sec">
            <div className="cs-grid">
              <p className="mono label">03 — Architecture</p>
              <div>
                <h2 className="cs-h2 cs-reveal">The shape of the system.</h2>
                <ol className="cs-flow">
                  {deepDive.architectureSteps.map((s) => (
                    <li key={s.step} className="cs-reveal">
                      <span className="mono">{s.step}</span>
                      <h3>{s.title}</h3>
                      <p>{s.detail}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </section>

          {/* ============ ADRS ============ */}
          <section className="cs-sec">
            <div className="cs-grid">
              <p className="mono label">04 — Decisions</p>
              <div>
                <h2 className="cs-h2 cs-reveal">Architecture decision records.</h2>
                <div className="cs-adrs">
                  {deepDive.adrs.map((adr) => (
                    <article key={adr.id} className="cs-adr cs-reveal">
                      <header className="cs-adr-head mono">
                        <span>{adr.id}</span>
                        <span>Status · Accepted</span>
                      </header>
                      <h3>{adr.title}</h3>
                      <p className="cs-adr-ctx">{adr.context}</p>
                      <div className="cs-opts">
                        <div className="cs-opt cs-opt-win">
                          <span className="cs-opt-tag mono">Accepted</span>
                          <h4>{adr.accepted.name}</h4>
                          <p>{adr.accepted.reason}</p>
                        </div>
                        <div className="cs-opt cs-opt-lose">
                          <span className="cs-opt-tag mono">Rejected</span>
                          <h4>
                            <span className="pen-strike">{adr.rejected.name}</span>
                          </h4>
                          <p>{adr.rejected.reason}</p>
                        </div>
                      </div>
                      <p className="cs-adr-cost">
                        <span className="mono">Cost — </span>
                        {adr.cost}
                      </p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ============ INCIDENTS ============ */}
          <section className="cs-sec">
            <div className="cs-grid">
              <p className="mono label">05 — Failure modes</p>
              <div>
                <h2 className="cs-h2 cs-reveal">Where it broke.</h2>
                <div className="cs-incidents">
                  {deepDive.incidents.map((inc) => (
                    <article key={inc.title} className="cs-inc cs-reveal">
                      <span className="mono">{inc.tag}</span>
                      <h3>{inc.title}</h3>
                      <p>{inc.body}</p>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* ============ MEASURED VS TARGET ============ */}
          <section className="cs-sec">
            <div className="cs-grid">
              <p className="mono label">06 — Evidence</p>
              <div>
                <h2 className="cs-h2 cs-reveal">Measured, and still open.</h2>
                <dl className="cs-stats cs-reveal">
                  {deepDive.measured.map((m) => (
                    <div key={m.detail} className="cs-stat">
                      <dt>{m.figure}</dt>
                      <dd>{m.detail}</dd>
                    </div>
                  ))}
                </dl>
                {deepDive.openTargets.length > 0 && (
                  <ul className="cs-targets cs-reveal">
                    {deepDive.openTargets.map((item, idx) => (
                      <li key={item}>
                        <span className="mono">{String(idx + 1).padStart(2, '0')}</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </section>
        </div>

        {/* ============ NEXT CASE STUDY ============ */}
        <section className="cs-next">
          <p className="mono label" style={{ color: 'var(--ash)' }}>
            Next case file
          </p>
          <Link
            to="/work/$slug"
            params={{ slug: nextProject.slug }}
            className="cs-next-link"
            data-cursor="Open"
          >
            <div>
              <span className="mono" style={{ color: 'var(--red)' }}>
                {nextProject.reel.caseNumber} · {nextProject.tags}
              </span>
              <h2>{nextProject.title}</h2>
            </div>
            <span className="cs-next-arrow">↗</span>
          </Link>
          <footer className="foot mono" style={{ borderTop: 0, paddingTop: '26px' }}>
            <Link to="/">← All systems</Link>
            <span>{SITE.name}</span>
            <span>{SITE.location}</span>
            <a href={SITE.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={SITE.resume} target="_blank" rel="noreferrer">
              Résumé ↗
            </a>
            <span>{SITE.copyright}</span>
          </footer>
        </section>
      </main>
    </div>
  )
}
