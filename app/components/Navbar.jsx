"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useFitLog } from "../context/FitLogContext";

const NAV_LINKS = [
  { label: "Workouts", href: "/" },
  { label: "My Plan", href: "/my-plan" },
];

export default function Navbar() {
  const pathname = usePathname();
  const { todayPlan, savedWorkouts } = useFitLog();
  const planCount = todayPlan.length;
  const savedCount = savedWorkouts.length;

  return (
    <header className="w-full bg-[#111111] border-b border-white/10">
      <nav
        aria-label="Primary navigation"
        className="navbar max-w-7xl mx-auto px-4 sm:px-8 h-16 min-h-16"
      >
        {/* Left: Logo */}
        <div className="navbar-start">
          <Link
            href="/"
            className="flex items-center gap-2 text-white font-black text-xl tracking-tight uppercase select-none"
          >
            <Image
              src="/assets/logo.png"
              alt="FITLOG logo"
              width={22}
              height={22}
              className="h-5.5 w-5.5 object-contain"
              priority
            />
            <span>FITLOG</span>
          </Link>
        </div>

        {/* Center: Navigation Links */}
        <div className="navbar-center">
          <ul className="flex items-center gap-2 sm:gap-4">
            {NAV_LINKS.map(({ label, href }) => {
              const isActive =
                href === "/" ? pathname === "/" : pathname.startsWith(href);

              return (
                <li key={href}>
                  <Link
                    href={href}
                    className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-[#ccff00]/15 text-[#ccff00]"
                        : "text-zinc-400 hover:text-white"
                    }`}
                  >
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        {/* Right: Plan & Saved Status Badges */}
        <div className="navbar-end gap-4 sm:gap-5">
          <Link
            href="/my-plan"
            className="flex items-center gap-2 hover:opacity-85 transition-opacity"
          >
            <span className="text-xs sm:text-sm text-zinc-300 font-medium">
              Plan
            </span>
            <span className="badge badge-sm rounded-full bg-[#ccff00] text-black border-none font-bold min-w-6 h-6 px-1.5">
              {planCount}
            </span>
          </Link>

          <Link
            href="/my-plan"
            className="flex items-center gap-2 hover:opacity-85 transition-opacity"
          >
            <span className="text-xs sm:text-sm text-zinc-300 font-medium">
              Saved
            </span>
            <span className="badge badge-sm badge-outline rounded-full border-zinc-600 text-zinc-300 font-medium min-w-6 h-6 px-1.5">
              {savedCount}
            </span>
          </Link>
        </div>
      </nav>
    </header>
  );
}
