import { useEffect, useState, type FormEvent } from 'react'
import { Check, Users } from 'lucide-react'
import { LOCATIONS, todayISO } from '../data/menu'
import { useCoffee, type BookingRecord } from '../context/CoffeeContext'
import { Modal } from './Primitives'

const TIMES = ['09:00', '10:30', '12:00', '13:30', '15:00', '16:30', '18:00', '19:30', '21:00']

export function BookingForm({
  defaultLocationId = 'tverskaya',
  compact = false,
  onDone,
}: {
  defaultLocationId?: string
  compact?: boolean
  onDone?: () => void
}) {
  const { saveBooking } = useCoffee()
  const [locationId, setLocationId] = useState(defaultLocationId)
  const [date, setDate] = useState(todayISO())
  const [time, setTime] = useState('18:00')
  const [guests, setGuests] = useState(2)
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [comment, setComment] = useState('')
  const [errors, setErrors] = useState<{ name?: string; phone?: string; date?: string }>({})
  const [record, setRecord] = useState<BookingRecord | null>(null)

  useEffect(() => {
    setLocationId(defaultLocationId)
  }, [defaultLocationId])

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const next: typeof errors = {}
    if (name.trim().length < 2) next.name = 'Напишите, как к вам обращаться'
    if (phone.replace(/\D/g, '').length < 10) next.phone = 'Проверьте номер телефона'
    if (!date || date < todayISO()) next.date = 'Выберите сегодняшний или будущий день'
    setErrors(next)
    if (Object.keys(next).length > 0) return
    const saved = saveBooking({ locationId, date, time, guests, name: name.trim(), phone, comment })
    setRecord(saved)
  }

  if (record) {
    const place = LOCATIONS.find((item) => item.id === record.locationId) ?? LOCATIONS[0]
    return (
      <div className={compact ? 'p-1 text-[var(--brand-cream)]' : 'bg-[var(--brand-cream)] p-6 text-[var(--brand-forest)] sm:p-10'}>
        <div className={`flex h-14 w-14 items-center justify-center rounded-full ${compact ? 'bg-[var(--brand-lime)] text-[var(--brand-forest)]' : 'bg-[var(--brand-lime)] text-[var(--brand-forest)]'}`}>
          <Check className="h-7 w-7" />
        </div>
        <h3 className={`mt-5 font-display text-2xl font-bold ${compact ? 'text-[var(--brand-lime)]' : ''}`}>Столик держим для тебя, {record.name}!</h3>
        <p className={`mt-3 max-w-md text-sm leading-relaxed ${compact ? 'text-white/70' : 'text-black/65'}`}>
          Бронь {record.code} подтверждена. Ждём в кофейне — если планы изменятся, просто позвони нам заранее.
        </p>
        <div className={`mt-6 border p-4 text-sm ${compact ? 'border-white/15 bg-white/5' : 'border-black/15 bg-white/40'}`}>
          <p className="font-semibold">{place.name} · {place.address}</p>
          <p className={`mt-2 font-mono text-xs ${compact ? 'text-white/60' : 'text-black/60'}`}>
            {record.date.split('-').reverse().join('.')} в {record.time} · гостей: {record.guests}
          </p>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => setRecord(null)}
            className={`min-h-11 cursor-pointer border px-4 text-xs font-bold uppercase tracking-wider ${
              compact ? 'border-white/25 text-white hover:border-[var(--brand-lime)]' : 'border-black/20 text-black hover:bg-black/5'
            }`}
          >
            Изменить бронь
          </button>
          {onDone && (
            <button
              type="button"
              onClick={onDone}
              className="min-h-11 cursor-pointer bg-[var(--brand-lime)] px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)]"
            >
              Готово
            </button>
          )}
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} noValidate className={compact ? 'space-y-4' : 'space-y-5 bg-[var(--brand-cream)] p-5 text-[var(--brand-forest)] sm:p-7'}>
      <div className={compact ? '' : ''}>
        <label htmlFor={compact ? 'inline-loc' : 'modal-loc'} className={`mb-2 block font-mono text-[10px] uppercase tracking-wider ${compact ? 'text-white/60' : 'text-black/60'}`}>
          Кофейня
        </label>
        <select
          id={compact ? 'inline-loc' : 'modal-loc'}
          value={locationId}
          onChange={(event) => setLocationId(event.target.value)}
          className={`min-h-12 w-full border px-3 text-sm outline-none focus:border-[var(--brand-lime)] ${
            compact ? 'border-white/20 bg-[var(--brand-forest)] text-white' : 'border-black/20 bg-transparent text-black'
          }`}
        >
          {LOCATIONS.map((place) => (
            <option key={place.id} value={place.id}>{place.name}</option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor={compact ? 'inline-date' : 'modal-date'} className={`mb-2 block font-mono text-[10px] uppercase tracking-wider ${compact ? 'text-white/60' : 'text-black/60'}`}>
            Дата
          </label>
          <input
            id={compact ? 'inline-date' : 'modal-date'}
            type="date"
            min={todayISO()}
            value={date}
            onChange={(event) => setDate(event.target.value)}
            aria-invalid={Boolean(errors.date)}
            className={`min-h-12 w-full border px-2.5 text-sm outline-none focus:border-[var(--brand-lime)] ${compact ? 'border-white/20 bg-transparent text-white [color-scheme:dark]' : 'border-black/20 text-black'}`}
          />
          {errors.date && <p role="alert" className="mt-1 text-xs text-[#ff9d8a]">{errors.date}</p>}
        </div>
        <div>
          <label htmlFor={compact ? 'inline-guests' : 'modal-guests'} className={`mb-2 block font-mono text-[10px] uppercase tracking-wider ${compact ? 'text-white/60' : 'text-black/60'}`}>
            Гостей
          </label>
          <div className={`flex min-h-12 items-center border ${compact ? 'border-white/20' : 'border-black/20'}`}>
            <Users className={`ml-3 h-4 w-4 ${compact ? 'text-white/50' : 'text-black/45'}`} />
            <select
              id={compact ? 'inline-guests' : 'modal-guests'}
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
              className={`min-h-11 w-full bg-transparent px-2 text-sm outline-none ${compact ? 'bg-[var(--brand-forest)] text-white' : 'text-black'}`}
            >
              {[1, 2, 3, 4, 5, 6, 8].map((count) => (
                <option key={count} value={count}>{count}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div>
        <p className={`mb-2 font-mono text-[10px] uppercase tracking-wider ${compact ? 'text-white/60' : 'text-black/60'}`}>Время</p>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
          {TIMES.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => setTime(slot)}
              aria-pressed={time === slot}
              className={`min-h-11 cursor-pointer border font-mono text-xs transition-colors ${
                time === slot
                  ? 'border-[var(--brand-lime)] bg-[var(--brand-lime)] font-bold text-[var(--brand-forest)]'
                  : compact
                    ? 'border-white/15 text-white/80 hover:border-white/40'
                    : 'border-black/20 text-black hover:border-black/50'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div>
          <label htmlFor={compact ? 'inline-name' : 'modal-name'} className={`mb-1.5 block text-xs font-semibold ${compact ? 'text-white/80' : ''}`}>Имя</label>
          <input
            id={compact ? 'inline-name' : 'modal-name'}
            value={name}
            onChange={(event) => {
              setName(event.target.value)
              setErrors((prev) => ({ ...prev, name: undefined }))
            }}
            placeholder="Как к вам обращаться"
            aria-invalid={Boolean(errors.name)}
            className={`min-h-12 w-full border px-3 text-sm outline-none focus:border-[var(--brand-lime)] ${compact ? 'border-white/20 bg-transparent text-white placeholder:text-white/35' : 'border-black/20 text-black placeholder:text-black/35'}`}
          />
          {errors.name && <p role="alert" className="mt-1 text-xs text-[#ff9d8a]">{errors.name}</p>}
        </div>
        <div>
          <label htmlFor={compact ? 'inline-phone' : 'modal-phone'} className={`mb-1.5 block text-xs font-semibold ${compact ? 'text-white/80' : ''}`}>Телефон</label>
          <input
            id={compact ? 'inline-phone' : 'modal-phone'}
            type="tel"
            value={phone}
            onChange={(event) => {
              setPhone(event.target.value)
              setErrors((prev) => ({ ...prev, phone: undefined }))
            }}
            placeholder="+7 999 000-00-00"
            aria-invalid={Boolean(errors.phone)}
            className={`min-h-12 w-full border px-3 text-sm outline-none focus:border-[var(--brand-lime)] ${compact ? 'border-white/20 bg-transparent text-white placeholder:text-white/35' : 'border-black/20 text-black placeholder:text-black/35'}`}
          />
          {errors.phone && <p role="alert" className="mt-1 text-xs text-[#ff9d8a]">{errors.phone}</p>}
        </div>
      </div>

      {!compact && (
        <div>
          <label htmlFor="booking-comment" className="mb-1.5 block text-xs font-semibold">Пожелания · необязательно</label>
          <input
            id="booking-comment"
            value={comment}
            onChange={(event) => setComment(event.target.value)}
            placeholder="Столик у окна, детский стул, повод..."
            className="min-h-12 w-full border border-black/20 bg-transparent px-3 text-sm outline-none focus:border-black"
          />
        </div>
      )}

      <button
        type="submit"
        className="min-h-[52px] w-full cursor-pointer bg-[var(--brand-lime)] px-6 text-xs font-extrabold uppercase tracking-widest text-[var(--brand-forest)] transition-transform duration-200 hover:scale-[1.01] active:scale-[0.99]"
      >
        Забронировать столик
      </button>
      <p className={`text-center text-[11px] ${compact ? 'text-white/40' : 'text-black/45'}`}>Бесплатно · держим бронь 15 минут · отмена в любой момент</p>
    </form>
  )
}

export default function BookingModal() {
  const { bookingOpen, setBookingOpen, bookingLocationId } = useCoffee()
  return (
    <Modal
      open={bookingOpen}
      onClose={() => setBookingOpen(false)}
      title="Забронировать столик"
      subtitle="Прижмём лучший стол и встретим свежим кофе"
    >
      <BookingForm defaultLocationId={bookingLocationId} onDone={() => setBookingOpen(false)} />
    </Modal>
  )
}
