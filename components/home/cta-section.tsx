import Link from "next/link"
import { Button } from "@/components/ui/button"

export function CTASection() {
  return (
    <section className="bg-secondary py-16 lg:py-24">
      <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
        <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
          Need Plastic Components Manufactured?
        </h2>
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
          Get a detailed quote for your plastic injection molding requirements. Our team is ready to discuss your project.
        </p>
        <div className="mt-8">
          <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
            <Link href="/contact">Request Quote</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
