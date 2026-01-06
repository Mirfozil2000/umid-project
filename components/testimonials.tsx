"use client"

import { useEffect, useState } from "react"

export function Testimonials() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  const testimonials = [
    {
      quote:
        "Most marketing agencies suck — not Forge. My team feels like an extension of our in-house marketing team.",
      author: "Julian Smith",
      company: "Founder",
      result: "67% growth in revenue",
    },
    {
      quote: "Great team that helped me scale my Google Ads. Excellent communication and great ROAS.",
      author: "Reggie Brown",
      company: "In10Sity Fitness United",
      result: "Optimal ROAS achieved",
    },
    {
      quote:
        "We've been working with them for 5 years. Immediate ROI on email marketing with responsive, professional service.",
      author: "Kameron Hughes",
      company: "Botanical Remedies",
      result: "Consistent growth",
    },
    {
      quote:
        "Everything has been nothing less than professional and excellent. Our ecommerce revenue grew over 300% year over year.",
      author: "Frank Manley",
      company: "Club 13",
      result: "300% YoY growth",
    },
  ]

  return (
    <section id="testimonials" className="py-20 md:py-32 bg-secondary/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-16 ${isLoaded ? "animate-fadeInUp" : "opacity-0"}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">People Love Working With Us</h2>
          <p className="text-lg text-muted-foreground">Real results from real clients</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className={`bg-background p-8 rounded-2xl border border-border hover:border-primary hover:shadow-lg transition-all duration-300 hover:scale-105 ${
                isLoaded ? "animate-fadeInUp" : "opacity-0"
              }`}
              style={{
                animationDelay: isLoaded ? `${(index + 1) * 0.1}s` : "0s",
              }}
            >
              <p className="text-muted-foreground mb-6 leading-relaxed italic">"{testimonial.quote}"</p>
              <div className="border-t border-border pt-6">
                <div className="font-bold text-foreground">{testimonial.author}</div>
                <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                <div className="text-sm font-medium text-primary mt-2">{testimonial.result}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
