import { create } from 'zustand'
import type { HistoryRecord, MBTIResult, User } from '../types'

const STORAGE_USERS = 'mbti_users'
const STORAGE_SESSION = 'mbti_session'
const STORAGE_HISTORY = 'mbti_history'

function hashPassword(password: string): string {
  // Simple hash for demo (not for production)
  let hash = 0
  for (let i = 0; i < password.length; i++) {
    hash = (hash << 5) - hash + password.charCodeAt(i)
    hash |= 0
  }
  return hash.toString(16)
}

function loadUsers(): User[] {
  const raw = localStorage.getItem(STORAGE_USERS)
  return raw ? JSON.parse(raw) : []
}

function saveUsers(users: User[]) {
  localStorage.setItem(STORAGE_USERS, JSON.stringify(users))
}

function loadHistory(): HistoryRecord[] {
  const raw = localStorage.getItem(STORAGE_HISTORY)
  return raw ? JSON.parse(raw) : []
}

function saveHistory(records: HistoryRecord[]) {
  localStorage.setItem(STORAGE_HISTORY, JSON.stringify(records))
}

function loadSession(): string | null {
  return localStorage.getItem(STORAGE_SESSION)
}

interface AuthState {
  user: User | null
  error: string | null
  history: HistoryRecord[]

  // Actions
  register: (username: string, email: string, password: string) => boolean
  login: (emailOrUsername: string, password: string) => boolean
  logout: () => void
  saveResult: (result: MBTIResult) => void
  deleteHistory: (id: string) => void
  clearError: () => void
}

export const useAuthStore = create<AuthState>((set, get) => {
  // Restore session on init
  const sessionUserId = loadSession()
  const users = loadUsers()
  const sessionUser = sessionUserId ? users.find(u => u.id === sessionUserId) ?? null : null
  const history = sessionUser
    ? loadHistory().filter(h => h.userId === sessionUser.id)
    : []

  return {
    user: sessionUser,
    error: null,
    history,

    register: (username, email, password) => {
      const users = loadUsers()
      if (users.find(u => u.email === email)) {
        set({ error: '该邮箱已被注册' })
        return false
      }
      if (users.find(u => u.username === username)) {
        set({ error: '该用户名已被使用' })
        return false
      }
      const newUser: User = {
        id: Date.now().toString(),
        username,
        email,
        passwordHash: hashPassword(password),
        createdAt: new Date().toISOString(),
      }
      const updated = [...users, newUser]
      saveUsers(updated)
      localStorage.setItem(STORAGE_SESSION, newUser.id)
      set({ user: newUser, error: null, history: [] })
      return true
    },

    login: (emailOrUsername, password) => {
      const users = loadUsers()
      const user = users.find(
        u => (u.email === emailOrUsername || u.username === emailOrUsername)
          && u.passwordHash === hashPassword(password)
      )
      if (!user) {
        set({ error: '用户名/邮箱或密码不正确' })
        return false
      }
      localStorage.setItem(STORAGE_SESSION, user.id)
      const allHistory = loadHistory()
      const userHistory = allHistory.filter(h => h.userId === user.id)
      set({ user, error: null, history: userHistory })
      return true
    },

    logout: () => {
      localStorage.removeItem(STORAGE_SESSION)
      set({ user: null, history: [] })
    },

    saveResult: (result) => {
      const { user } = get()
      if (!user) return
      const record: HistoryRecord = {
        id: Date.now().toString(),
        userId: user.id,
        result,
      }
      const allHistory = loadHistory()
      const updated = [record, ...allHistory]
      saveHistory(updated)
      const userHistory = updated.filter(h => h.userId === user.id)
      set({ history: userHistory })
    },

    deleteHistory: (id) => {
      const { user } = get()
      if (!user) return
      const allHistory = loadHistory()
      const updated = allHistory.filter(h => h.id !== id)
      saveHistory(updated)
      const userHistory = updated.filter(h => h.userId === user.id)
      set({ history: userHistory })
    },

    clearError: () => set({ error: null }),
  }
})
