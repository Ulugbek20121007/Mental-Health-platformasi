const USERS_KEY = 'calmuz-users'
const SESSION_KEY = 'calmuz-session'
const THEME_KEY = 'calmuz-theme'
const LANG_KEY = 'calmuz-lang'
const ONBOARDING_KEY = 'calmuz-onboarding-done'
const REMINDER_KEY = 'calmuz-reminder'
const EMERGENCY_CONTACT_KEY = 'calmuz-emergency-contact'
const AI_CONFIG_KEY = 'calmuz-ai-config'
const COMMUNITY_KEY = 'calmuz-community-posts'
const BOOKINGS_KEY = 'calmuz-psych-bookings'
const moodsKey = (userId) => `calmuz-moods-${userId}`
const goalsKey = (userId) => `calmuz-goals-${userId}`

function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}

function writeJson(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
}

export const getUsers = () => readJson(USERS_KEY, [])
export const saveUsers = (users) => writeJson(USERS_KEY, users)

export const getSession = () => readJson(SESSION_KEY, null)
export const setSession = (user) =>
  user ? writeJson(SESSION_KEY, user) : localStorage.removeItem(SESSION_KEY)

export const getTheme = () => localStorage.getItem(THEME_KEY) || 'auto'
export const setTheme = (theme) => localStorage.setItem(THEME_KEY, theme)

export const getLang = () => localStorage.getItem(LANG_KEY) || 'uz'
export const setLang = (lang) => localStorage.setItem(LANG_KEY, lang)

export const getOnboardingDone = () => localStorage.getItem(ONBOARDING_KEY) === 'true'
export const setOnboardingDone = (done) => localStorage.setItem(ONBOARDING_KEY, String(done))

export const getReminder = () =>
  readJson(REMINDER_KEY, { enabled: false, time: '20:00', lastNotifiedDate: '' })
export const saveReminder = (cfg) => writeJson(REMINDER_KEY, cfg)

export const getEmergencyContact = () =>
  readJson(EMERGENCY_CONTACT_KEY, { name: 'Yaqin inson', phone: '+998901234567' })
export const saveEmergencyContact = (contact) => writeJson(EMERGENCY_CONTACT_KEY, contact)

export const getAiConfig = () =>
  readJson(AI_CONFIG_KEY, { provider: 'openai', apiKey: '', model: '' })
export const saveAiConfig = (cfg) => writeJson(AI_CONFIG_KEY, cfg)

export const getMoods = (userId) => readJson(moodsKey(userId), [])
export const saveMoods = (userId, moods) => writeJson(moodsKey(userId), moods)

export const getGoals = (userId) =>
  readJson(goalsKey(userId), [
    { id: 'meditate', title: 'Bu hafta 5 marta meditatsiya / nafas mashqi', current: 2, target: 5 },
    { id: 'journal', title: 'Haftada 4 marta kundalik yozish', current: 1, target: 4 },
  ])
export const saveGoals = (userId, goals) => writeJson(goalsKey(userId), goals)

export const getCommunityPosts = () =>
  readJson(COMMUNITY_KEY, [
    {
      id: 101,
      alias: 'Anonim #24',
      text: 'Bugun 4-7-8 nafas mashqini 5 daqiqa qildim, yurak urishim ancha tinchlandi.',
      supports: 7,
      supported: false,
      createdAt: new Date(Date.now() - 86400000).toISOString(),
    },
    {
      id: 102,
      alias: 'Anonim #51',
      text: 'Imtihondan oldin juda hayajonlangandim, kundalikka yozib yengil tortdim.',
      supports: 11,
      supported: false,
      createdAt: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
  ])
export const saveCommunityPosts = (posts) => writeJson(COMMUNITY_KEY, posts)

export const getBookings = () => readJson(BOOKINGS_KEY, [])
export const saveBookings = (bookings) => writeJson(BOOKINGS_KEY, bookings)
