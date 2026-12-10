import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Check,
  CheckCircle2,
  ClipboardList,
  Clock3,
  Dumbbell,
  FileSpreadsheet,
  MessageCircle,
  Users,
  WandSparkles,
} from "lucide-react"
import { DashboardPreview } from "@/components/landing/dashboard-preview"
import { SectionPicker } from "@/components/landing/section-picker"

const features = [
  {
    id: "01",
    icon: Users,
    name: "Clientes, en orden",
    text: "Fichas claras, datos importantes a mano y toda tu cartera organizada en un mismo lugar.",
    tag: "GESTIÓN DE CLIENTES",
    visual: "clients",
  },
  {
    id: "02",
    icon: ClipboardList,
    name: "Rutinas de entrenamiento",
    text: "Crea y organiza ejercicios. Asigna cada rutina y consulta fácilmente qué tiene cada cliente.",
    tag: "RUTINAS DE ENTRENAMIENTO",
    visual: "routine",
  },
  {
    id: "03",
    icon: CalendarDays,
    name: "Una agenda que encaja",
    text: "Planifica sesiones, revisa lo que viene y mantén tus entrenamientos al día.",
    tag: "CALENDARIO Y SESIONES",
    visual: "calendar",
  },
]

export function Hero() {
  return (
    <section className="hero section-wrap" id="inicio" tabIndex={-1}>
      <div className="hero-copy">
        <div className="hero-kicker">
          <span className="kicker-dot" /> SOFTWARE DE GESTIÓN PARA ENTRENADORES
          PERSONALES
        </div>
        <h1>
          Software de gestión <span>para entrenadores personales.</span>
        </h1>
        <p className="hero-description">
          Clientes, rutinas y sesiones. Todo en un mismo lugar para que puedas
          centrarte en lo que mejor haces: entrenar personas.
        </p>
        <div className="hero-actions">
          <a href="#funcionalidades" className="button-primary button-hero">
            Descubrir FitManager <ArrowRight size={17} />
          </a>
          <a href="#funcionalidades" className="text-link">
            Ver funcionalidades <ArrowDown size={15} />
          </a>
        </div>
        <div className="hero-proof">
          <div className="proof-avatars">
            <span>AM</span>
            <span>LP</span>
            <span>DR</span>
            <span>+</span>
          </div>
          <p>
            Menos pestañas abiertas.
            <br />
            <b>Más tiempo para tus clientes.</b>
          </p>
        </div>
      </div>
      <div className="hero-visual">
        <div className="hero-orbit orbit-one" />
        <div className="hero-orbit orbit-two" />
        <div className="hero-note note-top">
          <span className="note-icon green">
            <Check size={14} />
          </span>
          <span>
            <b>Tu semana, organizada</b>
            <small>16 sesiones programadas</small>
          </span>
        </div>
        <div className="hero-note note-bottom">
          <span className="note-icon orange">
            <ActivityMini />
          </span>
          <span>
            <b>Todo en un solo lugar</b>
            <small>Clientes · Rutinas · Sesiones</small>
          </span>
        </div>
        <DashboardPreview />
      </div>
      <SectionPicker />
    </section>
  )
}

function ActivityMini() {
  return <WandSparkles size={14} />
}

export function ProblemSection() {
  return (
    <section
      className="problem-section section-pad"
      id="problema"
      tabIndex={-1}
    >
      <div className="section-wrap problem-grid">
        <div className="problem-heading">
          <span className="eyebrow">EL DÍA A DÍA DEL ENTRENADOR</span>
          <h2>
            Gestionar tu trabajo no debería ser <em>otro entrenamiento.</em>
          </h2>
          <p>
            Tu energía está para tus clientes, no para perseguir información
            entre aplicaciones.
          </p>
          <div className="solution-note">
            <span className="solution-check">
              <Check size={16} />
            </span>
            <span>
              <b>Todo lo importante, en un solo espacio.</b>
              <small>Conoce FitManager, tu nuevo centro de operaciones.</small>
            </span>
            <ArrowRight size={17} />
          </div>
        </div>
        <div className="tool-mess">
          <div className="floating-tool tool-whatsapp">
            <span className="tool-logo whatsapp">
              <MessageCircle size={19} />
            </span>
            <span>
              <b>WhatsApp</b>
              <small>¿Dónde apunté su objetivo?</small>
            </span>
            <span className="tool-alert">3</span>
          </div>
          <div className="floating-tool tool-sheets">
            <span className="tool-logo sheets">
              <FileSpreadsheet size={19} />
            </span>
            <span>
              <b>Clientes_Mayo.xlsx</b>
              <small>Última edición: ayer</small>
            </span>
            <span className="tool-alert muted">↗</span>
          </div>
          <div className="floating-tool tool-calendar">
            <span className="tool-logo gcal">
              <CalendarDays size={19} />
            </span>
            <span>
              <b>Google Calendar</b>
              <small>Sesiones por confirmar</small>
            </span>
            <span className="tool-alert">2</span>
          </div>
          <div className="floating-tool tool-doc">
            <span className="tool-logo doc">
              <ClipboardList size={19} />
            </span>
            <span>
              <b>Rutinas nuevas.doc</b>
              <small>Guardado en Descargas</small>
            </span>
            <span className="tool-alert muted">···</span>
          </div>
          <div className="message-line">
            <span>¿Y si estuviera todo junto?</span>
            <ArrowDown size={13} />
          </div>
        </div>
      </div>
    </section>
  )
}

