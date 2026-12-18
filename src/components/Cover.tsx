import { Botanical } from "./ui/Botanical";
import { Flourish } from "./ui/Flourish";
import { Icon } from "./ui/Icon";

export function Cover() {
  return (
    <div
      className="relative mx-auto w-[min(81vw,365px)] py-5 sm:w-91.25 lg:w-[384px]"
      aria-label="Decorative cream graduation journal cover"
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
      <div className="relative isolate aspect-[.88] rotate-[5deg] rounded-l-lg rounded-r-[18px] bg-[#a38761] shadow-[13px_24px_35px_#573b343c,3px_6px_7px_#60432d4a] duration-500 motion-safe:hover:rotate-3">
        <div className="absolute inset-[4px_-7px_-9px_5px] -z-10 rounded-l-[7px] rounded-r-[17px] border border-[#c0a888] bg-[repeating-linear-gradient(0deg,#d7c3a1_0px,#f8efd9_1px,#f8efd9_3px)]" />
        <div
          aria-hidden="true"
          className="absolute -bottom-12 right-14.5 -z-10 h-20 w-6.25 rotate-[-9deg] bg-linear-to-r from-[#2a1602] via-[#5a3a1a] to-[#2a1602] [clip-path:polygon(0_0,100%_0,100%_100%,50%_83%,0_100%)]"
        />
        <div className="absolute inset-0 overflow-hidden rounded-l-lg rounded-r-2xl border border-[#c7ad82] bg-[#f1e5cd] bg-[image:var(--grain),linear-gradient(120deg,#e9d7b5,#f8eed9_47%,#eedfc3)] shadow-[inset_-2px_1px_4px_#fff8ea,inset_3px_0_7px_#93765045]">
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
        </div>
      </div>
    </div>
  );
}
