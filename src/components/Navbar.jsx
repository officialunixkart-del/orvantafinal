import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, PhoneCall } from 'lucide-react'

const navLinks = [
  { label: 'Websites', to: 'showcase' },
  { label: 'Mobile Apps', to: 'apps' },
  { label: 'Services', to: 'services' },
  { label: 'AI Automation', to: 'ai' },
  { label: 'About', to: 'about' },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'Contact', to: 'cta' },
]

export default function Navbar({ onQuoteClick }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 15)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollTo = (id) => {
    setIsMobileOpen(false)
    const performScroll = () => {
      const el = document.getElementById(id)
      if (!el) return
      const navOffset = 84
      const top = el.getBoundingClientRect().top + window.scrollY - navOffset
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
    }
    // Small delay so mobile menu collapse does not interrupt smooth scroll
    setTimeout(performScroll, 80)
  }

  return (
    <header className="fixed top-2.5 sm:top-4 lg:top-5 left-0 right-0 z-50 px-3 sm:px-6 lg:px-8 xl:px-10 pointer-events-none flex justify-center">
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className={`pointer-events-auto w-full max-w-[1480px] transition-all duration-300 ${
          isMobileOpen ? 'rounded-[2rem]' : 'rounded-full'
        } ${
          isScrolled
            ? 'bg-white/90 backdrop-blur-2xl shadow-[0_20px_50px_-10px_rgba(0,0,0,0.12),0_1px_1px_rgba(255,255,255,0.95)_inset] border border-white/90 ring-1 ring-black/5'
            : 'bg-white/80 backdrop-blur-xl shadow-[0_12px_36px_-8px_rgba(0,0,0,0.07),0_1px_1px_rgba(255,255,255,0.85)_inset] border border-white/75 ring-1 ring-black/5'
        }`}
      >
        <div className="flex items-center justify-between px-3.5 sm:px-7 lg:px-8 py-2.5 sm:py-3">
          
          {/* Brand Logo & Name */}
          <button
            onClick={() => scrollTo('home')}
            className="flex items-center gap-2 sm:gap-2.5 group cursor-pointer focus:outline-none flex-shrink-0"
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full overflow-hidden flex items-center justify-center group-hover:scale-105 transition-transform duration-300">
              <img
                src="/images/logo.png"
                alt="ORVANTA"
                className="w-full h-full object-contain"
                onError={(e) => { e.currentTarget.src = '/logo.svg' }}
              />
            </div>
            <span className="font-outfit font-extrabold text-sm sm:text-lg lg:text-xl tracking-tight text-main-text group-hover:text-primary transition-colors leading-none">
              ORVANTA
            </span>
          </button>

          {/* Desktop Navigation Links (Expansive Spacing) */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-3">
            {navLinks.map((link) => (
              <button
                key={link.to}
                onClick={() => scrollTo(link.to)}
                className="px-3.5 xl:px-4 py-2 text-xs xl:text-sm font-medium text-secondary-text hover:text-main-text hover:bg-black/[0.04] rounded-full transition-all duration-200 cursor-pointer"
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right Action: Pill CTA Button & Mobile Hamburger */}
          <div className="flex items-center gap-1.5 sm:gap-3 flex-shrink-0">
            <button
              onClick={onQuoteClick}
              className="inline-flex items-center gap-1 sm:gap-2 px-3 sm:px-6 py-2 sm:py-3 bg-[#0f172a] hover:bg-primary text-white text-xs sm:text-sm font-semibold rounded-full shadow-md shadow-black/10 hover:shadow-primary/30 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-300 cursor-pointer"
            >
              <span className="hidden sm:inline">Book A Free Call</span>
              <span className="sm:inline hidden sm:hidden">Book Call</span>
              <span className="sm:hidden text-[11px]">Book Call</span>
              <ArrowUpRight size={13} className="opacity-80 group-hover:opacity-100 transition-opacity" />
            </button>

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden w-8 h-8 sm:w-10 sm:h-10 flex items-center justify-center rounded-full hover:bg-black/5 text-main-text transition-colors cursor-pointer border border-border/60"
              aria-label="Toggle navigation menu"
            >
              {isMobileOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>

        </div>

        {/* Mobile Dropdown (Glassmorphism Capsule) */}
        <AnimatePresence>
          {isMobileOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -6 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="lg:hidden border-t border-black/5 px-4 pt-3 pb-5 bg-white/95 backdrop-blur-2xl rounded-b-[2rem] max-h-[75vh] overflow-y-auto"
            >
              <div className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <button
                    key={link.to}
                    onClick={() => scrollTo(link.to)}
                    className="w-full text-left px-4 py-3 text-sm font-semibold text-main-text hover:text-primary hover:bg-primary-light/50 rounded-xl transition-all min-h-[44px] flex items-center touch-manipulation"
                  >
                    {link.label}
                  </button>
                ))}
                <button
                  onClick={() => {
                    setIsMobileOpen(false)
                    if (onQuoteClick) onQuoteClick()
                  }}
                  className="w-full mt-3 py-3 px-5 bg-primary text-white text-sm font-bold rounded-full text-center shadow-lg shadow-primary/25 hover:bg-primary-deep transition-all"
                >
                  Get Free Quote &amp; Timeline
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </motion.nav>
    </header>
  )
}
