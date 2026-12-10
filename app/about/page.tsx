import type { Metadata } from "next"
import Link from "next/link"
import { TrustPage } from "@/components/landing/trust-page"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Sobre FitManager",
  description: "Conoce FitManager, un proyecto de software para organizar el trabajo diario de entrenadores personales independientes.",
  alternates: { canonical: "/about" },
  openGraph: { type: "website", url: `${SITE_URL}/about`, siteName: SITE_NAME, title: "Sobre FitManager", description: SITE_DESCRIPTION },
}

export default function AboutPage() {
  return (
    <TrustPage eyebrow="EL PROYECTO" title="Sobre FitManager">
      <p>FitManager es un proyecto en desarrollo que explora una forma más sencilla de organizar el trabajo diario de entrenadores personales independientes. La idea es reunir en un mismo espacio la información de clientes, las rutinas de entrenamiento y la planificación de sesiones, para reducir la dispersión entre notas, hojas de cálculo y calendarios.</p>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Una herramienta pensada para el día a día</h2>
      <p>El producto se está planteando alrededor de tareas habituales: mantener fichas organizadas, preparar y asignar rutinas, y consultar las próximas sesiones. El objetivo es que un entrenador pueda encontrar rápidamente la información que necesita y dedicar más atención a acompañar a sus clientes. Estas áreas describen el alcance previsto; no implican que las funciones estén conectadas o disponibles todavía.</p>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Estado actual</h2>
      <p>La web presenta el concepto y una propuesta visual del producto. FitManager todavía no ofrece registro de usuarios, cuentas, almacenamiento de datos de clientes ni gestión operativa en línea. Las pantallas, nombres y cifras que aparecen en la presentación son ilustrativos y no corresponden a cuentas o clientes reales. Puedes consultar la página de <Link className="text-primary underline underline-offset-4" href="/contact">contacto</Link> para comunicarte con el proyecto y la página de <Link className="text-primary underline underline-offset-4" href="/privacy">privacidad</Link> para conocer el tratamiento asociado a esta web.</p>
    </TrustPage>
  )
}
