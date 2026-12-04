import { useState } from 'react'
import { ArrowUp, Send } from 'lucide-react'
import Logo from '../ui/Logo'
import { Facebook, Instagram, TikTok, WhatsApp, YouTube } from '../ui/BrandIcons'
import { BUSINESS, NAV_LINKS } from '../../data/brasa'

const SOCIALS = [
  { icon: Instagram, href: BUSINESS.instagram, label: 'Instagram' },
  { icon: TikTok, href: BUSINESS.tiktok, label: 'TikTok' },
  { icon: Facebook, href: BUSINESS.facebook, label: 'Facebook' },
  { icon: YouTube, href: BUSINESS.youtube, label: 'YouTube' },
  { icon: WhatsApp, href: `https://wa.me/${BUSINESS.whatsapp}`, label: 'WhatsApp' },
]

function Newsletter() {
  const [done, setDone] = useState(false)
  if (done) {
    return (
      <p role="status" className="rounded-2xl bg-carbon px-5 py-4 text-crema/80">
        Listo, quedaste anotado. El próximo martes te llega el aviso de qué sale del ahumador.
      </p>
    )
  }
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault()
        setDone(true)
      }}
      className="flex gap-2 rounded-full bg-carbon p-1.5 ring-1 ring-crema/10 focus-within:ring-llama"
    >
      <label htmlFor="newsletter" className="sr-only">
        Tu email
      </label>
      <input
        id="newsletter"
        type="email"
        required
        autoComplete="email"
        placeholder="tu@email.com"
        className="w-0 min-w-0 flex-1 bg-transparent px-4 text-crema placeholder:text-crema/35 focus:outline-none"
      />
      <button
        type="submit"
        className="inline-flex h-11 shrink-0 items-center gap-2 rounded-full bg-brasa px-4 font-semibold sm:px-5 text-crema transition-colors hover:bg-llama hover:text-hollin active:scale-95"
      >
        <Send className="size-4" aria-hidden />
        <span className="sr-only sm:not-sr-only">Suscribirme</span>
      </button>
    </form>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-crema/10 pt-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm leading-relaxed text-crema/60">
              Hamburguesas smash y carnes ahumadas con leña en Villa Crespo, Buenos Aires. Abrimos de martes a domingo.
            </p>
            <ul className="mt-7 flex gap-2">
              {SOCIALS.map(({ icon: Icon, href, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`BRASA en ${label}`}
                    className="grid size-11 place-items-center rounded-full border border-crema/15 text-crema/80 transition-all duration-300 hover:-translate-y-1 hover:border-brasa hover:bg-brasa hover:text-crema focus-visible:outline-2 focus-visible:outline-llama"
                  >
                    <Icon className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav className="min-w-0 lg:col-span-2" aria-label="Pie de página">
            <h3 className="font-display text-xl font-extrabold uppercase text-crema/50">Explorá</h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2.5 lg:grid-cols-1">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-crema/80 transition-colors hover:text-llama">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 lg:col-span-5">
            <h3 className="font-display text-xl font-extrabold uppercase text-crema/50">El aviso del martes</h3>
            <p className="mt-4 mb-5 max-w-md text-crema/70">
              Una vez por semana te contamos los cortes del finde y las promos antes que nadie. Sin spam, prometido.
            </p>
            <Newsletter />
            <address className="mt-8 grid gap-1 text-sm not-italic text-crema/60">
              <span>
                {BUSINESS.address}, {BUSINESS.area}
              </span>
              <a href={BUSINESS.phoneHref} className="hover:text-llama">
                {BUSINESS.phone}
              </a>
              <a href={`mailto:${BUSINESS.email}`} className="break-all hover:text-llama">
                {BUSINESS.email}
              </a>
            </address>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-crema/10 py-6 text-sm text-crema/45 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} BRASA Burgers &amp; Smoke. Todos los derechos reservados.</p>
          <a href="#inicio" className="group inline-flex items-center gap-2 transition-colors hover:text-llama">
            Volver arriba
            <ArrowUp className="size-4 transition-transform group-hover:-translate-y-1" aria-hidden />
          </a>
        </div>
      </div>
      <p
        aria-hidden
        className="pointer-events-none -mb-[3vw] text-center font-display text-[30vw] leading-[0.8] font-black text-brasa/90 select-none"
      >
        BRASA
      </p>
    </footer>
  )
}
