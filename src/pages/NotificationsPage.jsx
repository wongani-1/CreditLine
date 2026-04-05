import { useEffect, useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import {
  FiAlertTriangle,
  FiBell,
  FiCheckCircle,
  FiClock,
  FiCpu,
  FiFilter,
  FiRefreshCw,
  FiShoppingCart,
  FiSmartphone,
  FiUserPlus,
} from 'react-icons/fi'
import {
  appendNotification,
  createLiveNotification,
  loadNotifications,
  markAllNotificationsRead,
  NOTIFICATION_EVENT,
  unreadNotificationCount,
} from '../utils/notifications'

const typeMeta = {
  transaction: {
    icon: FiShoppingCart,
    tone: 'border-blue-200 bg-blue-50 text-blue-700',
  },
  device: {
    icon: FiSmartphone,
    tone: 'border-sky-200 bg-sky-50 text-sky-700',
  },
  customer: {
    icon: FiUserPlus,
    tone: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  },
  system: {
    icon: FiCpu,
    tone: 'border-violet-200 bg-violet-50 text-violet-700',
  },
}

const filterOptions = [
  { label: 'All', value: 'all' },
  { label: 'Transactions', value: 'transaction' },
  { label: 'Devices', value: 'device' },
  { label: 'Customers', value: 'customer' },
  { label: 'System', value: 'system' },
]

function formatRelativeTime(value) {
  const timestamp = new Date(value).getTime()
  if (Number.isNaN(timestamp)) return 'Just now'

  const seconds = Math.max(1, Math.round((Date.now() - timestamp) / 1000))
  if (seconds < 60) return 'Just now'
  const minutes = Math.round(seconds / 60)
  if (minutes < 60) return `${minutes}m ago`
  const hours = Math.round(minutes / 60)
  if (hours < 24) return `${hours}h ago`
  const days = Math.round(hours / 24)
  return `${days}d ago`
}

function NotificationsPage() {
  const [notifications, setNotifications] = useState(() => loadNotifications())
  const [filter, setFilter] = useState('all')
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    const syncNotifications = () => {
      setNotifications(loadNotifications())
    }

    markAllNotificationsRead()
    syncNotifications()

    const handleNotificationEvent = () => syncNotifications()
    const handleStorageEvent = (event) => {
      if (event.key === 'credit-line-notifications') {
        syncNotifications()
      }
    }

    const liveTimer = window.setInterval(() => {
      appendNotification(createLiveNotification())
    }, 12000)

    window.addEventListener(NOTIFICATION_EVENT, handleNotificationEvent)
    window.addEventListener('storage', handleStorageEvent)

    return () => {
      window.clearInterval(liveTimer)
      window.removeEventListener(NOTIFICATION_EVENT, handleNotificationEvent)
      window.removeEventListener('storage', handleStorageEvent)
    }
  }, [])

  const visibleNotifications = useMemo(() => {
    if (filter === 'all') return notifications
    return notifications.filter((notification) => notification.type === filter)
  }, [filter, notifications])

  const unreadCount = unreadNotificationCount(notifications)

  const refreshNotifications = () => {
    setRefreshing(true)
    appendNotification(createLiveNotification())
    window.setTimeout(() => setRefreshing(false), 250)
  }

  return (
    <section className="space-y-6">
      <Motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-2xl border border-brand-border bg-white p-5 shadow-soft"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-brand-primary/75">Live Notifications</p>
            <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900">Outlet Activity Feed</h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600">
              Track every major transaction, device update, and onboarding event across your outlets in one place.
            </p>
          </div>

          <button
            type="button"
            onClick={refreshNotifications}
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-brand-border bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-slate-800"
          >
            <FiRefreshCw className={refreshing ? 'animate-spin' : ''} size={16} />
            Refresh live feed
          </button>
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          {[
            { label: 'Unread', value: unreadCount, icon: FiBell },
            { label: 'Total alerts', value: notifications.length, icon: FiCheckCircle },
            { label: 'Active filters', value: filter === 'all' ? 'All' : filterOptions.find((item) => item.value === filter)?.label || filter, icon: FiFilter },
          ].map((item) => {
            const Icon = item.icon
            return (
              <div key={item.label} className="rounded-xl border border-brand-border bg-brand-bg px-4 py-3">
                <div className="flex items-center gap-2 text-slate-500">
                  <Icon size={16} />
                  <span className="text-xs font-semibold uppercase tracking-[0.12em]">{item.label}</span>
                </div>
                <p className="mt-2 text-2xl font-bold text-slate-900">{item.value}</p>
              </div>
            )
          })}
        </div>
      </Motion.div>

      <div className="flex flex-wrap gap-2">
        {filterOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            onClick={() => setFilter(option.value)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition ${
              filter === option.value
                ? 'border-brand-primary bg-brand-primary text-white'
                : 'border-brand-border bg-white text-slate-600 hover:bg-slate-50'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {visibleNotifications.length ? (
          visibleNotifications.map((notification) => {
            const meta = typeMeta[notification.type] || typeMeta.system
            const Icon = meta.icon

            return (
              <Motion.article
                key={notification.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className={`rounded-2xl border bg-white p-4 shadow-soft ${notification.unread === false ? 'border-brand-border/70' : 'border-brand-primary/20 ring-1 ring-brand-primary/10'}`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex gap-3">
                    <div className={`mt-0.5 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${meta.tone}`}>
                      <Icon size={18} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-base font-semibold text-slate-900">{notification.title}</h2>
                        {notification.unread !== false ? (
                          <span className="rounded-full bg-rose-100 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-rose-700">
                            Unread
                          </span>
                        ) : null}
                      </div>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{notification.message}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 font-medium text-slate-600">
                          <FiClock size={12} />
                          {formatRelativeTime(notification.createdAt)}
                        </span>
                        {notification.outlet ? <span>{notification.outlet}</span> : null}
                        {notification.source ? <span>{notification.source}</span> : null}
                      </div>
                    </div>
                  </div>
                </div>
              </Motion.article>
            )
          })
        ) : (
          <div className="rounded-2xl border border-brand-border bg-white p-10 text-center shadow-soft">
            <FiAlertTriangle className="mx-auto text-slate-300" size={34} />
            <h2 className="mt-4 text-lg font-semibold text-slate-900">No notifications for this filter</h2>
            <p className="mt-2 text-sm text-slate-600">Try another filter or wait for the live outlet feed to update.</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default NotificationsPage