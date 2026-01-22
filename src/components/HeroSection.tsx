'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ChevronDown, MessageCircle, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function HeroSection() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const ctx = gsap.context(() => {
      // 1. Background Parallax Effect
      gsap.to(".hero-bg-img", {
        yPercent: 30,
        scale: 1.1,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
          invalidateOnRefresh: true
        }
      })

      // 2. Frame Reveal Sequence (Timeline)
      const tl = gsap.timeline()

      // 2.1 Main Border Animation
      tl.from(".hero-main-border", {
        scale: 0.92,
        opacity: 0,
        duration: 1.8,
        ease: "power3.out"
      })

        // 2.2 Gold Corner Decorations
        .from(".corner-tl", { x: 40, y: 40, opacity: 0, duration: 1.2, ease: "power2.out" }, "-=1.5")
        .from(".corner-tr", { x: -40, y: 40, opacity: 0, duration: 1.2, ease: "power2.out" }, "-=1.1")
        .from(".corner-bl", { x: 40, y: -40, opacity: 0, duration: 1.2, ease: "power2.out" }, "-=1.1")
        .from(".corner-br", { x: -40, y: -40, opacity: 0, duration: 1.2, ease: "power2.out" }, "-=1.1")

        // 3. Text Content Animations

        // 3.1 "Chidera" Main Title
        .fromTo(".hero-text-main",
          {
            y: 120,
            opacity: 0,
            filter: "blur(25px)",
            scale: 1.2,
            rotationX: 15
          },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            scale: 1,
            rotationX: 0,
            duration: 1.8,
            ease: "power3.out",
            delay: 0.2
          },
          "-=1.0"
        )

        // 3.2 "Estates." Subtitle
        .fromTo(".hero-text-estates",
          {
            x: -80,
            opacity: 0,
            filter: "blur(15px)",
          },
          {
            x: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 1.6,
            ease: "power2.out"
          },
          "-=1.3"
        )

        // 3.3 Paragraph Text
        .fromTo(".hero-text-paragraph",
          {
            y: 50,
            opacity: 0,
            filter: "blur(10px)",
            clipPath: "inset(0 100% 0 0)"
          },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            clipPath: "inset(0 0% 0 0)",
            duration: 1.4,
            ease: "power2.out"
          },
          "-=1.0"
        )

        // 3.4 Call-to-Action Buttons
        .fromTo(".hero-text-buttons",
          {
            y: 30,
            opacity: 0,
          },
          {
            y: 0,
            opacity: 1,
            duration: 1.2,
            stagger: 0.1,
            ease: "power2.out"
          },
          "-=0.8"
        )

        // 3.5 Scroll Indicator
        .fromTo(".scroll-indicator",
          {
            opacity: 0,
            y: 20
          },
          {
            opacity: 0.5,
            y: 0,
            duration: 1,
            ease: "power2.out"
          },
          "-=0.5"
        )

      // 4. Scroll-Driven Exit Animations

      // 4.1 Title Exit Animation
      gsap.to([".hero-text-main", ".hero-text-estates"], {
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "50% top",
          scrub: 1,
          invalidateOnRefresh: true,
          toggleActions: "play reverse play reverse"
        },
        y: -150,
        opacity: 0,
        filter: "blur(15px)",
        stagger: 0.1,
        ease: "power1.inOut"
      })

      // 4.2 Paragraph & Buttons Exit
      gsap.to([".hero-text-paragraph", ".hero-text-buttons"], {
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "50% top",
          scrub: 1,
          invalidateOnRefresh: true,
          toggleActions: "play reverse play reverse"
        },
        y: -80,
        opacity: 0,
        filter: "blur(10px)",
        stagger: 0.05,
        ease: "power1.inOut"
      })

      // 5. Stats Section Reveal
      gsap.fromTo(".stat-item",
        { y: 50, opacity: 0 },
        {
          scrollTrigger: {
            trigger: ".stats-section",
            start: "top 85%",
            toggleActions: "play none none reverse"
          },
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          ease: "power2.out"
        }
      )

      // ScrollTrigger Refresh after initial layout
      setTimeout(() => {
        ScrollTrigger.refresh()
      }, 300)

    }, containerRef)

    return () => ctx.revert()
  }, [])

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hello Chidera, I saw your website and I'm interested in discussing a property. Could we schedule a call?")
    const url = `https://wa.me/2348163641652?text=${message}`
    window.open(url, '_blank')
  }

  const scrollToProperties = () => {
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      ref={containerRef}
      className="hero-section relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image with Parallax */}
      <div className="hero-bg-img absolute inset-0 z-0 bg-primary">
        <img
          src="/images/chidera.jpg"
          alt="Chidera"
          className="absolute inset-0 w-full h-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-primary/20 via-primary/30 to-primary/40" />
      </div>

      {/* Decorative Frame */}
      <div className="hero-main-border absolute inset-4 sm:inset-8 md:inset-12 border border-white/20 rounded-lg pointer-events-none z-10" />

      {/* Gold Corner Decorations */}
      <div className="corner-tl absolute top-4 left-4 sm:top-8 sm:left-8 md:top-12 md:left-12 w-8 h-8 sm:w-12 sm:h-12 border-t-2 border-l-2 border-accent z-20" />
      <div className="corner-tr absolute top-4 right-4 sm:top-8 sm:right-8 md:top-12 md:right-12 w-8 h-8 sm:w-12 sm:h-12 border-t-2 border-r-2 border-accent z-20" />
      <div className="corner-bl absolute bottom-4 left-4 sm:bottom-8 sm:left-8 md:bottom-12 md:left-12 w-8 h-8 sm:w-12 sm:h-12 border-b-2 border-l-2 border-accent z-20" />
      <div className="corner-br absolute bottom-4 right-4 sm:bottom-8 sm:right-8 md:bottom-12 md:right-12 w-8 h-8 sm:w-12 sm:h-12 border-b-2 border-r-2 border-accent z-20" />

      {/* Main Content */}
      <div className="relative z-30 text-center px-4 sm:px-6 max-w-4xl mx-auto" style={{ perspective: '1000px' }}>
        {/* Main Title */}
        <h1 className="hero-text-main text-5xl sm:text-6xl md:text-4xl lg:text-8xl font-serif font-bold text-white mb-2 sm:mb-4" style={{ transformStyle: 'preserve-3d' }}>
          Chidera
        </h1>

        {/* Subtitle */}
        <h2 className="hero-text-estates text-3xl sm:text-4xl md:text-4xl lg:text-6xl font-serif font-bold text-accent mb-6 sm:mb-8">
          Estates.
        </h2>

        {/* Paragraph */}
        <p className="hero-text-paragraph text-base sm:text-lg md:text-xl text-white/90 max-w-2xl mx-auto mb-8 sm:mb-10 leading-relaxed md:ml-auto">
          Premium real estate services in Lagos & Abuja. We specialize in luxury properties,
          investment opportunities, and personalized consulting for discerning clients.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={openWhatsApp}
            className="hero-text-buttons bg-accent text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-accent/90 transition-colors flex items-center justify-center gap-2 group"
          >
            <MessageCircle className="size-5" />
            <span>WhatsApp Consultation</span>
            <ChevronRight className="size-5 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            onClick={scrollToProperties}
            className="hero-text-buttons bg-transparent border-2 border-white/30 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full text-base sm:text-lg font-semibold hover:bg-white/10 transition-colors"
          >
            View Properties
          </button>
        </div>
      </div>
    </section>
  )
}