import { useEffect, useState } from 'react'
import { motion as Motion } from 'framer-motion'
import { devices } from '../data/mockData'
import { TableSkeleton } from '../components/Skeletons'
import StatusBadge from '../components/StatusBadge'
import { formatMkw } from '../utils/currency'

function DevicesPage() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 700)
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <section>
      {loading ? (
        <TableSkeleton rows={5} columns={10} />
      ) : (
        <Motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.25 }}
          className="rounded-xl border border-brand-border bg-white p-4 shadow-soft"
        >
          <div className="max-h-[520px] overflow-auto">
            <table className="mt-2 min-w-full border-separate border-spacing-y-2 text-left text-sm">
              <thead className="sticky top-0 bg-white text-xs uppercase tracking-wide text-gray-400">
                <tr>
                  <th className="px-4 py-2">Device ID</th>
                  <th className="px-4 py-2">Make</th>
                  <th className="px-4 py-2">Model</th>
                  <th className="px-4 py-2">Year</th>
                  <th className="px-4 py-2">Sale Price</th>
                  <th className="px-4 py-2">Device Status</th>
                  <th className="px-4 py-2">Monthly Deduction</th>
                  <th className="px-4 py-2">Balance</th>
                  <th className="px-4 py-2">Term</th>
                  <th className="px-4 py-2">EIR</th>
                </tr>
              </thead>
              <tbody>
                {devices.map((device) => (
                  <Motion.tr
                    key={device.deviceId}
                    whileHover={{ y: -1 }}
                    className="bg-white shadow-sm"
                  >
                    <td className="rounded-l-lg px-4 py-3 font-medium text-slate-800">{device.deviceId}</td>
                    <td className="px-4 py-3">{device.make}</td>
                    <td className="px-4 py-3">{device.model}</td>
                    <td className="px-4 py-3">{device.year}</td>
                    <td className="px-4 py-3">{formatMkw(device.salePrice)}</td>
                    <td className="px-4 py-3">
                      <StatusBadge status={device.deviceStatus} />
                    </td>
                    <td className="px-4 py-3">{formatMkw(device.monthlyDeduction)}</td>
                    <td className="px-4 py-3">{formatMkw(device.balance)}</td>
                    <td className="px-4 py-3">{device.term}</td>
                    <td className="rounded-r-lg px-4 py-3">{device.eir}</td>
                  </Motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </Motion.div>
      )}
    </section>
  )
}

export default DevicesPage
