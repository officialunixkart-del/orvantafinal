import React, { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, MessageCircle } from 'lucide-react'
import { openWhatsApp, getDefaultMessage } from '../utils/whatsapp'

export default function CTA({ onQuoteClick }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cta" className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16">
        <motion.div
          initial={{ opacity: 0, scale: 0.88, filter: 'blur(10px)' }}
          animate={inView ? { opacity: 1, scale: 1, filter: 'blur(0px)' } : {}}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="relative bg-gradient-to-br from-primary to-primary-deep rounded-3xl p-8 sm:p-12 lg:p-16 text-center overflow-hidden"
        >
          {/* Background decorations */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative z-10">
            <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-3xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-white mb-4">
              Ready to Grow Your Business{' '}
              <span className="font-['Playfair_Display',serif] italic font-semibold text-white/95 tracking-normal">
                Online?
              </span>
            </h2>
            <p className="text-white/80 text-lg max-w-2xl mx-auto mb-8">
              Let's build a stunning website that brings more customers and grows your brand online.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <button
                onClick={onQuoteClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-primary font-bold rounded-full hover:bg-primary-light transition-all duration-300 shadow-lg hover:-translate-y-0.5 cursor-pointer text-sm sm:text-base"
              >
                Get Free Quote <ArrowRight size={18} />
              </button>
              <button
                onClick={() => openWhatsApp(getDefaultMessage())}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-primary transition-all duration-300 cursor-pointer text-sm sm:text-base"
              >
                <MessageCircle size={18} /> Contact Us
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
