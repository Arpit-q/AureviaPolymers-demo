import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Cpu, Package, Home, Car, ShoppingBag, CheckCircle } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Industries Served | Aurevia Polymers",
  description: "Aurevia Polymers serves electronics, packaging, home appliances, automotive, and consumer products industries with precision plastic injection molding.",
}

const industries = [
  {
    icon: Cpu,
    name: "Electronics Manufacturing",
    description: "We manufacture precision plastic components for the electronics industry, including enclosures, housings, connectors, and internal structural parts. Our components meet the demanding requirements of electronic device manufacturers.",
    components: [
      "Device enclosures and housings",
      "Connector housings and insulators",
      "Internal mounting brackets",
      "Ventilation grilles and covers",
      "Battery compartments",
      "LED light guides",
    ],
    materials: "ABS, PC, PC/ABS blends, PBT",
  },
  {
    icon: Package,
    name: "Packaging Industry",
    description: "Our packaging components serve food, beverage, pharmaceutical, and consumer goods sectors. We produce closures, caps, containers, and dispensing systems that meet strict quality and safety standards.",
    components: [
      "Bottle caps and closures",
      "Tamper-evident seals",
      "Dispensing mechanisms",
      "Container lids",
      "Cosmetic packaging parts",
      "Child-resistant closures",
    ],
    materials: "HDPE, LDPE, PP, PET",
  },
  {
    icon: Home,
    name: "Home Appliances",
    description: "We supply plastic components for major home appliance manufacturers, producing parts that combine functionality with aesthetic appeal. Our components are designed for durability and user interaction.",
    components: [
      "Control knobs and dials",
      "Handles and grips",
      "Interior shelving components",
      "Door seals and gaskets",
      "Display bezels",
      "Structural brackets",
    ],
    materials: "PP, ABS, PA (Nylon), POM",
  },
  {
    icon: Car,
    name: "Automotive Components",
    description: "Our automotive plastic parts meet the stringent quality requirements of the automotive industry. We produce interior trim components, under-hood parts, and fastening systems for automotive OEMs and tier suppliers.",
    components: [
      "Interior trim clips",
      "Wire harness retainers",
      "Ventilation components",
      "Dashboard inserts",
      "Under-hood brackets",
      "Door panel clips",
    ],
    materials: "PA66, PBT, PP, POM",
  },
  {
    icon: ShoppingBag,
    name: "Consumer Products",
    description: "We partner with consumer product companies to manufacture plastic components for everyday items. From household goods to personal care products, we deliver components that enhance product quality.",
    components: [
      "Product housings",
      "Functional mechanisms",
      "Decorative elements",
      "Storage solutions",
      "Fasteners and clips",
      "Ergonomic grips",
    ],
    materials: "ABS, PP, PS, TPE",
  },
]

export default function IndustriesPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl text-balance">
            Industries We Serve
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            Trusted manufacturing partner for industrial and consumer product companies across multiple sectors.
          </p>
        </div>
      </section>

      {/* Industries Detail Sections */}
      {industries.map((industry, index) => (
        <section
          key={index}
          className={index % 2 === 0 ? "bg-card py-16 lg:py-20" : "bg-secondary/30 py-16 lg:py-20"}
        >
          <div className="mx-auto max-w-7xl px-4 lg:px-8">
            <div className="grid gap-8 lg:grid-cols-2 lg:items-start">
              {/* Left: Content */}
              <div>
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-primary-foreground mb-4">
                  <industry.icon className="h-7 w-7" />
                </div>
                <h2 className="text-2xl font-bold text-primary sm:text-3xl">
                  {industry.name}
                </h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                  {industry.description}
                </p>
                <div className="mt-6 inline-block px-4 py-2 bg-secondary rounded-lg">
                  <span className="text-sm font-medium text-foreground">Common Materials: </span>
                  <span className="text-sm text-muted-foreground">{industry.materials}</span>
                </div>
              </div>

              {/* Right: Components List */}
              <div className="rounded-xl bg-background p-6 shadow-sm border border-border">
                <h3 className="text-lg font-semibold text-foreground mb-4">
                  Example Components
                </h3>
                <ul className="space-y-3">
                  {industry.components.map((component, componentIndex) => (
                    <li key={componentIndex} className="flex items-center gap-3">
                      <CheckCircle className="h-5 w-5 text-accent shrink-0" />
                      <span className="text-foreground">{component}</span>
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
            Discuss Your Manufacturing Requirement
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Whatever industry you serve, our team is ready to support your plastic component needs. Let{"'"}s discuss how we can help.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
