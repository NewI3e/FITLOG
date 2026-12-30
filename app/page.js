import HeroBanner from "./components/HeroBanner";

export default function Home() {
  return (
    <main className="flex-1 pb-16">
      <HeroBanner />

      <section
        id="library"
        className="w-full max-w-7xl mx-auto px-4 sm:px-8 pt-12"
      >
        {/* Workout library section */}
      </section>
    </main>
  );
}
