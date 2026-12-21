export function Label({ children }: { children: string }) {
  return <p className="meta">{children}</p>
}

export function Arrow() {
  return (
    <svg className="btn__arrow" width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none">
      <path d="M1 7h11M7.5 2.5 12 7l-4.5 4.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  )
}
