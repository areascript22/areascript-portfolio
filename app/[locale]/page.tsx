import { setRequestLocale } from "next-intl/server";
import { Navbar, HeroSection, Footer } from "@/components/layout";
import { ProjectsSection } from "@/features/projects";
import { StackSection } from "@/features/stack";
import { LabSection, RoadmapStrip } from "@/features/lab";

export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="min-h-screen bg-[#08090C] text-white selection:bg-[#2B7FFF]/30 selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <ProjectsSection />
        <StackSection />
        <LabSection />
        <RoadmapStrip />
      </main>
      <Footer />
    </div>
  );
}