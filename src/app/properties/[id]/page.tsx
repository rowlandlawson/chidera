'use client'

import { useState } from 'react'
import { notFound, useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { properties, contactInfo } from '@/lib/data'
import {
    MapPin, Bed, Bath, Square, ArrowLeft, ChevronLeft, ChevronRight,
    MessageCircle, Calendar, FileText, Home, CheckCircle, Building
} from 'lucide-react'
import { motion } from 'framer-motion'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export default function PropertyPage() {
    const params = useParams()
    const propertyId = params.id as string
    const [currentImageIndex, setCurrentImageIndex] = useState(0)

    const property = properties.find(p => p.id === propertyId)

    if (!property) {
        notFound()
    }

    const images = property.images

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
        <>
            <Navigation />
            <main className="min-h-screen bg-background pt-14 sm:pt-16 md:pt-20">
                {/* Image Gallery Section */}
                <section className="relative bg-gray-900">
                    <div className="relative h-[50vh] sm:h-[60vh] md:h-[70vh] overflow-hidden">
                        <Image
                            src={images[currentImageIndex]}
                            alt={property.title}
                            fill
                            className="object-cover"
                            priority
                            sizes="100vw"
                        />

                        {/* Gradient Overlay */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />

                        {/* Navigation Arrows */}
                        {images.length > 1 && (
                            <>
                                <button
                                    onClick={prevImage}
                                    className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 sm:p-3 transition-colors shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft className="size-5 sm:size-6" />
                                </button>
                                <button
                                    onClick={nextImage}
                                    className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white rounded-full p-2 sm:p-3 transition-colors shadow-lg min-w-[44px] min-h-[44px] flex items-center justify-center"
                                    aria-label="Next image"
                                >
                                    <ChevronRight className="size-5 sm:size-6" />
                                </button>
                            </>
                        )}

                        {/* Image Indicators */}
                        {images.length > 1 && (
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
                                {images.map((_, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => setCurrentImageIndex(idx)}
                                        className={`size-2.5 sm:size-3 rounded-full transition-colors ${idx === currentImageIndex ? 'bg-white' : 'bg-white/50'
                                            }`}
                                        aria-label={`View image ${idx + 1}`}
                                    />
                                ))}
                            </div>
                        )}

                        {/* Back Button */}
                        <Link
                            href="/portfolio"
                            className="absolute top-4 sm:top-6 left-4 sm:left-6 bg-white/90 hover:bg-white backdrop-blur-sm rounded-full px-4 py-2 flex items-center gap-2 text-primary font-medium transition-colors shadow-lg"
                        >
                            <ArrowLeft className="size-4" />
                            <span className="text-sm">Back to Portfolio</span>
                        </Link>

                        {/* Status Badge */}
                        <div className={`absolute top-4 sm:top-6 right-4 sm:right-6 px-4 py-2 rounded-full font-semibold text-sm ${property.status === 'For Sale'
                            ? 'bg-accent text-white'
                            : property.status === 'Sold'
                                ? 'bg-secondary text-white'
                                : 'bg-gray-600 text-white'
                            }`}>
                            {property.status}
                        </div>
                    </div>
                </section>

                {/* Property Details Section */}
                <section className="py-8 sm:py-12 md:py-16">
                    <div className="container mx-auto px-4 sm:px-6">
                        <div className="max-w-6xl mx-auto">
                            <div className="grid lg:grid-cols-3 gap-8">
                                {/* Main Content */}
                                <div className="lg:col-span-2 space-y-8">
                                    {/* Header */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5 }}
                                    >
                                        <div className="flex items-center gap-2 text-accent mb-2">
                                            <Building className="size-4" />
                                            <span className="text-sm font-medium">{property.type}</span>
                                        </div>
                                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold text-primary mb-4">
                                            {property.title}
                                        </h1>
                                        <div className="flex items-center gap-2 text-text/70">
                                            <MapPin className="size-5 text-accent" />
                                            <span className="text-base sm:text-lg">{property.location}</span>
                                        </div>
                                    </motion.div>

                                    {/* Key Specifications */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.1 }}
                                        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
                                    >
                                        {property.bedrooms > 0 && (
                                            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                                <Bed className="size-6 text-accent mx-auto mb-2" />
                                                <p className="text-2xl font-bold text-primary">{property.bedrooms}</p>
                                                <p className="text-sm text-text/60">Bedrooms</p>
                                            </div>
                                        )}
                                        {property.bathrooms > 0 && (
                                            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                                <Bath className="size-6 text-accent mx-auto mb-2" />
                                                <p className="text-2xl font-bold text-primary">{property.bathrooms}</p>
                                                <p className="text-sm text-text/60">Bathrooms</p>
                                            </div>
                                        )}
                                        <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                            <Square className="size-6 text-accent mx-auto mb-2" />
                                            <p className="text-2xl font-bold text-primary">{property.sqft.toLocaleString()}</p>
                                            <p className="text-sm text-text/60">Sq. Ft.</p>
                                        </div>
                                        {property.yearBuilt && (
                                            <div className="bg-white rounded-xl p-4 text-center shadow-sm">
                                                <Home className="size-6 text-accent mx-auto mb-2" />
                                                <p className="text-2xl font-bold text-primary">{property.yearBuilt}</p>
                                                <p className="text-sm text-text/60">Year Built</p>
                                            </div>
                                        )}
                                    </motion.div>

                                    {/* Description */}
                                    <motion.div
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ duration: 0.5, delay: 0.2 }}
                                        className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm"
                                    >
                                        <h2 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-4">
                                            About This Property
                                        </h2>
                                        <p className="text-text/80 leading-relaxed text-base sm:text-lg">
                                            {property.description}
                                        </p>
                                    </motion.div>

                                    {/* Amenities */}
                                    {property.amenities && property.amenities.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: 0.3 }}
                                            className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm"
                                        >
                                            <h2 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-6">
                                                Amenities & Features
                                            </h2>
                                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                                {property.amenities.map((amenity, idx) => (
                                                    <div key={idx} className="flex items-center gap-3 p-3 bg-background rounded-lg">
                                                        <CheckCircle className="size-5 text-accent flex-shrink-0" />
                                                        <span className="text-text/80 text-sm sm:text-base">{amenity}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* Advantages */}
                                    {property.advantages && property.advantages.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: 0.4 }}
                                            className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm"
                                        >
                                            <h2 className="text-xl sm:text-2xl font-serif font-bold text-primary mb-6">
                                                Why This Property?
                                            </h2>
                                            <ul className="space-y-4">
                                                {property.advantages.map((advantage, idx) => (
                                                    <li key={idx} className="flex items-start gap-3">
                                                        <div className="size-6 bg-accent/20 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                                            <CheckCircle className="size-4 text-accent" />
                                                        </div>
                                                        <span className="text-text/80 text-base">{advantage}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </motion.div>
                                    )}

                                    {/* Legal Documents */}
                                    {property.legalDocuments && property.legalDocuments.length > 0 && (
                                        <motion.div
                                            initial={{ opacity: 0, y: 20 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ duration: 0.5, delay: 0.5 }}
                                            className="bg-primary/5 border border-primary/20 rounded-2xl p-6 sm:p-8"
                                        >
                                            <div className="flex items-center gap-3 mb-6">
                                                <FileText className="size-6 text-primary" />
                                                <h2 className="text-xl sm:text-2xl font-serif font-bold text-primary">
                                                    Legal Documents Included
                                                </h2>
                                            </div>
                                            <div className="grid sm:grid-cols-2 gap-3">
                                                {property.legalDocuments.map((doc, idx) => (
                                                    <div key={idx} className="flex items-center gap-2 text-text/70">
                                                        <span className="text-accent text-lg">✓</span>
                                                        <span className="text-sm sm:text-base">{doc}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </div>

                                {/* Sidebar - Sticky Price Card */}
                                <div className="lg:col-span-1">
                                    <motion.div
                                        initial={{ opacity: 0, x: 20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.5, delay: 0.2 }}
                                        className="sticky top-24"
                                    >
                                        <div className="bg-white rounded-2xl p-6 shadow-lg border border-light">
                                            {/* Price */}
                                            <div className="text-center mb-6 pb-6 border-b border-light">
                                                <p className="text-sm text-text/60 mb-1">Property Price</p>
                                                <p className="text-3xl sm:text-4xl font-serif font-bold text-accent">
                                                    {property.priceFormatted}
                                                </p>
                                            </div>

                                            {/* CTA Buttons */}
                                            <div className="space-y-3">
                                                <button
                                                    onClick={handleWhatsApp}
                                                    className="w-full bg-primary text-white py-4 rounded-xl font-bold hover:bg-primary/90 transition-colors flex items-center justify-center gap-2 min-h-[52px]"
                                                >
                                                    <MessageCircle className="size-5" />
                                                    Inquire Now
                                                </button>
                                                <button
                                                    onClick={handleScheduleViewing}
                                                    className="w-full border-2 border-primary text-primary py-4 rounded-xl font-bold hover:bg-primary/5 transition-colors flex items-center justify-center gap-2 min-h-[52px]"
                                                >
                                                    <Calendar className="size-5" />
                                                    Schedule Viewing
                                                </button>
                                            </div>

                                            {/* Quick Info */}
                                            <div className="mt-6 pt-6 border-t border-light text-center">
                                                <p className="text-sm text-text/60">
                                                    Direct consultation with <span className="font-semibold text-primary">Chidera</span>
                                                </p>
                                                <p className="text-xs text-text/50 mt-1">
                                                    Available Mon-Sat, 9AM - 6PM
                                                </p>
                                            </div>
                                        </div>

                                        {/* Browse More */}
                                        <Link
                                            href="/portfolio"
                                            className="mt-4 flex items-center justify-center gap-2 text-primary hover:text-accent transition-colors font-medium py-3"
                                        >
                                            <ArrowLeft className="size-4" />
                                            <span>Browse More Properties</span>
                                        </Link>
                                    </motion.div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>
            <Footer />
        </>
    )
}
