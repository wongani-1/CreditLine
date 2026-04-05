import { useEffect, useState } from 'react'
import { motion as Motion, useReducedMotion } from 'framer-motion'
import { Link, useSearchParams } from 'react-router-dom'
import { FiArrowRight, FiCreditCard, FiShoppingBag, FiUserPlus, FiAlertTriangle } from 'react-icons/fi'
import { dashboardStats, recentTransactions, repaymentTrend, salesTrend } from '../data/mockData'
import { StatCardsSkeleton, TableSkeleton } from '../components/Skeletons'
import StatusBadge from '../components/StatusBadge'
import TrendChart from '../components/TrendChart'
import { formatMkw } from '../utils/currency'

function StatCard({ title, today, monthly, change }) {
  return (
    <Motion.article
      whileHover={{ y: -2 }}
      className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm transition hover:shadow-md"
    >
      <p className="mb-2 text-sm text-gray-500">{title}</p>
      <h2 className="text-2xl font-bold text-gray-900">{today}</h2>
      <p className="mt-1 text-sm text-gray-400">Monthly: {monthly}</p>
      <p className={`mt-2 text-sm ${change > 0 ? 'text-green-500' : 'text-red-500'}`}>
        {change > 0 ? '+' : ''}
        {change}%
      </p>
    </Motion.article>
  )
}

const formatDateDisplay = (value) => {
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return value
  return new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(parsed)
}

const quickActions = [
  {
    label: 'Add Customer',
    description: 'Open customer onboarding',
    to: '/customers',
    icon: FiUserPlus,
  },
  {
    label: 'View Loans',
    description: 'Open loan transactions',
    to: '/transactions',
    icon: FiCreditCard,
  },
  {
    label: 'View Devices',
    description: 'Open device inventory',
    to: '/devices',
    icon: FiShoppingBag,
  },
]

