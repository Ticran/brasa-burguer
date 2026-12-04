import { Star } from 'lucide-react'

export default function Stars({ value, className = '' }) {
  return (
    <div className={`flex gap-0.5 ${className}`} role="img" aria-label={`${value} de 5 estrellas`}>
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`size-4 ${i < value ? 'fill-llama text-llama' : 'text-crema/20'}`} aria-hidden />
      ))}
    </div>
  )
}
