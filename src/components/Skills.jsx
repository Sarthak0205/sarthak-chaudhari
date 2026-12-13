import { Link, useLocation } from "react-router-dom";
import { ArrowUpRight, Braces, ChartNoAxesCombined, Database, Network, PanelsTopLeft, Workflow } from "lucide-react";
import { projects } from "../data/projects";
import Reveal from "../ui/Reveal";
import { getSurfaceStyles, layout, sectionHeaderStyles, spacing } from "../ui/theme";

const skills = [
  {
    title: "Frontend development",
    icon: PanelsTopLeft,
    tools: "React · TypeScript · Vite",
    example: "CineSense lets users select titles, rate them and see why each recommendation matches their choices.",
    projectId: "cinesense",
  },
  {
    title: "Backend APIs",
    icon: Braces,
    tools: "JavaScript · Node.js · Express",
    example: "Sweta Enterprises validates quote requests and connects product listings to the admin inquiry workflow.",
    projectId: "sweta-enterprises",
  },
  {
    title: "Data modeling",
    icon: Database,
    tools: "PostgreSQL · Sequelize · SQL",
    example: "StudyFlow stores topics, schedules and study logs, and lets users make private copies of shared plans.",
    projectId: "studyflow",
  },
  {
    title: "Machine learning",
    icon: ChartNoAxesCombined,
    tools: "Python · scikit-learn · Pandas",
    example: "The payment simulator uses logistic regression to compare recovery probabilities against a no-action baseline.",
    projectId: "adaptive-payment-recovery",
  },
  {
    title: "Service integration",
    icon: Network,
    tools: "FastAPI · Express · MongoDB",
    example: "TrainWise connects workout logs to a Python forecasting service and falls back to coaching rules on timeout.",
    projectId: "trainwise",
  },
  {
    title: "Testing and version control",
    icon: Workflow,
    tools: "Jest · Git · GitHub",
    example: "StudyFlow’s scheduler tests check that identical inputs produce the same plan and flag workloads that cannot fit.",
    projectId: "studyflow",
  },
];

export default function Skills() {
  const location = useLocation();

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
                <p>{tools}</p>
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
