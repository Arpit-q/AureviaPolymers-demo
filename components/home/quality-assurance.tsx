import Image from "next/image"
import { Shield, Award, CheckCircle } from "lucide-react"

const qualityPoints = [
  "ISO 9001:2015 certified manufacturing processes",
  "100% dimensional inspection on critical components",
  "Material traceability and compliance documentation",
  "Continuous improvement through quality audits",
]

export function QualityAssurance() {
  return (
    <section className="bg-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
            <Image
              src="/images/quality-inspection.jpg"
              alt="Quality inspection process"
              fill
              className="object-cover"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
              Committed to Quality Excellence
            </h2>
            <p className="mt-4 text-lg text-muted-foreground leading-relaxed">
              Every component we manufacture undergoes rigorous quality control processes to ensure it meets the highest industry standards and your exact specifications.
            </p>

            <ul className="mt-8 space-y-4">
              {qualityPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-3">
                  <CheckCircle className="h-6 w-6 text-accent shrink-0 mt-0.5" />
                  <span className="text-foreground">{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-6">
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-secondary">
                <Shield className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">ISO 9001:2015</p>
                  <p className="text-xs text-muted-foreground">Certified</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-4 py-3 rounded-lg bg-secondary">
                <Award className="h-8 w-8 text-primary" />
                <div>
                  <p className="text-sm font-semibold text-foreground">Material Compliance</p>
                  <p className="text-xs text-muted-foreground">Verified</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
