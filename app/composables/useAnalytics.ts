type EventName = 'whatsapp_click' | 'enrol_cta_click' | 'form_start' | 'form_submit_whatsapp' | 'programme_enquiry_click' | 'scroll_to_enrol'
type EventParams = Record<string, string>
export type PixelFunction = ((...args: unknown[]) => void) & { callMethod?: (...args: unknown[]) => void; queue: unknown[][]; loaded: boolean; version: string; push?: PixelFunction }
export type AnalyticsWindow = {
  dataLayer?: unknown[]
  gtag?: (...args: unknown[]) => void
  fbq?: PixelFunction
  _fbq?: PixelFunction
}

export function useAnalytics() {
  const { consent } = useConsent()

  function track(name: EventName, params: EventParams = {}) {
    if (!import.meta.client || consent.value !== 'accepted') return
    const win = window as unknown as AnalyticsWindow
    win.gtag?.('event', name, params)
    if (name === 'form_submit_whatsapp') win.fbq?.('track', 'Lead')
    else win.fbq?.('trackCustom', name, params)
  }

  return { track }
}
