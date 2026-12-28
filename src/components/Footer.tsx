import { useState, type FormEvent } from 'react'
import { ArrowUp, ArrowUpRight, Check, Send } from 'lucide-react'
import { LOCATIONS } from '../data/menu'
import { useTransitionNav } from '../context/TransitionContext'
import { useCoffee } from '../context/CoffeeContext'
import { BrandLogo } from './Primitives'

export default function Footer() {
  const { go, scrollToId } = useTransitionNav()
  const { pushToast } = useCoffee()
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [error, setError] = useState('')

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (!/^\S+@\S+\.\S+$/.test(email.trim())) {
      setError('Введите корректный e-mail, например name@mail.ru')
      return
    }
    try {
      localStorage.setItem('war1k-club-email', email.trim())
    } catch {
      // Subscription still confirms in session.
    }
    setError('')
    setSubscribed(true)
    pushToast('Ты в клубе WAR1K', 'Первым расскажем о новых лотах и секретных скидках')
  }

  return (
    <footer className="relative overflow-hidden bg-[#111612] text-[var(--brand-cream)]">
      <div className="mx-auto max-w-[1600px] px-5 pb-10 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid gap-12 border-b border-white/10 pb-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-[var(--brand-lime)]">Клуб WAR1K · без спама</p>
            <h2 className="mt-4 max-w-xl font-display text-3xl font-black leading-[1.05] tracking-[-0.04em] sm:text-5xl">
              Новые лоты и лайфхаки — <span className="font-serif italic font-medium text-[var(--brand-lime)]">первыми.</span>
            </h2>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/60 sm:text-base">
              Пишем раз в две недели: что приехало из обжарки, куда варим новые сезонные и кто приходит в гости.
            </p>
          </div>
          <div className="flex flex-col justify-end lg:col-span-6">
            {subscribed ? (
              <div className="flex items-start gap-4 border u-border-brand-lime-40 u-bg-brand-lime-10 p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center bg-[var(--brand-lime)] text-[var(--brand-forest)]">
                  <Check className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-semibold text-[var(--brand-lime)]">Готово — адрес в списке клуба</p>
                  <p className="mt-1 text-sm text-white/65">Письма будут приходить на {email}. Только важное — раз в две недели.</p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubscribed(false)
                      setEmail('')
                    }}
                    className="mt-3 min-h-11 cursor-pointer text-left text-xs underline underline-offset-4 hover:text-[var(--brand-lime)]"
                  >
                    Указать другой e-mail
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={submit} noValidate>
                <label htmlFor="footer-email" className="block text-xs font-semibold uppercase tracking-wider text-white/70">
                  Твой e-mail
                </label>
                <div className="mt-3 flex flex-col gap-3 sm:flex-row">
                  <input
                    id="footer-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value)
                      if (error) setError('')
                    }}
                    placeholder="you@example.ru"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? 'footer-email-error' : undefined}
                    className="min-h-14 flex-1 border-b border-white/30 bg-transparent px-1 text-base text-[var(--brand-cream)] outline-none transition-colors placeholder:text-white/30 focus:border-[var(--brand-lime)]"
                  />
                  <button
                    type="submit"
                    className="inline-flex min-h-14 shrink-0 cursor-pointer items-center justify-center gap-2 bg-[var(--brand-lime)] px-7 text-xs font-extrabold uppercase tracking-widest text-[var(--brand-forest)] transition-transform duration-200 hover:scale-[1.02] active:scale-95"
                  >
                    Вступить
                    <Send className="h-4 w-4" />
                  </button>
                </div>
                {error && (
                  <p id="footer-email-error" role="alert" className="mt-3 text-sm text-[#ff9d8a]">
                    {error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>

        <div className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <BrandLogo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-white/55">
              Спешелти-кофейня и микрообжарка Руслана Шарпана. Открылись в Москве в декабре 2026-го.
            </p>
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Навигация</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <button type="button" onClick={() => go('/')} className="min-h-8 cursor-pointer hover:text-[var(--brand-lime)]">Главная</button>
              </li>
              <li>
                <button type="button" onClick={() => go('/menu')} className="min-h-8 cursor-pointer hover:text-[var(--brand-lime)]">Меню и заказ</button>
              </li>
              <li>
                <button type="button" onClick={() => go('/about')} className="min-h-8 cursor-pointer hover:text-[var(--brand-lime)]">История бренда</button>
              </li>
              <li>
                <button type="button" onClick={() => go('/contacts')} className="min-h-8 cursor-pointer hover:text-[var(--brand-lime)]">Адреса и бронирование</button>
              </li>
            </ul>
          </div>
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Наши кофейни</h3>
            <div className="mt-4 space-y-4 text-sm">
              {LOCATIONS.map((place) => (
                <div key={place.id}>
                  <p className="font-semibold">{place.address}</p>
                  <a href={`tel:${place.phone.replace(/[^+\d]/g, '')}`} className="mt-1 inline-block text-white/60 hover:text-[var(--brand-lime)]">
                    {place.phone} · {place.hoursLabel}
                  </a>
                </div>
              ))}
            </div>
          </div>
          <div className="lg:col-span-2">
            <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-white/45">Связь</h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="mailto:hello@war1k.coffee" className="inline-flex min-h-8 items-center gap-1 hover:text-[var(--brand-lime)]">
                  E-mail <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/share/url?url=https%3A%2F%2Fwar1k.coffee&text=Кофейня%20WAR1K"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-8 items-center gap-1 hover:text-[var(--brand-lime)]"
                >
                  Telegram <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://vk.com/share.php?url=https%3A%2F%2Fwar1k.coffee"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-8 items-center gap-1 hover:text-[var(--brand-lime)]"
                >
                  VK <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <button type="button" onClick={() => scrollToId('top')} className="inline-flex min-h-8 cursor-pointer items-center gap-2 hover:text-[var(--brand-lime)]">
                  Наверх <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="select-none overflow-hidden border-t border-white/10 pt-8" aria-hidden="true">
          <div className="font-display text-[20.5vw] font-black leading-[0.78] tracking-[-0.085em] text-[var(--brand-cream)]">WAR1K</div>
        </div>
        <div className="mt-8 flex flex-col justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-white/40 sm:flex-row">
          <span>© 2026 WAR1K COFFEE · RUSLAN SHARPAN / WAR1K</span>
          <span>Острый характер. Честный кофе.</span>
        </div>
      </div>
    </footer>
  )
}
