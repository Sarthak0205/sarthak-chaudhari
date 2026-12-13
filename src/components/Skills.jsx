import { Fragment, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Braces, ChartNoAxesCombined, Database, Network, PanelsTopLeft, Workflow } from "lucide-react";
import { projects } from "../data/projects";
import Reveal from "../ui/Reveal";
import { getSurfaceStyles, layout, sectionHeaderStyles, spacing } from "../ui/theme";
import "./Skills.css";

const proficiency = {
  React: "Intermediate",
  TypeScript: "Intermediate",
  JavaScript: "Intermediate",
  "Node.js": "Intermediate",
  Express: "Intermediate",
  PostgreSQL: "Intermediate",
  Python: "Intermediate",
  "scikit-learn": "Intermediate",
  Pandas: "Intermediate",
  MongoDB: "Intermediate",
  Git: "Intermediate",
  GitHub: "Intermediate",
};

const skills = [
  {
    title: "Frontend development",
    icon: PanelsTopLeft,
    tools: ["React", "TypeScript", "Vite"],
    example: "CineSense lets users select titles, rate them and see why each recommendation matches their choices.",
    projectId: "cinesense",
  },
  {
    title: "Backend APIs",
    icon: Braces,
    tools: ["JavaScript", "Node.js", "Express"],
    example: "Sweta Enterprises validates quote requests and connects product listings to the admin inquiry workflow.",
    projectId: "sweta-enterprises",
  },
  {
    title: "Data modeling",
    icon: Database,
    tools: ["PostgreSQL", "Sequelize", "SQL"],
    example: "StudyFlow stores topics, schedules and study logs, and lets users make private copies of shared plans.",
    projectId: "studyflow",
  },
  {
    title: "Machine learning",
    icon: ChartNoAxesCombined,
    tools: ["Python", "scikit-learn", "Pandas"],
    example: "The payment simulator uses logistic regression to compare recovery probabilities against a no-action baseline.",
    projectId: "adaptive-payment-recovery",
  },
  {
    title: "Service integration",
    icon: Network,
    tools: ["FastAPI", "Express", "MongoDB"],
    example: "TrainWise connects workout logs to a Python forecasting service and falls back to coaching rules on timeout.",
    projectId: "trainwise",
  },
  {
    title: "Testing and version control",
    icon: Workflow,
    tools: ["Jest", "Git", "GitHub"],
    example: "StudyFlow’s scheduler tests check that identical inputs produce the same plan and flag workloads that cannot fit.",
    projectId: "studyflow",
  },
];

function Technology({ name, activeId, setActiveId, portalRoot }) {
  const id = useId();
  const button = useRef(null);
  const tip = useRef(null);
  const open = activeId === id;
  const show = () => setActiveId(id);
  const dismiss = () => setActiveId(current => current === id ? null : current);

  useLayoutEffect(() => {
    if (!open) return;
    const trigger = button.current;
    const tooltip = tip.current;

    function position() {
      const rect = trigger.getBoundingClientRect();
      const topEdge = document.querySelector("nav")?.getBoundingClientRect().bottom ?? 0;
      const width = document.documentElement.clientWidth;
      const height = window.innerHeight;
      if (rect.bottom <= topEdge || rect.top >= height) {
        setActiveId(null);
        return;
      }

      const x = rect.left + (rect.width - tooltip.offsetWidth) / 2;
      const above = rect.top - tooltip.offsetHeight;
      tooltip.style.left = Math.max(8, Math.min(x, width - tooltip.offsetWidth - 8)) + "px";
      tooltip.style.top = (above >= topEdge ? above : rect.bottom) + "px";
    }

    function outside(event) {
      if (!trigger.contains(event.target) && !tooltip.contains(event.target)) setActiveId(null);
    }
    function escape(event) {
      if (event.key === "Escape") setActiveId(null);
    }

    position();
    window.addEventListener("resize", position);
    window.addEventListener("scroll", position, { passive: true });
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      window.removeEventListener("resize", position);
      window.removeEventListener("scroll", position);
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open, setActiveId]);

  function leave(event) {
    if (event.pointerType !== "mouse" || button.current.matches(":focus-visible")) return;
    if (event.relatedTarget === button.current || event.relatedTarget === tip.current) return;
    dismiss();
  }

  return (
    <>
      <button
        ref={button}
        className="skill-technology"
        type="button"
        aria-describedby={id}
        data-active={open}
        onPointerEnter={event => { if (event.pointerType === "mouse") show(); }}
        onPointerLeave={leave}
        onClick={show}
        onFocus={show}
        onBlur={dismiss}
      >
        {name}
      </button>
      {portalRoot && createPortal(
        <span ref={tip} id={id} role="tooltip" className="skill-tooltip"
          data-active={open} data-switching={activeId !== null && !open} onPointerLeave={leave}>
          {proficiency[name]}
        </span>,
        portalRoot
      )}
    </>
  );
}

export default function Skills() {
  const location = useLocation();
  const [activeId, setActiveId] = useState(null);
  const [portalRoot, setPortalRoot] = useState(null);

  // Stay in the main landmark but outside the cards’ animated transforms.
  useLayoutEffect(() => {
    setPortalRoot(document.getElementById("main-content"));
  }, []);

  return (
    <section id="skills" style={{ padding: `${spacing.sectionTight} ${spacing.shell} ${spacing.section}` }}>
      <div style={{ ...sectionHeaderStyles.wrap, marginBottom: "2.1rem" }}>
        <p style={sectionHeaderStyles.eyebrow}>Technical skills</p>
        <h1 style={sectionHeaderStyles.title}>Skills in practice</h1>
      </div>
      <div className="skill-grid" style={{ maxWidth: layout.narrowWidth }}>
        {skills.map((skill) => {
          const { title, icon: Icon, tools, example, projectId } = skill;
          const project = projects.find(({ id }) => id === projectId);
          return (
            <Reveal key={title}>
              <article className="skill-example" style={getSurfaceStyles()}>
                <Icon aria-hidden="true" color="#ff6666" size={26} />
                <h2>{title}</h2>
                <p className="skill-tools" data-tools={tools.join(" · ")}>
                  <span>
                    {tools.map((name, index) => (
                      <Fragment key={name}>
                        {index > 0 && " · "}
                        {proficiency[name] ? (
                          <Technology
                            name={name}
                            activeId={activeId}
                            setActiveId={setActiveId}
                            portalRoot={portalRoot}
                          />
                        ) : name}
                      </Fragment>
                    ))}
                  </span>
                </p>
                <p>{example}</p>
                <Link className="work-link" to={`/projects/${project.id}`}
                  state={{ background: location }} aria-haspopup="dialog">
                  {project.title} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
