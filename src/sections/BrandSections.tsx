import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowRight, Coffee, Flame, Plus, Sparkles, Wheat } from 'lucide-react'
import { MENU_ITEMS, ORIGINS, formatPrice } from '../data/menu'
import { useCoffee } from '../context/CoffeeContext'
import { useTransitionNav } from '../context/TransitionContext'
import MenuCard from '../components/MenuCard'
import { ArrowLink } from '../components/Primitives'

gsap.registerPlugin(ScrollTrigger)

export function MarqueeStrip({ dark = false }: { dark?: boolean }) {
  const words = ['СВЕЖАЯ ОБЖАРКА', 'ARABICA 100%', 'ЗАВТРАКИ ВЕСЬ ДЕНЬ', 'СОБСТВЕННАЯ ПЕКАРНЯ', 'WAR1K COFFEE', 'МОСКВА']
  return (
    <div className={`overflow-hidden border-y py-4 ${dark ? 'border-white/10 bg-[#1d2821] text-white' : 'border-black/10 bg-[var(--brand-lime)] text-[var(--brand-forest)]'}`}>
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {[...words, ...words, ...words, ...words].map((word, index) => (
          <span key={`${word}-${index}`} className="flex items-center font-mono text-xs font-semibold uppercase tracking-[0.22em]">
            <span className="px-5">{word}</span>
            <Coffee className="h-3.5 w-3.5 opacity-55" />
          </span>
        ))}
      </div>
    </div>
  )
}

