import { useState } from 'react'
import { motion } from 'framer-motion'

const STEPS = [
  {
    icon: '📊',
    title: 'Kayfiyat va kundalikni kuzating',
    desc: 'Har kuni kayfiyatingizni belgilang, batafsil yozuv qoldiring va 7/30 kunlik grafikda o‘zgarishni ko‘ring.',
  },
  {
    icon: '🌬️',
    title: 'Nafas mashqlari va ambient ovoz',
    desc: 'Yomg‘ir yoki okean ovozi hamda telefon vibratsiyasi (haptic feedback) bilan tez tinchlaning.',
  },
  {
    icon: '🤖',
    title: 'AI yordamchi va tezkor SOS',
    desc: 'OpenAI yoki Grok API bilan suhbatlashing, kerak bo‘lsa bir bosishda 103 yoki yaqin insonga xabar yuboring.',
  },
]

export default function OnboardingModal({ onComplete }) {
  const [step, setStep] = useState(0)
  const current = STEPS[step]

  const next = () => {
    if (step < STEPS.length - 1) {
      setStep(step + 1)
    } else {
      onComplete()
    }
  }

  return (
    <div className="modal-backdrop">
      <motion.div
        className="onboarding-card"
        initial={{ opacity: 0, scale: 0.94 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.25 }}
      >
        <div className="onboarding-icon">{current.icon}</div>
        <div className="onboarding-dots">
          {STEPS.map((_, idx) => (
            <span key={idx} className={`dot ${idx === step ? 'active' : ''}`} />
          ))}
        </div>
        <h2>{current.title}</h2>
        <p>{current.desc}</p>
        <div className="onboarding-actions">
          <button type="button" className="btn-secondary" onClick={onComplete}>
            O‘tkazib yuborish
          </button>
          <button type="button" className="btn-primary" onClick={next}>
            {step === STEPS.length - 1 ? 'Boshlash' : 'Keyingi'}
          </button>
        </div>
      </motion.div>
    </div>
  )
}
