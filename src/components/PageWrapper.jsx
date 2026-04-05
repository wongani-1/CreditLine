import { motion as Motion, useReducedMotion } from 'framer-motion'
import { useLocation } from 'react-router-dom'

function PageWrapper({ children }) {
  const location = useLocation()
  const shouldReduceMotion = useReducedMotion()

  return (
    <Motion.div
      key={location.pathname}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18, x: 24 }}
      animate={{ opacity: 1, y: 0, x: 0 }}
      exit={shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -12, x: -24 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: 'easeOut' }}
      className="min-h-[1px]"
    >
      {children}
    </Motion.div>
  )
}

export default PageWrapper
