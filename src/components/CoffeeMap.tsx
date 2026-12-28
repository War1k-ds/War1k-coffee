import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { LOCATIONS } from '../data/menu'

export default function CoffeeMap({ selectedId, onSelect }: { selectedId: string; onSelect: (id: string) => void }) {
  const selected = LOCATIONS.find((place) => place.id === selectedId) ?? LOCATIONS[0]

  return (
    <div className="relative aspect-[4/4.4] w-full overflow-hidden bg-[#19221c] sm:aspect-[16/11] lg:aspect-auto lg:min-h-[540px]">
      <svg viewBox="0 0 800 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <pattern id="war1k-grid" width="48" height="48" patternUnits="userSpaceOnUse">
            <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#f9f1e4" strokeOpacity="0.045" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="800" height="600" fill="url(#war1k-grid)" />
        {/* Yauza and Moscow river stylized paths */}
        <path d="M -30 460 C 120 390, 220 540, 380 480 S 620 390, 840 445" fill="none" stroke="#355247" strokeWidth="26" opacity="0.7" />
        <path d="M 120 0 C 150 150, 110 230, 190 340" fill="none" stroke="#355247" strokeWidth="13" opacity="0.45" />
        {/* Garden Ring */}
        <ellipse cx="450" cy="255" rx="240" ry="178" fill="none" stroke="#f9f1e4" strokeOpacity="0.16" strokeWidth="7" transform="rotate(-12 450 255)" />
        <ellipse cx="450" cy="255" rx="150" ry="112" fill="none" stroke="#f9f1e4" strokeOpacity="0.13" strokeWidth="4" transform="rotate(-12 450 255)" />
        {/* Arbat / Tverskaya / major avenues */}
        <path d="M 410 245 L 505 0" stroke="#f9f1e4" strokeOpacity="0.24" strokeWidth="5" />
        <path d="M 410 245 L 760 410" stroke="#f9f1e4" strokeOpacity="0.18" strokeWidth="4" />
        <path d="M 410 245 L 110 175" stroke="#f9f1e4" strokeOpacity="0.2" strokeWidth="4" />
        <path d="M 410 245 L 250 560" stroke="#f9f1e4" strokeOpacity="0.16" strokeWidth="4" />
        <path d="M 80 90 L 720 520" stroke="#f9f1e4" strokeOpacity="0.08" strokeWidth="2" />
        <path d="M 650 50 L 140 520" stroke="#f9f1e4" strokeOpacity="0.08" strokeWidth="2" />

        {/* Animated walking route to selected pin */}
        <motion.path
          key={selected.id}
          d={`M 410 275 Q ${(410 + selected.mapX * 8) / 2 + 40} ${(275 + selected.mapY * 6) / 2 - 60}, ${selected.mapX * 8} ${selected.mapY * 6}`}
          fill="none"
          stroke="#d2fd78"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="8 10"
          initial={{ opacity: 0.2 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35 }}
        />

        <circle cx="410" cy="275" r="7" fill="#f9f1e4" />
        <text x="424" y="279" fill="#f9f1e4" fillOpacity="0.6" fontSize="12" fontFamily="monospace">Кремль</text>
        <text x="488" y="88" fill="#f9f1e4" fillOpacity="0.32" fontSize="11" fontFamily="monospace" transform="rotate(-72 488 88)">Тверская ул.</text>
        <text x="80" y="392" fill="#f9f1e4" fillOpacity="0.25" fontSize="11" fontFamily="monospace">Садовое кольцо</text>
        <text x="520" y="505" fill="#d2fd78" fillOpacity="0.5" fontSize="11" fontFamily="monospace">Москва-река</text>
      </svg>

      {LOCATIONS.map((place) => {
        const active = place.id === selected.id
        return (
          <button
            key={place.id}
            type="button"
            onClick={() => onSelect(place.id)}
            style={{ left: `${place.mapX}%`, top: `${place.mapY}%` }}
            aria-pressed={active}
            className={`group absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-[var(--brand-lime)] ${
              active ? 'z-10' : 'z-0'
            }`}
          >
            {active && (
              <motion.span
                className="absolute left-5 top-5 h-12 w-12 -translate-x-1/2 -translate-y-1/2 rounded-full u-bg-brand-lime-30"
                animate={{ scale: [1, 2.2], opacity: [0.65, 0] }}
                transition={{ repeat: Infinity, duration: 2.2, ease: 'easeOut' }}
              />
            )}
            <span
              className={`relative flex h-12 w-12 items-center justify-center rounded-full transition-transform duration-200 group-hover:scale-110 ${
                active ? 'scale-110 bg-[var(--brand-lime)] text-[var(--brand-forest)] shadow-xl' : 'bg-[var(--brand-cream)] text-[var(--brand-forest)]'
              }`}
            >
              <MapPin className="h-5 w-5" />
            </span>
            <span
              className={`mt-2 block whitespace-nowrap px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-wider shadow-lg ${
                active ? 'bg-[var(--brand-lime)] text-[var(--brand-forest)]' : 'bg-[#151a17] text-[var(--brand-cream)]'
              }`}
            >
              {place.name.replace('WAR1K ', '')}
            </span>
          </button>
        )
      })}

      <div className="pointer-events-none absolute bottom-4 left-4 right-4 flex items-end justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">
        <span>Схема центра Москвы</span>
        <span>55.75° N · 37.61° E</span>
      </div>
    </div>
  )
}
