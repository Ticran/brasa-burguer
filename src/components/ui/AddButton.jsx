import { useState } from 'react'
import { Check, Plus } from 'lucide-react'
import { useOrder } from '../../context/OrderContext'

/** Botón redondo para sumar un producto. Confirma visualmente con un check. */
export default function AddButton({ productId, name, className = '', label = false }) {
  const { add } = useOrder()
  const [done, setDone] = useState(false)

  const onClick = () => {
    add(productId)
    setDone(true)
    setTimeout(() => setDone(false), 1200)
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Agregar ${name} al pedido`}
      className={`group inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-llama active:scale-90 ${
        done ? 'bg-crema text-hollin' : 'bg-brasa text-crema hover:bg-llama hover:text-hollin'
      } ${label ? 'h-11 px-5 text-sm' : 'size-11'} ${className}`}
    >
      {done ? <Check className="size-5" aria-hidden /> : <Plus className="size-5 transition-transform duration-300 group-hover:rotate-90" aria-hidden />}
      {label && <span>{done ? 'Agregada' : 'Agregar'}</span>}
    </button>
  )
}
