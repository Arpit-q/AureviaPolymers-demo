"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ChevronDown } from "lucide-react"

const productPreviews = [
  { src: "/images/product-1.jpg", alt: "Electronic enclosure" },
  { src: "/images/product-2.jpg", alt: "Packaging cap" },
  { src: "/images/product-3.jpg", alt: "Appliance knob" },
  { src: "/images/product-4.jpg", alt: "Automotive clip" },
]

export function HeroSection() {
  return (
    <section className="relative bg-gradient-to-b from-background to-secondary/30 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 py-16 lg:px-8 lg:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left: Headline and Description */}
          <div className="lg:col-span-5 animate-fade-in">
            <h1 className="text-3xl font-bold tracking-tight text-primary sm:text-4xl lg:text-5xl text-balance">
              Precision Plastic Injection Molding for Industrial Product Manufacturers
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
              Manufacturing high-quality plastic components for electronics, appliances, packaging, and industrial applications.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Link href="/contact">Request Quote</Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Link href="/products">Explore Products</Link>
              </Button>
            </div>
            
            {/* Stats */}
            <div className="mt-12 grid grid-cols-3 gap-6 border-t border-border pt-8">
              <div>
                <p className="text-2xl font-bold text-primary">45+</p>
                <p className="text-sm text-muted-foreground">Industrial Clients</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">6</p>
                <p className="text-sm text-muted-foreground">Molding Machines</p>
              </div>
              <div>
                <p className="text-2xl font-bold text-primary">2017</p>
                <p className="text-sm text-muted-foreground">Established</p>
              </div>
            </div>
          </div>

          {/* Center: Main Product Image */}
          <div className="lg:col-span-4 animate-fade-in-up">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-card shadow-xl">
              <Image
                src="/images/hero-component.jpg"
                alt="Precision molded plastic component"
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>

          {/* Right: Product Previews Grid */}
          <div className="lg:col-span-3">
            <div className="grid grid-cols-2 gap-3">
              {productPreviews.map((product, index) => (
                <div
                  key={index}
                  className="relative aspect-square overflow-hidden rounded-lg bg-card shadow-md transition-transform hover:scale-105 animate-fade-in"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <Image
                    src={product.src}
                    alt={product.alt}
                    fill
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="mt-16 flex flex-col items-center text-muted-foreground animate-bounce">
          <span className="text-sm">Explore Our Capabilities</span>
          <ChevronDown className="h-5 w-5 mt-1" />
        </div>
      </div>
    </section>
  )
}
