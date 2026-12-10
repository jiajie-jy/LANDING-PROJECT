import {
  ArrowDownRight,
  ArrowUpRight,
  CalendarDays,
  CircleCheck,
  ChevronDown,
  ClipboardCheck,
  Clock3,
  Dumbbell,
  LayoutDashboard,
  MoreHorizontal,
  Plus,
  Users,
  Zap,
} from "lucide-react"

const clients = [
  {
    initials: "LP",
    name: "Laura Pérez",
    detail: "Fuerza · 3 días/semana",
    color: "coral",
  },
  {
    initials: "DR",
    name: "David Ruiz",
    detail: "Movilidad · 2 días/semana",
    color: "blue",
  },
  {
    initials: "MG",
    name: "Marta García",
    detail: "Hipertrofia · 4 días/semana",
    color: "lilac",
  },
]

export function DashboardPreview({ large = false }: { large?: boolean }) {
  return (
    <div
      className={`dashboard-frame ${large ? "dashboard-large" : ""}`}
      aria-label={
        large
          ? "Vista ilustrativa de FitManager: 24 clientes, 18 rutinas activas, 16 sesiones semanales y actividad reciente. Datos ficticios."
          : "Vista ilustrativa del panel FitManager con clientes, rutinas y próximas sesiones. Datos ficticios."
      }
      role="img"
    >
      <aside className="dash-sidebar">
        <div className="dash-brand">
          <span className="dash-brand-mark">
            <Dumbbell size={15} />
          </span>
          <b>
            fit<span>manager</span>
          </b>
        </div>
        <div className="dash-workspace">
          <span className="workspace-avatar">A</span>
          <span>
            <b>Alex Moreno</b>
            <small>Entrenador personal</small>
          </span>
          <ChevronDown size={13} />
        </div>
        <div className="dash-menu-label">MENÚ PRINCIPAL</div>
        <div className="dash-menu-item active">
          <LayoutDashboard size={15} /> Panel
        </div>
        <div className="dash-menu-item">
          <Users size={15} /> Clientes <span className="menu-count">24</span>
        </div>
        <div className="dash-menu-item">
          <Dumbbell size={15} /> Rutinas
        </div>
        <div className="dash-menu-item">
          <CalendarDays size={15} /> Calendario
        </div>
        <div className="dash-menu-bottom">
          <span className="dash-avatar">AM</span>
          <span>
            <b>Alex Moreno</b>
            <small>Plan entrenador</small>
          </span>
          <MoreHorizontal size={15} />
        </div>
      </aside>
      <div className="dash-main">
        <div className="dash-topbar">
          <div>
            <span className="dash-crumb">MI ESPACIO</span>
            <span className="dash-crumb-sep">/</span>
            <b>Panel</b>
          </div>
          <div className="dash-date">
            <span className="demo-chip">Vista demo</span>
            <CalendarDays size={13} /> Lunes, 12 de mayo{" "}
            <ChevronDown size={12} />
          </div>
        </div>
        <div className="dash-content">
          <div className="dash-greeting">
            <div>
              <span className="eyebrow">LUNES, 12 DE MAYO DE 2025</span>
              <p className="dash-greeting-title">
                Buenos días, Alex <span>✦</span>
              </p>
              <p>Esto es lo que pasa hoy en tu espacio.</p>
            </div>
            <span className="dash-add">
              <Plus size={14} /> Nueva sesión
            </span>
          </div>
          <div className="dash-stats">
            <div className="dash-stat">
              <span>
                Clientes activos <Users size={15} />
              </span>
              <b>24</b>
              <small>
                <i className="positive">
                  <ArrowUpRight size={12} /> 12%
                </i>{" "}
                vs. mes anterior
              </small>
              <div className="stat-spark spark-one">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="dash-stat">
              <span>
                Rutinas activas <Dumbbell size={15} />
              </span>
              <b>18</b>
              <small>
                <i className="positive">
                  <ArrowUpRight size={12} /> 3
                </i>{" "}
                este mes
              </small>
              <div className="stat-spark spark-two">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
            <div className="dash-stat">
              <span>
                Sesiones esta semana <CalendarDays size={15} />
              </span>
              <b>16</b>
              <small>
                <i className="neutral">
                  <ArrowDownRight size={12} /> 2
                </i>{" "}
                pendientes de confirmar
              </small>
              <div className="stat-spark spark-three">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </div>
            </div>
          </div>
          <div className="dash-panels">
            <section className="dash-panel">
              <div className="dash-panel-head">
                <div>
                  <b>Clientes recientes</b>
                  <small>Últimos clientes añadidos</small>
                </div>
                <span className="dash-action">
                  Ver todos <ArrowUpRight size={12} />
                </span>
              </div>
              <div className="client-list">
                {clients.map((client) => (
                  <div className="client-row" key={client.name}>
                    <span className={`client-initials ${client.color}`}>
                      {client.initials}
                    </span>
                    <span className="client-info">
                      <b>{client.name}</b>
                      <small>{client.detail}</small>
                    </span>
                    <span className="status-pill">
                      <i /> Activo
                    </span>
                    <MoreHorizontal size={14} />
                  </div>
                ))}
              </div>
            </section>
            <section className="dash-panel sessions-panel">
              <div className="dash-panel-head">
                <div>
                  <b>Próximas sesiones</b>
                  <small>Tu agenda para hoy</small>
                </div>
                <span className="dash-action">
                  Ver agenda <ArrowUpRight size={12} />
                </span>
              </div>
              <div className="session-row">
                <span className="session-time">
                  09:00<small>50 min</small>
                </span>
                <span className="session-line" />
                <span className="session-info">
                  <b>Laura Pérez</b>
                  <small>Entrenamiento de fuerza</small>
                </span>
                <span className="session-dot" />
              </div>
              <div className="session-row">
                <span className="session-time">
                  11:30<small>60 min</small>
                </span>
                <span className="session-line lilac-line" />
                <span className="session-info">
                  <b>David Ruiz</b>
                  <small>Movilidad y core</small>
                </span>
                <span className="session-dot lilac-dot" />
              </div>
              <div className="session-row">
                <span className="session-time">
                  17:00<small>50 min</small>
                </span>
                <span className="session-line yellow-line" />
                <span className="session-info">
                  <b>Marta García</b>
                  <small>Tren inferior</small>
                </span>
                <span className="session-dot yellow-dot" />
              </div>
            </section>
          </div>
          {large ? (
            <section
              className="activity-panel dash-panel"
              aria-label="Actividad reciente de demostración"
            >
              <div className="dash-panel-head">
                <div>
                  <b>Actividad reciente</b>
                  <small>Lo último que ha pasado en tu espacio</small>
                </div>
                <span className="activity-live">
                  <i /> Actualizado
                </span>
              </div>
              <div className="activity-items">
                <div className="activity-item">
                  <span className="activity-icon green">
                    <ClipboardCheck size={13} />
                  </span>
                  <span>
                    <b>Rutina asignada</b>
                    <small>Laura Pérez · Fuerza A</small>
                  </span>
                  <time>09:42</time>
                </div>
                <div className="activity-item">
                  <span className="activity-icon lilac">
                    <CircleCheck size={13} />
                  </span>
                  <span>
                    <b>Sesión completada</b>
                    <small>David Ruiz · Movilidad</small>
                  </span>
                  <time>08:55</time>
                </div>
                <div className="activity-item">
                  <span className="activity-icon amber">
                    <Users size={13} />
                  </span>
                  <span>
                    <b>Ficha actualizada</b>
                    <small>Marta García · Objetivos</small>
                  </span>
                  <time>Ayer</time>
                </div>
              </div>
            </section>
          ) : (
            <div className="activity-mini">
              <span>
                <ClipboardCheck size={11} /> Reciente
              </span>
              <b>Rutina asignada a Laura Pérez</b>
              <small>hace 12 min</small>
            </div>
          )}
          <div className="dash-footnote">
            <span>
              <Zap size={12} /> Todo bajo control
            </span>
            <span>
              <Clock3 size={12} /> Última actualización: hace 2 min
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
