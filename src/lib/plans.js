// MoneyMate plan definitions & permission helpers

export const PLANS = {
  free: {
    id: 'free',
    name: 'Free',
    badge: null,
    price: null,
    color: 'var(--ink-faint)',
  },
  standard: {
    id: 'standard',
    name: 'Premium',
    badge: '⭐ Premium',
    price: 'Rp5.000',
    period: '2 bulan',
    color: 'var(--lavender-deep)',
  },
  pro: {
    id: 'pro',
    name: 'Premium Pro',
    badge: '💎 Pro',
    price: 'Rp10.000',
    period: '2 bulan',
    color: 'var(--pink-deep)',
  },
}

export const LIMITS = {
  free:     { maxTransactions: 30, maxGoals: 1,  customBudget: false, themes: false, charts: false, exportCsv: false },
  standard: { maxTransactions: Infinity, maxGoals: 5,  customBudget: true,  themes: true,  charts: true,  exportCsv: false },
  pro:      { maxTransactions: Infinity, maxGoals: Infinity, customBudget: true,  themes: true,  charts: true,  exportCsv: true },
}

export function getLimits(planId) {
  return LIMITS[planId] || LIMITS.free
}

export function canDo(planId, feature) {
  return getLimits(planId)[feature] ?? false
}

// Generate WhatsApp redirect URL with pre-filled message
export function buildWhatsAppUrl(planName, price, period) {
  const phone = '6282195689688'
  const msg = encodeURIComponent(
    `Halo kak, saya mau upgrade MoneyMate ke *${planName}* (${price} / ${period}) 🙏\n\nMohon kirimkan QRIS dan kode aktivasinya ya kak. Terima kasih!`
  )
  return `https://wa.me/${phone}?text=${msg}`
}

// Generate a simple activation code (in real app this would be server-side)
// For demo: codes are stored in localStorage by the seller
export function validateCode(inputCode, planId) {
  // Demo codes — in production these would be verified server-side
  const demoCodes = {
    'PREMIUM2025': 'standard',
    'PRO2025': 'pro',
    'MMSTANDARD': 'standard',
    'MMPRO': 'pro',
  }
  const upper = inputCode.toUpperCase().trim()
  return demoCodes[upper] === planId ? true : (demoCodes[upper] ? 'wrong_plan' : false)
}
