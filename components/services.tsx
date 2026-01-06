"use client"

import { useEffect, useState } from "react"

export function Services() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const services = [
    {
      number: "01",
      title: "Paid Advertising",
      description: "Meta, Google, TikTok, and programmatic ads to reach your ideal customers at scale.",
      icon: "📢",
    },
    {
      number: "02",
      title: "Email & SMS Marketing",
      description: "Klaviyo-powered sequences and flows to nurture and convert your audience.",
      icon: "📧",
    },
    {
      number: "03",
      title: "SEO & Content",
      description: "On-page, technical, and content SEO to drive organic traffic and visibility.",
      icon: "🔍",
    },
    {
      number: "04",
      title: "Website Design & CRO",
      description: "Conversion-optimized Shopify and WooCommerce stores that sell.",
      icon: "🎨",
    },
  ]

  return (
    <section id="services" className="py-20 md:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isLoaded ? "animate-fadeInUp" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Our Services</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            A complete suite of DTC marketing solutions designed to help your brand scale
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className={`p-8 border border-border rounded-2xl hover:border-primary hover:shadow-lg transition-all duration-300 group ${
                isLoaded ? "animate-fadeInUp" : "opacity-0"
              }`}
              style={{
                animationDelay: isLoaded ? `${(index + 1) * 0.1}s` : "0s",
              }}
            >
              <div className="text-4xl font-bold text-primary/40 group-hover:text-primary/60 transition-colors mb-4">
                {service.number}
              </div>
              <h3 className="text-2xl font-bold text-foreground mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed mb-4">{service.description}</p>
              <div className="text-3xl group-hover:scale-110 transition-transform">{service.icon}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
