import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import SkillsPreview from "@/components/home/SkillsPreview";
import Stats from "@/components/home/Stats";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <main className="bg-cafe-body">
      <Hero />
      <AboutPreview />
      <SkillsPreview />
      <Stats />
      <ContactCTA />
    </main>
  );
}