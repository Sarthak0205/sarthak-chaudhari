import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { metadata } from "../data/metadata";

export default function RouteMetadata() {
  const { pathname } = useLocation();
  useLayoutEffect(() => {
    const { title, tags, schema } = metadata(pathname);
    document.title = title;
    document.head.querySelectorAll("[data-route]").forEach(node => node.remove());
    for (const tag of tags) {
      const node = document.createElement(tag.rel ? "link" : "meta");
      node.dataset.route = "";
      for (const [key, value] of Object.entries(tag)) node.setAttribute(key, value);
      document.head.append(node);
    }
    if (schema) {
      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.dataset.route = "";
      script.textContent = schema;
      document.head.append(script);
    }
  }, [pathname]);
  return null;
}
