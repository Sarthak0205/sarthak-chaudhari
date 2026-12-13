// src/ui/Section.jsx
import { useReducedMotion, motion as Motion } from "framer-motion";
import { colors, sectionStyles } from "./theme";

export default function Section({ children, id, style }) {
  const reduced = useReducedMotion();
  return (
    <Motion.section
      id={id}
      style={{
        ...sectionStyles.base,
        backgroundColor: colors.background,
        color: colors.text,
        ...style,
      }}
      initial={reduced ? false : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35 }}
    >
      {children}
    </Motion.section>
  );
}
