import React, { useRef, useState, useCallback, useEffect } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Newspaper, ShieldCheck, CheckCircle2, ZoomIn, X, ChevronLeft, ChevronRight, Award } from 'lucide-react'

// OnKet Hyperlocal Marketplace — 6 newspaper coverages of the same event
const eventInfo = {
  title: 'OnKet Hyperlocal Marketplace',
  subtitle: 'Government-Recognized Digital Initiative',
  description:
    'OnKet platform launch covered across 6 regional newspapers, featured as a flagship civic-tech collaboration with district administration.',
}

const newspapers = [
  {
    id: 1,
    name: 'Dainik Bhaskar',
    tag: 'Govt Tech Partner',
    image: '/images/press/news1.jpg',
    headline: 'District Administration Launches OnKet — Citizen Hyperlocal Marketplace',
    caption: 'Developed in collaboration with district authorities to connect local vendors with consumers digitally.',
  },
  {
    id: 2,
    name: 'Patrika',
    tag: 'Innovation Coverage',
    image: '/images/press/news2.jpg',
    headline: 'OnKet Bridges the Gap Between Local Sellers & Digital Economy',
    caption: 'State government recognition for deploying high-speed mobile and web technology ensuring 100% transparency.',
  },
  {
    id: 3,
    name: 'Haribhoomi',
    tag: 'Youth Innovator',
    image: '/images/press/news3.jpg',
    headline: 'Youth Entrepreneur Builds OnKet Smart Hyperlocal Platform',
    caption: 'Coverage highlighting modern digital architecture, user-friendly interface, and civic impact delivery.',
  },
  {
    id: 4,
    name: 'Navbharat',
    tag: 'Civic Impact',
    image: '/images/press/news4.jpg',
    headline: 'OnKet: Empowering Local Communities Through Next-Gen Marketplace',
    caption: 'Highlighting scalable platform systems and reliable cloud-backed software for large-scale adoption.',
  },
  {
    id: 5,
    name: 'Regional Press',
    tag: 'Official Launch',
    image: '/images/press/news5.jpg',
    headline: 'District Collector Felicitates OnKet Developer at Official Launch',
    caption: 'Commended by administrative officers for exemplary contribution to citizen welfare and swift execution.',
  },
  {
    id: 6,
    name: 'State Chronicle',
    tag: 'Featured Story',
    image: '/images/press/news6.jpg',
    headline: 'OnKet Drives Record Local Vendor Onboarding in First Month',
    caption: 'Special editorial covering sub-second loading speeds, secure database management, and mobile accessibility.',
  },
]

