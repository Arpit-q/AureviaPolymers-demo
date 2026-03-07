import { Cpu, Package, Home, Car, ShoppingBag } from "lucide-react"

const industries = [
  {
    icon: Cpu,
    name: "Electronics",
    description: "Enclosures, housings, and precision components for electronic devices",
  },
  {
    icon: Package,
    name: "Packaging",
    description: "Caps, closures, containers, and custom packaging solutions",
  },
  {
    icon: Home,
    name: "Home Appliances",
    description: "Knobs, handles, housings, and internal components for appliances",
  },
  {
    icon: Car,
    name: "Automotive",
    description: "Clips, fasteners, interior trim, and under-hood components",
  },
  {
    icon: ShoppingBag,
    name: "Consumer Products",
    description: "Custom plastic parts for consumer goods and lifestyle products",
  },
]

export function IndustriesServed() {
  return (
    <section className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Industries We Serve
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Trusted manufacturing partner across multiple industrial sectors
          </p>
        </div>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          {industries.map((industry, index) => (
            <div
              key={index}
              className="text-center group"
            >
              <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-secondary text-primary transition-colors group-hover:bg-accent group-hover:text-accent-foreground">
                <industry.icon className="h-8 w-8" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {industry.name}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {industry.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
