import { Bio } from "@/components/Bio";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Footer } from "@/components/Footer";
import { Hatch } from "@/components/Hatch";
import { Hero } from "@/components/Hero";
import { InfoGrid } from "@/components/InfoGrid";
import { LightboxProvider } from "@/components/LightboxContext";
import { SheetNotes } from "@/components/MarginNote";
import { MeasureBar } from "@/components/MeasureBar";
import { Nav } from "@/components/Nav";
import { OffTheClock } from "@/components/OffTheClock";
import { PaperBackground } from "@/components/PaperBackground";
import { Projects } from "@/components/Projects";
import { Sheet } from "@/components/Sheet";
import { Stack } from "@/components/Stack";
import { site } from "@/content/site";

export default function Home() {
  return (
    <LightboxProvider>
      <div className="relative overflow-x-clip">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[160] focus:border-[1.5px] focus:border-marker-ink focus:bg-marker-yellow focus:px-4 focus:py-2 focus:font-medium focus:text-marker-ink"
        >
          {site.skipLink}
        </a>
        <Sheet>
          <div id="top">
            <Nav />
          </div>
          <MeasureBar />
          <main id="main" tabIndex={-1} className="outline-none">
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
          <SheetNotes />
        </Sheet>
        {/* After the sheet in the tab order, behind it on screen */}
        <PaperBackground />
      </div>
    </LightboxProvider>
  );
}
