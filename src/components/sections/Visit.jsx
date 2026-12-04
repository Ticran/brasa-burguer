import { useMemo, useState } from 'react'
import { CalendarCheck, Clock, Mail, MapPin, Navigation, Phone } from 'lucide-react'
import Button from '../ui/Button'
import Photo from '../ui/Photo'
import SectionHeading from '../ui/SectionHeading'
import { WhatsApp } from '../ui/BrandIcons'
import { BUSINESS, HOURS } from '../../data/brasa'

const toMin = (t) => {
  const [h, m] = t.split(':').map(Number)
  return h * 60 + m
}
const fmt = (t) => {
  const [h, m] = t.split(':').map(Number)
  return `${String(h % 24).padStart(2, '0')}:${String(m).padStart(2, '0')}`
}

function useOpenStatus() {
  return useMemo(() => {
    const now = new Date()
    const dow = now.getDay()
    const mins = now.getHours() * 60 + now.getMinutes()
    const today = HOURS.find((h) => h.dow === dow)
    const yesterday = HOURS.find((h) => h.dow === (dow + 6) % 7)

    const lateNight = yesterday.slots.find(([, end]) => toMin(end) > 1440 && mins < toMin(end) - 1440)
    if (lateNight) return { open: true, dow, text: `Abierto hasta las ${fmt(lateNight[1])}` }

    const current = today.slots.find(([s, e]) => mins >= toMin(s) && mins < toMin(e))
    if (current) return { open: true, dow, text: `Abierto hasta las ${fmt(current[1])}` }

    const later = today.slots.find(([s]) => toMin(s) > mins)
    if (later) return { open: false, dow, text: `Cerrado ahora, abrimos hoy a las ${fmt(later[0])}` }
    return { open: false, dow, text: 'Cerrado ahora' }
  }, [])
}

const field =
  'w-full rounded-xl border border-crema/15 bg-hollin px-4 py-3 text-crema placeholder:text-crema/35 transition-colors focus:border-llama focus:outline-none'

function ReservationForm() {
  const [sent, setSent] = useState(null)
  const [error, setError] = useState('')
  const d = new Date()
  const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

  const onSubmit = (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(e.currentTarget))
    const day = new Date(`${data.date}T12:00`).getDay()
    if (day === 1) {
      setError('Los lunes cerramos para descansar y limpiar el ahumador. Elegí otro día.')
      return
    }
    setError('')
    const msg = `Hola BRASA, quiero reservar una mesa para ${data.people} personas el ${data.date.split('-').reverse().join('/')} a las ${data.time}. A nombre de ${data.name}.`
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setSent(data)
  }

  if (sent) {
    return (
      <div className="flex flex-col items-start gap-4 rounded-[1.75rem] bg-carbon p-7" role="status">
        <CalendarCheck className="size-9 text-llama" aria-hidden />
        <h3 className="font-display text-3xl font-extrabold uppercase">Pedido de reserva enviado</h3>
        <p className="text-crema/70">
          {sent.name}, te abrimos WhatsApp con los datos de la reserva. Te confirmamos la mesa para {sent.people} en menos de una hora.
        </p>
        <button type="button" onClick={() => setSent(null)} className="font-semibold text-llama underline underline-offset-4">
          Hacer otra reserva
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-[1.75rem] bg-carbon p-7" aria-labelledby="reserva-titulo">
      <h3 id="reserva-titulo" className="font-display text-3xl font-extrabold uppercase">
        Reservá una mesa
      </h3>
      <p className="mt-1 text-sm text-crema/60">Para grupos de hasta 12. Más grandes, escribinos por mail.</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-sm text-crema/70">Nombre</span>
          <input required name="name" autoComplete="name" placeholder="Cómo te llamás" className={field} />
        </label>
        <label>
          <span className="mb-1.5 block text-sm text-crema/70">Día</span>
          <input required type="date" name="date" min={today} defaultValue={today} className={`${field} [color-scheme:dark]`} />
        </label>
        <label>
          <span className="mb-1.5 block text-sm text-crema/70">Horario</span>
          <select required name="time" defaultValue="21:00" className={field}>
            {['12:30', '13:30', '19:30', '20:30', '21:00', '21:30', '22:30'].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="sm:col-span-2">
          <span className="mb-1.5 block text-sm text-crema/70">Personas</span>
          <input required type="number" name="people" min={1} max={12} defaultValue={2} className={field} />
        </label>
      </div>
      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-brasa/15 px-4 py-3 text-sm text-llama">
          {error}
        </p>
      )}
      <Button type="submit" className="mt-6 w-full">
        <WhatsApp className="size-5" />
        Reservar por WhatsApp
      </Button>
    </form>
  )
}

