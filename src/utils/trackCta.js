// Lightweight CTA tracking helper — safe fallback if analytics not present
export function sendCtaEvent(action = 'click', label = '') {
  try {
    if (typeof window === 'undefined') return;
    if (window.gtag) {
      window.gtag('event', action, { event_category: 'CTA', event_label: label });
      return;
    }
    if (window.dataLayer && Array.isArray(window.dataLayer.push)) {
      window.dataLayer.push({ event: 'cta_click', cta_action: action, cta_label: label });
      return;
    }
  } catch (e) {
    // ignore
  }
  // fallback for debugging
  if (window && window.console && window.console.log) {
    window.console.log('CTA event', { action, label });
  }
}

export default sendCtaEvent;
