import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ExternalLink, FileDown } from "lucide-react";
import {
  getButtonStyles,
  getSurfaceStyles,
  layout,
  sectionHeaderStyles,
  sectionStyles,
} from "../ui/theme";

const resumeSrc = "/assets/S_Resume.pdf";

export default function Resume() {
  const [available, setAvailable] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    fetch(resumeSrc, { method: "HEAD", signal: controller.signal })
      .then(response => setAvailable(response.ok && Boolean(response.headers.get("content-type")?.includes("application/pdf"))))
      .catch(() => {
        if (!controller.signal.aborted) setAvailable(false);
      });
    return () => controller.abort();
  }, []);

  return (
    <section
      style={{
        ...sectionStyles.page,
        background:
          "radial-gradient(circle at 20% 20%, rgba(255,42,42,0.06), transparent 40%), #050505",
      }}
    >
      <div style={{ maxWidth: layout.narrowWidth, margin: "0 auto" }}>
        <div style={{ ...sectionHeaderStyles.wrap, marginBottom: "2.1rem" }}>
          <p
            style={sectionHeaderStyles.eyebrow}
          >
            Resume
          </p>
          <h1 style={{ ...sectionHeaderStyles.title, fontSize: "clamp(2.2rem, 5vw, 3rem)" }}>
            My Resume
          </h1>
          <p style={sectionHeaderStyles.body}>
            View or download my resume.
          </p>
        </div>

        {available === null ? (
          <p className="route-message" role="status">Checking résumé availability…</p>
        ) : !available ? (
          <p className="route-message" role="alert">
            The résumé PDF is unavailable. <Link to="/contact">Contact me for a copy</Link>.
          </p>
        ) : (
          <>
            <div
              style={{
                ...getSurfaceStyles(),
                overflow: "hidden",
              }}
            >
              <iframe
                src={`${resumeSrc}#toolbar=0&navpanes=0&scrollbar=1`}
                title="Sarthak Chaudhari resume"
                style={{
                  width: "100%",
                  height: "78vh",
                  border: "none",
                  background: "#111",
                }}
              />
            </div>

            <div
              style={{
                display: "flex",
                justifyContent: "center",
                gap: "14px",
                flexWrap: "wrap",
                marginTop: "24px",
              }}
            >
              <a href={resumeSrc} target="_blank" rel="noreferrer" style={secondaryAction}>
                <ExternalLink size={18} />
                Open PDF
              </a>
              <a href={resumeSrc} download="Sarthak_Resume.pdf" style={primaryAction}>
                <FileDown size={18} />
                Download
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

const primaryAction = {
  ...getButtonStyles("primary"),
};

const secondaryAction = {
  ...getButtonStyles("secondary"),
};
