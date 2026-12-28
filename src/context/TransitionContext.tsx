import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useLocation, useNavigate } from 'react-router'
import type Lenis from 'lenis'

interface TransitionContextValue {
  go: (to: string, label?: string) => void
  scrollToId: (id: string) => void
}

const TransitionContext = createContext<TransitionContextValue | null>(null)

const LABELS: Record<string, string> = {
  '/': 'WAR1K',
  '/menu': 'МЕНЮ',
  '/about': 'ХАРАКТЕР',
  '/contacts': 'МЫ ЗДЕСЬ',
}

export function TransitionProvider({ children }: { children: ReactNode }) {
  const navigate = useNavigate()
  const location = useLocation()
  const [curtain, setCurtain] = useState(false)
  const [label, setLabel] = useState('WAR1K')
  const timers = useRef<number[]>([])
  const busy = useRef(false)

  useEffect(() => {
    const scheduled = timers.current
    return () => scheduled.forEach((timer) => window.clearTimeout(timer))
  }, [])

  const jumpTop = () => {
    const lenis = (window as unknown as { __war1kLenis?: Lenis }).__war1kLenis
    if (lenis) lenis.scrollTo(0, { immediate: true })
    window.scrollTo(0, 0)
  }

  const go = useCallback(
    (to: string, customLabel?: string) => {
      if (busy.current) return
      if (to === location.pathname) {
        const lenis = (window as unknown as { __war1kLenis?: Lenis }).__war1kLenis
        if (lenis) lenis.scrollTo(0, { duration: 1.1 })
        else window.scrollTo({ top: 0, behavior: 'smooth' })
        return
      }

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) {
        navigate(to)
        jumpTop()
        return
      }

      busy.current = true
      setLabel(customLabel ?? LABELS[to] ?? 'WAR1K')
      setCurtain(true)

      const swapTimer = window.setTimeout(() => {
        navigate(to)
        jumpTop()
        const endTimer = window.setTimeout(() => {
          setCurtain(false)
          busy.current = false
        }, 220)
        timers.current.push(endTimer)
      }, 560)
      timers.current.push(swapTimer)
    },
    [location.pathname, navigate],
  )

  const scrollToId = useCallback((id: string) => {
    const target = document.getElementById(id)
    if (!target) return
    const lenis = (window as unknown as { __war1kLenis?: Lenis }).__war1kLenis
    if (lenis) lenis.scrollTo(target, { offset: -76, duration: 1.2 })
    else target.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }, [])

  return (
    <TransitionContext.Provider value={{ go, scrollToId }}>
      {children}
      <AnimatePresence>
        {curtain && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[var(--brand-lime)] text-[var(--brand-forest)] pointer-events-all"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '-100%' }}
            transition={{ duration: 0.56, ease: [0.79, 0, 0.25, 0.99] }}
            aria-hidden="true"
          >
            <motion.div
              initial={{ scale: 0.86, opacity: 0.2 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.12, opacity: 0 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
              className="text-center"
            >
              <div className="font-display text-[clamp(3rem,13vw,11rem)] font-black leading-none tracking-[-0.06em]">
                {label}
              </div>
              <div className="mt-4 font-mono text-xs uppercase tracking-[0.35em]">Specialty coffee · by Ruslan Sharpan</div>
            </motion.div>
            <div className="absolute bottom-8 left-6 right-6 flex items-center justify-between border-t u-border-brand-forest-25 pt-4 font-mono text-[11px] uppercase tracking-[0.2em]">
              <span>WAR1K COFFEE</span>
              <span>Москва · 2026</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext.Provider>
  )
}

export function useTransitionNav() {
  const value = useContext(TransitionContext)
  if (!value) throw new Error('useTransitionNav must be used within TransitionProvider')
  return value
}
