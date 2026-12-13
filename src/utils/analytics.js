import { WEEKDAYS } from './i18n'

export function calculateStreak(moods) {
  if (!moods.length) return 0
  const dateSet = new Set(
    moods.map((m) => {
      const d = m.timestamp ? new Date(m.timestamp) : new Date(m.date)
      return d.toDateString()
    })
  )

  let streak = 0
  const cursor = new Date()
  if (!dateSet.has(cursor.toDateString())) {
    cursor.setDate(cursor.getDate() - 1)
  }

  while (dateSet.has(cursor.toDateString())) {
    streak += 1
    cursor.setDate(cursor.getDate() - 1)
  }
  return streak
}

export function buildWeeklyReport(moods, lang = 'uz') {
  const weekAgo = Date.now() - 7 * 86400000
  const recent = moods.filter((m) => {
    const t = m.timestamp ? new Date(m.timestamp).getTime() : new Date(m.date).getTime()
    return t >= weekAgo
  })

  if (!recent.length) {
    return { count: 0, average: 0, bestDay: null }
  }

  const avg = recent.reduce((sum, m) => sum + Number(m.value || 0), 0) / recent.length
  const best = [...recent].sort((a, b) => b.value - a.value)[0]
  const bestDate = best.timestamp ? new Date(best.timestamp) : new Date(best.date)
  const dayNames = WEEKDAYS[lang] || WEEKDAYS.uz

  return {
    count: recent.length,
    average: Number(avg.toFixed(1)),
    bestDay: dayNames[bestDate.getDay()],
  }
}

export function buildChartSeries(moods, days = 7) {
  const byDay = new Map()
  moods.forEach((m) => {
    const d = m.timestamp ? new Date(m.timestamp) : new Date(m.date)
    byDay.set(d.toDateString(), Number(m.value))
  })

  const series = []
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const label = `${d.getDate()}/${d.getMonth() + 1}`
    series.push({
      label,
      mood: byDay.has(d.toDateString()) ? byDay.get(d.toDateString()) : null,
    })
  }
  return series
}
