import React from 'react'
import Navbar from './components/Navbar.jsx'
import HeroSection from './components/HeroSection.jsx'
import Features from './components/Features.jsx'
import ContactForm from './components/ContactForm.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main id="main" className="flex-1">
        <HeroSection />
        <Features />
        <section id="contact" className="py-16 bg-white">
          <div className="container-narrow">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Get in touch</h2>
            <p className="text-slate-600 mb-10 max-w-2xl">
              Have a question or want to work together? Fill out the form and we’ll get back to you.
            </p>
            <ContactForm />
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
