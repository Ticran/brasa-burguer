import { useEffect, useRef, useState } from 'react'
import { Bike, CheckCircle2, Minus, Plus, ShoppingBag, Store, Trash2, X } from 'lucide-react'
import Photo from '../ui/Photo'
import Button from '../ui/Button'
import { WhatsApp } from '../ui/BrandIcons'
import { BUSINESS, formatPrice } from '../../data/brasa'
import { useOrder } from '../../context/OrderContext'

function QtyControl({ qty, onChange, name }) {
  const btn =
    'grid size-8 place-items-center rounded-full transition-colors hover:bg-brasa hover:text-crema focus-visible:outline-2 focus-visible:outline-llama active:scale-90'
  return (
    <div className="inline-flex items-center gap-1 rounded-full bg-tizon p-1">
      <button type="button" className={btn} onClick={() => onChange(qty - 1)} aria-label={`Quitar una ${name}`}>
        {qty === 1 ? <Trash2 className="size-4" aria-hidden /> : <Minus className="size-4" aria-hidden />}
      </button>
      <span className="w-6 text-center font-semibold tabular-nums" aria-live="polite">
        {qty}
      </span>
      <button type="button" className={btn} onClick={() => onChange(qty + 1)} aria-label={`Sumar una ${name}`}>
        <Plus className="size-4" aria-hidden />
      </button>
    </div>
  )
}