export default function Visit() {
  const status = useOpenStatus()
  const mapSrc = `https://maps.google.com/maps?q=${encodeURIComponent(BUSINESS.mapsQuery)}&z=15&output=embed`
  const directions = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(BUSINESS.mapsQuery)}`

  return (
    <section id="visitanos" className="scroll-mt-20 border-t border-crema/10 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="Vení a comer al lado del fuego"
          intro="A dos cuadras del Parque Centenario. El ahumador está en el patio, así que vas a sentir el olor antes de ver la puerta."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-12">
          {/* Mapa */}
          <div className="relative min-h-[360px] overflow-hidden rounded-[1.75rem] bg-carbon lg:col-span-7 lg:row-span-2">
            <iframe
              title="Mapa de BRASA en Villa Crespo"
              src={mapSrc}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full grayscale invert-[0.92] hue-rotate-180 contrast-[0.9] sepia-[0.25]"
            />
            <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-hollin/90 p-5 backdrop-blur sm:right-auto">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 size-5 text-llama" aria-hidden />
                <address className="not-italic leading-snug">
                  <span className="block font-semibold">{BUSINESS.address}</span>
                  <span className="text-sm text-crema/60">{BUSINESS.area}</span>
                </address>
              </div>
              <Button href={directions} target="_blank" rel="noopener noreferrer" size="sm" variant="cream">
                <Navigation className="size-4" aria-hidden />
                Cómo llegar
              </Button>
            </div>
          </div>

          {/* Horarios */}
          <div className="rounded-[1.75rem] bg-carbon p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-4">
              <h3 className="flex items-center gap-2 font-display text-3xl font-extrabold uppercase">
                <Clock className="size-6 text-llama" aria-hidden /> Horarios
              </h3>
              <span
                className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-sm font-semibold ${
                  status.open ? 'bg-llama/15 text-llama' : 'bg-crema/10 text-crema/60'
                }`}
              >
                <span className={`size-2 rounded-full ${status.open ? 'bg-llama motion-safe:animate-ember' : 'bg-crema/40'}`} aria-hidden />
                {status.open ? 'Abierto' : 'Cerrado'}
              </span>
            </div>
            <p className="mt-2 text-sm text-crema/60">{status.text}</p>
            <dl className="mt-5 divide-y divide-crema/10">
              {HOURS.map((h) => {
                const isToday = h.dow === status.dow
                return (
                  <div key={h.day} className={`flex justify-between gap-4 py-2.5 ${isToday ? 'text-llama' : ''}`}>
                    <dt className={isToday ? 'font-semibold' : 'text-crema/75'}>
                      {h.day}
                      {isToday && <span className="ml-2 text-xs font-normal">hoy</span>}
                    </dt>
                    <dd className="text-right tabular-nums">
                      {h.slots.length
                        ? h.slots.map(([s, e]) => (
                            <span key={s} className="block">
                              {fmt(s)} a {fmt(e)}
                            </span>
                          ))
                        : 'Cerrado'}
                    </dd>
                  </div>
                )
              })}
            </dl>
          </div>

          {/* Contacto */}
          <div className="grid gap-3 rounded-[1.75rem] bg-carbon p-7 lg:col-span-5">
            <h3 className="font-display text-3xl font-extrabold uppercase">Contacto</h3>
            {[
              { icon: Phone, label: BUSINESS.phone, href: BUSINESS.phoneHref, hint: 'Llamanos' },
              { icon: WhatsApp, label: 'Pedidos por WhatsApp', href: `https://wa.me/${BUSINESS.whatsapp}`, hint: 'Escribinos', external: true },
              { icon: Mail, label: BUSINESS.email, href: `mailto:${BUSINESS.email}`, hint: 'Eventos y grupos grandes' },
            ].map(({ icon: Icon, label, href, hint, external }) => (
              <a
                key={href}
                href={href}
                {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="group flex items-center gap-4 rounded-2xl p-2 -m-2 transition-colors hover:bg-tizon focus-visible:outline-2 focus-visible:outline-llama"
              >
                <span className="grid size-11 place-items-center rounded-full bg-tizon text-llama transition-colors group-hover:bg-brasa group-hover:text-crema">
                  <Icon className="size-5" aria-hidden />
                </span>
                <span className="leading-tight">
                  <span className="block text-sm text-ceniza">{hint}</span>
                  <span className="font-semibold break-all">{label}</span>
                </span>
              </a>
            ))}
          </div>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-12">
          <div className="relative isolate flex min-h-[420px] flex-col justify-end overflow-hidden rounded-[1.75rem] p-7 sm:p-10 lg:col-span-7">
            <Photo
              id="1561758033-d89a9ad46330"
              alt=""
              width={1100}
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="absolute inset-0 -z-10"
            />
            <div className="absolute inset-0 -z-10 bg-gradient-to-t from-hollin via-hollin/70 to-hollin/10" aria-hidden />
            <p className="font-display text-4xl leading-none font-black uppercase sm:text-5xl">¿Preferís comer en casa?</p>
            <p className="mt-3 max-w-lg text-crema/65">
              Hacemos envíos a Villa Crespo, Palermo, Almagro y Chacarita. Las smash viajan con el pan aparte para que lleguen crocantes.
            </p>
            <Button href="#menu" variant="cream" className="mt-6 self-start">
              Armar mi pedido
            </Button>
          </div>
          <div className="lg:col-span-5">
            <ReservationForm />
          </div>
        </div>
      </div>
    </section>
  )
}
