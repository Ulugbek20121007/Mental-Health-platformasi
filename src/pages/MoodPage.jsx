import { useState, useMemo } from 'react'
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts'
import { MOODS } from '../utils/constants'
import { buildChartSeries } from '../utils/analytics'
import EmptyState from '../components/EmptyState'

export default function MoodPage({ moods, addMood, onJournalLogged, t }) {
  const [selected, setSelected] = useState(4)
  const [note, setNote] = useState('')
  const [range, setRange] = useState(7)
  const [query, setQuery] = useState('')
  const [saved, setSaved] = useState(false)

  const chartData = useMemo(() => buildChartSeries(moods, range), [moods, range])

  const filteredMoods = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return moods
    return moods.filter((m) => (m.note || '').toLowerCase().includes(q))
  }, [moods, query])

  const handleSubmit = (e) => {
    e.preventDefault()
    addMood(selected, note)
    if (note.trim() && onJournalLogged) onJournalLogged()
    setNote('')
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  return (
    <div className="page">
      <form className="section-card" onSubmit={handleSubmit}>
        <h3>{t.journalTitle}</h3>
        <div className="mood-picker">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              className={`mood-choice ${selected === m.id ? 'active' : ''}`}
              onClick={() => setSelected(m.id)}
            >
              <span className="emoji">{m.emoji}</span>
              <span className="label">{m.label}</span>
            </button>
          ))}
        </div>
        <textarea
          rows={4}
          className="journal-input"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t.journalPlaceholder}
        />
        <button type="submit" className="btn-primary">
          {saved ? 'Saqlandi ✓' : t.saveMood}
        </button>
      </form>

      <div className="section-card">
        <div className="section-head">
          <h3>{t.moodChartTitle}</h3>
          <div className="segmented">
            <button
              type="button"
              className={range === 7 ? 'active' : ''}
              onClick={() => setRange(7)}
            >
              {t.days7}
            </button>
            <button
              type="button"
              className={range === 30 ? 'active' : ''}
              onClick={() => setRange(30)}
            >
              {t.days30}
            </button>
          </div>
        </div>
        <div className="chart-box">
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
              <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={12} />
              <YAxis domain={[1, 5]} ticks={[1, 2, 3, 4, 5]} stroke="var(--text-muted)" fontSize={12} />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="mood"
                stroke="#7c6af0"
                strokeWidth={3}
                dot={{ r: 4, fill: '#34d399' }}
                connectNulls
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="section-card">
        <div className="section-head">
          <h3>Yozuvlar arxivi ({filteredMoods.length})</h3>
          <input
            type="search"
            className="search-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Kundalikdan qidirish..."
          />
        </div>
        {filteredMoods.length === 0 ? (
          <EmptyState icon="📓" title={t.emptyMoods} />
        ) : (
          <div className="journal-list">
            {filteredMoods.map((entry) => {
              const meta = MOODS.find((m) => m.id === entry.value) || MOODS[2]
              return (
                <div key={entry.id} className="journal-item">
                  <div className="journal-meta">
                    <span>
                      {meta.emoji} <strong>{meta.label}</strong>
                    </span>
                    <small>{entry.date}</small>
                  </div>
                  {entry.note && <p className="journal-text">{entry.note}</p>}
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
