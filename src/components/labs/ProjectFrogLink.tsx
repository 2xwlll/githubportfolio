import Image from "next/image";
import Link from "next/link";

export default function ProjectFrogLink() {
  return (
    <div className="mt-10 flex items-center justify-center gap-4 border-t border-white/10 pt-8 sm:mt-14 sm:pt-10">
      <Link href="/observatory" prefetch={false} aria-label="Visit the interactive experiments with Professor Ribbit">
        <Image
          src="/images/observatory/professor-ribbit.svg"
          alt="Professor Ribbit, a frog astronomer with glasses and a telescope"
          width={120}
          height={120}
          className="h-20 w-20 transition-transform hover:-rotate-6 sm:h-24 sm:w-24"
        />
      </Link>
      <div>
        <p className="text-sm font-semibold text-slate-400">Professor Ribbit recommends</p>
        <Link href="/observatory" prefetch={false} className="mt-1 inline-flex min-h-11 items-center text-lg font-extrabold text-amber-200 hover:text-white">
          Explore the experiments →
        </Link>
      </div>
    </div>
  );
}
