import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CalendarDays, Heart, Menu, ShoppingBag, X } from 'lucide-react'
import { useLocation } from 'react-router'
import { useCoffee } from '../context/CoffeeContext'
import { useTransitionNav } from '../context/TransitionContext'
import { LOCATIONS, getOpenStatus } from '../data/menu'
import { BrandLogo } from './Primitives'

const NAV = [
  { label: 'Меню', to: '/menu' },
  { label: 'О кофейне', to: '/about' },
  { label: 'Адреса и бронь', to: '/contacts' },
]

export default function Header() {
  const { go } = useTransitionNav()
  const { cartCount, setCartOpen, openBooking, favorites } = useCoffee()
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    let lastY = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 32)
      if (y > 520 && y > lastY + 8 && !menuOpen) setHidden(true)
      else if (y < lastY - 8 || y < 120) setHidden(false)
      lastY = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [menuOpen])

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setMenuOpen(false)
      setHidden(false)
    }, 0)
    return () => window.clearTimeout(timer)
  }, [location.pathname])

  useEffect(() => {
    if (!menuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const navigate = (to: string) => {
    setMenuOpen(false)
    go(to)
  }

  const status = getOpenStatus(LOCATIONS[0])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-30 transition-transform duration-300 ease-out ${
          hidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          scrolled || menuOpen
            ? 'bg-[#151a17]/92 text-[var(--brand-cream)] backdrop-blur-xl border-b border-white/10'
            : 'bg-transparent text-[var(--brand-cream)] border-b border-white/10'
        }`}
      >
        <div className="mx-auto grid h-[76px] max-w-[1600px] grid-cols-[1fr_auto] items-center px-4 sm:px-6 lg:grid-cols-[1fr_auto_1fr] lg:px-10">
          <button
            type="button"
            onClick={() => go('/')}
            className="group w-fit cursor-pointer rounded-sm text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-lime)]"
            aria-label="WAR1K — на главную"
          >
            <BrandLogo />
          </button>

          <nav aria-label="Основная навигация" className="hidden items-center gap-8 lg:flex">
            {NAV.map((item) => {
              const active = location.pathname === item.to
              return (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => go(item.to)}
                  className={`relative cursor-pointer py-2 text-sm font-semibold tracking-wide transition-colors duration-200 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-left after:bg-[var(--brand-lime)] after:transition-transform after:duration-200 ${
                    active
                      ? 'text-[var(--brand-lime)] after:scale-x-100'
                      : 'text-[var(--brand-cream)] after:scale-x-0 hover:text-[var(--brand-lime)] hover:after:scale-x-100'
                  }`}
                >
                  {item.label}
                  {item.to === '/menu' && favorites.length > 0 && (
                    <span className="ml-1.5 inline-flex items-center gap-0.5 font-mono text-[10px] text-[var(--brand-lime)]">
                      <Heart className="h-2.5 w-2.5 fill-current" />
                      {favorites.length}
                    </span>
                  )}
                </button>
              )
            })}
          </nav>

          <div className="flex items-center justify-end gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => openBooking()}
              className="hidden min-h-11 cursor-pointer items-center gap-2 bg-[var(--brand-lime)] px-4 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform duration-200 hover:scale-[1.03] active:scale-95 md:inline-flex"
            >
              <CalendarDays className="h-4 w-4" />
              Столик
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="relative inline-flex min-h-11 min-w-11 cursor-pointer items-center gap-2 border border-white/20 bg-white/5 px-3 text-sm font-semibold text-[var(--brand-cream)] transition-colors duration-200 hover:border-[var(--brand-lime)] hover:text-[var(--brand-lime)] active:scale-95 sm:px-4"
              aria-label={`Открыть корзину, товаров: ${cartCount}`}
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="hidden font-mono text-xs tabular-nums sm:inline">{cartCount}</span>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0.6 }}
                  animate={{ scale: 1 }}
                  className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center bg-[var(--brand-lime)] px-1 font-mono text-[10px] font-bold text-[var(--brand-forest)] sm:hidden"
                >
                  {cartCount}
                </motion.span>
              )}
            </button>
            <button
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center border border-white/20 text-[var(--brand-cream)] transition-colors hover:border-[var(--brand-lime)] hover:text-[var(--brand-lime)] active:scale-95 lg:hidden"
              aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-20 flex flex-col bg-[var(--brand-forest)] px-6 pb-8 pt-28 text-[var(--brand-cream)] lg:hidden"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.42, ease: [0.79, 0, 0.25, 0.99] }}
          >
            <nav className="flex flex-1 flex-col justify-center" aria-label="Мобильная навигация">
              {[{ label: 'Главная', to: '/' }, ...NAV].map((item, index) => (
                <motion.button
                  key={item.to}
                  type="button"
                  onClick={() => navigate(item.to)}
                  initial={{ x: -28, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.12 + index * 0.06, duration: 0.35 }}
                  className={`flex min-h-16 cursor-pointer items-center justify-between border-b border-white/10 py-3 text-left font-display text-[clamp(2rem,10vw,3.5rem)] font-black uppercase tracking-tight transition-colors ${
                    location.pathname === item.to ? 'text-[var(--brand-lime)]' : 'hover:text-[var(--brand-lime)]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs font-normal text-white/40">0{index + 1}</span>
                </motion.button>
              ))}
            </nav>
            <div className="mt-6 grid gap-4">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false)
                  openBooking()
                }}
                className="min-h-14 cursor-pointer bg-[var(--brand-lime)] px-5 text-sm font-extrabold uppercase tracking-wider text-[var(--brand-forest)] active:scale-[0.99]"
              >
                Забронировать столик
              </button>
              <div className="flex items-center justify-between gap-4 font-mono text-[11px] uppercase tracking-wider text-white/65">
                <span>{status.label}</span>
                <a href={`tel:${LOCATIONS[0].phone.replace(/[^+\d]/g, '')}`} className="text-[var(--brand-cream)] underline">
                  {LOCATIONS[0].phone}
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
