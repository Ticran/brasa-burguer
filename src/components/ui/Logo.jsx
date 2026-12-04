import { Flame } from 'lucide-react'

export default function Logo({ className = '' }) {
  return (
    <a href="#inicio" aria-label="BRASA, volver al inicio" className={`group inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid size-9 place-items-center rounded-lg bg-brasa text-crema transition-transform duration-500 group-hover:-rotate-12">
        <Flame className="size-5" strokeWidth={2.25} aria-hidden />
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-display text-[26px] font-black tracking-wide">BRASA</span>
        <span className="text-[10px] font-medium tracking-[0.2em] text-ceniza">Burgers &amp; Smoke</span>
      </span>
    </a>
  )
}
