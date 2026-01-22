'use client'
import { caseStudies } from '@/lib/data'
import { TrendingUp } from 'lucide-react'

export default function CaseStudies() {
  return (
    <section className="py-12 sm:py-16 md:py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <div className="text-center mb-8 sm:mb-12 md:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-3 sm:mb-4">
            Success <span className="text-accent">Stories</span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-text/70 max-w-3xl mx-auto px-4">
            Real experiences from my clients who found their dream homes and made successful investments
          </p>
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 md:gap-12">
          {caseStudies.map((study, index) => (
            <div key={index} className="bg-background rounded-xl sm:rounded-2xl overflow-hidden hover:shadow-lg transition-shadow duration-300">
              {/* Image */}
              <div className="relative h-48 sm:h-56 md:h-64 lg:h-72 overflow-hidden bg-gray-200">
                <img
                  src={study.image}
                  alt={study.clientName}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-5 sm:p-6 md:p-8">
                {/* Rating */}
                <div className="flex gap-1 mb-3 sm:mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-accent text-base sm:text-lg">★</span>
                  ))}
                </div>

                {/* Quote */}
                <p className="text-sm sm:text-base text-text/80 italic mb-4 sm:mb-6 leading-relaxed">
                  "{study.quote}"
                </p>

                {/* Client Info */}
                <div className="border-t border-light pt-4 sm:pt-6">
                  <h3 className="font-bold text-primary text-base sm:text-lg mb-1">{study.clientName}</h3>
                  <p className="text-xs sm:text-sm text-text/60 mb-3">{study.clientTitle}</p>

                  {/* Results */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
                    {study.results.map((result, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <TrendingUp className="size-3.5 sm:size-4 text-accent flex-shrink-0" />
                        <span className="text-xs sm:text-sm text-text/70">{result}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Property Details */}
                <div className="mt-4 sm:mt-6 pt-4 sm:pt-6 border-t border-light bg-primary/5 rounded-lg p-3 sm:p-4">
                  <p className="text-xs text-text/60 uppercase font-semibold mb-1 sm:mb-2">Property Acquired</p>
                  <p className="font-bold text-primary text-sm sm:text-base">{study.property}</p>
                  <p className="text-xs sm:text-sm text-text/70 mt-1">{study.location}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mt-8 sm:mt-12 text-center">
          <p className="text-base sm:text-lg text-text/70 mb-4 sm:mb-6 px-4">
            Ready to create your own success story?
          </p>
          <a
            href="https://wa.me/2341234567890?text=Hi%20Chidera%2C%20I'd%20like%20to%20discuss%20my%20real%20estate%20goals."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block bg-primary text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-bold hover:bg-primary/90 transition-colors min-h-[48px]"
          >
            Start Your Journey Today
          </a>
        </div>
      </div>
    </section>
  )
}
