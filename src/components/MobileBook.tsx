import {
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Entry } from "../types";
import { BookIntro } from "./BookIntro";
import { Note } from "./Note";
import { Icon } from "./ui/Icon";
import { WritePen } from "./ui/WritePen";
import { Flourish } from "./ui/Flourish";

const PER_PAGE = 2;
const MAX_ANGLE = 115;

type Drag = { dir: "next" | "prev"; progress: number };
type Gesture = {
  id: number;
  dir: "next" | "prev";
  edge: boolean;
  startX: number;
  startY: number;
  lastX: number;
  lastT: number;
  v: number;
  progress: number;
  moved: boolean;
};

type Props = { entries: Entry[]; jumpKey: number };

export function MobileBook({ entries, jumpKey }: Props) {
  const noteLeaves: Entry[][] = [];
  for (let i = 0; i < entries.length; i += PER_PAGE)
    noteLeaves.push(entries.slice(i, i + PER_PAGE));
  const leafCount = noteLeaves.length + 2;

  const [leaf, setLeaf] = useState(0);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [seenJump, setSeenJump] = useState(jumpKey);
  const gesture = useRef<Gesture | null>(null);

  if (jumpKey !== seenJump) {
    setSeenJump(jumpKey);
    setLeaf(leafCount - 2);
  }

  function go(step: number) {
    setLeaf((current) => Math.min(leafCount - 1, Math.max(0, current + step)));
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = (e.clientX - rect.left) / rect.width;
    const dir = rel > 0.55 ? "next" : rel < 0.45 ? "prev" : null;
    if (!dir) return;
    if (dir === "next" && leaf >= leafCount - 1) return;
    if (dir === "prev" && leaf <= 0) return;
    gesture.current = {
      id: e.pointerId,
      dir,
      edge: rel > 0.78 || rel < 0.22,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastT: performance.now(),
      v: 0,
      progress: 0,
      moved: false,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    if (!g || g.id !== e.pointerId) return;
    const dx = e.clientX - g.startX;
    const dy = e.clientY - g.startY;
    if (!g.moved) {
      if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        gesture.current = null;
        return;
      }
      g.moved = true;
    }
    const width = e.currentTarget.getBoundingClientRect().width;
    const raw = g.dir === "next" ? -dx : dx;
    g.progress = Math.min(1, Math.max(0, raw / (width * 0.8)));
    const now = performance.now();
    g.v = (e.clientX - g.lastX) / Math.max(1, now - g.lastT);
    g.lastX = e.clientX;
    g.lastT = now;
    setDrag({ dir: g.dir, progress: g.progress });
  }

  function onPointerUp(e: PointerEvent<HTMLDivElement>) {
    const g = gesture.current;
    gesture.current = null;
    if (!g || g.id !== e.pointerId) return;
    if (!g.moved) {
      if (g.edge) go(g.dir === "next" ? 1 : -1);
      return;
    }
    const flick = g.dir === "next" ? g.v < -0.5 : g.v > 0.5;
    const commit = g.progress > 0.3 || (flick && g.progress > 0.05);
    setDrag(null);
    if (commit) go(g.dir === "next" ? 1 : -1);
  }

  function onPointerCancel() {
    gesture.current = null;
    setDrag(null);
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  function angleOf(i: number) {
    if (drag?.dir === "next" && i === leaf) return -MAX_ANGLE * drag.progress;
    if (drag?.dir === "prev" && i === leaf - 1)
      return -MAX_ANGLE * (1 - drag.progress);
    return i < leaf ? -MAX_ANGLE : 0;
  }

  function leafStyle(i: number): CSSProperties {
    const flipped = i < leaf;
    const visible =
      i === leaf || i === leaf + 1 || (drag?.dir === "prev" && i === leaf - 1);
    return {
      transform: `rotateY(${angleOf(i)}deg)`,
      opacity: visible ? 1 : 0,
      zIndex: flipped ? 100 + i : 100 - i,
      transition: drag ? "none" : undefined,
    };
  }

  function turnShade(i: number) {
    return (
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-l from-[#341c0240] to-transparent transition-opacity duration-700"
        style={{
          opacity: Math.min(1, Math.abs(angleOf(i)) / MAX_ANGLE),
          transition: drag ? "none" : undefined,
        }}
      />
    );
  }

  const pageBase =
    "paper relative col-start-1 row-start-1 flex h-[clamp(470px,72svh,640px)] origin-left flex-col overflow-hidden rounded-r-[6px] px-5 py-6 shadow-[inset_14px_0_16px_-12px_#694a32,inset_-3px_0_3px_-2px_#d9c7a3] [backface-visibility:hidden] transition-[transform,opacity] duration-700 ease-[cubic-bezier(.645,.045,.355,1)] will-change-transform";
  const remaining = Math.max(0, leafCount - 1 - leaf);
  const edge = 2 + Math.min(remaining, 6);
  return (
    <div>
      <div className="relative isolate mx-auto max-w-[420px] rounded-l-[8px] rounded-r-[14px] bg-[#5d3b1f] bg-[image:var(--grain),linear-gradient(135deg,#7d5230,#5a3920_55%,#68431f)] py-[11px] pr-[11px] pl-[22px] shadow-[0_26px_28px_-12px_#341c0270,0_6px_10px_#341c0240]">
        <div
          aria-hidden="true"
          className="absolute -bottom-7 right-12 -z-10 h-12 w-3.5 bg-linear-to-r from-[#a8823f] via-[#d7b46a] to-[#a8823f] [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)]"
        />

        <div
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-3.5 rounded-l-[8px] bg-linear-to-r from-[#2f1c0b] via-[#6b4423] to-[#4a2d14]"
        >
          {["top-[11%]", "top-[13.5%]", "bottom-[13.5%]", "bottom-[11%]"].map(
            (position) => (
              <span
                key={position}
                className={`absolute inset-x-0 h-px bg-[#d7b46a]/60 ${position}`}
              />
            ),
          )}
        </div>

        <div
          aria-hidden="true"
          className="absolute inset-y-[11px] left-3.5 w-2 bg-linear-to-r from-[#2a180a99] via-[#2a180a33] to-transparent"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[4px_4px_4px_17px] rounded-l-[3px] rounded-r-[11px] border border-[#d7b46a]/45"
        />

        <div
          aria-hidden="true"
          className="absolute top-[14px] bottom-[9px] rounded-r-[3px] bg-[repeating-linear-gradient(90deg,#cdb78f_0px,#f8efd9_1px,#f8efd9_2.5px)] transition-[right,width] duration-700"
          style={{ right: 11 - edge, width: edge + 3 }}
        />
        <div
          aria-hidden="true"
          className="absolute right-[14px] bottom-[6px] left-[26px] h-[8px] rounded-b-[3px] bg-[repeating-linear-gradient(0deg,#cdb78f_0px,#f8efd9_1px,#f8efd9_2.5px)]"
        />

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
          <div
            className={`${pageBase} items-center justify-center text-center`}
            style={leafStyle(0)}
            aria-hidden={leaf !== 0}
            inert={leaf !== 0}
          >
            <BookIntro />
            {turnShade(0)}
          </div>

          {noteLeaves.map((group, n) => {
            const i = n + 1;
            return (
              <div
                key={group[0].id}
                className={pageBase}
                style={leafStyle(i)}
                aria-hidden={leaf !== i}
                inert={leaf !== i}
              >
                <div className="mb-3 flex items-center justify-between gap-2 border-b border-line pb-2">
                  <h3 className="font-display text-[24px] font-semibold leading-tight text-brown">
                    Notes from Loved Ones
                  </h3>
                  <span className="text-antique">
                    <Icon name="heart" size={18} />
                  </span>
                </div>
                <div className="min-h-0 flex-1 space-y-3.5 overflow-y-auto overscroll-contain pr-1"> 
                  {group.map((entry, index) => (
                    <Note key={entry.id} entry={entry} index={index} />
                  ))}
                </div>
                <p className="mt-auto pt-4 text-center font-display text-sm text-antique">
                  — {i} —
                </p>
                {turnShade(i)}
              </div>
            );
          })}

          <div
            className={`${pageBase} items-center justify-center text-center`}
            style={leafStyle(leafCount - 1)}
            aria-hidden={leaf !== leafCount - 1}
            inert={leaf !== leafCount - 1}
          >
            <span className="mb-3 text-antique">
              <Icon name="heart" size={36} />
            </span>
            <p className="font-display text-4xl font-semibold italic text-brown">
              The End…
            </p>
            <div className="my-3">
              <Flourish />
            </div>
            <p className="font-hand text-[26px] text-brown">
              …for now. Thank you ♡
            </p>
            {turnShade(leafCount - 1)}
          </div>

          {leaf < leafCount - 1 && !drag && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 z-[200] size-10 bg-linear-to-tl from-[#cdb48a] to-[#f6ecd6] [clip-path:polygon(100%_0,0_100%,100%_100%)]"
            />
          )}
          {leaf > 0 && !drag && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 z-[200] size-10 bg-linear-to-tr from-[#cdb48a] to-[#f6ecd6] [clip-path:polygon(0_0,0_100%,100%_100%)]"
            />
          )}
        </div>
        <WritePen className="right-5 bottom-16" />
      </div>
    </div>
  );
}
