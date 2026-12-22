export function useConsent() {
  const consent = useState<'unknown' | 'accepted' | 'declined'>('analytics-consent', () => 'unknown')
  const ready = useState('consent-ready', () => false)

  function choose(value: 'accepted' | 'declined') {
    consent.value = value
    if (import.meta.client) {
      try { localStorage.setItem('homelab-consent', value) } catch { /* Storage may be unavailable. */ }
    }
  }

  function restore() {
    try {
      const saved = localStorage.getItem('homelab-consent')
      if (saved === 'accepted' || saved === 'declined') consent.value = saved
    } catch { /* Keep the default when storage is unavailable. */ }
    ready.value = true
  }

  return { consent, ready, choose, restore }
}
