"use client"

import { useState, useRef } from "react"
import type React from "react"
import { Send, Linkedin, Twitter } from "lucide-react"
import emailjs from "@emailjs/browser"

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement | null>(null)
  const [formData, setFormData] = useState({
    user_name: "",
    user_email: "",
    subject: "",
    message: "",
  })

  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState("")
  const [submitError, setSubmitError] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitMessage("")
    setSubmitError(false)

    try {
      const serviceId = "service_l2n6zvj"
      const templateId = "template_7k3mx64"
      const publicKey = "EXjW7JD2MiMNj_SfN"

      await emailjs.sendForm(serviceId, templateId, formRef.current!, publicKey)

      setSubmitMessage("Your message has been sent successfully!")
      setFormData({ user_name: "", user_email: "", subject: "", message: "" })

      // Clear success message after 5 seconds
      setTimeout(() => setSubmitMessage(""), 5000)
    } catch (error) {
      console.error("Failed to send email:", error)
      setSubmitError(true)
      setSubmitMessage("I couldn’t receive your message. Please try LinkedIn or X instead.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="section bg-[#121212] text-white" id="contact">
      <div className="container max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="section-heading">Contact</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold mb-6">Get in Touch</h3>
            <p className="text-white/70 mb-8">
              The easiest way to reach me is on LinkedIn or X. You can also use the form here.
            </p>

            <div className="space-y-6">
              <a className="flex items-center gap-4 hover:text-primary" href="https://www.linkedin.com/in/adanfr/">
                <Linkedin className="w-5 h-5 text-primary" />
                LinkedIn · Adán Flores Ramírez
              </a>
              <a className="flex items-center gap-4 hover:text-primary" href="https://x.com/adanfloresMX">
                <Twitter className="w-5 h-5 text-primary" />
                X (Twitter) · @adanfloresMX
              </a>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">Send Me A Message</h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-4" id="contact-form">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <input
                    type="text"
                    name="user_name"
                    placeholder="Your Name"
                    value={formData.user_name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg focus:outline-none focus:border-primary transition-colors text-white"
                  />
                </div>
                <div>
                  <input
                    type="email"
                    name="user_email"
                    placeholder="Your Email"
                    value={formData.user_email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg focus:outline-none focus:border-primary transition-colors text-white"
                  />
                </div>
              </div>

              <div>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg focus:outline-none focus:border-primary transition-colors text-white"
                />
              </div>

              <div>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-[#1a1a1a] border border-[#333] rounded-lg focus:outline-none focus:border-primary transition-colors resize-none text-white"
                ></textarea>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="px-6 py-3 bg-primary hover:bg-primary-700 text-white rounded-full transition-colors flex items-center gap-2"
              >
                {isSubmitting ? "Sending..." : "Send Message"}
                <Send size={16} />
              </button>

              {submitMessage && (
                <div className={`mt-4 ${submitError ? "text-red-500" : "text-green-400"}`}>{submitMessage}</div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
