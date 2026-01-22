'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Check, Award, Shield, BadgeCheck } from 'lucide-react'

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null)
  const imageRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!sectionRef.current) return

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: 'top 70%',
        toggleActions: 'play none none reverse',
      },
    })

    // Image animation
    tl.from(imageRef.current, {
      x: -100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    })

    // Content animation
    tl.from(contentRef.current, {
      x: 100,
      opacity: 0,
      duration: 1,
      ease: 'power3.out',
    }, '-=0.5')

    // Animate list items
    tl.from('.achievement-item', {
      x: 20,
      opacity: 0,
      duration: 0.5,
      stagger: 0.1,
      ease: 'power2.out',
    }, '-=0.3')

    // Animate trust badges
    tl.from('.trust-badge', {
      scale: 0,
      rotation: -180,
      duration: 0.6,
      stagger: 0.1,
      ease: 'back.out(1.7)',
    }, '-=0.2')

    return () => {
      ScrollTrigger.getAll().forEach(trigger => trigger.kill())
    }
  }, [])

  const achievements = [
    'Specialized in luxury residential properties',
    '95+ successful property transactions',
    '$250M+ in total sales volume',
    '200+ satisfied clients nationwide',
    'Expert in commercial real estate',
    'Strong legal support network',
  ]

  return (
    <section ref={sectionRef} id="about" className="py-12 sm:py-16 md:py-20 bg-background overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Image Column */}
          <div ref={imageRef} className="relative overflow-hidden">
            {/* Main Image */}
            <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl shadow-2xl">
              <div className="aspect-[3/4] bg-gradient-to-br from-primary to-secondary relative">
                {/* Placeholder for professional photo */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white p-6 sm:p-8">
                    <div className="size-24 sm:size-32 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 sm:mb-6">
                      <span className="text-4xl sm:text-5xl font-serif">CE</span>
                    </div>
                    <h3 className="text-xl sm:text-2xl font-serif font-bold mb-2">Professional Photo</h3>
                    <p className="text-sm sm:text-base text-white/80">Will be replaced with high-quality headshot</p>
                  </div>
                </div>
              </div>

              {/* Decorative Frame */}
              <div className="absolute -top-2 -right-2 -bottom-2 -left-2 sm:-top-4 sm:-right-4 sm:-bottom-4 sm:-left-4 border-2 border-accent/30 rounded-2xl sm:rounded-3xl -z-10"></div>
            </div>

            {/* Experience Badge */}
            <div className="absolute -bottom-4 -left-4 sm:-bottom-6 sm:-left-6 bg-accent text-white px-4 sm:px-6 py-2 sm:py-3 rounded-xl sm:rounded-2xl shadow-lg">
              <div className="text-center">
                <div className="text-2xl sm:text-3xl font-serif font-bold">8+</div>
                <div className="text-xs sm:text-sm font-medium">Years Experience</div>
              </div>
            </div>
          </div>

          {/* Content Column */}
          <div ref={contentRef}>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-4 sm:mb-6">
              About <span className="text-accent">Chidera</span> Estates
            </h2>

            <p className="text-base sm:text-lg text-text/80 mb-4 sm:mb-6">
              With over 8 years of dedicated experience in the luxury real estate market,
              I provide unparalleled service to clients seeking premium properties in Nigeria's
              most exclusive locations.
            </p>

            <p className="text-base sm:text-lg text-text/80 mb-6 sm:mb-8">
              My approach combines deep market knowledge, personalized attention, and
              a commitment to transparency that has resulted in successful transactions
              totaling over $250M in property value.
            </p>

            {/* Achievements List */}
            <div className="space-y-2 sm:space-y-3 mb-8 sm:mb-10">
              {achievements.map((achievement, index) => (
                <div key={index} className="achievement-item flex items-center space-x-2 sm:space-x-3">
                  <Check className="size-4 sm:size-5 text-accent flex-shrink-0" />
                  <span className="text-sm sm:text-base text-text">{achievement}</span>
                </div>
              ))}
            </div>

            {/* Trust Badges */}
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <div className="trust-badge flex items-center space-x-2 bg-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl shadow-md">
                <Shield className="size-4 sm:size-5 text-primary" />
                <span className="text-sm sm:text-base font-medium">Verified</span>
              </div>
              <div className="trust-badge flex items-center space-x-2 bg-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl shadow-md">
                <Award className="size-4 sm:size-5 text-primary" />
                <span className="text-sm sm:text-base font-medium">Award-Winning</span>
              </div>
              <div className="trust-badge flex items-center space-x-2 bg-white px-3 sm:px-4 py-2 sm:py-3 rounded-lg sm:rounded-xl shadow-md">
                <BadgeCheck className="size-4 sm:size-5 text-primary" />
                <span className="text-sm sm:text-base font-medium">Licensed</span>
              </div>
            </div>

            {/* Philosophy */}
            <div className="mt-8 sm:mt-10 p-5 sm:p-6 bg-primary/5 rounded-xl sm:rounded-2xl border border-primary/10">
              <p className="text-sm sm:text-base text-text italic">
                "My philosophy is simple: treat every client like family, every property
                with respect, and every transaction with the utmost integrity."
              </p>
              <div className="mt-3 sm:mt-4 flex items-center space-x-2">
                <div className="size-2 bg-accent rounded-full"></div>
                <span className="text-sm sm:text-base font-semibold text-primary">Chidera, Founder & CEO</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
