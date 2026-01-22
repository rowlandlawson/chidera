'use client'

import { useState } from 'react'
import { contactInfo } from '@/lib/data'
import { DollarSign, ArrowRight } from 'lucide-react'

export default function FreeValuationSection() {
  const [formData, setFormData] = useState({
    propertyType: 'residential',
    location: '',
    email: '',
    phone: '',
  })

  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const message = encodeURIComponent(
      `Hi Chidera, I'd like a free property valuation. Property Type: ${formData.propertyType}, Location: ${formData.location}, Contact: ${formData.email} / ${formData.phone}`
    )
    window.open(`https://wa.me/${contactInfo.whatsapp.number}?text=${message}`, '_blank')
    setSubmitted(true)
    setTimeout(() => {
      setFormData({ propertyType: 'residential', location: '', email: '', phone: '' })
      setSubmitted(false)
    }, 2000)
  }

  return (
    <section id="free-valuation" className="py-12 sm:py-16 md:py-20 bg-gradient-to-r from-primary to-primary/80 text-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-8 h-8 text-accent flex-shrink-0" />
                <h2 className="text-3xl md:text-4xl font-serif font-bold">
                  Free Property <span className="text-accent">Valuation</span>
                </h2>
              </div>
              <p className="text-lg text-white/90 mb-6">
                Wondering what your property is worth? I provide professional, accurate valuations at no cost to help you understand your property's true market value.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span>Professional market analysis</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span>Comparative property study</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span>Personalized investment recommendations</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full flex-shrink-0"></div>
                  <span>No obligation or hidden fees</span>
                </li>
              </ul>
            </div>

            {/* Form */}
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 md:p-8 border border-white/20 hover:border-white/40 transition-colors">
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Property Type</label>
                  <select
                    value={formData.propertyType}
                    onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                    className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2.5 text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="land">Land</option>
                    <option value="mixed-use">Mixed Use</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Location</label>
                  <input
                    type="text"
                    placeholder="e.g., Banana Island, Lagos"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2.5 text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2.5 text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold mb-2">Phone</label>
                  <input
                    type="tel"
                    placeholder="+234 123 456 7890"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-white/20 border border-white/30 rounded-lg px-4 py-2.5 text-white placeholder-white/60 focus:outline-none focus:border-accent transition-colors"
                    required
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitted}
                  className={`w-full bg-accent text-primary py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 group ${
                    submitted
                      ? 'opacity-50 cursor-default'
                      : 'hover:bg-accent/90 active:scale-95'
                  }`}
                >
                  {submitted ? (
                    <>✓ Request Sent</>
                  ) : (
                    <>
                      Get Free Valuation
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
                <p className="text-xs text-white/60 text-center">
                  We'll contact you within 24 hours with your valuation report.
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
