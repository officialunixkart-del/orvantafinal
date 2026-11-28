import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Send, CheckCircle, Loader2, Sparkles, Globe } from 'lucide-react'
import { submitInquiry } from '../services/api'
import { openWhatsApp, getInquiryMessage } from '../utils/whatsapp'
import { PRIMARY_SERVICES, SERVICE_SUBTYPES, BUDGET_OPTIONS } from '../data/pricing'

const initialForm = {
  full_name: '',
  whatsapp_number: '',
  email: '',
  company_name: '',
  currency: 'INR',
  service_type: '',
  website_type: '',
  budget: '',
  project_description: '',
  reference_url: '',
}

export default function InquiryModal({ isOpen, onClose, initialData }) {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  React.useEffect(() => {
    if (isOpen) {
      if (initialData) {
        // Map initialData into normalized primary services
        let service = initialData.service_type || ''
        if (service.includes('App')) {
          service = 'Mobile App Development'
        } else if (service.includes('AI') || service.includes('Automation')) {
          service = 'AI Automation & Chatbots'
        } else if (service.includes('Social')) {
          service = 'Social Media Management'
        } else if (service) {
          service = 'Website Development'
        }

        setForm({
          ...initialForm,
          ...initialData,
          service_type: service,
          website_type: initialData.website_type || '',
        })
      } else {
        setForm(initialForm)
      }
      setErrors({})
      setIsSuccess(false)
    }
  }, [isOpen, initialData])

  const currentSubTypes = SERVICE_SUBTYPES[form.service_type] || SERVICE_SUBTYPES['Website Development']
  const selectedPlan = currentSubTypes.find((item) => item.name === form.website_type) || null
  const activeBudgetOptions = BUDGET_OPTIONS[form.currency] || BUDGET_OPTIONS.INR

  const handleCurrencyChange = (currency) => {
    setForm((prev) => {
      const plan = (SERVICE_SUBTYPES[prev.service_type] || []).find((item) => item.name === prev.website_type)
      const nextBudget = plan ? (currency === 'USD' ? plan.budgetUsd : plan.budgetInr) : ''
      return {
        ...prev,
        currency,
        budget: nextBudget,
      }
    })
    if (errors.budget) setErrors((prev) => ({ ...prev, budget: '' }))
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name === 'service_type') {
      // Automatically reset subtype and budget when service requirement changes
      setForm((prev) => ({
        ...prev,
        service_type: value,
        website_type: '',
        budget: '',
      }))
    } else if (name === 'website_type') {
      const plan = currentSubTypes.find((item) => item.name === value)
      setForm((prev) => ({
        ...prev,
        website_type: value,
        budget: plan ? (prev.currency === 'USD' ? plan.budgetUsd : plan.budgetInr) : prev.budget,
      }))
      if (errors.budget) setErrors((prev) => ({ ...prev, budget: '' }))
    } else {
      setForm((prev) => ({ ...prev, [name]: value }))
    }

    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }

  const validate = () => {
    const newErrors = {}
    if (!form.full_name.trim()) newErrors.full_name = 'Name is required'
    if (!form.whatsapp_number.trim()) newErrors.whatsapp_number = 'WhatsApp number is required'
    else if (!/^[\d\s+\-()]{7,15}$/.test(form.whatsapp_number.trim())) newErrors.whatsapp_number = 'Invalid phone number'
    if (!form.email.trim()) newErrors.email = 'Email is required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) newErrors.email = 'Invalid email format'
    if (!form.service_type) newErrors.service_type = 'Please select a requirement'
    if (!form.website_type) newErrors.website_type = 'Please select a specific plan or type'
    if (!form.budget) newErrors.budget = 'Please select a budget'
    if (!form.project_description.trim()) newErrors.project_description = 'Description is required'
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)
    try {
      await submitInquiry(form)
      setIsSuccess(true)
      setTimeout(() => {
        openWhatsApp(getInquiryMessage(form))
        setForm(initialForm)
        setIsSuccess(false)
        onClose()
      }, 2000)
    } catch (err) {
      setErrors({ submit: err.message || 'Something went wrong. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleClose = () => {
    setForm(initialForm)
    setErrors({})
    setIsSuccess(false)
    onClose()
  }

  const inputClass = (name) =>
    `w-full px-4 py-3 rounded-xl border ${
      errors[name] ? 'border-red-400 bg-red-50/50' : 'border-border bg-white'
    } focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-base sm:text-sm transition-colors`

  // Dynamic label for the subtype dropdown based on requirement
  const getSubtypeLabel = () => {
    if (form.service_type === 'Mobile App Development') return 'App Type *'
    if (form.service_type === 'AI Automation & Chatbots') return 'Automation / Solution Type *'
    if (form.service_type === 'Social Media Management') return 'Social Media Plan *'
    return 'Website Type *'
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ duration: 0.3 }}
            className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl my-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="bg-gradient-to-r from-primary to-primary-deep p-4 sm:p-6 flex items-center justify-between">
              <div>
                <h3 className="font-outfit text-lg sm:text-xl font-bold text-white">Get Free Quote</h3>
                <p className="text-white/70 text-xs sm:text-sm mt-0.5">Tell us about your project</p>
              </div>
              <button
                onClick={handleClose}
                className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center hover:bg-white/30 transition-colors cursor-pointer"
              >
                <X className="text-white" size={18} />
              </button>
            </div>

            {isSuccess ? (
              <div className="p-8 sm:p-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', damping: 15 }}
                >
                  <CheckCircle className="text-green-500 mx-auto mb-4" size={56} />
                </motion.div>
                <h4 className="font-outfit text-xl sm:text-2xl font-bold text-main-text mb-2">Thank You!</h4>
                <p className="text-secondary-text text-sm sm:text-base">Your inquiry has been submitted. Redirecting to WhatsApp...</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-4 sm:p-6 space-y-3.5 sm:space-y-4 max-h-[75vh] sm:max-h-[68vh] overflow-y-auto">
                {errors.submit && (
                  <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm">
                    {errors.submit}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">Full Name *</label>
                    <input type="text" name="full_name" value={form.full_name} onChange={handleChange} className={inputClass('full_name')} placeholder="Your full name" />
                    {errors.full_name && <p className="text-red-500 text-xs mt-1">{errors.full_name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">WhatsApp Number *</label>
                    <input type="tel" name="whatsapp_number" value={form.whatsapp_number} onChange={handleChange} className={inputClass('whatsapp_number')} placeholder="+91 XXXXXXXXXX" />
                    {errors.whatsapp_number && <p className="text-red-500 text-xs mt-1">{errors.whatsapp_number}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">Email Address *</label>
                    <input type="email" name="email" value={form.email} onChange={handleChange} className={inputClass('email')} placeholder="you@example.com" />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">Company Name</label>
                    <input type="text" name="company_name" value={form.company_name} onChange={handleChange} className={inputClass('company_name')} placeholder="Your company (optional)" />
                  </div>
                </div>

                {/* Client Region / Currency Toggle */}
                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-sm font-medium text-main-text flex items-center gap-1.5">
                      <Globe size={14} className="text-primary" />
                      Client Region / Pricing Currency
                    </label>
                    <span className="text-[11px] text-secondary-text">
                      {form.currency === 'USD' ? '0% GST (with LUT)' : '+18% GST'}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 p-1 bg-soft-bg rounded-xl border border-border">
                    <button
                      type="button"
                      onClick={() => handleCurrencyChange('INR')}
                      className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        form.currency === 'INR'
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-main-text hover:bg-white/70'
                      }`}
                    >
                      India (₹ INR)
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCurrencyChange('USD')}
                      className={`py-2 px-3 rounded-lg text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                        form.currency === 'USD'
                          ? 'bg-primary text-white shadow-sm'
                          : 'text-main-text hover:bg-white/70'
                      }`}
                    >
                      US / International ($ USD)
                    </button>
                  </div>
                </div>

                {/* 1. Required Requirement (Web, App, AI Automation, Social Media) + Dynamic Subtype */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">
                      Required Requirement *
                    </label>
                    <select
                      name="service_type"
                      value={form.service_type}
                      onChange={handleChange}
                      className={inputClass('service_type')}
                    >
                      <option value="">Select requirement</option>
                      {PRIMARY_SERVICES.map((srv) => (
                        <option key={srv.id} value={srv.value}>
                          {srv.label}
                        </option>
                      ))}
                    </select>
                    {errors.service_type && <p className="text-red-500 text-xs mt-1">{errors.service_type}</p>}
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-main-text mb-1">
                      {getSubtypeLabel()}
                    </label>
                    <select
                      name="website_type"
                      value={form.website_type}
                      onChange={handleChange}
                      className={inputClass('website_type')}
                      disabled={!form.service_type}
                    >
                      <option value="">
                        {form.service_type ? `Select ${form.service_type.toLowerCase()} plan` : 'Select requirement first'}
                      </option>
                      {currentSubTypes.map((opt) => (
                        <option key={opt.name} value={opt.name}>
                          {opt.name} — {form.currency === 'USD' ? opt.usd : opt.inr}
                        </option>
                      ))}
                    </select>
                    {errors.website_type && <p className="text-red-500 text-xs mt-1">{errors.website_type}</p>}
                  </div>
                </div>

                {/* Live Package & Deliverables Preview */}
                {selectedPlan && (
                  <div className="p-3.5 rounded-xl bg-soft-bg border border-primary/20 space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 text-[11px] font-bold uppercase tracking-wide rounded-full bg-primary text-white">
                          {selectedPlan.tier}
                        </span>
                        <span className="text-sm font-bold text-main-text">
                          {form.currency === 'USD' ? selectedPlan.usd : selectedPlan.inr}
                        </span>
                        {form.currency === 'USD' && selectedPlan.usdBundle && (
                          <span className="text-xs font-semibold text-primary">
                            • {selectedPlan.usdBundle}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-secondary-text">
                        {form.currency === 'USD' ? '0% GST with LUT' : '+18% GST'}
                      </span>
                    </div>
                    <p className="text-xs text-secondary-text flex items-start gap-1.5 leading-relaxed">
                      <Sparkles size={13} className="text-primary flex-shrink-0 mt-0.5" />
                      <span>{selectedPlan.deliverables}</span>
                    </p>
                  </div>
                )}

                <div>
                  <label className="block text-sm font-medium text-main-text mb-1">Budget Range *</label>
                  <select name="budget" value={form.budget} onChange={handleChange} className={inputClass('budget')}>
                    <option value="">Select budget</option>
                    {activeBudgetOptions.map((opt) => <option key={opt} value={opt}>{opt}</option>)}
                  </select>
                  {errors.budget && <p className="text-red-500 text-xs mt-1">{errors.budget}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-main-text mb-1">Project Description *</label>
                  <textarea name="project_description" value={form.project_description} onChange={handleChange} rows={4} className={inputClass('project_description')} placeholder="Tell us about your project requirements..." />
                  {errors.project_description && <p className="text-red-500 text-xs mt-1">{errors.project_description}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-main-text mb-1">Reference URL</label>
                  <input type="url" name="reference_url" value={form.reference_url} onChange={handleChange} className={inputClass('reference_url')} placeholder="https://example.com (optional)" />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white font-semibold rounded-full hover:bg-primary-deep transition-all duration-300 shadow-lg shadow-primary/25 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} /> Submitting...
                    </>
                  ) : (
                    <>
                      <Send size={18} /> Submit Inquiry
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
