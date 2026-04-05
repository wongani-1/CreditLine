import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function SettingsPage() {
  const { users, addUser, updateUser, deleteUser, changePassword } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const [passwordForm, setPasswordForm] = useState({ current: '', next: '' })
  const [userForm, setUserForm] = useState({ firstName: '', lastName: '', email: '', password: '' })
  const [editingUserId, setEditingUserId] = useState('')
  const activeTab = searchParams.get('tab') === 'users' ? 'users' : 'password'

  const switchTab = (tab) => {
    setSearchParams((current) => {
      const next = new URLSearchParams(current)
      next.set('tab', tab)
      return next
    })
  }

  const handlePasswordSubmit = (event) => {
    event.preventDefault()

    const result = changePassword({
      currentPassword: passwordForm.current,
      nextPassword: passwordForm.next,
    })

    window.alert(result?.message || 'Unable to change password.')
    if (!result?.ok) return

    setPasswordForm({ current: '', next: '' })
  }

  const handleUserSubmit = (event) => {
    event.preventDefault()

    if (editingUserId) {
      const result = updateUser(editingUserId, {
        firstName: userForm.firstName,
        lastName: userForm.lastName,
        email: userForm.email.toLowerCase(),
        password: userForm.password || undefined,
      })

      if (!result?.ok) {
        window.alert(result?.message || 'Unable to update user.')
        return
      }

      setEditingUserId('')
      setUserForm({ firstName: '', lastName: '', email: '', password: '' })
      return
    }

    const result = addUser(userForm)
    if (!result.ok) {
      window.alert(result.message)
      return
    }

    setUserForm({ firstName: '', lastName: '', email: '', password: '' })
  }

  const startEdit = (user) => {
    setEditingUserId(user.id)
    setUserForm({
      firstName: user.firstName || '',
      lastName: user.lastName || '',
      email: user.email,
      password: '',
    })
  }

  return (
    <section className="space-y-5">
      <section className="rounded-xl border border-brand-border bg-white p-5 shadow-soft">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => switchTab('password')}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              activeTab === 'password'
                ? 'bg-brand-primary text-white'
                : 'border border-brand-border text-slate-700 hover:bg-slate-100'
            }`}
          >
            Change Password
          </button>
          <button
            type="button"
            onClick={() => switchTab('users')}
            className={`rounded-lg px-3 py-2 text-sm font-semibold transition ${
              activeTab === 'users'
                ? 'bg-brand-primary text-white'
                : 'border border-brand-border text-slate-700 hover:bg-slate-100'
            }`}
          >
            Manage Users
          </button>
        </div>

        {activeTab === 'password' ? (
          <>
            <h2 className="mb-4 text-lg font-semibold text-slate-900">Change Password</h2>
            <form onSubmit={handlePasswordSubmit} className="grid gap-3 md:max-w-2xl md:grid-cols-3">
              <input
                type="password"
                placeholder="Current password"
                value={passwordForm.current}
                onChange={(event) => setPasswordForm({ ...passwordForm, current: event.target.value })}
                className="rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                required
              />
              <input
                type="password"
                placeholder="New password"
                value={passwordForm.next}
                onChange={(event) => setPasswordForm({ ...passwordForm, next: event.target.value })}
                className="rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                minLength={8}
                required
              />
              <button
                type="submit"
                className="rounded-lg bg-brand-primary px-4 py-2.5 font-semibold text-white transition hover:bg-brand-primary-hover"
              >
                Update Password
              </button>
            </form>
          </>
        ) : (
          <>
            <h2 className="mb-4 text-lg font-semibold text-slate-900">User Management</h2>

            <form onSubmit={handleUserSubmit} className="mb-5 grid gap-3 lg:grid-cols-5">
              <input
                placeholder="First name"
                value={userForm.firstName}
                onChange={(event) => setUserForm({ ...userForm, firstName: event.target.value })}
                className="rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                required
              />
              <input
                placeholder="Last name"
                value={userForm.lastName}
                onChange={(event) => setUserForm({ ...userForm, lastName: event.target.value })}
                className="rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                required
              />
              <input
                type="email"
                placeholder="Email"
                value={userForm.email}
                onChange={(event) => setUserForm({ ...userForm, email: event.target.value })}
                className="rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                required
              />
              <input
                type="password"
                placeholder={editingUserId ? 'Password (optional)' : 'Password'}
                value={userForm.password}
                onChange={(event) => setUserForm({ ...userForm, password: event.target.value })}
                className="rounded-lg border border-brand-border px-3 py-2.5 text-sm outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
                required={!editingUserId}
              />
              <button
                type="submit"
                className="rounded-lg bg-brand-primary px-4 py-2.5 font-semibold text-white transition hover:bg-brand-primary-hover"
              >
                {editingUserId ? 'Save User' : 'Add User'}
              </button>
            </form>

            <div className="overflow-auto rounded-lg border border-brand-border bg-white p-2">
              <table className="mt-2 min-w-full border-separate border-spacing-y-2 text-left text-sm">
                <thead className="sticky top-0 bg-white text-xs uppercase tracking-wide text-gray-400">
                  <tr>
                    <th className="px-4 py-2">First Name</th>
                    <th className="px-4 py-2">Last Name</th>
                    <th className="px-4 py-2">Email</th>
                    <th className="px-4 py-2">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user.id} className="bg-white shadow-sm">
                      <td className="rounded-l-lg px-4 py-3 font-medium text-slate-800">{user.firstName}</td>
                      <td className="px-4 py-3">{user.lastName || '-'}</td>
                      <td className="px-4 py-3">{user.email}</td>
                      <td className="rounded-r-lg px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => startEdit(user)}
                            className="rounded-md border border-brand-border px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-100"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteUser(user.id)}
                            className="rounded-md border border-rose-200 px-3 py-1.5 text-xs font-medium text-rose-700 hover:bg-rose-50"
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {!users.length ? (
                    <tr>
                      <td className="px-5 py-10 text-center text-gray-400" colSpan={4}>
                        No users available.
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </>
        )}
      </section>
    </section>
  )
}

export default SettingsPage
