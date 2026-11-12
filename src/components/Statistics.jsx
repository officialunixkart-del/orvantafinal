import React, { useState, useEffect, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { Calendar, Briefcase, Users, ThumbsUp } from 'lucide-react'

const stats = [
  { icon: Calendar, value: 5, suffix: '+', label: 'Years Experience' },
  { icon: Briefcase, value: 150, suffix: '+', label: 'Projects Completed' },
  { icon: Users, value: 200, suffix: '+', label: 'Happy Clients' },
  { icon: ThumbsUp, value: 99, suffix: '%', label: 'Client Satisfaction' },
]

function Counter({ target, suffix, inView }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    if (!inView) return
    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)
    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target])

  return <span>{count}{suffix}</span>
}

export default function Statistics() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative z-10 -mt-8 sm:-mt-14 px-3 sm:px-6 lg:px-12 xl:px-16">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 50, skewY: 3 }}
        animate={inView ? { opacity: 1, y: 0, skewY: 0 } : {}}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-[1400px] mx-auto bg-white rounded-2xl sm:rounded-3xl shadow-2xl shadow-primary/10 border border-border/80 p-5 sm:p-8 lg:p-12"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8 lg:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 24, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="text-center"
            >
              <div className="w-12 h-12 sm:w-16 sm:h-16 lg:w-20 lg:h-20 bg-primary-light rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-sm">
                <stat.icon className="text-primary w-6 h-6 sm:w-8 sm:h-8 lg:w-9 lg:h-9" />
              </div>
              <p className="font-outfit text-2xl sm:text-4xl lg:text-5xl font-extrabold text-main-text">
                <Counter target={stat.value} suffix={stat.suffix} inView={inView} />
              </p>
              <p className="text-xs sm:text-sm lg:text-base text-secondary-text font-medium mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
