import { Icon } from './Icon'

export function WritePen({ className = '' }: { className?: string }) {
  return (
    <a
      href="#write"
      aria-label="Write a message"
      title="Write a message"
      className={`absolute z-20 grid size-11 place-items-center rounded-full border border-[#fff7ed]/30 bg-brown text-[#fff7ed] shadow-[0_4px_10px_#341c0240] transition-colors hover:bg-[#4d2d12] ${className}`}
    >
      <Icon name="pen" size={19}/>
    </a>
  )
}