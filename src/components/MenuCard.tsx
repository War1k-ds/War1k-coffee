import { motion } from 'framer-motion'
import { Heart, Plus, SlidersHorizontal } from 'lucide-react'
import { formatPrice, type MenuItem } from '../data/menu'
import { useCoffee } from '../context/CoffeeContext'

export default function MenuCard({ item, index = 0 }: { item: MenuItem; index?: number }) {
  const { addToCart, favorites, toggleFavorite, setActiveProduct } = useCoffee()
  const isFavorite = favorites.includes(item.id)

  const toneClass =
    item.cardTone === 'lime'
      ? 'bg-[var(--brand-lime)]'
      : item.cardTone === 'cream'
        ? 'bg-[#ebe6da]'
        : item.cardTone === 'forest'
          ? 'bg-[#25352b]'
          : 'bg-[#202a24]'

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96, transition: { duration: 0.16, delay: 0 } }}
      transition={{ duration: 0.32, delay: Math.min(index * 0.035, 0.25), ease: [0.23, 1, 0.32, 1] }}
      className="menu-card group relative flex flex-col border-t u-border-brand-forest-20 pt-3 transition-opacity duration-200"
    >
      <div className={`relative overflow-hidden ${item.cutout ? toneClass : 'bg-[#1b231e]'}`}>
        <button
          type="button"
          onClick={() => setActiveProduct(item)}
          className={`relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[var(--brand-forest)] ${
            item.cutout ? 'aspect-[4/4.5]' : 'aspect-square'
          }`}
          aria-label={`Подробнее и настроить: ${item.name}`}
        >
          {item.cutout && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-3 text-center font-display text-[15vw] font-black leading-none tracking-tighter text-[var(--brand-forest)]/[0.07] md:text-6xl"
            >
              WAR1K
            </span>
          )}
          <img
            src={item.image}
            alt={item.name}
            width={1024}
            height={item.cutout ? 1536 : 1024}
            loading="lazy"
            className={`h-full w-full transition-transform duration-500 ease-out group-hover:scale-105 ${
              item.cutout ? 'object-contain p-5 drop-shadow-[0_24px_26px_rgba(12,20,15,0.28)] sm:p-8' : 'object-cover'
            } ${item.imageClass ?? ''}`}
          />
        </button>

        <div className="pointer-events-none absolute left-3 top-3 flex flex-wrap gap-2">
          {item.badge && (
            <span
              className={`px-2.5 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider ${
                item.badge === 'Фирменный' || item.badge === 'Новинка'
                  ? 'bg-[var(--brand-lime)] text-[var(--brand-forest)]'
                  : 'bg-[var(--brand-cream)] text-[var(--brand-forest)]'
              }`}
            >
              {item.badge}
            </span>
          )}
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(item.id)}
          aria-label={isFavorite ? `Убрать ${item.shortName} из избранного` : `Добавить ${item.shortName} в избранное`}
          aria-pressed={isFavorite}
          className={`absolute right-2.5 top-2.5 flex h-11 w-11 cursor-pointer items-center justify-center transition-transform duration-200 hover:scale-105 active:scale-90 ${
            isFavorite
              ? 'bg-[var(--brand-lime)] text-[var(--brand-forest)]'
              : 'u-bg-brand-forest-80 text-[var(--brand-cream)] backdrop-blur-sm hover:text-[var(--brand-lime)]'
          }`}
        >
          <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
        </button>
      </div>

      <div className="flex flex-1 flex-col pt-4">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-bold leading-tight tracking-tight text-[var(--brand-forest)] sm:text-xl">
              <button
                type="button"
                onClick={() => setActiveProduct(item)}
                className="cursor-pointer text-left transition-colors hover:text-[#4c651c] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--brand-forest)]"
              >
                {item.name}
              </button>
            </h3>
            <p className="mt-1.5 font-mono text-[11px] uppercase tracking-wider u-text-brand-forest-55">
              {item.volume} {item.calories ? `· ${item.calories} ккал` : ''}
            </p>
          </div>
          <p className="shrink-0 font-display text-lg font-extrabold tabular-nums text-[var(--brand-forest)]">
            {formatPrice(item.price)}
          </p>
        </div>

        <p className="mt-3 line-clamp-2 text-sm leading-relaxed u-text-brand-forest-72">{item.description}</p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {item.notes.slice(0, 3).map((note) => (
            <span key={note} className="border u-border-brand-forest-15 px-2 py-1 text-[11px] u-text-brand-forest-70">
              {note}
            </span>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-[1fr_auto] gap-2 border-t u-border-brand-forest-10 pt-3">
          <button
            type="button"
            onClick={() => setActiveProduct(item)}
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 border u-border-brand-forest-20 px-3 text-xs font-bold uppercase tracking-wider text-[var(--brand-forest)] transition-colors duration-200 hover:bg-[var(--brand-forest)] hover:text-[var(--brand-cream)] active:scale-[0.98]"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Настроить
          </button>
          <button
            type="button"
            onClick={() => addToCart(item)}
            aria-label={`Быстро добавить ${item.shortName} в корзину за ${item.price} рублей`}
            className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-1 bg-[var(--brand-forest)] px-3.5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-cream)] transition-colors duration-200 hover:bg-[var(--brand-lime)] hover:text-[var(--brand-forest)] active:scale-95"
          >
            <Plus className="h-4 w-4" />
            <span className="hidden sm:inline">В корзину</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}
