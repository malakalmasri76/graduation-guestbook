import { useState } from 'react'

export function Photo({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const [failed, setFailed] = useState(false)
  return failed ? (
    <div role="img" aria-label={`${alt} (unavailable)`} className={`grid place-items-center bg-[#e8d9bf] px-3 text-center text-sm text-ink ${className}`}>
      Photo unavailable
    </div>
  ) : (
    <img className={`block object-cover ${className}`} src={src} alt={alt} loading="lazy" onError={() => setFailed(true)}/>
  )
}