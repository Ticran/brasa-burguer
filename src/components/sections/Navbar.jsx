import { useEffect, useState } from 'react'
import { Menu, ShoppingBag, X } from 'lucide-react'
import Logo from '../ui/Logo'
import { NAV_LINKS } from '../../data/brasa'
import { useOrder } from '../../context/OrderContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [active, setActive] = useState('')
  const { count, open, bumpKey } = useOrder()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Marca la sección visible en la navegación
  useEffect(() => {
    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(Boolean)
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    sections.forEach((s) => io.observe(s))
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    const onKey = (e) => e.key === 'Escape' && setMobileOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled || mobileOpen ? 'bg-hollin/85 py-3 shadow-[0_1px_0] shadow-crema/10 backdrop-blur-xl' : 'py-5'
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8" aria-label="Principal">
        <Logo />

        <ul className="hidden items-center gap-1 lg:flex">
          {NAV_LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                aria-current={active === l.href ? 'true' : undefined}
                className={`relative rounded-full px-4 py-2 text-[15px] font-medium transition-colors duration-300 hover:text-llama focus-visible:outline-2 focus-visible:outline-llama ${
                  active === l.href ? 'text-llama' : 'text-crema/80'
                }`}
              >
                {l.label}
                <span
                  className={`absolute inset-x-4 -bottom-0.5 h-0.5 origin-left rounded-full bg-llama transition-transform duration-300 ${
                    active === l.href ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={open}
            className="group inline-flex h-11 items-center gap-2.5 rounded-full bg-brasa pr-2 pl-5 font-semibold text-crema transition-all duration-300 hover:bg-llama hover:text-hollin focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-llama active:scale-95"
          >
            <span className="hidden sm:inline">Pedir ahora</span>
            <span className="sm:hidden">Pedir</span>
            <span
              key={bumpKey}
              className={`grid size-7 place-items-center rounded-full bg-hollin/25 text-sm tabular-nums ${bumpKey ? 'motion-safe:animate-bump' : ''}`}
            >
              {count > 0 ? count : <ShoppingBag className="size-4" aria-hidden />}
            </span>
            <span className="sr-only">{count} productos en el pedido</span>
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-controls="menu-movil"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="grid size-11 place-items-center rounded-full border border-crema/20 transition-colors hover:border-llama hover:text-llama lg:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

    </header>
      {/* Menú móvil */}
      <div
        id="menu-movil"
        className={`fixed inset-0 z-30 overflow-y-auto bg-hollin pt-20 transition-all duration-500 lg:hidden ${
          mobileOpen ? 'visible opacity-100' : 'invisible opacity-0'
        }`}
      >
        <ul className="flex flex-col px-5 pt-6">
          {NAV_LINKS.map((l, i) => (
            <li
              key={l.href}
              style={{ transitionDelay: mobileOpen ? `${80 + i * 50}ms` : '0ms' }}
              className={`border-b border-crema/10 transition-all duration-500 ${mobileOpen ? 'translate-x-0 opacity-100' : '-translate-x-6 opacity-0'}`}
            >
              <a
                href={l.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-baseline justify-between py-4 font-display text-4xl font-extrabold uppercase transition-colors hover:text-llama"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  )
}
