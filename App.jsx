import { AnimatePresence, motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import { useEffect, useRef } from 'react'
import { HashRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BookingModal } from './components/BookingModal'
import { CartDrawer } from './components/CartDrawer'
import { DemoQuickBar } from './components/DemoQuickBar'
import { Footer } from './components/Footer'
import { MagneticCursor } from './components/MagneticCursor'
import { Navbar } from './components/Navbar'
import { ToastContainer } from './components/ToastContainer'
import { ShowcaseProvider } from './context/ShowcaseContext'
import { EcommercePage } from './pages/EcommercePage'
import { KineticShowcasePage } from './pages/KineticShowcasePage'
import { ServicesPage } from './pages/ServicesPage'
import { StandardLandingPage } from './pages/StandardLandingPage'

gsap.registerPlugin(ScrollTrigger)

const ROUTE_THEME_MAP = {
  '/': 'kinetic',
  '/ecommerce': 'ecommerce',
  '/standard': 'standard',
  '/services': 'services',
}

function AnimatedRoutes({ lenisRef }) {
  const location = useLocation()
  const pageTheme = ROUTE_THEME_MAP[location.pathname] || 'kinetic'

  useEffect(() => {
    document.documentElement.setAttribute('data-page-theme', pageTheme)
  }, [pageTheme])

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo(0, 0)
    }

    const timer = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 180)
    return () => clearTimeout(timer)
  }, [location.pathname, lenisRef])

  return (
    <AnimatePresence mode="wait">
      <motion.main
        key={location.pathname}
        initial={{ opacity: 0.94, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1"
      >
        <Routes location={location}>
          <Route path="/" element={<KineticShowcasePage />} />
          <Route path="/ecommerce" element={<EcommercePage />} />
          <Route path="/standard" element={<StandardLandingPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.main>
    </AnimatePresence>
  )
}

function ShowcaseShell() {
  const lenisRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })

    lenisRef.current = lenis
    lenis.on('scroll', ScrollTrigger.update)

    const raf = (time) => {
      lenis.raf(time * 1000)
    }

    gsap.ticker.add(raf)
    gsap.ticker.lagSmoothing(0)

    return () => {
      gsap.ticker.remove(raf)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-primary)] text-[var(--text-primary)] selection:bg-[var(--accent-1)] selection:text-white">
      <MagneticCursor />
      <Navbar />
      <AnimatedRoutes lenisRef={lenisRef} />
      <Footer />
      <DemoQuickBar />
      <CartDrawer />
      <BookingModal />
      <ToastContainer />
    </div>
  )
}

export default function App() {
  return (
    <ShowcaseProvider>
      <HashRouter>
        <ShowcaseShell />
      </HashRouter>
    </ShowcaseProvider>
  )
}
