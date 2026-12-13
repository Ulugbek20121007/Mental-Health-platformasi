import { MOODS } from '../utils/constants'
import { calculateStreak, buildWeeklyReport } from '../utils/analytics'
import { useReminder } from '../hooks/useReminder'

export default function HomePage({ moods, goals, onIncrementGoal, setActive, user, lang, t }) {
  const streak = calculateStreak(moods)
  const report = buildWeeklyReport(moods, lang)
  const { reminder, toggleReminder, updateTime, notifyNow } = useReminder(t.reminderPrompt)
  const latestMood = moods[0] ? MOODS.find((m) => m.id === moods[0].value) : null

  return (
    <div className="page">
      <div className="hero-card">
        <h1>
          {t.hello}, {user?.name || 'do‘st'} 👋
        </h1>
        <p>{t.subtitle}</p>
        <div className="streak-pill">
          🔥 {streak} {t.streakUnit}
        </div>
      </div>

      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-label">{t.weeklyReport}</span>
          {report.count > 0 ? (
            <p className="report-text">
              Bu hafta o‘rtacha kayfiyatingiz <strong>{report.average}</strong>, eng yaxshi kun —{' '}
              <strong>{report.bestDay}</strong>.
            </p>
          ) : (
            <p className="report-text">Haftalik hisobot uchun kamida 1 ta kayfiyat belgilang.</p>
          )}
        </div>

        <div className="stat-card">
          <span className="stat-label">{t.reminderTitle}</span>
          <div className="reminder-row">
            <input
              type="time"
              value={reminder.time}
              onChange={(e) => updateTime(e.target.value)}
            />
            <button type="button" className="btn-secondary sm" onClick={toggleReminder}>
              {reminder.enabled ? t.disableReminder : t.enableReminder}
            </button>
            <button
              type="button"
              className="btn-secondary sm"
              onClick={() => notifyNow(t.reminderPrompt)}
            >
              {t.testReminder}
            </button>
          </div>
        </div>
      </div>

      <div className="section-card">
        <div className="section-head">
          <h3>{t.goalsTitle}</h3>
          {latestMood && (
            <span className="badge">
              {latestMood.emoji} {latestMood.label}
            </span>
          )}
        </div>
        <div className="goals-list">
          {goals.map((g) => {
            const pct = Math.min(100, Math.round((g.current / g.target) * 100))
            return (
              <div key={g.id} className="goal-item">
                <div className="goal-top">
                  <span>{g.title}</span>
                  <strong>
                    {g.current}/{g.target}
                  </strong>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <button
                  type="button"
                  className="btn-secondary sm"
                  onClick={() => onIncrementGoal(g.id)}
                  disabled={g.current >= g.target}
                >
                  {g.current >= g.target ? 'Bajarildi ✓' : '+1 qadam qo‘shish'}
                </button>
              </div>
            )
          })}
        </div>
      </div>

      <div className="quick-grid">
        <button type="button" className="quick-tile" onClick={() => setActive('mood')}>
          <span>📊</span>
          <strong>Kayfiyat & Journal</strong>
        </button>
        <button type="button" className="quick-tile" onClick={() => setActive('breathe')}>
          <span>🌬️</span>
          <strong>Nafas & Ovoz</strong>
        </button>
        <button type="button" className="quick-tile" onClick={() => setActive('chat')}>
          <span>🤖</span>
          <strong>AI Chat</strong>
        </button>
        <button type="button" className="quick-tile" onClick={() => setActive('help')}>
          <span>🤝</span>
          <strong>Psixolog bron</strong>
        </button>
      </div>
    </div>
  )
}
