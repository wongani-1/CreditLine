
import { useEffect, useMemo, useRef, useState } from 'react'
import { FiBell, FiChevronRight, FiClock, FiMenu } from 'react-icons/fi'
import { Link, Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import {
  NOTIFICATION_EVENT,
  loadNotifications,
  unreadNotificationCount,
} from '../utils/notifications'

const titleByPath = {
  '/dashboard': 'Dashboard',
  '/transactions': 'Transactions',
  '/devices': 'Devices',
  '/customers': 'Customer Onboarding',
  '/notifications': 'Notifications',
  '/settings': 'Settings',
}


function DashboardLayout({ outlet, setOutlet, outletOptions }) {
  const location = useLocation()
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const [isNotificationOpen, setIsNotificationOpen] = useState(false)
  const [notificationOpenPath, setNotificationOpenPath] = useState('')
  const [unreadCount, setUnreadCount] = useState(() => unreadNotificationCount(loadNotifications()))
  const [currentTimeMs, setCurrentTimeMs] = useState(null)
  const bellContainerRef = useRef(null)

  const pageTitle = useMemo(() => {
    if (location.pathname === '/dashboard') {
      const params = new URLSearchParams(location.search)
      const metric = params.get('metric')
      const view = params.get('view')

      if (metric === 'devices') return 'Analytics • Devices Sold'
      if (metric === 'rejection') return 'Analytics • Rejection Rate'
      if (metric === 'payout') return 'Analytics • Payout Today'
      if (metric === 'pending') return 'Analytics • Pending Amount'
      if (view === 'monthly') return 'Dashboard • Monthly Overview'
      return 'Dashboard • Today Overview'
    }

    if (location.pathname === '/settings') {
      const tab = new URLSearchParams(location.search).get('tab')
      if (tab === 'users') return 'Settings • Manage Users'
      if (tab === 'password') return 'Settings • Change Password'
    }

    return titleByPath[location.pathname] || 'Dashboard'
  }, [location.pathname, location.search])

  const notificationPreview = loadNotifications()
    .filter((notification) => notification.unread !== false)
    .slice(0, 4)

  useEffect(() => {
    const tick = () => setCurrentTimeMs(Date.now())
    tick()
    const timer = window.setInterval(tick, 60000)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    const syncUnreadCount = (notifications) => {
      setUnreadCount(unreadNotificationCount(notifications || loadNotifications()))
    }

    const handleNotificationEvent = (event) => syncUnreadCount(event.detail?.notifications)
    const handleStorageEvent = (event) => {
      if (event.key === 'credit-line-notifications') {
        syncUnreadCount()
      }
    }

    syncUnreadCount()
    window.addEventListener(NOTIFICATION_EVENT, handleNotificationEvent)
    window.addEventListener('storage', handleStorageEvent)

    const handlePointerDown = (event) => {
      if (!bellContainerRef.current?.contains(event.target)) {
        setIsNotificationOpen(false)
      }
    }

    window.addEventListener('pointerdown', handlePointerDown)

    return () => {
      window.removeEventListener(NOTIFICATION_EVENT, handleNotificationEvent)
      window.removeEventListener('storage', handleStorageEvent)
      window.removeEventListener('pointerdown', handlePointerDown)
    }
  }, [])

  const formatRelativeTime = (value) => {
    const timestamp = new Date(value).getTime()
    if (Number.isNaN(timestamp)) return 'Just now'
    if (currentTimeMs === null) return 'Just now'

    const minutes = Math.max(1, Math.round((currentTimeMs - timestamp) / 60000))
    if (minutes < 60) return `${minutes}m ago`
    const hours = Math.round(minutes / 60)
    if (hours < 24) return `${hours}h ago`
    const days = Math.round(hours / 24)
    return `${days}d ago`
  }

  return (
    <div className="min-h-screen bg-brand-bg text-slate-900">
      <div className="mx-auto flex max-w-[1600px] gap-2 px-2 pb-2 pt-0 sm:gap-6 sm:p-4 md:p-6">
        <Sidebar isMobileOpen={isMobileOpen} onMobileClose={() => setIsMobileOpen(false)} />

        {/* Main content area (with left margin for sidebar) */}
        <div className="ml-0 min-w-0 flex-1 pt-0 md:ml-[250px]">
          <header className="mb-4 sm:mb-6 rounded-none sm:rounded-2xl border border-brand-border bg-white p-2 sm:p-4 shadow-soft">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  aria-label="Open sidebar"
                  onClick={() => setIsMobileOpen((prev) => !prev)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-slate-900 text-white shadow-sm transition hover:bg-slate-800 md:hidden"
                >
                  <FiMenu size={18} />
                </button>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Credit Line</p>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900">{pageTitle}</h1>
                </div>
              </div>

              <div ref={bellContainerRef} className="relative flex items-center gap-2 self-start sm:self-auto">
                <button
                  type="button"
                  aria-label="Notifications"
                  onClick={() => {
                    setIsNotificationOpen((current) => {
                      const next = !current
                      if (next) setNotificationOpenPath(location.pathname)
                      return next
                    })
                  }}
                  className="relative inline-flex h-10 w-10 items-center justify-center rounded-xl border border-brand-border bg-white text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
                >
                  <FiBell size={18} />
                  {unreadCount > 0 ? (
                    <span className="absolute -right-1 -top-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-[10px] font-bold text-white shadow-sm">
                      {unreadCount > 9 ? '9+' : unreadCount}
                    </span>
                  ) : null}
                </button>

                {isNotificationOpen && notificationOpenPath === location.pathname ? (
                  <div className="fixed left-1/2 top-36 z-50 w-[90vw] max-w-[calc(100vw-1rem)] -translate-x-1/2 rounded-2xl border border-brand-border bg-white p-3 shadow-[0_24px_60px_rgba(15,23,42,0.18)] sm:absolute sm:left-auto sm:right-0 sm:top-12 sm:w-[22rem] sm:max-w-sm sm:translate-x-0">
                    <div className="flex items-center justify-between px-1 pb-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-primary/70">Notifications</p>
                        <h3 className="text-sm font-semibold text-slate-900">Live preview</h3>
                      </div>
                      <Link
                        to="/notifications"
                        className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition hover:bg-slate-200"
                      >
                        View all <FiChevronRight size={12} />
                      </Link>
                    </div>

                    <div className="max-h-80 space-y-2 overflow-auto pr-1">
                      {notificationPreview.length ? (
                        notificationPreview.map((notification) => (
                          <Link
                            key={notification.id}
                            to="/notifications"
                            className="block rounded-xl border border-slate-100 bg-slate-50 px-3 py-3 transition hover:border-brand-primary/15 hover:bg-white"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="min-w-0">
                                <p className="truncate text-sm font-semibold text-slate-900">{notification.title}</p>
                                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">{notification.message}</p>
                                <div className="mt-2 flex items-center gap-2 text-[11px] text-slate-500">
                                  <FiClock size={11} />
                                  {formatRelativeTime(notification.createdAt)}
                                </div>
                              </div>
                              <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-rose-500" />
                            </div>
                          </Link>
                        ))
                      ) : (
                        <div className="rounded-xl border border-dashed border-slate-200 px-4 py-8 text-center text-sm text-slate-500">
                          No unread notifications right now.
                        </div>
                      )}
                    </div>
                  </div>
                ) : null}

                <div className="hidden items-center gap-2 rounded-full border border-brand-border bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600 sm:inline-flex">
                  <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />
                  Live status: Online
                </div>

                <label htmlFor="outlet" className="text-sm font-medium text-slate-600">
                  Outlet
                </label>
                <select
                  id="outlet"
                  value={outlet}
                  onChange={(event) => setOutlet(event.target.value)}
                  className="rounded-lg border border-brand-border bg-white px-2 py-2 text-sm outline-none ring-brand-primary transition focus:ring-2"
                >
                  {outletOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </header>

          <Outlet context={{ outlet }} />

        </div>

      </div>
    </div>
  )
}

export default DashboardLayout
