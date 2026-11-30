import { brandCard } from "@/lib/brand-card";

/** X profile header, 1500x500. Download from /brand/x-header. */
export function GET() {
  return brandCard(1500, 500, "header");
}
