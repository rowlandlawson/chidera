import Navigation from '@/components/Navigation'
import HeroSection from '@/components/HeroSection'
import ServicesSection from '@/components/ServicesSection'
import FeaturedProperties from '@/components/FeaturedProperties'
import FreeValuationSection from '@/components/FreeValuationSection'
import WhyChooseUs from '@/components/WhyChooseUs'
import Testimonials from '@/components/Testimonials'
// import CaseStudies from '@/components/CaseStudies'
// import ResourceGuides from '@/components/ResourceGuides'
import NewsletterSignup from '@/components/NewsletterSignup'
import Gallery from '@/components/Gallery'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'
import ExitIntentPopup from '@/components/ExitIntentPopup'

export const metadata = {
  title: 'Chidera',
  description: 'Personal real estate consultant specializing in luxury properties, investments, and comprehensive real estate solutions in Lagos. Direct WhatsApp consultation available. Free property valuation included.',
  keywords: ['real estate Lagos', 'property consultant', 'luxury homes', 'real estate investment', 'Chidera'],
  openGraph: {
    title: 'Chidera - Your Trusted Real Estate Consultant',
    description: 'Expert real estate guidance for your dream home or investment property',
    type: 'website',
  },
}

export default function Home() {
  return (
    <main className="relative overflow-x-hidden max-w-full">
      <Navigation />
      <HeroSection />
      <ServicesSection />
      <FeaturedProperties />
      <FreeValuationSection />
      <WhyChooseUs />
      <Testimonials />
      {/* <CaseStudies /> */}
      {/* <ResourceGuides /> */}
      <NewsletterSignup />
      <Gallery />
      <ContactSection />
      <Footer />
      <ExitIntentPopup />
    </main>
  )
}
