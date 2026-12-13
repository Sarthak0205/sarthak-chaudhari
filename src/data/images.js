// Shared by the browser and the optional cwebp regeneration script.
export const variants = {
  "/logo.png": [96],
  "/assets/Myself.webp": [160, 320, 480],
  "/images/projects/recovery-decision.jpg": [480, 800],
  "/images/projects/cinesense-recommendations.jpg": [480, 800],
  "/images/studyflow.png": [480, 800, 1280],
  "/images/projects/trainwise-dashboard.png": [64, 480, 800, 1280],
  "/images/projects/trainwise-guidance.png": [64, 480, 800, 1280],
  "/images/projects/trainwise-analytics.png": [64, 480, 800, 1280],
  "/images/projects/trainwise-recovery.png": [64, 480, 800, 1280],
  "/images/projects/trainwise-architecture.png": [64, 480, 800, 1280],
  "/images/credentials/programming-in-java.png": [480, 960, 1600],
};

export function variantPath(src, width) {
  const name = src.split("/").pop().split(".")[0];
  return `/responsive/${name}-${width}.webp`;
}