export default function OrderDrawer() {
  const { isOpen, close, lines, subtotal, setQty, clear, count } = useOrder()
  const [mode, setMode] = useState('delivery')
  const [address, setAddress] = useState('')
  const [sent, setSent] = useState(false)
  const panelRef = useRef(null)

  const delivery = mode === 'delivery' && subtotal < BUSINESS.freeDeliveryFrom ? BUSINESS.deliveryFee : 0
  const total = subtotal + delivery
  const missing = BUSINESS.freeDeliveryFrom - subtotal

  useEffect(() => {
    if (!isOpen) return
    document.body.style.overflow = 'hidden'
    panelRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [isOpen, close])

  const send = (e) => {
    e.preventDefault()
    const items = lines.map((l) => `• ${l.qty} x ${l.product.name} (${formatPrice(l.qty * l.product.price)})`).join('\n')
    const how = mode === 'delivery' ? `Envío a: ${address}` : 'Retiro en el local'
    const msg = `Hola BRASA, quiero hacer este pedido:\n${items}\n\n${how}\nTotal: ${formatPrice(total)}`
    window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener')
    setSent(true)
    clear()
  }

  const onClose = () => {
    close()
    setSent(false)
  }

  return (
    <div className={`fixed inset-0 z-50 ${isOpen ? 'visible' : 'invisible'}`} aria-hidden={!isOpen}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-hollin/70 backdrop-blur-sm transition-opacity duration-500 ${isOpen ? 'opacity-100' : 'opacity-0'}`}
      />
      <aside
        ref={panelRef}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="pedido-titulo"
        className={`absolute top-0 right-0 flex h-full w-full max-w-md flex-col bg-carbon shadow-2xl outline-none transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <header className="flex items-center justify-between border-b border-crema/10 px-6 py-5">
          <h2 id="pedido-titulo" className="font-display text-3xl font-black uppercase">
            Tu pedido {count > 0 && <span className="text-llama">({count})</span>}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar pedido"
            className="grid size-10 place-items-center rounded-full transition-all hover:rotate-90 hover:bg-tizon"
          >
            <X className="size-5" />
          </button>
        </header>

        {sent ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center" role="status">
            <CheckCircle2 className="size-14 text-llama" aria-hidden />
            <p className="font-display text-4xl font-black uppercase">Pedido enviado</p>
            <p className="text-crema/65">
              Terminá de confirmarlo en WhatsApp. Te avisamos ahí cuando la cocina lo empiece y cuando salga.
            </p>
            <Button variant="outline" onClick={onClose} className="mt-2">
              Volver a la página
            </Button>
          </div>
        ) : lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
            <ShoppingBag className="size-12 text-crema/25" aria-hidden />
            <p className="font-display text-3xl font-black uppercase">Todavía no elegiste nada</p>
            <p className="text-crema/60">Sumá hamburguesas, ahumados o guarniciones desde el menú y armamos tu pedido acá.</p>
            <Button href="#menu" onClick={onClose} className="mt-2">
              Ir al menú
            </Button>
          </div>
        ) : (
          <form onSubmit={send} className="flex min-h-0 flex-1 flex-col">
            <ul className="flex-1 divide-y divide-crema/10 overflow-y-auto px-6">
              {lines.map(({ product, qty }) => (
                <li key={product.id} className="flex items-center gap-4 py-4">
                  <Photo id={product.image} alt="" width={160} sizes="64px" className="size-16 shrink-0 rounded-2xl" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold">{product.name}</p>
                    <p className="text-sm text-llama tabular-nums">{formatPrice(product.price * qty)}</p>
                  </div>
                  <QtyControl qty={qty} name={product.name} onChange={(q) => setQty(product.id, q)} />
                </li>
              ))}
            </ul>

            <div className="space-y-4 border-t border-crema/10 bg-hollin/40 px-6 py-5">
              <fieldset className="grid grid-cols-2 gap-1 rounded-full bg-tizon p-1">
                <legend className="sr-only">Forma de entrega</legend>
                {[
                  { id: 'delivery', label: 'Envío', icon: Bike },
                  { id: 'pickup', label: 'Retiro', icon: Store },
                ].map(({ id, label, icon: Icon }) => (
                  <label
                    key={id}
                    className={`flex cursor-pointer items-center justify-center gap-2 rounded-full py-2 text-sm font-semibold transition-all has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-llama ${
                      mode === id ? 'bg-crema text-hollin' : 'text-crema/70 hover:text-crema'
                    }`}
                  >
                    <input type="radio" name="mode" value={id} checked={mode === id} onChange={() => setMode(id)} className="sr-only" />
                    <Icon className="size-4" aria-hidden />
                    {label}
                  </label>
                ))}
              </fieldset>

              {mode === 'delivery' ? (
                <>
                  <label className="block">
                    <span className="sr-only">Dirección de entrega</span>
                    <input
                      required
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      autoComplete="street-address"
                      placeholder="Dirección de entrega, piso y depto"
                      className="w-full rounded-xl border border-crema/15 bg-hollin px-4 py-3 placeholder:text-crema/35 focus:border-llama focus:outline-none"
                    />
                  </label>
                  {missing > 0 && (
                    <div className="text-sm text-crema/60">
                      Te faltan <span className="font-semibold text-llama">{formatPrice(missing)}</span> para el envío gratis.
                      <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-tizon">
                        <div
                          className="h-full rounded-full bg-llama transition-all duration-500"
                          style={{ width: `${Math.min(100, (subtotal / BUSINESS.freeDeliveryFrom) * 100)}%` }}
                        />
                      </div>
                    </div>
                  )}
                </>
              ) : (
                <p className="text-sm text-crema/60">
                  Retirás en {BUSINESS.address}. Te avisamos por WhatsApp cuando esté listo, en unos 25 minutos.
                </p>
              )}

              <dl className="space-y-1.5 text-sm">
                <div className="flex justify-between text-crema/70">
                  <dt>Subtotal</dt>
                  <dd className="tabular-nums">{formatPrice(subtotal)}</dd>
                </div>
                {mode === 'delivery' && (
                  <div className="flex justify-between text-crema/70">
                    <dt>Envío</dt>
                    <dd className="tabular-nums">{delivery ? formatPrice(delivery) : 'Gratis'}</dd>
                  </div>
                )}
                <div className="flex items-baseline justify-between pt-2">
                  <dt className="font-display text-2xl font-black uppercase">Total</dt>
                  <dd className="font-display text-3xl font-black text-llama tabular-nums">{formatPrice(total)}</dd>
                </div>
              </dl>

              <Button type="submit" size="lg" className="w-full">
                <WhatsApp className="size-5" />
                Enviar pedido por WhatsApp
              </Button>
            </div>
          </form>
        )}
      </aside>
    </div>
  )
}
