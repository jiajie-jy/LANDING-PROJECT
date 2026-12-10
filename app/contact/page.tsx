import type { Metadata } from "next"
import { TrustPage } from "@/components/landing/trust-page"
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site"

export const metadata: Metadata = {
  title: "Contacto | FitManager",
  description: "Contacta con el proyecto FitManager para consultas sobre el software de gestión para entrenadores personales.",
  alternates: { canonical: "/contact" },
  openGraph: { type: "website", url: `${SITE_URL}/contact`, siteName: SITE_NAME, title: "Contacto | FitManager", description: SITE_DESCRIPTION },
}

export default function ContactPage() {
  return (
    <TrustPage eyebrow="HABLEMOS" title="Contacto">
      <p>FitManager es un proyecto en desarrollo y agradece las consultas de entrenadores personales, profesionales del ejercicio y personas interesadas en su evolución. Si quieres compartir una necesidad de organización, comentar una funcionalidad prevista o preguntar por el estado del proyecto, puedes escribir por correo electrónico.</p>
      <p>El enlace de correo abre tu aplicación de email y prepara un mensaje dirigido a <a className="text-primary underline underline-offset-4" href="mailto:hola@fitmanager.es">hola@fitmanager.es</a>. El envío depende de tu aplicación y no se realiza desde esta web. No hay un formulario de contacto ni una cuenta de usuario conectados en esta presentación.</p>
      <h2 className="text-2xl font-semibold tracking-tight text-foreground">Qué puedes incluir en tu mensaje</h2>
      <p>Para que podamos entender mejor tu consulta, describe brevemente tu actividad y qué tarea te gustaría resolver: organizar clientes, preparar rutinas de entrenamiento o planificar sesiones. No envíes datos personales o información de salud de tus clientes; esta web no está preparada para recibir ni gestionar ese tipo de información. Si tu mensaje trata sobre privacidad o sobre esta página, indícalo en el asunto.</p>
      <p>FitManager aún no publica horarios de atención ni un plazo de respuesta. El producto está en fase de presentación, así que las funcionalidades mostradas son una propuesta y pueden cambiar antes de una eventual versión operativa.</p>
    </TrustPage>
  )
}
