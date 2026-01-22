'use client'
import { useState, useEffect } from 'react'
import { X, ChevronLeft, ChevronRight, MapPin, DollarSign, Bed, Bath, MessageCircle, Calendar, FileText } from 'lucide-react'
import { contactInfo } from '@/lib/data'

interface PropertyModalProps {
  isOpen: boolean
  property: any
  onClose: () => void
}

export default function PropertyModal({ isOpen, property, onClose }: PropertyModalProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0)

  useEffect(() => {
    if (!isOpen) {
      setCurrentImageIndex(0)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'auto'
    }
    return () => {
      document.body.style.overflow = 'auto'
    }
  }, [isOpen])

  if (!isOpen || !property) return null

  const images = property.images && property.images.length > 0 ? property.images : [property.image]

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      `Hi Chidera, I'm interested in the "${property.title}" property in ${property.location}. Price: ${property.priceFormatted}. Can we discuss this further?`
    )
    window.open(`https://wa.me/${contactInfo.whatsapp.number}?text=${message}`, '_blank')
  }

  const handleScheduleViewing = () => {
    const message = encodeURIComponent(
      `Hi Chidera, I'd like to schedule a viewing for the "${property.title}" property in ${property.location}. When are you available?`
    )
    window.open(`https://wa.me/${contactInfo.whatsapp.number}?text=${message}`, '_blank')
  }

  return (
    <div className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4 transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
      <div className={`bg-white rounded-xl sm:rounded-2xl max-w-4xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto transition-all duration-300 shadow-2xl ${isOpen ? 'scale-100' : 'scale-95'}`}>
        {/* Close Button */}
        <button
          onClick={onClose}
          className="sticky top-0 right-0 z-10 float-right bg-white rounded-full p-2 m-2 sm:m-4 hover:bg-gray-100 transition-colors shadow-md min-w-[44px] min-h-[44px] flex items-center justify-center"
          aria-label="Close modal"
        >
          <X className="size-5 sm:size-6" />
        </button>

        {/* Image Carousel */}
        <div className="relative bg-gray-200 h-56 sm:h-72 md:h-96 overflow-hidden">
          <img
            src={images[currentImageIndex]}
            alt={property.title}
            className="w-full h-full object-cover"
          />
          {images.length > 1 && (
            <>
              <button
                onClick={prevImage}
                className="absolute left-2 sm:left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 transition-colors shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Previous image"
              >
                <ChevronLeft className="size-5 sm:size-6" />
              </button>
              <button
                onClick={nextImage}
                className="absolute right-2 sm:right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-1.5 sm:p-2 transition-colors shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                aria-label="Next image"
              >
                <ChevronRight className="size-5 sm:size-6" />
              </button>
              <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 sm:gap-2">
                {images.map((_: string, idx: number) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentImageIndex(idx)}
                    className={`size-2 sm:size-2.5 rounded-full transition-colors ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'
                      }`}
                    aria-label={`View image ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 md:p-8">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-primary mb-2">
            {property.title}
          </h2>

          {/* Location */}
          <div className="flex items-center gap-2 text-text/70 mb-4 sm:mb-6">
            <MapPin className="size-4 sm:size-5 text-accent flex-shrink-0" />
            <span className="text-sm sm:text-base">{property.location}</span>
          </div>

          {/* Price */}
          <div className="bg-accent/10 border-2 border-accent rounded-lg p-3 sm:p-4 mb-4 sm:mb-6">
            <p className="text-xs sm:text-sm text-text/60 mb-1">Property Price</p>
            <p className="text-2xl sm:text-3xl font-bold text-accent">{property.priceFormatted}</p>
          </div>

          {/* Key Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 mb-6 sm:mb-8">
            {property.bedrooms > 0 && (
              <div className="text-center p-3 sm:p-4 bg-background rounded-lg">
                <Bed className="size-5 sm:size-6 text-primary mx-auto mb-1 sm:mb-2" />
                <p className="text-lg sm:text-2xl font-bold text-primary">{property.bedrooms}</p>
                <p className="text-xs sm:text-sm text-text/60">Bedrooms</p>
              </div>
            )}
            {property.bathrooms > 0 && (
              <div className="text-center p-3 sm:p-4 bg-background rounded-lg">
                <Bath className="size-5 sm:size-6 text-primary mx-auto mb-1 sm:mb-2" />
                <p className="text-lg sm:text-2xl font-bold text-primary">{property.bathrooms}</p>
                <p className="text-xs sm:text-sm text-text/60">Bathrooms</p>
              </div>
            )}
            <div className="text-center p-3 sm:p-4 bg-background rounded-lg">
              <DollarSign className="size-5 sm:size-6 text-primary mx-auto mb-1 sm:mb-2" />
              <p className="text-base sm:text-lg font-bold text-primary">{property.sqft.toLocaleString()}</p>
              <p className="text-xs sm:text-sm text-text/60">Sq. Ft.</p>
            </div>
            <div className="text-center p-3 sm:p-4 bg-background rounded-lg">
              <FileText className="size-5 sm:size-6 text-primary mx-auto mb-1 sm:mb-2" />
              <p className="text-base sm:text-lg font-bold text-primary">{property.status}</p>
              <p className="text-xs sm:text-sm text-text/60">Status</p>
            </div>
          </div>

          {/* Description */}
          <div className="mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-primary mb-2 sm:mb-3">About This Property</h3>
            <p className="text-sm sm:text-base text-text/80 leading-relaxed mb-4 sm:mb-6">{property.description}</p>
          </div>

          {/* Amenities */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-bold text-primary mb-3 sm:mb-4">Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 sm:gap-3">
                {property.amenities.map((amenity: string, idx: number) => (
                  <div key={idx} className="flex items-center gap-2 p-2 sm:p-3 bg-background rounded-lg">
                    <div className="size-2 bg-accent rounded-full flex-shrink-0"></div>
                    <span className="text-text/80 text-xs sm:text-sm">{amenity}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Advantages */}
          <div className="mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-primary mb-3 sm:mb-4">Why This Property?</h3>
            <ul className="space-y-2 sm:space-y-3">
              {property.advantages?.map((advantage: string, idx: number) => (
                <li key={idx} className="flex items-start gap-2 sm:gap-3">
                  <div className="size-2 bg-accent rounded-full mt-1.5 sm:mt-2 flex-shrink-0"></div>
                  <span className="text-sm sm:text-base text-text/80">{advantage}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal Documents */}
          {property.legalDocuments && property.legalDocuments.length > 0 && (
            <div className="mb-6 sm:mb-8 bg-primary/5 border border-primary/20 rounded-lg p-3 sm:p-4">
              <div className="flex items-start gap-2 sm:gap-3 mb-2 sm:mb-3">
                <FileText className="size-4 sm:size-5 text-primary flex-shrink-0 mt-0.5 sm:mt-1" />
                <div>
                  <p className="font-bold text-primary text-sm sm:text-base mb-2">Legal Documents Included:</p>
                  <ul className="space-y-1">
                    {property.legalDocuments.map((doc: string, idx: number) => (
                      <li key={idx} className="text-xs sm:text-sm text-text/70 flex items-center gap-2">
                        <span className="text-accent">✓</span> {doc}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
            <button
              onClick={handleWhatsApp}
              className="flex-1 bg-primary text-white py-3 sm:py-4 rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 group min-h-[48px] text-sm sm:text-base"
            >
              <MessageCircle className="size-5" />
              Buy Now - Chat on WhatsApp
            </button>
            <button
              onClick={handleScheduleViewing}
              className="flex-1 border-2 border-primary text-primary py-3 sm:py-4 rounded-lg font-bold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2 group min-h-[48px] text-sm sm:text-base"
            >
              <Calendar className="size-5" />
              Schedule Viewing
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
