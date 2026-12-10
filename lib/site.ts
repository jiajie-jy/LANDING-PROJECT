export const SITE_URL = "https://proyectolanding-coral.vercel.app"
export const SITE_NAME = "FitManager"

export const SITE_DESCRIPTION =
  "FitManager es un software de gestión para entrenadores personales independientes. Organiza clientes, rutinas y sesiones desde un mismo lugar."

export const HOME_MARKDOWN = `# FitManager

> Software de gestión para entrenadores personales independientes. FitManager reúne clientes, rutinas de entrenamiento y sesiones en un mismo espacio de trabajo.

Base URL: ${SITE_URL}/

FitManager es un producto en desarrollo para ayudar a entrenadores personales independientes a organizar su actividad diaria.

## Funcionalidades principales

- Gestión de clientes: organiza fichas e información relevante desde un solo lugar.
- Rutinas de entrenamiento: prepara, edita y asigna rutinas a cada cliente.
- Calendario y sesiones: planifica entrenamientos y consulta próximas sesiones.

## Estado del producto

La web pública presenta el proyecto y sus funcionalidades previstas para el MVP. Los paneles y cifras que aparecen en la página son ilustrativos. No hay registro, backend, base de datos ni operaciones de gestión conectadas.

## Recursos

- [Página principal](${SITE_URL}/): presentación de FitManager y sus tres áreas principales.
- [Sobre FitManager](${SITE_URL}/about): propósito, alcance y estado del proyecto.
- [Contacto](${SITE_URL}/contact): vías de contacto y consultas sobre el proyecto.
- [Privacidad](${SITE_URL}/privacy): información sobre el sitio público y los datos técnicos.
- [LLM index](${SITE_URL}/llms.txt): resumen en Markdown del proyecto.
- [Sitemap](${SITE_URL}/sitemap.xml): URLs públicas indexables.
- [Robots](${SITE_URL}/robots.txt): directivas públicas para rastreadores.
`

export function createNotFoundMarkdown(pathname: string) {
  const safePath = pathname.replace(/[\r\n`]/g, "")
  return `# 404 — Página no encontrada\n\nNo existe ninguna página en \`${safePath}\`. Comprueba la dirección o vuelve al inicio.\n\n- [Página principal](${SITE_URL}/)\n- [Mapa del sitio](${SITE_URL}/sitemap.xml)\n- [Información para agentes](${SITE_URL}/llms.txt)\n`
}
