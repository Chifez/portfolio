import { useEffect, useRef, useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { FEATURED_PROJECTS } from '@/data/projects'
import { INDEX_ENTRIES, METHOD_RULES, OFF_THE_CLOCK, SITE } from '@/data/site'
import { Nav } from '@/components/Nav'
import { Logo } from '@/components/Logo'
import { CaseFileSheet } from '@/components/CaseFileSheet'
import { RedArrow, RedCircle, RedTick } from '@/components/RedPenMarks'

export const Route = createFileRoute('/')({
  component: HomePage,
})

let hasPlayedLoader = false

function fmtNumber(value: number, decimals: number) {
  return value.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

function renderSplitWords(text: string) {
  return text.split(/(\s+)/).map((part, i) =>
    /^\s+$/.test(part) ? part : (
      <span key={i} className="word">
        {part}
      </span>
    ),
  )
}

function renderSplitChars(text: string) {
  return [...text].map((ch, i) => (
    <span key={i} className="ch">
      {ch === ' ' ? '\u00a0' : ch}
    </span>
  ))
}

function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null)
  const lenisRef = useRef<Lenis | null>(null)
  const floatRef = useRef<HTMLDivElement>(null)
  const floatImgRef = useRef<HTMLImageElement>(null)
  const [showLoader, setShowLoader] = useState(!hasPlayedLoader)

  const scrollToTarget = (selector: string) => {
    const el = document.querySelector<HTMLElement>(selector)
    if (!el) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(el, { duration: 1.4 })
    } else {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    if (typeof window === 'undefined') return
    const root = rootRef.current
    if (!root) return

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduce) {
      hasPlayedLoader = true
      setShowLoader(false)
      document.body.classList.remove('is-loading')
      root.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
        el.textContent = fmtNumber(parseFloat(el.dataset.count || '0'), Number(el.dataset.dec || 0))
      })
      return
    }

    gsap.registerPlugin(ScrollTrigger)

    const playIntro = !hasPlayedLoader
    if (playIntro) {
      document.body.classList.add('is-loading')
    }

    const lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1, smoothWheel: true })
    lenisRef.current = lenis
    if (playIntro) lenis.stop()
    lenis.on('scroll', ScrollTrigger.update)

    const rafTick = (t: number) => lenis.raf(t * 1000)
    gsap.ticker.add(rafTick)
    gsap.ticker.lagSmoothing(0)

    const $ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) =>
      c.querySelector<T>(s)
    const $$ = <T extends Element = HTMLElement>(s: string, c: ParentNode = root) =>
      Array.from(c.querySelectorAll<T>(s))

    const pen = (el: gsap.TweenTarget, vars: gsap.TweenVars = {}) =>
      gsap.to(el, { '--p': '100%', duration: 0.6, ease: 'power2.inOut', ...vars })
    const draw = (svg: Element | null, vars: gsap.TweenVars = {}) =>
      gsap.to(svg ? $$('path', svg) : [], {
        strokeDashoffset: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        ...vars,
      })

    const fitTitles = () => {
      $$('.reel-title').forEach((t) => {
        t.style.fontSize = ''
        if (window.innerWidth <= 980) return
        const max = window.innerWidth * 0.52
        const w = t.scrollWidth
        if (w > max) {
          t.style.fontSize = `${(parseFloat(getComputedStyle(t).fontSize) * max) / w}px`
        }
      })
    }

    const cleanups: Array<() => void> = []
    let cancelled = false

    const ctx = gsap.context(() => {
      gsap.set('.mark path', { strokeDashoffset: 1.05 })
      gsap.set('.pen-strike, .pen-under', { '--p': '0%' })

      /* ---------- magnetic buttons ---------- */
      $$('.magnetic').forEach((m) => {
        const mx = gsap.quickTo(m, 'x', { duration: 0.6, ease: 'elastic.out(1,.4)' })
        const my = gsap.quickTo(m, 'y', { duration: 0.6, ease: 'elastic.out(1,.4)' })
        const onMove = (e: PointerEvent) => {
          const r = m.getBoundingClientRect()
          mx((e.clientX - r.left - r.width / 2) * 0.35)
          my((e.clientY - r.top - r.height / 2) * 0.35)
        }
        const onLeave = () => {
          mx(0)
          my(0)
        }
        m.addEventListener('pointermove', onMove)
        m.addEventListener('pointerleave', onLeave)
        cleanups.push(() => {
          m.removeEventListener('pointermove', onMove)
          m.removeEventListener('pointerleave', onLeave)
        })
      })

      /* ---------- loader & hero reveal ---------- */
      const buildScenes = () => {
        fitTitles()
        const mm = gsap.matchMedia()

        /* HERO scrub */
        gsap
          .timeline({
            scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
          })
          .to('.ht-1', { xPercent: -7, '--wdth': 72, ease: 'none' }, 0)
          .to('.ht-2', { xPercent: 9, ease: 'none' }, 0)
          .to('.hero-head', { yPercent: 18, ease: 'none' }, 0)
          .to('.hero-foot', { autoAlpha: 0, y: -40, ease: 'none' }, 0)
          .to('.hero-stamp', { rotate: -10, y: -120, ease: 'none' }, 0)

        /* INTRO scrub */
        const words = $$('.js-words .word')
        const itl = gsap.timeline({
          scrollTrigger: { trigger: '.intro', start: 'top 70%', end: 'bottom 70%', scrub: 0.6 },
        })
        itl
          .to(words, { opacity: 1, stagger: 0.05, ease: 'none', duration: 0.3 }, 0)
          .add(pen($('.intro .pen-strike')), 0.5)
          .to($$('.intro .pen-strike .word'), { opacity: 0.35, duration: 0.3 }, 0.9)
          .add(pen($('.intro .pen-under')), words.length * 0.05 * 0.75)
          .add(draw($('.intro .mark-arrow'), { duration: 0.6 }), words.length * 0.05)
          .from('.margin-note', { autoAlpha: 0, x: -20, duration: 0.5 }, words.length * 0.05)

        gsap.fromTo(
          '.ip-frame',
          { clipPath: 'inset(100% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            ease: 'expo.inOut',
            duration: 1.4,
            scrollTrigger: { trigger: '.intro-photo', start: 'top 80%' },
          },
        )
        gsap.fromTo(
          '.ip-frame img',
          { yPercent: -12 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.intro-photo',
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )

        /* Line-mask reveals */
        $$('.wh-title, .ct-title').forEach((t) => {
          gsap.from($$(':scope > span > span', t), {
            yPercent: 110,
            duration: 1.3,
            stagger: 0.1,
            ease: 'expo.out',
            scrollTrigger: { trigger: t, start: 'top 80%' },
          })
        })
        gsap.from('.wh-legend span', {
          autoAlpha: 0,
          y: 14,
          stagger: 0.08,
          duration: 0.8,
          scrollTrigger: { trigger: '.wh-legend', start: 'top 90%' },
        })

        /* REELS — desktop pinned, mobile flow */
        mm.add('(min-width: 981px)', () => {
          $$('.reel').forEach((reel) => {
            const media = $('.reel-media', reel)
            const m = $('img, video', media ?? reel)
            const sheet = $('.sheet', reel)
            const chars = $$('.rt .ch', reel)
            const xs = $$('.calls li.x', reel)
            const o = $('.calls li.o', reel)
            const video = $<HTMLVideoElement>('video', reel)

            if (video) {
              const onMeta = () => {
                video.currentTime = Math.min(6, video.duration / 3)
              }
              if (video.readyState >= 1) onMeta()
              else video.addEventListener('loadedmetadata', onMeta, { once: true })
            }

            if (sheet) gsap.set(sheet, { yPercent: -50, y: '110vh', rotation: 7 })

            const tl = gsap.timeline({
              defaults: { ease: 'none' },
              scrollTrigger: {
                trigger: reel,
                start: 'top top',
                end: '+=135%',
                pin: true,
                scrub: 0.45,
                anticipatePin: 1,
                onToggle: (s) => {
                  if (!video) return
                  if (s.isActive) video.play().catch(() => {})
                  else video.pause()
                },
              },
            })

            tl.fromTo(
              media,
              { clipPath: 'inset(22% 30% 22% 30%)' },
              { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.55, ease: 'power2.inOut' },
              0,
            )
              .to(m, { scale: 1, duration: 0.7, ease: 'power1.out' }, 0)
              .from(chars, { yPercent: 115, duration: 0.35, stagger: 0.015, ease: 'power3.out' }, 0.16)
              .from($('.reel-top', reel), { autoAlpha: 0, y: -10, duration: 0.22 }, 0.2)
              .to($('.reel-shade', reel), { opacity: 1, duration: 0.35 }, 0.5)
              .to(sheet, { y: 0, rotation: -1.2, duration: 0.5, ease: 'power3.out' }, 0.55)
              .to(m, { scale: 1.06, duration: 1.35 }, 0.65)

            xs.forEach((li, i) => {
              tl.add(pen($('.t', li), { duration: 0.2 }), 1.02 + i * 0.17).to(
                $('.t', li),
                { opacity: 0.5, duration: 0.14 },
                1.14 + i * 0.17,
              )
            })

            if (o) tl.add(draw($('.mark', o), { duration: 0.28 }), 1.36)

            $$('[data-count]', reel).forEach((el) => {
              const target = parseFloat(el.dataset.count || '0')
              const dec = Number(el.dataset.dec || 0)
              const obj = { v: 0 }
              tl.to(
                obj,
                {
                  v: target,
                  duration: 0.32,
                  ease: 'power2.out',
                  onUpdate: () => {
                    el.textContent = fmtNumber(obj.v, dec)
                  },
                },
                0.98,
              )
            })

            tl.to({}, { duration: 0.35 })

            const rings = $$('.rings circle:not(.pin)', reel)
            if (rings.length) {
              gsap.fromTo(
                rings,
                { attr: { r: 2 }, opacity: 0.95 },
                { attr: { r: 30 }, opacity: 0, duration: 3, stagger: 1, repeat: -1, ease: 'power1.out' },
              )
            }
          })
        })

        mm.add('(max-width: 980px)', () => {
          $$('.reel').forEach((reel) => {
            const sheet = $('.sheet', reel)
            if (sheet) {
              gsap.from(sheet, {
                y: 60,
                autoAlpha: 0,
                duration: 1,
                ease: 'expo.out',
                scrollTrigger: { trigger: sheet, start: 'top 85%' },
              })
            }
            $$('.calls .pen-strike', reel).forEach((el) =>
              pen(el, { scrollTrigger: { trigger: el, start: 'top 75%' } }),
            )
            $$('.calls .mark', reel).forEach((mk) =>
              draw(mk, { delay: 0.4, scrollTrigger: { trigger: mk.closest('li'), start: 'top 75%' } }),
            )
            $$('[data-count]', reel).forEach((el) => {
              el.textContent = fmtNumber(parseFloat(el.dataset.count || '0'), Number(el.dataset.dec || 0))
            })
          })
        })

        /* PRINCIPLE — fuzzy → typed → kernel */
        mm.add('(min-width: 901px)', () => {
          const num = $('.pr-num')
          if (!num) return
          const obj = { v: 250000 }
          num.textContent = fmtNumber(obj.v, 2)
          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: {
              trigger: '.principle',
              start: 'top top',
              end: '+=150%',
              pin: '.pr-pin',
              scrub: 0.45,
            },
          })
          tl.from('.pr-title', { yPercent: 30, autoAlpha: 0, duration: 0.5 }, 0)
            .from(
              '.pr-raw span',
              {
                autoAlpha: 0,
                x: () => gsap.utils.random(-30, 30),
                filter: 'blur(6px)',
                stagger: 0.06,
                duration: 0.4,
              },
              0.2,
            )
            .to('.pr-raw span:nth-child(-n+4)', { color: '#E1361F', duration: 0.3, stagger: 0.05 }, 0.9)
            .to('.pr-wire', { scaleX: 0.34, duration: 0.9 }, 0.9)
            .from('.pr-typed', { autoAlpha: 0, duration: 0.3 }, 1.2)
            .from('.pr-json span', { autoAlpha: 0, x: -14, stagger: 0.08, duration: 0.3 }, 1.3)
            .to('.pr-wire', { scaleX: 0.68, duration: 0.6 }, 1.6)
            .to('.pr-wire', { scaleX: 1, duration: 0.6 }, 2.3)
            .from('.pr-kernel', { autoAlpha: 0, duration: 0.3 }, 2.3)
            .to(
              obj,
              {
                v: 0,
                duration: 0.8,
                ease: 'power2.inOut',
                onUpdate: () => {
                  num.textContent = fmtNumber(obj.v, 2)
                },
              },
              2.5,
            )
            .from('.pr-out .mono', { autoAlpha: 0, y: 10, stagger: 0.15, duration: 0.3 }, 2.6)
            .to({}, { duration: 0.4 })
        })

        /* INDEX — row reveals + floating hover preview */
        gsap.from('.ix-list li', {
          y: 30,
          autoAlpha: 0,
          stagger: 0.06,
          duration: 0.9,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.ix-list', start: 'top 80%' },
        })
        const fl = floatRef.current
        const flImg = floatImgRef.current
        const ixList = $('.ix-list')
        if (fl && flImg && ixList && window.matchMedia('(hover: hover)').matches) {
          const fx = gsap.quickTo(fl, 'x', { duration: 0.7, ease: 'power3' })
          const fy = gsap.quickTo(fl, 'y', { duration: 0.7, ease: 'power3' })
          const fr = gsap.quickTo(fl, 'rotation', { duration: 0.9, ease: 'power3' })
          let lastX = 0
          const onMove = (e: PointerEvent) => {
            fx(e.clientX + 40)
            fy(e.clientY - fl.offsetHeight - 40)
            fr(gsap.utils.clamp(-8, 8, (e.clientX - lastX) * 0.6))
            lastX = e.clientX
          }
          ixList.addEventListener('pointermove', onMove)
          cleanups.push(() => ixList.removeEventListener('pointermove', onMove))
        }

        /* BAND — opposing text slide */
        gsap
          .timeline({
            scrollTrigger: { trigger: '.band', start: 'top bottom', end: 'bottom top', scrub: true },
          })
          .fromTo('.band-a', { xPercent: 0 }, { xPercent: -28, ease: 'none' }, 0)
          .fromTo('.band-b', { xPercent: -30 }, { xPercent: 0, ease: 'none' }, 0)
        pen($('.band .pen-strike'), {
          duration: 0.9,
          scrollTrigger: { trigger: '.band', start: 'top 60%' },
        })

        /* METHOD — rules + ticks */
        $$('.rules li').forEach((li) => {
          gsap.from($$(':scope > *:not(svg)', li), {
            y: 30,
            autoAlpha: 0,
            duration: 1,
            stagger: 0.06,
            ease: 'expo.out',
            scrollTrigger: { trigger: li, start: 'top 85%' },
          })
          draw($('.mark-tick', li), {
            duration: 0.5,
            delay: 0.35,
            scrollTrigger: { trigger: li, start: 'top 75%' },
          })
        })

        /* ABOUT — layered parallax */
        ;(
          [
            ['.ap-1', -60],
            ['.ap-2', 80],
            ['.ap-3', -140],
          ] as const
        ).forEach(([sel, y]) => {
          gsap.fromTo(
            sel,
            { y: -y / 2 },
            {
              y,
              ease: 'none',
              scrollTrigger: {
                trigger: '.ab-photos',
                start: 'top bottom',
                end: 'bottom top',
                scrub: true,
              },
            },
          )
        })
        $$('.ap img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -10 },
            {
              yPercent: 0,
              ease: 'none',
              scrollTrigger: { trigger: img, start: 'top bottom', end: 'bottom top', scrub: true },
            },
          )
        })
        gsap.from('.ab-list div', {
          y: 20,
          autoAlpha: 0,
          stagger: 0.07,
          duration: 0.8,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.ab-list', start: 'top 85%' },
        })

        /* CONTACT */
        gsap.from('.ct-mail', {
          scale: 0,
          rotate: -90,
          duration: 1.2,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.ct-row', start: 'top 85%' },
        })

        /* Labels */
        $$('.label').forEach((l) =>
          gsap.from(l, {
            autoAlpha: 0,
            y: 12,
            duration: 0.8,
            ease: 'expo.out',
            scrollTrigger: { trigger: l, start: 'top 90%' },
          }),
        )

        /* NAV — hide on scroll down, return on scroll up, live dark-section detection */
        const nav = $('.nav')
        const darkEls = $$('.work-head, .reels, .contact')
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
            gsap.to(nav, { yPercent: hide ? -110 : 0, duration: 0.6, ease: 'expo.out' })
          }
        })
        window.addEventListener('scroll', syncNavTheme, { passive: true })
        cleanups.push(() => window.removeEventListener('scroll', syncNavTheme))
        syncNavTheme()

        const chN = $('.chapter-n')
        const chT = $('.chapter-t')
        $$('[data-chapter]').forEach((sec) =>
          ScrollTrigger.create({
            trigger: sec,
            start: 'top 50%',
            end: 'bottom 50%',
            onToggle: (s) => {
              if (s.isActive && chN && chT) {
                chN.textContent = sec.dataset.chapter || '00'
                chT.textContent = sec.dataset.title || 'Thesis'
              }
            },
          }),
        )

        gsap.to('.chapter-bar i', {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { start: 0, end: 'max', scrub: true },
        })

        ScrollTrigger.sort()
        ScrollTrigger.refresh()
      }

      if (playIntro) {
        gsap.set('.hero-foot > *, .hero-kicker', { autoAlpha: 0, y: 20 })
        gsap.set('.hero .rd .w', { clipPath: 'inset(-20% 100% -20% -20%)' })
        gsap.set('.nav', { autoAlpha: 0 })
        const count = $('.loader-count')
        const intro = gsap.timeline({ paused: true, defaults: { ease: 'expo.out' } })
        intro
          .to('.loader-lines span', { scaleX: 1, duration: 1.1, stagger: 0.12, ease: 'power3.inOut' }, 0)
          .to(
            { v: 0 },
            {
              v: 100,
              duration: 1.5,
              ease: 'power2.inOut',
              onUpdate() {
                if (count) count.textContent = `${String(Math.round(this.targets()[0].v)).padStart(3, '0')}%`
              },
            },
            0,
          )
          .fromTo(
            '.loader',
            { clipPath: 'inset(0% 0% 0% 0%)' },
            { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.1, ease: 'expo.inOut' },
            1.6,
          )
          .to('.hero-kicker', { autoAlpha: 1, y: 0, duration: 1 }, 2.15)
          .to('.hero .rd .bar', { scaleX: 0, duration: 1.1, stagger: 0.12, ease: 'expo.inOut' }, 2.2)
          .to(
            '.hero .rd .w',
            { clipPath: 'inset(-20% -20% -20% -20%)', duration: 1.1, stagger: 0.12, ease: 'expo.inOut' },
            2.2,
          )
          .add(draw($('.hero .mark-circle'), { duration: 1.1, ease: 'power2.inOut' }), 3.1)
          .fromTo(
            '.ht-2 .red',
            { scale: 0, transformOrigin: '50% 80%' },
            { scale: 1, duration: 0.8, ease: 'back.out(3)' },
            3.45,
          )
          .to('.hero-foot > *', { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.1 }, 2.9)
          .to('.nav', { autoAlpha: 1, duration: 1 }, 3.0)
          .add(() => {
            hasPlayedLoader = true
            setShowLoader(false)
            document.body.classList.remove('is-loading')
            lenis.start()
          }, 3.1)

        Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 2500))]).then(() => {
          if (cancelled) return
          ctx.add(() => {
            buildScenes()
            intro.play()
          })
        })
      } else {
        gsap.set('.hero .rd .bar', { scaleX: 0 })
        gsap.set('.hero .mark-circle path', { strokeDashoffset: 0 })
        Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 1200))]).then(() => {
          if (cancelled) return
          ctx.add(() => {
            buildScenes()
          })
        })
      }

      const onResize = () => fitTitles()
      window.addEventListener('resize', onResize)
      cleanups.push(() => window.removeEventListener('resize', onResize))

      $$<HTMLImageElement>('img').forEach((img) => {
        if (!img.complete) {
          const onLoad = () => ScrollTrigger.refresh()
          img.addEventListener('load', onLoad, { once: true })
          cleanups.push(() => img.removeEventListener('load', onLoad))
        }
      })
    }, root)

    return () => {
      cancelled = true
      cleanups.forEach((fn) => fn())
      ctx.revert()
      gsap.ticker.remove(rafTick)
      lenis.destroy()
      lenisRef.current = null
      document.body.classList.remove('is-loading')
    }
  }, [])

  const onRowEnter = (image: string) => {
    if (!floatRef.current || !floatImgRef.current) return
    floatImgRef.current.src = image
    floatRef.current.classList.add('on')
  }

  const onRowLeave = () => {
    floatRef.current?.classList.remove('on')
  }

  return (
    <div ref={rootRef}>
      {showLoader && (
        <div className="loader" aria-hidden="true">
          <div className="loader-inner">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '22px' }}>
              <p className="mono loader-kicker" style={{ margin: 0 }}>
                Reviewing — <span className="loader-count">000</span>
              </p>
              <Logo size={30} />
            </div>
            <div className="loader-lines">
              <span />
              <span />
              <span />
              <span />
              <span />
            </div>
            <p className="mono loader-foot">Index of decisions · 2025—2026</p>
          </div>
        </div>
      )}

      <Nav mode="home" onAnchorClick={scrollToTarget} />

      <main id="top">
        {/* ============ HERO ============ */}
        <section className="hero" data-chapter="00" data-title="Thesis">
          <div className="hero-head">
            <p className="mono hero-kicker">
              <span className="rd">
                <span className="w">Most of my work is deciding</span>
                <i className="bar" />
              </span>
            </p>
            <h1 className="hero-title">
              <span className="ht-1">
                <span className="rd">
                  <span className="w">What</span>
                  <i className="bar" />
                </span>{' '}
                <span className="rd circ">
                  <span className="w">not</span>
                  <i className="bar" />
                  <RedCircle />
                </span>
              </span>
              <span className="ht-2">
                <span className="rd">
                  <span className="w">
                    to trust<em className="red">.</em>
                  </span>
                  <i className="bar" />
                </span>
              </span>
            </h1>
          </div>
          <div className="hero-foot">
            <p className="hero-sub">
              A benchmark. A model’s output. A retry. A bank statement. I’m Emmanuel — a software
              engineer in Lagos, and this is a record of what I refused to believe until I’d proven
              it.
            </p>
            <p className="mono hero-scroll">
              (Scroll)
              <span className="hero-scroll-line" />
            </p>
            <figure className="hero-stamp">
              <img src="/images/portrait-01.jpg" alt={SITE.name} />
              <figcaption className="mono">{SITE.shortMark}</figcaption>
            </figure>
          </div>
        </section>

        {/* ============ INTRO ============ */}
        <section className="intro" data-chapter="01" data-title="Why this site">
          <div className="intro-grid">
            <p className="mono label">01 — Why this site</p>
            <div className="intro-body">
              <p className="intro-text js-words">
                <span className="pen-strike">{renderSplitWords('A résumé')}</span>{' '}
                {renderSplitWords(
                  'is a poor way to judge an engineer. Agents write a lot of my code now, so a list of projects proves very little. What’s left — the part worth hiring — is ',
                )}
                <span className="pen-under">{renderSplitWords('judgment')}</span>
                {renderSplitWords(': what to verify, what to throw away, and what to refuse to ship.')}
              </p>
              <p className="mono margin-note">
                <RedArrow />
                so this is four walls I hit, and the calls I made
              </p>
            </div>
            <figure className="intro-photo">
              <div className="ip-frame">
                <img src="/images/portrait-03.jpg" alt="Emmanuel at his desk" />
              </div>
              <figcaption className="mono">Fig. 01 — Lagos, where most of this gets decided</figcaption>
            </figure>
          </div>
        </section>

        {/* ============ WORK ============ */}
        <section className="work-head" id="work" data-chapter="02" data-title="Selected work">
          <p className="mono label">02 — Selected work</p>
          <h2 className="wh-title">
            <span className="wh-line">
              <span>Four walls</span>
            </span>
            <span className="wh-line wh-serif">
              <span>&amp; the calls I made</span>
            </span>
          </h2>
          <p className="wh-legend mono">
            <span>
              <i className="lg-x" /> Rejected
            </span>
            <span>
              <i className="lg-o" /> Accepted
            </span>
            <span>
              <i className="lg-m" /> Measured, not promised
            </span>
          </p>
        </section>

        <div className="reels">
          {FEATURED_PROJECTS.map((project) => (
            <section
              key={project.slug}
              className="reel"
              data-chapter="02"
              data-title={project.title}
            >
              <div className={`reel-media ${project.media.type === 'map' ? 'reel-map' : ''}`}>
                {project.media.type === 'video' ? (
                  <video
                    src={project.media.src}
                    poster={project.media.poster}
                    muted
                    loop
                    playsInline
                    preload="auto"
                  />
                ) : (
                  <img src={project.media.src} alt={project.media.alt} />
                )}
                {project.media.type === 'map' && (
                  <svg className="rings" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice">
                    <circle cx="54" cy="58" r="6" />
                    <circle cx="54" cy="58" r="14" />
                    <circle cx="54" cy="58" r="26" />
                    <circle className="pin" cx="54" cy="58" r=".9" />
                  </svg>
                )}
              </div>
              <div className="reel-shade" />
              <div className="reel-top mono">
                <span className="reel-top-left">
                  <span>{project.indexLabel}</span>
                  <span className={`status-pill status-pill-dark ${project.isLive ? 'is-live' : ''}`}>
                    {project.isLive && <i className="status-dot" aria-hidden="true" />}
                    {project.statusBadge}
                  </span>
                </span>
                <span>{project.tags}</span>
                <span>{project.year}</span>
              </div>
              <h3 className="reel-title">
                <span className="rt">{renderSplitChars(project.displayTitle ?? project.title)}</span>
              </h3>
              <CaseFileSheet project={project} />
            </section>
          ))}
        </div>

        {/* ============ PRINCIPLE ============ */}
        <section className="principle" id="principle" data-chapter="03" data-title="The pattern">
          <div className="pr-pin">
            <div className="pr-head">
              <p className="mono label">03 — The pattern under all of it</p>
              <h2 className="pr-title">
                The model <em>reads</em>.
                <br />
                The kernel <em>decides</em>.
              </h2>
            </div>
            <div className="pr-stage">
              <div className="pr-col pr-fuzzy">
                <p className="mono pr-step">i. Fuzzy input</p>
                <pre className="pr-raw">
                  <span>14/03/2026 GTB · JAN–MAR.PDF</span>
                  {'\n'}
                  <span>SALARY/ACME NG · NGN250,000.00 CR</span>
                  {'\n'}
                  <span>14/03/2026 GTB · MAR–JUN.PDF</span>
                  {'\n'}
                  <span>SALARY/ACME NG · NGN250,000.00 CR</span>
                  {'\n'}
                  <span>15/03/2026 STAMP DUTY / EMTL</span>
                  {'\n'}
                  <span>NGN50.00 DR</span>
                </pre>
                <p className="pr-cap">
                  Overlapping bank PDFs. Read naively, the same March salary counts twice — ₦250k of
                  phantom income.
                </p>
              </div>
              <div className="pr-col pr-typed">
                <p className="mono pr-step">ii. Typed boundary</p>
                <pre className="pr-json">
                  <span>{'{'}</span>
                  {'\n'}
                  <span>
                    {'  '}"direction": <b>"credit"</b>,
                  </span>
                  {'\n'}
                  <span>
                    {'  '}"category": <b>"income/salary"</b>,
                  </span>
                  {'\n'}
                  <span>
                    {'  '}"amount_ngn": <b>250000.00</b>,
                  </span>
                  {'\n'}
                  <span>
                    {'  '}"sha256": <b>"9f4c…a81e"</b>,
                  </span>
                  {'\n'}
                  <span>
                    {'  '}"seen_in_db": <b>true</b>
                  </span>
                  {'\n'}
                  <span>{'}'}</span>
                </pre>
                <p className="pr-cap">Header mapping + deterministic normalizer produce one canonical hash.</p>
              </div>
              <div className="pr-col pr-kernel">
                <p className="mono pr-step">iii. Deterministic kernel</p>
                <div className="pr-out">
                  <p className="mono">duplicate_hash → dropped before tax</p>
                  <p className="pr-big">
                    ₦<span className="pr-num">0.00</span>
                  </p>
                  <p className="mono">duplicate income added · Tax Act 2025 · zero AI inside</p>
                </div>
                <p className="pr-cap">
                  Same shape in all four systems: tax maths, diagram layout, token checks,
                  dispatch locks.
                </p>
              </div>
              <div className="pr-wire" aria-hidden="true" />
            </div>
          </div>
        </section>

        {/* ============ FULL INDEX ============ */}
        <section className="index" data-chapter="04" data-title="Full index">
          <div className="ix-head">
            <p className="mono label">04 — Full index</p>
            <h2 className="ix-title">
              All four
              <br />
              <em>on the record</em>
            </h2>
          </div>
          <ul className="ix-list">
            {INDEX_ENTRIES.map((entry) => (
              <li
                key={entry.slug}
                onPointerEnter={() => onRowEnter(entry.image)}
                onPointerLeave={onRowLeave}
              >
                <Link
                  to="/work/$slug"
                  params={{ slug: entry.slug }}
                  className="ix-row"
                  data-cursor="Read"
                >
                  <span className="mono">{entry.year}</span>
                  <span className="ix-name">{entry.name}</span>
                  <span className="ix-what">{entry.what}</span>
                  <span className={`status-pill ix-status ${entry.isLive ? 'is-live' : ''}`}>
                    {entry.isLive && <i className="status-dot" aria-hidden="true" />}
                    {entry.statusBadge}
                  </span>
                  <span className="mono">↗</span>
                </Link>
              </li>
            ))}
          </ul>
          <div ref={floatRef} className="ix-float" aria-hidden="true">
            <img ref={floatImgRef} alt="" />
          </div>
        </section>

        {/* ============ AGENTS BAND ============ */}
        <section className="band" data-chapter="05" data-title="With agents">
          <p className="band-line band-a">
            <span>
              Agents <span className="pen-strike">draft</span> — I decide what survives review —
              Agents draft — I decide what survives review —
            </span>
          </p>
          <p className="band-line band-b">
            <span>
              Typechecked · Replayed tokens · Role escalation · Cross-tenant queries · Attacked
              before it stays · Typechecked · Replayed tokens ·
            </span>
          </p>
        </section>

        {/* ============ METHOD ============ */}
        <section className="method" id="method" data-chapter="06" data-title="Method">
          <div className="m-grid">
            <p className="mono label">06 — Rules I review against</p>
            <ol className="rules">
              {METHOD_RULES.map((rule) => (
                <li key={rule.code}>
                  <span className="mono">{rule.code}</span>
                  <h3>{rule.title}</h3>
                  <p>{rule.body}</p>
                  <RedTick />
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ============ ABOUT ============ */}
        <section className="about" id="about" data-chapter="07" data-title="Off the clock">
          <div className="ab-grid">
            <div className="ab-text">
              <p className="mono label">07 — Off the clock</p>
              <h2 className="ab-title">
                Quiet, until it
                <br />
                gets <em>specific.</em>
              </h2>
              <p className="ab-p">
                I’m an introvert who gets loud once a conversation turns to a failure mode,
                someone’s real constraint, or why a system is shaped the way it is.
              </p>
              <dl className="ab-list">
                {OFF_THE_CLOCK.map((item) => (
                  <div key={item.label}>
                    <dt className="mono">{item.label}</dt>
                    <dd>{item.text}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="ab-photos">
              <figure className="ap ap-1">
                <img src="/images/workspace.jpg" alt="Emmanuel’s desk with an ultrawide monitor" />
              </figure>
              <figure className="ap ap-2">
                <img src="/images/chess.jpg" alt="Emmanuel at his desk, chess board beside him" />
              </figure>
              <figure className="ap ap-3">
                <img src="/images/portrait-04.jpg" alt="Portrait of Emmanuel" />
              </figure>
            </div>
          </div>
        </section>

        {/* ============ CONTACT ============ */}
        <section className="contact" id="contact" data-chapter="08" data-title="Contact">
          <p className="mono label">08 — Next</p>
          <h2 className="ct-title">
            <span className="ct-line">
              <span>Let’s build</span>
            </span>
            <span className="ct-line ct-serif">
              <span>
                something hard<em className="red">.</em>
              </span>
            </span>
          </h2>
          <div className="ct-row">
            <p className="ct-p">
              Real-time, collaborative or AI-heavy — built by people who care whether it actually
              works. Not another dashboard.
            </p>
            <a
              className="ct-mail magnetic"
              href={`mailto:${SITE.email}`}
              data-cursor="Write"
            >
              <span>Say hello</span>
            </a>
          </div>
          <footer className="foot mono">
            <span>{SITE.name}</span>
            <span>{SITE.location}</span>
            <a href={SITE.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={SITE.linkedin} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={SITE.twitter} target="_blank" rel="noreferrer">
              X / Twitter ↗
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
