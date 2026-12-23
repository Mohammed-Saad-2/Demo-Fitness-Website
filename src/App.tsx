/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MotionConfig } from "framer-motion";
import { Navbar } from "./components/Navbar";
import { HeroAndHighlights } from "./components/HeroAndHighlights";
import { AboutSection } from "./components/AboutSection";
import { ProgramsSection } from "./components/ProgramsSection";
import { FacilitiesGallery } from "./components/FacilitiesGallery";
import { CoachingSection } from "./components/CoachingSection";
import { MembershipPlans } from "./components/MembershipPlans";
import { BmiCalculator } from "./components/BmiCalculator";
import { FirstWeekAndTrial } from "./components/FirstWeekAndTrial";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-pine text-beige">
        {/* Subtle atmospheric film grain */}
        <div className="film-grain" aria-hidden="true" />

        <Navbar />

        <main>
          <HeroAndHighlights />
          <AboutSection />
          <ProgramsSection />
          <FacilitiesGallery />
          <CoachingSection />
          <MembershipPlans />
          <BmiCalculator />
          <FirstWeekAndTrial />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
