import { useState, useEffect, useCallback } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { useAuth } from './hooks/useAuth'
import { useTheme } from './hooks/useTheme'
import { useMoods } from './hooks/useMoods'
import {
  getLang,
  setLang as saveLang,
  getOnboardingDone,
  setOnboardingDone,
  getGoals,
  saveGoals,
} from './utils/storage'
import { TRANSLATIONS } from './utils/i18n'
import Navbar from './components/Navbar'
import OnboardingModal from './components/OnboardingModal'
import EmergencyBar from './components/EmergencyBar'
import SkeletonCard from './components/SkeletonCard'
import AuthPage from './pages/AuthPage'
import HomePage from './pages/HomePage'
import MoodPage from './pages/MoodPage'
import BreathePage from './pages/BreathePage'
import ChatPage from './pages/ChatPage'
import HelpPage from './pages/HelpPage'
import CommunityPage from './pages/CommunityPage'
import AdminPage from './pages/AdminPage'
import './styles/App.css'

export default function App() {
  const { user, login, register, logout } = useAuth()
  const { theme, cycleTheme } = useTheme()
  const { moods, addMood } = useMoods(user?.id)
  const [active, setActive] = useState('home')
  const [switching, setSwitching] = useState(false)
  const [lang, setLangState] = useState(() => getLang())
  const [showOnboarding, setShowOnboarding] = useState(() => !getOnboardingDone())
  const [isOnline, setIsOnline] = useState(() => navigator.onLine)
  const [goals, setGoals] = useState([])

  const t = TRANSLATIONS[lang] || TRANSLATIONS.uz

  useEffect(() => {
    saveLang(lang)
  }, [lang])

  useEffect(() => {
    const onOnline = () => setIsOnline(true)
    const onOffline = () => setIsOnline(false)
    window.addEventListener('online', onOnline)
    window.addEventListener('offline', onOffline)
    return () => {
      window.removeEventListener('online', onOnline)
      window.removeEventListener('offline', onOffline)
    }
  }, [])

  useEffect(() => {
    if (user?.id) {
      setGoals(getGoals(user.id))
    }
  }, [user?.id])

  const incrementGoal = useCallback(
    (goalId) => {
      if (!user?.id) return
      setGoals((prev) => {
        const updated = prev.map((g) =>
          g.id === goalId ? { ...g, current: Math.min(g.target, g.current + 1) } : g
        )
        saveGoals(user.id, updated)
        return updated
      })
    },
    [user?.id]
  )

  const navigate = (tab) => {
    if (tab === active) return
    setSwitching(true)
    setActive(tab)
    setTimeout(() => setSwitching(false), 180)
  }

  const finishOnboarding = () => {
    setOnboardingDone(true)
    setShowOnboarding(false)
  }

  const handleLogout = () => {
    logout()
    setActive('home')
  }

  if (!user) {
    return <AuthPage onLogin={login} onRegister={register} />
  }

  return (
    <div className="app">
      {showOnboarding && <OnboardingModal onComplete={finishOnboarding} />}

      <Navbar
        active={active}
        setActive={navigate}
        theme={theme}
        cycleTheme={cycleTheme}
        lang={lang}
        setLang={setLangState}
        isOnline={isOnline}
        t={t}
        onLogout={handleLogout}
      />

      <main className="main-content">
        {switching ? (
          <SkeletonCard />
        ) : (
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
            >
              {active === 'home' && (
                <HomePage
                  moods={moods}
                  goals={goals}
                  onIncrementGoal={incrementGoal}
                  setActive={navigate}
                  user={user}
                  lang={lang}
                  t={t}
                />
              )}
              {active === 'mood' && (
                <MoodPage
                  moods={moods}
                  addMood={addMood}
                  onJournalLogged={() => incrementGoal('journal')}
                  t={t}
                />
              )}
              {active === 'breathe' && (
                <BreathePage
                  onSessionCompleted={() => incrementGoal('meditate')}
                  t={t}
                />
              )}
              {active === 'chat' && <ChatPage t={t} />}
              {active === 'help' && <HelpPage t={t} />}
              {active === 'community' && <CommunityPage t={t} />}
              {active === 'admin' && <AdminPage />}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

      <EmergencyBar t={t} />
    </div>
  )
}
