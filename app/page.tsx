import { Navbar } from "@/components/landing/navbar"
import {
  BenefitsSection,
  FeaturesSection,
  FinalCTA,
  Footer,
  Hero,
  HowItWorks,
  ProblemSection,
  ProductSection,
} from "@/components/landing/sections"
import { RevealOnScroll } from "@/components/landing/reveal-on-scroll"

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <RevealOnScroll>
          <Hero />
        </RevealOnScroll>
        <RevealOnScroll>
          <ProblemSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <FeaturesSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <ProductSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <BenefitsSection />
        </RevealOnScroll>
        <RevealOnScroll>
          <HowItWorks />
        </RevealOnScroll>
        <RevealOnScroll>
          <FinalCTA />
        </RevealOnScroll>
      </main>
      <Footer />
    </>
  )
}
