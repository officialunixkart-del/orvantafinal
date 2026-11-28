import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Zap,
  Check,
  Award,
  Star,
  Clock,
  ShieldCheck,
  MessageSquareHeart,
  Rocket,
} from 'lucide-react'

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
      {/* Subtle Ambient Rose Glow */}
      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.35, 0.55, 0.35] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[520px] h-[220px] bg-primary/[0.05] rounded-full blur-3xl pointer-events-none"
      />

      <motion.div
        initial={{ opacity: 0, y: 36 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[920px] mx-auto relative flex justify-center"
      >
        {/* Outer Concentric Orbital Container */}
        <div className="relative w-full max-w-[780px] h-[260px] sm:h-[350px] md:h-[395px] flex items-end justify-center">
          {/* Animated SVG Concentric Arcs + Traveling Energy Pulses */}
          <svg
            viewBox="0 0 780 395"
            fill="none"
            className="absolute inset-0 w-full h-full pointer-events-none overflow-visible"
            preserveAspectRatio="xMidYMax meet"
          >
            <defs>
              <linearGradient id="orvanta-arc-grad" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F3DDE4" />
                <stop offset="50%" stopColor="#D9104C" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#F3DDE4" />
              </linearGradient>
              <radialGradient id="comet-glow">
                <stop offset="0%" stopColor="#D9104C" stopOpacity="1" />
                <stop offset="50%" stopColor="#D9104C" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#D9104C" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Outer Semicircle Path */}
            <path
              id="outer-orbit-path"
              d="M 10 395 A 380 380 0 0 1 770 395"
              stroke="#EFE3E7"
              strokeWidth="1.25"
            />
            {/* Animated dashed shimmer on outer arc */}
            <path
              d="M 10 395 A 380 380 0 0 1 770 395"
              stroke="url(#orvanta-arc-grad)"
              strokeWidth="1.8"
              strokeDasharray="90 260"
              strokeLinecap="round"
            >
              <animate
                attributeName="stroke-dashoffset"
                from="350"
                to="0"
                dur="7s"
                repeatCount="indefinite"
              />
            </path>
            {/* Outer Orbit Traveling Dot */}
            <circle r="4.5" fill="#D9104C">
              <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
                <mpath href="#outer-orbit-path" />
              </animateMotion>
            </circle>
            <circle r="11" fill="url(#comet-glow)">
              <animateMotion dur="9s" repeatCount="indefinite" rotate="auto">
                <mpath href="#outer-orbit-path" />
              </animateMotion>
            </circle>

            {/* Inner Semicircle Path */}
            <path
              id="inner-orbit-path"
              d="M 115 395 A 275 275 0 0 1 665 395"
              stroke="#EFE3E7"
              strokeWidth="1.25"
            />
            {/* Inner Orbit Traveling Dot (reverse feel via different speed) */}
            <circle r="3.5" fill="#B90D40" opacity="0.85">
              <animateMotion dur="6.5s" repeatCount="indefinite" keyPoints="1;0" keyTimes="0;1" calcMode="linear">
                <mpath href="#inner-orbit-path" />
              </animateMotion>
            </circle>
          </svg>

          {/* Outer Arc Floating Badges */}
          {/* Top Center Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={inView ? { opacity: 1, y: [0, -4, 0] } : {}}
            transition={{
              opacity: { delay: 0.15, duration: 0.5 },
              y: { delay: 0.4, duration: 4, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.06, y: -6 }}
            className="absolute top-0 left-1/2 -translate-x-1/2 inline-flex items-center gap-1.5 px-3.5 sm:px-4 py-1.5 bg-white/95 backdrop-blur-md rounded-full border border-border shadow-[0_8px_24px_rgba(56,42,48,0.07)] text-[11px] sm:text-xs font-semibold text-main-text whitespace-nowrap cursor-default"
          >
            <Award size={13} className="text-primary" />
            <span>5+ yrs experience</span>
          </motion.div>

          {/* Left Highlighted Pill (ORVANTA Primary Light + Live Pulse) */}
          <motion.div
            initial={{ opacity: 0, x: -14 }}
            animate={inView ? { opacity: 1, x: 0, y: [0, -5, 0] } : {}}
            transition={{
              opacity: { delay: 0.25, duration: 0.5 },
              x: { delay: 0.25, duration: 0.5 },
              y: { delay: 0.8, duration: 4.5, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.07 }}
            className="hidden sm:inline-flex items-center gap-2 absolute top-[45%] left-0 -translate-x-1/4 px-4 py-1.5 bg-primary-light/95 backdrop-blur-md text-primary rounded-full border border-primary/25 shadow-[0_8px_24px_rgba(217,16,76,0.16)] text-xs font-bold whitespace-nowrap cursor-default"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
            </span>
            <Rocket size={13} className="text-primary" />
            <span>Site launched</span>
          </motion.div>

          {/* Top-Right Pill */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={inView ? { opacity: 1, x: 0, y: [0, -4, 0] } : {}}
            transition={{
              opacity: { delay: 0.3, duration: 0.5 },
              x: { delay: 0.3, duration: 0.5 },
              y: { delay: 1.1, duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.06 }}
            className="hidden sm:inline-flex items-center gap-1.5 absolute top-[18%] right-[5%] px-3.5 py-1.5 bg-white/95 backdrop-blur-md rounded-full border border-border shadow-[0_8px_24px_rgba(56,42,48,0.07)] text-xs font-semibold text-main-text whitespace-nowrap cursor-default"
          >
            <Star size={13} className="text-primary fill-primary" />
            <span>5.0 reviews</span>
          </motion.div>

          {/* Bottom-Right Pill */}
          <motion.div
            initial={{ opacity: 0, x: 14 }}
            animate={inView ? { opacity: 1, x: 0, y: [0, -4, 0] } : {}}
            transition={{
              opacity: { delay: 0.4, duration: 0.5 },
              x: { delay: 0.4, duration: 0.5 },
              y: { delay: 1.4, duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.06 }}
            className="hidden sm:inline-flex items-center gap-1.5 absolute bottom-[18%] right-0 translate-x-1/4 px-3.5 py-1.5 bg-white/95 backdrop-blur-md rounded-full border border-border shadow-[0_8px_24px_rgba(56,42,48,0.07)] text-xs font-semibold text-main-text whitespace-nowrap cursor-default"
          >
            <MessageSquareHeart size={13} className="text-primary" />
            <span>Replies fast</span>
          </motion.div>

          {/* Inner Arc Floating Badges & Real Brand Icon Tiles */}
          {/* Inner Left Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: [0, -4, 0] } : {}}
            transition={{
              opacity: { delay: 0.2, duration: 0.5 },
              y: { delay: 0.6, duration: 4.1, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.06 }}
            className="absolute top-[98px] sm:top-[136px] left-[4%] sm:left-[14%] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 bg-white/95 backdrop-blur-md rounded-full border border-border shadow-[0_8px_24px_rgba(56,42,48,0.07)] text-[10px] sm:text-xs font-semibold text-main-text whitespace-nowrap cursor-default"
          >
            <Clock size={12} className="text-primary" />
            <span>Live in weeks</span>
          </motion.div>

          {/* Inner Top-Left Real Next.js Icon Tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1, y: [0, -5, 0] } : {}}
            transition={{
              opacity: { delay: 0.25, duration: 0.5 },
              scale: { delay: 0.25, duration: 0.5 },
              y: { delay: 0.5, duration: 3.6, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.12, rotate: -4 }}
            title="Next.js"
            className="absolute top-[52px] sm:top-[82px] left-[32%] sm:left-[37%] w-9 h-9 sm:w-11 sm:h-11 bg-white rounded-xl border border-border shadow-[0_10px_28px_rgba(56,42,48,0.09)] flex items-center justify-center cursor-default"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 sm:w-6 sm:h-6">
              <circle cx="12" cy="12" r="10.5" fill="#18181B" />
              <path
                d="M8.5 16.5V8.2l8.4 10.6"
                stroke="#FFFFFF"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15.5 8.2v5.3"
                stroke="#FFFFFF"
                strokeWidth="1.7"
                strokeLinecap="round"
              />
            </svg>
          </motion.div>

          {/* Inner Top-Center Real Spinning React Icon Tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1, y: [0, -5, 0] } : {}}
            transition={{
              opacity: { delay: 0.3, duration: 0.5 },
              scale: { delay: 0.3, duration: 0.5 },
              y: { delay: 0.9, duration: 4.3, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.12 }}
            title="React"
            className="hidden sm:flex absolute top-[72px] left-[49%] -translate-x-1/2 w-10 h-10 bg-white rounded-xl border border-border shadow-[0_10px_28px_rgba(56,42,48,0.09)] items-center justify-center cursor-default"
          >
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              viewBox="0 0 24 24"
              className="w-6 h-6"
              fill="none"
            >
              <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
              <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#61DAFB" strokeWidth="1.4" />
              <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.8"
                stroke="#61DAFB"
                strokeWidth="1.4"
                transform="rotate(60 12 12)"
              />
              <ellipse
                cx="12"
                cy="12"
                rx="9.5"
                ry="3.8"
                stroke="#61DAFB"
                strokeWidth="1.4"
                transform="rotate(120 12 12)"
              />
            </motion.svg>
          </motion.div>

          {/* Inner Top-Right Fast Performance Lightning Tile */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            animate={inView ? { opacity: 1, scale: 1, y: [0, -5, 0] } : {}}
            transition={{
              opacity: { delay: 0.35, duration: 0.5 },
              scale: { delay: 0.35, duration: 0.5 },
              y: { delay: 1.2, duration: 3.9, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.12, rotate: 6 }}
            title="Ultra-Fast Performance"
            className="absolute top-[64px] sm:top-[92px] right-[26%] sm:right-[30%] w-9 h-9 sm:w-11 sm:h-11 bg-white rounded-xl border border-border shadow-[0_10px_28px_rgba(217,16,76,0.12)] flex items-center justify-center cursor-default"
          >
            <Zap size={18} className="text-primary fill-primary" />
          </motion.div>

          {/* Inner Right-Mid Pill */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={inView ? { opacity: 1, y: [0, -4, 0] } : {}}
            transition={{
              opacity: { delay: 0.35, duration: 0.5 },
              y: { delay: 1.3, duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
            }}
            whileHover={{ scale: 1.06 }}
            className="absolute top-[112px] sm:top-[170px] right-[4%] sm:right-[13%] inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1 sm:py-1.5 bg-white/95 backdrop-blur-md rounded-full border border-border shadow-[0_8px_24px_rgba(56,42,48,0.07)] text-[10px] sm:text-xs font-semibold text-main-text whitespace-nowrap cursor-default"
          >
            <ShieldCheck size={12} className="text-primary" />
            <span>Clear price</span>
          </motion.div>

          {/* Inner Bottom-Right Check Circle with Live Ripple */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="hidden sm:flex absolute bottom-[22%] right-[12.5%] w-9 h-9 rounded-full bg-primary-light border border-primary/30 text-primary items-center justify-center shadow-sm"
          >
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary/30 opacity-60" />
            <Check size={14} strokeWidth={2.75} className="relative z-10" />
          </motion.div>

          {/* Centered Stats Inside Inner Arc */}
          <div className="relative z-10 w-full max-w-[460px] pb-4 sm:pb-7 px-4 grid grid-cols-3 gap-3 sm:gap-8 text-center">
            {mainStats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 18 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.15 + index * 0.1 }}
                whileHover={{ y: -3 }}
                className="cursor-default"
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
