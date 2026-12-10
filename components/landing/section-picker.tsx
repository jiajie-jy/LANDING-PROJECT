"use client"

const sections = [
  ["#problema", "El problema"],
  ["#funcionalidades", "Funcionalidades"],
  ["#producto", "Vista del producto"],
  ["#ventajas", "Ventajas"],
  ["#como-funciona", "Cómo funciona"],
  ["#contacto", "Contacto"],
]

export function SectionPicker() {
  function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
    const hash = event.currentTarget.value
    if (!hash) return

    const target = document.querySelector<HTMLElement>(hash)
    if (!target) return

    window.history.pushState(null, "", hash)
    const heading = target.querySelector<HTMLElement>("h1, h2")
    const focusTarget = heading ?? target
    if (heading) heading.tabIndex = -1
    focusTarget.focus({ preventScroll: true })
    target.scrollIntoView({
      block: "start",
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    })
  }

  return (
    <div className="section-picker">
      <label htmlFor="section-picker">Ir directamente a</label>
      <select id="section-picker" defaultValue="" onChange={handleChange}>
        <option value="" disabled>
          Selecciona un apartado
        </option>
        {sections.map(([href, label]) => (
          <option value={href} key={href}>
            {label}
          </option>
        ))}
      </select>
    </div>
  )
}
