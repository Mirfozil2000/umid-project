"use client"

import { useEffect, useState } from "react"

export function Hero() {
  const [isLoaded, setIsLoaded] = useState(false)

  useEffect(() => {
    setIsLoaded(true)
  }, [])

  return (
    <section className="relative py-20 md:py-32 bg-linear-to-br from-background via-background to-secondary/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className={isLoaded ? "animate-slideInLeft" : "opacity-0"}>
            <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
              Attract, Convert & Retain More Customers
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Get growing with a team that has over a decade of success scaling D2C brands. We guide you through a
              proven framework to optimize your website, increase traffic, and drive more customers to your store.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-8 py-3 bg-primary text-primary-foreground rounded-full font-medium hover:opacity-90 transition-all duration-300 hover:scale-105 active:scale-95">
                Get Started
              </button>
              <button className="px-8 py-3 border border-primary text-primary rounded-full font-medium hover:bg-primary/10 transition-all duration-300 hover:scale-105 active:scale-95">
                Learn More
              </button>
            </div>
            <p className="mt-8 text-sm text-muted-foreground font-medium">
              11+ Years of Success for 350+ Clients Globally
            </p>
          </div>
          <div
            className={`bg-linear-to-br from-primary/20 to-secondary/20 rounded-2xl h-96 flex items-center justify-center ${isLoaded ? "animate-slideInRight" : "opacity-0"}`}
          >
            <div className={`text-center text-muted-foreground ${isLoaded ? "animate-float" : ""}`}>
              <div className="text-6xl mb-4">📊</div>
              <p>Growth & Results Visualization</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
