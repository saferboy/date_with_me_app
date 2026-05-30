import { useState, useRef, useCallback } from 'react'

export default function Step1Ask({ onYes }) {
  const [noPos, setNoPos] = useState({ x: 0, y: 0 })
  const [noClicks, setNoClicks] = useState(0)
  const [isEscaping, setIsEscaping] = useState(false)
  const noBtnRef = useRef(null)
  const containerRef = useRef(null)

  const escapeNo = useCallback(() => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const maxX = rect.width - 100
    const maxY = rect.height - 50

    const newX = Math.random() * maxX - maxX / 2
    const newY = Math.random() * maxY - maxY / 2

    setNoPos({ x: newX, y: newY })
    setNoClicks(c => c + 1)
    setIsEscaping(true)
    setTimeout(() => setIsEscaping(false), 300)
  }, [])

  const noMessages = [
    'Yo\'q 😅', 'Yana 🙈', 'Baribir yo\'q 🫣', 'Rostdan? 🥺',
    'Ishonchmi? 💔', 'O\'ylang 🥹', 'Iltimos? 🌸',
  ]
  const noLabel = noMessages[Math.min(noClicks, noMessages.length - 1)]

  const yesScale = 1

  return (
    <div className="step-enter flex flex-col items-center w-full">
      {/* Cute icon */}
      <div className="animate-float-gentle text-5xl sm:text-6xl mb-3 sm:mb-4 select-none">💌</div>

      {/* Heading */}
      <h1
        className="font-serif-display text-3xl sm:text-5xl text-pink-500 font-semibold mb-3 leading-tight text-center"
        style={{ textShadow: '0 2px 20px rgba(244,114,182,0.2)' }}
      >
        Men bilan <em className="italic text-pink-400">uchrashuvga</em><br />
        chiqasizmi?
      </h1>

      <p className="text-gray-400 text-sm mb-10 font-light tracking-wide">
        (iltimos, yo'q demang 🥹)
      </p>

      {/* Buttons area */}
      <div
        ref={containerRef}
        className="relative flex items-center justify-center gap-6 w-full"
        style={{ minHeight: '80px' }}
      >
        {/* Yes button */}
        <button
          onClick={onYes}
          className="btn-pink text-white font-semibold rounded-full shadow-lg animate-pulse-glow text-xl sm:text-2xl"
          style={{
            padding: '5px 16px',
            whiteSpace: 'nowrap',
            display: 'inline-block',
            border: '2px solid rgba(255,255,255,0.35)',
            transform: `scale(${yesScale})`,
            transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1)',
            transformOrigin: 'center',
          }}
        >
          Ha <span style={{ fontSize: '1.3em' }}>💖</span>
        </button>

        {/* No button — escapes on hover/click */}
        <button
          ref={noBtnRef}
          onMouseEnter={escapeNo}
          onClick={escapeNo}
          className={`no-btn bg-white text-gray-400 font-medium px-3 py-2 rounded-2xl border-2 border-gray-100 text-lg select-none ${isEscaping ? 'scale-90' : ''}`}
          style={{
            transform: `translate(${noPos.x}px, ${noPos.y}px) ${isEscaping ? 'scale(0.9)' : 'scale(1)'}`,
            transition: isEscaping ? 'transform 0.15s ease-out' : 'transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)',
            position: noClicks > 0 ? 'relative' : 'relative',
          }}
        >
          {noLabel}
        </button>
      </div>

    </div>
  )
}
