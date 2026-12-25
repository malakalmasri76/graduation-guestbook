import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import type { Entry } from "../types";
import { BookIntro } from "./BookIntro";
import { Note } from "./Note";
import { Flourish } from "./ui/Flourish";
import { Icon } from "./ui/Icon";
import { WritePen } from "./ui/WritePen";

const PER_PAGE = 3;
const TURN_MS = 900;
// عرض الكتاب كامل: صفحتين × 534 + حواف 16 من كل جهة
// إذا غيرته، غيّر كمان w-[1100px] و grid-cols تحت
const BOOK_WIDTH = 1100;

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

function NotesFace({ group, number }: { group: Entry[]; number: number }) {
  return (
    <div className="flex h-full flex-col px-9 py-7">
      <div className="mb-4 flex items-center justify-between gap-2 border-b border-line pb-2">
        <h3 className="font-display text-[29px] font-semibold leading-tight text-brown">
          Notes from Loved Ones
        </h3>
        <span className="text-antique">
          <Icon name="heart" size={19} />
        </span>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto">
        {group.length ? (
          <div className="space-y-3.5">
            {group.map((entry, index) => (
              <Note key={entry.id} entry={entry} index={index} />
            ))}
          </div>
        ) : (
          <p className="py-10 text-center font-hand text-[26px] text-muted">
            No notes yet. Be the first to write one ♡
          </p>
        )}
      </div>
      <p className="pt-4 text-center font-display text-sm text-antique">
        — {number} —
      </p>
    </div>
  );
}

function EndFace() {
  return (
    <div className="flex h-full flex-col items-center justify-center px-9 py-7 text-center">
      <span className="mb-3 text-antique">
        <Icon name="heart" size={36} />
      </span>
      <p className="font-display text-4xl font-semibold italic text-brown">
        The End…
      </p>
      <div className="my-3">
        <Flourish />
      </div>
      <p className="font-hand text-[26px] text-brown">…for now. Thank you ♡</p>
    </div>
  );
}

function shade(angle: number) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute inset-0"
      style={{
        backgroundColor: "#341c02",
        opacity: Math.sin((Math.abs(angle) * Math.PI) / 180) * 0.28,
      }}
    />
  );
}

type Props = { entries: Entry[]; jumpKey: number };

