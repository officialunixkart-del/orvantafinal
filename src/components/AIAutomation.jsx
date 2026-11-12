import React, { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Bot, Sparkles, MessageSquare, Zap, Database, ArrowRight, CheckCircle2, Clock, ShieldAlert, Cpu, Workflow, BarChart3 } from 'lucide-react'

const aiSolutions = [
  {
    icon: MessageSquare,
    title: 'WhatsApp & Web AI Agents',
    badge: '24/7 Live Support',
    description: 'Autonomous customer agents trained on your products, PDFs, and FAQs that converse naturally, capture leads, and close sales around the clock.',
    features: ['Multilingual WhatsApp & Web chat', 'Contextual memory & objection handling', 'Automatic human handoff when required']
  },
  {
    icon: Workflow,
    title: 'CRM & Lead Intake Automations',
    badge: 'Zero Manual Work',
    description: 'Seamless pipelines that capture leads from ads, landing pages, and social media, qualify them with AI, and schedule appointments instantly.',
    features: ['Auto-sync to HubSpot, Zoho & Sheets', 'Instant automated calendar booking', 'Real-time WhatsApp & email follow-ups']
  },
  {
    icon: Database,
    title: 'Custom RAG & Business LLMs',
    badge: 'Private & Secure',
    description: 'Internal AI systems trained privately on your company SOPs, catalogs, and documents to assist staff, generate reports, and summarize data.',
    features: ['100% private data security', 'Fast vector document search', 'Custom knowledge base integration']
  },
  {
    icon: Cpu,
    title: 'Workflow & API Pipelines',
    badge: 'End-to-End Sync',
    description: 'Custom automation glue connecting your accounting, payment gateways, e-commerce stores, and notifications without human intervention.',
    features: ['Invoice generation & payment alerts', 'Inventory & fulfillment automation', 'Custom webhooks & cloud integrations']
  }
]

