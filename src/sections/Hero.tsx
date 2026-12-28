import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowDownRight, ArrowRight, Plus } from 'lucide-react'
import { MENU_ITEMS, LOCATIONS, getOpenStatus } from '../data/menu'
import { useCoffee } from '../context/CoffeeContext'
import { useTransitionNav } from '../context/TransitionContext'

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const { go, scrollToId } = useTransitionNav()
  const { addToCart, openBooking } = useCoffee()
  const heroCup = MENU_ITEMS[0]
  const status = getOpenStatus(LOCATIONS[0])

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 80, damping: 20 })
  const sy = useSpring(my, { stiffness: 80, damping: 20 })
  const cupX = useTransform(sx, [-1, 1], [-18, 18])
  const cupY = useTransform(sy, [-1, 1], [-12, 14])
  const cupRotate = useTransform(sx, [-1, 1], [-3, 3])
  const circleX = useTransform(sx, [-1, 1], [12, -12])

  const onPointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!ref.current || event.pointerType === 'touch') return
    const rect = ref.current.getBoundingClientRect()
    mx.set(((event.clientX - rect.left) / rect.width - 0.5) * 2)
    my.set(((event.clientY - rect.top) / rect.height - 0.5) * 2)
  }

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={() => {
        mx.set(0)
        my.set(0)
      }}
      className="relative min-h-[100svh] overflow-hidden bg-[var(--brand-forest)] pt-28 text-[var(--brand-cream)] lg:pt-28"
    >
      {/* Architectural grid lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.06]" aria-hidden="true">
        <div className="mx-auto grid h-full max-w-[1600px] grid-cols-4 px-6 lg:grid-cols-12 lg:px-10">
          {Array.from({ length: 12 }).map((_, index) => (
            <div key={index} className={`border-l border-white ${index > 3 ? 'hidden lg:block' : ''}`} />
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute -bottom-4 left-0 select-none overflow-hidden" aria-hidden="true">
        <div className="font-display text-[24vw] font-black leading-[0.78] tracking-[-0.09em] text-white/[0.035]">WAR1K</div>
      </div>

      <div className="relative mx-auto grid max-w-[1600px] items-center gap-8 px-5 pb-12 sm:px-8 lg:min-h-[calc(100svh-7rem)] lg:grid-cols-12 lg:gap-4 lg:px-12 lg:pb-8">
        <div className="relative z-10 lg:col-span-7 lg:pr-4">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.85, duration: 0.45 }}
            className="inline-flex flex-wrap items-center gap-3 border border-white/15 bg-white/[0.04] px-3 py-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white/80 sm:text-[11px]"
          >
            <span className={`h-2 w-2 rounded-full ${status.isOpen ? 'bg-[var(--brand-lime)] animate-pulse' : 'bg-[#ffb49e]'}`} />
            <span>{status.isOpen ? 'Открыты сейчас · Москва' : 'Новая кофейня в Москве'}</span>
            <span className="text-white/30">/</span>
            <span className="text-[var(--brand-lime)]">Мы только открылись</span>
          </motion.div>

          <h1 className="mt-6 font-display text-[clamp(3.3rem,8vw,7.8rem)] font-black leading-[0.9] tracking-[-0.065em] sm:mt-8">
            <span className="block overflow-hidden pb-1">
              <motion.span
                className="block"
                initial={{ y: '105%' }}
                animate={{ y: 0 }}
                transition={{ delay: 0.75, duration: 0.65, ease: [0.23, 1, 0.32, 1] }}
              >
                Кофе с
              </motion.span>
            </span>
            <span className="block overflow-hidden pb-3">
              <motion.span
                className="block font-serif text-[1.08em] font-medium italic tracking-[-0.045em] text-[var(--brand-lime)]"
                initial={{ y: '108%', rotate: -4 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ delay: 0.9, duration: 0.72, ease: [0.23, 1, 0.32, 1] }}
              >
                характером.
              </motion.span>
            </span>
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.12, duration: 0.5 }}
            className="max-w-xl text-base leading-relaxed text-white/[0.68] sm:text-lg"
          >
            Я Руслан Шарпан, и это моя кофейня <span className="font-semibold text-white">WAR1K</span> — от моего никнейма и правила не смягчать вкус ради шаблона. Собственная обжарка, честное зерно и напитки, которые хочется пить каждый день.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <button
              type="button"
              onClick={() => go('/menu')}
              className="group inline-flex min-h-14 cursor-pointer items-center gap-3 bg-[var(--brand-lime)] px-7 text-xs font-extrabold uppercase tracking-[0.14em] text-[var(--brand-forest)] transition-transform duration-200 hover:scale-[1.03] active:scale-95"
            >
              Смотреть меню
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
            <button
              type="button"
              onClick={() => openBooking('tverskaya')}
              className="min-h-14 cursor-pointer border border-white/30 bg-transparent px-6 text-xs font-bold uppercase tracking-[0.14em] text-[var(--brand-cream)] transition-colors duration-200 hover:border-[var(--brand-lime)] hover:text-[var(--brand-lime)] active:scale-95"
            >
              Забронировать стол
            </button>
          </motion.div>

          <div className="mt-12 hidden grid-cols-3 gap-6 border-t border-white/10 pt-5 lg:grid">
            {[
              { value: '86+', label: 'баллов SCA у зерна' },
              { value: '18 ч', label: 'наш колд брю настаивается' },
              { value: '2', label: 'кофейни в центре Москвы' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-2xl font-black text-[var(--brand-cream)]">{stat.value}</p>
                <p className="mt-1 text-xs text-white/45">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Product stage */}
        <div className="relative z-0 mx-auto flex h-[440px] w-full max-w-[540px] items-center justify-center sm:h-[560px] lg:col-span-5 lg:h-[74vh] lg:max-w-none">
          <motion.div
            style={{ x: circleX }}
            initial={{ scale: 0.4, rotate: -30 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ delay: 0.55, duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
            className="absolute aspect-square w-[86%] max-w-[500px] rounded-full bg-[var(--brand-lime)] shadow-[0_0_120px_rgba(210,253,120,0.14)]"
          />

          <div className="pointer-events-none absolute aspect-square w-[100%] max-w-[580px] animate-spin-slow opacity-80" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="h-full w-full">
              <defs>
                <path id="hero-ring-path" d="M 100, 100 m -92, 0 a 92,92 0 1,1 184,0 a 92,92 0 1,1 -184,0" />
              </defs>
              <text fill="#f9f1e4" fontSize="7.2" fontFamily="monospace" letterSpacing="2.6">
                <textPath href="#hero-ring-path">WAR1K SPECIALTY COFFEE · ROASTED SHARP · MOSCOW 2026 · </textPath>
              </text>
            </svg>
          </div>

          <motion.div
            style={{ x: cupX, y: cupY, rotate: cupRotate }}
            initial={{ y: 100, scale: 0.85, opacity: 0 }}
            animate={{ y: 0, scale: 1, opacity: 1 }}
            transition={{ delay: 0.72, duration: 0.85, ease: [0.23, 1, 0.32, 1] }}
            className="relative z-10 flex h-full w-full items-center justify-center"
          >
            <img
              src={heroCup.image}
              alt="Фирменный Айс Латте WAR1K"
              width={1024}
              height={1536}
              fetchPriority="high"
              className="max-h-full w-auto max-w-[78%] object-contain drop-shadow-[0_42px_40px_rgba(10,15,12,0.48)]"
            />
          </motion.div>

          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: -8 }}
            transition={{ delay: 1.25, type: 'spring', stiffness: 180, damping: 14 }}
            className="absolute right-0 top-6 z-20 bg-[var(--brand-cream)] px-3.5 py-2.5 text-[var(--brand-forest)] shadow-xl sm:right-2 sm:top-12"
          >
            <p className="font-mono text-[9px] uppercase tracking-[0.2em]">Фирменный микс</p>
            <p className="mt-0.5 font-display text-sm font-black sm:text-base">АЙС WAR1K</p>
          </motion.div>

          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 1.3, duration: 0.45 }}
            className="absolute bottom-4 left-0 z-20 flex items-center gap-4 border border-white/15 bg-[#18211c]/95 p-3.5 shadow-2xl backdrop-blur-md sm:bottom-8 sm:left-2 sm:p-4"
          >
            <div>
              <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/50">Попробуй первым</p>
              <p className="mt-1 text-sm font-bold text-white">Айс Латте WAR1K · <span className="font-mono text-[var(--brand-lime)]">390 ₽</span></p>
            </div>
            <button
              type="button"
              onClick={() => addToCart(heroCup)}
              className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center bg-[var(--brand-lime)] text-[var(--brand-forest)] transition-transform hover:scale-110 active:scale-90"
              aria-label="Добавить фирменный айс латте в корзину"
            >
              <Plus className="h-5 w-5 stroke-[2.5]" />
            </button>
          </motion.div>
        </div>

        <button
          type="button"
          onClick={() => scrollToId('popular')}
          className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 cursor-pointer items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40 hover:text-[var(--brand-lime)] xl:flex"
        >
          Листай вниз <ArrowDownRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </section>
  )
}
