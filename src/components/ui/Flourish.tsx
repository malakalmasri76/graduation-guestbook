import { Icon } from './Icon'

export function Flourish() {
  return (
    <span aria-hidden="true" className="inline-flex items-center gap-2 text-antique">
      <span className="h-px w-8 bg-current/45"/>
      <Icon name="spark" size={12}/>
      <span className="h-px w-8 bg-current/45"/>
    </span>
  )
}