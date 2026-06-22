import { LayoutGrid, ArrowLeftRight, Target, Wallet, PieChart, SlidersHorizontal, Crown, Download } from 'lucide-react'
import { PLANS } from '../lib/plans'

const NAV_ITEMS = [
  { key: 'dashboard', label: 'Ringkasan', icon: LayoutGrid },
  { key: 'transactions', label: 'Transaksi', icon: ArrowLeftRight },
  { key: 'goals', label: 'Target nabung', icon: Target },
  { key: 'charts', label: 'Grafik', icon: PieChart },
  { key: 'settings', label: 'Pengaturan', icon: SlidersHorizontal },
  { key: 'pricing', label: 'Paket harga', icon: Crown },
]

export default function Sidebar({ active, onChange, currentPlan, className = '' }) {
  const plan = PLANS[currentPlan] || PLANS.free

  return (
    <aside className={`sidebar ${className}`}>
      <div className="sidebar-brand">
        <span className="sidebar-brand-mark"><Wallet size={18} strokeWidth={2.2} /></span>
        <span className="sidebar-brand-name">MoneyMate</span>
      </div>

      <nav className="sidebar-nav">
        {NAV_ITEMS.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            className={`sidebar-nav-item ${active === key ? 'is-active' : ''}`}
            onClick={() => onChange(key)}
          >
            <Icon size={17} strokeWidth={2} />
            <span>{label}</span>
          </button>
        ))}
      </nav>

      <div className="sidebar-plan-badge" onClick={() => onChange('pricing')}>
        {currentPlan === 'free' ? (
          <>
            <span className="sidebar-plan-label">Pakai gratis</span>
            <span className="sidebar-plan-upgrade">Upgrade →</span>
          </>
        ) : (
          <span className="sidebar-plan-active">{plan.badge}</span>
        )}
      </div>

      <div className="sidebar-footnote">
        <p>Dicatat baik-baik,<br/>dibelanjakan dengan tenang.</p>
      </div>
    </aside>
  )
}