export function FeaturesSection() {
  return (
    <section
      className="features-section section-pad"
      id="funcionalidades"
      tabIndex={-1}
    >
      <div className="section-wrap">
        <div className="section-heading centered">
          <span className="eyebrow">HECHO PARA TU FORMA DE TRABAJAR</span>
          <h2>
            Tu actividad, <em>bien organizada.</em>
          </h2>
          <p>
            Lo esencial para llevar tu día como entrenador, sin complicaciones.
          </p>
        </div>
        <div className="feature-grid">
          {features.map(({ id, icon: Icon, name, text, tag, visual }) => (
            <article className="feature-card" key={id}>
              <div className={`feature-visual ${visual}`}>
                <div className="feature-visual-label">{tag}</div>
                {visual === "clients" && (
                  <div className="mini-client-card">
                    <div className="mini-client-top">
                      <span className="client-initials coral">LP</span>
                      <span>
                        <b>Laura Pérez</b>
                        <small>Cliente desde marzo</small>
                      </span>
                      <span className="status-pill">
                        <i /> Activo
                      </span>
                    </div>
                    <div className="mini-client-meta">
                      <span>
                        <small>OBJETIVO</small>
                        <b>Fuerza y movilidad</b>
                      </span>
                      <span>
                        <small>PRÓXIMA SESIÓN</small>
                        <b>Hoy · 09:00</b>
                      </span>
                    </div>
                  </div>
                )}
                {visual === "routine" && (
                  <div className="mini-routine-card">
                    <div className="routine-title">
                      <span className="routine-icon">
                        <ClipboardList size={15} />
                      </span>
                      <span>
                        <b>Fuerza · Día A</b>
                        <small>Laura Pérez · 5 ejercicios</small>
                      </span>
                      <span className="routine-dots">···</span>
                    </div>
                    {[
                      ["01", "Sentadilla goblet", "3 × 12"],
                      ["02", "Peso muerto rumano", "4 × 10"],
                      ["03", "Zancadas caminando", "3 × 12"],
                    ].map(([n, t, d]) => (
                      <div className="exercise-line" key={n}>
                        <span>{n}</span>
                        <b>{t}</b>
                        <small>{d}</small>
                      </div>
                    ))}
                  </div>
                )}
                {visual === "calendar" && (
                  <div className="mini-calendar">
                    <div className="calendar-head">
                      <b>Mayo 2025</b>
                      <span>‹　›</span>
                    </div>
                    <div className="calendar-days">
                      {["L", "M", "X", "J", "V", "S", "D"].map((d, i) => (
                        <span key={i}>{d}</span>
                      ))}
                      {[12, 13, 14, 15, 16, 17, 18].map((d, i) => (
                        <span
                          className={
                            i === 0
                              ? "today"
                              : i === 2 || i === 4
                                ? "has-session"
                                : ""
                          }
                          key={d}
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                    <div className="calendar-event">
                      <i /> 09:00 <b>Laura Pérez</b>
                      <small>Fuerza</small>
                    </div>
                  </div>
                )}
                <div className="feature-visual-glow" />
              </div>
              <div className="feature-copy">
                <div className="feature-index">
                  {id} <span>—</span> 03
                </div>
                <span className="feature-icon">
                  <Icon size={18} />
                </span>
                <h3>{name}</h3>
                <p>{text}</p>
                <a href="#como-funciona">
                  Descubrir más <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ProductSection() {
  return (
    <section
      className="product-section section-pad"
      id="producto"
      tabIndex={-1}
    >
      <div className="section-wrap">
        <div className="product-heading">
          <div>
            <span className="eyebrow">UNA VISTA MÁS CLARA DE TU DÍA</span>
            <h2>
              Así se siente tenerlo <em>todo en orden.</em>
            </h2>
          </div>
          <p>
            Una vista de demostración de cómo FitManager puede ayudarte a
            organizar tu actividad.
          </p>
        </div>
        <DashboardPreview large />
        <div className="demo-caption">
          <span>
            <span className="demo-dot" /> VISTA DE DEMOSTRACIÓN
          </span>
          <span>Datos ficticios · La plataforma aún está en desarrollo</span>
        </div>
      </div>
    </section>
  )
}

export function BenefitsSection() {
  const benefits = [
    [
      "01",
      "Todo en su sitio",
      "Clientes, rutinas y agenda bajo el mismo techo.",
    ],
    [
      "02",
      "Menos gestión, más entrenamiento",
      "Reduce el tiempo que dedicas a tareas administrativas.",
    ],
    [
      "03",
      "Seguimiento más sencillo",
      "Encuentra la información de cada cliente cuando la necesitas.",
    ],
    [
      "04",
      "Una agenda que se entiende",
      "Consulta tus sesiones y organiza mejor tu semana.",
    ],
  ]
  return (
    <section
      className="benefits-section section-pad"
      id="ventajas"
      tabIndex={-1}
    >
      <div className="section-wrap benefits-grid">
        <div className="benefits-copy">
          <span className="eyebrow">MÁS CLARIDAD EN TU DÍA</span>
          <h2>
            Más organización para centrarte <em>en lo importante.</em>
          </h2>
          <p>
            Una herramienta pensada para que el trabajo de cada día se sienta
            más ligero.
          </p>
          <a href="#contacto" className="benefit-link">
            Descubre FitManager <ArrowRight size={15} />
          </a>
          <div className="benefit-stamp">
            <span>
              <CheckCircle2 size={17} />
            </span>
            <b>
              Tu método.
              <br />
              Con más orden.
            </b>
          </div>
        </div>
        <div className="benefit-list">
          {benefits.map(([n, title, body]) => (
            <div className="benefit-item" key={n}>
              <span className="benefit-number">{n}</span>
              <span className="benefit-item-copy">
                <b>{title}</b>
                <small>{body}</small>
              </span>
              <Check size={16} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function HowItWorks() {
  const steps = [
    [
      "01",
      Users,
      "Organiza tus clientes",
      "Crea sus fichas y reúne su información en un solo sitio.",
    ],
    [
      "02",
      ClipboardList,
      "Prepara sus rutinas",
      "Ordena ejercicios y asigna el plan adecuado a cada persona.",
    ],
    [
      "03",
      CalendarDays,
      "Planifica tus sesiones",
      "Consulta tu agenda y lleva un seguimiento claro de tus entrenamientos.",
    ],
  ]
  return (
    <section
      className="steps-section section-pad"
      id="como-funciona"
      tabIndex={-1}
    >
      <div className="section-wrap">
        <div className="section-heading centered">
          <span className="eyebrow">SENCILLO DESDE EL PRIMER DÍA</span>
          <h2>
            De la planificación <em>a la sesión.</em>
          </h2>
          <p>Tres pasos para tener el trabajo de tu semana más claro.</p>
        </div>
        <div className="steps-grid">
          {steps.map(([n, Icon, title, body]) => (
            <article className="step-card" key={n as string}>
              <div className="step-top">
                <span className="step-number">{n as string}</span>
                <span className="step-icon">
                  <Icon size={19} />
                </span>
              </div>
              <h3>{title as string}</h3>
              <p>{body as string}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export function FinalCTA() {
  return (
    <section className="cta-section section-wrap" id="contacto" tabIndex={-1}>
      <div className="cta-orb orb-a" />
      <div className="cta-orb orb-b" />
      <div className="cta-content">
        <span className="cta-kicker">
          <span /> TU TRABAJO, EN FORMA
        </span>
        <h2>
          Empieza a organizar tu trabajo <em>como entrenador personal.</em>
        </h2>
        <p>Centraliza tus clientes, rutinas y sesiones con FitManager.</p>
        <a
          href="mailto:hola@fitmanager.es?subject=Quiero%20conocer%20FitManager"
          className="button-cta"
        >
          Descubrir FitManager <ArrowRight size={17} />
        </a>
        <small>
          ¿Quieres saber más? <a href="mailto:hola@fitmanager.es">Escríbenos</a>
        </small>
      </div>
      <div className="cta-side-note">
        <span>
          <Clock3 size={15} />
        </span>
        <b>
          Más tiempo
          <br />
          para entrenar.
        </b>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-wrap footer-main">
        <a href="#inicio" className="brand footer-brand">
          <span className="brand-mark">
            <Dumbbell size={18} />
          </span>
          <span>
            fit<span className="brand-accent">manager</span>
          </span>
        </a>
        <p>
          Tu espacio para organizar el trabajo
          <br />
          de cada día como entrenador personal.
        </p>
        <div className="footer-links">
          <a href="#funcionalidades">Funcionalidades</a>
          <a href="#ventajas">Ventajas</a>
          <a href="#como-funciona">Cómo funciona</a>
          <a href="#contacto">Contacto</a>
        </div>
        <a className="footer-top" href="#inicio">
          Volver arriba <ArrowUpRight size={14} />
        </a>
      </div>
      <div className="section-wrap footer-bottom">
        <span>
          © {new Date().getFullYear()} FitManager. Hecho para quienes entrenan
          personas.
        </span>
        <span>
          <i /> Un proyecto en desarrollo
        </span>
      </div>
    </footer>
  )
}
