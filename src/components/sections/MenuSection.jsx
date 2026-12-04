import { useRef, useState } from 'react'
import { Flame, Info } from 'lucide-react'
import Photo from '../ui/Photo'
import AddButton from '../ui/AddButton'
import SectionHeading from '../ui/SectionHeading'
import { CATEGORIES, PRODUCTS, formatPrice } from '../../data/brasa'

function MenuItem({ product }) {
  return (
    <li className="group flex items-start gap-4 py-5 sm:items-center sm:gap-6">
      {product.image ? (
        <Photo
          id={product.image}
          alt=""
          width={200}
          sizes="96px"
          className="size-16 shrink-0 rounded-2xl sm:size-20"
          imgClassName="transition-transform duration-700 group-hover:scale-110"
        />
      ) : (
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-dashed border-crema/15 text-brasa/60 sm:size-20" aria-hidden>
          <Flame className="size-6" strokeWidth={1.5} />
        </span>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
          <h3 className="font-display text-2xl leading-tight font-extrabold uppercase transition-colors group-hover:text-llama sm:text-3xl">
            {product.name}
            {product.spicy && (
              <span className="ml-2 align-middle text-sm font-sans font-semibold normal-case text-brasa">picante</span>
            )}
          </h3>
          <span className="mb-1.5 hidden flex-1 border-b-2 border-dotted border-crema/20 sm:block" aria-hidden />
          <span className="font-display text-xl font-bold text-llama tabular-nums sm:text-2xl">{formatPrice(product.price)}</span>
        </div>
        <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-crema/60">{product.description}</p>
      </div>
      <AddButton productId={product.id} name={product.name} />
    </li>
  )
}

export default function MenuSection() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const tabRefs = useRef([])
  const category = CATEGORIES.find((c) => c.id === active)
  const items = PRODUCTS.filter((p) => p.category === active)

  const onKeyDown = (e, i) => {
    const dir = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key]
    if (!dir) return
    e.preventDefault()
    const next = (i + dir + CATEGORIES.length) % CATEGORIES.length
    setActive(CATEGORIES[next].id)
    tabRefs.current[next]?.focus()
  }

  return (
    <section id="menu" className="scroll-mt-20 border-y border-crema/10 bg-carbon/60 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          title="El menú"
          intro="Todo se hace en casa: el pan, los pickles, las salsas y el humo. Tocá el más para sumar al pedido."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Categorías del menú"
            aria-orientation="vertical"
            className="-mx-5 flex gap-2 overflow-x-auto px-5 pb-2 [scrollbar-width:none] lg:sticky lg:top-28 lg:col-span-4 lg:mx-0 lg:flex-col lg:self-start lg:overflow-visible lg:px-0"
          >
            {CATEGORIES.map((c, i) => {
              const selected = c.id === active
              const n = PRODUCTS.filter((p) => p.category === c.id).length
              return (
                <button
                  key={c.id}
                  ref={(el) => (tabRefs.current[i] = el)}
                  role="tab"
                  id={`tab-${c.id}`}
                  aria-selected={selected}
                  aria-controls="panel-menu"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActive(c.id)}
                  onKeyDown={(e) => onKeyDown(e, i)}
                  className={`group flex shrink-0 items-center justify-between gap-4 rounded-full px-5 py-2.5 text-left transition-all duration-300 focus-visible:outline-2 focus-visible:outline-llama lg:rounded-none lg:border-l-2 lg:px-6 lg:py-3 ${
                    selected
                      ? 'bg-brasa text-crema lg:border-brasa lg:bg-transparent lg:text-llama'
                      : 'bg-tizon text-crema/70 hover:text-crema lg:border-crema/10 lg:bg-transparent lg:hover:border-crema/40'
                  }`}
                >
                  <span className="font-display text-xl font-extrabold whitespace-nowrap uppercase lg:text-4xl">{c.label}</span>
                  <span className={`hidden text-sm tabular-nums lg:inline ${selected ? 'text-llama' : 'text-ceniza'}`}>{n}</span>
                </button>
              )
            })}
          </div>

          <div id="panel-menu" role="tabpanel" aria-labelledby={`tab-${active}`} className="lg:col-span-8">
            <p className="flex items-start gap-3 rounded-2xl bg-hollin/60 px-5 py-4 text-sm text-crema/70">
              <Info className="mt-0.5 size-4 shrink-0 text-llama" aria-hidden />
              {category.note}
            </p>
            <ul key={active} className="divide-y divide-crema/10 motion-safe:animate-rise motion-safe:[animation-duration:500ms]">
              {items.map((p) => (
                <MenuItem key={p.id} product={p} />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
