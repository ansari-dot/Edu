import React, { useEffect, useState, useRef } from 'react'
import { motion, useInView, useSpring, useMotionValue } from 'framer-motion'
const StatItem = ({
  value,
  label,
  suffix = '',
}: {
  value: number
  label: string
  suffix?: string
}) => {
  const ref = useRef<HTMLDivElement>(null)
  const isInView = useInView(ref, {
    once: true,
    margin: '-100px',
  })
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    duration: 2000,
  })
  const [displayValue, setDisplayValue] = useState(0)
  useEffect(() => {
    if (isInView) {
      motionValue.set(value)
    }
  }, [isInView, value, motionValue])
  useEffect(() => {
    return springValue.on('change', (latest) => {
      setDisplayValue(Math.floor(latest))
    })
  }, [springValue])
  return (
    <div ref={ref} className="text-center p-6">
      <div className="text-4xl md:text-5xl font-bold text-gray-900 mb-2">
        {displayValue.toLocaleString()}
        {suffix}
      </div>
      <div className="text-gray-600 font-medium text-lg uppercase tracking-wide">
        {label}
      </div>
    </div>
  )
}
export function StatsSection() {
  return (
    <section className="py-16 bg-white border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 divide-y md:divide-y-0 md:divide-x divide-gray-100">
          <StatItem value={10000} label="Students Enrolled" suffix="+" />
          <StatItem value={95} label="Success Rate" suffix="%" />
          <StatItem value={500} label="Practice Tests" suffix="+" />
        </div>
      </div>
    </section>
  )
}
