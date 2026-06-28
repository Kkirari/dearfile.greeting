import { Nav } from "@/components/nav";
import { Hero } from "@/components/hero";
import { FilenameMarquee } from "@/components/filename-marquee";
import { About } from "@/components/about";
import { Features } from "@/components/features";
import { HowItWorks } from "@/components/how-it-works";
import { CTA } from "@/components/cta";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";
import { SectionScroller } from "@/components/section-scroller";

export default function HomePage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <Hero />
        <FilenameMarquee />
        <About />
        <Features />
        <HowItWorks />
        <CTA />
        <Contact />
      </main>
      <Footer />
      <SectionScroller />
    </>
  );
}
