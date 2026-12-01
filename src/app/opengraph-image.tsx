import { brandCard } from "@/lib/brand-card";

export const alt = "Acachete Labs: open-source infrastructure for the problems that don't have good tooling yet.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return brandCard(size.width, size.height, "og");
}
