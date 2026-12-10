"use client"

import { useRef, useState } from "react"
import { ArrowUpRight, Dumbbell, Menu, X } from "lucide-react"
import Link from "next/link"

const links = [
  ["Inicio", "#inicio"],
  ["Funcionalidades", "#funcionalidades"],
  ["Ventajas", "#ventajas"],
  ["Cómo funciona", "#como-funciona"],
  ["Contacto", "#contacto"],
]

export function Brand({ light = false, href = "#inicio" }: { light?: boolean; href?: string }) {
  return (
    <Link
      href={href}
      className={`brand ${light ? "brand-light" : ""}`}
      aria-label="FitManager, inicio"
    >
      <span className="brand-mark">
        <Dumbbell size={19} strokeWidth={2.5} />
      </span>
      <span>
        fit<span className="brand-accent">manager</span>
      </span>
    </Link>
  )
}

export function Navbar() {
  const [open, setOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)

  return (
    <header
      className="site-header"
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          setOpen(false)
          menuButtonRef.current?.focus()
        }
      }}
    >
      <nav className="nav-shell" aria-label="Navegación principal">
        <Brand />
        <div className="nav-links">
          {links.map(([label, href]) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
        </div>
        <a href="#contacto" className="nav-cta button-primary">
          Empezar <ArrowUpRight size={16} />
        </a>
        <button
          type="button"
          ref={menuButtonRef}
          className="mobile-menu-button"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={21} /> : <Menu size={21} />}
        </button>
      </nav>
      <nav
        className="mobile-nav"
        id="mobile-navigation"
        aria-label="Navegación móvil"
        hidden={!open}
      >
        {links.map(([label, href]) => (
          <a key={href} href={href} onClick={() => setOpen(false)}>
            {label}
          </a>
        ))}
        <a
          href="#contacto"
          onClick={() => setOpen(false)}
          className="mobile-nav-cta"
        >
          Empezar <ArrowUpRight size={16} />
        </a>
      </nav>
    </header>
  )
}
