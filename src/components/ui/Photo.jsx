import { useEffect, useRef, useState } from 'react'
import { Flame } from 'lucide-react'
import { img } from '../../data/brasa'

/** Foto con carga diferida, aparición suave y un respaldo de marca si la imagen falla. */
export default function Photo({ id, alt, width = 900, className = '', imgClassName = '', focus = '', eager = false, sizes }) {
  const [state, setState] = useState('loading')
  const ref = useRef(null)
  // Si la imagen ya estaba en caché, onLoad puede no dispararse
  useEffect(() => {
    if (ref.current?.complete && ref.current.naturalWidth > 0) setState('loaded')
  }, [id])
  const positioned = /\b(absolute|fixed)\b/.test(className)
  return (
    <div className={`${positioned ? '' : 'relative'} overflow-hidden bg-carbon ${className}`}>
      {state !== 'error' && id && (
        <img
          ref={ref}
          src={img(id, width)}
          srcSet={`${img(id, Math.round(width / 2))} ${Math.round(width / 2)}w, ${img(id, width)} ${width}w, ${img(id, width * 2)} ${width * 2}w`}
          sizes={sizes ?? `${width}px`}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover ${focus} transition-[opacity,transform] duration-700 ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
      {(state === 'error' || !id) && (
        <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_60%,var(--color-tizon),var(--color-carbon))]">
          <Flame className="size-10 text-brasa/70" strokeWidth={1.5} aria-hidden />
        </div>
      )}
    </div>
  )
}
