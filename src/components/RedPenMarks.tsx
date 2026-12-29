export function RedCircle({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`mark mark-circle ${className}`.trim()}
      viewBox="0 0 300 120"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        pathLength={1}
        d="M165 8C72 2 10 18 6 60c-4 42 62 56 148 54 86-2 142-20 140-58C292 18 228 4 142 8 84 11 40 22 24 38"
      />
    </svg>
  )
}

export function RedTick({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`mark mark-tick ${className}`.trim()}
      viewBox="0 0 40 40"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path pathLength={1} d="M5 22l9 10L36 5" />
    </svg>
  )
}

export function RedArrow({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`mark mark-arrow ${className}`.trim()}
      viewBox="0 0 120 60"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path pathLength={1} d="M4 50C30 20 70 10 112 14M96 4l16 10-14 12" />
    </svg>
  )
}
