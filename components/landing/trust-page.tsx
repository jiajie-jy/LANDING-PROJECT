import type { ReactNode } from "react"
import Link from "next/link"
import { Brand } from "@/components/landing/navbar"

const pages = [
  ["Sobre FitManager", "/about"],
  ["Contacto", "/contact"],
  ["Privacidad", "/privacy"],
] as const

export function TrustPage({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string
  title: string
  children: ReactNode
}) {
  return (
    <>
      <a className="skip-link" href="#contenido">Saltar al contenido principal</a>
      <header className="site-header">
        <nav className="nav-shell" aria-label="Navegación principal">
          <Brand href="/" />
          <div className="nav-links">
            <Link href="/">Inicio</Link>
            {pages.map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
          </div>
        </nav>
      </header>
      <main id="contenido" className="section-wrap" tabIndex={-1}>
        <article className="mx-auto max-w-3xl py-16 md:py-24">
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">{title}</h1>
          <div className="mt-8 space-y-6 text-base leading-8 text-muted-foreground">{children}</div>
        </article>
      </main>
      <footer className="border-t border-border py-8">
        <div className="section-wrap flex flex-wrap items-center justify-between gap-4 text-sm text-muted-foreground">
          <span>FitManager · Software de gestión para entrenadores personales</span>
          <nav aria-label="Enlaces legales" className="flex gap-5">
            {pages.map(([label, href]) => <Link className="underline-offset-4 hover:underline" key={href} href={href}>{label}</Link>)}
          </nav>
        </div>
      </footer>
    </>
  )
}
