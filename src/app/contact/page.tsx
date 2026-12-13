import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Contact from "@/components/home/Contact";

export const metadata: Metadata = {
  title: "Contact | William Eric Olson",
  description: "Contact William Eric Olson, an undergraduate researcher at UT San Antonio, about astrophysics research and outreach.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return <main className="min-h-screen bg-slate-950 text-slate-100"><Navbar /><div className="pt-16"><Contact /></div></main>;
}
