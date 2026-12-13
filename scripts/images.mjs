import { execFileSync } from "node:child_process";
import { mkdirSync } from "node:fs";
import { variantPath, variants } from "../src/data/images.js";

mkdirSync("public/responsive", { recursive: true });
for (const [src, widths] of Object.entries(variants)) {
  for (const width of widths) {
    execFileSync("cwebp", [
      "-quiet", "-resize", String(width), "0", "-q", width <= 64 ? "75" : "88",
      "public" + src, "-o", "public" + variantPath(src, width),
    ]);
  }
}
