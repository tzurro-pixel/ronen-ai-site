import About from "@/components/About";
import AiSolutions from "@/components/AiSolutions";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import Services from "@/components/Services";
import content from "@/data/content";
import projects from "@/data/projects";

export const metadata = {
  title: content.seo.title,
  description: content.seo.description,
};

export default function HomePage() {
  return (
    <>
      <main>
        <Hero content={content.hero} />
        <About content={content.about} />
        <Services content={content.services} />
        <Projects content={content.projects} projects={projects} />
        <AiSolutions content={content.aiSolutions} />
        <Contact content={content.contact} />
      </main>
      <Footer content={content.footer} />
    </>
  );
}
