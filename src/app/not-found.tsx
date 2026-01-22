import Link from 'next/link'
import { Home, ArrowRight } from 'lucide-react'

export const metadata = {
  title: '404 - Page Not Found | Chidera Estates',
  description: 'The page you are looking for does not exist. Return to Chidera\'s real estate consulting website.',
}

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary to-primary/80 text-white flex items-center justify-center px-4">
      <div className="max-w-lg w-full text-center">
        {/* 404 Text */}
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-serif font-bold text-accent mb-4">
            404
          </h1>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-white/80 mb-8">
            It seems the page you're looking for has moved or doesn't exist. Don't worry, let me help you get back on track!
          </p>
        </div>

        {/* Quick Actions */}
        <div className="space-y-4 mb-12">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-accent text-primary px-8 py-4 rounded-lg font-bold hover:bg-accent/90 transition-colors w-full sm:w-auto"
          >
            <Home className="w-5 h-5" />
            Back to Home
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>

        {/* Navigation Links */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
          <Link
            href="/#properties"
            className="p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
          >
            <p className="font-semibold mb-1">Browse Properties</p>
            <p className="text-sm text-white/70">Explore our featured listings</p>
          </Link>
          <Link
            href="/about"
            className="p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
          >
            <p className="font-semibold mb-1">About Me</p>
            <p className="text-sm text-white/70">Learn about my experience</p>
          </Link>
          <Link
            href="/#services"
            className="p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
          >
            <p className="font-semibold mb-1">My Services</p>
            <p className="text-sm text-white/70">How I can help you</p>
          </Link>
          <Link
            href="/#contact"
            className="p-4 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-colors"
          >
            <p className="font-semibold mb-1">Get in Touch</p>
            <p className="text-sm text-white/70">Contact me directly</p>
          </Link>
        </div>

        {/* WhatsApp CTA */}
        <div className="pt-8 border-t border-white/20">
          <p className="text-sm text-white/70 mb-4">Need immediate assistance?</p>
          <a
            href="https://wa.me/2341234567890?text=Hello%20Chidera,%20I%20had%20trouble%20finding%20a%20page%20on%20your%20website."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 border-2 border-white text-white px-6 py-3 rounded-lg font-bold hover:bg-white/10 transition-colors"
          >
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </div>
  )
}
