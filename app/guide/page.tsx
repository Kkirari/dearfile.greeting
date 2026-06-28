import type { Metadata } from "next";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SectionScroller } from "@/components/section-scroller";
import { GuideHero } from "@/components/guide/guide-hero";
import { GuideSteps } from "@/components/guide/guide-steps";
import { GuideFAQ } from "@/components/guide/guide-faq";
import { GuideCTA } from "@/components/guide/guide-cta";

export const metadata: Metadata = {
  title: "สอนใช้ DearFile — เริ่มใน 5 นาที",
  description: "คู่มือฉบับย่อ — เพิ่ม DearFile บน LINE, ส่งไฟล์แรก, ให้ AI ตั้งชื่อและจัดเรียงให้",
};

export default function GuidePage() {
  return (
    <>
      <Nav />
      <main className="flex-1">
        <GuideHero />
        <GuideSteps />
        <GuideFAQ />
        <GuideCTA />
      </main>
      <Footer />
      <SectionScroller />
    </>
  );
}
