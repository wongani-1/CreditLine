import { devices, recentTransactions, outlets } from '../data/mockData'

export const NOTIFICATION_STORAGE_KEY = 'credit-line-notifications'
export const NOTIFICATION_EVENT = 'creditline:notifications-changed'

function createId(prefix = 'notif') {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`
}

function saveNotifications(notifications) {
  if (typeof window === 'undefined') return notifications

  window.localStorage.setItem(NOTIFICATION_STORAGE_KEY, JSON.stringify(notifications))
  window.dispatchEvent(
    new CustomEvent(NOTIFICATION_EVENT, {
      detail: { notifications },
    })
  )

  return notifications
}

function buildSeedNotifications() {
  const transactionNotifications = recentTransactions.slice(0, 5).map((transaction, index) => ({
    id: createId(`seed-tx-${index}`),
    type: 'transaction',
    title: `${transaction.status} transaction`,
    message: `${transaction.borrower} - ${transaction.make} ${transaction.model} at ${transaction.outlet} for MWK ${transaction.amount.toLocaleString()}.`,
    outlet: transaction.outlet,
    createdAt: transaction.transactionDate,
    unread: true,
  }))

  const deviceNotifications = devices.slice(0, 3).map((device, index) => ({
    id: createId(`seed-device-${index}`),
    type: 'device',
    title: `${device.deviceStatus} device update`,
    message: `${device.make} ${device.model} is now ${device.deviceStatus.toLowerCase()} with balance MWK ${device.balance.toLocaleString()}.`,
    outlet: outlets[index % outlets.length],
    createdAt: new Date(Date.now() - (index + 1) * 1000 * 60 * 45).toISOString(),
    unread: true,
  }))

  return [...transactionNotifications, ...deviceNotifications].sort((left, right) => {
    return new Date(right.createdAt).getTime() - new Date(left.createdAt).getTime()
  })
}

export function loadNotifications() {
  if (typeof window === 'undefined') return []

  try {
    const raw = window.localStorage.getItem(NOTIFICATION_STORAGE_KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (Array.isArray(parsed)) return parsed
    }
  } catch {
    // Fall through to seed data.
  }

  return saveNotifications(buildSeedNotifications())
}

export function unreadNotificationCount(notifications = loadNotifications()) {
  return notifications.filter((notification) => notification.unread !== false).length
}

export function markAllNotificationsRead() {
  const current = loadNotifications()
  const next = current.map((notification) => ({ ...notification, unread: false }))
  return saveNotifications(next)
}

export function appendNotification(notification) {
  const current = loadNotifications()
  const next = [
    {
      id: createId(),
      unread: true,
      createdAt: new Date().toISOString(),
      ...notification,
    },
    ...current,
  ].slice(0, 120)

  return saveNotifications(next)
}

export function createLiveNotification() {
  const randomType = Math.random()
  const outlet = outlets[Math.floor(Math.random() * outlets.length)]

  if (randomType < 0.45) {
    const transaction = recentTransactions[Math.floor(Math.random() * recentTransactions.length)]
    const title = transaction.status === 'Approved' ? 'Payment approved' : transaction.status === 'Rejected' ? 'Transaction rejected' : 'Transaction pending'

    return {
      type: 'transaction',
      title,
      message: `${transaction.borrower} - ${transaction.make} ${transaction.model} at ${transaction.outlet} for MWK ${transaction.amount.toLocaleString()}.`,
      outlet: transaction.outlet,
      source: 'Transaction stream',
    }
  }

  if (randomType < 0.75) {
    const device = devices[Math.floor(Math.random() * devices.length)]
    return {
      type: 'device',
      title: 'Device status updated',
      message: `${device.make} ${device.model} moved to ${device.deviceStatus.toLowerCase()} with balance MWK ${device.balance.toLocaleString()}.`,
      outlet,
      source: 'Inventory sync',
    }
  }

  return {
    type: 'system',
    title: 'Outlet activity logged',
    message: `New credit activity captured at ${outlet}.`,
    outlet,
    source: 'System feed',
  }
}

export function createCustomerNotification({ firstName, lastName, outlet }) {
  const resolvedName = [firstName, lastName].filter(Boolean).join(' ').trim() || 'New customer'

  return {
    type: 'customer',
    title: 'Customer onboarded',
    message: `${resolvedName} was added at ${outlet}.`,
    outlet,
    source: 'Customer onboarding',
  }
}