import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Plus } from 'lucide-react'
import { useCoffee } from '../context/CoffeeContext'
import { MarqueeStrip, OriginsSection } from '../sections/BrandSections'
import LocationsSection from '../components/LocationsSection'

const TIMELINE = [
  {
    year: '2021',
    title: 'Никнейм war1k и первый обжарщик',
    text: 'Никнейм появился задолго до кофейни. А в 2021 году на кухне встал маленький обжарочный аппарат: сначала зерно уходило друзьям, потом — друзьям друзей.',
  },
  {
    year: '2024',
    title: 'Капинги каждую неделю',
    text: 'Сотни лотов, дегустационные ложки, протоколы и разочарование «похожими» смесями. Так мы поняли: кофе не должен стесняться вкуса.',
  },
  {
    year: '2025',
    title: 'Микрообжарка и команда',
    text: 'Собрали команду бариста и пекарей, выстроили профиль эспрессо и первые авторские сочетания — с юдзу, фисташкой и вишней.',
  },
  {
    year: '2026',
    title: 'Открываем WAR1K в Москве',
    text: 'Декабрь 2026-го — две кофейни в центре, собственная пекарня и бар с открытой витриной зерна. Точка, к которой мы шли пять лет.',
  },
]

const VALUES = [
  { title: 'Sharp в названии', text: 'От фамилии Шарпан и английского sharp — острый, точный. Это про вкус, который нельзя перепутать с «примерно таким же».' },
  { title: '1K вместо «к»', text: 'Цифра 1 внутри war1k — наш знак точности: один шот по рецепту, один фокус на гостя, один стандарт для обеих точек.' },
  { title: 'Прозрачность', text: 'На полке — карточка каждого лота: страна, ферма, обработка, дата обжарки. Спрашивайте бариста о чём угодно — ответим честно.' },
]

export default function AboutPage() {
  const [activeStep, setActiveStep] = useState(3)
  const { openBooking, pushToast } = useCoffee()

  return (
    <div className="bg-[var(--brand-forest)] text-[var(--brand-cream)]">
      <section className="relative overflow-hidden pb-20 pt-32 sm:pt-40">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--brand-lime)]">Руслан Шарпан · founder story</p>
          <motion.h1
            initial={{ y: 24, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="mt-6 max-w-6xl font-display text-[clamp(2.8rem,7.6vw,7.2rem)] font-black leading-[0.94] tracking-[-0.065em]"
          >
            Имя, которое <span className="font-serif font-medium italic text-[var(--brand-lime)]">уже было моим.</span>
          </motion.h1>

          <div className="mt-12 grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-5 text-base leading-relaxed text-white/[0.72] sm:text-lg lg:col-span-6">
              <p>
                Привет, я <span className="font-semibold text-white">Руслан Шарпан</span>. В сети и среди друзей я <span className="font-mono text-[var(--brand-lime)]">war1k</span> — так и решил назвать кофейню, которую пять лет собирал в голове по кусочкам.
              </p>
              <p>
                Здесь сошлось всё: моя фамилия <span className="text-white">Шарпан</span> перекликается с английским <span className="text-white">sharp</span> — «острый, точный», а цифра <span className="text-white">1</span> напоминает, что вкус строится из точных действий. Получилось короткое, дерзкое имя, которое легко написать на стакане и трудно забыть.
              </p>
              <p>
                Мы не делаем кофе «для галочки между делами». Здесь хочется разобраться, почему у одного зерна вкус персика, а у другого — тёмного шоколада, и просто пить то, что нравится.
              </p>
              <div className="pt-4">
                <p className="font-serif text-3xl italic text-[var(--brand-lime)]">Ruslan Sharpan</p>
                <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.24em] text-white/40">основатель WAR1K · 2026</p>
              </div>
            </div>

            <div className="relative lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={`${import.meta.env.BASE_URL}images/roastery.webp`}
                  alt="Обжарка кофе WAR1K"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="relative -mt-12 ml-5 max-w-sm bg-[var(--brand-lime)] p-6 text-[var(--brand-forest)] shadow-2xl sm:ml-auto sm:-mr-4">
                <p className="font-mono text-[10px] uppercase tracking-wider">Правило дома</p>
                <p className="mt-2 font-display text-xl font-black leading-snug">«Не смягчать характер ради шаблона»</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <MarqueeStrip dark />

      <section className="bg-[var(--brand-cream)] py-20 text-[var(--brand-forest)] sm:py-28">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-black/50">Путь к открытию</p>
              <h2 className="mt-4 font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Пять лет до первого стакана.</h2>
              <p className="mt-5 text-base leading-relaxed text-black/65">Нажми на год, чтобы открыть главу истории.</p>
            </div>
            <div className="lg:col-span-8">
              {TIMELINE.map((step, index) => {
                const open = activeStep === index
                return (
                  <div key={step.year} className="border-t border-black/15 last:border-b">
                    <button
                      type="button"
                      onClick={() => setActiveStep(index)}
                      aria-expanded={open}
                      className={`flex w-full cursor-pointer items-center justify-between py-6 text-left ${open ? 'text-black' : 'text-black/50 hover:text-black'}`}
                    >
                      <span className="flex items-baseline gap-5 sm:gap-10">
                        <span className={`font-mono text-sm ${open ? 'text-green-800 font-bold' : ''}`}>{step.year}</span>
                        <span className="font-display text-xl font-bold leading-tight sm:text-3xl">{step.title}</span>
                      </span>
                      <Plus className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
                    </button>
                    {open && (
                      <motion.p
                        initial={{ opacity: 0, y: -8 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-2xl pb-7 pl-10 text-base leading-relaxed text-black/70 sm:pl-24"
                      >
                        {step.text}
                      </motion.p>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

          <div className="mt-24 grid gap-px bg-black/15 md:grid-cols-3">
            {VALUES.map((value, index) => (
              <article key={value.title} className="bg-[var(--brand-cream)] p-7 sm:p-10">
                <p className="font-mono text-xs text-black/45">0{index + 1}</p>
                <h3 className="mt-6 font-display text-2xl font-bold">{value.title}</h3>
                <p className="mt-4 text-sm leading-relaxed text-black/65 sm:text-base">{value.text}</p>
              </article>
            ))}
          </div>

          <div className="mt-20 flex flex-col items-start justify-between gap-6 bg-[var(--brand-lime)] p-7 text-[var(--brand-forest)] sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-black/60">Хочешь посмотреть на обжарку вживую?</p>
              <h3 className="mt-2 font-display text-2xl font-black sm:text-4xl">Приходи на открытую капинг-встречу</h3>
              <p className="mt-2 text-sm text-black/70">Каждую субботу в 11:00 на Патриарших · бесплатно по брони.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => openBooking('patriarshie')}
                className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 bg-[var(--brand-forest)] px-6 text-xs font-extrabold uppercase tracking-wider text-white hover:scale-[1.02]"
              >
                Записаться <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => pushToast('Суббота · 11:00', 'Открытый капинг на Патриарших — займи место через бронь')}
                className="min-h-[52px] cursor-pointer border border-black/30 px-4 text-xs font-bold uppercase tracking-wider hover:bg-black/5"
              >
                Детали
              </button>
            </div>
          </div>
        </div>
      </section>

      <OriginsSection />
      <LocationsSection compact />
    </div>
  )
}