function DashboardPage() {
  const [searchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const shouldReduceMotion = useReducedMotion()
  const formatDevicesValue = (value) => `${value} devices`
  const formatRepaymentValue = (value) => formatMkw(Math.round(value * 1000))

  const selectedMetric = searchParams.get('metric') || ''
  const selectedSection = searchParams.get('section') || ''
  const missedPaymentsToday = 3
  const atRiskToday = recentTransactions.filter((transaction) => transaction.status === 'Pending' || transaction.status === 'Rejected').length

  const metricByLabel = {
    'Devices Sold': 'devices',
    'Rejection Rate': 'rejection',
    'Payout Today': 'payout',
    'Pending Amount': 'pending',
  }

  const statCards = dashboardStats.map((stat) => {
    const metricKey = metricByLabel[stat.label]
    return {
      ...stat,
      metricKey,
      todayValue: stat.isCurrency ? formatMkw(stat.today) : stat.today,
      monthlyValue: stat.isCurrency ? formatMkw(stat.monthly) : stat.monthly,
      changeValue: Number.parseFloat(String(stat.trend).replace('%', '')),
    }
  })

  const focusedCards = selectedMetric
    ? statCards.filter((stat) => stat.metricKey === selectedMetric)
    : statCards

  const cardsToShow = focusedCards.length ? focusedCards : statCards
  const showAnalyticsState = selectedSection === 'analytics' || !!selectedMetric

  const containerVariants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.09,
      },
    },
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section className="space-y-6">
      {loading ? (
        <>
          <StatCardsSkeleton />
          <TableSkeleton rows={5} columns={8} />
        </>
      ) : (
        <Motion.div
          initial={{ opacity: shouldReduceMotion ? 1 : 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.25 }}
          className="space-y-6"
        >
          <div className="rounded-xl border border-brand-border bg-white/85 p-4 shadow-soft backdrop-blur-sm">
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
              {showAnalyticsState ? 'Analytics Focus' : 'Overview'}
            </p>
            <h2 className="mt-1 text-lg font-semibold text-slate-900">Performance Snapshot</h2>
            <p className="mt-1 text-sm text-slate-600">
              {showAnalyticsState
                ? 'Showing selected analytics from the sidebar.'
                : 'Today numbers first, monthly numbers for context.'}
            </p>
          </div>

          <Motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4"
          >
            {cardsToShow.map((stat) => (
              <StatCard
                key={stat.label}
                title={stat.label}
                today={stat.todayValue}
                monthly={stat.monthlyValue}
                change={stat.changeValue}
              />
            ))}
          </Motion.div>

          <div className="grid gap-5 xl:grid-cols-2">
            <TrendChart
              title="Devices Sold Trend"
              subtitle="Daily approved sales volume"
              data={salesTrend}
              strokeClass="stroke-brand-primary"
              fillClass="fill-brand-primary/10"
              formatValue={formatDevicesValue}
            />
            <TrendChart
              title="Repayment Trend"
              subtitle="Daily payout in MKW thousands"
              data={repaymentTrend}
              strokeClass="stroke-sky-600"
              fillClass="fill-sky-200/40"
              formatValue={formatRepaymentValue}
            />
          </div>

          <div className="grid gap-5 xl:grid-cols-[1.15fr_0.85fr]">
            <section className="rounded-2xl border border-brand-border bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-brand-primary/70">Quick Actions</p>
                  <h2 className="mt-1 text-lg font-semibold text-slate-900">Move fast on common tasks</h2>
                </div>
                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                  Decision shortcuts
                </span>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-3">
                {quickActions.map((action) => {
                  const Icon = action.icon
                  return (
                    <Link
                      key={action.label}
                      to={action.to}
                      className="group rounded-2xl border border-brand-border bg-brand-bg p-4 transition hover:-translate-y-0.5 hover:border-brand-primary/20 hover:bg-white"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-brand-primary/10 text-brand-primary">
                          <Icon size={18} />
                        </div>
                        <FiArrowRight className="mt-1 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-brand-primary" size={16} />
                      </div>
                      <h3 className="mt-4 text-base font-semibold text-slate-900">{action.label}</h3>
                      <p className="mt-1 text-sm leading-relaxed text-slate-600">{action.description}</p>
                    </Link>
                  )
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-brand-border bg-gradient-to-br from-[#fff8f9] to-white p-5 shadow-soft">
              <div className="flex items-center gap-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-rose-100 text-rose-700">
                  <FiAlertTriangle size={18} />
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-rose-700/70">Alerts / Insights</p>
                  <h2 className="text-lg font-semibold text-slate-900">Risk watch</h2>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <div className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-4">
                  <p className="text-sm font-semibold text-rose-800">⚠️ {missedPaymentsToday} customers missed payments today</p>
                  <p className="mt-2 text-sm leading-relaxed text-rose-700/90">
                    💡 Suggestion: Follow up now to reduce risk and keep repayment momentum.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4">
                  <p className="text-sm font-semibold text-slate-900">{atRiskToday} transactions need attention</p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Check pending and rejected transactions first.
                  </p>
                </div>
              </div>
            </section>
          </div>

          <section className="rounded-xl border border-brand-border bg-white shadow-soft">
            <header className="border-b border-brand-border px-5 py-4">
              <h2 className="text-lg font-semibold text-slate-900">Recent Transactions</h2>
            </header>

            <div className="max-h-[400px] overflow-auto">
              <table className="mt-2 min-w-full border-separate border-spacing-y-2 text-left text-sm">
                <thead className="sticky top-0 bg-white text-xs uppercase tracking-wide text-gray-400">
                  <tr>
                    <th className="px-4 py-2">Loan ID</th>
                    <th className="px-4 py-2">Borrower</th>
                    <th className="px-4 py-2">Make</th>
                    <th className="px-4 py-2">Model</th>
                    <th className="px-4 py-2">Amount</th>
                    <th className="px-4 py-2">Outlet</th>
                    <th className="px-4 py-2">Status</th>
                    <th className="px-4 py-2">Transaction Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentTransactions.map((transaction) => (
                    <Motion.tr
                      key={transaction.loanId}
                      whileHover={{ y: -1 }}
                      className="bg-white shadow-sm"
                    >
                      <td className="rounded-l-lg px-4 py-3 font-medium text-slate-800">{transaction.loanId}</td>
                      <td className="px-4 py-3">{transaction.borrower}</td>
                      <td className="px-4 py-3">{transaction.make}</td>
                      <td className="px-4 py-3">{transaction.model}</td>
                      <td className="px-4 py-3">{formatMkw(transaction.amount)}</td>
                      <td className="px-4 py-3">{transaction.outlet}</td>
                      <td className="px-4 py-3">
                        <StatusBadge status={transaction.status} />
                      </td>
                      <td className="rounded-r-lg px-4 py-3">{formatDateDisplay(transaction.transactionDate)}</td>
                    </Motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </Motion.div>
      )}
    </section>
  )
}

export default DashboardPage
