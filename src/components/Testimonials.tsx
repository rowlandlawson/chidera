'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { testimonials } from '@/lib/data'
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    })

    tl.from('.section-header', {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    })

    tl.from('.testimonial-card', {
      y: 50,
      opacity: 0,
      duration: 0.6,
      ease: 'power3.out',
    }, '-=0.3')

    // Auto-play carousel
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)

    return () => {
      clearInterval(interval)
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section ref={sectionRef} id="testimonials" className="py-12 sm:py-16 md:py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="section-header text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-lg md:text-xl font-serif font-bold text-primary mb-3 sm:mb-4">
            Client <span className="text-accent">Testimonials</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text/70 max-w-3xl mx-auto px-4">
            Hear what our clients have to say about their experience with Chidera Estates
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative max-w-4xl mx-auto overflow-hidden">
          {/* Quote Icon */}
          <div className="absolute -top-4 -left-4 sm:-top-6 sm:-left-6 md:-top-8 md:-left-8 text-accent/20">
            <Quote className="size-16 sm:size-24 md:size-32" />
          </div>

          {/* Testimonial Card */}
          <div className="relative z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                className="testimonial-card bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-8 md:p-12 shadow-2xl"
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5 }}
              >
                {/* Rating */}
                <div className="flex mb-4 sm:mb-5 md:mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`size-4 sm:size-5 md:size-6 ${i < testimonials[currentIndex].rating ? 'text-accent fill-accent' : 'text-gray-300'}`}
                    />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-serif text-text italic mb-6 sm:mb-8">
                  "{testimonials[currentIndex].text}"
                </p>

                {/* Client Info */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 sm:gap-0 pt-6 sm:pt-8 border-t border-light">
                  <div className="flex items-center space-x-3 sm:space-x-4">
                    {/* Avatar */}
                    <div className="size-12 sm:size-14 md:size-16 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-base sm:text-lg md:text-xl font-serif font-bold text-primary">
                        {testimonials[currentIndex].avatar}
                      </span>
                    </div>
                    <div>
                      <h4 className="text-base sm:text-lg md:text-xl font-bold text-primary">
                        {testimonials[currentIndex].name}
                      </h4>
                      <p className="text-sm sm:text-base text-text/70">{testimonials[currentIndex].role}</p>
                      <div className="text-xs sm:text-sm text-accent font-semibold mt-1">
                        {testimonials[currentIndex].propertyType}
                      </div>
                    </div>
                  </div>

                  {/* Date */}
                  <div className="text-text/50 text-xs sm:text-sm">
                    {new Date(testimonials[currentIndex].date).toLocaleDateString('en-US', {
                      month: 'long',
                      year: 'numeric',
                    })}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Arrows */}
          <div className="flex justify-center mt-8 sm:mt-10 md:mt-12 space-x-4 sm:space-x-6 md:space-x-8">
            <button
              onClick={prevTestimonial}
              className="size-10 sm:size-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-accent hover:text-white transition-colors duration-300 min-w-[44px] min-h-[44px]"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="size-5 sm:size-6" />
            </button>

            {/* Dots */}
            <div className="flex items-center space-x-2 sm:space-x-3">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentIndex(index)}
                  className={`size-2.5 sm:size-3 rounded-full transition-all duration-300 ${index === currentIndex ? 'bg-accent scale-125' : 'bg-light'
                    }`}
                  aria-label={`Go to testimonial ${index + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="size-10 sm:size-12 rounded-full bg-white shadow-lg flex items-center justify-center hover:bg-accent hover:text-white transition-colors duration-300 min-w-[44px] min-h-[44px]"
              aria-label="Next testimonial"
            >
              <ChevronRight className="size-5 sm:size-6" />
            </button>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 md:gap-8 mt-8 sm:mt-12 md:mt-16">
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-primary">200+</div>
            <div className="text-sm sm:text-base text-text/70">Happy Clients</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-primary">4.9</div>
            <div className="text-sm sm:text-base text-text/70">Average Rating</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-primary">98%</div>
            <div className="text-sm sm:text-base text-text/70">Repeat Business</div>
          </div>
          <div className="text-center">
            <div className="text-2xl sm:text-3xl font-serif font-bold text-primary">24/7</div>
            <div className="text-sm sm:text-base text-text/70">Support Available</div>
          </div>
        </div>
      </div>
    </section>
  )
}
