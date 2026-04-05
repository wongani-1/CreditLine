export function StatCardsSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {Array.from({ length: 4 }).map((_, index) => (
        <div key={index} className="rounded-xl border border-brand-border bg-white p-5 shadow-soft animate-pulse">
          <div className="mb-4 h-4 w-24 rounded bg-gray-200" />
          <div className="mb-2 h-8 w-16 rounded bg-gray-300" />
          <div className="h-4 w-28 rounded bg-gray-200" />
        </div>
      ))}
    </div>
  )
}

export function TableSkeleton({ rows = 5, columns = 8 }) {
  return (
    <div className="rounded-xl border border-brand-border bg-white shadow-soft">
      <div className="overflow-hidden">
        <div className="animate-pulse p-4">
          <div className="mb-4 h-8 w-48 rounded bg-gray-200" />
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <div key={rowIndex} className="mb-3 grid gap-2" style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
              {Array.from({ length: columns }).map((_, colIndex) => (
                <div key={colIndex} className="h-6 rounded bg-gray-200" />
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
