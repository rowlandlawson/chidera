'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { properties } from '@/lib/data'
import { MapPin, Bed, Bath, Square, ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

export default function FeaturedProperties() {
  const [filter, setFilter] = useState<'All' | 'Residential' | 'Commercial' | 'Land'>('All')
  const sectionRef = useRef<HTMLDivElement>(null)
  const cardsRef = useRef<(HTMLDivElement | null)[]>([])
  const ctx = useRef<gsap.Context | null>(null)

  const filteredProperties = properties.filter(
    property => filter === 'All' || property.type === filter
  )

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
      gsap.set('.section-header', {
        opacity: 0,
        y: 30
      })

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

      // Section header animation
      tl.to('.section-header', {
        y: 0,
        opacity: 1,
        duration: 0.8,
        ease: 'power3.out',
      })

      // Cards animation
      tl.to(cardsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        force3D: true,
      }, '-=0.4')

    }, sectionRef)

    return () => {
      // Clean up everything in the context
      ctx.current?.revert()
    }
  }, [filter])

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
    <section ref={sectionRef} id="properties" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div 
          className="section-header text-center mb-8 sm:mb-12"
          style={{ opacity: 0, transform: 'translateY(30px)' }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-3 sm:mb-4">
            Featured <span className="text-accent">Properties</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text/70 max-w-3xl mx-auto mb-6 sm:mb-8 md:mb-10 px-4">
            Discover our curated selection of premium properties in prime locations
          </p>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 md:mb-12">
            {['All', 'Residential', 'Commercial', 'Land'].map((type) => (
              <button
                key={type}
                onClick={() => setFilter(type as any)}
                className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 min-h-[44px] ₦{filter === type
                  ? 'bg-primary text-white'
                  : 'bg-white text-text hover:bg-primary/10'
                  }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        {/* Properties Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProperties.slice(0, 6).map((property, index) => (
            <motion.div
              key={property.id}
              ref={(el) => addToRefs(el, index)}
              style={{ opacity: 0, transform: 'translateY(30px)' }}
              className="property-card bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 group"
              whileHover={{ y: -5 }}
              transition={{ duration: 0.3 }}
            >
              {/* Image Container */}
              <div className="relative h-56 sm:h-64 overflow-hidden">
                <Image
                  src={property.images[0]}
                  alt={property.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Status Badge */}
                <div className={`absolute top-3 left-3 sm:top-4 sm:left-4 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-semibold text-xs sm:text-sm ₦{property.status === 'For Sale'
                  ? 'bg-accent text-white'
                  : property.status === 'Sold'
                    ? 'bg-secondary text-white bg-red-500'
                    : 'bg-gray-600 text-white bg-green-500'
                  }`}>
                  {property.status}
                </div>

                {/* Type Badge */}
                <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/90 backdrop-blur-sm px-2.5 py-1 sm:px-3 sm:py-1 rounded-full text-xs sm:text-sm font-semibold text-primary">
                  {property.type}
                </div>
              </div>

              {/* Property Details */}
              <div className="p-4 sm:p-5 md:p-6">
                {/* Location */}
                <div className="flex items-center text-text/70 mb-2 sm:mb-3">
                  <MapPin className="size-3.5 sm:size-4 mr-1.5 sm:mr-2 flex-shrink-0" />
                  <span className="text-xs sm:text-sm">{property.location}</span>
                </div>

                {/* Title */}
                <h3 className="text-lg sm:text-xl font-serif font-bold text-primary mb-2 sm:mb-3 line-clamp-1">
                  {property.title}
                </h3>

                {/* Description */}
                <p className="text-sm sm:text-base text-text/70 mb-4 sm:mb-5 md:mb-6 line-clamp-2">
                  {property.description}
                </p>

                {/* Specifications */}
                <div className="grid grid-cols-3 gap-2 sm:gap-3 md:gap-4 mb-4 sm:mb-5 md:mb-6">
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-0.5 sm:space-x-1 mb-0.5 sm:mb-1">
                      <Bed className="size-3 sm:size-4 text-accent" />
                      <span className="font-semibold text-sm sm:text-base">{property.bedrooms}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs text-text/60">Bedrooms</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-0.5 sm:space-x-1 mb-0.5 sm:mb-1">
                      <Bath className="size-3 sm:size-4 text-accent" />
                      <span className="font-semibold text-sm sm:text-base">{property.bathrooms}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs text-text/60">Bathrooms</span>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center space-x-0.5 sm:space-x-1 mb-0.5 sm:mb-1">
                      <Square className="size-3 sm:size-4 text-accent" />
                      <span className="font-semibold text-sm sm:text-base">{property.sqft.toLocaleString()}</span>
                    </div>
                    <span className="text-[10px] sm:text-xs text-text/60">Sq Ft</span>
                  </div>
                </div>

                {/* Price and CTA */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0 pt-4 sm:pt-5 md:pt-6 border-t border-light">
                  <div>
                    <div className="text-xl sm:text-2xl font-serif font-bold text-primary">
                      {property.priceFormatted}
                    </div>
                  </div>
                  <Link
                    href={`/properties/₦{property.id}`}
                    className="flex items-center space-x-1.5 sm:space-x-2 text-accent font-semibold text-sm sm:text-base group/cta min-h-[44px] hover:text-primary transition-colors"
                  >
                    <span>View Details</span>
                    <ArrowRight className="size-3.5 sm:size-4 group-hover/cta:translate-x-1 transition-transform" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8 sm:mt-10 md:mt-12">
          <Link
            href="/portfolio"
            className="inline-flex items-center bg-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-primary/90 transition-all duration-300 group min-h-[48px]"
          >
            View All Properties
            <ArrowRight className="inline-block ml-2 size-4 sm:size-5 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </section>
  )
}
