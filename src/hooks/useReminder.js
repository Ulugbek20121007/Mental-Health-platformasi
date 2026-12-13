import { useState, useEffect, useCallback } from 'react'
import { getReminder, saveReminder } from '../utils/storage'

export function useReminder(promptText) {
  const [reminder, setReminder] = useState(() => getReminder())

  useEffect(() => {
    saveReminder(reminder)
  }, [reminder])

  const notifyNow = useCallback(
    (bodyText = promptText) => {
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        new Notification('CalmUZ', { body: bodyText, icon: '/icon.svg' })
        return true
      }
      return false
    },
    [promptText]
  )

  useEffect(() => {
    if (!reminder.enabled) return undefined
    const id = setInterval(() => {
      const now = new Date()
      const hh = String(now.getHours()).padStart(2, '0')
      const mm = String(now.getMinutes()).padStart(2, '0')
      const current = `${hh}:${mm}`
      const today = now.toDateString()
      if (current === reminder.time && reminder.lastNotifiedDate !== today) {
        notifyNow(promptText)
        setReminder((prev) => ({ ...prev, lastNotifiedDate: today }))
      }
    }, 30000)
    return () => clearInterval(id)
  }, [reminder, notifyNow, promptText])

  const toggleReminder = async () => {
    if (!reminder.enabled && 'Notification' in window && Notification.permission === 'default') {
      await Notification.requestPermission()
    }
    setReminder((prev) => ({ ...prev, enabled: !prev.enabled }))
  }

  const updateTime = (time) => {
    setReminder((prev) => ({ ...prev, time }))
  }

  return { reminder, toggleReminder, updateTime, notifyNow }
}
