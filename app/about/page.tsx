import type { Metadata } from "next"
import AboutSection from "@/components/about-section"

export const metadata: Metadata = {
  title: "About",
  description:
    "About Adán Flores Ramírez, Member of Technical Staff (Engineering) at Physical Intelligence (π) working on robot reliability, hardware-software integration, and learned policy performance.",
  alternates: { canonical: "/about" },
}

export default function AboutPage() {
  return (
    <div className="pt-24">
      <AboutSection />
    </div>
  )
}
