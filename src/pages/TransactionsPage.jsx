import { useEffect, useMemo, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { useOutletContext, useSearchParams } from 'react-router-dom'
import { outlets, transactions } from '../data/mockData'
import { TableSkeleton } from '../components/Skeletons'
import StatusBadge from '../components/StatusBadge'
import { formatMkw } from '../utils/currency'

const toIsoDate = (date) => {
  const year = date.getFullYear()
  const month = `${date.getMonth() + 1}`.padStart(2, '0')
  const day = `${date.getDate()}`.padStart(2, '0')
  return `${year}-${month}-${day}`
}

const getDateRangeFromToday = (daysBack) => {
  const end = new Date()
  const start = new Date()
  start.setDate(end.getDate() - daysBack)
  return { startDate: toIsoDate(start), endDate: toIsoDate(end) }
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

function TransactionsPage() {
  const { outlet } = useOutletContext()
  const [searchParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    startDate: '',
    endDate: '',
    query: '',
    outlet: outlet || 'all',
    status: 'all',
  })

  useEffect(() => {
    const status = searchParams.get('status')
    if (status && ['Approved', 'Pending', 'Rejected'].includes(status)) {
      setFilters((current) => ({ ...current, status }))
    }

    const outletName = searchParams.get('outlet')
    if (outletName && outlets.includes(outletName)) {
      setFilters((current) => ({ ...current, outlet: outletName }))
    }
  }, [searchParams])

  const applyQuickRange = (daysBack) => {
    const range = getDateRangeFromToday(daysBack)
    setFilters((current) => ({ ...current, ...range }))
  }

  const resetFilters = () => {
    setFilters({
      startDate: '',
      endDate: '',
      query: '',
      outlet: 'all',
      status: 'all',
    })
  }

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  const filteredRows = useMemo(() => {
    return transactions.filter((row) => {
      const query = filters.query.trim().toLowerCase()
      const searchable = `${row.loanId} ${row.borrower} ${row.make} ${row.model}`.toLowerCase()
      const matchesQuery = query ? searchable.includes(query) : true
      const matchesOutlet = filters.outlet !== 'all' ? row.outlet === filters.outlet : true
      const matchesStatus = filters.status !== 'all' ? row.status === filters.status : true
      const matchesStart = filters.startDate ? row.transactionDate >= filters.startDate : true
      const matchesEnd = filters.endDate ? row.transactionDate <= filters.endDate : true
      return matchesQuery && matchesOutlet && matchesStatus && matchesStart && matchesEnd
    })
  }, [filters])

  const summary = useMemo(() => {
    const totalAmount = filteredRows.reduce((sum, row) => sum + row.amount, 0)
    const approvedCount = filteredRows.filter((row) => row.status === 'Approved').length
    const rejectedCount = filteredRows.filter((row) => row.status === 'Rejected').length
    const pendingCount = filteredRows.filter((row) => row.status === 'Pending').length

    return {
      totalAmount,
      approvedCount,
      rejectedCount,
      pendingCount,
      rowCount: filteredRows.length,
    }
  }, [filteredRows])

  return (
    <section className="space-y-5">
      <div className="sticky top-2 z-10 space-y-3 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm text-gray-500">Filter by:</p>

          <div className="flex items-center gap-2 rounded-lg border border-brand-border px-3 py-2">
            <span className="text-sm text-gray-400">From</span>
            <input
              type="date"
              value={filters.startDate}
              onChange={(event) => setFilters({ ...filters, startDate: event.target.value })}
              className="text-sm outline-none"
            />
          </div>

          <div className="flex items-center gap-2 rounded-lg border border-brand-border px-3 py-2">
            <span className="text-sm text-gray-400">To</span>
            <input
              type="date"
              value={filters.endDate}
              onChange={(event) => setFilters({ ...filters, endDate: event.target.value })}
              className="text-sm outline-none"
            />
          </div>

          <div className="flex flex-wrap gap-2 md:ml-4">
            <button
              type="button"
              onClick={() => applyQuickRange(0)}
              className="rounded-lg bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
            >
              Today
            </button>
            <button
              type="button"
              onClick={() => applyQuickRange(6)}
              className="rounded-lg bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
            >
              7 Days
            </button>
            <button
              type="button"
              onClick={() => applyQuickRange(29)}
              className="rounded-lg bg-gray-100 px-3 py-1 text-sm hover:bg-gray-200"
            >
              30 Days
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          <select
            value={filters.outlet}
            onChange={(event) => setFilters({ ...filters, outlet: event.target.value })}
            className="rounded-lg border border-brand-border px-3 py-2 text-sm"
          >
            <option value="all">All Outlets</option>
            {outlets.map((outletName) => (
              <option key={outletName} value={outletName}>
                {outletName}
              </option>
            ))}
          </select>

          <select
            value={filters.status}
            onChange={(event) => setFilters({ ...filters, status: event.target.value })}
            className="rounded-lg border border-brand-border px-3 py-2 text-sm"
          >
            <option value="all">All Status</option>
            <option value="Approved">Approved</option>
            <option value="Pending">Pending</option>
            <option value="Rejected">Rejected</option>
          </select>

          <button
            type="button"
            onClick={resetFilters}
            className="text-sm text-red-500 hover:underline"
          >
            Reset Filters
          </button>
        </div>

        <input
          type="text"
          placeholder="Search by Loan ID, Borrower, Device..."
          value={filters.query}
          onChange={(event) => setFilters({ ...filters, query: event.target.value })}
          className="w-full rounded-lg border border-brand-border px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {loading ? (
        <div className="space-y-3 rounded-xl border border-brand-border bg-white p-4 shadow-soft">
          <div className="h-10 animate-pulse rounded bg-slate-200" />
          <div className="h-10 animate-pulse rounded bg-slate-200" />
          <div className="h-10 animate-pulse rounded bg-slate-200" />
        </div>
      ) : (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl border border-brand-border bg-white p-4 shadow-soft"
        >
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-gray-500">Showing {summary.rowCount} transactions</p>
            <div className="flex flex-wrap gap-4 text-sm">
              <span>
                Total: <b>{formatMkw(summary.totalAmount)}</b>
              </span>
              <span className="text-green-600">Approved: {summary.approvedCount}</span>
              <span className="text-amber-600">Pending: {summary.pendingCount}</span>
              <span className="text-red-500">Rejected: {summary.rejectedCount}</span>
            </div>
          </div>

          <div className="max-h-[520px] overflow-auto">
            <table className="mt-2 min-w-full border-separate border-spacing-y-2 text-left text-sm">
              <thead className="sticky top-0 bg-white text-xs uppercase tracking-wide text-gray-400">
                <tr>
                  <th className="px-4 py-2">Loan ID</th>
                  <th className="px-4 py-2">Borrower</th>
                  <th className="px-4 py-2">Device</th>
                  <th className="px-4 py-2">Amount</th>
                  <th className="px-4 py-2">Outlet</th>
                  <th className="px-4 py-2">Status</th>
                  <th className="px-4 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                {filteredRows.map((row) => (
                  <Motion.tr
                    key={row.loanId}
                    whileHover={{ y: -1 }}
                    className="bg-white shadow-sm"
                  >
                    <td className="rounded-l-lg px-4 py-3 font-medium text-slate-800">{row.loanId}</td>
                    <td className="px-4 py-3">{row.borrower}</td>
                    <td className="px-4 py-3">{row.make} {row.model}</td>
                    <td className="px-4 py-3">{formatMkw(row.amount)}</td>
                    <td className="px-4 py-3">{row.outlet}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={row.status} />
                    </td>
                    <td className="rounded-r-lg px-4 py-3">{formatDateDisplay(row.transactionDate)}</td>
                  </Motion.tr>
                ))}
                {!filteredRows.length ? (
                  <tr>
                    <td className="px-5 py-10 text-center text-gray-400" colSpan={7}>
                      No transactions found for this filter.
                    </td>
                  </tr>
                ) : null}
              </tbody>
            </table>
          </div>
        </Motion.div>
      )}
    </section>
  )
}

export default TransactionsPage
