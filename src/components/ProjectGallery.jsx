import { useState } from "react";
import { ExternalLink } from "lucide-react";
import { colors, radius } from "../ui/theme";
import ResponsiveImage from "../ui/ResponsiveImage";

// Reserve the original aspect ratio while the selected WebP is downloading.
const ratios = {
  "/images/projects/recovery-decision.jpg": "1280 / 768",
  "/images/projects/cinesense-recommendations.jpg": "1360 / 814",
  "/images/projects/trainwise-dashboard.png": "2880 / 1632",
  "/images/projects/trainwise-guidance.png": "2880 / 1628",
  "/images/projects/trainwise-recovery.png": "2880 / 1632",
  "/images/projects/trainwise-analytics.png": "2880 / 1622",
  "/images/projects/trainwise-architecture.png": "1536 / 1024",
  "/images/studyflow.png": "2880 / 1612",
  "/images/projects/sweta-inquiries.svg": "800 / 400",
};

export default function ProjectGallery({ project }) {
  const [activeGalleryIndex, setActiveGalleryIndex] = useState(0);

  const hasGallery = project.gallery && project.gallery.length > 0;
  const currentImage = hasGallery
    ? project.gallery[activeGalleryIndex].image
    : project.image;
  const currentCaption = hasGallery
    ? project.gallery[activeGalleryIndex].caption
    : null;

  return (
    <div
      style={{
        flex: "0 0 auto",
        borderRadius: "14px",
        overflow: "hidden",
        border: "1px solid rgba(255, 255, 255, 0.08)",
        background: "#020203",
        boxShadow: "0 12px 30px rgba(0, 0, 0, 0.6)",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#050507",
        }}
      >
        <ResponsiveImage
          sizes="(max-width: 960px) 90vw, 910px"
          src={currentImage}
          alt={hasGallery ? `${project.title} – ${project.gallery[activeGalleryIndex].title}` : project.imageAlt || `${project.title} detailed visual`}
          style={{
            width: "100%",
            height: "auto",
            aspectRatio: ratios[currentImage],
            maxHeight: "440px",
            objectFit: "contain",
            display: "block",
          }}
        />
      </div>

      {/* Gallery Switcher if available */}
      {hasGallery && (
        <div
          style={{
            padding: "12px 16px",
            background: "rgba(255, 255, 255, 0.02)",
            borderTop: "1px solid rgba(255, 255, 255, 0.06)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            {project.gallery.map((item, idx) => {
              const isActive = idx === activeGalleryIndex;
              return (
                <button
                  key={item.title}
                  type="button"
                  onClick={() => setActiveGalleryIndex(idx)}
                  aria-label={`View ${item.title} screenshot`}
                  aria-pressed={isActive}
                  style={{
                    minHeight: "44px",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "4px 10px 4px 6px",
                    borderRadius: radius.pill,
                    border: isActive
                      ? "1px solid rgba(255, 42, 42, 0.6)"
                      : "1px solid rgba(255, 255, 255, 0.08)",
                    background: isActive
                      ? "rgba(255, 42, 42, 0.16)"
                      : "rgba(255, 255, 255, 0.03)",
                    color: isActive ? "#ffffff" : "#b0b0b0",
                    fontSize: "0.8rem",
                    fontWeight: isActive ? 700 : 500,
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  <ResponsiveImage sizes="24px"
                    src={item.image}
                    alt=""
                    aria-hidden="true"
                    style={{
                      width: "24px",
                      height: "18px",
                      objectFit: "cover",
                      borderRadius: "4px",
                      border: isActive
                        ? "1px solid rgba(255, 42, 42, 0.5)"
                        : "1px solid rgba(255, 255, 255, 0.1)",
                    }}
                  />
                  {item.title}
                </button>
              );
            })}
          </div>
          {currentCaption && (
            <p
              style={{
                margin: 0,
                color: colors.textSoft,
                fontSize: "0.82rem",
                fontStyle: "italic",
              }}
            >
              {currentCaption}
            </p>
          )}
        </div>
      )}
      <a
        className="case-image-link"
        href={currentImage}
        target="_blank"
        rel="noreferrer"
      >
        Open full-size image <ExternalLink size={14} aria-hidden="true" />
      </a>
    </div>
  );
}
