import { useState } from 'react'
import { Wallet } from 'lucide-react'

export default function Onboarding({ onComplete }) {
  const [income, setIncome] = useState('')

  function handleSubmit(e) {
    e.preventDefault()
    const numeric = parseFloat(income)
    if (!numeric || numeric <= 0) return
    onComplete(numeric)
  }

  return (
    <div className="onboarding">
      <div className="onboarding-card">
        <span className="onboarding-mark"><Wallet size={20} strokeWidth={2.2} /></span>
        <h1 className="onboarding-title">Selamat datang di MoneyMate</h1>
        <p className="onboarding-sub">
          Sebelum mulai, kasih tau berapa kira-kira uang yang kamu terima tiap bulan
          (uang saku, beasiswa, atau gabungan semuanya). Ini buat hitungkan saran budget otomatis.
        </p>

        <form onSubmit={handleSubmit} className="onboarding-form">
          <label className="field">
            <span className="field-label">Pemasukan per bulan (Rp)</span>
            <input
              type="number"
              inputMode="numeric"
              placeholder="contoh: 1500000"
              value={income}
              onChange={(e) => setIncome(e.target.value)}
              autoFocus
              min="0"
            />
          </label>
          <button type="submit" className="btn btn--primary btn--full">Mulai catat keuangan</button>
        </form>

        <p className="onboarding-footnote">Angka ini bisa kamu sesuaikan lagi nanti lewat catatan transaksi.</p>
      </div>
    </div>
  )
}
