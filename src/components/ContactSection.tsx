'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { contactInfo } from '@/lib/data'
import { Phone, Mail, MapPin, MessageCircle, Instagram, Facebook, Linkedin } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function ContactSection() {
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
      gsap.set('.section-header', {
        opacity: 0,
        y: 30
      })

      gsap.set(cardsRef.current, {
        opacity: 0,
        y: 30
      })

      gsap.set('.whatsapp-button', {
        scale: 0,
        rotation: -180
      })

      // Create main animation timeline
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

      // Contact cards animation
      tl.to(cardsRef.current, {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: 'power3.out',
        force3D: true,
      }, '-=0.4')

      // WhatsApp button animation
      tl.to('.whatsapp-button', {
        scale: 1,
        rotation: 0,
        duration: 0.8,
        ease: 'back.out(1.7)',
        force3D: true,
      }, '-=0.2')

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

  const openWhatsApp = () => {
    const message = encodeURIComponent(contactInfo.whatsapp.message)
    const url = `https://wa.me/${contactInfo.whatsapp.number}?text=${message}`
    window.open(url, '_blank')
  }

  const makePhoneCall = (number: string) => {
    window.open(`tel:${number}`, '_blank')
  }

  const sendEmail = () => {
    window.open(`mailto:${contactInfo.email}`, '_blank')
  }

  return (
    <section ref={sectionRef} id="contact" className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div 
          className="section-header text-center mb-8 sm:mb-12 md:mb-16"
          style={{ opacity: 0, transform: 'translateY(30px)' }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-3 sm:mb-4">
            Get In <span className="text-accent">Touch</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text/70 max-w-3xl mx-auto px-4">
            Contact us today to start your journey to finding your dream property
          </p>
        </div>

        {/* Main Contact Content */}
        <div className="max-w-6xl mx-auto">
          {/* WhatsApp CTA */}
          <div className="text-center mb-8 sm:mb-12 md:mb-16">
            <button
              onClick={openWhatsApp}
              className="whatsapp-button bg-gradient-to-r from-green-500 to-green-600 text-white px-3 sm:px-6 md:px-4 py-2 sm:py-5 md:py-3 rounded-xl sm:rounded-2xl text-lg sm:text-xl md:text-lg font-semibold hover:shadow-2xl transition-all duration-300 transform hover:scale-105 group inline-flex items-center gap-2 sm:gap-3 md:gap-4 min-h-[56px]"
              style={{ transform: 'scale(0) rotate(-180deg)' }}
            >
              <MessageCircle className="size-6 sm:size-7 md:size-8" />
              <span>Chat on WhatsApp</span>
              <div className="bg-white/20 p-1.5 sm:p-2 rounded-full group-hover:rotate-12 transition-transform">
                <svg className="size-4 sm:size-5 md:size-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </div>
            </button>
            <p className="mt-3 sm:mt-4 text-sm sm:text-base text-text/60">
              Quick response guaranteed - Typically replies within 30 minutes
            </p>
          </div>

          {/* Contact Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-8 sm:mb-12 md:mb-16">
            {/* Phone */}
            <div
              ref={(el) => addToRefs(el, 0)}
              style={{ opacity: 0, transform: 'translateY(30px)' }}
              className="contact-card bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="size-12 sm:size-14 md:size-16 bg-accent/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <Phone className="size-6 sm:size-7 md:size-8 text-accent" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-3 sm:mb-4">Phone</h3>
              <div className="space-y-2">
                <button
                  onClick={() => makePhoneCall(contactInfo.phone.primary)}
                  className="block text-base sm:text-lg text-text hover:text-accent transition-colors"
                >
                  {contactInfo.phone.primary}
                </button>
                {contactInfo.phone.secondary && (
                  <button
                    onClick={() => makePhoneCall(contactInfo.phone.secondary!)}
                    className="block text-base sm:text-lg text-text hover:text-accent transition-colors"
                  >
                    {contactInfo.phone.secondary}
                  </button>
                )}
              </div>
              <div className="mt-4 sm:mt-5 md:mt-6 pt-4 sm:pt-5 md:pt-6 border-t border-light">
                <p className="text-text/60 text-xs sm:text-sm">Available 9AM - 6PM, Monday - Saturday</p>
              </div>
            </div>

            {/* Email */}
            <div
              ref={(el) => addToRefs(el, 1)}
              style={{ opacity: 0, transform: 'translateY(30px)' }}
              className="contact-card bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="size-12 sm:size-14 md:size-16 bg-accent/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <Mail className="size-6 sm:size-7 md:size-8 text-accent" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-3 sm:mb-4">Email</h3>
              <button
                onClick={sendEmail}
                className="text-base sm:text-lg text-text hover:text-accent transition-colors break-all"
              >
                {contactInfo.email}
              </button>
              <div className="mt-4 sm:mt-5 md:mt-6 pt-4 sm:pt-5 md:pt-6 border-t border-light">
                <p className="text-text/60 text-xs sm:text-sm">Response within 2 business hours</p>
              </div>
            </div>

            {/* Address */}
            <div
              ref={(el) => addToRefs(el, 2)}
              style={{ opacity: 0, transform: 'translateY(30px)' }}
              className="contact-card bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 shadow-lg hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="size-12 sm:size-14 md:size-16 bg-accent/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-4 sm:mb-5 md:mb-6">
                <MapPin className="size-6 sm:size-7 md:size-8 text-accent" />
              </div>
              <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-3 sm:mb-4">Office</h3>
              <p className="text-base sm:text-lg text-text">
                {contactInfo.address}
              </p>
              <div className="mt-4 sm:mt-5 md:mt-6 pt-4 sm:pt-5 md:pt-6 border-t border-light">
                <p className="text-text/60 text-xs sm:text-sm">{contactInfo.workingHours}</p>
              </div>
            </div>
          </div>

          {/* Social Media */}
          <div className="text-center">
            <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-4 sm:mb-6">Connect With Us</h3>
            <div className="flex justify-center gap-4 sm:gap-6">
              <a
                href={contactInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="size-11 sm:size-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-accent transition-colors duration-300 min-w-[44px] min-h-[44px]"
                aria-label="Instagram"
              >
                <Instagram className="size-5 sm:size-6" />
              </a>
              <a
                href={contactInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="size-11 sm:size-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-accent transition-colors duration-300 min-w-[44px] min-h-[44px]"
                aria-label="Facebook"
              >
                <Facebook className="size-5 sm:size-6" />
              </a>
              <a
                href={contactInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="size-11 sm:size-12 bg-primary text-white rounded-full flex items-center justify-center hover:bg-accent transition-colors duration-300 min-w-[44px] min-h-[44px]"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-5 sm:size-6" />
              </a>
            </div>
            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-text/60">
              Follow us for property updates, market insights, and more
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}