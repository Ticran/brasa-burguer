import { useState } from 'react'
import { Thermometer, TreePine, Timer } from 'lucide-react'
import Photo from '../ui/Photo'
import Button from '../ui/Button'
import SectionHeading from '../ui/SectionHeading'
import { CUTS, getProduct } from '../../data/brasa'
import { useOrder } from '../../context/OrderContext'

const MAX_HOURS = Math.max(...CUTS.map((c) => c.hours))

export default function Smokehouse() {
  const [activeId, setActiveId] = useState(CUTS[0].id)
  const cut = CUTS.find((c) => c.id === activeId)
  const product = getProduct(cut.productId)
  const { add } = useOrder()

  return (
    <section id="ahumados" className="relative scroll-mt-20 overflow-hidden py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Lo que pasa la noche en el humo"
          intro="La Negra trabaja a baja temperatura y con leña de verdad, nada de gas ni humo líquido. Elegí un corte para ver cuánto tiempo le dedicamos."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Foto del corte */}
          <div className="relative lg:col-span-6">
            <div className="relative aspect-[5/6] overflow-hidden rounded-[2rem] sm:aspect-[4/3] lg:aspect-[5/6]">
              {CUTS.map((c) => (
                <Photo
                  key={c.id}
                  id={c.image}
                  alt={c.id === activeId ? c.name : ''}
                  width={1100}
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={`absolute inset-0 transition-all duration-700 ${c.id === activeId ? 'scale-100 opacity-100' : 'scale-105 opacity-0'}`}
                />
              ))}
              <div className="absolute inset-0 bg-gradient-to-t from-hollin via-hollin/10 to-transparent" aria-hidden />
              <p className="absolute bottom-6 left-6 font-display text-[7rem] leading-none font-black text-crema sm:text-[9rem]">
                <span key={cut.id} className="inline-block motion-safe:animate-rise motion-safe:[animation-duration:600ms]">
                  {cut.hours}
                </span>
                <span className="ml-2 text-4xl text-llama sm:text-5xl">horas</span>
              </p>
            </div>
          </div>

          {/* Selector y detalle */}
          <div className="flex flex-col lg:col-span-6">
            <div role="radiogroup" aria-label="Cortes ahumados" className="flex flex-col">
              {CUTS.map((c) => {
                const selected = c.id === activeId
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setActiveId(c.id)}
                    className="group border-b border-crema/10 py-4 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-llama"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span
                        className={`font-display text-3xl font-extrabold uppercase transition-colors duration-300 sm:text-4xl ${
                          selected ? 'text-llama' : 'text-crema/60 group-hover:text-crema'
                        }`}
                      >
                        {c.name}
                      </span>
                      <span className={`text-sm tabular-nums ${selected ? 'text-llama' : 'text-ceniza'}`}>{c.hours} h</span>
                    </div>
                    {/* Barra proporcional al tiempo de ahumado */}
                    <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-crema/10">
                      <div
                        className={`h-full rounded-full transition-all duration-700 ${selected ? 'bg-llama' : 'bg-crema/25 group-hover:bg-crema/40'}`}
                        style={{ width: `${(c.hours / MAX_HOURS) * 100}%` }}
                      />
                    </div>
                  </button>
                )
              })}
            </div>

            <div key={cut.id} className="mt-8 motion-safe:animate-rise motion-safe:[animation-duration:600ms]">
              <dl className="grid grid-cols-3 gap-3">
                {[
                  { icon: Timer, label: 'Tiempo', value: `${cut.hours} horas` },
                  { icon: Thermometer, label: 'Temperatura', value: `${cut.temp} °C` },
                  { icon: TreePine, label: 'Leña', value: cut.wood },
                ].map(({ icon: Icon, label, value }) => (
                  <div key={label} className="rounded-2xl bg-carbon p-4">
                    <Icon className="size-5 text-llama" aria-hidden />
                    <dt className="mt-3 text-xs text-ceniza">{label}</dt>
                    <dd className="mt-0.5 font-semibold leading-snug">{value}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-6 text-lg leading-relaxed text-crema/70">{cut.description}</p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Button onClick={() => add(product.id)}>Pedir {product.name}</Button>
                <span className="text-sm text-ceniza">Sale del ahumador a las 12:00, hasta agotar.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
