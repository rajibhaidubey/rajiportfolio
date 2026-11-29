import { createFileRoute } from "@tanstack/react-router";
import { AmbientChrome } from "@/components/portfolio/AmbientChrome";
import { Navbar } from "@/components/portfolio/Navbar";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { AboutAndSkills } from "@/components/portfolio/AboutAndSkills";
import { ExperienceAndProjects } from "@/components/portfolio/ExperienceAndProjects";
import { AchievementsAndServices } from "@/components/portfolio/AchievementsAndServices";
import { InterestsAndContact } from "@/components/portfolio/InterestsAndContact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Rajibhai Dubey | Aspiring Software & Android Developer" },
      {
        name: "description",
        content:
          "Futuristic developer portfolio of Rajibhai Dubey, B.Tech CSE student at Government College of Engineering, Nagpur — Android Studio, Java, C, C++, XML, DSA, and industrial training.",
      },
      { property: "og:title", content: "Rajibhai Dubey | Software & Android Developer Portfolio" },
      {
        property: "og:description",
        content:
          "Explore Rajibhai Dubey's projects (MediSwift, SmartOPD, Anganwadi Connect), industrial training at Mountreach Solution Pvt. Ltd., and contact details.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PortfolioPage,
});

function PortfolioPage() {
  return (
    <div className="relative min-h-screen bg-background text-foreground selection:bg-electric/35 selection:text-foreground">
      <AmbientChrome />
      <Navbar />
      <main className="relative z-10">
        <HeroSection />
        <AboutAndSkills />
        <ExperienceAndProjects />
        <AchievementsAndServices />
        <InterestsAndContact />
      </main>
    </div>
  );
}
