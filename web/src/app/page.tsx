import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { Hero } from "@/components/hero/hero";
import { Marquee } from "@/components/sections/marquee";
import { Cohort } from "@/components/sections/cohort";
import { Students } from "@/components/sections/students";
import { Arena } from "@/components/sections/arena";
import { Radar } from "@/components/sections/radar";
import { Simulator } from "@/components/sections/simulator";
import { Drivers } from "@/components/sections/drivers";
import { Lab } from "@/components/sections/lab";
import { Playbook } from "@/components/sections/playbook";
import { Stack } from "@/components/sections/stack";
import { BackToTop } from "@/components/ui/back-to-top";
import { CommandPalette } from "@/components/ui/command-palette";

export default function Home() {
  return (
    <>
      <Nav />
      <CommandPalette />
      <main id="main-content">
        <Hero />
        <Marquee />
        <Cohort />
        <Students />
        <Arena />
        <Radar />
        <Simulator />
        <Drivers />
        <Lab />
        <Playbook />
        <Stack />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
