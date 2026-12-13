import { motion as Motion, useReducedMotion } from "framer-motion";

export default function Reveal({ children, delay = 0 }) {
  const reducedMotion = useReducedMotion();
  return (
    <Motion.div
      initial={reducedMotion ? false : { opacity: 0.85, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, delay: reducedMotion ? 0 : delay, ease: "easeOut" }}
    >
      {children}
    </Motion.div>
  );
}
