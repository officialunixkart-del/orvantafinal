import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  TrendingUp,
  Star,
  ShieldCheck,
  Lock,
  Zap,
  CheckCircle2,
  Globe2,
  Sparkles,
  Wifi,
  Battery
} from 'lucide-react'

export default function Hero({ onQuoteClick }) {
  const scrollToShowcase = () => {
    const el = document.getElementById('showcase')
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  const [buildStep, setBuildStep] = useState(3)

  useEffect(() => {
    const interval = setInterval(() => {
      setBuildStep((prev) => (prev + 1) % 4)
    }, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center bg-gradient-to-br from-white via-soft-bg to-primary-light/40 overflow-hidden pt-28 pb-16 lg:pt-36 lg:pb-24"
    >
      {/* Ambient backdrop glows */}
      <div className="absolute top-10 right-0 w-[550px] h-[550px] bg-primary/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute -bottom-20 left-0 w-[450px] h-[450px] bg-primary-light/70 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/[0.03] rounded-full blur-[160px] pointer-events-none" />

      {/* Cyber/Tech Grid Net Lines */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(217, 16, 76, 0.07) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(217, 16, 76, 0.07) 1px, transparent 1px)
          `,
          backgroundSize: '48px 48px',
          maskImage: 'radial-gradient(ellipse 85% 65% at 50% 50%, #000 65%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 85% 65% at 50% 50%, #000 65%, transparent 100%)',
        }}
      />

      <div className="w-full max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        <div className="flex flex-col lg:grid lg:grid-cols-12 gap-12 lg:gap-8 xl:gap-14 items-center">

          {/* ── LEFT COLUMN: Hero Copy & Actions ── */}
          <motion.div
            initial={{ opacity: 0, x: -50, filter: 'blur(8px)' }}
            animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 xl:col-span-5 text-center lg:text-left w-full"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-light border border-primary/20 text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-5 shadow-xs">
              <span>Websites &bull; Mobile Apps &bull; Digital Platforms</span>
            </div>

            <h1 className="font-['Plus_Jakarta_Sans',sans-serif] text-[2.25rem] sm:text-4xl lg:text-5xl xl:text-[3.55rem] font-[800] leading-[1.08] tracking-[-0.035em] text-main-text mb-5">
              Build Websites &amp; Apps.{' '}
              <span className="block mt-1 sm:mt-1.5 font-['Plus_Jakarta_Sans',sans-serif] text-main-text">
                Scale Everywhere.
              </span>
              <span className="block mt-1.5 sm:mt-2 font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal text-[0.92em]">
                Grow on autopilot.
              </span>
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-secondary-text leading-relaxed mb-7 max-w-xl mx-auto lg:mx-0">
              ORVANTA builds fast, modern, and high-converting websites, mobile apps, and intelligent AI automation systems for businesses worldwide.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mb-8 justify-center lg:justify-start">
              <button
                onClick={onQuoteClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 bg-primary text-white font-bold rounded-full hover:bg-primary-deep transition-all duration-300 shadow-xl shadow-primary/30 hover:shadow-primary/50 hover:-translate-y-1 text-sm sm:text-base cursor-pointer"
              >
                Get Free Quote <ArrowRight size={19} />
              </button>
              <button
                onClick={scrollToShowcase}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 sm:px-8 sm:py-4 border-2 border-primary text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300 hover:-translate-y-1 text-sm sm:text-base cursor-pointer"
              >
                View Our Work <ArrowRight size={19} />
              </button>
            </div>

            {/* Happy Clients Bar */}
            <div className="flex items-center gap-3 sm:gap-5 pt-3 sm:pt-4 border-t border-border/80 justify-center lg:justify-start">
              <div className="flex -space-x-2 sm:-space-x-3">
                {[
                  { name: 'Rahul', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&auto=format&fit=crop&q=80' },
                  { name: 'Pooja', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=120&auto=format&fit=crop&q=80' },
                  { name: 'Amit', img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&auto=format&fit=crop&q=80' },
                  { name: 'Priya', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=120&auto=format&fit=crop&q=80' },
                ].map((item, i) => (
                  <div key={i} className="w-8 h-8 sm:w-11 sm:h-11 rounded-full border-2 border-white shadow-md overflow-hidden bg-primary-light flex-shrink-0">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover" loading="lazy" />
                  </div>
                ))}
              </div>
              <div className="text-left">
                <div className="flex items-center gap-1 sm:gap-1.5">
                  <div className="flex text-amber-400">
                    {[1,2,3,4,5].map((s) => <Star key={s} className="w-3 h-3 sm:w-3.5 sm:h-3.5 fill-current" />)}
                  </div>
                  <span className="text-xs sm:text-sm font-extrabold text-main-text">4.9/5.0</span>
                </div>
                <p className="text-[10px] sm:text-xs text-secondary-text font-medium mt-0.5">
                  <strong className="text-main-text font-bold">200+ Happy Clients</strong> worldwide
                </p>
              </div>
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN: Hyper-Realistic MacBook Pro & iPhone 16 Pro Showcase ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 30, filter: 'blur(10px)' }}
            animate={{ opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            className="lg:col-span-6 xl:col-span-7 relative flex justify-center lg:justify-end items-center w-full"
          >
            {/* Outer Stage Container — Generously sized with crisp proportions */}
            <div className="relative select-none w-full max-w-[340px] sm:max-w-[480px] md:max-w-[560px] lg:max-w-[720px] xl:max-w-[780px]">

              {/* ══════════════════════════════════════════════
                  REALISTIC MACBOOK PRO 16" (Space Black Metal)
              ══════════════════════════════════════════════ */}
              <div className="relative rounded-t-[1.6rem] sm:rounded-t-[2.2rem] p-[8px] sm:p-[11px] pb-1 bg-gradient-to-b from-[#343842] via-[#21242c] to-[#14161c] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.65),0_0_0_1px_rgba(255,255,255,0.18)] ring-1 ring-black/80">

                {/* Display Bezel Frame (Rubber Gasket Rim) */}
                <div className="rounded-t-[1.3rem] sm:rounded-t-[1.9rem] p-[2.5px] sm:p-[3.5px] pb-0 bg-[#0A0C10] shadow-inner">

                  {/* MacBook Camera Notch */}
                  <div className="absolute top-[8px] sm:top-[11px] left-1/2 -translate-x-1/2 z-40 flex items-center justify-center">
                    <div className="w-16 sm:w-24 h-2.5 sm:h-3.5 bg-[#0A0C10] rounded-b-md flex items-center justify-center gap-1.5 px-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#1A1F2C] border border-[#2A3245] flex items-center justify-center">
                        <div className="w-0.5 h-0.5 rounded-full bg-blue-500" />
                      </div>
                      <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                  </div>

                  {/* Liquid Retina XDR Screen */}
                  <div className="relative w-full aspect-[16/10] bg-gradient-to-br from-white via-soft-bg to-primary-light/35 rounded-t-xl sm:rounded-t-[1.6rem] overflow-hidden flex flex-col shadow-inner">

                    {/* Realistic Specular Glass Sheen Sweep */}
                    <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/35 to-transparent pointer-events-none z-30 animate-screen-sheen" />

                    {/* macOS Safari Browser Chrome Bar */}
                    <div className="bg-[#F3F4F6]/95 backdrop-blur-md px-3 sm:px-4 py-1.5 sm:py-2 border-b border-gray-200/90 flex items-center justify-between gap-2 relative z-20 flex-shrink-0">
                      {/* Window Controls */}
                      <div className="flex items-center gap-1.5">
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FF5F56] border border-[#E0443E] shadow-2xs" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#FFBD2E] border border-[#DEA123] shadow-2xs" />
                        <div className="w-2.5 h-2.5 rounded-full bg-[#27C93F] border border-[#1AAB29] shadow-2xs" />
                      </div>

                      {/* Safari Pill URL Bar */}
                      <div className="flex-1 max-w-[200px] sm:max-w-xs bg-white rounded-full px-3 py-0.5 text-[9px] sm:text-[11px] text-gray-700 font-mono flex items-center justify-center gap-2 border border-gray-200 shadow-2xs">
                        <Lock size={10} className="text-emerald-500" />
                        <span className="font-semibold text-emerald-600">orvanta.com</span>
                        <span className="text-gray-300">|</span>
                        <span className="text-primary font-sans font-bold text-[8.5px] sm:text-[10px] flex items-center gap-0.5">
                          <Sparkles size={9} /> Live
                        </span>
                      </div>

                      {/* Latency & Status Indicator */}
                      <div className="flex items-center gap-1.5 text-[8.5px] sm:text-[10px] text-emerald-600 font-mono bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                        <span className="font-bold">24ms</span>
                      </div>
                    </div>

                    {/* Web Studio Content inside Screen */}
                    <div className="flex-1 p-3 sm:p-5 flex flex-col justify-between overflow-hidden relative z-10">

                      {/* Mini Studio Header */}
                      <div className="flex items-center justify-between pb-2 border-b border-gray-200/75">
                        <div className="flex items-center gap-2">
                          <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-primary flex items-center justify-center shadow-xs">
                            <span className="text-white font-extrabold text-[9px] sm:text-[11px]">O</span>
                          </div>
                          <span className="font-outfit font-extrabold text-xs sm:text-sm text-main-text tracking-tight">ORVANTA</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="hidden sm:inline-flex px-2 py-0.5 rounded-full bg-primary/10 text-primary text-[9px] font-bold">
                            Live Build Engine
                          </span>
                          <div className="px-2.5 py-1 bg-primary text-white text-[8px] sm:text-[10px] font-bold rounded-full shadow-xs">
                            Get Quote
                          </div>
                        </div>
                      </div>

                      {/* Main Studio Grid */}
                      <div className="grid grid-cols-12 gap-3 sm:gap-4 items-center my-auto py-1">
                        
                        {/* Left Side: Headline & Live Metric Cards */}
                        <div className="col-span-7 space-y-2">
                          <motion.div
                            key={`step-badge-${buildStep}`}
                            initial={{ opacity: 0, y: -4 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary-light border border-primary/20 rounded-full text-primary text-[8px] sm:text-[10px] font-bold"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-ping" />
                            <span>{buildStep === 3 ? 'STAGE 4: PRODUCTION VERIFIED' : `BUILD STEP ${buildStep + 1} OF 4`}</span>
                          </motion.div>

                          <h3 className="font-outfit font-extrabold text-xs sm:text-base lg:text-lg text-main-text leading-tight">
                            High-Converting <span className="text-primary">Digital Platforms</span>
                          </h3>

                          <p className="text-[8.5px] sm:text-[11px] text-secondary-text leading-tight line-clamp-2">
                            Engineered with React 19, sub-second latency, and mobile-first responsive architecture.
                          </p>

                          <div className="flex gap-2 pt-0.5">
                            <div className="bg-white/95 backdrop-blur-xs border border-border rounded-xl px-2.5 py-1 text-center shadow-xs">
                              <p className="font-outfit font-extrabold text-[10px] sm:text-xs text-main-text">+180%</p>
                              <p className="text-[7.5px] sm:text-[9px] text-secondary-text font-medium">Conversion</p>
                            </div>
                            <div className="bg-white/95 backdrop-blur-xs border border-border rounded-xl px-2.5 py-1 text-center shadow-xs">
                              <div className="flex items-center gap-1 justify-center">
                                <CheckCircle2 size={10} className="text-emerald-500" />
                                <p className="font-outfit font-extrabold text-[10px] sm:text-xs text-main-text">100%</p>
                              </div>
                              <p className="text-[7.5px] sm:text-[9px] text-secondary-text font-medium">Responsive</p>
                            </div>
                          </div>
                        </div>

                        {/* Right Side: Analytics & Deployment Pulse Card */}
                        <div className="col-span-5 bg-white/95 backdrop-blur-sm rounded-2xl p-2.5 sm:p-3.5 border border-border/80 shadow-md space-y-2 overflow-hidden relative">
                          <div className="flex items-center justify-between pb-1 border-b border-gray-100">
                            <div>
                              <p className="text-[7.5px] sm:text-[9px] text-secondary-text font-medium">Speed Score</p>
                              <p className="font-outfit font-extrabold text-[10px] sm:text-xs text-main-text">99/100 Live</p>
                            </div>
                            <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-lg bg-emerald-50 text-emerald-500 flex items-center justify-center">
                              <TrendingUp size={12} />
                            </div>
                          </div>

                          {/* Pulsating Bar Chart */}
                          <div className="flex items-end gap-1 h-8 sm:h-11">
                            {[38, 56, 48, 76, 68, 88, 100].map((h, i) => (
                              <div key={i} className="flex-1 bg-gray-100 rounded-t-sm overflow-hidden flex items-end h-full">
                                <motion.div
                                  animate={{ height: buildStep >= 1 ? `${h}%` : `${h * 0.45}%` }}
                                  transition={{ duration: 0.5, delay: i * 0.04 }}
                                  className={`w-full rounded-t-sm ${i < 3 ? 'bg-gray-300' : i < 5 ? 'bg-primary/60' : 'bg-primary'}`}
                                />
                              </div>
                            ))}
                          </div>

                          <div className="flex items-center justify-between pt-0.5 border-t border-gray-100 text-[7.5px] sm:text-[9px] text-secondary-text">
                            <span className="text-emerald-600 font-bold flex items-center gap-1">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                              Active SLA
                            </span>
                            <span className="font-semibold text-main-text">99.9%</span>
                          </div>
                        </div>

                      </div>

                      {/* Bottom Trust & Verification Footer */}
                      <div className="pt-2 border-t border-gray-200/80 flex items-center justify-between text-[7.5px] sm:text-[9.5px] text-secondary-text">
                        <div className="flex items-center gap-1.5 text-emerald-600 font-bold">
                          <CheckCircle2 size={11} className="text-emerald-500" />
                          <span>Enterprise Code &bull; SEO Optimized</span>
                        </div>
                        <div className="flex items-center gap-2 sm:gap-3">
                          <span className="flex items-center gap-1">
                            <Lock size={9} className="text-primary" /> 256-bit SSL
                          </span>
                          <span className="text-amber-500 font-bold">★ 4.9 TrustScore</span>
                        </div>
                      </div>

                    </div>
                  </div>
                </div>
              </div>

              {/* MacBook Machined Aluminum Base with Display Hinge & Notch */}
              <div className="w-[103%] -ml-[1.5%] h-3.5 sm:h-5 bg-gradient-to-b from-[#3A3F4B] via-[#222631] to-[#12141A] rounded-b-xl sm:rounded-b-2xl shadow-[0_20px_45px_rgba(0,0,0,0.65)] border-t border-white/25 flex items-center justify-center relative z-10">
                {/* CNC Center Thumb Notch for opening lid */}
                <div className="w-16 sm:w-24 h-1 sm:h-1.5 bg-[#0A0C10] rounded-b-md border-t border-white/10 shadow-inner" />
              </div>

              {/* Ambient reflection underneath laptop base */}
              <div className="w-[92%] mx-auto h-4 bg-primary/25 rounded-full blur-xl -mt-1 pointer-events-none" />

              {/* ══════════════════════════════════════════════
                  REALISTIC IPHONE 16 PRO (Natural Titanium)
              ══════════════════════════════════════════════ */}
              <motion.div
                initial={{ opacity: 0, y: 25, x: 20 }}
                animate={{ opacity: 1, y: 0, x: 0 }}
                transition={{ delay: 0.45, duration: 0.8 }}
                className="absolute right-[-4px] sm:right-[-16px] lg:right-[-24px] bottom-[-10px] sm:bottom-[-16px] lg:bottom-[-20px] w-[110px] sm:w-[150px] lg:w-[178px] z-30 select-none animate-phone-float-2"
              >
                {/* Hardware Side Buttons with Metallic Chamfers */}
                <div className="absolute -left-[2.5px] top-12 sm:top-16 w-[2.5px] h-4 sm:h-6 bg-gradient-to-r from-slate-400 to-slate-600 rounded-l-xs" />
                <div className="absolute -left-[2.5px] top-20 sm:top-26 w-[2.5px] h-7 sm:h-10 bg-gradient-to-r from-slate-400 to-slate-600 rounded-l-xs" />
                <div className="absolute -left-[2.5px] top-30 sm:top-40 w-[2.5px] h-7 sm:h-10 bg-gradient-to-r from-slate-400 to-slate-600 rounded-l-xs" />
                <div className="absolute -right-[2.5px] top-22 sm:top-28 w-[2.5px] h-9 sm:h-12 bg-gradient-to-l from-slate-400 to-slate-600 rounded-r-xs" />

                {/* Natural Titanium Outer Frame */}
                <div className="relative rounded-[16px] sm:rounded-[22px] lg:rounded-[26px] p-[3.5px] sm:p-[5px] bg-gradient-to-b from-[#565C69] via-[#353A47] to-[#181B24] shadow-[0_20px_50px_-10px_rgba(0,0,0,0.7),0_0_0_1px_rgba(255,255,255,0.22)] ring-1 ring-black/90">

                  {/* Inner Screen Trim */}
                  <div className="rounded-[13px] sm:rounded-[18px] lg:rounded-[22px] p-[1.5px] sm:p-[2px] bg-black">

                    {/* Super Retina XDR OLED Display */}
                    <div className="relative w-full aspect-[9/19.5] bg-gradient-to-b from-soft-bg via-white to-primary-light/45 rounded-[11px] sm:rounded-[16px] lg:rounded-[20px] p-2 sm:p-3 flex flex-col justify-between overflow-hidden shadow-inner">

                      {/* Display Glass Reflection */}
                      <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none z-20 animate-screen-sheen-2" />

                      {/* Dynamic Island Pill with Camera & Sensors */}
                      <div className="w-14 sm:w-20 h-3 sm:h-4 bg-black rounded-full mx-auto mb-1 relative z-30 flex items-center justify-between px-2 shadow-sm border border-white/10">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#181D29] border border-gray-700 flex items-center justify-center">
                          <div className="w-0.5 h-0.5 rounded-full bg-blue-900" />
                        </div>
                        <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                      </div>

                      {/* iOS Status Bar (9:41, Cellular, Wi-Fi, Battery) */}
                      <div className="flex items-center justify-between px-1 text-[7px] sm:text-[9px] font-semibold text-main-text/80 relative z-10">
                        <span>9:41</span>
                        <div className="flex items-center gap-1">
                          <Wifi size={9} />
                          <Battery size={10} className="text-main-text" />
                        </div>
                      </div>

                      {/* App Bar */}
                      <div className="flex items-center justify-between py-1 border-b border-gray-200/75 relative z-10">
                        <div className="flex items-center gap-1">
                          <div className="w-3.5 h-3.5 sm:w-4.5 sm:h-4.5 rounded-full bg-primary flex items-center justify-center font-bold text-[6px] sm:text-[8px] text-white">
                            O
                          </div>
                          <span className="text-[7px] sm:text-[9.5px] font-bold text-main-text font-outfit">ORVANTA</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span className="text-[6px] sm:text-[8px] text-emerald-600 font-mono font-bold">5G Live</span>
                        </div>
                      </div>

                      {/* Mobile App Screen Content */}
                      <div className="flex flex-col justify-between flex-1 py-1 relative z-10">
                        
                        {/* Status Chip */}
                        <div className="text-center py-0.5">
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 bg-primary-light border border-primary/20 rounded-full mb-0.5">
                            <span className="text-[6px] sm:text-[7.5px] text-primary font-extrabold uppercase">
                              {buildStep === 3 ? 'APP READY & LIVE' : 'DEPLOYING APP...'}
                            </span>
                          </div>
                          <p className="font-outfit font-extrabold text-[8px] sm:text-[11px] text-main-text leading-tight">
                            iOS &amp; Android App
                          </p>
                        </div>

                        {/* Interactive Feature Card */}
                        <motion.div
                          animate={{ scale: [0.98, 1, 0.98] }}
                          transition={{ repeat: Infinity, duration: 4 }}
                          className="bg-gradient-to-br from-primary to-primary-deep rounded-xl p-2 sm:p-2.5 shadow-md text-white my-0.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-[6px] sm:text-[7.5px] text-white/80 uppercase tracking-wider font-semibold">QuickCommerce</span>
                            <span className="text-[6px] sm:text-[7.5px] font-extrabold bg-white/20 px-1 py-0.2 rounded-full">v2.4</span>
                          </div>
                          <p className="font-outfit font-extrabold text-[8.5px] sm:text-[12px] leading-tight mt-0.5">
                            Hyperlocal Store
                          </p>
                          <div className="flex items-center justify-between mt-1 pt-1 border-t border-white/20 text-[6.5px] sm:text-[8px]">
                            <span className="text-white/90">1,420+ Orders</span>
                            <span className="text-yellow-200 font-bold">★ 4.9</span>
                          </div>
                        </motion.div>

                        {/* Order Activity Notifications */}
                        <div className="space-y-1 my-0.5">
                          <div className="bg-white/95 backdrop-blur-xs border border-gray-200 p-1 sm:p-1.5 rounded-lg flex items-center justify-between shadow-2xs">
                            <div className="flex items-center gap-1 overflow-hidden">
                              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 flex-shrink-0 animate-ping" />
                              <span className="text-[6px] sm:text-[8px] text-main-text font-medium truncate">Order #9142 Confirmed</span>
                            </div>
                            <span className="text-[5.5px] sm:text-[7px] text-emerald-500 font-bold whitespace-nowrap pl-0.5">Just now</span>
                          </div>
                          <div className="bg-white/95 backdrop-blur-xs border border-gray-200 p-1 sm:p-1.5 rounded-lg flex items-center justify-between shadow-2xs">
                            <div className="flex items-center gap-1 overflow-hidden">
                              <span className="w-1.5 h-1.5 rounded-full bg-primary flex-shrink-0" />
                              <span className="text-[6px] sm:text-[8px] text-main-text font-medium truncate">UPI Payment Received</span>
                            </div>
                            <span className="text-[5.5px] sm:text-[7px] text-primary font-bold whitespace-nowrap pl-0.5">Live</span>
                          </div>
                        </div>

                      </div>

                      {/* Bottom Tab Bar */}
                      <div className="pt-1 border-t border-gray-200/80 flex items-center justify-around text-[6px] sm:text-[8px] text-secondary-text relative z-10 font-semibold">
                        <span className="text-primary font-bold">● Home</span>
                        <span>Orders</span>
                        <span>Cart</span>
                        <span>Profile</span>
                      </div>

                      {/* iOS Home Indicator Bar */}
                      <div className="w-12 sm:w-16 h-1 bg-black/40 rounded-full mx-auto mt-1 relative z-10" />

                    </div>
                  </div>
                </div>
              </motion.div>

              {/* ── Floating Badge 1: 99.9% Uptime (Desktop & Tablet) ── */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7, duration: 0.5 }}
                className="hidden sm:flex absolute top-[-18px] sm:top-[-24px] left-[-10px] sm:left-[-24px] bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3.5 shadow-2xl border border-border items-center gap-2.5 sm:gap-3 z-40 ring-1 ring-black/5"
              >
                <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center flex-shrink-0">
                  <Zap size={18} className="fill-emerald-500 text-emerald-500" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="text-xs sm:text-sm font-extrabold text-main-text">99.9% Uptime</span>
                    <span className="text-[8.5px] font-bold text-emerald-600 bg-emerald-100 px-1.5 py-0.5 rounded-full">SLA</span>
                  </div>
                  <p className="text-[9px] sm:text-[10px] text-secondary-text font-medium">Ultra-Fast 0.6s CDN Speed</p>
                </div>
              </motion.div>

              {/* ── Floating Badge 2: Bank-Grade Security (Desktop) ── */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.85, duration: 0.5 }}
                className="hidden lg:flex absolute bottom-6 left-[-20px] xl:left-[-32px] bg-white/95 backdrop-blur-md rounded-2xl p-2.5 sm:p-3 shadow-2xl border border-border items-center gap-2.5 z-40 ring-1 ring-black/5"
              >
                <div className="w-8 h-8 rounded-xl bg-primary-light border border-primary/20 text-primary flex items-center justify-center flex-shrink-0">
                  <ShieldCheck size={18} />
                </div>
                <div>
                  <p className="text-[11px] sm:text-xs font-bold text-main-text">Bank-Grade Security</p>
                  <p className="text-[9px] text-secondary-text">256-bit SSL &bull; ISO Verified</p>
                </div>
              </motion.div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
