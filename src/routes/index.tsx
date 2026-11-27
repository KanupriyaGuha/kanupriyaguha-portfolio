import { createFileRoute } from "@tanstack/react-router";
import { Background } from "@/components/Background";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Skills } from "@/components/Skills";
import { Projects } from "@/components/Projects";
import { QuickAccess } from "@/components/QuickAccess";
import { Contact } from "@/components/Contact";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Kanupriya Guha — Business & Data Analyst" },
      { name: "description", content: "Kanupriya Guha is a business and data analyst with 3+ years of experience using SQL, Power BI, Tableau, and Python to improve reporting and support operational decisions." },
      { property: "og:title", content: "Kanupriya Guha — Business & Data Analyst" },
      { property: "og:description", content: "Turning data into clearer business decisions." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="relative min-h-screen">
      <Background />
      <Navbar />
      <Hero />
      <About />
      <Experience />
      <Skills />
      <Projects />
      <QuickAccess />
      <Contact />
    </main>
  );
}
