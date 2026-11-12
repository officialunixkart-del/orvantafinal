import React, { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Smartphone, Eye, X, ChevronLeft, ChevronRight, Apple, Layers, Cpu, Bell, Shield, ArrowRight, Maximize2 } from 'lucide-react'

const appProjects = [
  {
    id: 1,
    title: 'E-Commerce & Quick Commerce App',
    category: 'iOS & Android',
    tag: 'Shopping',
    screenshot: '/images/apps/app1.png',
    liveStatus: '🛍️ Order #9142 Placed (Live)',
    description: 'Ultra-fast cart checkout, live GPS delivery tracking, and UPI / multi-currency payment integration.',
    downloads: '50K+ Downloads',
    rating: '4.9 ★',
    accent: '#D9104C'
  },
  {
    id: 2,
    title: 'FinTech Wallet & Investment App',
    category: 'Cross-Platform',
    tag: 'Fintech',
    screenshot: '/images/apps/app2.png',
    liveStatus: '🟢 +$2,450.00 Deposited (Live)',
    description: 'Bank-grade biometrics, zero-lag instant fund transfers, portfolio analytics, and automated KYC.',
    downloads: '100K+ Users',
    rating: '4.8 ★',
    accent: '#6366F1'
  },
  {
    id: 3,
    title: 'Health & Fitness Training App',
    category: 'iOS & Android',
    tag: 'Health',
    screenshot: '/images/apps/app3.png',
    liveStatus: '🔥 520 kcal • Heart Rate 135 bpm',
    description: 'Personalized AI workout schedules, real-time heart rate / calorie tracking, and video coaching.',
    downloads: '25K+ Active',
    rating: '4.9 ★',
    accent: '#10B981'
  },
  {
    id: 4,
    title: 'Food Delivery & Restaurant App',
    category: 'React Native',
    tag: 'Food & Dining',
    screenshot: '/images/apps/app4.png',
    liveStatus: '🛵 Rider on the way (8 min)',
    description: 'Interactive digital menus, live chef prep status, customer loyalty rewards, and rider assignment.',
    downloads: '75K+ Orders',
    rating: '4.7 ★',
    accent: '#F59E0B'
  },
  {
    id: 5,
    title: 'On-Demand Service Booking App',
    category: 'Flutter',
    tag: 'On-Demand',
    screenshot: '/images/apps/app5.png',
    liveStatus: '⭐ Pro Arriving at 3:30 PM',
    description: 'One-tap booking for home repairs, beauty, and cleaning services with transparent pricing.',
    downloads: '40K+ Bookings',
    rating: '4.8 ★',
    accent: '#0EA5E9'
  }
]

