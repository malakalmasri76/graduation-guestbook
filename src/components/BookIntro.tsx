import { Botanical } from './ui/Botanical'
import { Flourish } from './ui/Flourish'
import { Icon } from './ui/Icon'

export function BookIntro() {
  return (
    <>
      <Botanical className="pointer-events-none absolute -bottom-5 -left-1 h-36 w-25 -rotate-20 text-antique/55"/>
      <span className="mb-4 text-antique"><Icon name="cap" size={43}/></span>
      <h3 className="font-display text-[clamp(2.15rem,4vw,3.3rem)] font-semibold leading-[.9] text-brown">Our Beautiful<br/><em>Memories</em></h3>
      <div className="my-4"><Flourish/></div>
      <p className="max-w-75 text-[15px] leading-relaxed text-ink">So many people helped me get here. I made this little book to keep your words, the memories we share, and all the love I felt along the way.</p>
      <p className="mt-4 font-hand text-[27px] text-brown">With love, Dr. Farah ♡</p>
    </>
  )
}