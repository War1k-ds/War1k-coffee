import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Sparkles } from 'lucide-react'
import { MENU_ITEMS } from '../data/menu'
import { useCoffee } from '../context/CoffeeContext'
import { Modal } from './Primitives'

const QUESTIONS = [
  {
    title: 'Горячий или со льдом?',
    subtitle: 'Смотрим на погоду за окном или настроение внутри.',
    key: 'temperature',
    options: [
      { id: 'hot', label: 'Горячий', hint: 'Согреть руки и взбодриться' },
      { id: 'cold', label: 'Холодный', hint: 'Освежает и бодрит' },
    ],
  },
  {
    title: 'Классика или что-то новенькое?',
    subtitle: 'Мы ведь открылись, чтобы экспериментировать.',
    key: 'style',
    options: [
      { id: 'classic', label: 'Классика', hint: 'Понятный вкус без сюрпризов' },
      { id: 'signature', label: 'Авторское', hint: 'Сиропы, цитрус и сезонные сочетания' },
      { id: 'none', label: 'Без кофеина', hint: 'Матча, какао или мягкий раф без эспрессо' },
    ],
  },
  {
    title: 'На какой вкус настрой?',
    subtitle: 'Последний вопрос — и бариста в твоём телефоне готов.',
    key: 'flavor',
    options: [
      { id: 'choco', label: 'Шоколад и орех', hint: 'Плотный, сливочный, тёплый' },
      { id: 'fresh', label: 'Цитрус и ягоды', hint: 'Яркая кислотность и свежесть' },
      { id: 'sweet', label: 'Сливки и десерт', hint: 'Мягкий и баловный' },
    ],
  },
] as const

export default function QuizModal() {
  const { quizOpen, setQuizOpen, addToCart, setCartOpen, setActiveProduct } = useCoffee()
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<{ temperature?: string; style?: string; flavor?: string }>({})

  const close = () => setQuizOpen(false)

  const recommend = () => {
    const { temperature, style, flavor } = answers
    if (style === 'none') {
      if (flavor === 'sweet') return 'pistachio-raf'
      return 'matcha-yuzu'
    }
    if (temperature === 'cold') {
      if (style === 'signature' && flavor === 'fresh') return 'cherry-spritz'
      if (style === 'signature') return flavor === 'sweet' ? 'war1k-ice' : 'esp-tonic'
      if (flavor === 'fresh') return 'cold-brew'
      return 'war1k-ice'
    }
    if (style === 'signature') {
      if (flavor === 'sweet') return 'pistachio-raf'
      if (flavor === 'fresh') return 'cherry-spritz'
      return 'pistachio-raf'
    }
    if (flavor === 'fresh') return 'beans-ethiopia'
    if (flavor === 'choco') return 'flat-white'
    return 'cappuccino'
  }

  const itemId = recommend()
  const result = MENU_ITEMS.find((item) => item.id === itemId) ?? MENU_ITEMS[0]

  const choose = (key: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [key]: value }))
    window.setTimeout(() => setStep((s) => Math.min(3, s + 1)), 150)
  }

  const reset = () => {
    setStep(0)
    setAnswers({})
  }

  return (
    <Modal
      open={quizOpen}
      onClose={close}
      dark
      title={step < 3 ? `Кофе-подбор · вопрос ${step + 1} из 3` : 'Твой идеальный матч'}
      subtitle={step < 3 ? 'Ответь на три вопроса — подберём напиток под настроение' : 'Можно сразу положить в корзину или настроить под себя'}
    >
      <div className="p-5 sm:p-8">
        {step < 3 && (
          <>
            <div className="mb-8 h-1 w-full bg-white/10">
              <motion.div
                className="h-full bg-[var(--brand-lime)]"
                animate={{ width: `${((step + 1) / 3) * 100}%` }}
                transition={{ duration: 0.25 }}
              />
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={step}
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -24 }}
                transition={{ duration: 0.24 }}
              >
                <h3 className="font-display text-2xl font-bold leading-tight sm:text-3xl">{QUESTIONS[step].title}</h3>
                <p className="mt-2 text-sm text-white/60">{QUESTIONS[step].subtitle}</p>
                <div className="mt-7 grid gap-3">
                  {QUESTIONS[step].options.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => choose(QUESTIONS[step].key, option.id)}
                      className="group flex min-h-[76px] cursor-pointer items-center justify-between border border-white/15 p-4 text-left transition-colors duration-200 hover:border-[var(--brand-lime)] hover:bg-white/[0.04] active:scale-[0.99]"
                    >
                      <span>
                        <span className="block text-base font-bold group-hover:text-[var(--brand-lime)]">{option.label}</span>
                        <span className="mt-1 block text-xs text-white/50">{option.hint}</span>
                      </span>
                      <ArrowRight className="h-5 w-5 text-white/35 transition-transform group-hover:translate-x-1 group-hover:text-[var(--brand-lime)]" />
                    </button>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
            {step > 0 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-2 text-xs uppercase tracking-wider text-white/55 hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" /> Назад
              </button>
            )}
          </>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.3 }}>
            <div className="grid overflow-hidden bg-[#202a24] sm:grid-cols-2">
              <div className={`aspect-square sm:aspect-auto ${result.cutout ? 'bg-[var(--brand-lime)]' : ''}`}>
                <img
                  src={result.image}
                  alt={result.name}
                  className={`h-full max-h-80 w-full ${result.cutout ? 'object-contain p-5' : 'object-cover'} mx-auto`}
                />
              </div>
              <div className="flex flex-col justify-center p-5 sm:p-6">
                <span className="inline-flex w-fit items-center gap-2 bg-[var(--brand-lime)] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[var(--brand-forest)]">
                  <Sparkles className="h-3 w-3" /> Совпадение 98%
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold leading-tight">{result.name}</h3>
                <p className="mt-3 text-sm leading-relaxed text-white/65">{result.description}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {result.notes.map((note) => (
                    <span key={note} className="border border-white/15 px-2 py-1 text-[11px] text-white/70">{note}</span>
                  ))}
                </div>
                <p className="mt-5 font-display text-2xl font-black text-[var(--brand-lime)]">{result.price} ₽</p>
              </div>
            </div>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={() => {
                  addToCart(result)
                  close()
                  window.setTimeout(() => setCartOpen(true), 200)
                }}
                className="min-h-[52px] flex-1 cursor-pointer bg-[var(--brand-lime)] px-5 text-xs font-extrabold uppercase tracking-wider text-[var(--brand-forest)] hover:scale-[1.01]"
              >
                Добавить и перейти к заказу
              </button>
              <button
                type="button"
                onClick={() => {
                  close()
                  window.setTimeout(() => setActiveProduct(result), 200)
                }}
                className="min-h-[52px] cursor-pointer border border-white/25 px-5 text-xs font-bold uppercase tracking-wider hover:border-[var(--brand-lime)]"
              >
                Настроить
              </button>
            </div>
            <button
              type="button"
              onClick={reset}
              className="mt-4 min-h-11 cursor-pointer text-xs text-white/50 underline underline-offset-4 hover:text-white"
            >
              Пройти подбор ещё раз
            </button>
          </motion.div>
        )}
      </div>
    </Modal>
  )
}