export function PopularMenuSection() {
  const { go } = useTransitionNav()
  const { setQuizOpen } = useCoffee()
  const [filter, setFilter] = useState<'popular' | 'coffee' | 'cold' | 'food'>('popular')

  const items = MENU_ITEMS.filter((item) => {
    if (filter === 'popular') return item.popular
    if (filter === 'food') return item.categories.includes('food')
    return item.categories.includes(filter)
  }).slice(0, 4)

  const tabs: { id: typeof filter; label: string }[] = [
    { id: 'popular', label: 'Главные хиты' },
    { id: 'coffee', label: 'Кофе' },
    { id: 'cold', label: 'Холодное' },
    { id: 'food', label: 'К кофе перекусить' },
  ]

  return (
    <section id="popular" className="bg-[var(--brand-cream)] py-20 text-[var(--brand-forest)] sm:py-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] u-text-brand-forest-55">Меню / то, за чем возвращаются</p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.5rem,6.4vw,6rem)] font-black leading-[0.96] tracking-[-0.06em]">
              Сначала <span className="font-serif font-medium italic tracking-tight">вкусно.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed u-text-brand-forest-65">
            Каждый рецепт откалиброван на нашей обжарке. Можно взять классику или собрать свой напиток по полочкам.
          </p>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-4 border-b border-black/10 pb-5 sm:flex-row sm:items-center">
          <div className="flex max-w-full gap-2 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`relative min-h-11 shrink-0 cursor-pointer px-4 text-xs font-bold uppercase tracking-wider transition-colors ${
                  filter === tab.id ? 'text-[var(--brand-forest)]' : 'u-text-brand-forest-55 hover:text-[var(--brand-forest)]'
                }`}
              >
                {filter === tab.id && (
                  <motion.span layoutId="home-menu-tab" className="absolute inset-0 bg-[var(--brand-lime)]" transition={{ duration: 0.24 }} />
                )}
                <span className="relative z-10">{tab.label}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setQuizOpen(true)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs font-bold u-text-brand-forest-75 hover:text-black"
            >
              <Sparkles className="h-4 w-4" /> Не знаешь, что выбрать?
            </button>
            <ArrowLink onClick={() => go('/menu')}>Всё меню</ArrowLink>
          </div>
        </div>

        <motion.div layout className="menu-grid mt-8 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
          <AnimatePresence mode="popLayout">
            {items.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export function KineticBand() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineOne = useRef<HTMLDivElement>(null)
  const lineTwo = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineOne.current,
        { xPercent: 3 },
        {
          xPercent: -16,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
      gsap.fromTo(
        lineTwo.current,
        { xPercent: -18 },
        {
          xPercent: 2,
          ease: 'none',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 },
        },
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative overflow-hidden bg-[var(--brand-lime)] py-16 text-[var(--brand-forest)] sm:py-24">
      <div className="space-y-2 select-none" aria-hidden="true">
        <div ref={lineOne} className="w-max whitespace-nowrap font-display text-[clamp(4rem,11vw,11rem)] font-black uppercase leading-[0.88] tracking-[-0.07em]">
          ОСТРЫЙ ВКУС · ЧЕСТНЫЙ КОФЕ · ОСТРЫЙ ВКУС ·
        </div>
        <div ref={lineTwo} className="w-max whitespace-nowrap font-serif text-[clamp(4rem,11vw,11rem)] font-medium italic leading-[0.88] tracking-[-0.05em] text-[#2b3a2f]">
          бодрит по-настоящему · бодрит по-настоящему ·
        </div>
      </div>
      <div className="mx-auto mt-14 max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-8 border-t u-border-brand-forest-25 pt-8 sm:grid-cols-3">
          {[
            { icon: Flame, title: 'Обжариваем сами', text: 'Профиль обжарки под каждый лот, а не один на все случаи.' },
            { icon: Wheat, title: 'Печём каждое утро', text: 'Круассаны и десерты приезжают из нашей пекарни ночью.' },
            { icon: Sparkles, title: 'Точим детали', text: 'Вода с реминерализацией, вес каждого шота и молоко 3.2%.' },
          ].map((item) => (
            <div key={item.title} className="flex items-start gap-4">
              <item.icon className="mt-1 h-6 w-6 shrink-0 stroke-[1.6]" />
              <div>
                <h3 className="font-display text-lg font-bold">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed u-text-brand-forest-70">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function OriginsSection() {
  const [activeIndex, setActiveIndex] = useState(0)
  const { addToCart } = useCoffee()
  const active = ORIGINS[activeIndex]
  const item = MENU_ITEMS.find((menuItem) => menuItem.id === active.itemId) ?? MENU_ITEMS[10]
  const profileLabels = ['Плотность', 'Сладость', 'Баланс', 'Кислотность']

  return (
    <section className="bg-[var(--brand-forest)] py-20 text-[var(--brand-cream)] sm:py-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="max-w-4xl font-display text-[clamp(2.5rem,6vw,5.8rem)] font-black leading-[0.96] tracking-[-0.055em]">
            Откуда берётся <span className="font-serif font-medium italic text-[var(--brand-lime)]">характер</span>
          </h2>
          <p className="max-w-sm text-sm leading-relaxed text-white/60 sm:text-base">
            Открываем географию честно: страна, высота, обработка и то, что реально чувствуешь в чашке.
          </p>
        </div>

        <div className="mt-14 grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="border-t border-white/15">
              {ORIGINS.map((origin, index) => {
                const open = index === activeIndex
                return (
                  <div key={origin.id} className="border-b border-white/15">
                    <button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      aria-expanded={open}
                      className={`flex w-full cursor-pointer items-center justify-between gap-4 py-5 text-left transition-colors duration-200 sm:py-7 ${
                        open ? 'text-[var(--brand-lime)]' : 'text-[var(--brand-cream)] hover:text-[var(--brand-lime)]'
                      }`}
                    >
                      <span className="font-display text-[clamp(2rem,4.5vw,4.2rem)] font-black leading-none tracking-[-0.05em]">
                        {origin.country}
                      </span>
                      <Plus className={`h-6 w-6 shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
                    </button>
                    <AnimatePresence initial={false}>
                      {open && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.34, ease: [0.23, 1, 0.32, 1] }}
                          className="overflow-hidden"
                        >
                          <div className="pb-7 pr-4">
                            <p className="font-mono text-xs uppercase tracking-wider text-white/45">{origin.region}</p>
                            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/75">{origin.text}</p>
                            <div className="mt-5 flex flex-wrap gap-2">
                              {origin.notes.map((note) => (
                                <span key={note} className="border u-border-brand-lime-30 u-bg-brand-lime-5 px-3 py-1 text-xs text-[var(--brand-lime)]">
                                  {note}
                                </span>
                              ))}
                            </div>
                            <div className="mt-6 grid max-w-lg grid-cols-2 gap-x-8 gap-y-4 sm:grid-cols-4">
                              {origin.profile.map((score, pIndex) => (
                                <div key={profileLabels[pIndex]}>
                                  <p className="font-mono text-[10px] uppercase tracking-wider text-white/45">{profileLabels[pIndex]}</p>
                                  <div className="mt-2 h-1.5 bg-white/10">
                                    <motion.div
                                      initial={{ scaleX: 0 }}
                                      animate={{ scaleX: score / 100 }}
                                      transition={{ duration: 0.5, delay: pIndex * 0.06 }}
                                      className="h-full origin-left bg-[var(--brand-lime)]"
                                    />
                                  </div>
                                </div>
                              ))}
                            </div>
                            <div className="mt-7 flex flex-wrap items-center gap-5">
                              <button
                                type="button"
                                onClick={() => addToCart(item)}
                                className="inline-flex min-h-12 cursor-pointer items-center gap-2 bg-[var(--brand-lime)] px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform hover:scale-[1.03] active:scale-95"
                              >
                                Зерно домой · {formatPrice(item.price)} <Plus className="h-4 w-4" />
                              </button>
                              <span className="font-mono text-xs text-white/50">{origin.altitude} · {origin.process}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <div className="relative aspect-[4/4.6] overflow-hidden bg-[#202b24]">
              <AnimatePresence mode="sync">
                <motion.img
                  key={active.id}
                  src={active.image}
                  alt={active.country}
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9, ease: 'easeInOut' }}
                  className="absolute inset-0 h-full w-full object-cover"
                />
              </AnimatePresence>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--brand-lime)]">Обжарка WAR1K</p>
                  <p className="mt-1 font-serif text-2xl italic">{active.roast}</p>
                </div>
                <span className="font-mono text-xs text-white/70">0{activeIndex + 1} / 03</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function AtmosphereSection() {
  const ref = useRef<HTMLElement>(null)
  const { setQuizOpen } = useCoffee()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section ref={ref} className="relative min-h-[85svh] overflow-hidden bg-[#121713] text-[var(--brand-cream)]">
      <motion.img
        src={`${import.meta.env.BASE_URL}images/interior.webp`}
        alt="Интерьер кофейни WAR1K"
        style={{ y }}
        className="absolute -inset-y-16 left-0 h-[calc(100%+8rem)] w-full object-cover opacity-65"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111612]/90 via-[#111612]/60 to-[#111612]/25" />
      <div className="relative z-10 mx-auto flex min-h-[85svh] max-w-[1500px] flex-col justify-between px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--brand-lime)]">Атмосфера · место силы</p>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,6.4vw,6.4rem)] font-black leading-[0.95] tracking-[-0.06em]">
            Не просто кофейня. <span className="font-serif font-medium italic text-[var(--brand-lime)]">Точка притяжения.</span>
          </h2>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
            Тёмные фактурные стены, запах свежей обжарки, музыка громче вечером и тихий зал с розетками для тех, кто работает. Приходи на пять минут — задержишься на час.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <AtmosphereBookingButton />
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-6 border border-white/15 bg-[#151a17]/85 p-6 backdrop-blur-md sm:flex-row sm:items-center sm:p-8 lg:max-w-4xl">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-[var(--brand-lime)]">20 секунд · 3 вопроса</p>
            <h3 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Подберём кофе под твой вкус</h3>
            <p className="mt-2 text-sm text-white/60">По температуре, настроению и любимым оттенкам — без сложных терминов.</p>
          </div>
          <button
            type="button"
            onClick={() => setQuizOpen(true)}
            className="group inline-flex min-h-[52px] shrink-0 cursor-pointer items-center gap-3 bg-[var(--brand-lime)] px-6 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform hover:scale-[1.03]"
          >
            Пройти подбор <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  )
}

