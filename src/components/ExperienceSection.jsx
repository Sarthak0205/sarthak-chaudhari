import { CalendarDays, FileBadge } from "lucide-react";
import { internship } from "../data/experience";
import Reveal from "../ui/Reveal";
import { getButtonStyles, getSurfaceStyles, sectionHeaderStyles, spacing } from "../ui/theme";

export default function ExperienceSection() {
  return (
    <section id="experience" style={{ padding: `${spacing.sectionTight} ${spacing.shell} ${spacing.section}` }}>
      <div style={{ maxWidth: 940, margin: "0 auto" }}>
        <Reveal>
          <article className="internship" style={getSurfaceStyles("accent")}>
            <p style={sectionHeaderStyles.eyebrow}>Experience</p>
            <h1 style={sectionHeaderStyles.title}>{internship.role}</h1>
            <div className="internship-meta">
              <strong>{internship.company}</strong>
              <span><CalendarDays size={16} aria-hidden="true" /> {internship.duration}</span>
            </div>
            <ul>
              {internship.contributions.map((item) => <li key={item}>{item}</li>)}
            </ul>
            <div className="internship-footer">
              <p>{internship.stack.join(" · ")}</p>
              <a href={internship.certificate} target="_blank" rel="noreferrer" style={getButtonStyles("primary")}>
                <FileBadge size={16} aria-hidden="true" /> View Certificate
              </a>
            </div>
          </article>
        </Reveal>
      </div>
    </section>
  );
}
