import { useState } from 'react'
import ProgressHearts from './ProgressHearts'

const TIME_SLOTS = [
  '☀️ 10:00 — Ertalabki uchrashuv', '🌤️ 12:00 — Tushlik davri',
  '🌸 14:00 — Tushdan keyingi dam', '🌅 17:00 — Oltin soat',
  '🌆 19:00 — Kechki kayfiyat', '🌙 20:00 — Kechki chiqish',
  '✨ 21:00 — Kech kechki suhbat',
]

export default function Step2DateTime({ onNext }) {
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [error, setError] = useState('')

  const handleNext = () => {
    if (!date || !time) {
      setError('Pick a date and time first 🥺')
      return
    }
    setError('')
    onNext({ date, time })
  }

  const today = new Date().toISOString().split('T')[0]

  return (
    <div className="step-enter flex flex-col items-center w-full">
      <ProgressHearts step={2} />

      <div className="text-4xl sm:text-5xl mb-3 sm:mb-4 animate-float-gentle select-none">📅</div>

      <h2 className="font-serif-display text-2xl sm:text-4xl text-pink-500 font-semibold mb-2 text-center leading-snug">
        Xo'sh… qachon bo'sh ekansiz?
      </h2>
      <p className="text-gray-400 text-sm mb-10 font-light">
        o'zingizga qulay kunni tanlang ✨
      </p>

      <div className="w-full" style={{ padding: '0 4px', marginBottom: '32px' }}>
        {/* Date picker */}
        <div style={{ marginBottom: '28px' }}>
          <label className="block text-xs font-medium text-pink-400 tracking-wider uppercase" style={{ marginBottom: '10px' }}>
            📆 Sana tanlang
          </label>
          <input
            type="date"
            min={today}
            value={date}
            onChange={e => { setDate(e.target.value); setError('') }}
            className="pink-input w-full rounded-2xl text-gray-600 font-light text-base"
            style={{ colorScheme: 'light', padding: '14px 16px' }}
          />
        </div>

        {/* Time select */}
        <div>
          <label className="block text-xs font-medium text-pink-400 tracking-wider uppercase" style={{ marginBottom: '10px' }}>
            🕐 Qaysi vaqt?
          </label>
          <select
            value={time}
            onChange={e => { setTime(e.target.value); setError('') }}
            className="pink-input w-full rounded-2xl text-gray-600 font-light text-base appearance-none cursor-pointer"
            style={{ padding: '14px 16px' }}
          >
            <option value="" disabled>vaqtni tanlang… 🌸</option>
            {TIME_SLOTS.map(slot => (
              <option key={slot} value={slot}>{slot}</option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p className="text-pink-400 text-sm mb-3 animate-bounce-in font-light">
          Avval sana va vaqtni tanlang 🥺
        </p>
      )}

      <div className="flex justify-center mt-6 mb-4">
        <button
          onClick={handleNext}
          className="btn-pink text-white font-semibold rounded-full text-xl shadow-lg flex items-center justify-center gap-2"
          style={{ padding: '8px 36px' }}
        >
          keyingisi <span>→</span>
        </button>
      </div>

      <p className="text-gray-300 text-xs mt-4 font-light italic">
        Siz uchun jadvalimni bo'shatib qo'ydim 💌
      </p>
    </div>
  )
}
