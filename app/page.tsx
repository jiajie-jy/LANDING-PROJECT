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
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

const softwareApplication = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "@id": `${SITE_URL}/#software`,
  name: SITE_NAME,
  description: SITE_DESCRIPTION,
  url: SITE_URL,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web browser",
  keywords: [
    "software para entrenadores personales",
    "rutinas de entrenamiento",
    "gestión de clientes de entrenamiento personal",
  ],
  knowsAbout: [
    "Gestión de clientes para entrenadores personales",
    "Planificación de rutinas de entrenamiento",
    "Organización de sesiones de entrenamiento personal",
  ],
  featureList: [
    "Gestión de clientes para entrenadores personales",
    "Creación y asignación de rutinas de entrenamiento",
    "Calendario y seguimiento de sesiones",
  ],
}

export default function Page() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido principal
      </a>
      <Navbar />
      <main id="contenido" tabIndex={-1}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(softwareApplication).replace(
              /</g,
              "\\u003c"
            ),
          }}
        />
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
