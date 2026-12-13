import { projects } from "./projects.js";
import { internship } from "./experience.js";
import { credentials } from "./credentials.js";

const origin = "https://sarthak-chaudhari.vercel.app";
const name = "Sarthak Chaudhari";
const paper = credentials.find(item => item.type === "research-paper");

export const pages = new Map([
  ["/", {
    title: "Software Engineering Portfolio",
    description: "Computer Engineering student building full-stack applications and machine learning systems. Explore projects, research, experience and résumé.",
    schema: {
      "@type": "ProfilePage",
      mainEntity: {
        "@type": "Person", name, url: origin + "/",
        sameAs: ["https://github.com/Sarthak0205", "https://www.linkedin.com/in/sarthak-chaudhari/"],
      },
    },
  }],
  ["/projects", { title: "Projects", description: "Explore five engineering case studies with architecture decisions, implementation details, evaluation results and limitations." }],
  ["/experience", { title: "Experience", description: `${internship.role} at ${internship.company}, ${internship.duration}. Read about the work and view the internship certificate.` }],
  ["/skills", { title: "Technical Skills", description: "See how Sarthak uses frontend, backend, database and machine learning tools in specific projects." }],
  ["/credentials", {
    title: "Research and Credentials",
    description: "Read the IEEE publication on developer salary prediction and view the NPTEL Programming in Java certificate.",
    schema: {
      "@type": "ScholarlyArticle", headline: paper.title, url: paper.publicationUrl,
      identifier: `https://doi.org/${paper.doi}`, author: paper.authors.map(name => ({ "@type": "Person", name })),
      publisher: { "@type": "Organization", name: paper.publisher },
    },
  }],
  ["/resume", { title: "Résumé", description: "View or download Sarthak Chaudhari’s résumé covering engineering projects, education, skills and internship experience." }],
  ["/contact", { title: "Contact", description: "Contact Sarthak Chaudhari by email or find his GitHub and LinkedIn profiles." }],
  ...projects.map(project => [`/projects/${project.id}`, {
    title: project.title, description: project.shortDescription,
    image: project.image, alt: project.imageAlt || project.title,
  }]),
]);

export function metadata(pathname) {
  const path = pathname.replace(/\/+$/, "") || "/";
  const page = pages.get(path);
  const title = `${page?.title ?? "Page not found"} | ${name}`;
  const description = page?.description ?? "This portfolio page could not be found. Browse the projects or return to the homepage.";
  const canonical = page && origin + path;
  const preview = page?.image && !page.image.endsWith(".svg");
  const image = origin + (preview ? page.image : "/logo.png");
  const alt = preview ? page.alt : name + " logo";
  const tags = [
    { name: "description", content: description },
    { name: "robots", content: page ? "index,follow" : "noindex" },
  ];
  if (page) {
    tags.push(
      { rel: "canonical", href: canonical },
      ...Object.entries({ type: "website", title, description, url: canonical, image, "image:alt": alt, site_name: name })
        .map(([key, content]) => ({ property: "og:" + key, content })),
      ...Object.entries({ card: preview ? "summary_large_image" : "summary", title, description, image, "image:alt": alt })
        .map(([key, content]) => ({ name: "twitter:" + key, content })),
    );
  }
  const schema = page?.schema && JSON.stringify({ "@context": "https://schema.org", ...page.schema });
  return { title, canonical, tags, schema };
}
