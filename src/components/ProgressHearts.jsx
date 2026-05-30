export default function ProgressHearts({ step, total = 4 }) {
  return (
    <div className="flex items-center justify-center gap-1 sm:gap-2 mb-5 sm:mb-8">
      {Array.from({ length: total }).map((_, i) => {
        const filled = i < step
        return (
          <span key={i} className="flex items-center">
            <span
              className={`progress-heart text-xl sm:text-2xl transition-all duration-500 ${
                filled ? 'animate-heart-beat' : 'opacity-40 grayscale'
              }`}
              style={{ animationDelay: filled ? `${i * 0.1}s` : '0s' }}
            >
              {filled ? '💖' : '🤍'}
            </span>
            {i < total - 1 && (
              <span className={`mx-0.5 sm:mx-1 text-xs sm:text-sm transition-all duration-500 ${filled ? 'text-pink-300' : 'text-gray-200'}`}>
                —
              </span>
            )}
          </span>
        )
      })}
    </div>
  )
}
