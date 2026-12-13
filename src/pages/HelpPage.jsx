import { useState } from 'react'
import { PSYCHOLOGISTS } from '../utils/constants'
import { getBookings, saveBookings } from '../utils/storage'

export default function HelpPage({ t }) {
  const [bookings, setBookings] = useState(() => getBookings())
  const [selectedSlot, setSelectedSlot] = useState({})
  const [chatTarget, setChatTarget] = useState(null)
  const [msg, setMsg] = useState('')
  const [sentInfo, setSentInfo] = useState('')

  const book = (psych) => {
    const slot = selectedSlot[psych.id] || psych.slots[0]
    const entry = {
      id: Date.now(),
      psychId: psych.id,
      psychName: psych.name,
      slot,
    }
    const updated = [entry, ...bookings]
    setBookings(updated)
    saveBookings(updated)
  }

  const sendDirect = (e) => {
    e.preventDefault()
    if (!msg.trim() || !chatTarget) return
    setSentInfo(`${chatTarget.name} ga xabaringiz yuborildi.`)
    setMsg('')
    setTimeout(() => setSentInfo(''), 2500)
  }

  return (
    <div className="page">
      <div className="psych-list">
        {PSYCHOLOGISTS.map((p) => (
          <div key={p.id} className="section-card psych-card">
            <div className="section-head">
              <div>
                <h3>{p.name}</h3>
                <p className="muted">
                  {p.specialty} · {p.experience}
                </p>
              </div>
              <span className={`status-dot ${p.online ? 'online' : ''}`}>
                {p.online ? 'Online' : 'Offline'}
              </span>
            </div>
            <div className="booking-row">
              <select
                value={selectedSlot[p.id] || p.slots[0]}
                onChange={(e) =>
                  setSelectedSlot({ ...selectedSlot, [p.id]: e.target.value })
                }
              >
                {p.slots.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
              <button type="button" className="btn-primary sm" onClick={() => book(p)}>
                {t.bookSession}
              </button>
              <button
                type="button"
                className="btn-secondary sm"
                onClick={() => setChatTarget(p)}
              >
                Chat
              </button>
            </div>
          </div>
        ))}
      </div>

      {chatTarget && (
        <form className="section-card" onSubmit={sendDirect}>
          <h4>{chatTarget.name} bilan yozishish</h4>
          <input
            type="text"
            className="search-input full"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            placeholder="Savolingizni yozing..."
          />
          <button type="submit" className="btn-primary sm">
            {t.send}
          </button>
          {sentInfo && <p className="success-text">{sentInfo}</p>}
        </form>
      )}

      {bookings.length > 0 && (
        <div className="section-card">
          <h3>Mening bronlarim ({bookings.length})</h3>
          <ul className="booking-list">
            {bookings.map((b) => (
              <li key={b.id}>
                <strong>{b.psychName}</strong> — {b.slot} ({t.booked})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  )
}
