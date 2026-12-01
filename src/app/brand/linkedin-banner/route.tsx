import { brandCard } from "@/lib/brand-card";

/** LinkedIn profile banner, 1584x396. Content sits right of the avatar overlap. */
export function GET() {
  return brandCard(1584, 396, "linkedin");
}
