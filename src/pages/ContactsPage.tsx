import { useState } from 'react'
import { motion } from 'framer-motion'
import { Mail, Phone, Plus } from 'lucide-react'
import LocationsSection from '../components/LocationsSection'
import { LOCATIONS } from '../data/menu'

const FAQ = [
  {
    q: 'Можно прийти с ноутбуком и поработать?',
    a: 'Да, в обеих кофейнях есть столы с розетками и Wi-Fi. В часы пик (12:00–15:00 в будни) просим не занимать большие столы компанией на один человек.',
  },
  {
    q: 'Есть ли варианты без кофеина и без молока?',
    a: 'Без кофеина готовим на шоте декаф и варим матчу, какао, чаи. Безлактозное молоко идёт без доплаты, растительное — +80 ₽. Отметь опцию в настройках напитка.',
  },
  {
    q: 'Как работает бронирование на компанию?',
    a: 'Онлайн можно забронировать стол до 8 гостей. Если вас больше — позвоните в выбранную кофейню, и мы соберём соседние столы или подготовим отдельную зону.',
  },
  {
    q: 'Можно купить зерно и смолоть его под мою кофемашину?',
    a: 'Конечно. Выберите помол в карточке зерна или назовите модель кофемашины бариста — настроим помол по нашему рецепту и дадим короткую памятку.',
  },
  {
    q: 'Куда писать по поводу сотрудничества или работы?',
    a: 'Пишите на hello@war1k.coffee с пометкой «Команда» или «Сотрудничество» в теме. Рассматриваем бариста, пекарей, официантов и бренды для коллабораций.',
  },
]

export default function ContactsPage() {
  const [openFaq, setOpenFaq] = useState(0)

  return (
    <div className="bg-[var(--brand-forest)] text-[var(--brand-cream)]">
      <section className="relative overflow-hidden pb-16 pt-32 sm:pt-40">
        <div className="mx-auto grid max-w-[1500px] items-end gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--brand-lime)]">Контакты · маршруты · бронь</p>
            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="mt-5 font-display text-[clamp(3rem,8vw,7.8rem)] font-black leading-[0.9] tracking-[-0.07em]"
            >
              Мы <span className="font-serif font-medium italic text-[var(--brand-lime)]">рядом.</span>
            </motion.h1>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/65 sm:text-lg">
              Две точки в центре Москвы, открытые каждый день. Приходи сам или бронируй стол — наши кофеиновые маяки горят с раннего утра до позднего вечера.
            </p>
          </div>
          <div className="space-y-3 border-t border-white/15 pt-6 lg:col-span-4">
            <a href="mailto:hello@war1k.coffee" className="flex min-h-12 items-center gap-3 text-lg font-semibold hover:text-[var(--brand-lime)]">
              <Mail className="h-5 w-5 text-[var(--brand-lime)]" /> hello@war1k.coffee
            </a>
            {LOCATIONS.map((place) => (
              <a key={place.id} href={`tel:${place.phone.replace(/[^+\d]/g, '')}`} className="flex min-h-11 items-center justify-between text-sm text-white/70 hover:text-[var(--brand-lime)]">
                <span className="flex items-center gap-2"><Phone className="h-4 w-4" /> {place.phone}</span>
                <span className="text-xs text-white/40">{place.name.replace('WAR1K ', '')}</span>
              </a>
            ))}
          </div>
        </div>
      </section>

      <div className="bg-[#151a17]">
        <LocationsSection />
      </div>

      <section className="bg-[var(--brand-cream)] py-20 text-[var(--brand-forest)] sm:py-28">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-black/50">Частые вопросы</p>
            <h2 className="mt-4 font-display text-4xl font-black leading-tight tracking-tight sm:text-5xl">Коротко о важном.</h2>
          </div>
          <div className="lg:col-span-8">
            {FAQ.map((item, index) => {
              const open = openFaq === index
              return (
                <div key={item.q} className="border-t border-black/15 last:border-b">
                  <button
                    type="button"
                    onClick={() => setOpenFaq(open ? -1 : index)}
                    aria-expanded={open}
                    className="flex w-full cursor-pointer items-center justify-between gap-5 py-5 text-left text-lg font-semibold hover:text-green-800 sm:text-xl"
                  >
                    <span>{item.q}</span>
                    <Plus className={`h-5 w-5 shrink-0 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
                  </button>
                  {open && (
                    <motion.p
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.22 }}
                      className="max-w-2xl pb-6 text-base leading-relaxed text-black/[0.68]"
                    >
                      {item.a}
                    </motion.p>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
