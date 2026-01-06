"use client"

import { useState } from "react"
import { ChevronDown } from "lucide-react"

export function WhyChooseUs() {
  const [openIndex, setOpenIndex] = useState(0)

  const reasons = [
    {
      title: "Tailored Strategy",
      description:
        "No cookie-cutter approaches. We customize every piece of copy and content for your brand while following a proven framework.",
    },
    {
      title: "Result-Driven Approach",
      description:
        "We focus on growth-oriented KPIs and transparent ROI tracking. Every strategy is measured against real business results.",
    },
    {
      title: "Long-term Partnership",
      description:
        "We're not looking for a one-quarter stand. We invest in relationships with clients we can truly grow with over years.",
    },
    {
      title: "Industry Expertise",
      description:
        "Over a decade of experience refining DTC marketing tactics specifically for e-commerce brands that sell.",
    },
    {
      title: "Transparent Communication",
      description:
        "Complete access to our internal task management. You'll know exactly what we're working on, down to the day.",
    },
  ]

  return (
    <section id="why-us" className="py-20 md:py-32 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Why Work With Us?</h2>
          <p className="text-lg text-muted-foreground">What sets Forge apart from other agencies</p>
        </div>

        <div className="space-y-4">
          {reasons.map((reason, index) => (
            <button
              key={index}
              onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
              className="w-full text-left p-6 border border-border rounded-xl hover:border-primary hover:bg-secondary/5 transition"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-foreground">{reason.title}</h3>
                <ChevronDown
                  size={20}
                  className={`text-primary transition-transform ${openIndex === index ? "rotate-180" : ""}`}
                />
              </div>
              {openIndex === index && (
                <p className="text-muted-foreground mt-4 leading-relaxed">{reason.description}</p>
              )}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
