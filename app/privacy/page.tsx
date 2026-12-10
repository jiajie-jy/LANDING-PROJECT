import type { Metadata } from "next"
import Link from "next/link"
import { TrustPage } from "@/components/landing/trust-page"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacidad | FitManager",
  description: "Información sobre la privacidad y los datos tratados al visitar la web pública de FitManager.",
  alternates: { canonical: "/privacy" },
  openGraph: { type: "website", url: `${SITE_URL}/privacy`, siteName: SITE_NAME, title: "Privacidad | FitManager", description: SITE_DESCRIPTION },
}

export default function PrivacyPage() {
  return (
    <TrustPage eyebrow="INFORMACIÓN DE PRIVACIDAD" title="Privacidad">
      <p>Esta página describe el alcance actual de la web pública de FitManager. El sitio presenta un producto en desarrollo y no ofrece registro, inicio de sesión, formularios, panel funcional ni almacenamiento de fichas de clientes. No introduzcas aquí información personal, datos de entrenamiento ni datos de salud de terceros: la web no está diseñada para recogerlos.</p>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Datos técnicos de navegación</h2>
      <p>Al solicitar una página, la infraestructura que sirve el sitio puede tratar datos técnicos necesarios para entregar y proteger la conexión, como la dirección IP, la fecha y hora de la solicitud, la URL solicitada y datos del navegador. La conservación y el uso de esos registros dependen de la configuración y las condiciones del proveedor de alojamiento. Esta página no afirma un periodo de retención concreto ni sustituye la información contractual del proveedor.</p>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Preferencia de apariencia y enlaces externos</h2>
      <p>La web permite elegir una apariencia visual y puede guardar esa preferencia en el almacenamiento local del navegador para conservarla entre visitas. No se usa un formulario de FitManager para enviar mensajes: el enlace de contacto abre el programa de correo que tengas configurado, y los datos incluidos en el mensaje se tratarán conforme a los servicios de correo que utilices.</p>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Consultas y actualizaciones</h2>
      <p>Si tienes preguntas sobre esta información o necesitas que se identifique al responsable del proyecto y los datos de contacto legales, consulta la página de <Link className="text-primary underline underline-offset-4" href="/contact">contacto</Link>. Esta información se debe completar con los datos verificados del titular antes de utilizar FitManager como servicio operativo. La página se actualizará si el sitio incorpora cuentas, formularios, analítica u otras funciones que cambien los datos tratados.</p>
    </TrustPage>
  )
}
