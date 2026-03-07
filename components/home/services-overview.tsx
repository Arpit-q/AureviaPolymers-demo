import Link from "next/link"
import { Settings, Package, Lightbulb, Boxes } from "lucide-react"

const services = [
  {
    icon: Settings,
    title: "Injection Molding",
    description: "High-precision plastic injection molding using state-of-the-art machines for consistent quality components.",
  },
  {
    icon: Package,
    title: "Custom Molded Parts",
    description: "Tailored plastic components designed to meet your exact specifications and industry requirements.",
  },
  {
    icon: Lightbulb,
    title: "Prototype Development",
    description: "Rapid prototyping services to validate your designs before full-scale production begins.",
  },
  {
    icon: Boxes,
    title: "Batch Production",
    description: "Scalable manufacturing from small batches to high-volume production runs with consistent quality.",
  },
]

export function ServicesOverview() {
  return (
    <section className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Manufacturing Capabilities
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Comprehensive plastic injection molding services for industrial manufacturers
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <div
              key={index}
              className="group rounded-xl bg-background p-6 shadow-sm border border-border transition-all hover:shadow-md hover:-translate-y-1"
            >
              <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-secondary text-primary group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                <service.icon className="h-6 w-6" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {service.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/services"
            className="inline-flex items-center text-sm font-medium text-accent hover:text-accent/80 transition-colors"
          >
            Learn more about our services
            <span className="ml-2">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
