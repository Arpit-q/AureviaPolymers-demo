import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, Settings, Package, Lightbulb, Boxes } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Injection Molding Services | Aurevia Polymers",
  description: "Comprehensive plastic injection molding services including custom components, prototype development, and batch production for industrial manufacturers.",
}

const services = [
  {
    id: "injection-molding",
    icon: Settings,
    title: "Plastic Injection Molding",
    description: "Our core manufacturing capability utilizes state-of-the-art injection molding machines to produce high-precision plastic components. With 6 machines of varying tonnage, we handle parts ranging from small intricate components to larger structural pieces.",
    image: "/images/service-injection.jpg",
    features: [
      "6 injection molding machines (50-250 ton capacity)",
      "Multiple material compatibility (ABS, PP, PE, Nylon, PC)",
      "Precision tolerances up to ±0.05mm",
      "Automated cycle monitoring for consistency",
      "Multi-cavity mold capability",
    ],
  },
  {
    id: "custom-components",
    icon: Package,
    title: "Custom Molded Components",
    description: "We work closely with your engineering team to develop custom plastic components tailored to your exact specifications. From concept to production, our team provides comprehensive support for your unique requirements.",
    image: "/images/service-custom.jpg",
    features: [
      "Design for manufacturability (DFM) consultation",
      "Material selection guidance",
      "Custom color matching and surface finishes",
      "Secondary operations (assembly, printing, plating)",
      "Dedicated project management",
    ],
  },
  {
    id: "prototype",
    icon: Lightbulb,
    title: "Prototype Development",
    description: "Validate your designs before committing to full production. Our rapid prototyping services help you test form, fit, and function with production-representative samples.",
    image: "/images/service-prototype.jpg",
    features: [
      "Rapid tooling for prototype molds",
      "Low-volume sample production",
      "Design iteration support",
      "Material testing and validation",
      "Fast turnaround times",
    ],
  },
  {
    id: "batch-production",
    icon: Boxes,
    title: "Batch Production",
    description: "From small batch orders to high-volume production runs, we scale our manufacturing to meet your needs. Our flexible production scheduling ensures timely delivery whether you need hundreds or tens of thousands of parts.",
    image: "/images/service-batch.jpg",
    features: [
      "Flexible order quantities (100 to 100,000+ units)",
      "Consistent quality across all batch sizes",
      "Inventory management options",
      "JIT delivery capabilities",
      "Volume pricing advantages",
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl text-balance">
            Injection Molding Services
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive plastic injection molding capabilities for industrial product manufacturers. From prototype to production, we deliver precision components with consistent quality.
          </p>
        </div>
      </section>

      {/* Services Detail Sections */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={index % 2 === 0 ? "bg-card py-16 lg:py-24" : "bg-secondary/30 py-16 lg:py-24"}
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className={`grid gap-12 lg:grid-cols-2 lg:items-center ${index % 2 === 1 ? "lg:grid-flow-dense" : ""}`}>
              {/* Image */}
              <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground mb-4">
                  <service.icon className="h-6 w-6" />
                </div>
                <h2 className="text-2xl font-bold text-primary sm:text-3xl">
                  {service.title}
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
                <ul className="mt-6 space-y-3">
                  {service.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0 mt-0.5" />
                      <span className="text-foreground text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* CTA Section */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Ready to Start Your Project?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Contact our team to discuss your plastic component manufacturing requirements and receive a detailed quotation.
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
