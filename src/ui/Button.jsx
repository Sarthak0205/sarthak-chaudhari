// src/ui/Button.jsx
import { useReducedMotion, motion } from "framer-motion";
import { getButtonStyles } from "./theme";

export default function Button({
  children,
  onClick,
  href,
  variant = "primary",
  style,
  ...props
}) {
  const reduced = useReducedMotion();
  const Comp = href ? motion.a : motion.button;

  return (
    <Comp
      {...props}
      href={href}
      onClick={onClick}
      style={{ ...getButtonStyles(variant), ...style }}
      whileHover={reduced ? false : { y: -2 }}
      whileTap={reduced ? false : { scale: 0.985 }}
    >
      {children}
    </Comp>
  );
}
