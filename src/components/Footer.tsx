'use client'

import { Instagram, Facebook, Linkedin, ArrowUp, Phone, Mail, MapPin } from 'lucide-react'
import { contactInfo } from '@/lib/data'

const NAV_ITEMS = [
  { section: 'home', label: 'Home' },
  { section: 'about', label: 'About' },
  { section: 'services', label: 'Services' },
  { section: 'properties', label: 'Properties' },
  { section: 'testimonials', label: 'Testimonials' },
  { section: 'gallery', label: 'Gallery' },
  { section: 'contact', label: 'Contact' },
]

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-10 md:py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 mb-8 sm:mb-10 md:mb-12">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-5 md:mb-6">
              <div className="size-10 sm:size-12 bg-white rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-serif font-bold text-lg sm:text-xl">CE</span>
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-serif font-bold">Chidera Estates</h2>
                <p className="text-sm sm:text-base text-white/70">Premium Real Estate</p>
              </div>
            </div>
            <p className="text-sm sm:text-base text-white/80 mb-4 sm:mb-5 md:mb-6">
              Delivering exceptional real estate services with integrity, expertise,
              and personalized attention since 2016.
            </p>
            <div className="flex gap-3 sm:gap-4">
              <a
                href={contactInfo.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 sm:size-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors min-w-[44px] min-h-[44px]"
                aria-label="Instagram"
              >
                <Instagram className="size-4 sm:size-5" />
              </a>
              <a
                href={contactInfo.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 sm:size-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors min-w-[44px] min-h-[44px]"
                aria-label="Facebook"
              >
                <Facebook className="size-4 sm:size-5" />
              </a>
              <a
                href={contactInfo.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="size-9 sm:size-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors min-w-[44px] min-h-[44px]"
                aria-label="LinkedIn"
              >
                <Linkedin className="size-4 sm:size-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xl font-serif font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {NAV_ITEMS.map((item) => (
                <li key={item.section}>
                  <button
                    onClick={() => scrollToSection(item.section)}
                    className="text-white/70 hover:text-accent transition-colors text-left"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Services */}
          <div>
            <h3 className="text-lg sm:text-xl font-serif font-bold mb-4 sm:mb-5 md:mb-6">Services</h3>
            <ul className="space-y-2 sm:space-y-3">
              <li>
                <button className="text-sm sm:text-base text-white/70 hover:text-accent transition-colors text-left">
                  Property Sales
                </button>
              </li>
              <li>
                <button className="text-sm sm:text-base text-white/70 hover:text-accent transition-colors text-left">
                  Land Acquisition
                </button>
              </li>
              <li>
                <button className="text-sm sm:text-base text-white/70 hover:text-accent transition-colors text-left">
                  Real Estate Consultation
                </button>
              </li>
              <li>
                <button className="text-sm sm:text-base text-white/70 hover:text-accent transition-colors text-left">
                  Legal Support
                </button>
              </li>
              <li>
                <button className="text-sm sm:text-base text-white/70 hover:text-accent transition-colors text-left">
                  Property Management
                </button>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact Info */}
          <div>
            <h3 className="text-lg sm:text-xl font-serif font-bold mb-4 sm:mb-5 md:mb-6">Contact Info</h3>
            <ul className="space-y-3 sm:space-y-4">
              <li className="flex items-start gap-2 sm:gap-3">
                <Phone className="size-4 sm:size-5 text-accent mt-1 flex-shrink-0" />
                <div>
                  <div className="font-medium text-sm sm:text-base">{contactInfo.phone.primary}</div>
                  {contactInfo.phone.secondary && (
                    <div className="text-sm sm:text-base text-white/70">{contactInfo.phone.secondary}</div>
                  )}
                </div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <Mail className="size-4 sm:size-5 text-accent mt-1 flex-shrink-0" />
                <div className="text-sm sm:text-base text-white/70 break-all">{contactInfo.email}</div>
              </li>
              <li className="flex items-start gap-2 sm:gap-3">
                <MapPin className="size-4 sm:size-5 text-accent mt-1 flex-shrink-0" />
                <div className="text-sm sm:text-base text-white/70">{contactInfo.address}</div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-6 sm:pt-8 border-t border-white/20">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 md:gap-0">
            <div className="text-white/60 text-xs sm:text-sm text-center md:text-left">
              © {new Date().getFullYear()} Chidera Estates. All rights reserved.
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs sm:text-sm">
              <button className="text-white/60 hover:text-accent transition-colors">
                Privacy Policy
              </button>
              <button className="text-white/60 hover:text-accent transition-colors">
                Terms of Service
              </button>
              <button className="text-white/60 hover:text-accent transition-colors">
                Cookie Policy
              </button>
            </div>

            <button
              onClick={scrollToTop}
              className="size-11 sm:size-12 bg-accent rounded-full flex items-center justify-center hover:bg-accent/90 transition-colors min-w-[44px] min-h-[44px]"
              aria-label="Back to top"
            >
              <ArrowUp className="size-5 sm:size-6" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
