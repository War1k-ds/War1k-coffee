import { useEffect, useMemo, useState } from 'react'
import { Check, Flame, Minus, Plus, ShoppingBag } from 'lucide-react'
import { formatPrice, type MenuItem } from '../data/menu'
import { useCoffee } from '../context/CoffeeContext'
import { Modal } from './Primitives'

interface OptionItem {
  id: string
  label: string
  delta: number
}

function OptionGroup({
  label,
  options,
  value,
  onChange,
}: {
  label: string
  options: OptionItem[]
  value: string
  onChange: (id: string) => void
}) {
  return (
    <fieldset>
      <legend className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] u-text-brand-forest-60">{label}</legend>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {options.map((option) => {
          const active = value === option.id
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              aria-pressed={active}
              className={`min-h-12 cursor-pointer border px-3 py-2 text-left text-xs font-semibold transition-all duration-150 active:scale-[0.98] ${
                active
                  ? 'border-[var(--brand-forest)] bg-[var(--brand-forest)] text-[var(--brand-cream)]'
                  : 'u-border-brand-forest-20 bg-transparent text-[var(--brand-forest)] hover:border-[var(--brand-forest)]'
              }`}
            >
              <span className="block">{option.label}</span>
              {option.delta !== 0 && (
                <span className={`mt-0.5 block font-mono text-[10px] ${active ? 'text-[var(--brand-lime)]' : 'opacity-60'}`}>
                  {option.delta > 0 ? `+${option.delta}` : option.delta} ₽
                </span>
              )}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

export default function ProductModal() {
  const { activeProduct, setActiveProduct, addToCart, setCartOpen } = useCoffee()
  const item: MenuItem | null = activeProduct

  const [size, setSize] = useState('m')
  const [milk, setMilk] = useState('classic')
  const [extra, setExtra] = useState<string[]>([])
  const [grind, setGrind] = useState('whole')
  const [weight, setWeight] = useState('250')
  const [warmed, setWarmed] = useState(true)
  const [qty, setQty] = useState(1)

  useEffect(() => {
    setSize('m')
    setMilk('classic')
    setExtra([])
    setGrind('whole')
    setWeight('250')
    setWarmed(true)
    setQty(1)
  }, [item?.id])

  const isBeans = item?.categories.includes('beans') ?? false
  const isFood = item?.categories.includes('food') ?? false
  const noMilkDrinks = ['esp-tonic', 'cold-brew', 'cherry-spritz']
  const isMilkDrink = item ? !noMilkDrinks.includes(item.id) : false

  const sizeOptions: OptionItem[] = [
    { id: 's', label: 'Небольшой', delta: -30 },
    { id: 'm', label: 'Стандартный', delta: 0 },
    { id: 'l', label: 'Большой', delta: 80 },
  ]

  const milkOptions: OptionItem[] = [
    { id: 'classic', label: 'Классическое 3.2%', delta: 0 },
    { id: 'oat', label: 'Овсяное', delta: 80 },
    { id: 'almond', label: 'Миндальное', delta: 80 },
    { id: 'coconut', label: 'Кокосовое', delta: 90 },
  ]

  const iceOptions: OptionItem[] = [
    { id: 'classic', label: 'Стандартный лёд', delta: 0 },
    { id: 'less', label: 'Меньше льда', delta: 0 },
    { id: 'none', label: 'Без льда', delta: 0 },
  ]

  const extraOptions: OptionItem[] = item?.containsCoffee
    ? [
        { id: 'shot', label: 'Доп. эспрессо', delta: 90 },
        { id: 'syrup', label: 'Сироп на выбор', delta: 60 },
        { id: 'decaf', label: 'Без кофеина', delta: 50 },
      ]
    : [
        { id: 'syrup', label: 'Сироп на выбор', delta: 60 },
        { id: 'foam', label: 'Сливочная пенка', delta: 70 },
      ]

  const unitPrice = useMemo(() => {
    if (!item) return 0
    if (isBeans) {
      const factor = weight === '1000' ? 3.4 : weight === '500' ? 1.85 : 1
      return Math.round((item.price * factor) / 10) * 10
    }
    let sum = item.price
    if (!isFood) {
      sum += sizeOptions.find((o) => o.id === size)?.delta ?? 0
      sum += (isMilkDrink ? milkOptions : iceOptions).find((o) => o.id === milk)?.delta ?? 0
      extra.forEach((id) => {
        sum += (item.containsCoffee ? extraOptions : extraOptions).find((o) => o.id === id)?.delta ?? 0
      })
    }
    return Math.max(50, sum)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, size, milk, extra, weight, isBeans, isFood, isMilkDrink])

  const optionsLabel = useMemo(() => {
    if (!item) return ''
    if (isBeans) {
      const weightLabel = weight === '1000' ? '1 кг' : `${weight} г`
      const grindLabel =
        { whole: 'в зернах', espresso: 'для эспрессо', filter: 'для фильтра', french: 'для френч-пресса' }[grind] ?? grind
      return `${weightLabel} · ${grindLabel}`
    }
    if (isFood) return warmed ? 'Подогреть при подаче' : 'Как есть, без подогрева'
    const parts = [sizeOptions.find((o) => o.id === size)?.label ?? '']
    parts.push((isMilkDrink ? milkOptions : iceOptions).find((o) => o.id === milk)?.label ?? '')
    extra.forEach((id) => {
      const found = extraOptions.find((o) => o.id === id)
      if (found) parts.push(found.label)
    })
    return parts.filter(Boolean).join(' · ')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [item, size, milk, extra, weight, grind, warmed, isBeans, isFood, isMilkDrink])

  const toggleExtra = (id: string) => setExtra((prev) => (prev.includes(id) ? prev.filter((value) => value !== id) : [...prev, id]))

  const handleAdd = (openCartAfter: boolean) => {
    if (!item) return
    addToCart(item, qty, unitPrice, optionsLabel)
    setActiveProduct(null)
    if (openCartAfter) window.setTimeout(() => setCartOpen(true), 220)
  }

  return (
    <Modal
      open={Boolean(item)}
      onClose={() => setActiveProduct(null)}
      title={item?.name}
      subtitle={item ? `${item.volume} · вкусовой профиль и персонализация` : undefined}
      wide
    >
      {item && (
        <div className="grid lg:grid-cols-12">
          <div
            className={`relative flex min-h-[280px] items-center justify-center overflow-hidden lg:col-span-5 lg:min-h-full ${
              item.cutout
                ? item.cardTone === 'lime'
                  ? 'bg-[var(--brand-lime)]'
                  : 'bg-[#223129]'
                : 'bg-[#1b231e]'
            }`}
          >
            <img
              src={item.image}
              alt={item.name}
              className={`max-h-[540px] w-full ${item.cutout ? 'max-h-[380px] object-contain p-8 drop-shadow-2xl lg:max-h-[520px]' : 'h-full object-cover'}`}
            />
            {item.badge && (
              <span className="absolute left-4 top-4 bg-[var(--brand-lime)] px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider text-[var(--brand-forest)]">
                {item.badge}
              </span>
            )}
          </div>

          <div className="space-y-6 p-5 sm:p-7 lg:col-span-7">
            <div>
              <div className="flex flex-wrap gap-2">
                {item.notes.map((note) => (
                  <span key={note} className="border u-border-brand-forest-20 px-2.5 py-1 text-xs u-text-brand-forest-75">
                    {note}
                  </span>
                ))}
              </div>
              <p className="mt-4 text-base leading-relaxed u-text-brand-forest-80">{item.description}</p>
              {item.roast && (
                <div className="mt-4 flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider u-text-brand-forest-60">
                  <Flame className="h-3.5 w-3.5" />
                  Обжарка
                  <span className="flex gap-1">
                    {[1, 2, 3, 4, 5].map((step) => (
                      <span
                        key={step}
                        className={`h-2 w-5 ${step <= (item.roast ?? 0) ? 'bg-[var(--brand-forest)]' : 'u-bg-brand-forest-15'}`}
                      />
                    ))}
                  </span>
                </div>
              )}
            </div>

            {isBeans ? (
              <>
                <OptionGroup
                  label="Фасовка"
                  value={weight}
                  onChange={setWeight}
                  options={[
                    { id: '250', label: '250 г', delta: 0 },
                    { id: '500', label: '500 г', delta: Math.round(item.price * 0.85) },
                    { id: '1000', label: '1 кг', delta: Math.round(item.price * 2.4) },
                  ]}
                />
                <OptionGroup
                  label="Помол"
                  value={grind}
                  onChange={setGrind}
                  options={[
                    { id: 'whole', label: 'В зернах', delta: 0 },
                    { id: 'espresso', label: 'Под эспрессо', delta: 0 },
                    { id: 'filter', label: 'Под фильтр', delta: 0 },
                    { id: 'french', label: 'Френч-пресс', delta: 0 },
                  ]}
                />
              </>
            ) : isFood ? (
              <div>
                <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] u-text-brand-forest-60">Подача</p>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { value: true, label: 'Подогреть тёплым' },
                    { value: false, label: 'Подать охлаждённым' },
                  ].map((option) => (
                    <button
                      key={String(option.value)}
                      type="button"
                      onClick={() => setWarmed(option.value)}
                      aria-pressed={warmed === option.value}
                      className={`flex min-h-12 cursor-pointer items-center justify-between border px-3 text-xs font-semibold ${
                        warmed === option.value ? 'border-[var(--brand-forest)] bg-[var(--brand-forest)] text-white' : 'border-black/20'
                      }`}
                    >
                      {option.label}
                      {warmed === option.value && <Check className="h-3.5 w-3.5 text-[var(--brand-lime)]" />}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <OptionGroup label="Объём / крепость" options={sizeOptions} value={size} onChange={setSize} />
                <OptionGroup
                  label={isMilkDrink ? 'Молоко' : 'Лёд'}
                  options={isMilkDrink ? milkOptions : iceOptions}
                  value={milk}
                  onChange={setMilk}
                />
                <div>
                  <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] u-text-brand-forest-60">Добавки · можно несколько</p>
                  <div className="flex flex-wrap gap-2">
                    {extraOptions.map((option) => {
                      const active = extra.includes(option.id)
                      return (
                        <button
                          key={option.id}
                          type="button"
                          onClick={() => toggleExtra(option.id)}
                          aria-pressed={active}
                          className={`inline-flex min-h-11 cursor-pointer items-center gap-2 border px-3 text-xs font-semibold transition-colors ${
                            active
                              ? 'border-[var(--brand-forest)] bg-[var(--brand-lime)] text-[var(--brand-forest)]'
                              : 'u-border-brand-forest-20 hover:border-[var(--brand-forest)]'
                          }`}
                        >
                          {active && <Check className="h-3.5 w-3.5" />}
                          {option.label} <span className="font-mono text-[10px] opacity-65">+{option.delta} ₽</span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </>
            )}

            <div className="flex flex-col gap-3 border-t u-border-brand-forest-15 pt-5 sm:flex-row sm:items-center">
              <div className="inline-flex h-14 items-center justify-between border u-border-brand-forest-25 sm:w-36">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  disabled={qty <= 1}
                  className="flex h-full w-12 cursor-pointer items-center justify-center disabled:cursor-not-allowed disabled:opacity-30 hover:bg-black/5"
                  aria-label="Уменьшить количество"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="font-mono text-base font-semibold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(20, q + 1))}
                  className="flex h-full w-12 cursor-pointer items-center justify-center hover:bg-black/5"
                  aria-label="Увеличить количество"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => handleAdd(false)}
                className="flex min-h-14 flex-1 cursor-pointer items-center justify-between bg-[var(--brand-lime)] px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform duration-200 hover:scale-[1.01] active:scale-[0.98]"
              >
                <span className="inline-flex items-center gap-2">
                  <ShoppingBag className="h-4 w-4" /> Добавить
                </span>
                <span className="font-mono text-base tabular-nums">{formatPrice(unitPrice * qty)}</span>
              </button>
              <button
                type="button"
                onClick={() => handleAdd(true)}
                className="min-h-14 cursor-pointer border border-[var(--brand-forest)] px-4 text-xs font-bold uppercase tracking-wider text-[var(--brand-forest)] transition-colors hover:bg-[var(--brand-forest)] hover:text-[var(--brand-cream)] active:scale-[0.98]"
              >
                В корзину →
              </button>
            </div>
          </div>
        </div>
      )}
    </Modal>
  )
}
