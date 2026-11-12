import React, { useState, useRef, useEffect, useCallback } from 'react'
import { motion, useInView } from 'framer-motion'
import { Globe, ChevronLeft, ChevronRight, ArrowRight, Zap, Code2, Sparkles, ShieldCheck, Gauge, Smartphone } from 'lucide-react'
import { websiteProjects } from '../data/projects'

export default function WebsiteShowcase({ onQuoteClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const carouselRef = useRef(null)
  const autoRef = useRef(null)
  const currentIdxRef = useRef(0)
  const isPausedRef = useRef(false)

  const scrollToIdx = useCallback((idx) => {
    if (!carouselRef.current) return
    const cards = carouselRef.current.querySelectorAll('[data-phone]')
    if (!cards.length) return
    const target = cards[idx % cards.length]
    if (target) {
      // Scroll only the carousel container — NOT the page
      const containerLeft = carouselRef.current.getBoundingClientRect().left
      const cardLeft = target.getBoundingClientRect().left
      const offset = cardLeft - containerLeft + carouselRef.current.scrollLeft
        - (carouselRef.current.offsetWidth / 2 - target.offsetWidth / 2)
      carouselRef.current.scrollTo({ left: offset, behavior: 'smooth' })
    }
  }, [])

  const scroll = (dir) => {
    if (!carouselRef.current) return
    const scrollAmount = 290
    carouselRef.current.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' })
  }

  // Auto-slide every 2.8s, pauses on hover
  useEffect(() => {
    if (!inView) return
    autoRef.current = setInterval(() => {
      if (isPausedRef.current) return
      currentIdxRef.current = (currentIdxRef.current + 1) % (websiteProjects?.length || 5)
      scrollToIdx(currentIdxRef.current)
    }, 2800)
    return () => clearInterval(autoRef.current)
  }, [inView, scrollToIdx])

  return (
    <section id="showcase" className="py-20 lg:py-28 bg-white relative overflow-hidden" ref={ref}>
      {/* Background ambient accents */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-10 w-80 h-80 bg-primary-light/40 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, x: -48 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary-light text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-4 border border-primary/20">
            <Globe size={14} /> Live Website Portfolio
          </span>
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-main-text mb-4">
            See Our Websites{' '}
            <span className="font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal">
              in Action.
            </span>
          </h2>
          <p className="text-secondary-text max-w-3xl mx-auto text-base sm:text-lg">
            Explore live interactive UI previews of our custom high-performance websites built for speed, brand authority, and high conversions.
          </p>
        </motion.div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:gap-4 mb-10 sm:mb-14">
          {[
            { label: 'Next.js & React 19', icon: Code2 },
            { label: 'Tailwind CSS & Motion', icon: Sparkles },
            { label: 'Mobile-First Responsive', icon: Smartphone },
            { label: '99+ PageSpeed Score', icon: Gauge },
            { label: 'Sub-Second Loading', icon: Zap },
            { label: 'SSL & Enterprise Security', icon: ShieldCheck },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-soft-bg rounded-full border border-border/80 shadow-sm text-xs sm:text-sm font-semibold text-main-text"
            >
              <item.icon size={14} className="text-primary flex-shrink-0" />
              <span className="whitespace-nowrap">{item.label}</span>
            </div>
          ))}
        </div>

        {/* Website Mockups Carousel */}
        <div className="relative">
          <button
            onClick={() => scroll(-1)}
            className="absolute left-0 top-[42%] -translate-y-1/2 -translate-x-3 sm:-translate-x-5 z-20 w-11 h-11 bg-white shadow-xl rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all text-primary border border-border hidden md:flex cursor-pointer"
            aria-label="Previous website"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            ref={carouselRef}
            className="flex gap-6 sm:gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pt-8 pb-10 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            onMouseEnter={() => { isPausedRef.current = true }}
            onMouseLeave={() => { isPausedRef.current = false }}
          >
            {websiteProjects.map((project, index) => {
              const floatClass = index % 3 === 0 ? 'animate-phone-float-1' : index % 3 === 1 ? 'animate-phone-float-2' : 'animate-phone-float-3'
              const sheenClass = index % 3 === 0 ? 'animate-screen-sheen' : index % 3 === 1 ? 'animate-screen-sheen-2' : 'animate-screen-sheen-3'

              return (
                <motion.div
                  key={project.id}
                  data-phone
                  initial={{ opacity: 0, y: 60, scale: 0.92 }}
                  animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                  transition={{ duration: 0.85, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="flex-none snap-center group cursor-pointer"
                  onClick={() => onQuoteClick && onQuoteClick(project)}
                >
                  {/* Hyper-Premium Smartphone Chassis with 3D Float */}
                  <div className={`relative w-64 sm:w-72 select-none ${floatClass} group-hover:-translate-y-2.5 transition-all duration-500 ease-out`}>
                    
                    {/* Side Physical Buttons (Volume & Power) */}
                    <div className="absolute -left-[3px] top-20 w-[3px] h-7 bg-slate-600 rounded-l-sm" />
                    <div className="absolute -left-[3px] top-30 w-[3px] h-11 bg-slate-600 rounded-l-sm" />
                    <div className="absolute -left-[3px] top-44 w-[3px] h-11 bg-slate-600 rounded-l-sm" />
                    <div className="absolute -right-[3px] top-26 w-[3px] h-14 bg-slate-600 rounded-r-sm" />

                    {/* Outer Titanium Bezel */}
                    <div className="relative rounded-[32px] sm:rounded-[36px] p-[6px] sm:p-[7px] bg-gradient-to-b from-[#404654] via-[#242935] to-[#12141B] shadow-[0_25px_60px_-12px_rgba(0,0,0,0.45),0_0_0_1px_rgba(255,255,255,0.12)] ring-1 ring-black/50">
                      
                      {/* Inner Screen Trim */}
                      <div className="rounded-[27px] sm:rounded-[31px] p-[2.5px] bg-black">
                        
                        {/* Screen Container */}
                        <div className="relative w-full aspect-[9/19.5] rounded-[24px] sm:rounded-[28px] overflow-hidden bg-gray-950 shadow-inner">
                          
                          {/* Screenshot Image: 100% full height & width, locked in place, NO black gaps! */}
                          <img
                            src={project.screenshot}
                            alt={project.title}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                              const cur = e.currentTarget.src
                              if (cur.endsWith('.png')) {
                                e.currentTarget.src = project.fallbackSvg || cur.replace('.png', '.svg')
                              } else if (!cur.endsWith('.svg')) {
                                e.currentTarget.src = project.fallbackSvg || '/images/projects/web1.svg'
                              }
                            }}
                          />

                          {/* Dynamic Glass Sheen Light Sweep */}
                          <div className={`absolute -inset-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none z-10 ${sheenClass}`} />

                          {/* Simulated Live User Tap Indicator */}
                          <div className="absolute top-[34%] right-[24%] z-10 pointer-events-none">
                            <span className="relative flex h-6 w-6">
                              <span className="animate-touch-ripple absolute inline-flex h-full w-full rounded-full bg-primary/40" />
                              <span className="relative inline-flex rounded-full h-2 w-2 m-auto bg-primary/70" />
                            </span>
                          </div>

                          {/* Dynamic Island (Integrated seamlessly inside screen) */}
                          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-20 w-22 h-4.5 bg-black rounded-full flex items-center justify-between px-2.5 shadow-md border border-white/5 pointer-events-none">
                            <div className="w-2.5 h-2.5 rounded-full bg-[#111319] border border-gray-800 flex items-center justify-center">
                              <div className="w-1 h-1 rounded-full bg-[#1e2538]" />
                            </div>
                            <div className="w-2 h-2 rounded-full bg-[#111319] border border-gray-800" />
                          </div>

                          {/* Live Activity Notification Badge Floating at Bottom */}
                          <div className="absolute bottom-4 left-2.5 right-2.5 z-20 bg-gray-950/85 backdrop-blur-md border border-white/10 rounded-2xl p-2 px-3 flex items-center justify-between shadow-2xl animate-live-badge pointer-events-none">
                            <div className="flex items-center gap-1.5 overflow-hidden">
                              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping flex-shrink-0" />
                              <span className="text-[9.5px] font-bold text-white truncate">{project.liveStatus}</span>
                            </div>
                            <span className="text-[7.5px] font-extrabold text-primary-light uppercase tracking-wider pl-1.5 whitespace-nowrap bg-primary/30 px-1.5 py-0.5 rounded-full border border-primary/40">
                              LIVE
                            </span>
                          </div>

                          {/* Home Indicator Bar */}
                          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 w-24 h-1 bg-white/40 rounded-full pointer-events-none" />

                          {/* Subtle Glass Glare */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-60 pointer-events-none" />

                          {/* Hover Overlay with "Build Similar Website" CTA */}
                          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3 z-30 p-4 text-center">
                            <div className="px-5 py-3 bg-primary text-white text-xs font-bold rounded-full shadow-2xl flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-all duration-300">
                              <span>Build Similar Website</span>
                              <ArrowRight size={14} />
                            </div>
                            <span className="text-white/80 text-[11px] font-medium tracking-wide">
                              Get instant quote &amp; timeline
                            </span>
                          </div>

                        </div>
                      </div>
                    </div>

                    {/* Soft Ambient Reflection Under Phone */}
                    <div className="absolute -bottom-3 left-6 right-6 h-5 bg-black/25 rounded-full blur-xl group-hover:bg-primary/25 transition-all duration-500" />
                  </div>

                  {/* Subtitle & Info Below Phone */}
                  <div className="text-center mt-4 max-w-[260px] mx-auto">
                    <h3 className="font-outfit font-bold text-base text-main-text group-hover:text-primary transition-colors leading-tight">
                      {project.title}
                    </h3>
                    <div className="flex items-center justify-center gap-2 text-xs text-secondary-text font-medium mt-1">
                      <span>{project.category}</span>
                      <span>•</span>
                      <span className="text-amber-500 font-bold">{project.rating}</span>
                    </div>
                    <button
                      onClick={(e) => {
                        e.stopPropagation()
                        if (onQuoteClick) onQuoteClick(project)
                      }}
                      className="mt-3.5 w-full py-2.5 px-4 rounded-xl bg-primary text-white hover:bg-primary-deep transition-all text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 cursor-pointer"
                    >
                      <span>Build Similar Website</span>
                      <ArrowRight size={13} />
                    </button>
                  </div>
                </motion.div>
              )
            })}
          </div>

          <button
            onClick={() => scroll(1)}
            className="absolute right-0 top-[42%] -translate-y-1/2 translate-x-3 sm:translate-x-5 z-20 w-11 h-11 bg-white shadow-xl rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all text-primary border border-border hidden md:flex cursor-pointer"
            aria-label="Next website"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-14 bg-soft-bg rounded-3xl p-6 sm:p-8 border border-border/80 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="font-outfit font-bold text-xl sm:text-2xl text-main-text">
              Ready to Launch Your New Website?
            </h4>
            <p className="text-secondary-text text-sm sm:text-base mt-1">
              We engineer fast, modern, and high-converting websites custom tailored to your business goals.
            </p>
          </div>
          <button
            onClick={() => onQuoteClick && onQuoteClick()}
            className="w-full sm:w-auto justify-center px-8 py-3.5 bg-primary text-white font-bold rounded-full hover:bg-primary-deep transition-all shadow-lg shadow-primary/25 hover:-translate-y-0.5 flex-shrink-0 flex items-center gap-2 cursor-pointer"
          >
            Build Your Website <ArrowRight size={17} />
          </button>
        </div>

      </div>
    </section>
  )
}
