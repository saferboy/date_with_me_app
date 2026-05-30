import { useEffect, useRef } from 'react'
import ProgressHearts from './ProgressHearts'

export default function StepFinal({ data, onRestart }) {
  const hasRun = useRef(false)

  useEffect(() => {
    if (hasRun.current) return
    hasRun.current = true

    import('canvas-confetti').then(({ default: confetti }) => {
      const duration = 3500
      const end = Date.now() + duration

      const colors = ['#f472b6', '#fb7185', '#fda4af', '#fecdd3', '#fbbf24', '#a78bfa']

      const frame = () => {
        confetti({
          particleCount: 3,
          angle: 60,
          spread: 55,
          origin: { x: 0 },
          colors,
        })
        confetti({
          particleCount: 3,
          angle: 120,
          spread: 55,
          origin: { x: 1 },
          colors,
        })

        if (Date.now() < end) requestAnimationFrame(frame)
      }

      requestAnimationFrame(frame)

      setTimeout(() => {
        confetti({
          particleCount: 120,
          spread: 80,
          origin: { y: 0.55 },
          colors,
          shapes: ['circle', 'square'],
          scalar: 0.9,
        })
      }, 400)
    })
  }, [])

  const formatDate = (dateStr) => {
    if (!dateStr) return ''
    const d = new Date(dateStr + 'T00:00:00')
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })
  }

  return (
    <div className="step-enter flex flex-col items-center text-center">
      <ProgressHearts step={4} />

      <div className="text-5xl sm:text-6xl mb-4 sm:mb-6 animate-bounce-in select-none">🎉</div>

      <h2 className="font-serif-display text-2xl sm:text-4xl text-pink-500 font-semibold mb-3 sm:mb-4 leading-snug">
        Uchrashuv aniq bo'ldi! 💖
      </h2>
      <p className="text-gray-400 text-sm mb-8 font-light">
        Sabrsizlik bilan kutaman 🥹✨
      </p>

      {/* Summary card */}
      <div className="glass rounded-3xl w-full mb-8 border border-pink-100" style={{ padding: '8px 0' }}>
        <div className="flex items-center gap-3 text-left" style={{ padding: '12px 16px' }}>
          <span className="text-xl sm:text-2xl">📅</span>
          <div>
            <p className="text-xs text-pink-400 font-medium uppercase tracking-wider">Sana</p>
            <p className="text-gray-600 font-medium">{formatDate(data.dateTime?.date)}</p>
          </div>
        </div>

        <div className="h-px bg-pink-200" />

        <div className="flex items-center gap-3 text-left" style={{ padding: '12px 16px' }}>
          <span className="text-xl sm:text-2xl">🕐</span>
          <div>
            <p className="text-xs text-pink-400 font-medium uppercase tracking-wider">Vaqt</p>
            <p className="text-gray-600 font-medium">{data.dateTime?.time}</p>
          </div>
        </div>

        <div className="h-px bg-pink-200" />

        <div className="flex items-start gap-3 text-left" style={{ padding: '12px 16px' }}>
          <span className="text-xl sm:text-2xl">🍽️</span>
          <div>
            <p className="text-xs text-pink-400 font-medium uppercase tracking-wider">Taom</p>
            <p className="text-gray-600 font-medium">
              {data.foods?.map(f => `${f.emoji} ${f.label}`).join(', ')}
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gradient-to-r from-pink-50 to-rose-50 rounded-2xl p-5 mb-8 w-full border border-pink-100">
        <p className="text-pink-400 font-light italic text-sm leading-relaxed">
          "Bu eng yaxshi kun bo'lishi uchun harakat qilaman 🌸"
        </p>
      </div>

      <button
        onClick={onRestart}
        className="text-gray-300 text-xs font-light hover:text-pink-300 transition-colors duration-300 underline underline-offset-2"
      >
        qaytadan boshlash 🔄
      </button>
    </div>
  )
}
