import { useState } from 'react'
import { ArrowUpRight, Check, Clock, Copy, MapPin, Phone } from 'lucide-react'
import { LOCATIONS, getOpenStatus } from '../data/menu'
import { useCoffee } from '../context/CoffeeContext'
import CoffeeMap from './CoffeeMap'
import { BookingForm } from './BookingModal'

export default function LocationsSection({ compact = false }: { compact?: boolean }) {
  const [selectedId, setSelectedId] = useState('tverskaya')
  const [copied, setCopied] = useState(false)
  const { pushToast } = useCoffee()
  const place = LOCATIONS.find((item) => item.id === selectedId) ?? LOCATIONS[0]
  const status = getOpenStatus(place)
  const routeUrl = `https://yandex.ru/maps/?rtext=~${place.lat},${place.lng}&rtt=auto`

  const copyAddress = async () => {
    try {
      await navigator.clipboard.writeText(`${place.address}, Москва`)
      setCopied(true)
      pushToast('Адрес скопирован', place.address)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      pushToast('Адрес:', place.address)
    }
  }

  return (
    <section id="locations" className="bg-[#151a17] py-20 text-[var(--brand-cream)] sm:py-28">
      <div className="mx-auto max-w-[1500px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-white/15 pb-10 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--brand-lime)]">Две точки на карте · Москва</p>
            <h2 className="mt-4 font-display text-[clamp(2.4rem,6vw,5.8rem)] font-black leading-[0.98] tracking-[-0.05em]">
              Заходи на <span className="font-serif font-medium italic text-[var(--brand-lime)]">кофе.</span>
            </h2>
          </div>
          <p className="max-w-md text-base leading-relaxed text-white/60">
            Две кофейни в центре, один и тот же стандарт зерна, молока и людей. Выбирай ближайшую — столик забронируем сразу.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <CoffeeMap selectedId={selectedId} onSelect={setSelectedId} />
            <div className="mt-4 grid grid-cols-2 gap-3">
              {LOCATIONS.map((item) => {
                const active = item.id === selectedId
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    aria-pressed={active}
                    className={`cursor-pointer border p-4 text-left transition-all duration-200 ${
                      active
                        ? 'border-[var(--brand-lime)] bg-[var(--brand-lime)] text-[var(--brand-forest)]'
                        : 'border-white/15 bg-transparent text-white hover:border-white/40'
                    }`}
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider opacity-65">0{LOCATIONS.indexOf(item) + 1}</span>
                    <span className="mt-1 block font-display text-sm font-bold sm:text-lg">{item.name}</span>
                    <span className="mt-1 block text-xs opacity-70">{item.address}</span>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-white/15 bg-white/[0.03] p-5 sm:p-7">
              <div className="flex items-center justify-between gap-4">
                <span className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${status.isOpen ? 'text-[var(--brand-lime)]' : 'text-[#ffb49e]'}`}>
                  <span className={`h-2 w-2 rounded-full ${status.isOpen ? 'animate-pulse bg-[var(--brand-lime)]' : 'bg-[#ffb49e]'}`} />
                  {status.label}
                </span>
                <Clock className="h-4 w-4 text-white/45" />
              </div>

              <h3 className="mt-5 font-display text-2xl font-bold sm:text-3xl">{place.name}</h3>
              <p className="mt-3 flex items-start gap-2 text-sm text-white/75">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-lime)]" />
                {place.address}
              </p>
              <p className="mt-1.5 pl-6 text-xs text-white/45">м. {place.metro}</p>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-white/60">Ежедневно · {place.hoursLabel}</p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {place.features.map((feature) => (
                  <span key={feature} className="border border-white/[0.12] px-2.5 py-1 text-xs text-white/65">{feature}</span>
                ))}
              </div>

              <div className="mt-6 grid gap-2 sm:grid-cols-2">
                <a
                  href={routeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 bg-[var(--brand-lime)] px-4 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] transition-transform hover:scale-[1.02]"
                >
                  Построить маршрут <ArrowUpRight className="h-4 w-4" />
                </a>
                <button
                  type="button"
                  onClick={copyAddress}
                  className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-2 border border-white/20 px-4 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:border-[var(--brand-lime)] hover:text-[var(--brand-lime)]"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  {copied ? 'Скопировано' : 'Копировать адрес'}
                </button>
              </div>
              <a href={`tel:${place.phone.replace(/[^+\d]/g, '')}`} className="mt-4 inline-flex min-h-11 items-center gap-2 font-mono text-sm text-white/70 hover:text-[var(--brand-lime)]">
                <Phone className="h-4 w-4" /> {place.phone}
              </a>
            </div>

            {!compact && (
              <div className="mt-5 border border-white/15 bg-white/[0.03] p-5 sm:p-7">
                <h3 className="mb-5 font-display text-xl font-bold">Быстрая бронь</h3>
                <BookingForm key={place.id} defaultLocationId={place.id} compact />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
