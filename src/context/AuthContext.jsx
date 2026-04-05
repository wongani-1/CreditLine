/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react'
import { isStrongPassword, PASSWORD_POLICY_MESSAGE } from '../utils/passwordPolicy'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(() => {
    const user = localStorage.getItem('credit-line-user')
    return user ? JSON.parse(user) : null
  })

  const [users, setUsers] = useState(() => {
    const seeded = localStorage.getItem('credit-line-users')
    if (seeded) {
      return JSON.parse(seeded)
    }

    const defaultUsers = [
      { id: 'u-100', firstName: 'Admin', lastName: 'User', email: 'admin@creditline.app', password: 'password123' },
    ]
    localStorage.setItem('credit-line-users', JSON.stringify(defaultUsers))
    return defaultUsers
  })

  const register = ({ firstName, lastName, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const exists = users.some((user) => user.email === normalizedEmail)

    if (exists) {
      return { ok: false, message: 'A user with this email already exists.' }
    }

    if (!isStrongPassword(password)) {
      return { ok: false, message: PASSWORD_POLICY_MESSAGE }
    }

    const newUser = {
      id: `u-${Date.now()}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      password,
    }

    const nextUsers = [...users, newUser]
    setUsers(nextUsers)
    localStorage.setItem('credit-line-users', JSON.stringify(nextUsers))

    return { ok: true }
  }

  const login = ({ email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    const matched = users.find((user) => user.email === normalizedEmail && user.password === password)

    if (!matched) {
      return { ok: false, message: 'Invalid email or password.' }
    }

    const safeUser = {
      id: matched.id,
      firstName: matched.firstName,
      lastName: matched.lastName,
      email: matched.email,
    }
    setCurrentUser(safeUser)
    localStorage.setItem('credit-line-user', JSON.stringify(safeUser))

    return { ok: true }
  }

  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem('credit-line-user')
  }

  const changePassword = ({ currentPassword, nextPassword }) => {
    if (!currentUser?.id) {
      return { ok: false, message: 'You must be signed in to change your password.' }
    }

    const targetUser = users.find((user) => user.id === currentUser.id)
    if (!targetUser) {
      return { ok: false, message: 'User record not found.' }
    }

    if (targetUser.password !== currentPassword) {
      return { ok: false, message: 'Current password is incorrect.' }
    }

    if (!isStrongPassword(nextPassword)) {
      return { ok: false, message: PASSWORD_POLICY_MESSAGE }
    }

    const nextUsers = users.map((user) => (
      user.id === currentUser.id ? { ...user, password: nextPassword } : user
    ))

    setUsers(nextUsers)
    localStorage.setItem('credit-line-users', JSON.stringify(nextUsers))

    return { ok: true, message: 'Password updated successfully.' }
  }

  const addUser = ({ firstName, lastName, email, password }) => {
    const normalizedEmail = email.trim().toLowerCase()
    if (users.some((user) => user.email === normalizedEmail)) {
      return { ok: false, message: 'Email already exists.' }
    }

    if (!isStrongPassword(password)) {
      return { ok: false, message: PASSWORD_POLICY_MESSAGE }
    }

    const newUser = {
      id: `u-${Date.now()}`,
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      password,
    }
    const nextUsers = [...users, newUser]
    setUsers(nextUsers)
    localStorage.setItem('credit-line-users', JSON.stringify(nextUsers))

    return { ok: true }
  }

  const updateUser = (id, updates) => {
    const normalizedUpdates = { ...updates }
    if (normalizedUpdates.firstName !== undefined) {
      normalizedUpdates.firstName = normalizedUpdates.firstName.trim()
    }
    if (normalizedUpdates.lastName !== undefined) {
      normalizedUpdates.lastName = normalizedUpdates.lastName.trim()
    }

    if (normalizedUpdates.password !== undefined && normalizedUpdates.password !== '' && !isStrongPassword(normalizedUpdates.password)) {
      return { ok: false, message: PASSWORD_POLICY_MESSAGE }
    }

    const sanitizedUpdates = Object.fromEntries(
      Object.entries(normalizedUpdates).filter(([, value]) => value !== undefined && value !== ''),
    )
    const nextUsers = users.map((user) => (user.id === id ? { ...user, ...sanitizedUpdates } : user))
    setUsers(nextUsers)
    localStorage.setItem('credit-line-users', JSON.stringify(nextUsers))

    return { ok: true }
  }

  const deleteUser = (id) => {
    const nextUsers = users.filter((user) => user.id !== id)
    setUsers(nextUsers)
    localStorage.setItem('credit-line-users', JSON.stringify(nextUsers))
  }

  const value = {
    currentUser,
    users,
    register,
    login,
    logout,
    changePassword,
    addUser,
    updateUser,
    deleteUser,
    isAuthenticated: Boolean(currentUser),
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}
