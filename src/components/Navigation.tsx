'use client'

import { useState, useEffect, useRef } from 'react'
import { Menu, X, Phone, MessageCircle, Home, User, Briefcase, Building, Star, Image, Mail, FileText, MapPin } from 'lucide-react'
import Link from 'next/link'
import { useRouter, usePathname } from 'next/navigation'

const MEGA_MENU_ITEMS = [
  {
    label: 'Explore',
    items: [
      { label: 'Home', href: '#home', icon: Home, description: 'Back to homepage' },
      { label: 'About Me', href: '/about', icon: User, description: 'Learn about Chidera' },
      { label: 'Services', href: '#services', icon: Briefcase, description: 'What we offer' },
    ]
  },
  {
    label: 'Properties',
    items: [
      { label: 'Portfolio', href: '/portfolio', icon: Building, description: 'View all properties' },
      { label: 'Featured Properties', href: '#properties', icon: Building, description: 'Premium listings' },
      { label: 'Gallery', href: '#gallery', icon: Image, description: 'Property photos' },
      { label: 'Free Valuation', href: '#free-valuation', icon: FileText, description: 'Get your property valued' },
    ]
  },
  {
    label: 'Connect',
    items: [
      { label: 'Testimonials', href: '#testimonials', icon: Star, description: 'Client reviews' },
      { label: 'Contact', href: '#contact', icon: Mail, description: 'Get in touch' },
    ]
  }
]

export default function Navigation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const pathname = usePathname() // Get current route

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isMenuOpen])

  const handleNavigation = (href: string) => {
    const isAnchorLink = href.startsWith('#')
    const isHomePage = pathname === '/'

    if (isAnchorLink) {
      // If it's an anchor link
      const sectionId = href.replace('#', '')

      if (isHomePage) {
        // If we're already on home page, just scroll to section
        const element = document.getElementById(sectionId)
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' })
        }
      } else {
        // If we're NOT on home page, navigate to home page first
        // Then we need to wait for the page to load and scroll to section
        router.push(`/#${sectionId}`)
      }
    } else {
      // If it's a regular page link (like /about)
      router.push(href)
    }

    setIsMenuOpen(false)
  }

  // Scroll to section after page loads (for direct anchor links)
  useEffect(() => {
    if (pathname === '/') {
      const hash = window.location.hash
      if (hash) {
        const sectionId = hash.replace('#', '')
        const element = document.getElementById(sectionId)
        if (element) {
          // Small delay to ensure page is fully loaded
          setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' })
          }, 100)
        }
      }
    }
  }, [pathname])

  const openWhatsApp = () => {
    const message = encodeURIComponent("Hi Chidera, I'd like to schedule a property consultation.")
    window.open(`https://wa.me/+2348163641652?text=${message}`, '_blank')
  }

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg backdrop-blur-lg' : 'bg-transparent backdrop-blur-sm'}`}>
        <div className="w-full max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-14 sm:h-16 md:h-20">
            {/* Logo - Left Side */}
            <Link href="/" className="flex items-center gap-2 min-w-0 flex-shrink">
              <div className={`size-8 sm:size-9 md:size-10 rounded-full flex items-center justify-center flex-shrink-0 ${scrolled ? 'bg-primary' : 'bg-white/20 backdrop-blur-sm'}`}>
                <span className="text-white font-serif font-bold text-xs sm:text-sm">CE</span>
              </div>
              <div className="hidden sm:block min-w-0">
                <h1 className={`text-base md:text-lg font-serif font-bold truncate ${scrolled ? 'text-primary' : 'text-white'}`}>Chidera Estates</h1>
                <p className={`text-[10px] ${scrolled ? 'text-text/60' : 'text-white/70'}`}>Real Estate</p>
              </div>
            </Link>

            {/* Right Side - CTA and Menu */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {/* CTA Button - Hidden on mobile */}
              <button
                onClick={openWhatsApp}
                className={`hidden sm:flex px-3 md:px-4 py-2 rounded-full transition-colors font-semibold items-center gap-1.5 text-sm ${scrolled
                  ? 'bg-primary text-white hover:bg-primary/90'
                  : 'bg-white/20 backdrop-blur-sm text-white hover:bg-white/30'
                  }`}
              >
                <MessageCircle className="size-4" />
                <span>Consult</span>
              </button>

              {/* Hamburger Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className={`size-10 sm:size-11 flex items-center justify-center rounded-lg transition-colors ${scrolled
                  ? 'text-primary hover:bg-primary/5'
                  : 'text-white hover:bg-white/10'
                  }`}
                aria-label={isMenuOpen ? 'Close menu' : 'Open menu'}
              >
                {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Mega Menu Overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* Mega Menu Panel - Slides from Right */}
      <div
        ref={menuRef}
        className={`fixed top-0 right-0 h-full w-[85vw] max-w-[400px] bg-white z-50 transform transition-transform duration-300 ease-out shadow-2xl overflow-hidden ${isMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="h-full flex flex-col overflow-hidden">
          {/* Menu Header */}
          <div className="flex-shrink-0 bg-white border-b border-light p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="size-9 bg-primary rounded-full flex items-center justify-center">
                <span className="text-white font-serif font-bold text-sm">CE</span>
              </div>
              <div>
                <h2 className="font-serif font-bold text-primary text-sm">Menu</h2>
                <p className="text-xs text-text/60">Navigate</p>
              </div>
            </div>
            <button
              onClick={() => setIsMenuOpen(false)}
              className="text-text/60 hover:text-primary transition-colors size-10 flex items-center justify-center rounded-lg hover:bg-primary/5"
              aria-label="Close menu"
            >
              <X size={22} />
            </button>
          </div>

          {/* Menu Content - Scrollable */}
          <div className="flex-1 overflow-y-auto p-4">
            {MEGA_MENU_ITEMS.map((category) => (
              <div key={category.label} className="mb-5">
                <h3 className="text-[10px] font-bold text-text/50 uppercase tracking-wider mb-2">
                  {category.label}
                </h3>
                <div className="space-y-1">
                  {category.items.map((item) => {
                    const Icon = item.icon
                    return (
                      <button
                        key={item.label}
                        onClick={() => handleNavigation(item.href)}
                        className="flex items-center gap-3 w-full text-left p-2.5 rounded-xl hover:bg-primary/5 transition-colors group"
                      >
                        <div className="size-9 sm:size-10 bg-accent/10 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                          <Icon className="size-4 sm:size-5 text-accent" />
                        </div>
                        <div className="min-w-0">
                          <div className="font-semibold text-text group-hover:text-primary transition-colors text-sm">
                            {item.label}
                          </div>
                          <div className="text-xs text-text/50 truncate">
                            {item.description}
                          </div>
                        </div>
                      </button>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Menu Footer */}
          <div className="flex-shrink-0 bg-white border-t border-light p-4 space-y-3">
            <button
              onClick={openWhatsApp}
              className="w-full bg-primary text-white px-4 py-3 rounded-xl hover:bg-primary/90 transition-colors font-semibold flex items-center justify-center gap-2 text-sm"
            >
              <MessageCircle className="size-4" />
              Book Consultation
            </button>

            <div className="flex items-center justify-between text-xs">
              <div className="flex items-center gap-1.5 text-text/60">
                <MapPin className="size-3.5" />
                <span>Lagos & Abuja</span>
              </div>
              <button
                onClick={() => window.open('tel:+2348163641652', '_blank')}
                className="flex items-center gap-1.5 text-primary hover:text-accent transition-colors font-medium"
              >
                <Phone className="size-3.5" />
                <span>Call Us</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
