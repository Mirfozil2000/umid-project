"use client"

import { useEffect, useState } from "react"

export function Methodology() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const steps = [
    {
      number: "01",
      title: "Attract",
      description:
        "We craft custom acquisition strategies across Meta, Google, TikTok, and SEO to reach your ideal customers at scale.",
      items: ["Paid Social & Search", "SEO Optimization", "Landing Pages"],
    },
    {
      number: "02",
      title: "Convert",
      description:
        "From email sequences to CRO and design, we nurture visitors into first-time buyers through thoughtful content.",
      items: ["Email & SMS Flows", "CRO & Design", "Content Marketing"],
    },
    {
      number: "03",
      title: "Retain",
      description: "Build loyalty programs and retention ads that keep customers coming back and increase AOV and LTV.",
      items: ["Email & SMS", "Loyalty Programs", "Retention Ads"],
    },
  ]

  return (
    <section id="methodology" className="py-20 md:py-32 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isLoaded ? "animate-fadeInUp" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">The Forge Methodology</h2>
          <p className="text-lg text-muted-foreground">Attract. Convert. Retain.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`bg-background p-8 rounded-2xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300 ${
                isLoaded ? "animate-fadeInUp" : "opacity-0"
              }`}
              style={{
                animationDelay: isLoaded ? `${(index + 1) * 0.15}s` : "0s",
              }}
            >
              <div className="text-5xl font-bold text-primary/30 group-hover:text-primary/50 transition-colors mb-4">
                {step.number}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-4">{step.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">{step.description}</p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {step.items.map((item, i) => (
                  <li key={i} className="hover:text-primary transition-colors">
                    • {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
