import { useState } from 'react'
import { getEmergencyContact, saveEmergencyContact } from '../utils/storage'

export default function EmergencyBar({ t }) {
  const [open, setOpen] = useState(false)
  const [contact, setContact] = useState(() => getEmergencyContact())
  const [savedMsg, setSavedMsg] = useState(false)

  const handleSave = (e) => {
    e.preventDefault()
    saveEmergencyContact(contact)
    setSavedMsg(true)
    setTimeout(() => setSavedMsg(false), 2000)
  }

  const smsHref = `sms:${contact.phone}?body=${encodeURIComponent(
    'Salom, menga hozir biroz yordam va qo‘llab-quvvatlash kerak. Iltimos, bog‘laning.'
  )}`

  return (
    <>
      <button type="button" className="sos-floating" onClick={() => setOpen(true)}>
        🚨 {t.sos}
      </button>

      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="emergency-modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-head">
              <h3>{t.emergencyTitle}</h3>
              <button type="button" className="icon-btn" onClick={() => setOpen(false)}>
                ✕
              </button>
            </div>
            <div className="emergency-links">
              <a className="emergency-btn danger" href="tel:103">
                🚑 {t.call103}
              </a>
              <a className="emergency-btn primary" href="tel:1146">
                ☎️ {t.callHotline}
              </a>
              <a className="emergency-btn accent" href={smsHref}>
                💬 {t.smsClose} ({contact.name})
              </a>
            </div>
            <form className="contact-form" onSubmit={handleSave}>
              <input
                type="text"
                value={contact.name}
                onChange={(e) => setContact({ ...contact, name: e.target.value })}
                placeholder="Yaqin inson ismi"
              />
              <input
                type="tel"
                value={contact.phone}
                onChange={(e) => setContact({ ...contact, phone: e.target.value })}
                placeholder="+998901234567"
              />
              <button type="submit" className="btn-secondary">
                {savedMsg ? 'Saqlandi ✓' : 'Kontaktni saqlash'}
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
