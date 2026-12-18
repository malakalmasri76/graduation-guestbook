import { useEffect, useRef, useState } from "react";
import { Botanical } from "./ui/Botanical";
import { Flourish } from "./ui/Flourish";
import { Icon } from "./ui/Icon";

const LOAD_MS = 2200; 
const OPEN_MS = 1900; 

export function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [opening, setOpening] = useState(false);
  const onCompleteRef = useRef(onComplete);
  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const start = performance.now();
    let frame = 0;
    let openTimer: number | undefined;
    let doneTimer: number | undefined;

    function animate(now: number) {
      const p = Math.min((now - start) / LOAD_MS, 1);
      setProgress(p);

      if (p < 1) {
        frame = requestAnimationFrame(animate);
        return;
      }
      openTimer = window.setTimeout(() => {
        setOpening(true);
        doneTimer = window.setTimeout(
          () => onCompleteRef.current(),
          reduceMotion ? 150 : OPEN_MS,
        );
      }, 350);
    }

    frame = requestAnimationFrame(animate);
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <div
      className={`fixed inset-0 z-10000 flex items-center justify-center overflow-hidden bg-[#faf2e5] transition-opacity duration-700 ${
        opening ? 'opacity-0 delay-1100' : 'opacity-100'
      }`}
      role="status"
      aria-label="Loading graduation guestbook"
      aria-busy={!opening}
    >
      <div
        className={`relative mx-auto w-[min(81vw,365px)] py-5 transition-transform duration-1400 delay-500 ease-[cubic-bezier(.6,0,.2,1)] will-change-transform sm:w-91.25 lg:w-[384px] ${
          opening ? "scale-[4]" : "scale-100"
        }`}
      >
        <Botanical className="pointer-events-none absolute -bottom-2 left-[-16%] h-[43%] w-[30%] rotate-[-24deg] text-antique/65" />
        <Botanical className="pointer-events-none absolute right-[-15%] -top-2 h-[47%] w-[30%] rotate-28 text-antique/60" />
        <span
          aria-hidden="true"
          className="absolute right-[-10%] top-[41%] text-antique"
        >
          <Icon name="spark" size={21} />
        </span>
        <span
          aria-hidden="true"
          className="absolute left-[-8%] top-[29%] text-antique"
        >
          <Icon name="spark" size={15} />
        </span>

        <div
          className={`relative isolate aspect-[.88] rounded-l-lg rounded-r-[18px] bg-[#a38761] shadow-[13px_24px_35px_#573b343c,3px_6px_7px_#60432d4a] perspective-[1600px] transition-transform duration-900 ease-out ${
            opening ? "rotate-0" : "rotate-[5deg]"
          }`}
        >
          <div className="absolute inset-[4px_-7px_-9px_5px] -z-10 rounded-l-[7px] rounded-r-[17px] border border-[#c0a888] bg-[repeating-linear-gradient(0deg,#d7c3a1_0px,#f8efd9_1px,#f8efd9_3px)]" />
          <div
            aria-hidden="true"
            className="absolute -bottom-12 right-14.5 -z-10 h-20 w-6.25 rotate-[-9deg] bg-linear-to-r from-[#2a1602] via-[#5a3a1a] to-[#2a1602] [clip-path:polygon(0_0,100%_0,100%_100%,50%_83%,0_100%)]"
          />
          <div
            aria-hidden="true"
            className="paper absolute inset-0 overflow-hidden rounded-l-lg rounded-r-2xl shadow-[inset_14px_0_18px_-14px_#694a32]"
          />
          <div
            className="absolute inset-0 origin-left transform-3d transition-transform duration-1100 ease-[cubic-bezier(.645,.045,.355,1)]"
            style={{
              transform: opening ? "rotateY(-165deg)" : "rotateY(0deg)",
            }}
          >
            <div className="absolute inset-0 overflow-hidden rounded-l-lg rounded-r-2xl border border-[#c7ad82] bg-[#f1e5cd] bg-[image:var(--grain),linear-gradient(120deg,#e9d7b5,#f8eed9_47%,#eedfc3)] shadow-[inset_-2px_1px_4px_#fff8ea,inset_3px_0_7px_#93765045] backface-hidden">
              <div className="absolute inset-y-0 left-0 w-7 border-r border-[#9a76433b] bg-linear-to-r from-[#96703d6b] via-[#d4b98e66] to-[#b0946260] shadow-[4px_0_8px_#8c6a3b26]" />
              <div className="absolute inset-[21px_19px_21px_40px] rounded-[7px] border border-[#ab8959] before:absolute before:inset-1.25 before:rounded-sm before:border before:border-[#ae8d5b77]">
                {[
                  "top-2 left-2",
                  "top-2 right-2",
                  "bottom-2 left-2",
                  "bottom-2 right-2",
                ].map((position) => (
                  <span
                    key={position}
                    className={`absolute ${position} text-antique`}
                  >
                    <Icon name="spark" size={12} />
                  </span>
                ))}

                <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 pb-[10%] text-center text-brown sm:gap-3">
                  <span className="mb-1 text-antique">
                    <Icon name="cap" size={54} />
                  </span>
                  <span className="font-sans text-[12px] font-semibold tracking-[.24em] text-antique">
                    THE GRADUATION OF
                  </span>
                  <span className="font-display text-[clamp(2.55rem,7vw,3.65rem)] font-semibold leading-[.81]">
                    Dr. Farah
                    <br />
                    Almasri
                  </span>
                  <Flourish />
                  <span className="font-display text-[clamp(1.3rem,4vw,1.75rem)] font-semibold italic leading-none">
                    Class of 2027
                  </span>
                </div>

                <Botanical className="absolute bottom-3 left-3 h-[28%] w-[27%] -rotate-18 text-antique/75" />
                <Botanical className="absolute right-3 bottom-3 h-[28%] w-[27%] rotate-18 -scale-x-100 text-antique/75" />
              </div>

              <div
                className="absolute bottom-6 left-1/2 h-1.5 w-[60%] -translate-x-1/2 overflow-hidden rounded-full bg-[#c7ad82]/40"
                aria-hidden="true"
              >
                <div
                  className="h-full origin-left rounded-full bg-linear-to-r from-[#a38761] to-[#c7ad82]"
                  style={{ transform: `scaleX(${progress})` }}
                />
              </div>
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-l-2xl rounded-r-lg border border-[#c7ad82] bg-[#e9d7b5] bg-[image:var(--grain)] shadow-[inset_-14px_0_18px_-14px_#8c6a3b66] backface-hidden transform-[rotateY(180deg)]"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
