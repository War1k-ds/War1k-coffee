import { lazy, Suspense, useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router'
import { motion } from 'framer-motion'
import Lenis from 'lenis'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Home from './pages/Home'

const MenuPage = lazy(() => import('./pages/MenuPage'))
const AboutPage = lazy(() => import('./pages/AboutPage'))
const ContactsPage = lazy(() => import('./pages/ContactsPage'))
import Header from './components/Header'
import Footer from './components/Footer'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'
import QuizModal from './components/QuizModal'
import BookingModal from './components/BookingModal'
import { CursorFollower, IntroReveal, ScrollProgress, ToastStack } from './components/Overlays'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const location = useLocation()

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const lenis = new Lenis({
      duration: 1.08,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.2,
    })
    ;(window as unknown as { __war1kLenis?: Lenis }).__war1kLenis = lenis
    lenis.on('scroll', ScrollTrigger.update)
    const tick = (time: number) => lenis.raf(time * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 1200)
    return () => {
      window.clearTimeout(refreshTimer)
      gsap.ticker.remove(tick)
      lenis.destroy()
      delete (window as unknown as { __war1kLenis?: Lenis }).__war1kLenis
    }
  }, [])

  useEffect(() => {
    document.title =
      location.pathname === '/menu'
        ? 'Меню — WAR1K Coffee'
        : location.pathname === '/about'
          ? 'О кофейне и Руслане — WAR1K'
          : location.pathname === '/contacts'
            ? 'Адреса и бронирование — WAR1K Coffee'
            : 'WAR1K — Кофейня Руслана Шарпана'
  }, [location.pathname])

  return (
    <div className="min-h-[100dvh] bg-[var(--brand-forest)] text-[var(--brand-cream)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-[var(--brand-lime)] focus:px-4 focus:py-3 focus:font-bold focus:text-[var(--brand-forest)]"
      >
        Перейти к содержанию
      </a>
      <IntroReveal />
      <CursorFollower />
      <Header />
      <ScrollProgress />
      <main id="main-content">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0.94 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.32, ease: 'easeOut' }}
        >
          <Suspense fallback={<div className="min-h-[100dvh] bg-[var(--brand-forest)]" />}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<MenuPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contacts" element={<ContactsPage />} />
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </motion.div>
      </main>
      <Footer />
      <ProductModal />
      <CartDrawer />
      <QuizModal />
      <BookingModal />
      <ToastStack />
    </div>
  )
}
