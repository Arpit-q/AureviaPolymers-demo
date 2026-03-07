"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState } from "react"

const categories = ["All", "Electronics", "Packaging", "Appliances", "Automotive", "Industrial"]

const products = [
  {
    image: "/images/product-1.jpg",
    name: "Electronic Enclosure",
    material: "ABS Plastic",
    industry: "Electronics",
    description: "Precision-molded housing for electronic devices with integrated mounting points and ventilation features.",
  },
  {
    image: "/images/product-2.jpg",
    name: "Packaging Cap",
    material: "HDPE",
    industry: "Packaging",
    description: "Leak-proof closure system for consumer and industrial packaging applications.",
  },
  {
    image: "/images/product-3.jpg",
    name: "Appliance Knob",
    material: "PP Plastic",
    industry: "Appliances",
    description: "Ergonomic control knob with textured grip surface for home appliances.",
  },
  {
    image: "/images/product-4.jpg",
    name: "Automotive Clip",
    material: "Nylon PA66",
    industry: "Automotive",
    description: "High-strength retaining clip for automotive interior trim and panel applications.",
  },
  {
    image: "/images/product-5.jpg",
    name: "Industrial Connector",
    material: "PBT Plastic",
    industry: "Industrial",
    description: "Rugged connector housing designed for harsh industrial environments.",
  },
  {
    image: "/images/product-6.jpg",
    name: "Switch Housing",
    material: "PC/ABS Blend",
    industry: "Electronics",
    description: "Flame-retardant switch enclosure meeting UL94 V-0 requirements.",
  },
  {
    image: "/images/product-7.jpg",
    name: "Cable Organizer",
    material: "ABS Plastic",
    industry: "Industrial",
    description: "Desktop cable management solution with multiple routing channels.",
  },
  {
    image: "/images/product-8.jpg",
    name: "Bottle Closure",
    material: "LDPE",
    industry: "Packaging",
    description: "Child-resistant closure with tamper-evident features for consumer products.",
  },
]

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("All")

  const filteredProducts = activeCategory === "All" 
    ? products 
    : products.filter(p => p.industry === activeCategory)

  return (
    <>
      {/* Hero Section */}
      <section className="bg-gradient-to-b from-background to-secondary/30 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-primary sm:text-4xl lg:text-5xl text-balance">
            Product Gallery
          </h1>
          <p className="mt-6 text-lg text-muted-foreground max-w-3xl mx-auto">
            Explore our portfolio of precision-molded plastic components manufactured for various industrial applications.
          </p>
        </div>
      </section>

      {/* Filter & Gallery */}
      <section className="bg-card py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeCategory === category
                    ? "bg-primary text-primary-foreground"
                    : "bg-secondary text-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Products Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {filteredProducts.map((product, index) => (
              <div
                key={index}
                className="group rounded-xl bg-background shadow-sm border border-border overflow-hidden transition-all hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <h3 className="text-lg font-semibold text-foreground">
                    {product.name}
                  </h3>
                  <p className="text-sm text-accent font-medium mt-1">
                    {product.material}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2 leading-relaxed">
                    {product.description}
                  </p>
                  <div className="mt-3 inline-block px-2 py-1 bg-secondary rounded text-xs text-muted-foreground">
                    {product.industry}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-secondary py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Need Custom Components?
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            We manufacture custom plastic components based on your designs and specifications. Share your requirements with us.
          </p>
          <div className="mt-8">
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground px-8">
              <Link href="/contact">Request Quote</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
