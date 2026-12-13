import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/home/About";
import BeyondTheLab from "@/components/home/BeyondTheLab";
import ResearchShowcase from "@/components/home/ResearchShowcase";
import Projects from "@/components/home/Projects";
import Outreach from "@/components/home/Outreach";
import CV from "@/components/home/CV";
import Contact from "@/components/home/Contact";
import { profileLinks, siteName, siteOrigin } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const homepageUrl = `${siteOrigin}/`;
const profileId = `${homepageUrl}#person`;
const homepageStructuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${homepageUrl}#website`,
      url: homepageUrl,
      name: siteName,
      alternateName: "William Olson",
      publisher: { "@id": profileId },
    },
    {
      "@type": "Person",
      "@id": profileId,
      url: homepageUrl,
      name: siteName,
      alternateName: "William Olson",
      jobTitle: "Undergraduate Researcher",
      affiliation: { "@type": "CollegeOrUniversity", name: "UT San Antonio" },
      sameAs: [profileLinks.github, profileLinks.linkedin],
    },
  ],
};

export default function Home() {
  return (
    <main className="overflow-hidden bg-slate-950 text-slate-100">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageStructuredData).replace(/</g, "\\u003c") }} />
      <Navbar />
      <Hero />
      <About />
      <ResearchShowcase showNotebookLink />
      <Projects />
      <CV />
      <BeyondTheLab />
      <Outreach />
      <Contact />
    </main>
  );
}
