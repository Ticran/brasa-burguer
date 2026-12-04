import Photo from '../ui/Photo'
import AddButton from '../ui/AddButton'
import SectionHeading from '../ui/SectionHeading'
import { FEATURED_IDS, formatPrice, getProduct } from '../../data/brasa'

function FeaturedCard({ product, layout }) {
  const big = layout === 'big'
  return (
    <article
      className={`group relative flex flex-col overflow-hidden rounded-[2rem] bg-carbon ring-1 ring-crema/5 transition-all duration-500 hover:ring-brasa/40 ${
        big ? 'lg:col-span-7 lg:row-span-2' : 'lg:col-span-5'
      }`}
    >
      <div className={`relative overflow-hidden ${big ? 'aspect-[4/3]' : 'aspect-[16/10]'} lg:aspect-auto lg:min-h-56 lg:flex-1`}>
        <Photo
          id={product.image}
          alt={product.name}
          width={big ? 1200 : 800}
          sizes={big ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 1024px) 42vw, 100vw'}
          className="absolute inset-0"
          focus={product.focus}
          imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
        />
        {product.tag && (
          <span className="absolute top-5 left-5 rounded-full bg-hollin/80 px-4 py-1.5 text-sm font-semibold text-llama backdrop-blur">
            {product.tag}
          </span>
        )}
      </div>
      <div className="flex flex-col gap-5 p-6 sm:flex-row sm:items-end sm:justify-between sm:gap-6 sm:p-8">
        <div>
          <h3 className={`font-display leading-none font-black uppercase ${big ? 'text-5xl sm:text-6xl' : 'text-4xl'}`}>{product.name}</h3>
          <p className="mt-3 max-w-md leading-relaxed text-crema/65">{product.description}</p>
        </div>
        <div className="flex shrink-0 items-center justify-between gap-3 sm:flex-col sm:items-end">
          <span className="font-display text-3xl font-extrabold text-llama tabular-nums">{formatPrice(product.price)}</span>
          <AddButton productId={product.id} name={product.name} label />
        </div>
      </div>
    </article>
  )
}

export default function Featured() {
  const [first, ...rest] = FEATURED_IDS.map(getProduct)
  return (
    <section id="destacadas" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            title="Las que nos hicieron famosos"
            intro="Tres hamburguesas que salen más que todo el resto junto. Si es tu primera vez en BRASA, empezá por acá."
          />
          <a href="#menu" className="shrink-0 font-semibold text-llama underline decoration-llama/40 underline-offset-8 transition-colors hover:decoration-llama">
            Ver el menú completo
          </a>
        </div>
        <div className="mt-14 grid gap-5 lg:grid-cols-12 lg:grid-rows-2">
          <FeaturedCard product={first} layout="big" />
          {rest.map((p) => (
            <FeaturedCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </section>
  )
}
