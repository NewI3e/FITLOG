import Image from "next/image";

export default function HeroBanner() {
  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-6 sm:pt-8">
      <div className="relative overflow-hidden rounded-2xl bg-[#16171b] border border-white/10 px-6 py-10 sm:px-12 sm:py-14 lg:px-16 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Content */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#ccff00] mb-4">
              WORKOUT LIBRARY
            </p>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-[0.98] tracking-tight text-white max-w-xl">
              TRAIN WITH INTENT. LOG EVERY SET.
            </h1>

            <p className="mt-5 text-sm sm:text-base text-zinc-400 max-w-md leading-relaxed">
              FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
              into today&apos;s plan, and watch the week&apos;s work add up.
            </p>

            <a
              href="#library"
              className="btn mt-8 bg-[#ccff00] hover:bg-[#b8e600] text-black border-none font-bold uppercase text-xs sm:text-sm tracking-wide rounded-lg px-5 h-11 min-h-11 inline-flex items-center gap-2 shadow-none"
            >
              <span>BROWSE WORKOUTS</span>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="w-4 h-4"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 3a.75.75 0 01.75.75v10.638l3.96-4.158a.75.75 0 111.08 1.04l-5.25 5.5a.75.75 0 01-1.08 0l-5.25-5.5a.75.75 0 111.08-1.04l3.96 4.158V3.75A.75.75 0 0110 3z"
                  clipRule="evenodd"
                />
              </svg>
            </a>
          </div>

          {/* Right Hero Image */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <Image
              src="/assets/banner.png"
              alt="Strength training preacher curl illustration"
              width={420}
              height={420}
              className="w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px] h-auto object-contain"
              priority
            />
          </div>
        </div>
      </div>
    </section>
  );
}
