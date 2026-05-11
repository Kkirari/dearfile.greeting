import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { CTA } from "@/components/cta";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <About />
        <Features />
        <HowItWorks />
        <CTA />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
