function StatusBadge({ status }) {
  const normalized = String(status).toLowerCase()

  const styles = {
    approved: 'bg-emerald-100 text-emerald-700 border-emerald-200',
    pending: 'bg-amber-100 text-amber-700 border-amber-200',
    rejected: 'bg-rose-100 text-rose-700 border-rose-200',
    active: 'bg-sky-100 text-sky-700 border-sky-200',
    settled: 'bg-teal-100 text-teal-700 border-teal-200',
    delinquent: 'bg-orange-100 text-orange-700 border-orange-200',
  }

  return (
    <span className={`rounded-full border px-2.5 py-1 text-xs font-semibold ${styles[normalized] || 'bg-slate-100 text-slate-700 border-slate-200'}`}>
      {status}
    </span>
  )
}

export default StatusBadge
