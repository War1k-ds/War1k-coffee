import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import type { MenuItem } from '../data/menu'

export interface CartItem {
  key: string
  item: MenuItem
  qty: number
  unitPrice: number
  optionsLabel: string
}

export interface ToastItem {
  id: number
  message: string
  detail?: string
}

export interface OrderRecord {
  number: string
  total: number
  items: CartItem[]
  locationId: string
  pickupTime: string
  customerName: string
  paymentMethod: string
  createdAt: string
}

export interface BookingRecord {
  code: string
  locationId: string
  date: string
  time: string
  guests: number
  name: string
  phone: string
  comment?: string
}

interface CoffeeContextValue {
  cart: CartItem[]
  cartCount: number
  subtotal: number
  discount: number
  total: number
  promoCode: string | null
  addToCart: (item: MenuItem, qty?: number, unitPrice?: number, optionsLabel?: string) => void
  updateQty: (key: string, delta: number) => void
  removeItem: (key: string) => void
  clearCart: () => void
  applyPromo: (code: string) => { ok: boolean; message: string }
  clearPromo: () => void
  favorites: string[]
  toggleFavorite: (id: string) => void
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  activeProduct: MenuItem | null
  setActiveProduct: (item: MenuItem | null) => void
  quizOpen: boolean
  setQuizOpen: (open: boolean) => void
  bookingOpen: boolean
  setBookingOpen: (open: boolean) => void
  bookingLocationId: string
  openBooking: (locationId?: string) => void
  toasts: ToastItem[]
  pushToast: (message: string, detail?: string) => void
  dismissToast: (id: number) => void
  createOrder: (data: Omit<OrderRecord, 'number' | 'total' | 'items' | 'createdAt'>) => OrderRecord
  lastOrder: OrderRecord | null
  saveBooking: (data: Omit<BookingRecord, 'code'>) => BookingRecord
}

const CoffeeContext = createContext<CoffeeContextValue | null>(null)

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

