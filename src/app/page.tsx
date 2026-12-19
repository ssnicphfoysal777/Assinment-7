import HeroSection from "@/components/HeroSection";
import MarketOverview from "@/components/MarketOverview";

export default function Home() {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <HeroSection />

      {/* Market Overview */}
      <MarketOverview />
    </div>
  );
}