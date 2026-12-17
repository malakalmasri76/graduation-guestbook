import type { Entry } from '../types'
import { Photo } from './ui/Photo'

export function Note({ entry, index }: { entry: Entry; index: number }) {
  const date = new Date(`${entry.date}T12:00:00`)
  return (
    <article className="relative border-b border-line pb-3 last:border-b-0">
      <span aria-hidden="true" className="absolute top-0 right-0 font-display text-[28px] text-brown">{entry.mark}</span>
      <p dir="auto" className={`wrap-break-word whitespace-pre-wrap pr-8 text-[23px] leading-[1.3] text-ink ${index % 2 ? 'font-script text-[21px] leading-[1.45]' : 'font-hand'}`}>
        {entry.message}
      </p>
      {entry.photo && (
        <Photo src={entry.photo} alt={`Photo from ${entry.name}`} className="mt-3 h-28 w-32 border-[5px] border-white shadow-md"/>
      )}
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-4">
        <p dir="auto" className="max-w-full wrap-break-word font-hand text-[24px] font-semibold text-brown">— {entry.name}</p>
        <time dateTime={entry.date} className="text-sm text-muted">
          {date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </time>
      </div>
    </article>
  )
}