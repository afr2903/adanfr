import type { Metadata } from "next"
import ContactSection from "@/components/contact-section"

export const metadata: Metadata = {
  title: "Contact",
  description: "Reach Adán Flores Ramírez (Engineering at Physical Intelligence) on LinkedIn, X, or via contact form.",
  alternates: { canonical: "/contact" },
}

export default function ContactPage() {
  return (
    <div className="pt-24">
      <ContactSection />
    </div>
  )
}
