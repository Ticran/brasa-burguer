import { Quote } from 'lucide-react'
import Photo from '../ui/Photo'
import SectionHeading from '../ui/SectionHeading'
import { TIMELINE } from '../../data/brasa'

export default function Story() {
  return (
    <section id="historia" className="scroll-mt-20 mx-2 rounded-[2.5rem] bg-crema py-24 text-hollin sm:mx-4 sm:rounded-[4rem] sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-16 px-5 sm:px-8 lg:grid-cols-12 lg:gap-10">
        {/* Collage */}
        <div className="relative order-2 lg:order-1 lg:col-span-5">
          <Photo
            id="1517248135467-4c7edcad34c4"
            alt="El salón de BRASA en Villa Crespo, con mesas de madera y luz cálida"
            width={900}
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="aspect-[3/4] w-[82%] rounded-[2rem]"
          />
          <Photo
            id="1499028344343-cd173ffc68a9"
            alt="Una hamburguesa atravesada por un cuchillo sobre una tabla negra"
            width={600}
            sizes="(min-width: 1024px) 22vw, 50vw"
            className="absolute right-0 bottom-[-2.5rem] aspect-square w-[52%] rotate-3 rounded-[1.75rem] ring-8 ring-crema"
          />
          <div className="absolute top-8 right-2 grid size-28 place-items-center rounded-full bg-brasa text-center text-crema sm:right-6 sm:size-32">
            <p className="font-display text-4xl leading-none font-black">
              2016
              <span className="block font-sans text-xs font-medium">primer domingo<br />en San Telmo</span>
            </p>
          </div>
        </div>

        {/* Relato */}
        <div className="order-1 lg:order-2 lg:col-span-6 lg:col-start-7">
          <SectionHeading tone="light" title="Empezamos con una parrilla prestada" />
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-hollin/75">
            <p>
              BRASA nació de dos amigos que se pasaban los fines de semana probando cortes y tiempos de cocción en un patio de Boedo.
              Martina venía de la cocina de un hotel; Julián, de arreglar motos. Ninguno de los dos quería hacer
              hamburguesas como todo el mundo.
            </p>
            <p>
              Lo nuestro es simple: carne de novillo picada cada mañana, pan horneado por nosotros y fuego de leña. La smash se aplasta
              contra la plancha para que el borde quede crocante, y lo ahumado espera lo que tenga que esperar.
            </p>
          </div>

          <figure className="mt-10 border-l-4 border-brasa pl-6">
            <Quote className="size-7 text-brasa" aria-hidden />
            <blockquote className="mt-2 font-display text-3xl leading-tight font-bold uppercase sm:text-4xl">
              Si una carne necesita catorce horas, le damos catorce horas.
            </blockquote>
            <figcaption className="mt-3 text-sm text-hollin/60">Martina Ocampo, cofundadora y jefa de cocina</figcaption>
          </figure>

          <ol className="mt-14 grid gap-x-8 gap-y-8 sm:grid-cols-2">
            {TIMELINE.map((t) => (
              <li key={t.year} className="border-t-2 border-hollin/15 pt-4">
                <p className="font-display text-4xl font-black text-brasa">{t.year}</p>
                <p className="mt-2 leading-relaxed text-hollin/70">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
