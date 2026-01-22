'use client'
import { useState, useEffect } from 'react'
import { X, MessageCircle } from 'lucide-react'
import { contactInfo } from '@/lib/data'

export default function ExitIntentPopup() {
  const [isVisible, setIsVisible] = useState(false)
  const [isDismissed, setIsDismissed] = useState(false)

  useEffect(() => {
    const dismissed = localStorage.getItem('exitIntentDismissed')
    if (dismissed) {
      setIsDismissed(true)
      return
    }

    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !isDismissed) {
        setIsVisible(true)
      }
    }

    document.addEventListener('mouseleave', handleMouseLeave)
    return () => document.removeEventListener('mouseleave', handleMouseLeave)
  }, [isDismissed])

  const handleClose = () => {
    setIsVisible(false)
    localStorage.setItem('exitIntentDismissed', 'true')
    setIsDismissed(true)
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      'Hi Chidera, before I leave I wanted to ask about available properties in my budget. Can you help?'
    )
    window.open(`https://wa.me/${contactInfo.whatsapp.number}?text=${message}`, '_blank')
    handleClose()
  }

  if (!isVisible || isDismissed) return null

  return (
    <div className={`fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`bg-white rounded-xl sm:rounded-2xl max-w-md w-full p-5 sm:p-6 md:p-8 transition-transform duration-300 relative ${isVisible ? 'scale-100' : 'scale-95'}`}>
        {/* Close Button */}
        <button
          onClick={handleClose}
          className="absolute top-3 right-3 sm:top-4 sm:right-4 text-text/40 hover:text-text/70 transition-colors min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Close popup"
        >
          <X className="size-5 sm:size-6" />
        </button>

        {/* Content */}
        <div className="text-center">
          <MessageCircle className="size-10 sm:size-12 text-accent mx-auto mb-3 sm:mb-4" />
          <h3 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-2 sm:mb-3">
            Before You Go...
          </h3>
          <p className="text-sm sm:text-base text-text/70 mb-4 sm:mb-6">
            Let me help you find the perfect property. I'm available on WhatsApp for quick consultations and exclusive property recommendations.
          </p>

          {/* Benefits */}
          <div className="bg-accent/10 rounded-lg p-3 sm:p-4 mb-4 sm:mb-6 text-sm text-text/70">
            <p className="font-semibold text-primary mb-2 sm:mb-3">What I offer:</p>
            <ul className="space-y-1.5 sm:space-y-2 text-left text-xs sm:text-sm">
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> Free property consultation
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> Exclusive off-market properties
              </li>
              <li className="flex items-center gap-2">
                <span className="text-accent">✓</span> Fast response (within 2 hours)
              </li>
            </ul>
          </div>

          {/* CTA */}
          <button
            onClick={handleWhatsApp}
            className="w-full bg-primary text-white py-3 sm:py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 mb-2 sm:mb-3 min-h-[48px]"
          >
            <MessageCircle className="size-5" />
            Chat on WhatsApp
          </button>

          <button
            onClick={handleClose}
            className="w-full text-primary py-2 sm:py-3 font-semibold hover:text-primary/70 transition-colors min-h-[44px]"
          >
            No thanks, let me browse
          </button>
        </div>
      </div>
    </div>
  )
}
