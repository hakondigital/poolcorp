import { Hero } from "@/components/home/Hero";
import { IntroBlock } from "@/components/sections/IntroBlock";
import { ServicesList } from "@/components/sections/ServicesList";
import { ProjectsPreview } from "@/components/sections/ProjectsPreview";
import { TeamPreview } from "@/components/sections/TeamPreview";
import { ContactStrip } from "@/components/layout/ContactStrip";

export default function HomePage() {
  return (
    <>
      <Hero />
      <IntroBlock />
      <ServicesList />
      <ProjectsPreview />
      <TeamPreview />
      <ContactStrip />
    </>
  );
}
