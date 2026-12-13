import { useState } from 'react'
import { getCommunityPosts, saveCommunityPosts } from '../utils/storage'
import EmptyState from '../components/EmptyState'

export default function CommunityPage({ t }) {
  const [posts, setPosts] = useState(() => getCommunityPosts())
  const [text, setText] = useState('')

  const publish = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    const next = [
      {
        id: Date.now(),
        alias: `Anonim #${Math.floor(10 + Math.random() * 89)}`,
        text: text.trim(),
        supports: 1,
        supported: true,
        createdAt: new Date().toISOString(),
      },
      ...posts,
    ]
    setPosts(next)
    saveCommunityPosts(next)
    setText('')
  }

  const toggleSupport = (id) => {
    const next = posts.map((post) =>
      post.id === id
        ? {
            ...post,
            supported: !post.supported,
            supports: post.supported ? post.supports - 1 : post.supports + 1,
          }
        : post
    )
    setPosts(next)
    saveCommunityPosts(next)
  }

  return (
    <div className="page">
      <form className="section-card" onSubmit={publish}>
        <h3>Anonim qo‘llab-quvvatlash</h3>
        <textarea
          rows={3}
          className="journal-input"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ismingiz ko‘rinmaydi. Fikringiz yoki dalda so‘zingizni yozing..."
        />
        <button type="submit" className="btn-primary sm">
          Anonim ulashish
        </button>
      </form>

      {posts.length === 0 ? (
        <EmptyState icon="🫶" title={t.emptyCommunity} />
      ) : (
        <div className="community-list">
          {posts.map((post) => (
            <div key={post.id} className="section-card">
              <div className="section-head">
                <strong>{post.alias}</strong>
                <button
                  type="button"
                  className={`support-btn ${post.supported ? 'active' : ''}`}
                  onClick={() => toggleSupport(post.id)}
                >
                  ❤️ {post.supports}
                </button>
              </div>
              <p>{post.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
