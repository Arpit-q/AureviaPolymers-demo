import { HeroSection } from "@/components/home/hero-section"
import { ServicesOverview } from "@/components/home/services-overview"
import { ProductsPreview } from "@/components/home/products-preview"
import { IndustriesServed } from "@/components/home/industries-served"
import { ManufacturingProcess } from "@/components/home/manufacturing-process"
import { QualityAssurance } from "@/components/home/quality-assurance"
import { CTASection } from "@/components/home/cta-section"

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesOverview />
      <ProductsPreview />
      <IndustriesServed />
      <ManufacturingProcess />
      <QualityAssurance />
      <CTASection />
    </>
  )
}
