import { PortfolioProvider } from "@/components/PortfolioContext";
import { MonochromeBackdrop } from "@/components/MonochromeBackdrop";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSkillsSection } from "@/components/AboutSkillsSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { GitHubActivitySection } from "@/components/GitHubActivitySection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <PortfolioProvider>
      <div className="relative min-h-screen flex flex-col">
        <MonochromeBackdrop />

        <Navbar />
        <main className="flex-1">
          <HeroSection />
          <AboutSkillsSection />
          <ExperienceSection />
          <ProjectsSection />
          <GitHubActivitySection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </PortfolioProvider>
  );
}
