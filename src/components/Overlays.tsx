import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useMotionValue, useScroll, useSpring } from 'framer-motion'
import { X } from 'lucide-react'
import { useCoffee } from '../context/CoffeeContext'
import { BrandMark } from './Primitives'

export function IntroReveal() {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    if (!visible) return
    const timer = window.setTimeout(() => setVisible(false), 1150)
    return () => window.clearTimeout(timer)
  }, [visible])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden"
          onClick={() => setVisible(false)}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          aria-label="Загрузка сайта — нажмите, чтобы пропустить"
        >
          <motion.div
            className="absolute h-[230vmax] w-[230vmax] rounded-full bg-[var(--brand-lime)]"
            initial={{ scale: 1 }}
            animate={{ scale: 0 }}
            transition={{ duration: 1.05, delay: 0.32, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.div
            className="relative z-10 flex flex-col items-center text-[var(--brand-forest)]"
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.7, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
          >
            <BrandMark className="h-16 w-16 text-[var(--brand-forest)]" />
            <span className="mt-4 font-display text-3xl font-black tracking-[-0.07em]">WAR1K</span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export function ToastStack() {
  const { toasts, dismissToast, setCartOpen, cartOpen } = useCoffee()
  return (
    <div
      className={`pointer-events-none fixed z-50 flex flex-col gap-2 ${
        cartOpen
          ? 'left-4 right-4 top-24 items-stretch sm:bottom-6 sm:left-6 sm:right-auto sm:top-auto sm:w-[360px]'
          : 'bottom-5 left-4 right-4 items-end sm:left-auto sm:right-6 sm:w-[370px]'
      }`}
    >
      <AnimatePresence initial={false}>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            layout
            initial={{ opacity: 0, y: 24, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, x: 30, scale: 0.96 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            role="status"
            className="pointer-events-auto flex w-full items-center gap-3 border border-white/15 bg-[#18211c] p-4 text-[var(--brand-cream)] shadow-2xl"
          >
            <span className="h-2.5 w-2.5 shrink-0 bg-[var(--brand-lime)]" />
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{toast.message}</p>
              {toast.detail && <p className="mt-0.5 truncate text-xs text-white/55">{toast.detail}</p>}
            </div>
            <button
              type="button"
              onClick={() => {
                dismissToast(toast.id)
                setCartOpen(true)
              }}
              className="min-h-10 cursor-pointer px-2 text-xs font-bold uppercase tracking-wider text-[var(--brand-lime)] hover:underline"
            >
              Корзина
            </button>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              className="flex h-10 w-10 cursor-pointer items-center justify-center text-white/50 hover:text-white"
              aria-label="Закрыть уведомление"
            >
              <X className="h-4 w-4" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export function CursorFollower() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 450, damping: 35, mass: 0.4 })
  const springY = useSpring(y, { stiffness: 450, damping: 35, mass: 0.4 })
  const [enabled] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const [active, setActive] = useState(false)

  useEffect(() => {
    if (!enabled) return
    const move = (event: PointerEvent) => {
      x.set(event.clientX - 16)
      y.set(event.clientY - 16)
      const target = event.target as HTMLElement | null
      setActive(Boolean(target?.closest('button, a, input, select')))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [x, y, enabled])

  if (!enabled) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{ x: springX, y: springY }}
      className="pointer-events-none fixed left-0 top-0 z-50 hidden lg:block"
    >
      <motion.div
        animate={{ scale: active ? 1.65 : 1, opacity: active ? 0.9 : 0.55 }}
        transition={{ duration: 0.16 }}
        className="h-8 w-8 rounded-full border border-[var(--brand-lime)] mix-blend-difference"
      />
    </motion.div>
  )
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 30, restDelta: 0.001 })
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-30 h-[3px] origin-left bg-[var(--brand-lime)]"
    />
  )
}
