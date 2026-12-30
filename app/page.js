import HeroBanner from "./components/HeroBanner";
import LibrarySection from "./components/LibrarySection";

export default function Home() {
  return (
    <main className="flex-1 pb-16">
      <HeroBanner />
      <LibrarySection />
    </main>
  );
}
