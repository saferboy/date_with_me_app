import { useState } from 'react'
import ProgressHearts from './ProgressHearts'

const FOODS = [
  { id: 'pizza',  emoji: '🍕', label: 'Pizza',  desc: 'issiq va mazali' },
  { id: 'sushi',  emoji: '🍣', label: 'Sushi',  desc: 'nafis va yangi' },
  { id: 'burger', emoji: '🍔', label: 'Burger', desc: 'klassik va qiziqarli' },
  { id: 'pasta',  emoji: '🍝', label: 'Pasta',  desc: 'romantik kayfiyat' },
  { id: 'tacos',  emoji: '🌮', label: 'Tacos',  desc: 'achchiq va o\'ynoqi' },
  { id: 'ramen',  emoji: '🍜', label: 'Ramen',  desc: 'iliq va qulay' },
]

export default function Step3Food({ onNext }) {
  const [selected, setSelected] = useState([])
  const [error, setError] = useState('')

  const toggle = (id) => {
    setError('')
    setSelected(prev =>
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    )
  }

  const handleNext = () => {
    if (selected.length === 0) {
      setError('Kamida bittasini tanlang, iltimos 🥺')
      return
    }
    onNext(selected.map(id => FOODS.find(f => f.id === id)))
  }

  return (
    <div className="step-enter flex flex-col items-center w-full">
      <ProgressHearts step={3} />

      <div className="text-4xl mb-4 animate-float-gentle select-none">🍽️</div>

      <h2 className="font-serif-display text-3xl sm:text-4xl text-pink-500 font-semibold mb-1 text-center leading-snug">
        Nima yegimiz keladi? ✨
      </h2>
      <p className="text-gray-400 text-sm mb-7 font-light">
        (bir nechtasini tanlasangiz ham bo'ladi)
      </p>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 w-full mb-6">
        {FOODS.map((food, i) => {
          const isSelected = selected.includes(food.id)
          return (
            <button
              key={food.id}
              onClick={() => toggle(food.id)}
              className={`food-card glass rounded-2xl p-4 flex flex-col items-center gap-2 border-2 ${
                isSelected
                  ? 'selected border-pink-400'
                  : 'border-transparent hover:border-pink-100'
              }`}
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className={`text-3xl transition-transform duration-300 ${isSelected ? 'scale-110' : ''}`}>
                {food.emoji}
              </span>
              <span className={`font-semibold text-sm ${isSelected ? 'text-pink-500' : 'text-gray-600'}`}>
                {food.label}
              </span>
              <span className="text-xs text-gray-400 font-light">{food.desc}</span>
              {isSelected && (
                <span className="absolute top-2 right-2 text-xs text-pink-400 animate-bounce-in">✓</span>
              )}
            </button>
          )
        })}
      </div>

      {selected.length > 0 && (
        <p className="text-pink-300 text-xs mb-3 animate-fade-in font-light">
          {selected.length === 1 ? 'ajoyib tanlov 💕' : `voy, ${selected.length} ta tanlov — zo'r ✨`}
        </p>
      )}

      {error && (
        <p className="text-pink-400 text-sm mb-3 animate-bounce-in font-light">{error}</p>
      )}

      <div style={{ display: 'flex', justifyContent: 'center', marginTop: '2rem', marginBottom: '1.5rem' }}>
        <button
          onClick={handleNext}
          className="btn-pink text-white font-semibold rounded-full text-xl shadow-lg flex items-center justify-center gap-2"
          style={{ padding: '8px 36px' }}
        >
          Rejalashtiramiz! 💖
        </button>
      </div>
    </div>
  )
}
