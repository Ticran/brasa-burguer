import { Flame } from 'lucide-react'
import { PROMOS } from '../../data/brasa'

export default function PromoStrip() {
  const row = (hidden) => (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {PROMOS.map((p) => (
        <li key={p} className="flex items-center gap-6 px-6 font-display text-2xl font-extrabold whitespace-nowrap uppercase sm:text-3xl">
          {p}
          <Flame className="size-6 text-hollin/60" aria-hidden />
        </li>
      ))}
    </ul>
  )
  return (
    <div className="group relative -rotate-1 overflow-hidden bg-brasa py-4 text-hollin" aria-label="Promociones de la semana">
      <div className="flex w-max motion-safe:animate-marquee group-hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </div>
  )
}
