import { useEffect, useId, useRef, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'

export function BrandMark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <path d="M24 2 46 24 24 46 2 24 24 2Z" fill="currentColor" />
      <path
        d="M13 15h5l3.2 13L25 15h4l3.8 13L36 15h5l-6 19h-4.5l-3.2-11L24 34h-4.5L13 15Z"
        fill="var(--brand-lime)"
      />
      <path d="M29 6 21 22h6l-4 14 11-18h-6l1-12Z" fill="currentColor" />
    </svg>
  )
}

export function BrandLogo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="inline-flex items-center gap-3 text-left">
      <BrandMark className="h-9 w-9 shrink-0 text-current transition-transform duration-300 group-hover:rotate-90" />
      <span className="leading-none">
        <span className="block font-display text-xl font-black tracking-[-0.06em] sm:text-2xl">WAR1K</span>
        {!compact && <span className="mt-1 block font-mono text-[8px] uppercase tracking-[0.3em] opacity-70">coffee roasters</span>}
      </span>
    </span>
  )
}

interface ModalProps {
  open: boolean
  onClose: () => void
  title?: string
  subtitle?: string
  children: ReactNode
  wide?: boolean
  dark?: boolean
}

export function Modal({ open, onClose, title, subtitle, children, wide = false, dark = false }: ModalProps) {
  const id = useId()
  const panelRef = useRef<HTMLDivElement>(null)
  const onCloseRef = useRef(onClose)

  useEffect(() => {
    onCloseRef.current = onClose
  }, [onClose])

  useEffect(() => {
    if (!open) return
    const previousFocus = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const timer = window.setTimeout(() => {
      const first = panelRef.current?.querySelector<HTMLElement>('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
      first?.focus()
    }, 60)

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onCloseRef.current()
      }
      if (event.key === 'Tab' && panelRef.current) {
        const focusables = Array.from(
          panelRef.current.querySelectorAll<HTMLElement>(
            'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.clearTimeout(timer)
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', onKeyDown)
      previousFocus?.focus?.()
    }
  }, [open])

  if (typeof document === 'undefined') return null

  return createPortal(
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-40 flex items-end justify-center p-0 sm:items-center sm:p-6" role="presentation">
          <motion.div
            className="absolute inset-0 bg-[#0b100d]/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={`${id}-title`}
            initial={{ opacity: 0, y: 36, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.23, 1, 0.32, 1] }}
            data-lenis-prevent
            className={`relative max-h-[92dvh] w-full overflow-y-auto overscroll-contain ${
              wide ? 'max-w-5xl' : 'max-w-xl'
            } ${
              dark
                ? 'bg-[var(--brand-forest)] text-[var(--brand-cream)] border border-white/10'
                : 'bg-[var(--brand-cream)] text-[var(--brand-forest)]'
            } shadow-2xl sm:rounded-none rounded-t-2xl`}
          >
            <div className="sticky top-0 z-10 flex items-start justify-between gap-6 border-b border-current/10 bg-inherit px-5 py-4 backdrop-blur-md sm:px-7 sm:py-5">
              <div>
                {title && (
                  <h2 id={`${id}-title`} className="font-display text-xl font-bold leading-tight sm:text-2xl">
                    {title}
                  </h2>
                )}
                {subtitle && <p className="mt-1 text-xs opacity-70 sm:text-sm">{subtitle}</p>}
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Закрыть окно"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center border border-current/20 transition-transform duration-200 hover:rotate-90 hover:bg-current/10 focus-visible:outline-2 focus-visible:outline-[var(--brand-lime)] active:scale-95"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {children}
          </motion.div>
        </div>
      )}
    </AnimatePresence>,
    document.body,
  )
}

export function ArrowLink({ children, onClick, light = false }: { children: ReactNode; onClick: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex min-h-11 cursor-pointer items-center gap-3 border-b pb-2 font-semibold transition-colors duration-200 ${
        light ? 'u-border-brand-cream-40 text-[var(--brand-cream)] hover:border-[var(--brand-lime)] hover:text-[var(--brand-lime)]' : 'u-border-brand-forest-30 text-[var(--brand-forest)] hover:border-[var(--brand-forest)]'
      }`}
    >
      <span>{children}</span>
      <ArrowUpRight className="h-5 w-5 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1" />
    </button>
  )
}
