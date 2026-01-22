'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { properties } from '@/lib/data'
import { MapPin, Bed, Bath, Square, ArrowRight, ArrowLeft, Home, Filter } from 'lucide-react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

gsap.registerPlugin(ScrollTrigger)

export default function PortfolioPage() {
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
        // Kill any existing context
        ctx.current?.revert()
        
        // Create new GSAP context for proper cleanup
        ctx.current = gsap.context(() => {
            if (!sectionRef.current) return

            // Set initial state to prevent flickering
            gsap.set('.portfolio-header', {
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
                    start: 'top 80%',
                    end: 'bottom 20%',
                    toggleActions: 'play none none reverse',
                    markers: false,
                    invalidateOnRefresh: true,
                    anticipatePin: 1,
                },
            })

            // Header animation
            tl.to('.portfolio-header', {
                y: 0,
                opacity: 1,
                duration: 0.8,
                ease: 'power3.out',
            })

            // Cards animation
            tl.to(cardsRef.current.filter(Boolean), {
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
        <>
            <Navigation />
            <main className="min-h-screen bg-background pt-20">
                {/* Hero Section */}
                <section className="bg-gradient-to-br from-primary via-primary to-primary/90 py-16 sm:py-20 md:py-24">
                    <div className="container mx-auto px-4 sm:px-6">
                        <div className="max-w-4xl mx-auto text-center">
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6 }}
                            >
                                <Link
                                    href="/"
                                    className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-6 transition-colors"
                                >
                                    <ArrowLeft className="size-4" />
                                    <span>Back to Home</span>
                                </Link>
                                <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-4">
                                    Our <span className="text-accent">Portfolio</span>
                                </h1>
                                <p className="text-lg sm:text-xl text-white/80 max-w-2xl mx-auto">
                                    Discover our complete collection of premium properties in Lagos and Abuja.
                                    Find your perfect home or investment opportunity.
                                </p>
                            </motion.div>
                        </div>
                    </div>
                </section>

                {/* Properties Section */}
                <section ref={sectionRef} className="py-12 sm:py-16 md:py-20">
                    <div className="container mx-auto px-4 sm:px-6">
                        {/* Filter Section */}
                        <div 
                            className="portfolio-header mb-8 sm:mb-12"
                            style={{ opacity: 0, transform: 'translateY(30px)' }}
                        >
                            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
                                <div className="flex items-center gap-2 text-text/70">
                                    <Filter className="size-5" />
                                    <span className="font-medium">Filter by type:</span>
                                </div>
                                <p className="text-sm text-text/60">
                                    Showing {filteredProperties.length} {filteredProperties.length === 1 ? 'property' : 'properties'}
                                </p>
                            </div>

                            <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4">
                                {['All', 'Residential', 'Commercial', 'Land'].map((type) => (
                                    <button
                                        key={type}
                                        onClick={() => setFilter(type as any)}
                                        className={`px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 min-h-[44px] ₦{filter === type
                                            ? 'bg-primary text-white shadow-lg'
                                            : 'bg-white text-text hover:bg-primary/10 border border-light'
                                            }`}
                                    >
                                        {type}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Properties Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                            {filteredProperties.map((property, index) => (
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
                                                ? 'bg-secondary text-white'
                                                : 'bg-gray-600 text-white'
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

                        {/* Empty State */}
                        {filteredProperties.length === 0 && (
                            <div className="text-center py-16">
                                <Home className="size-16 text-text/20 mx-auto mb-4" />
                                <h3 className="text-xl font-serif font-bold text-primary mb-2">No Properties Found</h3>
                                <p className="text-text/60">Try adjusting your filter to see more properties.</p>
                            </div>
                        )}
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}