import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Users, Cog, Building, Award } from "lucide-react"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "About Us | Aurevia Polymers",
  description: "Learn about Aurevia Polymers, a leading plastic injection molding company founded in 2017 in Maharashtra, India. Meet our team and discover our manufacturing capabilities.",
}

const stats = [
  { value: "2017", label: "Year Founded" },
  { value: "45+", label: "Industrial Clients" },
  { value: "6", label: "Molding Machines" },
  { value: "20+", label: "Team Members" },
]

const capabilities = [
  {
    icon: Cog,
    title: "Modern Equipment",
    description: "6 injection molding machines ranging from 50 to 250 tons, capable of producing components of varying sizes and complexity.",
  },
  {
    icon: Building,
    title: "Purpose-Built Facility",
    description: "10,000 sq. ft. manufacturing facility in Bhiwandi Industrial Area with climate control and organized workflow.",
  },
  {
    icon: Users,
    title: "Skilled Workforce",
    description: "18-22 technicians and operators trained in precision manufacturing, quality control, and process optimization.",
  },
  {
    icon: Award,
    title: "Quality Focus",
    description: "ISO 9001:2015 certified processes with dedicated quality inspection team and modern measuring equipment.",
  },
]

export default function AboutPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl text-balance">
            About Aurevia Polymers
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            A trusted plastic injection molding partner for industrial product manufacturers since 2017.
          </p>
        </div>
      </section>

      {/* Company Introduction */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
                Manufacturing Excellence in Plastic Components
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Aurevia Polymers Pvt. Ltd. is a plastic injection molding company based in Bhiwandi Industrial Area, Maharashtra, India. We specialize in manufacturing high-quality plastic components for industrial and consumer product manufacturers.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Our focus is on providing consistent quality, reliable production capacity, and engineering collaboration with OEM clients. We support manufacturers and startups developing products that require precision plastic components.
              </p>
              
              {/* Stats */}
              <div className="mt-8 grid grid-cols-2 gap-6 sm:grid-cols-4">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="text-2xl font-bold text-primary">{stat.value}</p>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/factory.jpg"
                alt="Aurevia Polymers manufacturing facility"
                fill
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Founder Story */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="lg:order-2">
              <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
                Our Founder{"'"}s Story
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Aurevia Polymers was established in 2017 by mechanical engineer Arjun Mehta, who spent nearly a decade working in the plastic components manufacturing sector.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                During his career, he observed that many small and mid-sized product companies struggled to find reliable plastic component suppliers capable of producing consistent quality in moderate production volumes.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                To address this gap, he founded Aurevia Polymers with a small injection molding facility focused on custom plastic components, prototype production, and small-to-medium batch manufacturing. Starting with two injection molding machines, the company gradually expanded its capabilities.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Today, Aurevia Polymers operates as a trusted manufacturing partner for product manufacturers seeking reliable plastic component production.
              </p>
            </div>
            
            <div className="lg:order-1">
              <div className="relative aspect-square overflow-hidden rounded-2xl shadow-lg max-w-md mx-auto">
                <Image
                  src="/images/founder.jpg"
                  alt="Arjun Mehta, Founder of Aurevia Polymers"
                  fill
                  className="object-cover"
                />
              </div>
              <div className="mt-4 text-center max-w-md mx-auto">
                <p className="font-semibold text-foreground">Arjun Mehta</p>
                <p className="text-sm text-muted-foreground">Founder & Managing Director</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
              Manufacturing Capabilities
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Our facility and team are equipped to handle diverse manufacturing requirements
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {capabilities.map((item, index) => (
              <div key={index} className="text-center p-6 rounded-xl bg-background border border-border">
                <div className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground">
                  <item.icon className="h-7 w-7" />
                </div>
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="bg-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
              <Image
                src="/images/team.jpg"
                alt="Aurevia Polymers team"
                fill
                className="object-cover"
              />
            </div>
            
            <div>
              <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
                Our Team
              </h2>
              <p className="mt-6 text-muted-foreground leading-relaxed">
                Our team of 18-22 skilled professionals brings together expertise in injection molding operations, mold setup, quality inspection, and process engineering.
              </p>
              <p className="mt-4 text-muted-foreground leading-relaxed">
                Each team member undergoes comprehensive training in our processes and quality standards. We invest in continuous skill development to ensure our workforce stays current with manufacturing best practices.
              </p>
              <ul className="mt-6 space-y-3">
                <li className="flex items-center gap-3 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Production operators and machine technicians
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Quality control inspectors
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Process engineers
                </li>
                <li className="flex items-center gap-3 text-foreground">
                  <span className="h-2 w-2 rounded-full bg-accent" />
                  Mold maintenance specialists
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Partner With Us
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our growing list of satisfied industrial clients. Let{"'"}s discuss how Aurevia Polymers can support your manufacturing needs.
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
