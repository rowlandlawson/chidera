'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { stats } from '@/lib/data'
import { Calendar, Home, DollarSign, Users } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const iconMap = {
  Calendar: Calendar,
  Home: Home,
  DollarSign: DollarSign,
  Users: Users,
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const statRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    if (!sectionRef.current) return

    // Create scroll trigger for the section
    ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top 80%',
      onEnter: () => animateCounters(),
    })

    // Cleanup
    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const animateCounters = () => {
    statRefs.current.forEach((stat, index) => {
      if (!stat) return

      const targetValue = stats[index].value
      const isNumeric = targetValue.includes('+') || !isNaN(parseFloat(targetValue.replace(/[^0-9.]/g, '')))

      if (isNumeric) {
        const numericValue = parseFloat(targetValue.replace(/[^0-9.]/g, ''))
        const isPlus = targetValue.includes('+')

        gsap.fromTo(stat,
          { textContent: '0' },
          {
            textContent: isPlus ? `${numericValue}+` : targetValue,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            stagger: 0.2,
          }
        )
      }
    })

    // Animate icons
    gsap.from('.stat-icon', {
      scale: 0,
      rotation: -180,
      duration: 1,
      stagger: 0.1,
      ease: 'back.out(1.7)',
    })

    // Animate cards
    gsap.from('.stat-card', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: 'power3.out',
    })
  }

  return (
    <section ref={sectionRef} className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, index) => {
            const Icon = iconMap[stat.icon as keyof typeof iconMap]
            return (
              <div
                key={stat.id}
                ref={el => { statRefs.current[index] = el }}
                className="stat-card bg-background rounded-2xl p-6 sm:p-8 text-center border border-light hover:border-accent/30 transition-all duration-300 hover:shadow-xl"
              >
                {/* Icon */}
                <div className="mb-4 flex justify-center">
                  <div className="size-14 sm:size-16 bg-accent/10 rounded-full flex items-center justify-center stat-icon">
                    <Icon className="size-7 sm:size-8 text-accent" />
                  </div>
                </div>

                {/* Value */}
                <div className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-primary mb-2">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="text-sm sm:text-base text-text/70 font-medium">
                  {stat.label}
                </div>

                {/* Decorative Line */}
                <div className="mt-4 sm:mt-6 h-1 w-12 sm:w-16 bg-gradient-to-r from-accent to-secondary mx-auto rounded-full"></div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
