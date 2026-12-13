import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import ResearchShowcase from "@/components/home/ResearchShowcase";
import ResearchNotebook from "@/components/home/ResearchNotebook";
import Contact from "@/components/home/Contact";

export const metadata: Metadata = {
  title: "Astrophysics Research | William Eric Olson",
  description: "Explore William Olson’s research on active galaxies, ionization cone detection, astronomical machine learning, and Breakthrough Listen radio searches.",
  alternates: { canonical: "/research" },
};

export default function ResearchPage() {
  return <main className="min-h-screen bg-slate-950 text-slate-100"><Navbar /><div className="pt-16"><ResearchShowcase /></div><ResearchNotebook /><Contact /></main>;
}
