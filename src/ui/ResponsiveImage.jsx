import { useState } from "react";
import { variants, variantPath } from "../data/images";

export default function ResponsiveImage({ src, alt, sizes, ...props }) {
  const [failure, setFailure] = useState(null);
  const widths = variants[src];
  const srcSet = failure?.src === src ? undefined : widths?.map(
    width => `${variantPath(src, width)} ${width}w`
  ).join(", ");

  if (failure?.src === src && failure.original) {
    return alt ? <span className="image-fallback" role="status">{alt} (image unavailable)</span> : null;
  }

  return (
    <img
      {...props}
      sizes={srcSet ? sizes : undefined}
      srcSet={srcSet}
      src={src}
      alt={alt}
      onError={() => setFailure({ src, original: !srcSet })}
    />
  );
}
