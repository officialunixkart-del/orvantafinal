import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Zap, Check, Code2 } from 'lucide-react'

const mainStats = [
  { value: 150, suffix: '+', label: 'Projects completed', decimals: 0 },
  { value: 200, suffix: '+', label: 'Happy clients', decimals: 0 },
  { value: 5.0, suffix: '', label: 'Client rating', decimals: 1 },
]

function Counter({ target, suffix, decimals = 0, inView }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 1600
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(decimals > 0 ? Number(start.toFixed(decimals)) : Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, decimals])

  const display = decimals > 0 ? count.toFixed(decimals) : count
  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}

export default function Statistics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      ref={ref}
      className="relative z-10 bg-white pt-14 sm:pt-20 pb-8 sm:pb-12 px-4 sm:px-6 lg:px-12 overflow-hidden"
    >
      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[920px] mx-auto relative flex justify-center"
      >
        {/* Outer Concentric Orbital Arc */}
        <div className="relative w-full max-w-[780px] h-[250px] sm:h-[340px] md:h-[380px] flex items-end justify-center">
          {/* Outer Semicircle Ring */}
          <div className="absolute inset-x-0 top-4 bottom-0 rounded-t-[999px] border border-b-0 border-[#EFE3E7] pointer-events-none" />

          {/* Inner Semicircle Ring */}
          <div className="absolute inset-x-[13%] sm:inset-x-[15%] top-[68px] sm:top-[96px] bottom-0 rounded-t-[999px] border border-b-0 border-[#EFE3E7] pointer-events-none" />

          {/* Outer Arc Floating Badges */}
          {/* Top Center Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 px-3.5 sm:px-4 py-1.5 bg-white rounded-full border border-border shadow-[0_6px_20px_rgba(56,42,48,0.06)] text-[11px] sm:text-xs font-medium text-secondary-text whitespace-nowrap"
          >
            5+ yrs experience
          </motion.div>

          {/* Left Highlighted Pill (ORVANTA Primary Light) */}
          <motion.div
            initial={{ opacity: 0, x: -12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="hidden sm:inline-flex items-center absolute top-[45%] left-0 -translate-x-1/4 px-4 py-1.5 bg-primary-light text-primary rounded-full border border-primary/20 shadow-[0_6px_20px_rgba(217,16,76,0.12)] text-xs font-semibold whitespace-nowrap"
          >
            Site launched
          </motion.div>

          {/* Top-Right Pill */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="hidden sm:inline-flex items-center gap-1 absolute top-[18%] right-[6%] px-3.5 py-1.5 bg-white rounded-full border border-border shadow-[0_6px_20px_rgba(56,42,48,0.06)] text-xs font-medium text-secondary-text whitespace-nowrap"
          >
            <span>5.0</span>
            <span className="text-primary">★</span>
            <span>reviews</span>
          </motion.div>

          {/* Bottom-Right Pill */}
          <motion.div
            initial={{ opacity: 0, x: 12 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="hidden sm:inline-flex items-center absolute bottom-[18%] right-0 translate-x-1/4 px-3.5 py-1.5 bg-white rounded-full border border-border shadow-[0_6px_20px_rgba(56,42,48,0.06)] text-xs font-medium text-secondary-text whitespace-nowrap"
          >
            Replies fast
          </motion.div>

          {/* Inner Arc Floating Badges & Icon Tiles */}
          {/* Inner Left Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="absolute top-[98px] sm:top-[132px] left-[6%] sm:left-[15%] px-3 sm:px-3.5 py-1 sm:py-1.5 bg-white rounded-full border border-border shadow-[0_6px_20px_rgba(56,42,48,0.06)] text-[10px] sm:text-xs font-medium text-secondary-text whitespace-nowrap"
          >
            Live in weeks
          </motion.div>

          {/* Inner Top-Left Icon Tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="absolute top-[52px] sm:top-[76px] left-[36%] sm:left-[40%] w-9 h-9 sm:w-11 sm:h-11 bg-white rounded-xl border border-border shadow-[0_8px_24px_rgba(56,42,48,0.08)] flex items-center justify-center"
          >
            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-main-text text-white flex items-center justify-center">
              <Code2 size={12} />
            </div>
          </motion.div>

          {/* Inner Top-Right Lightning Icon Tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="absolute top-[64px] sm:top-[92px] right-[30%] sm:right-[32%] w-9 h-9 sm:w-11 sm:h-11 bg-white rounded-xl border border-border shadow-[0_8px_24px_rgba(56,42,48,0.08)] flex items-center justify-center"
          >
            <Zap size={18} className="text-primary fill-primary" />
          </motion.div>

          {/* Inner Right-Mid Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35, duration: 0.5 }}
            className="absolute top-[112px] sm:top-[168px] right-[6%] sm:right-[14%] px-3 sm:px-3.5 py-1 sm:py-1.5 bg-white rounded-full border border-border shadow-[0_6px_20px_rgba(56,42,48,0.06)] text-[10px] sm:text-xs font-medium text-secondary-text whitespace-nowrap"
          >
            Clear price
          </motion.div>

          {/* Inner Bottom-Right Check Circle */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="hidden sm:flex absolute bottom-[22%] right-[13%] w-9 h-9 rounded-full bg-primary-light border border-primary/25 text-primary items-center justify-center shadow-sm"
          >
            <Check size={14} strokeWidth={2.5} />
          </motion.div>

          {/* Centered Stats Inside Inner Arc */}
          <div className="relative z-10 w-full max-w-[460px] pb-4 sm:pb-7 px-4 grid grid-cols-3 gap-3 sm:gap-8 text-center">
            {mainStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.1 }}
              >
                <p className="font-outfit text-2xl sm:text-4xl lg:text-[44px] font-extrabold tracking-tight text-main-text leading-none">
                  <Counter
                    target={stat.value}
                    suffix={stat.suffix}
                    decimals={stat.decimals}
                    inView={inView}
                  />
                </p>
                <p className="text-[11px] sm:text-xs lg:text-sm text-secondary-text font-medium mt-2">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  )
}
