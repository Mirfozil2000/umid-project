import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Services } from "@/components/services"
import { Methodology } from "@/components/methodology"
import { WhyChooseUs } from "@/components/why-choose-us"
import { Testimonials } from "@/components/testimonials"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Services />
      <Methodology />
      <WhyChooseUs />
      <Testimonials />
      <CTA />
      <Footer />
    </>
  )
}
