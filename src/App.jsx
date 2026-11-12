import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Statistics from './components/Statistics'
import Services from './components/Services'
import WebsiteShowcase from './components/WebsiteShowcase'
import AppDevelopment from './components/AppDevelopment'
import AIAutomation from './components/AIAutomation'
import About from './components/About'
import MediaRecognition from './components/MediaRecognition'
import CTA from './components/CTA'
import Testimonials from './components/Testimonials'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import InquiryModal from './components/InquiryModal'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [modalInitialData, setModalInitialData] = useState(null)

  const handleOpenQuote = (customData = null) => {
    if (customData && customData.title) {
      const isApp = customData.category && (
        customData.category.includes('iOS') ||
        customData.category.includes('Android') ||
        customData.category.includes('Flutter') ||
        customData.category.includes('React Native') ||
        customData.category.includes('Cross-Platform')
      )

      setModalInitialData({
        service_type: isApp ? 'Mobile App Development' : 'Web Development',
        website_type: isApp ? 'Mobile Application (iOS/Android)' : (customData.tag || customData.category || 'Custom Website'),
        project_description: `I want to build a similar ${isApp ? 'mobile application' : 'website'} like: ${customData.title} (${customData.category || ''}).`
      })
    } else {
      setModalInitialData(null)
    }
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setModalInitialData(null)
  }

  return (
    <div className="min-h-screen">
      <Navbar onQuoteClick={() => handleOpenQuote()} />
      <main>
        <Hero onQuoteClick={() => handleOpenQuote()} />
        <Statistics />
        <Services onQuoteClick={() => handleOpenQuote()} />
        <WebsiteShowcase onQuoteClick={handleOpenQuote} />
        <AppDevelopment onQuoteClick={handleOpenQuote} />
        <AIAutomation onQuoteClick={() => handleOpenQuote()} />
        <About />
        <MediaRecognition />
        <CTA onQuoteClick={() => handleOpenQuote()} />
        <Testimonials />
      </main>
      <Footer />
      <WhatsAppButton />
      <InquiryModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        initialData={modalInitialData}
      />
    </div>
  )
}

export default App
