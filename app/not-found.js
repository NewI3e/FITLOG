import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-8 py-16 flex items-center justify-center">
      <div className="rounded-2xl bg-[#16171b] border border-white/10 p-10 sm:p-14 text-center max-w-md w-full">
        <p className="font-display text-6xl sm:text-7xl font-bold text-[#ccff00] tracking-tight">
          404
        </p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold uppercase text-white mt-3">
          PAGE NOT FOUND
        </h1>
        <p className="text-sm text-zinc-400 mt-2 leading-relaxed">
          The route you&apos;re looking for doesn&apos;t exist or has been
          moved.
        </p>
        <Link
          href="/"
          className="btn mt-6 bg-[#ccff00] hover:bg-[#b8e600] text-black border-none font-bold text-xs uppercase rounded-lg px-5"
        >
          Go to workouts
        </Link>
      </div>
    </main>
  );
}
