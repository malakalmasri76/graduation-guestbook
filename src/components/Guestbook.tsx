import type { Entry } from '../types'
import { DesktopBook } from './DesktopBook'
import { MobileBook } from './MobileBook'


type Props = { entries: Entry[]; jumpKey: number }

export function Guestbook({ entries, jumpKey }: Props) {
  return (
    <section id="guestbook" className="scroll-mt-3 border-y border-line bg-[#eee2d0] bg-[image:var(--grain),radial-gradient(ellipse_at_center,#f7edde,#ebddc8)] px-4 pt-10 pb-13 sm:px-8 sm:pt-12">
      <div className="mb-7 text-center">
        <h2 id="guestbook-title" tabIndex={-1} className="mt-1 font-display text-[clamp(2.75rem,5vw,4.1rem)] font-semibold leading-none tracking-tight text-brown">Between These Pages</h2>
      </div>
      <div className="sm:hidden">
        <MobileBook entries={entries} jumpKey={jumpKey}/>
      </div>

      
      <div className="hidden sm:block">
        <DesktopBook entries={entries} jumpKey={jumpKey}/>
      </div>
    </section>
  )
}