export default function AIAutomation({ onQuoteClick }) {
  const [activeStep, setActiveStep] = useState(1)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const workflowSteps = [
    {
      step: 1,
      title: 'Customer Inquiry Arrives',
      subtitle: 'WhatsApp / Web / Ads',
      desc: 'Customer sends a query at 2:00 AM asking for package pricing and portfolio samples.'
    },
    {
      step: 2,
      title: 'ORVANTA AI Agent Responds',
      subtitle: 'Powered by Custom LLM',
      desc: 'AI reads company catalogs, resolves doubts, checks availability, and qualifies requirements in under 3 seconds.'
    },
    {
      step: 3,
      title: 'Auto-Booking & CRM Sync',
      subtitle: 'Calendar & Lead Database',
      desc: 'Customer picks a meeting slot; AI syncs details directly to your CRM, Google Calendar, and Google Sheets.'
    },
    {
      step: 4,
      title: 'Team Alert & Confirmation',
      subtitle: 'Instant WhatsApp & Email',
      desc: 'Your team receives a qualified lead notification; the customer receives an automated WhatsApp reminder.'
    }
  ]

  return (
    <section id="ai" className="py-16 sm:py-20 lg:py-28 bg-white relative overflow-hidden" ref={ref}>
      {/* Background radial glows */}
      <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-primary/[0.04] rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-[500px] h-[500px] bg-primary-light/60 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-[1520px] mx-auto px-4 sm:px-6 lg:px-12 xl:px-16 relative z-10">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1.5 bg-primary-light text-primary text-xs font-bold tracking-widest uppercase rounded-full mb-4 border border-primary/20">
            <Bot size={15} /> AI & Workflow Automation
          </span>
          <h2 className="font-['Plus_Jakarta_Sans',sans-serif] text-2xl sm:text-4xl lg:text-5xl font-[800] tracking-[-0.035em] text-main-text mb-4">
            Scale Operations With{' '}
            <span className="font-['Playfair_Display',serif] italic font-semibold text-primary tracking-normal">
              Smart AI Systems.
            </span>
          </h2>
          <p className="text-secondary-text max-w-3xl mx-auto text-sm sm:text-base lg:text-lg">
            Say goodbye to repetitive manual labor. We design bespoke AI chatbots, automated lead qualification systems, and seamless workflow bridges that work for you 24/7/365.
          </p>
        </motion.div>

        {/* 
          4 AI Solutions Cards Grid:
          - Mobile: 2 columns (grid-cols-2)
          - Desktop: 4 columns (lg:grid-cols-4)
        */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6 lg:gap-8 mb-16 sm:mb-20">
          {aiSolutions.map((sol, index) => {
            const Icon = sol.icon
            return (
              <motion.div
                key={sol.title}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: index * 0.08 }}
                onClick={onQuoteClick}
                className="group relative bg-soft-bg rounded-2xl sm:rounded-3xl p-4 sm:p-7 border border-border/80 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 hover:-translate-y-1 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                {/* Real-time Glass Sheen light beam sweep animation */}
                <div className="absolute -inset-full bg-gradient-to-r from-transparent via-white/50 to-transparent pointer-events-none z-10 animate-screen-sheen" />

                <div>
                  <div className="flex items-center justify-between mb-3 sm:mb-5">
                    {/* Floating animated icon */}
                    <motion.div
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        repeat: Infinity,
                        duration: 3 + (index % 2),
                        ease: 'easeInOut',
                      }}
                      className="w-10 h-10 sm:w-14 sm:h-14 bg-white rounded-xl sm:rounded-2xl flex items-center justify-center shadow-sm text-primary border border-border group-hover:bg-primary group-hover:text-white transition-all duration-300"
                    >
                      <Icon className="w-5 h-5 sm:w-6 sm:h-6" />
                    </motion.div>

                    <span className="text-[8px] sm:text-[10px] font-extrabold text-primary bg-primary-light px-2 sm:px-2.5 py-0.5 sm:py-1 rounded-full border border-primary/20 whitespace-nowrap">
                      {sol.badge}
                    </span>
                  </div>

                  <h3 className="font-outfit font-bold text-sm sm:text-xl text-main-text mb-1.5 sm:mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {sol.title}
                  </h3>
                  <p className="text-secondary-text text-[11px] sm:text-sm leading-relaxed mb-3 sm:mb-6 line-clamp-3 sm:line-clamp-none">
                    {sol.description}
                  </p>
                </div>

                {/* Features list (compact on mobile) */}
                <div className="space-y-1.5 sm:space-y-2.5 pt-3 sm:pt-4 border-t border-border">
                  {sol.features.slice(0, 2).map((feat, fIdx) => (
                    <div key={fIdx} className="flex items-start gap-1 sm:gap-2 text-[10px] sm:text-xs text-main-text font-medium">
                      <CheckCircle2 className="text-primary flex-shrink-0 mt-0.5 w-3 h-3 sm:w-3.5 sm:h-3.5" />
                      <span className="line-clamp-1">{feat}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Live Workflow Interactive Simulator (responsive) */}
        <div className="bg-gradient-to-br from-soft-bg via-white to-primary-light/30 rounded-3xl p-5 sm:p-8 lg:p-12 border border-border/80 shadow-lg relative overflow-hidden">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <span className="text-xs font-bold text-primary uppercase tracking-widest bg-primary-light px-3 py-1 rounded-full border border-primary/20">
              Interactive Workflow Demo
            </span>
            <h3 className="font-outfit font-bold text-xl sm:text-3xl text-main-text mt-3 mb-2">
              How Our AI Systems Automate Your Business
            </h3>
            <p className="text-secondary-text text-xs sm:text-base">
              Click each step to see how a lead transforms into a booked calendar meeting completely on autopilot.
            </p>
          </div>

          {/* Workflow Steps Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-4 mb-8">
            {workflowSteps.map((ws) => (
              <button
                key={ws.step}
                onClick={() => setActiveStep(ws.step)}
                className={`p-3 sm:p-4 rounded-2xl text-left transition-all duration-300 border cursor-pointer ${
                  activeStep === ws.step
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/25 scale-[1.02]'
                    : 'bg-white text-main-text border-border hover:border-primary/40'
                }`}
              >
                <div className="flex items-center justify-between mb-1 sm:mb-2">
                  <span className={`text-[10px] sm:text-xs font-bold px-2 py-0.5 rounded-full ${
                    activeStep === ws.step ? 'bg-white/20 text-white' : 'bg-primary-light text-primary'
                  }`}>
                    Step {ws.step}
                  </span>
                  {activeStep === ws.step && <Sparkles size={14} className="text-yellow-300 animate-spin" />}
                </div>
                <h4 className="font-outfit font-bold text-xs sm:text-sm line-clamp-1">{ws.title}</h4>
                <p className={`text-[9px] sm:text-[11px] mt-0.5 line-clamp-1 ${activeStep === ws.step ? 'text-white/80' : 'text-secondary-text'}`}>
                  {ws.subtitle}
                </p>
              </button>
            ))}
          </div>

          {/* Active Step Showcase Card */}
          <div className="bg-white rounded-2xl p-5 sm:p-8 border border-border/80 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 sm:space-y-3 text-center md:text-left flex-1">
              <span className="text-[10px] sm:text-xs font-bold text-primary uppercase tracking-wider">
                Active Execution &bull; Step {activeStep} of 4
              </span>
              <h4 className="font-outfit font-extrabold text-base sm:text-2xl text-main-text">
                {workflowSteps[activeStep - 1].title}
              </h4>
              <p className="text-secondary-text text-xs sm:text-base leading-relaxed">
                {workflowSteps[activeStep - 1].desc}
              </p>
            </div>
            
            <button
              onClick={onQuoteClick}
              className="w-full md:w-auto px-6 py-3 bg-primary text-white text-xs sm:text-sm font-bold rounded-full hover:bg-primary-deep transition-all duration-300 shadow-lg shadow-primary/25 hover:-translate-y-0.5 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <span>Build This Automation</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </div>

      </div>
    </section>
  )
}
