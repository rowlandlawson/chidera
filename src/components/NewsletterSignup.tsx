'use client'
import { useState } from 'react'
import { Mail, Bell, CheckCircle } from 'lucide-react'

export default function NewsletterSignup() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      console.log('Newsletter signup:', email)
      setSubmitted(true)
      setTimeout(() => {
        setEmail('')
        setSubmitted(false)
      }, 3000)
    }
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-accent/10">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-2xl mx-auto">
          {/* Header */}
          <div className="text-center mb-6 sm:mb-8">
            <div className="flex justify-center mb-3 sm:mb-4">
              <Bell className="size-7 sm:size-8 text-accent" />
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary mb-2 sm:mb-3">
              Property Alerts & Market Insights
            </h2>
            <p className="text-sm sm:text-base text-text/70 px-4">
              Get notified when new premium properties match your criteria. Plus, exclusive market insights and investment tips delivered to your inbox.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 size-5 text-text/40 pointer-events-none" />
              <input
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-12 pr-4 py-3 sm:py-4 rounded-lg border-2 border-transparent bg-white focus:outline-none focus:border-primary transition-colors text-base min-h-[48px]"
                required
              />
            </div>
            <button
              type="submit"
              className="bg-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors whitespace-nowrap min-h-[48px]"
            >
              Subscribe
            </button>
          </form>

          {/* Success Message */}
          {submitted && (
            <div className="mt-4 flex items-center justify-center gap-2 text-primary font-semibold text-sm sm:text-base">
              <CheckCircle className="size-5" />
              Thanks! Check your email to confirm subscription.
            </div>
          )}

          {/* Trust Indicators */}
          <div className="mt-6 sm:mt-8 pt-6 sm:pt-8 border-t border-accent/20">
            <p className="text-xs sm:text-sm text-text/60 text-center mb-3 sm:mb-4">
              Join 500+ property seekers receiving exclusive deals
            </p>
            <div className="flex justify-center gap-3 sm:gap-4 flex-wrap text-xs sm:text-sm text-text/60">
              <span>✓ No spam</span>
              <span>✓ Unsubscribe anytime</span>
              <span>✓ Premium properties only</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
