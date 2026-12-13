import ResponsiveImage from "../ui/ResponsiveImage";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../ui/Button";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section id="about" className="profile-hero">
      <div className="profile-inner">
        <div className="profile-copy">
          <p className="profile-eyebrow">Vidyalankar Institute of Technology · <span>Class of 2027</span></p>
          <h1>Sarthak Chaudhari<span aria-hidden="true">.</span></h1>
          <p className="profile-lead">
            Computer Engineering student building <strong>full-stack applications</strong> and <strong>machine learning systems</strong>.
          </p>
          <p className="profile-summary">
            I use React, Node.js and PostgreSQL for web apps, and Python to rank recommendations and model payment retries.
          </p>
          <div className="profile-actions">
            <Button onClick={() => navigate("/projects")}>
              View Projects <ArrowUpRight size={17} aria-hidden="true" />
            </Button>
            <Button onClick={() => navigate("/resume")} variant="secondary">
              <FileText size={16} aria-hidden="true" /> Resume
            </Button>
            <Link to="/contact" className="profile-contact">
              <Mail size={17} aria-hidden="true" /> Contact
            </Link>
          </div>
        </div>
        <div className="profile-portrait">
          <ResponsiveImage fetchPriority="high" sizes="(max-width: 720px) 126px, (max-width: 1250px) 28vw, 380px" src="/assets/Myself.webp" alt="Sarthak Chaudhari" />
        </div>
      </div>
    </section>
  );
}
