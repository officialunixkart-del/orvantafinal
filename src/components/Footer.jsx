import React, { useState, useEffect } from 'react'
import {
  Instagram,
  Linkedin,
  Youtube,
  ArrowUp,
  ArrowRight,
  Check,
  Shield,
  FileText,
  Globe,
  ExternalLink,
} from 'lucide-react'
import { openWhatsApp, getDefaultMessage } from '../utils/whatsapp'

const serviceItems = [
  { label: 'Websites & 3D Web Apps', to: 'showcase' },
  { label: 'Mobile Apps (iOS & Android)', to: 'apps' },
  { label: 'AI Automation & Chatbots', to: 'ai' },
  { label: 'Social Media Management', to: 'services' },
]

const directoryItems = [
  { label: 'Our Services', to: 'services' },
  { label: 'About ORVANTA', to: 'about' },
  { label: 'Client Testimonials', to: 'testimonials' },
  { label: 'Get Free Quote', to: 'cta' },
]

const socialLinks = [
  {
    icon: Instagram,
    href: 'https://www.instagram.com/theorvanta/',
    label: 'Instagram (@theorvanta)',
  },
  {
    icon: Youtube,
    href: 'https://www.youtube.com/@theorvanta',
    label: 'YouTube (@theorvanta)',
  },
  {
    icon: Linkedin,
    href: 'https://www.linkedin.com/in/letssachin/recent-activity/all/',
    label: 'LinkedIn (@letssachin)',
  },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const [istTime, setIstTime] = useState('')

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date()
        const formatted = now.toLocaleTimeString('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        })
        setIstTime(`IST ${formatted}`)
      } catch {
        setIstTime('IST LIVE')
      }
    }
    updateClock()
    const timer = setInterval(updateClock, 30000)
    return () => clearInterval(timer)
  }, [])

  const scrollTo = (id) => {
    if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const el = document.getElementById(id)
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY - 84
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' })
  }

  const handleSubscribe = (e) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
    setTimeout(() => setSubscribed(false), 4000)
  }

  return (
    <footer className="relative overflow-hidden bg-[#F7F4F5] text-main-text select-none">
      {/* UPPER CRIMSON-ROSE SECTION (ORVANTA BRAND THEME) */}
      <div className="relative bg-gradient-to-br from-primary via-[#C80E46] to-primary-deep text-white pt-5 sm:pt-7 pb-24 sm:pb-32">
        {/* Subtle Paper Grain Overlay */}
        <div
          className="absolute inset-0 opacity-[0.07] pointer-events-none mix-blend-overlay"
          style={{
            backgroundImage:
              'radial-gradient(rgba(255,255,255,0.9) 1px, transparent 0)',
            backgroundSize: '4px 4px',
          }}
        />

        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16 relative z-10">
          {/* Top Utility Bar */}
          <div className="flex items-center justify-between gap-4 pb-8 sm:pb-10">
            <div className="flex items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => scrollTo('home')}
                aria-label="Back to top"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
              >
                <ArrowUp size={15} />
              </button>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="text-white/85 hover:text-white transition-transform hover:scale-110"
                >
                  <social.icon size={17} />
                </a>
              ))}
            </div>

            <div className="hidden sm:flex items-center justify-center text-white/85">
              <Globe size={18} />
            </div>

            <a
              href="mailto:contactorvanta@gmail.com"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              <span className="truncate max-w-[180px] sm:max-w-none">contactorvanta@gmail.com</span>
              <ExternalLink size={13} className="opacity-80 flex-shrink-0" />
            </a>
          </div>

          {/* Center Newsletter + Flanking Meta */}
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="text-xs sm:text-sm text-white/85 tracking-wide mb-4 font-medium">
              engineering insights &amp; digital growth drops, monthly
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8">
              <span className="hidden md:inline-block text-xs font-semibold tracking-widest text-white/80 uppercase">
                ORVANTA / 2026
              </span>

              <form
                onSubmit={handleSubscribe}
                className="w-full max-w-[330px] bg-white rounded-full p-1.5 pl-5 flex items-center shadow-[0_12px_30px_rgba(0,0,0,0.18)]"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="founder@company.com"
                  className="w-full bg-transparent text-main-text placeholder:text-secondary-text/70 text-sm focus:outline-none"
                  required
                />
                <button
                  type="submit"
                  aria-label="Subscribe"
                  className="w-9 h-9 rounded-full bg-primary hover:bg-primary-deep text-white flex items-center justify-center flex-shrink-0 transition-transform active:scale-95 cursor-pointer"
                >
                  {subscribed ? <Check size={16} /> : <ArrowRight size={16} />}
                </button>
              </form>

              <span className="hidden md:inline-block text-xs font-semibold tracking-widest text-white/80 uppercase">
                {istTime || 'IST LIVE'}
              </span>
            </div>

            {subscribed && (
              <p className="text-xs text-white font-semibold mt-2.5">
                Subscribed! We&apos;ll share our next drop with you.
              </p>
            )}

            {/* Studio Live Status */}
            <div className="mt-5 flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => openWhatsApp(getDefaultMessage())}
                className="inline-flex items-center gap-2 text-xs sm:text-sm text-white/95 hover:text-white font-medium cursor-pointer group"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span>studio system online • direct whatsapp connect</span>
              </button>
              <span className="w-4 h-4 rounded-full bg-white text-primary flex items-center justify-center shadow-sm">
                <Check size={10} strokeWidth={3} />
              </span>
            </div>
          </div>

          {/* Left & Right Link Directories */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-12 items-end">
            {/* Left: Services & Capabilities */}
            <div className="text-center sm:text-left">
              <p className="text-xs text-white/75 mb-3 tracking-wide">services &amp; labs ⌄</p>
              <ul className="space-y-1.5 mb-5">
                {serviceItems.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(item.to)}
                      className="text-sm font-medium text-white/90 hover:text-white hover:underline underline-offset-4 transition-all cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => scrollTo('services')}
                className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-white underline decoration-2 underline-offset-8 hover:text-primary-light transition-colors cursor-pointer"
              >
                capabilities.
              </button>
            </div>

            {/* Right: Studio Directory & Talk */}
            <div className="text-center sm:text-right">
              <p className="text-xs text-white/75 mb-3 tracking-wide">⌄ studio directory</p>
              <ul className="space-y-1.5 mb-5">
                {directoryItems.map((item) => (
                  <li key={item.label}>
                    <button
                      type="button"
                      onClick={() => scrollTo(item.to)}
                      className="text-sm font-medium text-white/90 hover:text-white hover:underline underline-offset-4 transition-all cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={() => openWhatsApp(getDefaultMessage())}
                className="font-outfit text-2xl sm:text-3xl font-bold tracking-tight text-white underline decoration-2 underline-offset-8 hover:text-primary-light transition-colors cursor-pointer"
              >
                talk.
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* TORN / RIPPED PAPER EDGE + 3D PUSHPIN */}
      <div className="relative -mt-16 sm:-mt-24 z-20 pointer-events-none">
        {/* 3D Pushpin centered at the peak of the rip */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-7 sm:-top-9 z-30 flex flex-col items-center">
          {/* Pin Head */}
          <div className="relative w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-gradient-to-br from-[#FF4D79] via-primary to-primary-deep shadow-[0_8px_16px_rgba(0,0,0,0.32)] border border-white/30 flex items-center justify-center">
            <div className="w-3 h-3 sm:w-3.5 sm:h-3.5 rounded-full bg-white/30 -translate-x-1 -translate-y-1 blur-[0.5px]" />
          </div>
          {/* Pin Neck */}
          <div className="w-2.5 sm:w-3 h-3 sm:h-3.5 bg-gradient-to-b from-primary to-primary-deep -mt-1 rounded-b-sm shadow-sm" />
          {/* Metallic Needle */}
          <div className="w-[2px] h-4 sm:h-5 bg-gradient-to-b from-gray-400 to-gray-600" />
          {/* Pin Shadow on Paper */}
          <div className="w-8 h-2 bg-black/15 rounded-full blur-[3px] -mt-0.5 -translate-x-2 rotate-[-12deg]" />
        </div>

        {/* Jagged Torn Paper SVG with Folded Paper Flaps */}
        <svg
          viewBox="0 0 1440 160"
          preserveAspectRatio="none"
          className="w-full h-[76px] sm:h-[125px] lg:h-[145px] block drop-shadow-[0_-6px_12px_rgba(0,0,0,0.16)]"
        >
          {/* Folded Paper Underside Flaps */}
          <polygon points="0,122 52,148 96,108" fill="#E3DFE1" />
          <polygon points="180,95 225,134 275,90" fill="#DDD8DA" />
          <polygon points="420,66 470,96 510,55" fill="#E6E2E4" />
          <polygon points="940,54 988,88 1035,62" fill="#E2DDE0" />
          <polygon points="1170,84 1215,126 1265,92" fill="#DDD8DA" />
          <polygon points="1355,112 1398,144 1440,118" fill="#E4E0E2" />

          {/* Main Torn Off-White Paper Sheet */}
          <path
            d="M0,122 L38,108 L68,125 L108,102 L145,114 L185,92 L228,105 L268,84 L310,95 L350,74 L392,82 L430,62 L475,70 L515,48 L560,58 L605,34 L650,45 L692,22 L720,18 L752,26 L795,46 L840,36 L885,56 L932,48 L975,68 L1018,60 L1065,82 L1110,76 L1155,96 L1200,88 L1248,108 L1292,102 L1338,120 L1382,110 L1440,124 L1440,160 L0,160 Z"
            fill="#F7F4F5"
          />
        </svg>
      </div>

      {/* LOWER PAPER SECTION (OFF-WHITE TEXTURED) */}
      <div className="relative bg-[#F7F4F5] pt-2 sm:pt-4 pb-8">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-8 lg:px-12 xl:px-16">
          {/* Center Brand Identity + Flanking Legal Links */}
          <div className="grid grid-cols-1 sm:grid-cols-3 items-center gap-8 py-6 sm:py-10 text-center">
            {/* Left: Privacy Policy */}
            <div className="order-2 sm:order-1 flex flex-col items-center gap-2">
              <a
                href="#privacy"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('cta')
                }}
                className="text-xs sm:text-sm font-medium text-secondary-text hover:text-primary transition-colors"
              >
                privacy policy
              </a>
              <span className="w-6 h-6 rounded-md bg-main-text text-white flex items-center justify-center shadow-sm">
                <Shield size={12} />
              </span>
            </div>

            {/* Center: Brand Tag + ORVANTA Logo */}
            <div className="order-1 sm:order-2 flex flex-col items-center">
              <div className="inline-flex items-center gap-2 mb-3">
                <span className="text-xs sm:text-sm font-medium text-secondary-text tracking-wide">
                  digital product &amp; ai agency
                </span>
                <span className="px-2 py-0.5 rounded-full bg-black/10 text-[10px] font-bold text-secondary-text">
                  •••
                </span>
              </div>

              <button
                type="button"
                onClick={() => scrollTo('home')}
                className="inline-flex items-center gap-2.5 group cursor-pointer pb-2 border-b-[3px] border-main-text hover:border-primary transition-colors"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-lg overflow-hidden flex items-center justify-center bg-white shadow-sm p-0.5">
                  <img
                    src="/images/logo.png"
                    alt="ORVANTA"
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none'
                    }}
                  />
                </div>
                <span className="font-outfit font-extrabold text-2xl sm:text-3xl tracking-tight text-main-text group-hover:text-primary transition-colors">
                  ORVANTA
                </span>
              </button>
            </div>

            {/* Right: Terms of Service */}
            <div className="order-3 flex flex-col items-center gap-2">
              <a
                href="#terms"
                onClick={(e) => {
                  e.preventDefault()
                  scrollTo('cta')
                }}
                className="text-xs sm:text-sm font-medium text-secondary-text hover:text-primary transition-colors"
              >
                terms of service
              </a>
              <span className="w-6 h-6 rounded-md bg-main-text text-white flex items-center justify-center shadow-sm">
                <FileText size={12} />
              </span>
            </div>
          </div>

          {/* Bottom Copyright Bar */}
          <div className="pt-6 border-t border-black/5 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] sm:text-xs text-secondary-text tracking-wide">
            <p className="font-medium">&copy; 2026 ORVANTA AGENCY. ALL RIGHTS RESERVED.</p>
            <p className="uppercase text-[10px] sm:text-[11px] text-secondary-text/80 text-center">
              CREATIVE TECHNOLOGY &amp; DIGITAL GROWTH AGENCY
            </p>
            <a
              href="mailto:contactorvanta@gmail.com"
              className="font-medium text-main-text hover:text-primary transition-colors"
            >
              contactorvanta@gmail.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