export default function MediaRecognition() {
  const ref = useRef(null)
  const scrollRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const autoSlideRef = useRef(null)
  const currentAutoIdx = useRef(0)

  const [lightbox, setLightbox] = useState(null)

  const openLightbox = useCallback((idx) => setLightbox({ index: idx }), [])
  const closeLightbox = useCallback(() => setLightbox(null), [])

  const lbNext = useCallback((e) => {
    e.stopPropagation()
    setLightbox((prev) => ({ index: (prev.index + 1) % newspapers.length }))
  }, [])

  const lbPrev = useCallback((e) => {
    e.stopPropagation()
    setLightbox((prev) => ({ index: (prev.index - 1 + newspapers.length) % newspapers.length }))
  }, [])

  // Arrow scroll helpers
  const scrollBy = (dir) => {
    if (!scrollRef.current) return
    const card = scrollRef.current.querySelector('[data-card]')
    const cardW = card ? card.offsetWidth + 20 : 320
    scrollRef.current.scrollBy({ left: dir * cardW, behavior: 'smooth' })
  }

  // Auto-slide loop every 3 seconds — scrolls container only, NOT the page
  useEffect(() => {
    if (!inView) return
    autoSlideRef.current = setInterval(() => {
      if (!scrollRef.current) return
      const cards = scrollRef.current.querySelectorAll('[data-card]')
      if (!cards.length) return
      currentAutoIdx.current = (currentAutoIdx.current + 1) % newspapers.length
      const target = cards[currentAutoIdx.current]
      if (target) {
        // Calculate scroll position within the container (no page jump)
        const containerLeft = scrollRef.current.getBoundingClientRect().left
        const cardLeft = target.getBoundingClientRect().left
        const offset = cardLeft - containerLeft + scrollRef.current.scrollLeft
          - (scrollRef.current.offsetWidth / 2 - target.offsetWidth / 2)
        scrollRef.current.scrollTo({ left: Math.max(0, offset), behavior: 'smooth' })
      }
    }, 3000)
    return () => clearInterval(autoSlideRef.current)
  }, [inView])

  const lbItem = lightbox !== null ? newspapers[lightbox.index] : null

  return (
    <section
      id="media-recognition"
      className="py-20 lg:py-28 bg-[#FFF6F8] relative overflow-hidden"
      ref={ref}
    >
      {/* Ambient blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/[0.05] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-12 text-center"
        >
          {/* Badge */}
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary/10 text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-5 border border-primary/20">
            <Newspaper size={13} />
            Media &amp; Government Recognition
          </span>

          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-main-text leading-[1.1] mb-3">
            Featured in Press &amp;{' '}
            <span className="font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal">
              Regional Media.
            </span>
          </h2>

          {/* Event context banner */}
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mt-2">
            <Award size={15} className="text-primary flex-shrink-0" />
            <span className="font-semibold text-sm text-main-text">{eventInfo.title}</span>
            <span className="w-1 h-1 rounded-full bg-secondary-text/40" />
            <span className="text-xs text-secondary-text">{eventInfo.subtitle}</span>
          </div>

          {/* Desktop scroll arrows */}
          <div className="hidden sm:flex items-center justify-center gap-3 mt-6">
            <button
              onClick={() => scrollBy(-1)}
              aria-label="Scroll left"
              className="w-10 h-10 rounded-full bg-white border border-border hover:border-primary/50 hover:bg-primary hover:text-white text-main-text shadow-sm transition-all duration-200 flex items-center justify-center cursor-pointer"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scrollBy(1)}
              aria-label="Scroll right"
              className="w-10 h-10 rounded-full bg-white border border-border hover:border-primary/50 hover:bg-primary hover:text-white text-main-text shadow-sm transition-all duration-200 flex items-center justify-center cursor-pointer"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </motion.div>

        {/* ── Horizontal Scroll Carousel ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="relative"
        >
          {/* Left fade edge */}
          <div className="absolute left-0 top-0 bottom-0 w-6 bg-gradient-to-r from-[#FFF6F8] to-transparent z-10 pointer-events-none rounded-l-xl" />
          {/* Right fade edge */}
          <div className="absolute right-0 top-0 bottom-0 w-10 bg-gradient-to-l from-[#FFF6F8] to-transparent z-10 pointer-events-none rounded-r-xl" />

          <div
            ref={scrollRef}
            className="flex gap-5 overflow-x-auto pb-3 scroll-smooth snap-x snap-mandatory"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {newspapers.map((item, index) => (
              <motion.div
                key={item.id}
                data-card
                initial={{ opacity: 0, y: 24 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.45, delay: 0.1 + index * 0.07 }}
                className="
                  group bg-white rounded-3xl border border-border/70
                  hover:border-primary/35 hover:shadow-xl hover:shadow-primary/10
                  transition-all duration-300 flex flex-col
                  flex-shrink-0 snap-start
                  w-[80vw] sm:w-72 lg:w-80
                "
              >
                {/* Card Top — meta */}
                <div className="flex items-center justify-between gap-2 px-5 pt-5 pb-3">
                  <div className="flex items-center gap-2 overflow-hidden">
                    <span className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0">
                      <Newspaper size={15} />
                    </span>
                    <div className="overflow-hidden">
                      <h4 className="font-outfit font-extrabold text-sm text-main-text truncate leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-[10px] text-secondary-text font-medium truncate">OnKet Press Coverage</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-bold uppercase tracking-wider text-primary bg-primary/10 px-2.5 py-1 rounded-full border border-primary/20 whitespace-nowrap flex-shrink-0">
                    {item.tag}
                  </span>
                </div>

                {/* Newspaper Image Frame */}
                <div
                  onClick={() => openLightbox(index)}
                  className="relative mx-4 aspect-[4/3] bg-soft-bg rounded-2xl overflow-hidden border border-border shadow-inner cursor-pointer group/img"
                >
                  <img
                    src={item.image}
                    alt={item.headline}
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                      const fb = e.currentTarget.nextElementSibling
                      if (fb) fb.style.display = 'flex'
                    }}
                  />

                  {/* Fallback newspaper mockup */}
                  <div
                    className="hidden w-full h-full p-4 flex-col justify-between bg-gradient-to-br from-white via-[#FCFBF8] to-[#F5F2EB] select-none"
                    style={{ display: 'none' }}
                  >
                    <div className="border-b border-main-text/25 pb-1.5 flex items-center justify-between">
                      <span className="font-serif font-black tracking-widest text-[9px] uppercase text-main-text/60">
                        {item.name} · Press
                      </span>
                      <span className="text-[8px] font-mono text-secondary-text">ARCHIVED</span>
                    </div>
                    <div className="space-y-1 py-1">
                      <span className="inline-block px-1.5 py-0.5 bg-primary/10 text-primary text-[8px] font-bold rounded">
                        GOVT INITIATIVE
                      </span>
                      <h4 className="font-serif font-bold text-[11px] text-main-text leading-tight line-clamp-3">
                        "{item.headline}"
                      </h4>
                    </div>
                    <div className="pt-1 border-t border-border flex items-center justify-between text-[9px] text-secondary-text">
                      <span>✓ Official Media</span>
                      <span className="text-primary font-bold">OnKet Launch</span>
                    </div>
                  </div>

                  {/* Zoom pill */}
                  <div className="absolute bottom-2 right-2 px-2.5 py-1 bg-black/70 backdrop-blur-md rounded-full text-white text-[10px] font-bold flex items-center gap-1 opacity-0 group-hover/img:opacity-100 transition-opacity">
                    <ZoomIn size={11} />
                    <span>View</span>
                  </div>
                </div>

                {/* Headline + caption */}
                <div className="px-5 pt-4 pb-3 flex-1">
                  <h3 className="font-outfit font-extrabold text-sm text-main-text mb-1.5 leading-snug group-hover:text-primary transition-colors line-clamp-2">
                    {item.headline}
                  </h3>
                  <p className="text-secondary-text text-xs leading-relaxed line-clamp-2">
                    {item.caption}
                  </p>
                </div>

                {/* Footer row */}
                <div className="px-5 pb-5 pt-2 border-t border-border flex items-center justify-between text-[11px]">
                  <span className="inline-flex items-center gap-1 text-emerald-600 font-bold">
                    <CheckCircle2 size={12} />
                    Civic Impact
                  </span>
                  <span className="text-primary font-bold flex items-center gap-1">
                    <ShieldCheck size={12} />
                    Govt. Project
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Mobile arrows (below carousel) */}
        <div className="flex sm:hidden items-center justify-center gap-3 mt-5">
          <button
            onClick={() => scrollBy(-1)}
            aria-label="Scroll left"
            className="w-10 h-10 rounded-full bg-white border border-border hover:bg-primary hover:text-white text-main-text shadow-sm transition-all duration-200 flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="text-xs text-secondary-text font-medium">Swipe or use arrows</span>
          <button
            onClick={() => scrollBy(1)}
            aria-label="Scroll right"
            className="w-10 h-10 rounded-full bg-white border border-border hover:bg-primary hover:text-white text-main-text shadow-sm transition-all duration-200 flex items-center justify-center cursor-pointer"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* ── Lightbox ── */}
      <AnimatePresence>
        {lbItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
          >
            <div
              className="relative max-w-4xl w-full max-h-[92vh] bg-white rounded-2xl overflow-hidden shadow-2xl p-2 flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <button
                onClick={closeLightbox}
                className="absolute top-3 right-3 z-20 w-9 h-9 bg-black/70 hover:bg-black text-white rounded-full flex items-center justify-center cursor-pointer transition-colors"
              >
                <X size={19} />
              </button>

              {/* Prev arrow */}
              <button
                onClick={lbPrev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/60 hover:bg-black text-white rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-lg"
              >
                <ChevronLeft size={22} />
              </button>

              {/* Next arrow */}
              <button
                onClick={lbNext}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-black/60 hover:bg-black text-white rounded-full flex items-center justify-center cursor-pointer transition-colors shadow-lg"
              >
                <ChevronRight size={22} />
              </button>

              {/* Image */}
              <div className="flex-1 flex items-center justify-center overflow-hidden py-2 px-10">
                <img
                  key={lbItem.id}
                  src={lbItem.image}
                  alt={lbItem.headline}
                  className="max-h-[72vh] w-auto max-w-full object-contain rounded-xl"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&auto=format&fit=crop&q=80'
                  }}
                />
              </div>

              {/* Caption bar */}
              <div className="bg-soft-bg p-3 sm:p-4 rounded-xl border border-border mt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-bold text-primary uppercase">{lbItem.name}</span>
                    <span className="text-[11px] text-secondary-text">· Article {lightbox.index + 1} of {newspapers.length}</span>
                    <span className="text-[11px] text-secondary-text">— OnKet Hyperlocal Marketplace</span>
                  </div>
                  <h4 className="font-outfit font-bold text-sm sm:text-base text-main-text mt-0.5 line-clamp-1">
                    {lbItem.headline}
                  </h4>
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 w-fit whitespace-nowrap">
                  ✓ Verified Govt. Project
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
