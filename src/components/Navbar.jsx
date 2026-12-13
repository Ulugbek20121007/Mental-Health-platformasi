export default function Navbar({
  active,
  setActive,
  theme,
  cycleTheme,
  lang,
  setLang,
  isOnline,
  t,
  onLogout,
}) {
  const items = [
    { id: 'home', icon: '🏠', label: t.nav.home },
    { id: 'mood', icon: '😊', label: t.nav.mood },
    { id: 'breathe', icon: '🌬️', label: t.nav.breathe },
    { id: 'chat', icon: '💬', label: t.nav.chat },
    { id: 'help', icon: '🤝', label: t.nav.help },
    { id: 'community', icon: '🫶', label: t.nav.community },
    { id: 'admin', icon: '📈', label: t.nav.admin },
  ]

  const themeIcon = theme === 'dark' ? '🌙' : theme === 'light' ? '☀️' : '🖥️'

  return (
    <nav className="navbar">
      {!isOnline && <div className="offline-banner">{t.offline}</div>}
      <div className="nav-top">
        <div className="nav-brand">
          <span className="logo">💜</span>
          <span className="brand-name">CalmUZ</span>
        </div>
        <div className="nav-actions">
          <select
            className="lang-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Language"
          >
            <option value="uz">UZ</option>
            <option value="ru">RU</option>
            <option value="en">EN</option>
          </select>
          <button
            className="icon-btn"
            onClick={cycleTheme}
            title={`Theme: ${theme}`}
            type="button"
          >
            {themeIcon}
          </button>
          <button className="icon-btn" onClick={onLogout} title={t.logout} type="button">
            🚪
          </button>
        </div>
      </div>
      <div className="nav-items scrollable">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={`nav-item ${active === item.id ? 'active' : ''}`}
            onClick={() => setActive(item.id)}
          >
            <span className="nav-icon">{item.icon}</span>
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  )
}
