const base = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': 'true',
  focusable: 'false',
}

export function ArrowRight({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M4 12h15" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  )
}

export function ArrowUpRight({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </svg>
  )
}

export function Check({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="m4 12 5 5L20 6" />
    </svg>
  )
}

export function Close({ size = 18 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  )
}

export function Menu({ size = 20 }) {
  return (
    <svg {...base} width={size} height={size}>
      <path d="M3 7h18" />
      <path d="M3 17h18" />
    </svg>
  )
}
