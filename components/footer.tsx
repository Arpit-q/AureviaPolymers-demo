import Link from "next/link"
import { Mail, Phone, MapPin } from "lucide-react"

const footerLinks = {
  services: [
    { href: "/services#injection-molding", label: "Injection Molding" },
    { href: "/services#custom-components", label: "Custom Components" },
    { href: "/services#prototype", label: "Prototype Development" },
    { href: "/services#batch-production", label: "Batch Production" },
  ],
  company: [
    { href: "/about", label: "About Us" },
    { href: "/quality", label: "Quality & Certifications" },
    { href: "/industries", label: "Industries Served" },
    { href: "/products", label: "Product Gallery" },
  ],
  support: [
    { href: "/contact", label: "Contact Us" },
    { href: "/contact", label: "Request Quote" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-foreground">
                <span className="text-lg font-bold text-primary">A</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-semibold leading-tight">Aurevia</span>
                <span className="text-xs text-primary-foreground/70 leading-tight">Polymers Pvt. Ltd.</span>
              </div>
            </div>
            <p className="text-sm text-primary-foreground/80 leading-relaxed mb-6">
              Manufacturing high-quality plastic components for industrial and consumer product manufacturers since 2017.
            </p>
            <div className="space-y-3">
              <div className="flex items-start gap-3 text-sm">
                <MapPin className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-primary-foreground/80">Bhiwandi Industrial Area, Maharashtra, India</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-primary-foreground/80">+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Mail className="h-5 w-5 shrink-0 text-accent" />
                <span className="text-primary-foreground/80">info@aureviapolymers.com</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Services</h3>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-semibold mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link, index) => (
                <li key={index}>
                  <Link href={link.href} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-primary-foreground/60">
              © {new Date().getFullYear()} Aurevia Polymers Pvt. Ltd. All rights reserved.
            </p>
            <p className="text-sm text-primary-foreground/60">
              ISO 9001:2015 Certified Manufacturer
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
