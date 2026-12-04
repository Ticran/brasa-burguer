import { CheckCircle2 } from 'lucide-react'
import { useOrder } from '../../context/OrderContext'

export default function Toast() {
  const { toast, open, dismissToast, isOpen } = useOrder()
  return (
    <div aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-5 z-40 flex justify-center px-4">
      {toast && !isOpen && (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center gap-4 rounded-full bg-crema py-2 pr-2 pl-5 text-hollin shadow-2xl shadow-hollin/60 motion-safe:animate-rise motion-safe:[animation-duration:400ms]"
        >
          <CheckCircle2 className="size-5 text-brasa" aria-hidden />
          <span className="text-sm font-semibold">{toast.text}</span>
          <button
            type="button"
            onClick={() => {
              dismissToast()
              open()
            }}
            className="rounded-full bg-hollin px-4 py-2 text-sm font-semibold text-crema transition-colors hover:bg-brasa"
          >
            Ver pedido
          </button>
        </div>
      )}
    </div>
  )
}
