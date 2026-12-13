import ResponsiveImage from "../ui/ResponsiveImage";
// Keep the original introduction as a single non-blocking accent on the navbar.
export function Logo({ size = 42 }) {
  return (
    <ResponsiveImage sizes={`${size}px`}
      className="intro-logo"
      src="/logo.png"
      alt="Sarthak Chaudhari Logo"
      width={size}
      height={size}
      style={{ objectFit: "contain" }}
    />
  );
}
