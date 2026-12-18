import { Paw } from './Icons'

/** Round, slowly spinning sticker with text set around the edge. Position it via className (absolute/relative). */
export function Sticker({ text, className = '' }: { text: string; className?: string }) {
  return (
    <div className={`grid place-items-center rounded-full bg-yolk-500 text-ink shadow-xl ${className}`}>
      <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full motion-safe:animate-[spin_24s_linear_infinite]" aria-hidden>
        <defs>
          <path id="sticker-circle" d="M100 100m-74 0a74 74 0 1 1 148 0a74 74 0 1 1-148 0" />
        </defs>
        <text className="fill-ink font-sans text-[17px] font-bold uppercase" letterSpacing="3.2">
          <textPath href="#sticker-circle">{text}</textPath>
        </text>
      </svg>
      <Paw className="h-[30%] w-[30%]" />
      <span className="sr-only">{text}</span>
    </div>
  )
}
