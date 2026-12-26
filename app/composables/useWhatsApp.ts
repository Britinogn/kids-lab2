export interface Enquiry {
  parent: string
  email: string
  phone: string
  child: string
  programme: string
  className: string
  information: string
}

export function useWhatsApp() {
  const config = useRuntimeConfig().public
  const number = computed(() => String(config.whatsappNumber || '').replace(/\D/g, ''))
  const available = computed(() => /^[1-9]\d{7,14}$/.test(number.value))
  const greeting = 'Hello, I would like to ask about online tutoring at Kiddies HomeLab.'
  const makeLink = (message: string) => 'https://wa.me/' + number.value + '?text=' + encodeURIComponent(message)
  const chatLink = computed(() => available.value ? makeLink(greeting) : '/#enrol')

  function submitEnquiry(details: Enquiry) {
    if (!available.value || !import.meta.client) return ''
    const params = new URLSearchParams(window.location.search)
    const source = ['utm_source', 'utm_medium', 'utm_campaign'].flatMap(key => {
      const value = params.get(key)
      return value ? [key + '=' + value.slice(0, 80)] : []
    }).join(', ')
    const message = [
      'Hello, I would like to enquire about online tutoring.',
      '*Parent or guardian: ' + details.parent + '*',
      details.email ? '*Email: ' + details.email + '*' : '',
      '*Phone: ' + details.phone + '*',
      '*Child: ' + details.child + '*',
      '*Programme: ' + details.programme + '*',
      details.className ? '*Current class: ' + details.className + '*' : '',
      details.information ? '*Additional information: ' + details.information + '*' : '',
      source ? 'Source: ' + source : '',
    ].filter(Boolean).join('\n')
    const link = makeLink(message)
    window.open(link, '_blank', 'noopener,noreferrer')
    return link
  }

  return { available, chatLink, submitEnquiry }
}
