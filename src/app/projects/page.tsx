import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Projects from "@/components/home/Projects";
import Contact from "@/components/home/Contact";

export const metadata: Metadata = {
  title: "Research Software | William Eric Olson",
  description: "Python projects for tracing AGN ionization cones, searching mid-resolution radio observations for technosignatures, and analyzing Honors College event attendance.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return <main className="min-h-screen bg-slate-950 text-slate-100"><Navbar /><div className="pt-16"><Projects /></div><Contact /></main>;
}
