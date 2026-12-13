import { useState } from 'react'
import { AI_RESPONSES } from '../utils/constants'
import { getAiConfig, saveAiConfig } from '../utils/storage'

function localFallbackReply(text) {
  const lower = text.toLowerCase()
  const pool =
    lower.includes('xafa') || lower.includes('yomon') || lower.includes('gru')
      ? AI_RESPONSES.sad
      : lower.includes('stress') || lower.includes('qo‘rq') || lower.includes('tashvish')
        ? AI_RESPONSES.anxious
        : lower.includes('xursand') || lower.includes('ajoyib') || lower.includes('yaxshi')
          ? AI_RESPONSES.happy
          : AI_RESPONSES.default
  return pool[Math.floor(Math.random() * pool.length)]
}

export default function ChatPage({ t }) {
  const [messages, setMessages] = useState([
    { id: 1, role: 'assistant', text: AI_RESPONSES.greeting[0] },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [showCfg, setShowCfg] = useState(false)
  const [cfg, setCfg] = useState(() => getAiConfig())

  const saveConfig = (e) => {
    e.preventDefault()
    saveAiConfig(cfg)
    setShowCfg(false)
  }

  const sendMessage = async (e) => {
    e.preventDefault()
    const trimmed = input.trim()
    if (!trimmed || loading) return

    const userMsg = { id: Date.now(), role: 'user', text: trimmed }
    setMessages((prev) => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      let replyText = ''
      if (cfg.apiKey.trim()) {
        const endpoint =
          cfg.provider === 'grok'
            ? 'https://api.x.ai/v1/chat/completions'
            : 'https://api.openai.com/v1/chat/completions'
        const model =
          cfg.model.trim() || (cfg.provider === 'grok' ? 'grok-2-latest' : 'gpt-4o-mini')

        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${cfg.apiKey.trim()}`,
          },
          body: JSON.stringify({
            model,
            messages: [
              {
                role: 'system',
                content:
                  "Siz CalmUZ ilovasining empatik ruhiy salomatlik yordamchisisiz. Foydalanuvchi qaysi tilda yozsa (o'zbek, rus yoki ingliz), shu tilda qisqa, iliq va amaliy javob bering.",
              },
              { role: 'user', content: trimmed },
            ],
          }),
        })
        if (res.ok) {
          const data = await res.json()
          replyText = data?.choices?.[0]?.message?.content?.trim() || ''
        }
      }
      if (!replyText) {
        replyText = localFallbackReply(trimmed)
      }
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', text: replyText },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', text: localFallbackReply(trimmed) },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="page">
      <div className="section-card chat-card">
        <div className="section-head">
          <h3>AI Suhbatdosh ({cfg.apiKey ? cfg.provider.toUpperCase() : 'Demo'})</h3>
          <button
            type="button"
            className="btn-secondary sm"
            onClick={() => setShowCfg((s) => !s)}
          >
            ⚙️ API
          </button>
        </div>

        {showCfg && (
          <form className="api-config" onSubmit={saveConfig}>
            <select
              value={cfg.provider}
              onChange={(e) => setCfg({ ...cfg, provider: e.target.value })}
            >
              <option value="openai">OpenAI API</option>
              <option value="grok">Grok (xAI) API</option>
            </select>
            <input
              type="password"
              value={cfg.apiKey}
              onChange={(e) => setCfg({ ...cfg, apiKey: e.target.value })}
              placeholder="API kalit (ixtiyoriy)"
            />
            <input
              type="text"
              value={cfg.model}
              onChange={(e) => setCfg({ ...cfg, model: e.target.value })}
              placeholder="Model (masalan gpt-4o-mini yoki grok-2-latest)"
            />
            <button type="submit" className="btn-primary sm">
              Saqlash
            </button>
          </form>
        )}

        <div className="chat-messages">
          {messages.map((msg) => (
            <div key={msg.id} className={`bubble ${msg.role}`}>
              {msg.text}
            </div>
          ))}
          {loading && <div className="bubble assistant">Yozmoqda...</div>}
        </div>

        <form className="chat-form" onSubmit={sendMessage}>
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Xabaringizni yozing..."
          />
          <button type="submit" className="btn-primary sm">
            {t.send}
          </button>
        </form>
      </div>
    </div>
  )
}
