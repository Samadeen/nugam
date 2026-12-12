import { CalendarSection } from "@/components/home/CalendarSection";
import { Cta, Footer, Founder, Pricing, Value } from "@/components/home/Closing";
import { Experience } from "@/components/home/Experience";
import { Hero } from "@/components/home/Hero";
import { Numbers } from "@/components/home/Numbers";
import { TradeBookSection } from "@/components/home/TradeBookSection";
import { Why } from "@/components/home/Why";

export default function Home() {
  return (
    <>
    <main>
      <Hero />
      <Why />
      <Experience />
      <Numbers />
      <TradeBookSection />
      <CalendarSection />
      <Value />
      <Pricing />
      <Founder />
      <Cta />
    </main>
      <Footer />
    </>
  );
}
