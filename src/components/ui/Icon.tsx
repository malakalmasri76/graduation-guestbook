import type { ReactNode } from 'react'

export type IconName = 'book' | 'pen' | 'heart' | 'cap' | 'left' | 'right' | 'upload' | 'spark'

export function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    book: <><path d="M12 6c-3-2.6-7-2.7-10-1.4v14c3-1.3 7-1.2 10 1.4 3-2.6 7-2.7 10-1.4v-14C19 3.3 15 3.4 12 6Z"/><path d="M12 6v14"/></>,
    pen: <><path d="m4 20 4.5-1 11-11a2.1 2.1 0 0 0-3-3l-11 11L4 20Z"/><path d="m14.5 7 3 3M12 20h8"/></>,
    heart: <path d="M20.8 8.7c0 4.4-8.8 9.7-8.8 9.7s-8.8-5.3-8.8-9.7A4.5 4.5 0 0 1 12 7.2a4.5 4.5 0 0 1 8.8 1.5Z"/>,
    cap: <><path d="m1.5 9 10.5-5 10.5 5L12 14 1.5 9Z"/><path d="M5.5 11v5c3.4 3 9.6 3 13 0v-5M22.5 9v8m0 0-1 2.5h2L22.5 17Z"/></>,
    left: <path d="M20 12H4m6-6-6 6 6 6"/>,
    right: <path d="M4 12h16m-6-6 6 6-6 6"/>,
    upload: <><path d="M12 16V3m-5 5 5-5 5 5M4 15v5h16v-5"/></>,
    spark: <path d="M12 2c.5 6.5 3.5 9.5 10 10-6.5.5-9.5 3.5-10 10-.5-6.5-3.5-9.5-10-10 6.5-.5 9.5-3.5 10-10Z"/>,
  }
  return (
    <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" className="shrink-0">
      {paths[name]}
    </svg>
  )
}