'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { services } from '@/lib/data'
import { Home, MapPin, Briefcase, Scale, Settings, Headphones } from 'lucide-react'
import { motion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const iconMap = {
  Home: Home,
  MapPin: MapPin,
  Briefcase: Briefcase,
  Scale: Scale,
  Settings: Settings,
  Headphones: Headphones,
}

export default function ServicesSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const ctx = useRef<gsap.Context | null>(null)

  // Helper function to add refs to the array
  const addToRefs = (el: HTMLDivElement | null, index: number) => {
    if (el && !cardsRef.current.includes(el)) {
      cardsRef.current[index] = el
    }
  }

  useEffect(() => {
    // Create GSAP context for proper cleanup
    ctx.current = gsap.context(() => {
      if (!sectionRef.current) return

      // Set initial state to prevent flickering
      gsap.set(cardsRef.current, {
        opacity: 0,
        y: 30
      })

      // Create animation timeline
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          end: 'bottom 25%',
          toggleActions: 'play none none reverse',
          // Add these options for better reliability
          markers: false, // Set to true for debugging
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // Stagger animation for cards
      tl.to(cardsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out",
        force3D: true, // Better performance
      })

    }, sectionRef) // scope to sectionRef

    return () => {
      // Clean up everything in the context
      ctx.current?.revert()
    }
  }, [])

  // Force refresh ScrollTrigger on component mount
  useEffect(() => {
    // Refresh ScrollTrigger after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(() => {
      ScrollTrigger.refresh()
    }, 500)

    return () => {
      clearTimeout(timeoutId)
    }
  }, [])

  return (
    <section ref={sectionRef} id="services" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-3 sm:mb-4">
            Our <span className="text-accent">Services</span>
          </h2>
          <p className="text-lg sm:text-xl text-text/70 max-w-3xl mx-auto px-4">
            Comprehensive real estate solutions tailored to your unique needs and aspirations
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap]
            return (
              <motion.div
                key={service.id}
                ref={(el) => addToRefs(el, index)}
                // Add initial styles to prevent flicker
                style={{ opacity: 0, transform: 'translateY(30px)' }}
                className="service-card bg-background rounded-2xl p-6 sm:p-8 border border-light hover:border-accent transition-all duration-300 hover:shadow-2xl cursor-pointer group"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                {/* Icon */}
                <div className="mb-5 sm:mb-6">
                  <div className="size-14 sm:size-16 bg-accent/10 rounded-2xl flex items-center justify-center group-hover:bg-accent/20 transition-colors duration-300">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ duration: 0.2 }}
                    >
                      <Icon className="size-7 sm:size-8 text-accent" />
                    </motion.div>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-3 sm:mb-4">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-text/70 mb-5 sm:mb-6">
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center text-sm sm:text-base text-text/80">
                      <div className="size-2 bg-accent rounded-full mr-3"></div>
                      {feature}
                    </li>
                  ))}
                </ul>

                {/* Hover Indicator */}
                {/* <div className="mt-5 sm:mt-6 pt-5 sm:pt-6 border-t border-light/50 group-hover:border-accent/30 transition-colors duration-300">
                  <div className="flex items-center text-accent font-semibold text-sm sm:text-base">
                    <span>Learn More</span>
                    <svg className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>
                </div> */}
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}