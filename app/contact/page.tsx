import { Mail, Phone, MapPin, Clock } from "lucide-react"
import { ContactForm } from "@/components/contact/contact-form"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Contact Us | Aurevia Polymers",
  description: "Request a quote for plastic injection molding services. Contact Aurevia Polymers for custom plastic components, prototypes, and batch production.",
}

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    details: ["+91 98765 43210", "+91 22 2877 4500"],
  },
  {
    icon: Mail,
    title: "Email",
    details: ["info@aureviapolymers.com", "sales@aureviapolymers.com"],
  },
  {
    icon: MapPin,
    title: "Address",
    details: ["Plot No. 45, Sector 5", "Bhiwandi Industrial Area", "Maharashtra 421302, India"],
  },
  {
    icon: Clock,
    title: "Business Hours",
    details: ["Monday - Saturday", "9:00 AM - 6:00 PM IST"],
  },
]

export default function ContactPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl text-balance">
            Contact Us
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            Ready to discuss your plastic component manufacturing requirements? Get in touch with our team or submit a quote request.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-5">
            {/* Contact Information */}
            <div className="lg:col-span-2">
              <h2 className="text-2xl font-bold text-primary sm:text-3xl">
                Get in Touch
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our team is ready to assist you with your plastic injection molding requirements. Reach out through any of the following channels.
              </p>

              <div className="mt-8 space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex gap-4">
                    <div className="shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-primary">
                      <item.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{item.title}</h3>
                      {item.details.map((detail, detailIndex) => (
                        <p key={detailIndex} className="text-sm text-muted-foreground">
                          {detail}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Map */}
              <div className="mt-8 aspect-[4/3] rounded-xl overflow-hidden bg-secondary">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d60280.68073427697!2d73.03!3d19.28!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7bda1af799ba9%3A0x99de41ef68d0e5!2sBhiwandi%2C%20Maharashtra!5e0!3m2!1sen!2sin!4v1709820000000!5m2!1sen!2sin"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Aurevia Polymers Location"
                />
              </div>
            </div>

            {/* RFQ Form */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-background p-6 lg:p-8 shadow-sm border border-border">
                <h2 className="text-2xl font-bold text-primary sm:text-3xl">
                  Request a Quote
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Fill out the form below and our team will get back to you within 24 hours.
                </p>
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
