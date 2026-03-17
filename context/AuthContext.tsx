'use client'
import React, { createContext, useContext, useState, useEffect, useCallback } from 'react'
import { getItem, setItem } from '@/lib/storage'
import type { User } from '@/types'

interface AuthContextType {
  currentUser: User | null
  register: (name: string, email: string, password: string) => { ok: boolean; error?: string }
  login: (email: string, password: string) => { ok: boolean; error?: string }
  logout: () => void
}

const AuthContext = createContext<AuthContextType | null>(null)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)

  useEffect(() => {
    const session = getItem<User>('tour_session')
    if (session) setCurrentUser(session)
  }, [])

  const register = useCallback((name: string, email: string, password: string) => {
    const users = getItem<User[]>('tour_users') ?? []
    if (users.find(u => u.email === email)) {
      return { ok: false, error: 'Email already registered.' }
    }
    const user: User = {
      id: crypto.randomUUID(),
      name,
      email,
      passwordHash: btoa(password),
      createdAt: new Date().toISOString(),
    }
    setItem('tour_users', [...users, user])
    setItem('tour_session', user)
    setCurrentUser(user)
    return { ok: true }
  }, [])

  const login = useCallback((email: string, password: string) => {
    const users = getItem<User[]>('tour_users') ?? []
    const user = users.find(u => u.email === email && u.passwordHash === btoa(password))
    if (!user) return { ok: false, error: 'Invalid email or password.' }
    setItem('tour_session', user)
    setCurrentUser(user)
    return { ok: true }
  }, [])

  const logout = useCallback(() => {
    localStorage.removeItem('tour_session')
    setCurrentUser(null)
  }, [])

  return (
    <AuthContext.Provider value={{ currentUser, register, login, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
