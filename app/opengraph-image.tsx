import { ImageResponse } from "next/og"

export const alt = "FitManager: rutinas de entrenamiento y gestión para entrenadores personales"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ alignItems: "center", background: "#f7faf7", color: "#17241f", display: "flex", height: "100%", justifyContent: "center", padding: 72, width: "100%" }}>
        <div style={{ background: "#ffffff", border: "2px solid #e7ece8", borderRadius: 40, display: "flex", flexDirection: "column", gap: 28, padding: 64, width: "100%" }}>
          <div style={{ color: "#17684d", fontSize: 34, fontWeight: 700 }}>FitManager</div>
          <div style={{ fontSize: 62, fontWeight: 650, letterSpacing: -2, lineHeight: 1.12 }}>
            Rutinas de entrenamiento y gestión para entrenadores personales
          </div>
          <div style={{ color: "#688176", fontSize: 25 }}>Clientes · Rutinas · Sesiones</div>
        </div>
      </div>
    ),
    size
  )
}
