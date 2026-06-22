import { useState } from 'react'
import { Check, X, Sparkles, Zap } from 'lucide-react'
import { PLANS, buildWhatsAppUrl, validateCode } from '../lib/plans'

const PLAN_FEATURES = [
  { label: 'Catat transaksi', free: 'Maks. 30', standard: 'Unlimited', pro: 'Unlimited' },
  { label: 'Alokasi budget custom (slider)', free: false, standard: true, pro: true },
  { label: 'Tema tampilan (8 pilihan)', free: false, standard: true, pro: true },
  { label: 'Target tabungan', free: 'Maks. 1', standard: 'Maks. 5', pro: 'Unlimited' },
  { label: 'Grafik & chart', free: false, standard: true, pro: true },
  { label: 'Export data CSV', free: false, standard: false, pro: true },
  { label: 'Badge eksklusif', free: false, standard: '⭐ Premium', pro: '💎 Pro' },
]

function FeatureCell({ value }) {
  if (value === true) return <span className="feat-yes"><Check size={15} strokeWidth={2.5} /></span>
  if (value === false) return <span className="feat-no"><X size={15} strokeWidth={2.5} /></span>
  return <span className="feat-text">{value}</span>
}

function ActivationModal({ planId, planName, onSuccess, onClose }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleActivate() {
    if (!code.trim()) { setError('Masukkan kode aktivasi dulu ya.'); return }
    setLoading(true)
    setTimeout(() => {
      const result = validateCode(code, planId)
      if (result === true) {
        onSuccess(planId)
      } else if (result === 'wrong_plan') {
        setError('Kode ini untuk plan yang berbeda. Pastikan kode sesuai plan yang dibeli.')
      } else {
        setError('Kode tidak valid. Cek kembali kode yang dikirim oleh MoneyMate.')
      }
      setLoading(false)
    }, 800)
  }

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <h2 className="modal-title">Aktifkan {planName}</h2>
        <p className="modal-sub">
          Masukkan kode aktivasi yang sudah dikirimkan via WhatsApp setelah pembayaran dikonfirmasi.
        </p>
        <div className="field" style={{ marginBottom: '0.75rem' }}>
          <span className="field-label">Kode aktivasi</span>
          <input
            type="text"
            placeholder="Contoh: MMSTANDARD"
            value={code}
            onChange={(e) => { setCode(e.target.value); setError('') }}
            autoFocus
            style={{ textTransform: 'uppercase', letterSpacing: '0.08em' }}
          />
        </div>
        {error && <p className="modal-error">{error}</p>}
        <div className="tx-form-actions">
          <button className="btn btn--primary" onClick={handleActivate} disabled={loading}>
            {loading ? 'Memverifikasi...' : 'Aktifkan sekarang'}
          </button>
          <button className="btn btn--ghost" onClick={onClose}>Batal</button>
        </div>
        <p className="modal-footnote">
          Belum punya kode? Hubungi kami dulu via tombol "Beli Sekarang" di bawah.
        </p>
      </div>
    </div>
  )
}

