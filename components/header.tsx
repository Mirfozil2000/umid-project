"use client"

import Link from "next/link"
import { useState } from "react"
import { Menu, X } from "lucide-react"

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="font-bold text-2xl text-primary">
            Hamkasb
          </Link>

          <nav className="hidden md:flex gap-8">
            <Link href="#services" className="text-sm text-foreground hover:text-primary transition">
              Servislarimiz
            </Link>
            <Link href="#methodology" className="text-sm text-foreground hover:text-primary transition">
              Metodologiya
            </Link>
            <Link href="#why-us" className="text-sm text-foreground hover:text-primary transition">
              Nima uchun biz ?
            </Link>
            <Link href="#testimonials" className="text-sm text-foreground hover:text-primary transition">
              Izoh
            </Link>
          </nav>

          <div className="hidden md:flex gap-4">
            <button className="px-6 py-2 text-sm font-medium text-foreground hover:text-primary transition">
              Contact
            </button>
            <button className="px-6 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full hover:opacity-90 transition">
              Get Started
            </button>
          </div>

          <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="md:hidden p-2">
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {isMenuOpen && (
          <nav className="md:hidden pb-4 flex flex-col gap-4">
            <Link href="#services" className="text-sm text-foreground hover:text-primary">
              Services
            </Link>
            <Link href="#methodology" className="text-sm text-foreground hover:text-primary">
              Methodology
            </Link>
            <Link href="#why-us" className="text-sm text-foreground hover:text-primary">
              Why Us
            </Link>
            <Link href="#testimonials" className="text-sm text-foreground hover:text-primary">
              Testimonials
            </Link>
            <button className="w-full px-6 py-2 text-sm font-medium bg-primary text-primary-foreground rounded-full">
              Get Started
            </button>
          </nav>
        )}
      </div>
    </header>
  )
}
