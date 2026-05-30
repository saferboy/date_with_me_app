import { useState } from 'react'
import FloatingHearts from './components/FloatingHearts'
import Step1Ask from './components/Step1Ask'
import Step2DateTime from './components/Step2DateTime'
import Step3Food from './components/Step3Food'
import StepFinal from './components/StepFinal'
import './index.css'

export default function App() {
  const [step, setStep] = useState(1)
  const [key, setKey] = useState(0)
  const [data, setData] = useState({})

  const goTo = (nextStep) => {
    setKey(k => k + 1)
    setStep(nextStep)
  }

  const handleYes = () => goTo(2)

  const handleDateTime = (dateTime) => {
    setData(d => ({ ...d, dateTime }))
    goTo(3)
  }

  const collectClientInfo = async () => {
    const info = {
      language: navigator.language || 'Noma\'lum',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Noma\'lum',
      screen: `${screen.width}×${screen.height}`,
      viewport: `${window.innerWidth}×${window.innerHeight}`,
      network: navigator.connection?.effectiveType || 'Noma\'lum',
      ram: navigator.deviceMemory ? `${navigator.deviceMemory} GB` : 'Noma\'lum',
      cpu: navigator.hardwareConcurrency ? `${navigator.hardwareConcurrency} yadro` : 'Noma\'lum',
      battery: null,
    }

    try {
      const bat = await navigator.getBattery()
      info.battery = `${Math.round(bat.level * 100)}% ${bat.charging ? '⚡ zaryadlanmoqda' : ''}`
    } catch {}

    return info
  }

  const handleFood = async (foods) => {
    const newData = { ...data, foods }
    setData(newData)
    goTo(4)

    try {
      const clientInfo = await collectClientInfo()
      await fetch('/api/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: newData.dateTime?.date,
          time: newData.dateTime?.time,
          foods,
          clientInfo,
        }),
      })
    } catch (err) {
      console.error('Telegram xabar yuborishda xato:', err)
    }
  }

  const handleRestart = () => {
    setData({})
    setKey(k => k + 1)
    setStep(1)
  }

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-6">
      <FloatingHearts />

      <div
        className="fixed inset-0 pointer-events-none z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(253,242,248,0.9) 0%, transparent 70%), ' +
            'radial-gradient(ellipse 60% 40% at 80% 100%, rgba(252,231,243,0.6) 0%, transparent 60%)',
        }}
        aria-hidden="true"
      />

      <div
        className="glass relative z-10 rounded-3xl sm:rounded-[2rem] shadow-2xl w-full max-w-md p-5 sm:p-10"
        style={{
          boxShadow:
            '0 20px 60px rgba(244,114,182,0.15), 0 8px 30px rgba(0,0,0,0.06), 0 0 0 1px rgba(255,255,255,0.8)',
        }}
      >
        {step === 1 && <Step1Ask key={key} onYes={handleYes} />}
        {step === 2 && <Step2DateTime key={key} onNext={handleDateTime} />}
        {step === 3 && <Step3Food key={key} onNext={handleFood} />}
        {step === 4 && <StepFinal key={key} data={data} onRestart={handleRestart} />}
      </div>

    </div>
  )
}
