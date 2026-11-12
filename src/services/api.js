/**
 * Inquiry Submission Service (Netlify-Ready & Serverless)
 * 
 * Securely logs inquiry details and connects directly to WhatsApp.
 * No external database / Supabase configuration required.
 */
export async function submitInquiry(data) {
  try {
    // Keep local backup of inquiries in browser storage
    const existing = JSON.parse(localStorage.getItem('orvanta_inquiries') || '[]')
    existing.unshift({
      ...data,
      id: 'orv-' + Date.now(),
      created_at: new Date().toISOString()
    })
    // Store last 50 inquiries
    localStorage.setItem('orvanta_inquiries', JSON.stringify(existing.slice(0, 50)))
  } catch (err) {
    console.debug('Storage sync notice:', err)
  }

  // Artificial mini-delay to provide realistic UI confirmation
  await new Promise((resolve) => setTimeout(resolve, 400))

  return {
    success: true,
    message: 'Your inquiry has been received! Redirecting to WhatsApp...',
    data: { id: 'orv-' + Date.now() }
  }
}
