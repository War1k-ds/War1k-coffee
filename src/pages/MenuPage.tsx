import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Heart, Search, SlidersHorizontal, Sparkles, Tag, X } from 'lucide-react'
import { CATEGORIES, MENU_ITEMS, type CategoryId } from '../data/menu'
import { useCoffee } from '../context/CoffeeContext'
import MenuCard from '../components/MenuCard'
import LocationsSection from '../components/LocationsSection'

export default function MenuPage() {
  const { favorites, setQuizOpen, applyPromo, promoCode, openBooking } = useCoffee()
  const [category, setCategory] = useState<CategoryId>('all')
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState<'popular' | 'price-asc' | 'price-desc'>('popular')

  const filtered = useMemo(() => {
    const clean = query.trim().toLowerCase()
    const list = MENU_ITEMS.filter((item) => {
      const categoryMatch =
        category === 'all'
          ? true
          : category === 'favorites'
            ? favorites.includes(item.id)
            : item.categories.includes(category)
      const queryMatch =
        !clean ||
        item.name.toLowerCase().includes(clean) ||
        item.description.toLowerCase().includes(clean) ||
        item.notes.some((note) => note.toLowerCase().includes(clean))
      return categoryMatch && queryMatch
    })
    if (sort === 'price-asc') return [...list].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') return [...list].sort((a, b) => b.price - a.price)
    return [...list].sort((a, b) => Number(Boolean(b.popular)) - Number(Boolean(a.popular)))
  }, [category, query, sort, favorites])

  return (
    <div className="bg-[var(--brand-cream)] text-[var(--brand-forest)]">
      <section className="relative overflow-hidden bg-[var(--brand-forest)] pb-16 pt-32 text-[var(--brand-cream)] sm:pb-20 sm:pt-40">
        <div className="pointer-events-none absolute -right-10 top-20 select-none font-display text-[26vw] font-black leading-none tracking-[-0.09em] text-white/[0.035]" aria-hidden="true">
          MENU
        </div>
        <div className="relative mx-auto grid max-w-[1500px] items-end gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:px-12">
          <div className="lg:col-span-8">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--brand-lime)]">WAR1K / полное меню</p>
            <motion.h1
              initial={{ y: 24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.45 }}
              className="mt-5 font-display text-[clamp(3rem,8vw,7.6rem)] font-black leading-[0.92] tracking-[-0.065em]"
            >
              Выбирай <span className="font-serif font-medium italic text-[var(--brand-lime)]">сердцем.</span>
            </motion.h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/65 sm:text-lg">
              Классический эспрессо-бар, авторские напитки, собственная выпечка и зерно с нашей обжарки. Нажми «Настроить», чтобы подобрать объём, молоко или помол.
            </p>
          </div>

          <motion.div
            initial={{ rotate: 4, scale: 0.95, opacity: 0 }}
            animate={{ rotate: -2, scale: 1, opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="border border-black/10 bg-[var(--brand-lime)] p-6 text-[var(--brand-forest)] shadow-2xl lg:col-span-4"
          >
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em]">
              <span>Подарок за открытие</span>
              <Tag className="h-4 w-4" />
            </div>
            <p className="mt-4 font-display text-3xl font-black leading-tight">−10% на первый заказ</p>
            <p className="mt-2 text-sm text-black/65">Промокод WAR1K снимаем прямо в корзине — проверь сам.</p>
            <button
              type="button"
              onClick={() => applyPromo('WAR1K')}
              disabled={promoCode === 'WAR1K'}
              className="mt-5 flex min-h-12 w-full cursor-pointer items-center justify-center gap-2 bg-[var(--brand-forest)] px-4 text-xs font-extrabold uppercase tracking-wider text-white transition-transform hover:scale-[1.02] disabled:cursor-default disabled:opacity-75"
            >
              {promoCode === 'WAR1K' ? (
                <>
                  <Check className="h-4 w-4 text-[var(--brand-lime)]" /> Скидка применена
                </>
              ) : (
                'Активировать скидку'
              )}
            </button>
          </motion.div>
        </div>
      </section>

      <div className="sticky top-[76px] z-10 border-b border-black/10 u-bg-brand-cream-95 backdrop-blur-xl">
        <div className="mx-auto max-w-[1500px] px-5 py-4 sm:px-8 lg:px-12">
          <div className="flex flex-col gap-3 xl:flex-row xl:items-center xl:justify-between">
            <div className="flex max-w-full gap-1.5 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {CATEGORIES.map((cat) => {
                const active = category === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`inline-flex min-h-11 shrink-0 cursor-pointer items-center gap-1.5 px-3.5 text-xs font-bold transition-colors duration-200 ${
                      active ? 'bg-[var(--brand-forest)] text-[var(--brand-cream)]' : 'bg-black/[0.04] u-text-brand-forest-70 hover:bg-black/10 hover:text-black'
                    }`}
                  >
                    {cat.id === 'favorites' && <Heart className={`h-3.5 w-3.5 ${active ? 'text-[var(--brand-lime)] fill-current' : ''}`} />}
                    {cat.label}
                    {cat.id === 'favorites' && favorites.length > 0 && (
                      <span className="font-mono text-[10px] opacity-65">{favorites.length}</span>
                    )}
                  </button>
                )
              })}
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative flex-1 sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-black/45" />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Найти вкус: фисташка, юдзу..."
                  aria-label="Поиск по меню"
                  className="min-h-11 w-full border border-black/15 bg-white/45 pl-9 pr-10 text-sm outline-none transition-colors placeholder:text-black/40 focus:border-black"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    className="absolute right-0 top-0 flex h-11 w-11 cursor-pointer items-center justify-center text-black/50 hover:text-black"
                    aria-label="Очистить поиск"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
              <div className="relative">
                <SlidersHorizontal className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-black/50" />
                <select
                  value={sort}
                  onChange={(event) => setSort(event.target.value as typeof sort)}
                  aria-label="Сортировка меню"
                  className="min-h-11 w-full cursor-pointer border border-black/15 bg-white/45 pl-9 pr-6 text-xs font-semibold outline-none focus:border-black"
                >
                  <option value="popular">Сначала хиты</option>
                  <option value="price-asc">Дешевле → дороже</option>
                  <option value="price-desc">Дороже → дешевле</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="py-14 sm:py-20">
        <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
          <div className="mb-8 flex items-center justify-between font-mono text-xs uppercase tracking-wider text-black/50">
            <span>Найдено позиций: {filtered.length}</span>
            {category !== 'all' || query ? (
              <button
                type="button"
                onClick={() => {
                  setCategory('all')
                  setQuery('')
                }}
                className="min-h-11 cursor-pointer underline underline-offset-4 hover:text-black"
              >
                Сбросить фильтры
              </button>
            ) : (
              <span>Объём в рецепте может меняться по вашему вкусу</span>
            )}
          </div>

          {filtered.length > 0 ? (
            <motion.div layout className="menu-grid grid grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              <AnimatePresence mode="popLayout">
                {filtered.map((item, index) => (
                  <MenuCard key={item.id} item={item} index={index} />
                ))}
              </AnimatePresence>
            </motion.div>
          ) : (
            <div className="flex flex-col items-center border border-black/15 py-20 text-center">
              <p className="font-display text-3xl font-bold">
                {category === 'favorites' && favorites.length === 0 ? 'Список избранного пока пуст' : 'Такого вкуса в текущем фильтре не нашли'}
              </p>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-black/60">
                {category === 'favorites' && favorites.length === 0
                  ? 'Нажимай на сердечко в карточке напитка — мы сохраним любимые позиции здесь.'
                  : 'Попробуй другое слово, например «карамель», или вернись ко всему меню.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('all')
                  setQuery('')
                }}
                className="mt-7 min-h-12 cursor-pointer bg-[var(--brand-lime)] px-6 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)]"
              >
                Показать всё меню
              </button>
            </div>
          )}

          <div className="mt-20 flex flex-col items-start justify-between gap-6 bg-[var(--brand-forest)] p-6 text-[var(--brand-cream)] sm:flex-row sm:items-center sm:p-10">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[var(--brand-lime)]">Сомневаешься между двумя?</p>
              <h2 className="mt-2 font-display text-2xl font-bold sm:text-3xl">Доверь выбор нашему кофе-квизу</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setQuizOpen(true)}
                className="inline-flex min-h-[52px] cursor-pointer items-center gap-2 bg-[var(--brand-lime)] px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)]"
              >
                <Sparkles className="h-4 w-4" /> Подобрать напиток
              </button>
              <button
                type="button"
                onClick={() => openBooking()}
                className="min-h-[52px] cursor-pointer border border-white/25 px-5 text-xs font-bold uppercase tracking-wider text-white hover:border-[var(--brand-lime)]"
              >
                Забронировать стол
              </button>
            </div>
          </div>
        </div>
      </section>

      <LocationsSection compact />
    </div>
  )
}
