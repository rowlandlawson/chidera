'use client'

import { useState, useEffect, useRef } from 'react'
import Image from 'next/image'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { galleryItems } from '@/lib/data'
import { X, ChevronLeft, ChevronRight, ZoomIn } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Residential', 'Commercial', 'Land']

export default function Gallery() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedItem, setSelectedItem] = useState<string | null>(null)
  const [lightboxIndex, setLightboxIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)
  const galleryRef = useRef<(HTMLDivElement | null)[]>([])
  const ctx = useRef<gsap.Context | null>(null)

  const filteredItems = galleryItems.filter(
    item => selectedCategory === 'All' || item.category === selectedCategory
  )

  // Helper function to add refs to the array
  const addToRefs = (el: HTMLDivElement | null, index: number) => {
    if (el && !galleryRef.current.includes(el)) {
      galleryRef.current[index] = el
    }
  }

  useEffect(() => {
    // Kill any existing context
    ctx.current?.revert()
    
    // Create new GSAP context for proper cleanup
    ctx.current = gsap.context(() => {
      if (!sectionRef.current) return

      // Set initial state to prevent flickering
      gsap.set(galleryRef.current, {
        opacity: 0,
        y: 30
      })

      // Filter buttons animation
      gsap.fromTo('.filter-button', 
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse'
          }
        }
      )

      // Gallery items animation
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

      // Stagger animation for gallery items
      tl.to(galleryRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.05,
        ease: 'power3.out',
        force3D: true,
      })

    }, sectionRef)

    return () => {
      // Clean up everything in the context
      ctx.current?.revert()
    }
  }, [selectedCategory])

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

  const openLightbox = (id: string, index: number) => {
    setSelectedItem(id)
    setLightboxIndex(index)
  }

  const closeLightbox = () => {
    setSelectedItem(null)
  }

  const nextItem = () => {
    setLightboxIndex((prev) => (prev + 1) % filteredItems.length)
  }

  const prevItem = () => {
    setLightboxIndex((prev) => (prev - 1 + filteredItems.length) % filteredItems.length)
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedItem) return

      if (e.key === 'Escape') closeLightbox()
      if (e.key === 'ArrowRight') nextItem()
      if (e.key === 'ArrowLeft') prevItem()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedItem])

  return (
    <>
      <section ref={sectionRef} id="gallery" className="py-12 sm:py-16 md:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          {/* Section Header */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-3 sm:mb-4">
              Our <span className="text-accent">Gallery</span>
            </h2>
            <p className="text-base sm:text-lg md:text-xl text-text/70 max-w-3xl mx-auto px-4">
              Explore our portfolio of premium properties and completed projects
            </p>
          </div>

          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-2 sm:gap-3 md:gap-4 mb-8 sm:mb-10 md:mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`filter-button px-4 sm:px-5 md:px-6 py-2 sm:py-2.5 md:py-3 rounded-full font-semibold text-sm sm:text-base transition-all duration-300 min-h-[44px] ${selectedCategory === category
                    ? 'bg-primary text-white'
                    : 'bg-background text-text hover:bg-primary/10'
                  }`}
                style={{ opacity: 0, transform: 'translateY(20px)' }}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Masonry Grid */}
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 md:gap-8">
            {filteredItems.map((item, index) => (
              <motion.div
                key={item.id}
                ref={(el) => addToRefs(el, index)}
                style={{ opacity: 0, transform: 'translateY(30px)' }}
                className="mb-4 sm:mb-6 md:mb-8 break-inside-avoid cursor-pointer group relative overflow-hidden rounded-xl sm:rounded-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ duration: 0.3 }}
                onClick={() => openLightbox(item.id, index)}
              >
                {/* Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl sm:rounded-2xl">
                  <Image
                    src={item.src}
                    alt={item.title || 'Gallery image'}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                  {/* Zoom Icon */}
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="size-12 sm:size-14 md:size-16 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center">
                      <ZoomIn className="size-6 sm:size-7 md:size-8 text-white" />
                    </div>
                  </div>

                  {/* Info */}
                  <div className="absolute bottom-0 left-0 right-0 p-3 sm:p-4 md:p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <h3 className="text-base sm:text-lg md:text-xl font-bold mb-1 sm:mb-2">{item.title}</h3>
                    <p className="text-sm sm:text-base text-white/80 line-clamp-2">{item.description}</p>
                    <div className="mt-1 sm:mt-2 px-2 sm:px-3 py-0.5 sm:py-1 bg-accent text-white rounded-full inline-block text-xs sm:text-sm">
                      {item.category}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 sm:top-4 sm:right-4 text-white hover:text-accent transition-colors z-10 min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={closeLightbox}
              aria-label="Close lightbox"
            >
              <X className="size-6 sm:size-7 md:size-8" />
            </button>

            {/* Navigation Buttons */}
            <button
              className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 text-white hover:text-accent transition-colors z-10 min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation()
                prevItem()
              }}
              aria-label="Previous image"
            >
              <ChevronLeft className="size-8 sm:size-10 md:size-12" />
            </button>

            <button
              className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 text-white hover:text-accent transition-colors z-10 min-w-[44px] min-h-[44px] flex items-center justify-center"
              onClick={(e) => {
                e.stopPropagation()
                nextItem()
              }}
              aria-label="Next image"
            >
              <ChevronRight className="size-8 sm:size-10 md:size-12" />
            </button>

            {/* Image Display */}
            <motion.div
              className="relative max-w-4xl max-h-[80vh] w-full px-2 sm:px-4"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-video overflow-hidden rounded-lg">
                <Image
                  src={filteredItems[lightboxIndex].src}
                  alt={filteredItems[lightboxIndex].title || 'Gallery image'}
                  fill
                  className="object-contain"
                  sizes="100vw"
                />
              </div>

              {/* Caption */}
              <div className="mt-3 sm:mt-4 text-center text-white px-2">
                <h3 className="text-lg sm:text-xl md:text-2xl font-bold mb-1 sm:mb-2">
                  {filteredItems[lightboxIndex].title}
                </h3>
                <p className="text-sm sm:text-base text-white/80">
                  {filteredItems[lightboxIndex].description}
                </p>
                <div className="mt-1 sm:mt-2 text-accent font-semibold text-sm sm:text-base">
                  {filteredItems[lightboxIndex].category}
                </div>
              </div>
            </motion.div>

            {/* Thumbnail Strip - Hidden on mobile */}
            <div className="hidden sm:flex absolute bottom-4 left-1/2 -translate-x-1/2 gap-2 max-w-full overflow-x-auto px-4">
              {filteredItems.map((item, index) => (
                <button
                  key={item.id}
                  onClick={(e) => {
                    e.stopPropagation()
                    setLightboxIndex(index)
                  }}
                  className={`relative size-12 sm:size-14 md:size-16 rounded-lg overflow-hidden flex-shrink-0 ${index === lightboxIndex ? 'ring-2 ring-accent' : 'opacity-50 hover:opacity-75'
                    }`}
                >
                  <Image
                    src={item.src}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}