export default function Pricing({ currentPlan, onActivate }) {
  const [activatingPlan, setActivatingPlan] = useState(null)

  function handleBuy(planId) {
    const plan = PLANS[planId]
    window.open(buildWhatsAppUrl(plan.name, plan.price, plan.period), '_blank')
  }

  return (
    <div className="page">
      <header className="page-header">
        <p className="page-eyebrow">Pilih plan kamu</p>
        <h1 className="page-title">Harga MoneyMate</h1>
        <p style={{ color: 'var(--ink-soft)', fontSize: '0.92rem', marginTop: '0.5rem' }}>
          Ramah di kantong mahasiswa — mulai dari Rp2.500/bulan.
        </p>
      </header>

      <div className="pricing-grid">
        {/* FREE */}
        <div className={`pricing-card ${currentPlan === 'free' ? 'is-current' : ''}`}>
          <div className="pricing-card-top">
            <span className="pricing-plan-name">Free</span>
            {currentPlan === 'free' && <span className="pricing-badge current-badge">Plan kamu</span>}
          </div>
          <p className="pricing-price">Gratis</p>
          <p className="pricing-period">selamanya</p>
          <button className="btn btn--ghost btn--full" disabled>
            {currentPlan === 'free' ? 'Sedang dipakai' : 'Free'}
          </button>
        </div>

        {/* PREMIUM STANDARD */}
        <div className={`pricing-card pricing-card--standard ${currentPlan === 'standard' ? 'is-current' : ''}`}>
          <div className="pricing-card-top">
            <span className="pricing-plan-name">⭐ Premium</span>
            {currentPlan === 'standard' && <span className="pricing-badge current-badge">Plan kamu</span>}
            <span className="pricing-badge popular-badge">Populer</span>
          </div>
          <p className="pricing-price">Rp5.000</p>
          <p className="pricing-period">untuk 2 bulan (Rp2.500/bulan)</p>
          {currentPlan === 'standard' ? (
            <button className="btn btn--ghost btn--full" disabled>Sedang dipakai</button>
          ) : currentPlan === 'pro' ? (
            <button className="btn btn--ghost btn--full" disabled>Sudah Pro</button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button className="btn btn--primary btn--full" onClick={() => handleBuy('standard')}>
                <Sparkles size={15} strokeWidth={2.2} /> Beli Sekarang
              </button>
              <button className="btn btn--ghost btn--full" onClick={() => setActivatingPlan('standard')}>
                Punya kode aktivasi?
              </button>
            </div>
          )}
        </div>

        {/* PREMIUM PRO */}
        <div className={`pricing-card pricing-card--pro ${currentPlan === 'pro' ? 'is-current' : ''}`}>
          <div className="pricing-card-top">
            <span className="pricing-plan-name">💎 Premium Pro</span>
            {currentPlan === 'pro' && <span className="pricing-badge current-badge">Plan kamu</span>}
          </div>
          <p className="pricing-price">Rp10.000</p>
          <p className="pricing-period">untuk 2 bulan (Rp5.000/bulan)</p>
          {currentPlan === 'pro' ? (
            <button className="btn btn--ghost btn--full" disabled>Sedang dipakai</button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button className="btn btn--pro btn--full" onClick={() => handleBuy('pro')}>
                <Zap size={15} strokeWidth={2.2} /> Beli Sekarang
              </button>
              <button className="btn btn--ghost btn--full" onClick={() => setActivatingPlan('pro')}>
                Punya kode aktivasi?
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Feature comparison table */}
      <section className="panel" style={{ marginTop: '1.5rem' }}>
        <div className="panel-header">
          <h2 className="panel-title">Perbandingan fitur</h2>
        </div>
        <div className="feat-table">
          <div className="feat-row feat-row--header">
            <span className="feat-col-label">Fitur</span>
            <span className="feat-col">Free</span>
            <span className="feat-col feat-col--std">⭐ Premium</span>
            <span className="feat-col feat-col--pro">💎 Pro</span>
          </div>
          {PLAN_FEATURES.map((f) => (
            <div className="feat-row" key={f.label}>
              <span className="feat-col-label">{f.label}</span>
              <span className="feat-col"><FeatureCell value={f.free} /></span>
              <span className="feat-col feat-col--std"><FeatureCell value={f.standard} /></span>
              <span className="feat-col feat-col--pro"><FeatureCell value={f.pro} /></span>
            </div>
          ))}
        </div>
      </section>

      <div className="pricing-footer">
        <p>Ada pertanyaan? Hubungi kami langsung via</p>
        <a
          href={buildWhatsAppUrl('', '', '')}
          target="_blank"
          rel="noreferrer"
          className="btn btn--ghost"
          style={{ marginTop: '0.5rem' }}
        >
          WhatsApp MoneyMate
        </a>
      </div>

      {activatingPlan && (
        <ActivationModal
          planId={activatingPlan}
          planName={PLANS[activatingPlan].name}
          onSuccess={(planId) => { onActivate(planId); setActivatingPlan(null) }}
          onClose={() => setActivatingPlan(null)}
        />
      )}
    </div>
  )
}
