import { Bio } from "@/components/Bio";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hatch } from "@/components/Hatch";
import { Hero } from "@/components/Hero";
import { InfoGrid } from "@/components/InfoGrid";
import { MeasureBar } from "@/components/MeasureBar";
import { Nav } from "@/components/Nav";
import { OffTheClock } from "@/components/OffTheClock";
import { Projects } from "@/components/Projects";
import { Sheet } from "@/components/Sheet";
import { Stack } from "@/components/Stack";

export default function Home() {
  return (
    <Sheet>
      <div id="top">
        <Nav />
      </div>
      <MeasureBar />
      <main>
        <Hero />
        <InfoGrid />
        <Hatch />
        <Bio />
        <Hatch />
        <Projects />
        <Stack />
        <Experience />
        <Education />
        <OffTheClock />
      </main>
      <Footer />
    </Sheet>
  );
}
