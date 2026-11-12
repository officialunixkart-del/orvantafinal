import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Star } from 'lucide-react'
import { testimonialsRow1, testimonialsRow2 } from '../data/testimonials'

function TestimonialPill({ item }) {
  return (
    <div className="bg-white rounded-full py-2.5 sm:py-3.5 px-4 sm:px-6 shadow-[0_4px_20px_rgba(56,42,48,0.06)] border border-[#F3DDE4]/80 flex items-center gap-3 sm:gap-4 hover:shadow-[0_8px_30px_rgba(217,16,76,0.12)] hover:border-primary/30 transition-all duration-300 cursor-pointer flex-shrink-0 max-w-[440px] sm:max-w-[500px]">
      {/* Avatar Image with Fallback */}
      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-sm bg-gradient-to-br from-primary-light to-primary/20 flex items-center justify-center">
        <img
          src={item.avatar}
          alt={item.name}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
          }}
        />
        <span className="font-outfit font-extrabold text-sm text-primary">
          {item.initial}
        </span>
      </div>

      {/* Info: Name + Stars & Review */}
      <div className="overflow-hidden pr-2">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="font-outfit font-bold text-sm sm:text-base text-main-text whitespace-nowrap">
            {item.name}
          </span>
          <div className="flex text-[#FF7A00] fill-[#FF7A00]">
            {[1, 2, 3, 4, 5].map((s) => (
              <Star key={s} size={13} fill="currentColor" />
            ))}
          </div>
        </div>
        <p className="text-xs sm:text-[13px] text-secondary-text truncate max-w-[240px] sm:max-w-[340px] leading-tight">
          {item.review}
        </p>
      </div>
    </div>
  )
}

export default function Testimonials() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  // Duplicate items for continuous seamless loop
  const row1Items = [...testimonialsRow1, ...testimonialsRow1]
  const row2Items = [...testimonialsRow2, ...testimonialsRow2]

  return (
    <section id="testimonials" className="py-20 lg:py-28 bg-soft-bg relative overflow-hidden" ref={ref}>
      {/* Heading */}
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 text-center mb-12 sm:mb-16">
        <motion.div
          initial={{ opacity: 0, rotateX: 18, y: 36 }}
          animate={inView ? { opacity: 1, rotateX: 0, y: 0 } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          style={{ perspective: '800px', transformStyle: 'preserve-3d' }}
        >
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-main-text mb-3">
            Trusted by Ambitious Brands{' '}
            <span className="font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal">
              Worldwide.
            </span>
          </h2>
          <div className="flex items-center justify-center gap-2 text-sm sm:text-base text-secondary-text font-medium">
            <span>Rated</span>
            <span className="font-bold text-main-text flex items-center gap-1">
              4.8 Stars
              <Star size={15} className="text-[#FF7A00] fill-[#FF7A00]" />
            </span>
            <span>by Businesses Across India</span>
          </div>
        </motion.div>
      </div>

      {/* Marquee Wrapper with soft edge gradients */}
      <div className="relative w-full overflow-hidden space-y-5 sm:space-y-6">
        
        {/* Soft edge fade left */}
        <div className="absolute left-0 top-0 bottom-0 w-20 sm:w-44 bg-gradient-to-r from-soft-bg via-soft-bg/80 to-transparent pointer-events-none z-20" />
        
        {/* Soft edge fade right */}
        <div className="absolute right-0 top-0 bottom-0 w-20 sm:w-44 bg-gradient-to-l from-soft-bg via-soft-bg/80 to-transparent pointer-events-none z-20" />

        {/* Top Track: Left to Right */}
        <div className="flex overflow-hidden group">
          <div className="animate-marquee-right flex gap-4 sm:gap-6 py-2 px-2">
            {row1Items.map((item, idx) => (
              <TestimonialPill key={`row1-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>

        {/* Bottom Track: Right to Left */}
        <div className="flex overflow-hidden group">
          <div className="animate-marquee-left flex gap-4 sm:gap-6 py-2 px-2">
            {row2Items.map((item, idx) => (
              <TestimonialPill key={`row2-${item.id}-${idx}`} item={item} />
            ))}
          </div>
        </div>

      </div>
    </section>
  )
}
