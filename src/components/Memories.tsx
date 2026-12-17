import { Photo } from './ui/Photo'


const photos = [
  { src: 'graduation-1.webp', alt: 'A graduate in cap and gown walking through a sandstone campus', caption: 'One last walk on campus', rotation: 'sm:-rotate-4' },
  { src: 'graduation-2.webp', alt: 'A graduation cap with a gold tassel beside ivory roses', caption: 'The tassel was worth it', rotation: 'sm:rotate-2' },
  { src: 'graduation-3.webp', alt: 'A graduate framed by a sunlit stone arch', caption: 'Here’s to what comes next', rotation: 'sm:-rotate-2' },
]

export function Memories() {
  return (
    <section id="memories" className="scroll-mt-3 border-y border-line bg-[#efe3d1] bg-(image:--grain) px-5 py-12 sm:py-16">
      <div className="text-center">
        <h2 className="mt-1 font-display text-5xl font-semibold text-brown sm:text-6xl">Graduation Memories</h2>
      </div>
      <div className="mx-auto mt-10 grid max-w-225 gap-9 sm:grid-cols-3 sm:gap-6">
        {photos.map(photo => (
          <figure key={photo.src} className={`relative mx-auto w-full max-w-71.25 bg-[#fff9ec] p-3 pb-4 shadow-[2px_7px_15px_#48332133] ${photo.rotation} transition-transform motion-safe:hover:rotate-0`}>
            <span aria-hidden="true" className="absolute -top-2.5 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-7 bg-[#d8b480]/62"/>
            <Photo src={`${import.meta.env.BASE_URL}${photo.src}`} alt={photo.alt} className="aspect-[1.12] w-full"/>
            <figcaption className="mt-2 text-center font-hand text-[25px] leading-tight text-brown">{photo.caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}