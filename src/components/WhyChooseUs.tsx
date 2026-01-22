'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CheckCircle, Shield, TrendingUp, Map, Users, Target } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const features = [
  {
    id: 'feature-1',
    title: 'Verified Listings',
    description: 'All properties undergo thorough verification process ensuring authenticity and accurate documentation.',
    icon: CheckCircle,
    color: 'bg-accent/10',
  },
  {
    id: 'feature-2',
    title: 'Legal Support',
    description: 'Comprehensive legal assistance for title verification, contracts, and regulatory compliance.',
    icon: Shield,
    color: 'bg-primary/10',
  },
  {
    id: 'feature-3',
    title: 'Market Expertise',
    description: 'Deep understanding of local and international real estate markets for optimal investment decisions.',
    icon: TrendingUp,
    color: 'bg-secondary/10',
  },
  {
    id: 'feature-4',
    title: 'Prime Locations',
    description: 'Exclusive access to premium properties in the most sought-after neighborhoods and developments.',
    icon: Map,
    color: 'bg-accent/10',
  },
  {
    id: 'feature-5',
    title: 'Personalized Service',
    description: 'Tailored approach to each client, understanding unique needs and providing customized solutions.',
    icon: Users,
    color: 'bg-primary/10',
  },
  {
    id: 'feature-6',
    title: 'Competitive Pricing',
    description: 'Strategic negotiation and market analysis to ensure you get the best value for your investment.',
    icon: Target,
    color: 'bg-secondary/10',
  },
]

export default function WhyChooseUs() {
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
          markers: false,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      })

      // Stagger animation for cards
      tl.to(cardsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        force3D: true,
      })

    }, sectionRef)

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
    <section ref={sectionRef} id="why-us" className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-3 sm:mb-4">
            Why Choose <span className="text-accent">Chidera Estates</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text/70 max-w-3xl mx-auto px-4">
            Experience the difference with our commitment to excellence, integrity, and personalized service
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={feature.id}
                ref={(el) => addToRefs(el, index)}
                style={{ opacity: 0, transform: 'translateY(30px)' }}
                className="feature-card p-5 sm:p-6 md:p-8 rounded-2xl border border-light hover:border-accent/30 transition-all duration-300 hover:shadow-xl group"
              >
                {/* Icon */}
                <div className={`${feature.color} size-12 sm:size-14 md:size-16 rounded-2xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="size-6 sm:size-7 md:size-8 text-primary" />
                </div>

                {/* Title */}
                <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-3 sm:mb-4">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-text/70 mb-4 sm:mb-5 md:mb-6">
                  {feature.description}
                </p>

                {/* Learn More Link */}
                <div className="flex items-center text-accent font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Learn More</span>
                  <svg className="w-4 h-4 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>

                {/* Decorative Line */}
                <div className="mt-4 sm:mt-5 md:mt-6 h-1 w-0 bg-gradient-to-r from-accent to-secondary group-hover:w-full transition-all duration-500 rounded-full"></div>
              </div>
            )
          })}
        </div>

        {/* Trust Badge */}
        <div className="mt-8 sm:mt-12 md:mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-3 sm:gap-4 bg-background px-6 sm:px-8 py-5 sm:py-6 rounded-2xl">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-primary">98%</div>
            <div className="text-center sm:text-left">
              <div className="font-semibold text-sm sm:text-base text-text">Client Satisfaction Rate</div>
              <div className="text-xs sm:text-sm text-text/60">Based on 200+ client reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
