import { Header } from "@/components/header";
import { Hero } from "@/components/hero/hero";
import { SelectedProjects } from "@/components/selected-projects";
import { TechStack } from "@/components/tech-stack";
import { Contact } from "@/components/contact";

export default function Home() {
  return (
    <main id="top" className="mx-auto w-[89%] max-w-[1440px]">
      <Hero>
        <Header />
      </Hero>
      <SelectedProjects />
      <TechStack />
      <Contact />
    </main>
  );
}
