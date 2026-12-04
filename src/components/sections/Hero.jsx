import { useEffect, useState } from 'react'
import { CalendarDays, UtensilsCrossed } from 'lucide-react'
import Button from '../ui/Button'
import Photo from '../ui/Photo'
import AddButton from '../ui/AddButton'
import { BUSINESS, formatPrice, getProduct } from '../../data/brasa'

function useSmokerClock() {
  const calc = () => {
    const now = new Date()
    const lit = new Date(now)
    lit.setHours(BUSINESS.smokerLitAt.h, BUSINESS.smokerLitAt.m, 0, 0)
    if (lit > now) lit.setDate(lit.getDate() - 1)
    const s = Math.floor((now - lit) / 1000)
    return { h: Math.floor(s / 3600), m: Math.floor((s % 3600) / 60), s: s % 60 }
  }
  const [t, setT] = useState(calc)
  useEffect(() => {
    const id = setInterval(() => setT(calc()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

const pad = (n) => String(n).padStart(2, '0')

export default function Hero() {
  const clock = useSmokerClock()
  const hero = getProduct('la-brasa')

  return (
    <section id="inicio" className="relative isolate overflow-hidden pt-28 pb-16 sm:pt-32 lg:min-h-[min(100svh,58rem)] lg:pb-0">
      {/* Resplandor de brasa detrás de la foto */}
      <div
        aria-hidden
        className="absolute top-1/3 right-[-10%] -z-10 size-[70vw] max-w-[900px] rounded-full bg-[radial-gradient(circle,rgb(196_81_28/0.35),transparent_65%)] blur-2xl lg:right-[-5%]"
      />
      {/* Palabra gigante de fondo */}
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 bottom-[-4vw] -z-10 text-center font-display text-[34vw] leading-none font-black text-transparent select-none [-webkit-text-stroke:1px_rgb(241_228_203/0.09)] lg:text-[27vw]"
      >
        BRASA
      </p>

      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-6">
        {/* Texto */}
        <div className="flex flex-col justify-center lg:col-span-6 lg:pb-24">
          <h1 className="font-display text-[19vw] leading-[0.82] font-black uppercase sm:text-[15vw] lg:text-[8.6rem] xl:text-[9.6rem]">
            <span className="block motion-safe:animate-rise">Fuego</span>
            <span className="block text-brasa motion-safe:animate-rise motion-safe:[animation-delay:120ms]">lento,</span>
            <span className="block motion-safe:animate-rise motion-safe:[animation-delay:240ms]">mordida</span>
            <span className="block pl-[0.6em] motion-safe:animate-rise motion-safe:[animation-delay:360ms]">salvaje.</span>
          </h1>

          <p className="mt-8 max-w-md text-lg leading-relaxed text-crema/70 motion-safe:animate-rise motion-safe:[animation-delay:520ms]">
            Hamburguesas smash aplastadas a 280 °C y carnes que pasan toda la noche en nuestro ahumador de leña.
            Desde Villa Crespo, sin atajos.
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3 motion-safe:animate-rise motion-safe:[animation-delay:640ms]">
            <Button href="#destacadas" size="lg">
              <UtensilsCrossed className="size-5" aria-hidden />
              Elegí tu burger
            </Button>
            <Button href="#visitanos" variant="outline" size="lg">
              <CalendarDays className="size-5" aria-hidden />
              Reservar mesa
            </Button>
          </div>
        </div>

        {/* Foto protagonista con forma de puerta de horno */}
        <div className="relative lg:col-span-6 lg:self-end">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[560px] motion-safe:animate-plate lg:mr-[-4rem] lg:ml-auto lg:max-w-none">
            <Photo
              id={hero.image}
              alt="Hamburguesa La Brasa: doble smash con cheddar fundido, sobre fondo oscuro"
              width={1400}
              sizes="(min-width: 1024px) 50vw, 100vw"
              eager
              className="h-full w-full rounded-t-full rounded-b-[2.5rem] ring-1 ring-crema/10"
              imgClassName="scale-105"
            />

            {/* Precio flotante */}
            <div className="absolute top-[18%] right-3 flex items-center gap-3 rounded-full bg-crema py-2 pr-2 pl-5 text-hollin shadow-2xl shadow-hollin/50 motion-safe:animate-rise motion-safe:[animation-delay:900ms] sm:right-[-1rem] lg:right-20">
              <div className="leading-tight">
                <p className="font-display text-xl font-black uppercase">{hero.name}</p>
                <p className="text-sm font-semibold text-brasa">{formatPrice(hero.price)}</p>
              </div>
              <AddButton productId={hero.id} name={hero.name} />
            </div>

            {/* Reloj del ahumador */}
            <div className="absolute bottom-3 left-3 max-w-[260px] rounded-3xl border border-crema/10 bg-hollin/80 p-4 sm:bottom-6 sm:max-w-[290px] sm:p-5 backdrop-blur-md motion-safe:animate-rise motion-safe:[animation-delay:1050ms] sm:left-[-2rem]">
              <div className="flex items-center gap-2 text-sm text-crema/70">
                <span className="size-2.5 rounded-full bg-llama motion-safe:animate-ember" aria-hidden />
                La Negra, nuestro ahumador, lleva encendida
              </div>
              <p className="mt-2 font-display text-4xl font-black tabular-nums sm:text-5xl" aria-live="off">
                {clock.h}
                <span className="text-2xl text-ceniza"> h </span>
                {pad(clock.m)}
                <span className="text-2xl text-ceniza"> min </span>
                <span className="text-llama">{pad(clock.s)}</span>
              </p>
              <p className="mt-1 text-sm text-crema/55">Se prende todos los días a las 5:30, con leña de quebracho.</p>
            </div>
          </div>
        </div>
      </div>

    </section>
  )
}
