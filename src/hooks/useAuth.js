import { useState, useCallback } from 'react'
import { getUsers, saveUsers, getSession, setSession } from '../utils/storage'

export function useAuth() {
  const [user, setUser] = useState(() => getSession())

  const login = useCallback((email, password) => {
    const users = getUsers()
    const found = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    )
    if (!found) {
      return { success: false, error: "Email yoki parol noto'g'ri" }
    }
    const session = { id: found.id, name: found.name, email: found.email }
    setSession(session)
    setUser(session)
    return { success: true }
  }, [])

  const register = useCallback((name, email, password) => {
    if (!name.trim()) {
      return { success: false, error: 'Ism kiritilishi shart' }
    }
    if (!email.trim() || !password.trim()) {
      return { success: false, error: "Email va parol to'ldirilishi shart" }
    }
    if (password.length < 4) {
      return { success: false, error: "Parol kamida 4 ta belgidan iborat bo'lishi kerak" }
    }

    const users = getUsers()
    if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, error: "Bu email allaqachon ro'yxatdan o'tgan" }
    }

    const newUser = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
    }
    saveUsers([...users, newUser])
    return { success: true, message: "Muvaffaqiyatli ro'yxatdan o'tdingiz! Endi kiring." }
  }, [])

  const logout = useCallback(() => {
    setSession(null)
    setUser(null)
  }, [])

  return { user, login, register, logout }
}
