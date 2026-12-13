import { useState, useEffect, useCallback } from 'react'
import { getMoods, saveMoods } from '../utils/storage'

export function useMoods(userId) {
  const [moods, setMoods] = useState([])

  useEffect(() => {
    if (userId) {
      setMoods(getMoods(userId))
    } else {
      setMoods([])
    }
  }, [userId])

  const addMood = useCallback(
    (value, note = '') => {
      if (!userId) return
      const now = new Date()
      const today = now.toDateString()
      const newMood = {
        id: Date.now(),
        value,
        note: note.trim(),
        date: today,
        timestamp: now.toISOString(),
        userId,
      }
      const updated = [newMood, ...moods.filter((m) => m.date !== today)]
      setMoods(updated)
      saveMoods(userId, updated)
    },
    [userId, moods]
  )

  return { moods, addMood }
}
