import AsciiAccent from "@/components/AsciiAccent";
import Image from "next/image";
import Link from "next/link";
import { researchAdvisor } from "@/lib/cv";
import { profileLinks } from "@/lib/site";

const contactLinks = [
  { label: "Handshake", mark: "H", href: "https://utsa.joinhandshake.com/profiles/57978752" },
  { label: "X", mark: "𝕏", href: "https://x.com/2xwllll" },
  { label: "LinkedIn", mark: "in", href: profileLinks.linkedin },
  { label: "GitHub", mark: "GH", href: profileLinks.github },
  { label: "Email", mark: "@", href: "mailto:will.eric.olson@gmail.com" },
];

export default function Contact() {
  return (
    <>
      <section id="contact" className="relative overflow-hidden border-t border-white/10 bg-cyan-300 py-24 text-slate-950 sm:py-32"><Image src="/images/general/plantbackground2.jpg" alt="" fill sizes="100vw" className="object-cover opacity-15 mix-blend-multiply" /><div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8"><Image src="/images/profile/simple_profile_picture.png" alt="William Eric Olson" width={112} height={112} className="mx-auto mb-7 h-24 w-24 rounded-full border-4 border-slate-950/15 object-cover shadow-xl sm:h-28 sm:w-28" /><p className="text-xs font-bold uppercase tracking-[.24em] text-slate-700">Questions · research opportunities · outreach</p><h2 className="mt-5 text-5xl font-black leading-none tracking-[-.045em] sm:text-7xl">Ask me about my work.</h2><p className="mx-auto mt-7 max-w-2xl text-lg leading-7 text-slate-700">Please reach out and ask questions!</p><a href="mailto:will.eric.olson@gmail.com" className="mt-10 inline-block rounded-full bg-slate-950 px-7 py-4 text-sm font-bold text-white transition hover:bg-slate-800">Email me ↗</a><div className="mt-9 flex flex-wrap justify-center gap-3">{contactLinks.map((link) => <a key={link.label} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined} className="group inline-flex items-center gap-2 rounded-full border border-slate-950/20 bg-white/20 px-3 py-2 text-sm font-bold text-slate-800 transition hover:bg-slate-950 hover:text-white"><span className="grid h-6 w-6 place-items-center rounded-full bg-slate-950 text-xs font-extrabold text-cyan-200 group-hover:bg-cyan-200 group-hover:text-slate-950">{link.mark}</span>{link.label}</a>)}</div></div></section>
      <footer className="flex flex-col items-start justify-between gap-4 bg-slate-950 px-5 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:px-8">
        <div>
          <p>© {new Date().getFullYear()} William Eric Olson</p>
          <p className="mt-1">Selected design and content inspiration: <a href="https://www.ysting.space/" target="_blank" rel="noreferrer" className="text-slate-400 underline decoration-slate-700 underline-offset-4 transition hover:text-cyan-200">Y. S. Ting ↗</a></p>
          <p className="mt-1">
            <a href={researchAdvisor.href} target="_blank" rel="noreferrer" className="text-slate-400 underline decoration-slate-700 underline-offset-4 transition hover:text-cyan-200">{researchAdvisor.name}, my research advisor ↗</a>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
          <AsciiAccent subject="envelope" />
          <p>AGN · machine learning · radio astronomy</p>
          <Link href="/observatory" prefetch={false} className="text-cyan-200/70 transition hover:text-cyan-100"><span aria-hidden="true">✦ </span>After hours</Link>
        </div>
      </footer>
    </>
  );
}
