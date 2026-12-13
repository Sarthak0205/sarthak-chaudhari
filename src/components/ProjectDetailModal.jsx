import ProjectGallery from "./ProjectGallery";
import Modal from "../ui/Modal";
import { useReducedMotion, motion as Motion } from "framer-motion";
import {
  X,
  ExternalLink,
  Github,
  BarChart3,
  ShieldAlert,
  ArrowRight,
  BookOpen,
} from "lucide-react";
import { colors, radius, getButtonStyles } from "../ui/theme";

export default function ProjectDetailModal({ project, onClose, animateEntry }) {
  const reduced = useReducedMotion();
  return (
    <Modal labelledBy="project-modal-title" onClose={onClose}>
        {/* Dark Cinematic Backdrop */}
        <Motion.div
          data-testid="modal-backdrop"
          initial={reduced || !animateEntry ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduced ? false : { opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          onClick={onClose}
          style={{
            position: "absolute",
            inset: 0,
            background: "rgba(4, 4, 6, 0.88)",
            backdropFilter: "blur(12px)",
            WebkitBackdropFilter: "blur(12px)",
          }}
        />

        {/* Modal Container */}
        <Motion.div
          initial={reduced || !animateEntry ? false : { opacity: 0, scale: 0.96, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduced ? false : { opacity: 0, scale: 0.96, y: 16 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          style={{
            position: "relative",
            zIndex: 10,
            width: "100%",
            maxWidth: "960px",
            maxHeight: "90dvh",
            minWidth: 0,
            overflowWrap: "anywhere",
            background: "#08080a",
            border: "1px solid rgba(255, 42, 42, 0.22)",
            borderRadius: "20px",
            boxShadow:
              "0 32px 80px rgba(0, 0, 0, 0.85), 0 0 40px rgba(255, 42, 42, 0.08)",
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
          }}
        >
          {/* Header Bar with Title & Close Button */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "18px 24px",
              background: "rgba(255, 255, 255, 0.02)",
              borderBottom: "1px solid rgba(255, 255, 255, 0.07)",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: "10px", flexWrap: "wrap" }}>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "4px 10px",
                  borderRadius: radius.pill,
                  background: "rgba(255, 42, 42, 0.12)",
                  border: "1px solid rgba(255, 42, 42, 0.3)",
                  color: "#ff9999",
                  fontSize: "0.75rem",
                  fontWeight: 700,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                {project.category}
              </span>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  padding: "4px 10px",
                  borderRadius: radius.pill,
                  background: "rgba(255, 255, 255, 0.03)",
                  border: "1px solid rgba(255, 255, 255, 0.08)",
                  color: "#d0d0d0",
                  fontSize: "0.75rem",
                  fontWeight: 600,
                }}
              >
                {project.type}
              </span>
              {project.live && project.status === "Live" && (
                <span
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "6px",
                    padding: "4px 10px",
                    borderRadius: radius.pill,
                    background: "rgba(16, 185, 129, 0.1)",
                    border: "1px solid rgba(16, 185, 129, 0.25)",
                    color: "#34d399",
                    fontSize: "0.75rem",
                    fontWeight: 700,
                  }}
                >
                  <span
                    style={{
                      width: "6px",
                      height: "6px",
                      borderRadius: "50%",
                      background: "#10b981",
                      boxShadow: "0 0 8px #10b981",
                    }}
                  />
                  Live demo
                </span>
              )}
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close project modal"
              style={{
                background: "rgba(255, 255, 255, 0.04)",
                border: "1px solid rgba(255, 255, 255, 0.1)",
                color: "#e0e0e0",
                flexShrink: 0,
                width: "44px",
                height: "44px",
                borderRadius: "50%",
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                transition: "background 0.2s ease, border-color 0.2s ease, color 0.2s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(255, 42, 42, 0.2)";
                e.currentTarget.style.borderColor = "rgba(255, 42, 42, 0.4)";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(255, 255, 255, 0.04)";
                e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
                e.currentTarget.style.color = "#e0e0e0";
              }}
            >
              <X size={18} />
            </button>
          </div>

          {/* Scrollable Modal Content */}
          <div
            style={{
              padding: "24px",
              minHeight: 0,
              overflowY: "auto",
              overscrollBehavior: "contain",
              display: "flex",
              flexDirection: "column",
              gap: "28px",
            }}
          >
            {/* Title & Tagline */}
            <div>
              <h2
                id="project-modal-title"
                style={{
                  margin: "0 0 8px 0",
                  color: "#ffffff",
                  fontSize: "clamp(1.6rem, 3.5vw, 2.2rem)",
                  fontWeight: 800,
                  lineHeight: 1.15,
                  letterSpacing: "-0.02em",
                }}
              >
                {project.title}
              </h2>
              <p
                style={{
                  margin: 0,
                  color: "#ff9999",
                  fontSize: "1.02rem",
                  fontWeight: 500,
                  lineHeight: 1.45,
                }}
              >
                {project.tagline}
              </p>
              <p className="case-summary">{project.details.overview}</p>
            </div>

            <ProjectGallery project={project} />

            <section className="case-section">
              <h3>Architecture</h3>
              <p>{project.details.architecture}</p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    style={{
                      padding: "5px 10px",
                      borderRadius: radius.pill,
                      border: "1px solid rgba(255, 255, 255, 0.08)",
                      background: "rgba(255, 255, 255, 0.03)",
                      color: "#e0e0e0",
                      fontSize: "0.8rem",
                      fontWeight: 500,
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </section>

            <section className="case-section">
              <h3>{project.details.contribution ? "My contribution" : "Implementation"}</h3>
              {project.details.contribution && <p>{project.details.contribution}</p>}
              <ul>
                {project.highlights.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </section>

            <section className="case-section">
              <h3>{project.details.methodTitle || "Implementation decisions"}</h3>
              <p>{project.details.technicalApproach}</p>
                {/* Specific Decision Formulas if defined (e.g. Adaptive Payment Recovery) */}
                {project.details.formulas && project.details.formulas.length > 0 && (
                  <div style={{ display: "grid", gap: "10px", marginBottom: "16px" }}>
                    {project.details.formulas.map((f) => (
                      <div
                        key={f.name}
                        style={{
                          padding: "12px 14px",
                          borderRadius: "8px",
                          background: "rgba(255, 42, 42, 0.04)",
                          border: "1px solid rgba(255, 42, 42, 0.18)",
                        }}
                      >
                        <div style={{ color: "#ff9999", fontWeight: 700, fontSize: "0.82rem" }}>
                          {f.name}
                        </div>
                        <div
                          style={{
                            fontFamily: "monospace",
                            color: "#ffffff",
                            fontSize: "0.94rem",
                            margin: "4px 0",
                            fontWeight: 700,
                          }}
                        >
                          {f.formula}
                        </div>
                        <div style={{ color: colors.textSoft, fontSize: "0.82rem", lineHeight: 1.4 }}>
                          {f.description}
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Guardrails if defined */}
                {project.details.guardrails && project.details.guardrails.length > 0 && (
                  <div style={{ marginBottom: "16px" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "6px",
                        color: "#ff8080",
                        fontSize: "0.8rem",
                        fontWeight: 700,
                        marginBottom: "8px",
                        textTransform: "uppercase",
                      }}
                    >
                      <ShieldAlert size={14} />
                      Retry rules
                    </div>
                    <ul style={{ margin: 0, paddingLeft: "18px", display: "grid", gap: "6px" }}>
                      {project.details.guardrails.map((g, idx) => (
                        <li key={idx} style={{ color: "#d0d0d0", fontSize: "0.88rem", lineHeight: 1.5 }}>
                          {g}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

            </section>

            {/* Evaluation results or implementation details, depending on the project */}
            {project.metrics && project.metrics.length > 0 && (
              <div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                    color: colors.primary,
                    fontWeight: 700,
                    fontSize: "0.78rem",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                  }}
                >
                  <BarChart3 size={15} />
                  {project.metricsTitle}
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fit, minmax(min(130px, 100%), 1fr))",
                    gap: "12px",
                  }}
                >
                  {project.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      style={{
                        padding: "14px 16px",
                        borderRadius: radius.md,
                        background: "rgba(255, 255, 255, 0.02)",
                        border: "1px solid rgba(255, 255, 255, 0.07)",
                        textAlign: "center",
                      }}
                    >
                      <div
                        style={{
                          color: "#ffffff",
                          fontSize: "1.3rem",
                          fontWeight: 800,
                          lineHeight: 1.1,
                          letterSpacing: "-0.01em",
                        }}
                      >
                        {metric.value}
                      </div>
                      <div
                        style={{
                          marginTop: "4px",
                          color: colors.textSoft,
                          fontSize: "0.76rem",
                          fontWeight: 600,
                          textTransform: "uppercase",
                          letterSpacing: "0.04em",
                        }}
                      >
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <section className="case-section">
              <h3>{project.details.evaluation ? "Evaluation and limitations" : "Scope and limitations"}</h3>
              {project.details.evaluation ? (
                <ul>
                  {project.details.evaluation.map((finding) => <li key={finding}>{finding}</li>)}
                </ul>
              ) : (
                <p>{project.details.scope}</p>
              )}
            </section>

            <section className="case-section">
              <h3>Supporting evidence</h3>
              <div className="case-sources">
                {project.sources.map(({ label, href }) => (
                  <a key={href} href={href} target="_blank" rel="noreferrer">
                    {label} <ExternalLink size={13} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </section>

            {/* Action Bar */}
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "12px",
                paddingTop: "16px",
                borderTop: "1px solid rgba(255, 255, 255, 0.08)",
              }}
            >
              {project.live && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    ...getButtonStyles("primary"),
                    minHeight: "44px",
                    padding: "0.65rem 1.25rem",
                    fontSize: "0.9rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                  }}
                >
                  <ExternalLink size={16} />
                  Live Demo
                </a>
              )}

              {project.api && (
                <a
                  href={project.api}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    ...getButtonStyles("secondary"),
                    minHeight: "44px",
                    padding: "0.65rem 1.1rem",
                    fontSize: "0.88rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                  }}
                >
                  <ArrowRight size={15} />
                  API Endpoint
                </a>
              )}

              {project.docs && (
                <a
                  href={project.docs}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    ...getButtonStyles("secondary"),
                    minHeight: "44px",
                    padding: "0.65rem 1.1rem",
                    fontSize: "0.88rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "7px",
                  }}
                >
                  <BookOpen size={15} />
                  API Documentation
                </a>
              )}

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    ...getButtonStyles("secondary"),
                    minHeight: "44px",
                    padding: "0.65rem 1.25rem",
                    fontSize: "0.88rem",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    marginLeft: "auto",
                  }}
                >
                  <Github size={16} />
                  GitHub Repository
                </a>
              )}
            </div>
          </div>
        </Motion.div>
    </Modal>
  );
}
