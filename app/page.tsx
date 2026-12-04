import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { ProblemStrip } from "@/components/landing/problem-strip";
import { HowItWorks } from "@/components/landing/how-it-works";
import { FeaturesGrid } from "@/components/landing/features-grid";
import { InteractivePreview } from "@/components/demo/interactive-preview";
import { SafetyPrivacy } from "@/components/landing/safety-privacy";
import { WhoItIsFor } from "@/components/landing/who-it-is-for";
import { Roadmap } from "@/components/landing/roadmap";
import { FaqSection } from "@/components/landing/faq-section";
import { FinalCta } from "@/components/landing/final-cta";
import { Footer } from "@/components/landing/footer";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col overflow-x-clip">
      <Header />
      <main id="main-content" className="flex-1">
        <Hero />
        <ProblemStrip />
        <HowItWorks />
        <FeaturesGrid />
        <InteractivePreview />
        <SafetyPrivacy />
        <WhoItIsFor />
        <Roadmap />
        <FaqSection />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}
