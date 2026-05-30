import { useEffect, useState } from 'react'

const HEART_EMOJIS = ['💗', '💖', '💕', '🌸', '✨', '💝', '🩷']

export default function FloatingHearts() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const spawn = () => {
      const id = Date.now() + Math.random()
      const size = Math.random() * 20 + 14
      const duration = Math.random() * 6 + 7
      const left = Math.random() * 100
      const delay = Math.random() * 2
      const emoji = HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)]

      setHearts(prev => [...prev.slice(-18), { id, size, duration, left, delay, emoji }])

      setTimeout(() => {
        setHearts(prev => prev.filter(h => h.id !== id))
      }, (duration + delay) * 1000 + 200)
    }

    spawn()
    const interval = setInterval(spawn, 1200)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {hearts.map(h => (
        <span
          key={h.id}
          className="absolute animate-float-up select-none"
          style={{
            left: `${h.left}%`,
            bottom: '-40px',
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
            opacity: 0,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}