export function DesktopBook({ entries, jumpKey }: Props) {
  const groups: Entry[][] = [];
  for (let i = 0; i < entries.length; i += PER_PAGE)
    groups.push(entries.slice(i, i + PER_PAGE));
  if (groups.length === 0) groups.push([]);
  const pageCount = groups.length;
  const sheetCount = Math.ceil(pageCount / 2);

  const [spread, setSpread] = useState(0);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [boost, setBoost] = useState<number | null>(null);
  const [seenJump, setSeenJump] = useState(jumpKey);
  const [scale, setScale] = useState(1);
  const gesture = useRef<Gesture | null>(null);
  const boostTimer = useRef<number | undefined>(undefined);
  const wrapRef = useRef<HTMLDivElement>(null);

  if (jumpKey !== seenJump) {
    setSeenJump(jumpKey);
    setSpread(Math.floor(pageCount / 2));
  }

  useEffect(() => () => window.clearTimeout(boostTimer.current), []);

  // يصغّر الكتاب كله بنفس النسبة إذا الشاشة أضيق منه
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const observer = new ResizeObserver(() => {
      if (el.clientWidth > 0)
        setScale(Math.min(1, el.clientWidth / BOOK_WIDTH));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function holdBoost(sheet: number) {
    window.clearTimeout(boostTimer.current);
    setBoost(sheet);
  }
  function releaseBoostLater() {
    window.clearTimeout(boostTimer.current);
    boostTimer.current = window.setTimeout(() => setBoost(null), TURN_MS + 60);
  }

  function go(step: 1 | -1) {
    const next = spread + step;
    if (next < 0 || next > sheetCount) return;
    holdBoost(step > 0 ? spread : spread - 1);
    setSpread(next);
    releaseBoostLater();
  }

  function onPointerDown(e: PointerEvent<HTMLDivElement>) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const rel = (e.clientX - rect.left) / rect.width;
    const dir = rel > 0.5 ? "next" : "prev";
    if (dir === "next" && spread >= sheetCount) return;
    if (dir === "prev" && spread <= 0) return;
    gesture.current = {
      id: e.pointerId,
      dir,
      edge: rel > 0.85 || rel < 0.15,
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
      holdBoost(g.dir === "next" ? spread : spread - 1);
    }
    const width = e.currentTarget.getBoundingClientRect().width;
    const raw = g.dir === "next" ? -dx : dx;
    g.progress = Math.min(1, Math.max(0, raw / (width * 0.7)));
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
    else releaseBoostLater();
  }

  function onPointerCancel() {
    gesture.current = null;
    setDrag(null);
    releaseBoostLater();
  }

  function onKeyDown(e: KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  }

  function angleOf(j: number) {
    if (drag?.dir === "next" && j === spread) return -180 * drag.progress;
    if (drag?.dir === "prev" && j === spread - 1)
      return -180 * (1 - drag.progress);
    return j < spread ? -180 : 0;
  }

  function sheetStyle(j: number): CSSProperties {
    return {
      transform: `rotateY(${angleOf(j)}deg)`,
      zIndex: boost === j ? 5000 : j < spread ? 1000 + j : 1000 - j,
      transition: drag ? "none" : undefined,
    };
  }

  const sheets = Array.from({ length: sheetCount }, (_, j) => {
    const front = groups[2 * j];
    const back = groups[2 * j + 1];
    const angle = angleOf(j);
    return (
      <div
        key={j}
        className="col-start-2 row-start-1 grid grid-rows-[640px] origin-left [transform-style:preserve-3d] transition-transform duration-[900ms] ease-[cubic-bezier(.645,.045,.355,1)] will-change-transform"
        style={sheetStyle(j)}
      >
        <div
          className="paper relative col-start-1 row-start-1 overflow-hidden rounded-r-[7px] shadow-[inset_17px_0_22px_-19px_#694a32] [backface-visibility:hidden]"
          aria-hidden={j !== spread}
          inert={j !== spread}
        >
          <NotesFace group={front} number={2 * j + 1} />
          {shade(angle)}
        </div>
        <div
          className="paper relative col-start-1 row-start-1 overflow-hidden rounded-l-[7px] shadow-[inset_-17px_0_22px_-19px_#694a32] [backface-visibility:hidden] [transform:rotateY(180deg)]"
          aria-hidden={j !== spread - 1}
          inert={j !== spread - 1}
        >
          {back ? <NotesFace group={back} number={2 * j + 2} /> : <EndFace />}
          {shade(angle)}
        </div>
      </div>
    );
  });
  const leftEdge = 2 + Math.min(spread, 6);
  const rightEdge = 2 + Math.min(Math.max(0, sheetCount - spread), 6);

  return (
    <div ref={wrapRef} className="w-full min-w-0">
      <div
        style={{ zoom: scale }}
        className="relative isolate mx-auto w-[1100px] rounded-[12px] bg-[#5d3b1f] bg-[image:var(--grain),linear-gradient(135deg,#7d5230,#5a3920_55%,#68431f)] p-4 shadow-[0_30px_32px_-14px_#341c0275,0_8px_12px_#341c0240]"
      >
        <div
          aria-hidden="true"
          className="absolute -bottom-8 left-[53%] -z-10 h-14 w-4 bg-linear-to-r from-[#a8823f] via-[#d7b46a] to-[#a8823f] [clip-path:polygon(0_0,100%_0,100%_100%,50%_82%,0_100%)]"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[5px] rounded-[9px] border border-[#d7b46a]/45"
        />
        <div
          aria-hidden="true"
          className="absolute top-[18px] bottom-[11px] rounded-l-[3px] bg-[repeating-linear-gradient(90deg,#f8efd9_0px,#f8efd9_1.5px,#cdb78f_2.5px)] transition-[left,width] duration-700"
          style={{ left: 16 - leftEdge, width: leftEdge + 3 }}
        />
        <div
          aria-hidden="true"
          className="absolute top-[18px] bottom-[11px] rounded-r-[3px] bg-[repeating-linear-gradient(90deg,#cdb78f_0px,#f8efd9_1px,#f8efd9_2.5px)] transition-[right,width] duration-700"
          style={{ right: 16 - rightEdge, width: rightEdge + 3 }}
        />

        <div
          aria-hidden="true"
          className="absolute right-[18px] bottom-[7px] left-[18px] h-[9px] rounded-b-[3px] bg-[repeating-linear-gradient(0deg,#cdb78f_0px,#f8efd9_1px,#f8efd9_2.5px)]"
        />

        <div
          className="relative grid h-[640px] cursor-grab touch-pan-y select-none grid-cols-[534px_534px] grid-rows-[640px] [perspective:2600px] active:cursor-grabbing [&_img]:pointer-events-none"
          tabIndex={0}
          role="group"
          aria-label="Guestbook pages. Drag a page to turn it, or use the left and right arrow keys."
          onKeyDown={onKeyDown}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerCancel}
        >
          <div
            className="paper relative z-0 col-start-1 row-start-1 flex min-h-0 flex-col items-center justify-center overflow-hidden rounded-l-[7px] px-9 py-10 text-center shadow-[inset_-17px_0_22px_-19px_#694a32]"
            aria-hidden={spread !== 0}
            inert={spread !== 0}
          >
            <BookIntro />
          </div>

          {sheets}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-1/2 z-[9000] w-8 -translate-x-1/2 bg-linear-to-r from-transparent via-[#694a3238] to-transparent"
          />

          {spread < sheetCount && !drag && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 z-[9100] size-12 bg-linear-to-tl from-[#cdb48a] to-[#f6ecd6] [clip-path:polygon(100%_0,0_100%,100%_100%)]"
            />
          )}
          {spread > 0 && !drag && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 left-0 z-[9100] size-12 bg-linear-to-tr from-[#cdb48a] to-[#f6ecd6] [clip-path:polygon(0_0,0_100%,100%_100%)]"
            />
          )}
        </div>
        <WritePen className="right-8 bottom-24" />
      </div>
    </div>
  );
}
