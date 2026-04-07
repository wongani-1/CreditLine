import { motion as Motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import { FiArrowDown, FiArrowUp, FiClock } from 'react-icons/fi'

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

function TrendChart({
  title,
  subtitle,
  data,
  strokeClass,
  gradientFrom,
  gradientTo,
  formatValue = (value) => String(value),
}) {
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
  const latestPoint = points[points.length - 1]
  const previousPoint = points[points.length - 2] || latestPoint
  const trendDelta = previousPoint && previousPoint.value !== 0
    ? ((latestPoint?.value ?? 0) - previousPoint.value) / previousPoint.value * 100
    : 0
  const trendDirection = trendDelta >= 0 ? 'up' : 'down'
  const TrendIcon = trendDirection === 'up' ? FiArrowUp : FiArrowDown
  const trendText = `${trendDelta >= 0 ? '+' : ''}${trendDelta.toFixed(1)}% vs previous week`
  const chartId = title.toLowerCase().replace(/[^a-z0-9]+/g, '-')

  return (
    <Motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.26 }}
      whileHover={{ y: -3, scale: 1.005 }}
      className="group rounded-2xl border border-brand-border bg-white p-4 shadow-soft transition-all duration-300 hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)] sm:p-5"
    >
      <header className="flex flex-col gap-4 border-b border-slate-100 pb-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-brand-primary shadow-[0_0_0_6px_rgba(123,28,58,0.08)]" />
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Weekly snapshot</p>
          </div>

          <div>
            <div className="flex flex-wrap items-end gap-3">
              <h3 className="text-sm font-semibold uppercase tracking-[0.1em] text-slate-500">{title}</h3>
              <span className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold ${trendDirection === 'up' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'}`}>
                <TrendIcon size={12} />
                {trendText}
              </span>
            </div>
            <div className="mt-2 flex flex-wrap items-end gap-3">
              <p className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {latestPoint ? formatValue(latestPoint.value) : '0'}
              </p>
              <p className="text-sm text-slate-500">Most recent value</p>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{subtitle}</p>
          </div>
        </div>
      </header>

      <div className="relative mt-4 w-full overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50/70 to-white p-2 sm:p-3">
        <svg viewBox={`0 0 ${width} ${height}`} className="h-auto w-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <linearGradient id={`${chartId}-area-gradient`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={gradientFrom} stopOpacity="0.38" />
              <stop offset="100%" stopColor={gradientTo} stopOpacity="0" />
            </linearGradient>
          </defs>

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
              fill={`url(#${chartId}-area-gradient)`}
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
              r={activeIndex === index ? 5.5 : 4}
              className={strokeClass}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: shouldReduceMotion ? 0 : 0.22, delay: shouldReduceMotion ? 0 : index * 0.035 }}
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
                className="fill-slate-500 text-[11px] sm:text-[12px]"
              >
                {point.label}
              </text>
            )
          })}
        </svg>

        {activePoint ? (
          <div
            className="pointer-events-none absolute z-10 rounded-2xl border border-slate-200 bg-slate-950 px-3 py-2 text-xs font-medium text-white shadow-[0_18px_35px_rgba(15,23,42,0.28)]"
            style={{
              left: `${(activePoint.x / width) * 100}%`,
              top: `${(activePoint.y / height) * 100}%`,
              transform: 'translate(-50%, -120%)',
            }}
          >
            <p className="flex items-center gap-1 text-[11px] uppercase tracking-[0.12em] text-slate-300">
              <FiClock size={10} />
              {activePoint.label}
            </p>
            <p className="mt-1 text-sm font-semibold text-white">{formatValue(activePoint.value)}</p>
          </div>
        ) : null}
      </div>
    </Motion.article>
  )
}

export default TrendChart
