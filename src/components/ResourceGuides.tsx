'use client'
import { useState } from 'react'
import { Download, FileText, CheckCircle } from 'lucide-react'

interface Guide {
  id: string
  title: string
  description: string
  icon: string
  pages: string
}

const guides: Guide[] = [
  {
    id: 'buyer-guide',
    title: 'Complete Buyer\'s Guide',
    description: 'Everything you need to know before purchasing your first property - from budgeting to closing.',
    icon: '📘',
    pages: '32 pages'
  },
  {
    id: 'investment-guide',
    title: 'Real Estate Investment Guide',
    description: 'Learn investment strategies, ROI calculations, and how to identify profitable properties.',
    icon: '📊',
    pages: '28 pages'
  },
  {
    id: 'legal-checklist',
    title: 'Legal Due Diligence Checklist',
    description: 'A comprehensive checklist to ensure all legal documents and requirements are met.',
    icon: '✅',
    pages: '16 pages'
  },
  {
    id: 'negotiation-tips',
    title: 'Property Negotiation Tactics',
    description: 'Proven strategies to negotiate the best price and terms for your property purchase.',
    icon: '🤝',
    pages: '20 pages'
  }
]

export default function ResourceGuides() {
  const [downloadedGuides, setDownloadedGuides] = useState<Set<string>>(new Set())

  const handleDownload = (guideId: string) => {
    setDownloadedGuides(prev => new Set(prev).add(guideId))

    setTimeout(() => {
      alert(`Guide downloaded! Check your downloads folder.`)
      setDownloadedGuides(prev => {
        const newSet = new Set(prev)
        newSet.delete(guideId)
        return newSet
      })
    }, 1000)
  }

  return (
    <section className="py-12 sm:py-16 md:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-3 sm:mb-4">
            Free <span className="text-accent">Resources & Guides</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text/70 max-w-3xl mx-auto px-4">
            Download my expert guides to make informed decisions about your real estate journey
          </p>
        </div>

        {/* Guides Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6 md:gap-8 max-w-4xl mx-auto mb-8 sm:mb-12">
          {guides.map((guide) => (
            <div
              key={guide.id}
              className="bg-white rounded-xl sm:rounded-2xl p-5 sm:p-6 md:p-8 border-2 border-light hover:border-accent transition-colors group"
            >
              {/* Icon */}
              <div className="text-3xl sm:text-4xl mb-3 sm:mb-4 group-hover:scale-110 transition-transform">
                {guide.icon}
              </div>

              {/* Content */}
              <h3 className="text-lg sm:text-xl font-bold text-primary mb-2">{guide.title}</h3>
              <p className="text-text/70 text-sm sm:text-base mb-4">{guide.description}</p>

              {/* Metadata */}
              <div className="flex items-center justify-between mb-4 sm:mb-6 pb-4 sm:pb-6 border-b border-light">
                <span className="text-xs sm:text-sm text-text/60 font-semibold">
                  <FileText className="size-3 sm:size-4 inline mr-1" />
                  {guide.pages}
                </span>
                <span className="text-xs sm:text-sm text-accent font-semibold">PDF Format</span>
              </div>

              {/* Download Button */}
              <button
                onClick={() => handleDownload(guide.id)}
                disabled={downloadedGuides.has(guide.id)}
                className={`w-full py-3 sm:py-4 rounded-lg font-bold transition-colors flex items-center justify-center gap-2 min-h-[48px] ${downloadedGuides.has(guide.id)
                    ? 'bg-primary/20 text-primary'
                    : 'bg-primary text-white hover:bg-primary/90'
                  }`}
              >
                {downloadedGuides.has(guide.id) ? (
                  <>
                    <CheckCircle className="size-5" />
                    Downloaded!
                  </>
                ) : (
                  <>
                    <Download className="size-5" />
                    Download Guide
                  </>
                )}
              </button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="bg-gradient-to-r from-primary to-primary/80 text-white rounded-xl sm:rounded-2xl p-6 sm:p-8 text-center max-w-3xl mx-auto">
          <h3 className="text-xl sm:text-2xl font-bold mb-2 sm:mb-3">Want Personalized Guidance?</h3>
          <p className="mb-4 sm:mb-6 text-white/90 text-sm sm:text-base px-4">
            Download these guides and then let's discuss your specific situation. I'm here to answer all your questions.
          </p>
          <a
            href="https://wa.me/2341234567890?text=Hi%20Chidera%2C%20I%27ve%20downloaded%20your%20guides%20and%20have%20some%20questions."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-accent text-primary px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-accent/90 transition-colors min-h-[48px]"
          >
            Chat Now on WhatsApp
          </a>
        </div>
      </div>
    </section>
  )
}
