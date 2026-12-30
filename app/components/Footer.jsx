import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="w-full bg-[#111111] border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
        {/* Left: Brand Logo + FITLOG */}
        <Link
          href="/"
          className="flex items-center gap-2 text-white font-black text-base tracking-tight uppercase select-none"
        >
          <Image
            src="/assets/logo.png"
            alt="FITLOG logo"
            width={18}
            height={18}
            className="h-4.5 w-4.5 object-contain"
          />
          <span>FITLOG</span>
        </Link>

        {/* Right: Copyright */}
        <p className="text-xs text-zinc-400 text-center sm:text-right">
          &copy; 2026 FitLog &mdash; Workout Library. Train hard, log honest.
        </p>
      </div>
    </footer>
  );
}
