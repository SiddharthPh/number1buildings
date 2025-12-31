import Hero from "@/components/sections/Hero";
import UtilityBar from "@/components/sections/UtilityBar";
import FeaturedSeries from "@/components/sections/FeaturedSeries";
import TechnicalExcellence from "@/components/sections/TechnicalExcellence";
import ProcessFlow from "@/components/sections/ProcessFlow";
import ServiceArea from "@/components/sections/ServiceArea";

export default function Page() {
  return (
    <main>
      <Hero />
      <UtilityBar />
      <FeaturedSeries />
      <TechnicalExcellence />
      <ProcessFlow />
      <ServiceArea />
    </main>
  );
}
