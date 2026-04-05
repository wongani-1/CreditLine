import { motion as Motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'

function getChartGeometry(data, width, height, padding) {
  if (!data.length) {
    return { points: [], min: 0, max: 0 }
  }

  const values = data.map((point) => point.value)
  const min = Math.min(...values)
  const max = Math.max(...values)
  const span = max - min || 1
  const innerWidth = width - padding * 2
  const innerHeight = height - padding * 2

  const points = data.map((point, index) => {
    const x = padding + (index / (data.length - 1 || 1)) * innerWidth
    const normalized = (point.value - min) / span
    const y = height - padding - normalized * innerHeight
    return { ...point, x, y }
  })

  return { points, min, max }
}

function buildLinePath(points) {
  if (!points.length) {
    return ''
  }

  return points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`)
    .join(' ')
}

function buildAreaPath(linePath, points, width, height, padding) {
  if (!linePath || !points.length) {
    return ''
  }

  const firstX = padding
  const lastX = width - padding
  const baseline = height - padding

  return `${linePath} L ${lastX} ${baseline} L ${firstX} ${baseline} Z`
}

function TrendChart({ title, subtitle, data, strokeClass, fillClass, formatValue = (value) => String(value) }) {
  const width = 640
  const height = 220
  const padding = 26
  const shouldReduceMotion = useReducedMotion()
  const [activeIndex, setActiveIndex] = useState(null)

  const { points } = useMemo(() => getChartGeometry(data, width, height, padding), [data])
  const linePath = useMemo(() => buildLinePath(points), [points])
  const areaPath = useMemo(
    () => buildAreaPath(linePath, points, width, height, padding),
    [linePath, points],
  )
  const activePoint = activeIndex !== null ? points[activeIndex] : null

  return (
    <Motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.26 }}
      className="rounded-xl border border-brand-border bg-white p-4 shadow-soft sm:p-5"
    >
      <header className="mb-4 flex items-end justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-slate-900">{title}</h3>
          <p className="text-sm text-slate-500">{subtitle}</p>
        </div>
        <div className="text-right text-xs text-slate-500">
          <p>Last 7 days</p>
        </div>
      </header>

      <div className="relative w-full overflow-hidden">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" preserveAspectRatio="xMidYMid meet">
          <g>
            {[0, 1, 2, 3].map((step) => {
              const y = padding + (step * (height - padding * 2)) / 3
              return (
                <line
                  key={step}
                  x1={padding}
                  x2={width - padding}
                  y1={y}
                  y2={y}
                  className="stroke-slate-200"
                  strokeDasharray="4 6"
                />
              )
            })}
          </g>

          {areaPath ? (
            <Motion.path
              d={areaPath}
              className={fillClass}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
            />
          ) : null}
          {linePath ? (
            <Motion.path
              d={linePath}
              fill="none"
              strokeWidth="3"
              className={strokeClass}
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.8, ease: 'easeInOut' }}
            />
          ) : null}

          {points.map((point, index) => (
            <Motion.circle
              key={`${point.label}-${index}`}
              cx={point.x}
              cy={point.y}
              r={activeIndex === index ? 5 : 3.5}
              className={strokeClass}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.2 }}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              tabIndex={0}
            />
          ))}

          {points.map((point) => {
            return (
              <text
                key={point.label}
                x={point.x}
                y={height - 6}
                textAnchor="middle"
                className="fill-slate-500 text-[12px]"
              >
                {point.label}
              </text>
            )
          })}
        </svg>

        {activePoint ? (
          <div
            className="pointer-events-none absolute z-10 rounded-md border border-brand-border bg-white px-2 py-1 text-xs font-medium text-slate-700 shadow-soft"
            style={{
              left: `${(activePoint.x / width) * 100}%`,
              top: `${(activePoint.y / height) * 100}%`,
              transform: 'translate(-50%, -120%)',
            }}
          >
            <p>{activePoint.label}</p>
            <p>{formatValue(activePoint.value)}</p>
          </div>
        ) : null}
      </div>
    </Motion.article>
  )
}

export default TrendChart
