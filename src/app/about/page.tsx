import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'
import { personalBio } from '@/lib/data'
import { Award, Briefcase, Heart, BookOpen } from 'lucide-react'
import type { Metadata } from 'next'
import Image from 'next/image'

export const metadata: Metadata = {
  title: 'About Chidera - Real Estate Consultant',
  description: 'Learn about Chidera\'s expertise, credentials, and personal approach to real estate consulting. 8+ years of experience helping clients find their perfect homes and investments.',
}

export default function AboutPage() {
  return (
    <main className="relative">
      <Navigation />
      
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-primary/80 text-white py-20 md:py-28">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4">
              About <span className="text-accent">Me</span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90">
              {personalBio.tagline}
            </p>
          </div>
        </div>
      </section>

      {/* Personal Story */}
      <section className="py-16 md:py-24 bg-white">
  <div className="container mx-auto px-4 sm:px-6">
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
      {/* Content - Left on desktop, top on mobile */}
      <div className="order-1 lg:order-1">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary mb-8">
          My Journey in Real Estate
        </h2>
        <p className="text-lg text-text/80 leading-relaxed mb-8">
          {personalBio.story}
        </p>
        
        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-6 bg-background rounded-lg border-l-4 border-accent">
            <div className="text-4xl font-bold text-accent mb-2">
              {personalBio.yearsOfExperience}+
            </div>
            <p className="text-text/70 font-semibold text-sm">Years of Experience</p>
          </div>
          <div className="text-center p-6 bg-background rounded-lg border-l-4 border-accent">
            <div className="text-4xl font-bold text-accent mb-2">200+</div>
            <p className="text-text/70 font-semibold text-sm">Satisfied Clients</p>
          </div>
          <div className="text-center p-6 bg-background rounded-lg border-l-4 border-accent">
            <div className="text-4xl font-bold text-accent mb-2">₦250M+</div>
            <p className="text-text/70 font-semibold text-sm">Transaction Volume</p>
          </div>
          <div className="text-center p-6 bg-background rounded-lg border-l-4 border-accent">
            <div className="text-4xl font-bold text-accent mb-2">95+</div>
            <p className="text-text/70 font-semibold text-sm">Properties Sold</p>
          </div>
        </div>
      </div>

      
      <div className="order-2 lg:order-2">
        <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/images/chidera.jpg"
            alt="Chidera - Real Estate Expert"
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
          {/* Decorative overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent"></div>
          
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Core Values */}
      <section className="py-16 md:py-24 bg-background grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <div>
        </div>
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-12 text-center">
            My Core Values
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {personalBio.coreValues.map((value, index) => (
              <div key={index} className="p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <h3 className="text-xl font-bold text-primary mb-3">{value.title}</h3>
                <p className="text-text/70 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Certifications */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Education */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <BookOpen className="w-6 h-6 text-accent flex-shrink-0" />
                  <h3 className="text-2xl font-serif font-bold text-primary">Education</h3>
                </div>
                <div className="space-y-6">
                  {personalBio.education.map((edu, index) => (
                    <div key={index} className="pb-6 border-b border-light last:border-0">
                      <h4 className="font-bold text-primary mb-1">{edu.degree}</h4>
                      <p className="text-text/70 text-sm">{edu.institution}</p>
                      <p className="text-xs text-text/50 mt-2">{edu.year}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <Award className="w-6 h-6 text-accent flex-shrink-0" />
                  <h3 className="text-2xl font-serif font-bold text-primary">Certifications</h3>
                </div>
                <div className="space-y-3">
                  {personalBio.certifications.map((cert, index) => (
                    <div key={index} className="flex items-start gap-3 p-3 bg-background rounded-lg">
                      <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-text/80 text-sm">{cert}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Personal Interests */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-12 text-center">
            Beyond Real Estate
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {personalBio.personalInterests.map((interest, index) => (
              <div key={index} className="flex items-center gap-4 p-6 bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <Heart className="w-5 h-5 text-accent flex-shrink-0" />
                <p className="text-text/80">{interest}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Work With Me */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary mb-12 text-center">
            Why Work With Me
          </h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <Briefcase className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-3">Availability & Responsiveness</h3>
              <p className="text-text/70">
                I'm directly available to my clients. Get responses within hours, not days. Your questions matter to me.
              </p>
            </div>
            <div className="text-center">
              <Heart className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-3">Personal Touch</h3>
              <p className="text-text/70">
                I don't treat you as a transaction number. Every client gets my personal attention and customized service.
              </p>
            </div>
            <div className="text-center">
              <Award className="w-12 h-12 text-accent mx-auto mb-4" />
              <h3 className="text-xl font-bold text-primary mb-3">Market Expertise</h3>
              <p className="text-text/70">
                With 8+ years in the industry and deep market knowledge, I guide you toward the best opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">
            Ready to Work Together?
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto text-white/90">
            Let's discuss your real estate goals and find the perfect property or investment opportunity for you.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="#contact" 
              className="bg-accent text-primary px-8 py-3 rounded-full font-bold hover:bg-accent/90 transition-colors inline-block"
            >
              Start Consultation
            </a>
            <a 
              href="https://wa.me/2348163642652" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="border-2 border-white text-white px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors inline-block"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
