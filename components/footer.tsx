import Link from "next/link"
import { Mail, Phone, Linkedin, Twitter, Facebook, Instagram } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="font-bold text-xl mb-6">FORGE</h3>
            <p className="text-background/70 text-sm leading-relaxed">
              DTC Marketing Agency specializing in scaling e-commerce brands through proven strategies.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Services</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  Paid Advertising
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  Email Marketing
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  SEO
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  Web Design
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Company</h4>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  Careers
                </Link>
              </li>
              <li>
                <Link href="#" className="text-background/70 hover:text-background transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Mail size={16} />
                <a href="mailto:hello@forge.com" className="text-background/70 hover:text-background transition">
                  hello@forge.com
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Phone size={16} />
                <a href="tel:+1234567890" className="text-background/70 hover:text-background transition">
                  +1 (234) 567-890
                </a>
              </div>
            </div>

            <div className="flex gap-4 mt-6">
              <button className="p-2 hover:bg-background/20 rounded transition">
                <Linkedin size={20} />
              </button>
              <button className="p-2 hover:bg-background/20 rounded transition">
                <Twitter size={20} />
              </button>
              <button className="p-2 hover:bg-background/20 rounded transition">
                <Facebook size={20} />
              </button>
              <button className="p-2 hover:bg-background/20 rounded transition">
                <Instagram size={20} />
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-background/20 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <p className="text-sm text-background/70">© 2026 Forge Digital Marketing. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0 text-sm">
              <Link href="#" className="text-background/70 hover:text-background transition">
                Privacy Policy
              </Link>
              <Link href="#" className="text-background/70 hover:text-background transition">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
