import HeroSection from "@/components/HeroSection";
import Products from "@/components/Products";

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-center">
      <HeroSection />
      <Products />
    </main>
  );
}
