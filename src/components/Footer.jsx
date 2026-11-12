import React from 'react'
import { Instagram, Linkedin, Youtube, Mail, MapPin } from 'lucide-react'

const quickLinks = [
  { label: 'Home', to: 'home' },
  { label: 'Services', to: 'services' },
  { label: 'Websites', to: 'showcase' },
  { label: 'Mobile Apps', to: 'apps' },
  { label: 'AI Automation', to: 'ai' },
  { label: 'About Us', to: 'about' },
  { label: 'Testimonials', to: 'testimonials' },
  { label: 'Contact', to: 'cta' },
]

const serviceLinks = [
  'Website Development',
  'Mobile App Development',
  'AI & Workflow Automation',
  'E-Commerce Solutions',
  'UI/UX Design',
  'Maintenance & Support',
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
  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <footer className="bg-gradient-to-br from-primary to-primary-deep text-white">
      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1 - Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-white rounded-xl overflow-hidden flex items-center justify-center p-1 shadow-sm">
                <img
                  src="/images/logo.png"
                  alt="ORVANTA"
                  className="w-full h-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none'
                    if (e.currentTarget.nextElementSibling) e.currentTarget.nextElementSibling.style.display = 'block'
                  }}
                />
                <span className="hidden text-primary font-outfit font-extrabold text-lg">O</span>
              </div>
              <span className="font-outfit font-bold text-xl">ORVANTA</span>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              ORVANTA helps businesses build modern digital experiences through creative design and reliable web development.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 bg-white/10 hover:bg-white text-white hover:text-primary rounded-xl flex items-center justify-center transition-all duration-300 shadow-sm hover:scale-110"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="font-outfit font-bold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.to}>
                  <button
                    onClick={() => scrollTo(link.to)}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Services */}
          <div>
            <h3 className="font-outfit font-bold text-lg mb-4">Services</h3>
            <ul className="space-y-2.5">
              {serviceLinks.map((service) => (
                <li key={service}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-white/70 hover:text-white transition-colors text-sm"
                  >
                    {service}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="font-outfit font-bold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-white/60 mt-0.5 flex-shrink-0" />
                <a
                  href="mailto:contactorvanta@gmail.com"
                  className="text-white/70 hover:text-white transition-colors text-sm"
                >
                  contactorvanta@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-white/60 mt-0.5 flex-shrink-0" />
                <span className="text-white/70 text-sm">India</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-white/50 text-sm">
              &copy; 2026 ORVANTA. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-white/50 hover:text-white/80 text-sm transition-colors">Privacy Policy</a>
              <a href="#" className="text-white/50 hover:text-white/80 text-sm transition-colors">Terms & Conditions</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
