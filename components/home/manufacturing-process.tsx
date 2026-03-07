import { FileText, Cog, Search, Truck } from "lucide-react"

const steps = [
  {
    icon: FileText,
    step: "01",
    title: "Design & Mold Preparation",
    description: "Collaborate with our engineering team to finalize component designs and prepare precision molds.",
  },
  {
    icon: Cog,
    step: "02",
    title: "Injection Molding Process",
    description: "High-pressure injection of molten plastic into precision molds for consistent component production.",
  },
  {
    icon: Search,
    step: "03",
    title: "Quality Inspection",
    description: "Rigorous dimensional checks and quality testing to ensure every component meets specifications.",
  },
  {
    icon: Truck,
    step: "04",
    title: "Packaging & Delivery",
    description: "Secure packaging and timely delivery to your facility with full documentation and traceability.",
  },
]

export function ManufacturingProcess() {
  return (
    <section className="bg-secondary/30 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Our Manufacturing Process
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            A streamlined workflow ensuring quality at every stage
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="rounded-xl bg-card p-6 shadow-sm border border-border h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <step.icon className="h-6 w-6" />
                  </div>
                  <span className="text-3xl font-bold text-secondary">{step.step}</span>
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {step.description}
                </p>
              </div>
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
