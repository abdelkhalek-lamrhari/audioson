import Header from '@/components/header'
import Hero from '@/components/hero'
import Features from '@/components/features'
import Products from '@/components/products'
import Services from '@/components/services'
import Innovation from '@/components/innovation'
import CTA from '@/components/cta'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <Hero />
      <Features />
      <Products />
      <Services />
      <Innovation />
      <CTA />
      <Contact />
      <Footer />
    </main>
  )
}
