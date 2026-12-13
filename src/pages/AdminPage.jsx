import { getUsers, getMoods, getCommunityPosts, getBookings } from '../utils/storage'

export default function AdminPage() {
  const users = getUsers()
  const allMoods = users.flatMap((u) => getMoods(u.id))
  const avgMood = allMoods.length
    ? (allMoods.reduce((sum, m) => sum + Number(m.value || 0), 0) / allMoods.length).toFixed(2)
    : '—'
  const posts = getCommunityPosts()
  const bookings = getBookings()

  return (
    <div className="page">
      <div className="section-card">
        <h3>Anonim platforma statistikasi</h3>
        <p className="muted">Shaxsiy ism, email yoki kundalik matnlari ko‘rsatilmaydi.</p>
        <div className="admin-kpis">
          <div className="kpi-box">
            <span>Ro‘yxatdan o‘tganlar</span>
            <strong>{users.length}</strong>
          </div>
          <div className="kpi-box">
            <span>Jami kayfiyat belgilari</span>
            <strong>{allMoods.length}</strong>
          </div>
          <div className="kpi-box">
            <span>O‘rtacha kayfiyat</span>
            <strong>{avgMood}</strong>
          </div>
          <div className="kpi-box">
            <span>Community & bronlar</span>
            <strong>
              {posts.length} / {bookings.length}
            </strong>
          </div>
        </div>
      </div>
    </div>
  )
}
