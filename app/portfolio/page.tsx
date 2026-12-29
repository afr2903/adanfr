import type { Metadata } from "next"
import PortfolioSection from "@/components/portfolio-section"

export const metadata: Metadata = {
  title: "Portfolio & Research",
  description:
    "Robotics projects and research by Adán Flores Ramírez, including Physical Intelligence’s π₁, grounded LLM task planning (MICAI 2025), RoboCup@Home, and MIT FrED Factory.",
  alternates: { canonical: "/portfolio" },
}

export default function PortfolioPage() {
  return (
    <div className="pt-24">
      <PortfolioSection />
    </div>
  )
}
