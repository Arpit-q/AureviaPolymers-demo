"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const products = [
  {
    image: "/images/product-1.jpg",
    name: "Electronic Enclosure",
    material: "ABS Plastic",
    industry: "Electronics",
  },
  {
    image: "/images/product-2.jpg",
    name: "Packaging Cap",
    material: "HDPE",
    industry: "Packaging",
  },
  {
    image: "/images/product-3.jpg",
    name: "Appliance Knob",
    material: "PP Plastic",
    industry: "Home Appliances",
  },
  {
    image: "/images/product-4.jpg",
    name: "Automotive Clip",
    material: "Nylon",
    industry: "Automotive",
  },
  {
    image: "/images/product-5.jpg",
    name: "Industrial Connector",
    material: "PBT Plastic",
    industry: "Industrial",
  },
  {
    image: "/images/product-6.jpg",
    name: "Switch Housing",
    material: "PC/ABS Blend",
    industry: "Electronics",
  },
]

export function ProductsPreview() {
  return (
    <section className="bg-secondary/30 py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-3xl font-bold text-primary sm:text-4xl text-balance">
            Molded Components Gallery
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Precision-manufactured plastic components for diverse industrial applications
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-xl bg-card shadow-sm transition-all hover:shadow-lg"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              <div className="absolute bottom-0 left-0 right-0 p-4 text-card translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-lg font-semibold">{product.name}</h3>
                <p className="text-sm opacity-90">{product.material} • {product.industry}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/products">View Full Product Gallery</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
