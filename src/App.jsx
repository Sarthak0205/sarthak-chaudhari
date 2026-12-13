import { lazy, useLayoutEffect } from "react";
import { BrowserRouter as Router, Link, Routes, Route, useLocation, useMatch, useNavigate } from "react-router-dom";
import { AnimatePresence, MotionConfig } from "framer-motion";
import { ArrowRight, BriefcaseBusiness, Code2 } from "lucide-react";

import Hero from "./components/Hero";
import { projects } from "./data/projects";
import Credentials, { CredentialsPreview } from "./components/Credentials";
import Navbar from "./components/Navbar";
import EducationSection from "./components/EducationSection";
import CTASection from "./components/CTASection";
import PageWrapper from "./ui/PageWrapper";
import { internship } from "./data/experience";
import Button from "./ui/Button";
import { getSurfaceStyles } from "./ui/theme";
import RouteMetadata from "./ui/RouteMetadata";
import RouteBoundary from "./ui/RouteBoundary";
import ResponsiveImage from "./ui/ResponsiveImage";

const Projects = lazy(() => import("./components/Projects"));
const Skills = lazy(() => import("./components/Skills"));
const ExperienceSection = lazy(() => import("./components/ExperienceSection"));
const Resume = lazy(() => import("./components/Resume"));
const Contact = lazy(() => import("./components/Contact"));
const ProjectDetailModal = lazy(() => import("./components/ProjectDetailModal"));

function HomeProofPreviews() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <section className="work-overview" aria-labelledby="featured-title">
      <div className="work-heading">
        <h2 id="featured-title">Featured projects</h2>
        <Link to="/projects" className="work-link">
          All projects <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>

      <div className="featured-work">
        {projects.filter((project) => project.featured).map((project) => (
          <article key={project.id} style={getSurfaceStyles()}>
            <ResponsiveImage
              loading="lazy"
              decoding="async"
              sizes="(max-width: 640px) 94vw, (max-width: 960px) 42vw, 420px"
              src={project.image}
              alt={project.imageAlt || `${project.title} dashboard`}
            />
            <div className="work-body">
              <p className="profile-eyebrow">{project.type}</p>
              <h3>{project.title}</h3>
              <p>{project.shortDescription}</p>
              <div className="work-result">
                <strong>{project.primaryMetric.value}</strong>
                <span>{project.featuredContext || project.primaryMetric.label}</span>
              </div>
              <Button
                variant="secondary"
                aria-haspopup="dialog"
                aria-label={`View Project ${project.title}`}
                onClick={(event) => {
                  event.currentTarget.focus({ preventScroll: true });
                  navigate(`/projects/${project.id}`, { state: { background: location } });
                }}
              >
                View Project <ArrowRight size={16} aria-hidden="true" />
              </Button>
            </div>
          </article>
        ))}
      </div>

      <div className="work-context">
        <div>
          <BriefcaseBusiness aria-hidden="true" />
          <div>
            <h3>{internship.role} at {internship.company}</h3>
            <p>{internship.duration}</p>
            <Link className="work-link" to="/experience">
              View Experience <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
        <div>
          <Code2 aria-hidden="true" />
          <div>
            <h3>Technical skills</h3>
            <p>React, TypeScript, Node.js, PostgreSQL, Python and scikit-learn</p>
            <Link className="work-link" to="/skills">
              Browse Skills <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  return (
    <PageWrapper>
      <Hero />
      <HomeProofPreviews />
      <CredentialsPreview />
      <EducationSection />
      <CTASection />
    </PageWrapper>
  );
}

function MissingPage() {
  return (
    <section className="route-message">
      <h1>Page not found</h1>
      <p>This address doesn’t match a portfolio page.</p>
      <Link to="/">Return home</Link> · <Link to="/projects">Browse projects</Link>
    </section>
  );
}

function MainContent() {
  const location = useLocation();
  return (
    <main id="main-content" tabIndex={-1}>
      <RouteBoundary path={location.pathname}>
        <AnimatedRoutes />
      </RouteBoundary>
    </main>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  const navigate = useNavigate();
  const match = useMatch("/projects/:projectId");
  const project = projects.find(({ id }) => id === match?.params.projectId);
  const background = project && location.state?.background;
  const page = background || location;

  useLayoutEffect(() => {
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  return (
    <>
      {/* Keep the opener mounted so its filter, scroll position and focus survive. */}
      <AnimatePresence mode="wait" initial={false}>
        <Routes location={page} key={project && !background ? "/projects" : page.pathname}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<PageWrapper><Projects /></PageWrapper>} />
          <Route path="/projects/:projectId" element={<PageWrapper>{project ? <Projects /> : <MissingPage />}</PageWrapper>} />
          <Route path="/experience" element={<PageWrapper><ExperienceSection /></PageWrapper>} />
          <Route path="/skills" element={<PageWrapper><Skills /></PageWrapper>} />
          <Route path="/credentials" element={<PageWrapper><Credentials /></PageWrapper>} />
          <Route path="/resume" element={<PageWrapper><Resume /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          <Route path="*" element={<PageWrapper><MissingPage /></PageWrapper>} />
        </Routes>
      </AnimatePresence>
      {project && (
        <ProjectDetailModal
          key={project.id}
          project={project}
          animateEntry={Boolean(background)}
          onClose={() => background ? navigate(-1) : navigate("/projects", { replace: true })}
        />
      )}
    </>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <RouteMetadata />
        <a className="skip-link" href="#main-content" onClick={event => {
          event.preventDefault();
          document.getElementById("main-content").focus({ preventScroll: true });
          window.scrollTo({ top: 0, behavior: "instant" });
        }}>
          Skip to content
        </a>
        <Navbar />
        <MainContent />
      </Router>
    </MotionConfig>
  );
}