export default function AppDevelopment({ onQuoteClick }) {
  const [activeApp, setActiveApp] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const carouselRef = useRef(null)

  const scroll = (dir) => {
    if (carouselRef.current) {
      const scrollAmount = 280
      carouselRef.current.scrollBy({ left: dir * scrollAmount, behavior: 'smooth' })
    }
  }

  return (
    <section id="apps" className="py-20 lg:py-28 bg-soft-bg relative overflow-hidden" ref={ref}>
      {/* Background ambient accents */}
      <div className="absolute top-0 right-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-80 h-80 bg-primary-light/50 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary-light text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-4 border border-primary/20">
            <Smartphone size={14} /> Mobile App Development
          </span>
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-main-text mb-4">
            Next-Gen Mobile Apps{' '}
            <span className="font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal">
              built for Scale.
            </span>
          </h2>
          <p className="text-secondary-text max-w-3xl mx-auto text-base sm:text-lg">
            Explore live UI screenshots of our custom mobile applications built for high retention, speed, and scale across iOS and Android.
          </p>
        </motion.div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 lg:gap-4 mb-10 sm:mb-14">
          {[
            { label: 'iOS (Swift & SwiftUI)', icon: Apple },
            { label: 'Android (Kotlin)', icon: Smartphone },
            { label: 'Flutter (Cross-Platform)', icon: Layers },
            { label: 'React Native', icon: Cpu },
            { label: 'Push Notifications', icon: Bell },
            { label: 'Biometric Security', icon: Shield },
          ].map((item, idx) => (
            <div
              key={idx}
              className="flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1.5 sm:py-2 bg-white rounded-full border border-border shadow-sm text-xs sm:text-sm font-semibold text-main-text"
            >
              <item.icon size={14} className="text-primary flex-shrink-0" />
              <span className="whitespace-nowrap">{item.label}</span>
            </div>
          ))}
        </div>

        {/* App Mockups Carousel */}
        <div className="relative">
          <button
            onClick={() => scroll(-1)}
            className="absolute left-0 top-[42%] -translate-y-1/2 -translate-x-3 sm:-translate-x-5 z-20 w-11 h-11 bg-white shadow-xl rounded-full flex items-center justify-center hover:bg-primary hover:text-white transition-all text-primary border border-border hidden md:flex cursor-pointer"
            aria-label="Previous app"
          >
            <ChevronLeft size={22} />
          </button>

          <div
            ref={carouselRef}
            className="flex gap-6 sm:gap-8 overflow-x-auto scrollbar-hide snap-x snap-mandatory pt-8 pb-10 px-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {appProjects.map((app, index) => {
              const floatClass = index % 3 === 0 ? 'animate-phone-float-1' : index % 3 === 1 ? 'animate-phone-float-2' : 'animate-phone-float-3'
              const sheenClass = index % 3 === 0 ? 'animate-screen-sheen' : index % 3 === 1 ? 'animate-screen-sheen-2' : 'animate-screen-sheen-3'

              return (
                <motion.div
                  key={app.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex-none snap-center group cursor-pointer"
                  onClick={() => onQuoteClick(app)}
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
                            src={app.screenshot}
                            alt={app.title}
                            className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                            loading="lazy"
                            onError={(e) => {
                              const cur = e.currentTarget.src
                              if (cur.endsWith('.png')) {
                                e.currentTarget.src = cur.replace('.png', '.svg')
                              }
                            }}
                          />

                          {/* Dynamic Glass Sheen Light Sweep */}
                          <div className={`absolute -inset-full bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none z-10 ${sheenClass}`} />

                          {/* Simulated Live User Tap Indicator */}
                          <div className="absolute top-[36%] right-[22%] z-10 pointer-events-none">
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
                              <span className="text-[9.5px] font-bold text-white truncate">{app.liveStatus}</span>
                            </div>
                            <span className="text-[7.5px] font-extrabold text-primary-light uppercase tracking-wider pl-1.5 whitespace-nowrap bg-primary/30 px-1.5 py-0.5 rounded-full border border-primary/40">
                              LIVE
                            </span>
                          </div>

                          {/* Home Indicator Bar */}
                          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 w-24 h-1 bg-white/40 rounded-full pointer-events-none" />

                          {/* Subtle Glass Glare */}
                          <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 opacity-60 pointer-events-none" />

                          {/* Hover Overlay with "Build Similar App" CTA */}
                          <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col items-center justify-center gap-3 z-30 p-4 text-center">
                            <div className="px-5 py-3 bg-primary text-white text-xs font-bold rounded-full shadow-2xl flex items-center gap-2 transform scale-90 group-hover:scale-100 transition-all duration-300">
                              <span>Build Similar App</span>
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
                    {app.title}
                  </h3>
                  <div className="flex items-center justify-center gap-2 text-xs text-secondary-text font-medium mt-1">
                    <span>{app.category}</span>
                    <span>•</span>
                    <span className="text-amber-500 font-bold">{app.rating}</span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      onQuoteClick(app)
                    }}
                    className="mt-3.5 w-full py-2.5 px-4 rounded-xl bg-primary text-white hover:bg-primary-deep transition-all text-xs font-bold flex items-center justify-center gap-2 shadow-md shadow-primary/25 hover:shadow-primary/40 hover:-translate-y-0.5 cursor-pointer"
                  >
                    <span>Build Similar App</span>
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
            aria-label="Next app"
          >
            <ChevronRight size={22} />
          </button>
        </div>

        {/* Bottom CTA Strip */}
        <div className="mt-14 bg-white rounded-3xl p-6 sm:p-8 border border-border/80 shadow-md flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="text-center sm:text-left">
            <h4 className="font-outfit font-bold text-xl sm:text-2xl text-main-text">
              Have an App Idea in Mind?
            </h4>
            <p className="text-secondary-text text-sm sm:text-base mt-1">
              We turn startup and enterprise app concepts into high-ranking App Store & Google Play products.
            </p>
          </div>
          <button
            onClick={onQuoteClick}
            className="w-full sm:w-auto justify-center px-8 py-3.5 bg-primary text-white font-bold rounded-full hover:bg-primary-deep transition-all shadow-lg shadow-primary/25 hover:-translate-y-0.5 flex-shrink-0 flex items-center gap-2 cursor-pointer"
          >
            Build Your App <ArrowRight size={17} />
          </button>
        </div>

      </div>

      {/* App Screenshot Lightbox Modal */}
      <AnimatePresence>
        {activeApp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
            onClick={() => setActiveApp(null)}
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.92, opacity: 0, y: 20 }}
              className="relative bg-white rounded-3xl overflow-hidden max-w-3xl w-full shadow-2xl border border-border my-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveApp(null)}
                className="absolute top-4 right-4 z-30 w-10 h-10 bg-gray-900/70 hover:bg-gray-900 text-white rounded-full flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

              <div className="grid grid-cols-1 md:grid-cols-12 max-h-[85vh] overflow-y-auto">
                {/* Left: App Screenshot Preview */}
                <div className="md:col-span-6 bg-gradient-to-br from-[#1E232E] to-[#12141A] p-6 sm:p-8 flex items-center justify-center">
                  <div className="relative w-56 sm:w-64 select-none">
                    {/* Buttons */}
                    <div className="absolute -left-[2.5px] top-16 w-[2.5px] h-6 bg-slate-600 rounded-l-sm" />
                    <div className="absolute -left-[2.5px] top-25 w-[2.5px] h-9 bg-slate-600 rounded-l-sm" />
                    <div className="absolute -right-[2.5px] top-22 w-[2.5px] h-12 bg-slate-600 rounded-r-sm" />

                    {/* Bezel */}
                    <div className="rounded-[2.8rem] p-[6px] bg-gradient-to-b from-[#404654] via-[#242935] to-[#12141B] shadow-[0_25px_60px_-10px_rgba(0,0,0,0.6)]">
                      <div className="rounded-[2.4rem] p-[2px] bg-black">
                        <div className="relative w-full aspect-[9/19.5] rounded-[2.2rem] overflow-hidden bg-gray-950 shadow-inner">
                          <img
                            src={activeApp.screenshot}
                            alt={activeApp.title}
                            className="w-full h-full object-cover object-top"
                            onError={(e) => {
                              const cur = e.currentTarget.src
                              if (cur.endsWith('.png')) {
                                e.currentTarget.src = cur.replace('.png', '.svg')
                              }
                            }}
                          />
                          {/* Dynamic Island */}
                          <div className="absolute top-2 left-1/2 -translate-x-1/2 z-20 w-20 h-4 bg-black rounded-full flex items-center justify-between px-2 shadow-md border border-white/5 pointer-events-none">
                            <div className="w-2 h-2 rounded-full bg-[#111319] border border-gray-800" />
                            <div className="w-1.5 h-1.5 rounded-full bg-[#111319] border border-gray-800" />
                          </div>
                          {/* Home Bar */}
                          <div className="absolute bottom-1.5 left-1/2 -translate-x-1/2 z-20 w-20 h-1 bg-white/40 rounded-full pointer-events-none" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right: App Details */}
                <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between bg-white">
                  <div>
                    <span className="inline-block px-3 py-1 bg-primary-light text-primary rounded-full text-xs font-bold uppercase tracking-wider mb-3">
                      {activeApp.tag} • {activeApp.category}
                    </span>
                    <h3 className="font-outfit font-extrabold text-2xl sm:text-3xl text-main-text leading-tight mb-3">
                      {activeApp.title}
                    </h3>
                    <p className="text-secondary-text text-sm sm:text-base leading-relaxed mb-6">
                      {activeApp.description}
                    </p>

                    <div className="grid grid-cols-2 gap-3 mb-6">
                      <div className="bg-soft-bg p-3.5 rounded-2xl border border-border text-center">
                        <p className="text-xs text-secondary-text font-medium">Ratings</p>
                        <p className="font-outfit font-extrabold text-lg text-main-text mt-0.5">{activeApp.rating}</p>
                      </div>
                      <div className="bg-soft-bg p-3.5 rounded-2xl border border-border text-center">
                        <p className="text-xs text-secondary-text font-medium">User Base</p>
                        <p className="font-outfit font-extrabold text-lg text-main-text mt-0.5">{activeApp.downloads}</p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3 pt-4 border-t border-border">
                    <button
                      onClick={() => { setActiveApp(null); onQuoteClick(); }}
                      className="w-full py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-primary-deep transition-all text-center text-sm shadow-lg shadow-primary/25 cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Request Similar App</span>
                      <ArrowRight size={16} />
                    </button>
                    <button
                      onClick={() => setActiveApp(null)}
                      className="w-full py-2.5 border border-border text-secondary-text font-semibold rounded-xl hover:bg-gray-50 transition-colors text-xs cursor-pointer"
                    >
                      Close Preview
                    </button>
                  </div>
                </div>
              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
