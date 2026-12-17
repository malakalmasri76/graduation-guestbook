import { useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from 'react'
import type { Entry } from '../types'
import { BookIntro } from './BookIntro'
import { Note } from './Note'
import { Icon } from './ui/Icon'
import { WritePen } from './ui/WritePen'

const PER_PAGE = 3
const MAX_ANGLE = 115

type Drag = { dir: 'next' | 'prev'; progress: number }
type Gesture = {
  id: number
  dir: 'next' | 'prev'
  edge: boolean
  startX: number
  startY: number
  lastX: number
  lastT: number
  v: number
  progress: number
  moved: boolean
}

type Props = { entries: Entry[]; jumpKey: number }

export function MobileBook({ entries, jumpKey }: Props) {
  const noteLeaves: Entry[][] = []
  for (let i = 0; i < entries.length; i += PER_PAGE) noteLeaves.push(entries.slice(i, i + PER_PAGE))
  const leafCount = noteLeaves.length + 1

  const [leaf, setLeaf] = useState(0)
  const [drag, setDrag] = useState<Drag | null>(null)
  const [seenJump, setSeenJump] = useState(jumpKey)
  const gesture = useRef<Gesture | null>(null)

  if (jumpKey !== seenJump) {
    setSeenJump(jumpKey)
    setLeaf(leafCount - 1)
  }

  function go(step: number) {
    setLeaf(current => Math.min(leafCount - 1, Math.max(0, current + step)))
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    const rect = e.currentTarget.getBoundingClientRect()
    const rel = (e.clientX - rect.left) / rect.width
    const dir = rel > 0.55 ? 'next' : rel < 0.45 ? 'prev' : null
    if (!dir) return
    if (dir === 'next' && leaf >= leafCount - 1) return
    if (dir === 'prev' && leaf <= 0) return
    gesture.current = {
      id: e.pointerId, dir, edge: rel > 0.78 || rel < 0.22,
      startX: e.clientX, startY: e.clientY,
      lastX: e.clientX, lastT: performance.now(),
      v: 0, progress: 0, moved: false,
    }
    e.currentTarget.setPointerCapture(e.pointerId)
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current
    if (!g || g.id !== e.pointerId) return
    const dx = e.clientX - g.startX
    const dy = e.clientY - g.startY
    if (!g.moved) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return
      if (Math.abs(dy) > Math.abs(dx)) { gesture.current = null; return }
      g.moved = true
    }
    const width = e.currentTarget.getBoundingClientRect().width
    const raw = g.dir === 'next' ? -dx : dx
    g.progress = Math.min(1, Math.max(0, raw / (width * 0.8)))
    const now = performance.now()
    g.v = (e.clientX - g.lastX) / Math.max(1, now - g.lastT)
    g.lastX = e.clientX
    g.lastT = now
    setDrag({ dir: g.dir, progress: g.progress })
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current
    gesture.current = null
    if (!g || g.id !== e.pointerId) return
    if (!g.moved) {
      if (g.edge) go(g.dir === 'next' ? 1 : -1)
      return
    }
    const flick = g.dir === 'next' ? g.v < -0.5 : g.v > 0.5
    const commit = g.progress > 0.3 || (flick && g.progress > 0.05)
    setDrag(null)
    if (commit) go(g.dir === 'next' ? 1 : -1)
  }

  function onPointerCancel() {
    gesture.current = null
    setDrag(null)
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === 'ArrowRight') go(1)
    if (e.key === 'ArrowLeft') go(-1)
  }

  function angleOf(i: number) {
    if (drag?.dir === 'next' && i === leaf) return -MAX_ANGLE * drag.progress
    if (drag?.dir === 'prev' && i === leaf - 1) return -MAX_ANGLE * (1 - drag.progress)
    return i < leaf ? -MAX_ANGLE : 0
  }

  function leafStyle(i: number): CSSProperties {
    const flipped = i < leaf
    const visible = i === leaf || i === leaf + 1 || (drag?.dir === 'prev' && i === leaf - 1)
    return {
      transform: `rotateY(${angleOf(i)}deg)`,
      opacity: visible ? 1 : 0,
      zIndex: flipped ? 100 + i : 100 - i,
      transition: drag ? 'none' : undefined,
    }
  }

  function turnShade(i: number) {
    return (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-l from-[#341c0240] to-transparent transition-opacity duration-700"
        style={{ opacity: Math.min(1, Math.abs(angleOf(i)) / MAX_ANGLE), transition: drag ? 'none' : undefined }}
      />
    )
  }

  const pageBase =
    'paper relative col-start-1 row-start-1 flex min-h-[470px] origin-left flex-col overflow-hidden rounded-r-[6px] px-5 py-6 shadow-[inset_14px_0_18px_-14px_#694a32] [backface-visibility:hidden] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.645,.045,.355,1)] will-change-transform'

  return (
    <div>
      <div className="relative isolate mx-auto max-w-[420px] rounded-[10px] border border-[#99714c] bg-[#aa855c] py-[6px] pr-[6px] pl-[16px] shadow-[0_16px_30px_#6141293b]">
                <div aria-hidden="true" className="absolute inset-y-[3px] -right-[6px] -z-10 w-[10px] rounded-r-[6px] border border-[#c0a888] bg-[repeating-linear-gradient(90deg,#d7c3a1_0px,#f8efd9_1px,#f8efd9_3px)]"/>
                <div aria-hidden="true" className="absolute inset-y-0 left-0 w-[16px] rounded-l-[10px] bg-linear-to-r from-[#7a5a38] to-[#aa855c]"/>

        <div
          className="relative grid cursor-grab touch-pan-y select-none [perspective:1800px] active:cursor-grabbing"
          tabIndex={0}
          role="group"
          aria-label="Guestbook pages. Drag the page edge, or use the left and right arrow keys, to turn pages."
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
                    <div className={`${pageBase} items-center justify-center text-center`} style={leafStyle(0)} aria-hidden={leaf !== 0} inert={leaf !== 0}>
            <BookIntro/>
            {turnShade(0)}
          </div>

                    {noteLeaves.map((group, n) => {
            const i = n + 1
            return (
              <div key={group[0].id} className={pageBase} style={leafStyle(i)} aria-hidden={leaf !== i} inert={leaf !== i}>
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2">
                  <h3 className="font-display text-[24px] font-semibold leading-tight text-brown">Notes from Loved Ones</h3>
                  <span className="text-antique"><Icon name="heart" size={18}/></span>
                </div>
                <div className="space-y-3.5">
                  {group.map((entry, index) => <Note key={entry.id} entry={entry} index={index}/>)}
                </div>
                <p className="mt-auto pt-4 text-center font-display text-sm text-antique">— {i} —</p>
                {turnShade(i)}
              </div>
            )
          })}

                    {leaf < leafCount - 1 && !drag && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 z-[200] size-10 bg-linear-to-tl from-[#cdb48a] to-[#f6ecd6] [clip-path:polygon(100%_0,0_100%,100%_100%)]"
            />
          )}
        </div>
        <WritePen className="right-5 bottom-16"/>
      </div>

      <p className="mt-6 text-center text-sm font-semibold text-brown" aria-live="polite">Page {leaf + 1} of {leafCount}</p>
      <p className="mt-1 text-center text-xs text-muted">Drag the edge of the page to turn it</p>
    </div>
  )
}