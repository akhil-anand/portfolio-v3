import { Header } from "@/components/header";
import { Hero } from "@/components/hero/hero";
import { SelectedProjects } from "@/components/selected-projects";
import { TechStack } from "@/components/tech-stack";
import { Contact } from "@/components/contact";
import { Impact } from "@/components/impact";

export default function Home() {
  return (
    <main id="top" className="mx-auto w-[89%] max-w-[1440px]">
      <Hero>
        <Header />
      </Hero>
      <Impact />
      <SelectedProjects />
      <TechStack />
      <Contact />
    </main>
  );
}
