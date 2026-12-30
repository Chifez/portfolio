interface LogoProps {
  className?: string
  size?: number
  showRing?: boolean
}

export function Logo({ className = '', size = 30, showRing = true }: LogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`brand-logo ${className}`.trim()}
      aria-hidden="true"
    >
      {showRing && (
        <circle
          cx="50"
          cy="50"
          r="47"
          stroke="currentColor"
          strokeWidth="2.5"
          fill="none"
          className="brand-logo-ring"
        />
      )}
      <g transform="scale(0.7) translate(21.5, 21.5)">
        <path d="M20 30H50" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M20 50H50" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        <path d="M20 70H50" stroke="currentColor" strokeWidth="4.5" strokeLinecap="round" />
        <path
          d="M50 30V70M50 30L70 50M70 50L90 30V70"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}