export function CoffeeProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>('war1k-cart', []))
  const [favorites, setFavorites] = useState<string[]>(() => readStorage<string[]>('war1k-favorites', []))
  const [promoCode, setPromoCode] = useState<string | null>(() => readStorage<string | null>('war1k-promo', null))
  const [cartOpen, setCartOpen] = useState(false)
  const [activeProduct, setActiveProduct] = useState<MenuItem | null>(null)
  const [quizOpen, setQuizOpen] = useState(false)
  const [bookingOpen, setBookingOpen] = useState(false)
  const [bookingLocationId, setBookingLocationId] = useState('tverskaya')
  const [toasts, setToasts] = useState<ToastItem[]>([])
  const [lastOrder, setLastOrder] = useState<OrderRecord | null>(() => readStorage<OrderRecord | null>('war1k-last-order', null))

  useEffect(() => {
    try {
      localStorage.setItem('war1k-cart', JSON.stringify(cart))
    } catch {
      // Storage can be unavailable in private browsing; cart still works in memory.
    }
  }, [cart])

  useEffect(() => {
    try {
      localStorage.setItem('war1k-favorites', JSON.stringify(favorites))
      localStorage.setItem('war1k-promo', JSON.stringify(promoCode))
    } catch {
      // Ignore storage quota errors.
    }
  }, [favorites, promoCode])

  const dismissToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const pushToast = useCallback(
    (message: string, detail?: string) => {
      const id = Date.now() + Math.floor(Math.random() * 1000)
      setToasts((prev) => [...prev.slice(-2), { id, message, detail }])
      window.setTimeout(() => dismissToast(id), 3600)
    },
    [dismissToast],
  )

  const addToCart = useCallback(
    (item: MenuItem, qty = 1, unitPrice = item.price, optionsLabel = 'Стандартная порция') => {
      const key = `${item.id}__${optionsLabel}`
      setCart((prev) => {
        const existing = prev.find((line) => line.key === key)
        if (existing) {
          return prev.map((line) => (line.key === key ? { ...line, qty: line.qty + qty } : line))
        }
        return [...prev, { key, item, qty, unitPrice, optionsLabel }]
      })
      pushToast(`${item.shortName} — в корзине`, `${qty} шт. · ${optionsLabel}`)
    },
    [pushToast],
  )

  const updateQty = useCallback((key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((line) => (line.key === key ? { ...line, qty: line.qty + delta } : line))
        .filter((line) => line.qty > 0),
    )
  }, [])

  const removeItem = useCallback((key: string) => {
    setCart((prev) => prev.filter((line) => line.key !== key))
  }, [])

  const clearCart = useCallback(() => setCart([]), [])

  const subtotal = useMemo(() => cart.reduce((sum, line) => sum + line.unitPrice * line.qty, 0), [cart])
  const discountRate = promoCode ? 0.1 : 0
  const discount = Math.round(subtotal * discountRate)
  const total = Math.max(0, subtotal - discount)

  const applyPromo = useCallback(
    (code: string) => {
      const clean = code.trim().toUpperCase()
      if (clean === 'WAR1K' || clean === 'WAR1K10') {
        setPromoCode('WAR1K')
        pushToast('Промокод применён', 'Скидка 10% на весь заказ')
        return { ok: true, message: 'Скидка 10% активна' }
      }
      return { ok: false, message: 'Такого промокода нет. Подсказка: название бренда.' }
    },
    [pushToast],
  )

  const clearPromo = useCallback(() => setPromoCode(null), [])

  const toggleFavorite = useCallback(
    (id: string) => {
      setFavorites((prev) => {
        const exists = prev.includes(id)
        if (!exists) pushToast('Добавили в избранное', 'Сохраним на этом устройстве')
        return exists ? prev.filter((itemId) => itemId !== id) : [...prev, id]
      })
    },
    [pushToast],
  )

  const openBooking = useCallback((locationId?: string) => {
    if (locationId) setBookingLocationId(locationId)
    setBookingOpen(true)
  }, [])

  const createOrder: CoffeeContextValue['createOrder'] = useCallback(
    (data) => {
      const order: OrderRecord = {
        ...data,
        number: `W${String(Math.floor(1000 + Math.random() * 9000))}`,
        total,
        items: cart,
        createdAt: new Date().toISOString(),
      }
      setLastOrder(order)
      try {
        localStorage.setItem('war1k-last-order', JSON.stringify(order))
        localStorage.setItem('war1k-orders', JSON.stringify([order, ...readStorage<OrderRecord[]>('war1k-orders', [])].slice(0, 20)))
      } catch {
        // Keep last order in state even if storage is full.
      }
      setCart([])
      return order
    },
    [cart, total],
  )

  const saveBooking: CoffeeContextValue['saveBooking'] = useCallback((data) => {
    const record: BookingRecord = { ...data, code: `BK-${Math.floor(100 + Math.random() * 900)}` }
    try {
      localStorage.setItem('war1k-bookings', JSON.stringify([record, ...readStorage<BookingRecord[]>('war1k-bookings', [])].slice(0, 20)))
    } catch {
      // Booking confirmation still displays in the current session.
    }
    return record
  }, [])

  const cartCount = useMemo(() => cart.reduce((sum, line) => sum + line.qty, 0), [cart])

  const value: CoffeeContextValue = {
    cart,
    cartCount,
    subtotal,
    discount,
    total,
    promoCode,
    addToCart,
    updateQty,
    removeItem,
    clearCart,
    applyPromo,
    clearPromo,
    favorites,
    toggleFavorite,
    cartOpen,
    setCartOpen,
    activeProduct,
    setActiveProduct,
    quizOpen,
    setQuizOpen,
    bookingOpen,
    setBookingOpen,
    bookingLocationId,
    openBooking,
    toasts,
    pushToast,
    dismissToast,
    createOrder,
    lastOrder,
    saveBooking,
  }

  return <CoffeeContext.Provider value={value}>{children}</CoffeeContext.Provider>
}

export function useCoffee() {
  const value = useContext(CoffeeContext)
  if (!value) throw new Error('useCoffee must be used within CoffeeProvider')
  return value
}
