import { AboutSection } from "@/components/home/about-section";
import { HeroSection } from "@/components/home/hero-section";
import { ThesisSection } from "@/components/home/thesis-section";
import { TimelineSection } from "@/components/home/timeline-section";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ThesisSection />
      <AboutSection />
      <TimelineSection />
    </>
  );
}
