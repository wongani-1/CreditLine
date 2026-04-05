import { useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { FiEye, FiEyeOff, FiLock, FiMail } from 'react-icons/fi'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/dashboard'
  const { login } = useAuth()

  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = login(form)

    if (!result.ok) {
      setError(result.message)
      return
    }

    navigate(from, { replace: true })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#f8f8fa] to-[#eeeff2]">
      <div className="grid min-h-screen grid-cols-1 lg:h-screen lg:grid-cols-2 lg:overflow-hidden">
        <div className="relative hidden overflow-hidden bg-brand-bg lg:block lg:h-full">
          <img
            src="/assets/login%20lady.jpeg"
            alt="Customer using Credit Line"
            className="h-full w-full object-cover lg:object-[30%_center]"
          />

          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, rgba(123,28,58,0.85), rgba(123,28,58,0.4), rgba(0,0,0,0.7))',
            }}
          />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-r from-transparent to-[#f1f2f5]/95 backdrop-blur-[2px]" />

          <Motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="absolute left-10 top-10 w-[260px] rounded-2xl border border-white/35 bg-white/10 p-4 backdrop-blur-md"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-white/80">Live Overview</p>
            <p className="mt-2 text-lg font-semibold leading-snug text-white">
              Track customers, credit activity, and outlet performance in one place.
            </p>
          </Motion.div>

          <Motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="absolute bottom-12 left-12 w-[260px] rounded-2xl border border-white/30 bg-black/20 p-4 backdrop-blur-sm"
          >
            <p className="text-xs uppercase tracking-[0.14em] text-white/75">Credit Pulse</p>
            <div className="mt-3 flex items-end gap-1">
              <span className="h-6 w-3 rounded-sm bg-white/50" />
              <span className="h-10 w-3 rounded-sm bg-white/70" />
              <span className="h-14 w-3 rounded-sm bg-cyan-300/90" />
              <span className="h-9 w-3 rounded-sm bg-white/60" />
              <span className="h-12 w-3 rounded-sm bg-white/80" />
            </div>
          </Motion.div>
        </div>

        <div className="flex items-center justify-center bg-gradient-to-br from-[#f8f8fa] to-[#eeeff2] p-4 sm:p-8 lg:p-10">
          <Motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-full max-w-md rounded-2xl border border-brand-border/60 bg-white p-8 shadow-[0_20px_50px_rgba(0,0,0,0.15)]"
          >
            <p className="text-sm font-semibold uppercase tracking-[0.14em] text-brand-primary/80">CreditLine</p>
            <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-brand-primary">Welcome back</h1>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              Sign in to manage credit, customers, and inventory across outlets.
            </p>

            <div className="mt-6 space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Email</label>
                <div className="relative">
                  <FiMail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="email"
                    required
                    value={form.email}
                    onChange={(event) => setForm({ ...form, email: event.target.value })}
                    className="w-full rounded-[10px] border border-brand-border px-10 py-2.5 outline-none transition focus:border-[#7B1C3A] focus:ring-2 focus:ring-[#7B1C3A]/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-slate-700">Password</label>
                <div className="relative">
                  <FiLock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={form.password}
                    onChange={(event) => setForm({ ...form, password: event.target.value })}
                    className="w-full rounded-[10px] border border-brand-border px-10 py-2.5 pr-11 outline-none transition focus:border-[#7B1C3A] focus:ring-2 focus:ring-[#7B1C3A]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((current) => !current)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff size={16} /> : <FiEye size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 text-sm">
              <label className="inline-flex items-center gap-2 text-slate-600">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(event) => setRememberMe(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-brand-primary focus:ring-brand-primary/30"
                />
                Remember me
              </label>
              <button type="button" className="font-medium text-brand-primary hover:underline">
                Forgot password?
              </button>
            </div>

            {error ? <p className="mt-4 text-sm text-rose-700">{error}</p> : null}

            <Motion.button
              type="submit"
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.98 }}
              className="mt-6 w-full rounded-[10px] bg-gradient-to-r from-[#7B1C3A] to-[#a8324f] px-4 py-2.5 font-semibold text-white shadow-[0_8px_20px_rgba(123,28,58,0.3)] transition"
            >
              Login
            </Motion.button>

            <p className="mt-4 text-sm text-slate-600">
              No account yet?{' '}
              <Link className="font-semibold text-brand-primary hover:underline" to="/register">
                Register
              </Link>
            </p>
          </Motion.form>
        </div>
      </div>
    </div>
  )
}

export default LoginPage
