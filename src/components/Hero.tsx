import { Cover } from './Cover'
import { Icon } from './ui/Icon'
import { eyebrow } from '../lib/classes'

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="relative bg-[image:var(--grain),radial-gradient(ellipse_at_70%_43%,#f8eedb_0%,#f6eddf_63%,#eee0ca_100%)]">
      <div className="mx-auto grid max-w-[1240px] items-center gap-6 px-5 pt-12 pb-14 sm:px-12 md:grid-cols-[1.05fr_1fr] md:gap-7 md:py-13 lg:min-h-[560px] lg:px-14">
        <div className="relative z-10 text-center md:text-left">
          <p className={`${eyebrow} mb-4 inline-flex items-center gap-3`}><Icon name="book" size={15}/> My Graduation Guestbook</p>
          <h1 id="hero-title" className="font-display text-[clamp(3.65rem,6.6vw,6rem)] font-semibold leading-[.88] tracking-[-.045em] text-brown">
            A New Chapter<br/><em className="font-medium">Begins...</em>
          </h1>
          <p className="mt-5 font-display text-[25px] font-semibold leading-tight text-ink sm:text-[28px]">A little book filled with love, wishes, and memories.</p>
        </div>

        <div className="flex flex-col items-center">
          <a href="#guestbook" aria-label="Open the guestbook" className="block rounded-[18px]">
            <Cover/>
          </a>
        </div>
      </div>
    </section>
  )
}