"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { CheckCircle, Upload } from "lucide-react"

const materialOptions = [
  "ABS",
  "PP (Polypropylene)",
  "PE (Polyethylene)",
  "PC (Polycarbonate)",
  "Nylon (PA)",
  "PBT",
  "POM (Acetal)",
  "PC/ABS Blend",
  "TPE/TPU",
  "Other / Not Sure",
]

export function ContactForm() {
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In production, this would submit to an API
    setIsSubmitted(true)
  }

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setFileName(file.name)
    }
  }

  if (isSubmitted) {
    return (
      <div className="mt-8 text-center py-12">
        <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/10 text-accent">
          <CheckCircle className="h-8 w-8" />
        </div>
        <h3 className="text-xl font-semibold text-foreground">Quote Request Received</h3>
        <p className="mt-2 text-muted-foreground max-w-md mx-auto">
          Thank you for your inquiry. Our team will review your requirements and respond within 24 business hours.
        </p>
        <Button
          onClick={() => setIsSubmitted(false)}
          variant="outline"
          className="mt-6"
        >
          Submit Another Request
        </Button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
      {/* Row 1: Name and Company */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="name">Your Name *</Label>
          <Input
            id="name"
            name="name"
            type="text"
            required
            placeholder="John Smith"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="company">Company Name *</Label>
          <Input
            id="company"
            name="company"
            type="text"
            required
            placeholder="Acme Manufacturing"
          />
        </div>
      </div>

      {/* Row 2: Email and Phone */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="email">Email Address *</Label>
          <Input
            id="email"
            name="email"
            type="email"
            required
            placeholder="john@company.com"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="phone">Phone Number</Label>
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+91 98765 43210"
          />
        </div>
      </div>

      {/* Row 3: Material and Quantity */}
      <div className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="material">Plastic Material Type</Label>
          <select
            id="material"
            name="material"
            className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            <option value="">Select material type</option>
            {materialOptions.map((material) => (
              <option key={material} value={material}>
                {material}
              </option>
            ))}
          </select>
        </div>
        <div className="space-y-2">
          <Label htmlFor="quantity">Production Quantity</Label>
          <Input
            id="quantity"
            name="quantity"
            type="text"
            placeholder="e.g., 5,000 - 10,000 units"
          />
        </div>
      </div>

      {/* File Upload */}
      <div className="space-y-2">
        <Label htmlFor="file">Upload Design File (CAD, PDF, Images)</Label>
        <div className="relative">
          <input
            id="file"
            name="file"
            type="file"
            accept=".step,.stp,.iges,.igs,.stl,.pdf,.jpg,.jpeg,.png,.dwg"
            onChange={handleFileChange}
            className="sr-only"
          />
          <label
            htmlFor="file"
            className="flex items-center justify-center gap-2 w-full h-20 rounded-md border-2 border-dashed border-input bg-background px-3 py-2 text-sm text-muted-foreground cursor-pointer hover:border-accent hover:text-accent transition-colors"
          >
            <Upload className="h-5 w-5" />
            {fileName ? fileName : "Click to upload or drag and drop"}
          </label>
        </div>
        <p className="text-xs text-muted-foreground">
          Supported formats: STEP, IGES, STL, PDF, JPG, PNG, DWG (Max 10MB)
        </p>
      </div>

      {/* Additional Notes */}
      <div className="space-y-2">
        <Label htmlFor="notes">Additional Notes</Label>
        <Textarea
          id="notes"
          name="notes"
          rows={4}
          placeholder="Describe your project requirements, timeline, or any specific questions..."
        />
      </div>

      {/* Submit Button */}
      <Button
        type="submit"
        size="lg"
        className="w-full bg-accent hover:bg-accent/90 text-accent-foreground"
      >
        Request Quote
      </Button>

      <p className="text-xs text-center text-muted-foreground">
        By submitting this form, you agree to be contacted by our team regarding your inquiry.
      </p>
    </form>
  )
}
