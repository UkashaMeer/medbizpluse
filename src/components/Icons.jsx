export function ArrowIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="none">
      <path d="M4 10h12M12 6l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PlayIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
      <path d="M7 5.5v9l8-4.5-8-4.5z" />
    </svg>
  )
}

export function CheckIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-5 w-5" fill="none">
      <circle cx="10" cy="10" r="9" fill="currentColor" opacity="0.16" />
      <path d="M6 10.2 8.6 13 14 7.5" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function StarIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="h-4 w-4" fill="currentColor">
      <path d="M10 2.6 12.1 7l4.8.5-3.6 3.2.9 4.7L10 13.2 5.8 15.4l.9-4.7L3.1 7.5 7.9 7 10 2.6z" />
    </svg>
  )
}

export function PulseIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 36" className="h-9 w-28" fill="none">
      <path d="M2 20h18l6-12 8 22 7-14h12l5 8h18l4-6h22" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function BarsIcon() {
  return (
    <svg aria-hidden="true" viewBox="0 0 88 36" className="mt-2 h-8 w-full" fill="none">
      <path d="M4 28c8-4 12-10 18-10s8 6 14 6 10-14 16-16 10 4 16 2 8-6 16-8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  )
}

function Soc({ children }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor">
      {children}
    </svg>
  )
}

export function FacebookIcon() {
  return (
    <Soc>
      <path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.6l.4-3H13v-2c0-.6.4-1 1-1z" />
    </Soc>
  )
}

export function XIcon() {
  return (
    <Soc>
      <path d="M6 5h3.2l3.1 4.4L16.2 5H19l-5.2 6.5L19.4 19h-3.2l-3.5-4.8L8.6 19H6l5.6-7L6 5z" />
    </Soc>
  )
}

export function LinkedIcon() {
  return (
    <Soc>
      <path d="M7 9H4v11h3V9zm.2-3.5A1.8 1.8 0 1 1 5.5 4a1.8 1.8 0 0 1 1.7 1.5zM20 13.4c0-2.6-1.4-4.4-3.8-4.4-1.5 0-2.5.8-3 1.6V9H10.2v11H13v-5.5c0-1.2.6-2.3 2-2.3s1.8 1.1 1.8 2.3V20H20v-6.6z" />
    </Soc>
  )
}

export function InstagramIcon() {
  return (
    <Soc>
      <path d="M8 4h8a4 4 0 0 1 4 4v8a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4V8a4 4 0 0 1 4-4zm8 1.8H8A2.2 2.2 0 0 0 5.8 8v8A2.2 2.2 0 0 0 8 18.2h8A2.2 2.2 0 0 0 18.2 16V8A2.2 2.2 0 0 0 16 5.8zM12 8.4A3.6 3.6 0 1 1 8.4 12 3.6 3.6 0 0 1 12 8.4zm0 1.6A2 2 0 1 0 14 12a2 2 0 0 0-2-2zm4.3-2.5a.8.8 0 1 1-.8.8.8.8 0 0 1 .8-.8z" />
    </Soc>
  )
}
