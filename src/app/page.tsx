import HeroSection from "@/components/ui/HeroSection";
import PageTransition from "@/components/ui/PageTransition";
import HerbSpecimen from "@/components/sections/HerbSpecimen";
import AltitudeNavigator from "@/components/sections/AltitudeNavigator";

export default function HomePage() {
  return (
    <PageTransition>
      <HeroSection />
      <HerbSpecimen />
      <AltitudeNavigator />
    </PageTransition>
  );
}
