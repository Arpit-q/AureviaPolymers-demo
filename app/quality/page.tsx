import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Shield, Award, FileCheck, Microscope, Scale, Package, CheckCircle } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Quality & Certifications | Aurevia Polymers",
  description: "ISO 9001:2015 certified plastic injection molding with rigorous quality control processes. Learn about our quality standards and certifications.",
}

const qualitySteps = [
  {
    icon: FileCheck,
    title: "Incoming Material Inspection",
    description: "All raw materials are inspected and tested upon receipt to ensure they meet specifications before entering production.",
  },
  {
    icon: Microscope,
    title: "In-Process Quality Control",
    description: "Continuous monitoring during production with regular sampling and dimensional checks to maintain consistency.",
  },
  {
    icon: Scale,
    title: "Final Inspection",
    description: "100% visual inspection and statistical sampling for dimensional accuracy before components are approved for shipment.",
  },
  {
    icon: Package,
    title: "Packaging & Documentation",
    description: "Proper packaging to prevent damage during transit, accompanied by complete quality documentation and traceability records.",
  },
]

const certifications = [
  {
    title: "ISO 9001:2015",
    description: "Quality Management System certification ensuring consistent processes and continuous improvement.",
    icon: Shield,
  },
  {
    title: "Material Compliance",
    description: "All materials sourced from certified suppliers with full material certificates and test reports available.",
    icon: Award,
  },
]

const standards = [
  "Statistical Process Control (SPC) monitoring",
  "First Article Inspection (FAI) for new products",
  "Gage R&R studies for measurement systems",
  "Regular calibration of all measuring instruments",
  "Non-conformance tracking and corrective action",
  "Documented procedures for all processes",
  "Regular internal quality audits",
  "Customer feedback integration",
]

export default function QualityPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl text-balance">
            Quality & Certifications
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            Our commitment to quality is embedded in every step of our manufacturing process. We maintain the highest standards to deliver consistent, reliable plastic components.
          </p>
        </div>
      </section>

      {/* Quality Process Section */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
              Quality Inspection Process
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              A systematic approach to ensuring every component meets your specifications
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {qualitySteps.map((step, index) => (
              <div key={index} className="text-center">
                <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <step.icon className="h-8 w-8" />
                </div>
                <div className="text-sm text-accent font-semibold mb-2">Step {index + 1}</div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/quality-inspection.jpg"
                alt="Quality inspection at Aurevia Polymers"
                fill
                className="object-cover"
              />
            </div>

            {/* Content */}
            <div>
              <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
                Certifications & Standards
              </h2>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our quality management system is certified to international standards, providing you with confidence in our manufacturing processes and product quality.
              </p>

              <div className="mt-8 space-y-6">
                {certifications.map((cert, index) => (
                  <div key={index} className="flex gap-4 p-4 rounded-xl bg-card border border-border">
                    <div className="shrink-0 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                      <cert.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-foreground">
                        {cert.title}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-1">
                        {cert.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Manufacturing Standards Section */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
                Manufacturing Quality Standards
              </h2>
              <p className="mt-4 text-lg text-muted-foreground">
                Our quality framework encompasses comprehensive practices across all operations
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {standards.map((standard, index) => (
                <div key={index} className="flex items-center gap-3 p-4 rounded-lg bg-secondary">
                  <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                  <span className="text-foreground">{standard}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Quality You Can Count On
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Partner with a manufacturer that prioritizes quality at every step. Contact us to learn more about our quality processes.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
