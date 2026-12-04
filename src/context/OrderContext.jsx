import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useRef, useState } from 'react'
import { getProduct } from '../data/brasa'

const OrderContext = createContext(null)
const STORAGE_KEY = 'brasa-order-v1'

function reducer(state, action) {
  switch (action.type) {
    case 'add': {
      const qty = (state[action.id] ?? 0) + 1
      return { ...state, [action.id]: qty }
    }
    case 'set': {
      const next = { ...state }
      if (action.qty <= 0) delete next[action.id]
      else next[action.id] = action.qty
      return next
    }
    case 'clear':
      return {}
    default:
      return state
  }
}

function loadInitial() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? '{}')
    // Descarta productos que ya no existan en el menú
    return Object.fromEntries(Object.entries(saved).filter(([id, q]) => getProduct(id) && q > 0))
  } catch {
    return {}
  }
}

export function OrderProvider({ children }) {
  const [items, dispatch] = useReducer(reducer, undefined, loadInitial)
  const [isOpen, setOpen] = useState(false)
  const [toast, setToast] = useState(null)
  const [bumpKey, setBumpKey] = useState(0)
  const toastTimer = useRef()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
  }, [items])

  const add = useCallback((id) => {
    dispatch({ type: 'add', id })
    setBumpKey((k) => k + 1)
    setToast({ id: Date.now(), text: `${getProduct(id).name} agregada a tu pedido` })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  const value = useMemo(() => {
    const lines = Object.entries(items).map(([id, qty]) => ({ product: getProduct(id), qty }))
    const count = lines.reduce((n, l) => n + l.qty, 0)
    const subtotal = lines.reduce((n, l) => n + l.qty * l.product.price, 0)
    return {
      lines,
      count,
      subtotal,
      bumpKey,
      isOpen,
      toast,
      add,
      setQty: (id, qty) => dispatch({ type: 'set', id, qty }),
      clear: () => dispatch({ type: 'clear' }),
      open: () => setOpen(true),
      close: () => setOpen(false),
      dismissToast: () => setToast(null),
    }
  }, [items, isOpen, toast, bumpKey, add])

  return <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
}

export const useOrder = () => useContext(OrderContext)
