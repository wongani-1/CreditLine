import { useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { FiCheckCircle, FiXCircle } from 'react-icons/fi'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { getPasswordRuleStatus } from '../utils/passwordPolicy'

function RegisterPage() {
  const navigate = useNavigate()
  const { register } = useAuth()

  const [form, setForm] = useState({ firstName: '', lastName: '', email: '', password: '' })
  const [error, setError] = useState('')
  const passwordRuleStatus = useMemo(() => getPasswordRuleStatus(form.password), [form.password])

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = register(form)

    if (!result.ok) {
      setError(result.message)
      return
    }

    navigate('/login')
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-brand-bg p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-2xl border border-brand-border bg-white p-8 shadow-soft"
      >
        <h1 className="mb-2 text-3xl font-bold tracking-tight text-brand-primary">Create Account</h1>
        <p className="mb-6 text-sm text-slate-600">Register to access your Credit Line admin dashboard.</p>

        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">First Name</label>
              <input
                type="text"
                required
                value={form.firstName}
                onChange={(event) => setForm({ ...form, firstName: event.target.value })}
                className="w-full rounded-lg border border-brand-border px-3 py-2.5 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700">Last Name</label>
              <input
                type="text"
                required
                value={form.lastName}
                onChange={(event) => setForm({ ...form, lastName: event.target.value })}
                className="w-full rounded-lg border border-brand-border px-3 py-2.5 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(event) => setForm({ ...form, email: event.target.value })}
              className="w-full rounded-lg border border-brand-border px-3 py-2.5 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
            <input
              type="password"
              required
              value={form.password}
              onChange={(event) => setForm({ ...form, password: event.target.value })}
              className="w-full rounded-lg border border-brand-border px-3 py-2.5 outline-none transition focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/20"
            />

            <div className="mt-3 rounded-xl border border-[#eadbe1] bg-gradient-to-br from-[#fdf8fa] to-white px-4 py-3 shadow-sm">
              <p className="mb-2 text-xs font-semibold uppercase tracking-[0.08em] text-[#7B1C3A]/80">Password requirements</p>
              <ul className="space-y-1.5">
                {passwordRuleStatus.map((rule) => (
                  <li key={rule.id} className="flex items-center gap-2 py-0.5">
                    {rule.passed ? (
                      <FiCheckCircle className="shrink-0 text-emerald-500" size={15} />
                    ) : (
                      <FiXCircle className="shrink-0 text-rose-500" size={15} />
                    )}
                    <span className="text-sm text-[#4B1D3F]">{rule.label}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}

        <Motion.button
          type="submit"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          className="mt-6 w-full rounded-[10px] bg-gradient-to-r from-[#7B1C3A] to-[#a8324f] px-4 py-2.5 font-semibold text-white shadow-[0_8px_20px_rgba(123,28,58,0.3)] transition"
        >
          Register
        </Motion.button>

        <p className="mt-4 text-sm text-slate-600">
          Already have an account?{' '}
          <Link className="font-semibold text-brand-primary hover:underline" to="/login">
            Login
          </Link>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage
