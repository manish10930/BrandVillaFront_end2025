import Hero from "@/components/common/Hero";
import USPBar from "@/components/common/USPBar";
import CategoryGrid from "@/components/common/CategoryGrid";
import ProductGrid from "@/components/common/ProductGrid";

export default function Home() {
  return (
    <main>
      <Hero />
      <USPBar />
      <CategoryGrid />
      <ProductGrid />
    </main>
  );
}