function AtmosphereBookingButton() {
  const { openBooking } = useCoffee()
  return (
    <button
      type="button"
      onClick={() => openBooking('tverskaya')}
      className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 bg-[var(--brand-lime)] px-6 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform hover:scale-[1.03]"
    >
      Занять столик <ArrowRight className="h-4 w-4" />
    </button>
  )
}

export function BeansSection() {
  const [selected, setSelected] = useState(10)
  const [grind, setGrind] = useState('В зернах')
  const { addToCart, setActiveProduct } = useCoffee()
  const item = MENU_ITEMS[selected]
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const rotate = useTransform(scrollYProgress, [0, 1], [-8, 8])

  return (
    <section ref={ref} className="overflow-hidden bg-[#efece3] py-20 text-[var(--brand-forest)] sm:py-28">
      <div className="mx-auto grid max-w-[1500px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
        <div className="relative flex min-h-[420px] items-center justify-center bg-[var(--brand-lime)] sm:min-h-[560px] lg:col-span-5">
          <span className="absolute left-5 top-5 font-mono text-[10px] uppercase tracking-[0.2em] text-black/60">Roasted in Moscow · 250 g</span>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap font-display text-[clamp(4rem,10vw,9rem)] font-black tracking-[-0.08em] text-black/[0.07]">WAR1K</span>
          <motion.img
            src={item.image}
            alt={item.name}
            style={{ rotate }}
            className="relative z-10 max-h-[460px] w-auto max-w-[82%] object-contain drop-shadow-[0_35px_35px_rgba(0,0,0,0.28)] sm:max-h-[510px]"
          />
        </div>

        <div className="lg:col-span-7 lg:pl-8 xl:col-span-6 xl:col-start-7">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-black/55">Зерно домой · свежая партия</p>
          <h2 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,5rem)] font-black leading-[0.98] tracking-[-0.06em]">
            Вкус WAR1K <span className="font-serif font-medium italic">у тебя дома.</span>
          </h2>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-black/65">
            Продаём тот же кофе, на котором варим в кофейне. Помолем под твой способ заваривания или оставим зерном.
          </p>

          <div className="mt-8 border-t border-black/15">
            {MENU_ITEMS.slice(10, 12).map((bean, index) => {
              const active = selected === index + 10
              return (
                <button
                  key={bean.id}
                  type="button"
                  onClick={() => setSelected(index + 10)}
                  aria-pressed={active}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 border-b border-black/15 py-5 text-left transition-colors ${active ? 'text-black' : 'text-black/45 hover:text-black'}`}
                >
                  <span className="font-display text-xl font-bold sm:text-2xl">{bean.shortName}</span>
                  <span className="font-mono text-sm tabular-nums">{bean.price} ₽</span>
                </button>
              )
            })}
          </div>

          <div className="mt-6">
            <p className="font-mono text-[10px] uppercase tracking-wider text-black/55">Помол</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {['В зернах', 'Под эспрессо', 'Под фильтр', 'Для френч-пресса'].map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setGrind(option)}
                  aria-pressed={grind === option}
                  className={`min-h-11 cursor-pointer border px-3 text-xs font-semibold transition-colors ${grind === option ? 'border-[var(--brand-forest)] bg-[var(--brand-forest)] text-white' : 'border-black/20 hover:border-black'}`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => addToCart(item, 1, item.price, `250 г · ${grind}`)}
              className="inline-flex min-h-14 cursor-pointer items-center gap-3 bg-[var(--brand-lime)] px-7 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform hover:scale-[1.03] active:scale-95"
            >
              Добавить зерно · {formatPrice(item.price)} <Plus className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setActiveProduct(item)}
              className="min-h-14 cursor-pointer border border-black/25 px-5 text-xs font-bold uppercase tracking-wider hover:bg-black hover:text-white"
            >
              Фасовка и детали
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

const REVIEWS = [
  { name: 'Алина', place: 'Тверская', text: 'Фисташковый раф не приторный, а реально ореховый. И бариста подсказал зерно под мою воронку.' },
  { name: 'Илья', place: 'Патриаршие', text: 'Зашёл на эспрессо по дороге, остался с ноутбуком на три часа. Свет, музыка и эспрессо-тоник — топ.' },
  { name: 'Дарья', place: 'Тверская', text: 'Наконец круассан, который хрустит, а не просто называется слоёным. С флэт уайтом идеально.' },
  { name: 'Марк', place: 'Патриаршие', text: 'Очень характерный бренд — от лаймовых стаканов до стакана. Видно, что делали со вкусом, а не по шаблону.' },
  { name: 'Ксения', place: 'Тверская', text: 'Взяла зерно Эфиопию домой, помололи под фильтр и объяснили рецепт. Дома получилось так же чисто.' },
]

export function ReviewsSection() {
  return (
    <section className="overflow-hidden bg-[var(--brand-cream)] py-16 text-[var(--brand-forest)] sm:py-20">
      <div className="mx-auto mb-10 flex max-w-[1500px] flex-col justify-between gap-4 px-5 sm:flex-row sm:items-end sm:px-8 lg:px-12">
        <h2 className="font-display text-3xl font-black tracking-tight sm:text-5xl">Говорят гости</h2>
        <p className="font-mono text-xs uppercase tracking-wider text-black/50">Без скриптов · живые эмоции после первой недели</p>
      </div>
      <div className="flex w-max gap-5 animate-marquee-slow pr-5 hover:[animation-play-state:paused]">
        {[...REVIEWS, ...REVIEWS].map((review, index) => (
          <article key={`${review.name}-${index}`} className="flex w-[320px] flex-col justify-between border border-black/15 p-6 sm:w-[420px]">
            <p className="text-base leading-relaxed text-black/80">«{review.text}»</p>
            <div className="mt-8 flex items-center justify-between border-t border-black/10 pt-4 font-mono text-xs">
              <span className="font-bold">{review.name}</span>
              <span className="text-black/45">{review.place}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
