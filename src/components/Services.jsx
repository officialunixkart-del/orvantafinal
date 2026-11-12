import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { services } from '../data/services'

export default function Services({ onQuoteClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="services" className="py-16 sm:py-20 lg:py-28 bg-soft-bg relative overflow-hidden" ref={ref}>
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary/[0.03] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[400px] h-[400px] bg-primary-light/50 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(100% 0 0 0)' }}
          animate={inView ? { opacity: 1, clipPath: 'inset(0% 0 0 0)' } : {}}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary-light text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-4 border border-primary/20">
            <Sparkles size={14} className="animate-pulse" /> Our Services
          </span>
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-main-text mb-4">
            End-to-End Digital{' '}
            <span className="font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal">
              Solutions.
            </span>
          </h2>
          <p className="text-secondary-text max-w-2xl mx-auto text-sm sm:text-base lg:text-lg">
            From modern web design and native mobile apps to intelligent AI automation workflows, we engineer digital products that drive measurable business growth.
          </p>
        </motion.div>

        {/* 
          Grid Layout:
          - Mobile: 2 columns (grid-cols-2) with compact spacing
          - Tablet: 2 columns (sm:grid-cols-2)
          - Desktop: 4 columns (lg:grid-cols-4)
        */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 60, scale: 0.95 }}
                animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                onClick={onQuoteClick}
                className="group relative bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-7 shadow-sm hover:shadow-2xl hover:shadow-primary/10 border border-border/80 hover:border-primary/30 transition-all duration-300 hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between overflow-hidden"
              >
                {/* Real-time Glass Sheen light beam sweep animation */}
                <div className="absolute -inset-full bg-gradient-to-r from-transparent via-primary/[0.05] to-transparent pointer-events-none z-10 animate-screen-sheen" />

                <div>
                  {/* Icon with periodic gentle float/scale animation */}
                  <motion.div
                    animate={{ y: [0, -3, 0] }}
                    transition={{
                      repeat: Infinity,
                      duration: 3 + (index % 3),
                      ease: 'easeInOut',
                    }}
                    className="w-11 h-11 sm:w-16 sm:h-16 bg-primary-light rounded-xl sm:rounded-2xl flex items-center justify-center mb-3 sm:mb-5 group-hover:bg-primary transition-all duration-300 group-hover:scale-105 shadow-sm"
                  >
                    <Icon className="text-primary group-hover:text-white transition-colors duration-300 w-5 h-5 sm:w-7 sm:h-7" />
                  </motion.div>

                  <h3 className="font-outfit font-bold text-main-text text-sm sm:text-xl mb-1.5 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {service.title}
                  </h3>

                  <p className="text-secondary-text text-[11px] sm:text-sm leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                    {service.description}
                  </p>
                </div>
                
                {/* Live Action CTA */}
                <div className="flex items-center gap-1 sm:gap-1.5 text-[10px] sm:text-xs font-bold text-primary pt-2.5 sm:pt-4 border-t border-border group-hover:gap-2 sm:group-hover:gap-2.5 transition-all">
                  <span>Get Started</span>
                  <ArrowRight className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
