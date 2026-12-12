import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import LearningStyles from "@/components/landing/LearningStyles";
import Benefits from "@/components/landing/Benefits";
import HowItWorks from "@/components/landing/HowItWorks";
import CTA from "@/components/landing/CTA";
import Footer from "@/components/landing/Footer";

import PageTracker from "@/components/tracking/PageTracker";

export default function Home() {
  return (
    <>
      <PageTracker event="PageView" />

      <Navbar />

      <main>
        <Hero />
        <LearningStyles />
        <Benefits />
        <HowItWorks />
        <CTA />
      </main>

      <Footer />
    </>
  );
}
