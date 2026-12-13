import { useState, useEffect } from 'react'
import { BREATHING_EXERCISES } from '../utils/constants'
import { ambientEngine } from '../utils/audio'

export default function BreathePage({ onSessionCompleted, t }) {
  const [selected, setSelected] = useState(BREATHING_EXERCISES[0])
  const [running, setRunning] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)
  const [secondsLeft, setSecondsLeft] = useState(BREATHING_EXERCISES[0].steps[0].seconds)
  const [soundMode, setSoundMode] = useState('rain')
  const [haptic, setHaptic] = useState(true)

  useEffect(() => {
    return () => ambientEngine.stop()
  }, [])

  useEffect(() => {
    if (!running) {
      ambientEngine.stop()
      return undefined
    }

    ambientEngine.start(soundMode)
    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1
        const nextIdx = (stepIndex + 1) % selected.steps.length
        setStepIndex(nextIdx)
        if (haptic && typeof navigator !== 'undefined' && navigator.vibrate) {
          navigator.vibrate(nextIdx === 0 ? [80, 40, 80] : 50)
        }
        if (nextIdx === 0 && onSessionCompleted) {
          onSessionCompleted()
        }
        return selected.steps[nextIdx].seconds
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [running, stepIndex, selected, soundMode, haptic, onSessionCompleted])

  const chooseExercise = (ex) => {
    setRunning(false)
    setSelected(ex)
    setStepIndex(0)
    setSecondsLeft(ex.steps[0].seconds)
  }

  const currentStep = selected.steps[stepIndex]

  return (
    <div className="page">
      <div className="section-card">
        <div className="exercise-tabs">
          {BREATHING_EXERCISES.map((ex) => (
            <button
              key={ex.id}
              type="button"
              className={`tab-btn ${selected.id === ex.id ? 'active' : ''}`}
              onClick={() => chooseExercise(ex)}
            >
              {ex.title}
            </button>
          ))}
        </div>

        <div className="breathe-stage">
          <div className={`breathe-circle ${running ? 'animating' : ''}`}>
            <span>{secondsLeft}s</span>
          </div>
          <h3>{currentStep.text}</h3>
          <p className="muted">{selected.desc}</p>
        </div>

        <div className="controls-row">
          <label className="inline-field">
            <span>{t.soundLabel}:</span>
            <select
              value={soundMode}
              onChange={(e) => {
                setSoundMode(e.target.value)
                if (running) ambientEngine.start(e.target.value)
              }}
            >
              <option value="off">O‘chiq</option>
              <option value="rain">Yomg‘ir</option>
              <option value="ocean">Okean</option>
              <option value="pad">Iliq ohang</option>
            </select>
          </label>
          <label className="inline-check">
            <input
              type="checkbox"
              checked={haptic}
              onChange={(e) => setHaptic(e.target.checked)}
            />
            <span>{t.hapticLabel}</span>
          </label>
        </div>

        <button
          type="button"
          className="btn-primary"
          onClick={() => setRunning((prev) => !prev)}
        >
          {running ? 'To‘xtatish' : 'Boshlash'}
        </button>
      </div>
    </div>
  )
}
