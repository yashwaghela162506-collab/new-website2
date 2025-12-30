import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { AIShowcase } from "@/components/home/ai-showcase";
import { Trust } from "@/components/home/trust";
import { CTA } from "@/components/home/cta";
import { AIChat } from "@/components/ai-chat";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <AIShowcase />
        <Trust />
        <CTA />
      </main>
      <Footer />
      <AIChat />
    </div>
  );
}
