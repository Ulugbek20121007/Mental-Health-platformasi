import { useState, useEffect } from 'react'
import { getTheme, setTheme as saveTheme } from '../utils/storage'

function resolveSystemTheme() {
  return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
    ? 'light'
    : 'dark'
}

export function useTheme() {
  const [theme, setThemeState] = useState(() => getTheme())

  useEffect(() => {
    const apply = () => {
      const effective = theme === 'auto' ? resolveSystemTheme() : theme
      document.documentElement.setAttribute('data-theme', effective)
    }

    apply()
    saveTheme(theme)

    if (theme !== 'auto' || !window.matchMedia) return undefined
    const mq = window.matchMedia('(prefers-color-scheme: light)')
    mq.addEventListener('change', apply)
    return () => mq.removeEventListener('change', apply)
  }, [theme])

  const cycleTheme = () => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : prev === 'light' ? 'auto' : 'dark'))
  }

  return { theme, setTheme: setThemeState, cycleTheme }
}
