import Stars from '../ui/Stars'
import SectionHeading from '../ui/SectionHeading'
import { REVIEWS } from '../../data/brasa'

const initials = (name) =>
  name
    .split(' ')
    .map((w) => w[0])
    .join('')

function Review({ review, className = '' }) {
  return (
    <figure className={`rounded-[1.75rem] bg-carbon p-7 ring-1 ring-crema/5 transition-colors duration-300 hover:ring-crema/15 ${className}`}>
      <Stars value={review.rating} />
      <blockquote className="mt-4 leading-relaxed text-crema/80">“{review.text}”</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span className="grid size-10 place-items-center rounded-full bg-tizon text-sm font-bold text-llama" aria-hidden>
          {initials(review.name)}
        </span>
        <span className="leading-tight">
          <span className="block font-semibold">{review.name}</span>
          <span className="text-sm text-ceniza">Reseña en {review.source}</span>
        </span>
      </figcaption>
    </figure>
  )
}

export default function Reviews() {
  const featured = REVIEWS.find((r) => r.featured)
  const others = REVIEWS.filter((r) => !r.featured)

  return (
    <section id="opiniones" className="scroll-mt-20 py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading title="Lo que dicen en la mesa" />
            <div className="mt-8 flex items-center gap-5">
              <p className="font-display text-8xl leading-none font-black text-llama">4,8</p>
              <div>
                <Stars value={5} />
                <p className="mt-2 text-sm text-crema/60">Promedio de 2.300 reseñas en Google y PedidosYa</p>
              </div>
            </div>

            <figure className="mt-12 lg:sticky lg:top-28">
              <blockquote className="font-display text-3xl leading-[1.05] font-bold text-crema uppercase sm:text-4xl">
                “{featured.text}”
              </blockquote>
              <figcaption className="mt-5 text-crema/60">
                {featured.name}, reseña en {featured.source}
              </figcaption>
            </figure>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
            {others.map((r, i) => (
              <Review key={r.name} review={r} className={i % 2 === 1 ? 'sm:translate-y-12' : ''} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
