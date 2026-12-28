import { useEffect, useRef, useState, type FormEvent } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, Check, Clock, Coffee, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react'
import { useCoffee } from '../context/CoffeeContext'
import { useTransitionNav } from '../context/TransitionContext'
import { LOCATIONS, MENU_ITEMS, formatPrice } from '../data/menu'

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    subtotal,
    discount,
    total,
    cartOpen,
    setCartOpen,
    updateQty,
    removeItem,
    applyPromo,
    clearPromo,
    promoCode,
    addToCart,
    createOrder,
  } = useCoffee()
  const { go } = useTransitionNav()
  const [step, setStep] = useState<'cart' | 'checkout' | 'success'>('cart')
  const [promoInput, setPromoInput] = useState('')
  const [promoMessage, setPromoMessage] = useState('')
  const [locationId, setLocationId] = useState('tverskaya')
  const [pickupTime, setPickupTime] = useState('Через 15–20 минут')
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [payment, setPayment] = useState('Картой на кассе')
  const [errors, setErrors] = useState<{ name?: string; phone?: string }>({})
  const [orderNumber, setOrderNumber] = useState('')
  const panelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!cartOpen) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => panelRef.current?.querySelector<HTMLButtonElement>('button')?.focus(), 80)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setCartOpen(false)
      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>('button:not([disabled]), input, select, [href]'),
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [cartOpen, setCartOpen])

  const timeSlots = (() => {
    const slots = ['Через 15–20 минут']
    const now = new Date()
    now.setMinutes(now.getMinutes() + 30)
    now.setSeconds(0, 0)
    for (let i = 0; i < 4; i += 1) {
      slots.push(now.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }))
      now.setMinutes(now.getMinutes() + 15)
    }
    return slots
  })()

  const suggestions = MENU_ITEMS.filter((item) => item.categories.includes('food') || item.id === 'esp-tonic').slice(0, 2)

  const close = () => setCartOpen(false)

  const handlePromo = (event: FormEvent) => {
    event.preventDefault()
    if (!promoInput.trim()) return
    const result = applyPromo(promoInput)
    setPromoMessage(result.message)
    if (result.ok) setPromoInput('')
  }

  const submitOrder = (event: FormEvent) => {
    event.preventDefault()
    const nextErrors: { name?: string; phone?: string } = {}
    if (name.trim().length < 2) nextErrors.name = 'Укажите имя — хотя бы 2 буквы'
    if (phone.replace(/\D/g, '').length < 10) nextErrors.phone = 'Введите номер телефона полностью'
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0 || cart.length === 0) return

    const record = createOrder({
      locationId,
      pickupTime,
      customerName: name.trim(),
      paymentMethod: payment,
    })
    setOrderNumber(record.number)
    setStep('success')
    panelRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {cartOpen && (
        <div className="fixed inset-0 z-40" role="presentation">
          <motion.div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={close}
            aria-hidden="true"
          />
          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Корзина заказа"
            data-lenis-prevent
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.23, 1, 0.32, 1] }}
            className="absolute bottom-0 right-0 top-0 flex w-full max-w-[500px] flex-col overflow-y-auto bg-[var(--brand-cream)] text-[var(--brand-forest)] shadow-2xl"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-black/10 bg-[var(--brand-cream)] px-5 py-4 sm:px-6">
              <div className="flex items-center gap-3">
                {step === 'checkout' && (
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="flex h-11 w-11 cursor-pointer items-center justify-center border border-black/15 hover:bg-black/5"
                    aria-label="Вернуться к корзине"
                  >
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                )}
                <div>
                  <h2 className="font-display text-xl font-black tracking-tight">
                    {step === 'cart' && `Твой заказ${cartCount ? ` · ${cartCount}` : ''}`}
                    {step === 'checkout' && 'Оформление заказа'}
                    {step === 'success' && 'Заказ принят'}
                  </h2>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-black/50">Самовывоз · без сервисного сбора</p>
                </div>
              </div>
              <button
                type="button"
                onClick={close}
                className="flex h-11 w-11 cursor-pointer items-center justify-center border border-black/15 transition-transform hover:rotate-90"
                aria-label="Закрыть корзину"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {step === 'success' ? (
              <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center">
                <motion.div
                  initial={{ scale: 0.6, rotate: -12 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 16 }}
                  className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--brand-lime)]"
                >
                  <Check className="h-11 w-11 stroke-[2.5]" />
                </motion.div>
                <p className="mt-8 font-mono text-xs uppercase tracking-[0.22em] text-black/55">Номер заказа</p>
                <p className="mt-1 font-display text-5xl font-black tracking-tight">{orderNumber}</p>
                <p className="mt-5 max-w-sm text-base leading-relaxed text-black/70">
                  Спасибо, {name.trim()}! Бариста уже видит заказ. Мы приготовим всё к выдаче — оплата на месте, когда напитки будут у тебя.
                </p>
                <div className="mt-7 w-full border border-black/15 p-4 text-left text-sm">
                  <p className="flex items-center gap-2 font-semibold">
                    <Clock className="h-4 w-4" /> {pickupTime}
                  </p>
                  <p className="mt-2 text-black/65">{LOCATIONS.find((l) => l.id === locationId)?.address}</p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-wider text-black/55">{payment}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    close()
                    setStep('cart')
                    go('/menu')
                  }}
                  className="mt-6 min-h-[52px] w-full cursor-pointer bg-[var(--brand-forest)] px-6 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-cream)] hover:bg-[#26332a]"
                >
                  Вернуться в меню
                </button>
              </div>
            ) : cart.length === 0 && step === 'cart' ? (
              <div className="flex flex-1 flex-col items-center justify-center px-8 py-16 text-center">
                <span className="flex h-20 w-20 items-center justify-center rounded-full bg-black/5">
                  <Coffee className="h-8 w-8 opacity-50" />
                </span>
                <h3 className="mt-6 font-display text-2xl font-bold">Здесь пока пахнет свежим воздухом</h3>
                <p className="mt-3 max-w-xs text-sm leading-relaxed text-black/60">
                  Добавь фирменный айс WAR1K или тёплый круассан — соберём всё за 10 минут.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    close()
                    go('/menu')
                  }}
                  className="mt-8 min-h-[52px] cursor-pointer bg-[var(--brand-lime)] px-8 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform hover:scale-[1.02]"
                >
                  Открыть меню
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 px-5 py-5 sm:px-6">
                  {step === 'cart' ? (
                    <>
                      <ul className="divide-y divide-black/10">
                        <AnimatePresence initial={false}>
                          {cart.map((line) => (
                            <motion.li
                              key={line.key}
                              layout
                              initial={{ opacity: 0, y: 10 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, x: 40 }}
                              className="flex gap-4 py-4"
                            >
                              <div className={`h-24 w-20 shrink-0 overflow-hidden ${line.item.cutout ? 'bg-[var(--brand-lime)]' : 'bg-[#1b231e]'}`}>
                                <img
                                  src={line.item.image}
                                  alt={line.item.name}
                                  className={`h-full w-full ${line.item.cutout ? 'object-contain p-2' : 'object-cover'}`}
                                />
                              </div>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-start justify-between gap-3">
                                  <h3 className="font-semibold leading-snug">{line.item.name}</h3>
                                  <p className="shrink-0 font-mono text-sm font-semibold tabular-nums">
                                    {formatPrice(line.unitPrice * line.qty)}
                                  </p>
                                </div>
                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-black/55">{line.optionsLabel}</p>
                                <div className="mt-3 flex items-center justify-between">
                                  <div className="inline-flex h-9 items-center border border-black/15">
                                    <button
                                      type="button"
                                      onClick={() => updateQty(line.key, -1)}
                                      className="flex h-full w-9 cursor-pointer items-center justify-center hover:bg-black/5"
                                      aria-label={`Уменьшить ${line.item.shortName}`}
                                    >
                                      <Minus className="h-3.5 w-3.5" />
                                    </button>
                                    <span className="w-8 text-center font-mono text-xs tabular-nums">{line.qty}</span>
                                    <button
                                      type="button"
                                      onClick={() => updateQty(line.key, 1)}
                                      className="flex h-full w-9 cursor-pointer items-center justify-center hover:bg-black/5"
                                      aria-label={`Увеличить ${line.item.shortName}`}
                                    >
                                      <Plus className="h-3.5 w-3.5" />
                                    </button>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => removeItem(line.key)}
                                    className="flex h-9 w-9 cursor-pointer items-center justify-center text-black/45 transition-colors hover:text-red-700"
                                    aria-label={`Удалить ${line.item.shortName}`}
                                  >
                                    <Trash2 className="h-4 w-4" />
                                  </button>
                                </div>
                              </div>
                            </motion.li>
                          ))}
                        </AnimatePresence>
                      </ul>

                      <div className="mt-4 border-t border-black/10 pt-5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-black/50">Хорошо сочетается</p>
                        <div className="mt-3 grid grid-cols-2 gap-2">
                          {suggestions.map((item) => (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => addToCart(item)}
                              className="group flex items-center gap-2.5 border border-black/15 p-2 text-left transition-colors hover:border-black/40"
                            >
                              <img src={item.image} alt="" className="h-11 w-11 shrink-0 object-cover" />
                              <span className="min-w-0 text-xs font-semibold leading-tight">
                                {item.shortName}
                                <span className="mt-1 block font-mono text-[10px] font-normal text-black/55">+{item.price} ₽</span>
                              </span>
                            </button>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <form id="checkout-form" onSubmit={submitOrder} noValidate className="space-y-5">
                      <fieldset>
                        <legend className="mb-2 font-mono text-[11px] uppercase tracking-wider text-black/60">Кофейня для получения</legend>
                        <div className="space-y-2">
                          {LOCATIONS.map((place) => (
                            <button
                              key={place.id}
                              type="button"
                              onClick={() => setLocationId(place.id)}
                              aria-pressed={locationId === place.id}
                              className={`flex min-h-14 w-full cursor-pointer items-center justify-between border px-4 text-left text-sm ${
                                locationId === place.id
                                  ? 'border-[var(--brand-forest)] bg-[var(--brand-forest)] text-white'
                                  : 'border-black/15'
                              }`}
                            >
                              <span>
                                <span className="block font-semibold">{place.name}</span>
                                <span className={`text-xs ${locationId === place.id ? 'text-white/65' : 'text-black/55'}`}>{place.address}</span>
                              </span>
                              {locationId === place.id && <Check className="h-4 w-4 text-[var(--brand-lime)]" />}
                            </button>
                          ))}
                        </div>
                      </fieldset>

                      <div>
                        <label htmlFor="pickup-time" className="mb-2 block font-mono text-[11px] uppercase tracking-wider text-black/60">
                          Когда приготовить
                        </label>
                        <select
                          id="pickup-time"
                          value={pickupTime}
                          onChange={(event) => setPickupTime(event.target.value)}
                          className="min-h-12 w-full border border-black/20 bg-transparent px-3 text-sm outline-none focus:border-black"
                        >
                          {timeSlots.map((slot) => (
                            <option key={slot}>{slot}</option>
                          ))}
                        </select>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label htmlFor="order-name" className="mb-2 block text-xs font-semibold">Имя для стаканчика</label>
                          <input
                            id="order-name"
                            value={name}
                            onChange={(event) => {
                              setName(event.target.value)
                              setErrors((prev) => ({ ...prev, name: undefined }))
                            }}
                            aria-invalid={Boolean(errors.name)}
                            placeholder="Руслан"
                            className="min-h-12 w-full border border-black/20 bg-transparent px-3 text-base outline-none focus:border-black"
                          />
                          {errors.name && <p role="alert" className="mt-1.5 text-xs text-red-700">{errors.name}</p>}
                        </div>
                        <div>
                          <label htmlFor="order-phone" className="mb-2 block text-xs font-semibold">Телефон</label>
                          <input
                            id="order-phone"
                            type="tel"
                            value={phone}
                            onChange={(event) => {
                              setPhone(event.target.value)
                              setErrors((prev) => ({ ...prev, phone: undefined }))
                            }}
                            aria-invalid={Boolean(errors.phone)}
                            placeholder="+7 999 123-45-67"
                            className="min-h-12 w-full border border-black/20 bg-transparent px-3 text-base outline-none focus:border-black"
                          />
                          {errors.phone && <p role="alert" className="mt-1.5 text-xs text-red-700">{errors.phone}</p>}
                        </div>
                      </div>

                      <fieldset>
                        <legend className="mb-2 font-mono text-[11px] uppercase tracking-wider text-black/60">Оплата при получении</legend>
                        <div className="grid grid-cols-2 gap-2">
                          {['Картой на кассе', 'По СБП'].map((method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPayment(method)}
                              aria-pressed={payment === method}
                              className={`min-h-12 cursor-pointer border px-3 text-xs font-semibold ${
                                payment === method ? 'border-[var(--brand-forest)] bg-[var(--brand-lime)]' : 'border-black/20'
                              }`}
                            >
                              {method}
                            </button>
                          ))}
                        </div>
                      </fieldset>
                    </form>
                  )}

                  <form onSubmit={handlePromo} className="mt-6 border-t border-black/10 pt-5">
                    <label htmlFor="promo-code" className="flex items-center gap-2 text-xs font-semibold">
                      <Tag className="h-3.5 w-3.5" /> Промокод
                    </label>
                    <div className="mt-2 flex gap-2">
                      <input
                        id="promo-code"
                        value={promoCode ?? promoInput}
                        onChange={(event) => {
                          if (!promoCode) setPromoInput(event.target.value)
                        }}
                        readOnly={Boolean(promoCode)}
                        placeholder="Например, WAR1K"
                        className="min-h-11 flex-1 border border-black/20 bg-transparent px-3 font-mono text-xs uppercase outline-none focus:border-black"
                      />
                      <button
                        type={promoCode ? 'button' : 'submit'}
                        onClick={promoCode ? clearPromo : undefined}
                        className="min-h-11 cursor-pointer border border-[var(--brand-forest)] px-4 text-xs font-bold hover:bg-[var(--brand-forest)] hover:text-white"
                      >
                        {promoCode ? 'Убрать' : 'Применить'}
                      </button>
                    </div>
                    {promoMessage && (
                      <p className={`mt-2 text-xs ${promoCode ? 'text-green-800' : 'text-red-700'}`}>{promoMessage}</p>
                    )}
                  </form>
                </div>

                <div className="sticky bottom-0 border-t border-black/10 bg-[var(--brand-cream)] px-5 pb-6 pt-4 sm:px-6">
                  <div className="space-y-1.5 text-sm">
                    <div className="flex justify-between text-black/60">
                      <span>Стоимость</span>
                      <span className="font-mono tabular-nums">{formatPrice(subtotal)}</span>
                    </div>
                    {discount > 0 && (
                      <div className="flex justify-between font-semibold text-green-800">
                        <span>Скидка WAR1K (10%)</span>
                        <span className="font-mono tabular-nums">−{formatPrice(discount)}</span>
                      </div>
                    )}
                    <div className="flex items-baseline justify-between pt-1 text-lg font-extrabold">
                      <span>Итого</span>
                      <span className="font-display text-2xl tabular-nums">{formatPrice(total)}</span>
                    </div>
                  </div>
                  <button
                    type={step === 'cart' ? 'button' : 'submit'}
                    form={step === 'checkout' ? 'checkout-form' : undefined}
                    onClick={step === 'cart' ? () => setStep('checkout') : undefined}
                    className="mt-4 flex min-h-14 w-full cursor-pointer items-center justify-center gap-2 bg-[var(--brand-lime)] px-5 text-xs font-extrabold uppercase tracking-widest text-[var(--brand-forest)] transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    {step === 'cart' ? 'Перейти к оформлению' : 'Подтвердить заказ'}
                  </button>
                  <p className="mt-2.5 text-center text-[11px] text-black/50">Без онлайн-оплаты — расплата на кассе после выдачи</p>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
