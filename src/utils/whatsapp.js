const WHATSAPP_NUMBER = '918678018600'

export function openWhatsApp(message) {
  const encoded = encodeURIComponent(message)
  window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`, '_blank')
}

export function getDefaultMessage() {
  return 'Hello ORVANTA, I am interested in your website development services. I would like to discuss my project.'
}

export function getInquiryMessage(data) {
  return `Hello ORVANTA!

*New Project Inquiry*

*Name:* ${data.full_name}
*WhatsApp:* ${data.whatsapp_number}
*Email:* ${data.email}
*Company:* ${data.company_name || 'N/A'}
*Region / Currency:* ${data.currency === 'USD' ? 'International (USD $)' : 'India (INR ₹)'}
*Service:* ${data.service_type}
*Plan / Type:* ${data.website_type}
*Budget:* ${data.budget}
*Description:* ${data.project_description}
*Reference:* ${data.reference_url || 'N/A'}`
}
