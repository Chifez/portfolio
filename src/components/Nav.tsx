import { useEffect, useState } from 'react'
import { Link } from '@tanstack/react-router'
import { SITE } from '@/data/site'
import { Logo } from './Logo'

interface NavProps {
  mode: 'home' | 'case-study'
  chapterNumber?: string
  chapterTitle?: string
  onAnchorClick?: (id: string) => void
}

function getLagosTime(): string {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Africa/Lagos',
    }).format(new Date())
  } catch {
    return '--:--'
  }
}

export function Nav({ mode, chapterNumber = '00', chapterTitle = 'Thesis', onAnchorClick }: NavProps) {
  const [clock, setClock] = useState('--:--')

  useEffect(() => {
    setClock(getLagosTime())
    const timer = window.setInterval(() => setClock(getLagosTime()), 15000)
    return () => window.clearInterval(timer)
  }, [])

  const handleHash = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    if (mode === 'home' && onAnchorClick) {
      e.preventDefault()
      onAnchorClick(id)
    }
  }

  return (
    <header className="nav">
      {mode === 'home' ? (
        <a
          href="#top"
          className="nav-name"
          aria-label={SITE.name}
          onClick={(e) => handleHash(e, '#top')}
        >
          <Logo size={32} />
          <span>{SITE.name}</span>
        </a>
      ) : (
        <Link to="/" className="nav-name" aria-label={SITE.name}>
          <Logo size={32} />
          <span>{SITE.name}</span>
        </Link>
      )}

      <p className="nav-mid mono">
        <span className="dot" />
        <span>
          Lagos <span className="clock">{clock}</span>
        </span>
        <span className="chapter-bar">
          <i />
        </span>
        <span className="chapter-n">{chapterNumber}</span>
        <span className="chapter-t">{chapterTitle}</span>
      </p>

      <nav className="nav-links mono">
        {mode === 'home' ? (
          <>
            <a href="#work" onClick={(e) => handleHash(e, '#work')}>
              Work
            </a>
            <a href="#method" onClick={(e) => handleHash(e, '#method')}>
              Method
            </a>
            <a href="#about" onClick={(e) => handleHash(e, '#about')}>
              About
            </a>
            <a href="#contact" onClick={(e) => handleHash(e, '#contact')}>
              Contact
            </a>
          </>
        ) : (
          <>
            <Link to="/">All systems</Link>
            <a href={SITE.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          </>
        )}
      </nav>
    </header>
  )
}
