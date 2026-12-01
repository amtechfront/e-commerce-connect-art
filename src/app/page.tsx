import { Hero } from "@/components/Hero";
import { Perks } from "@/components/Perks";
import { ProductGrid } from "@/components/ProductGrid";
import { CustomOrder } from "@/components/CustomOrder";

export default function Home() {
  return (
    <>
      <Hero />
      <Perks />
      <ProductGrid />
      <CustomOrder />
    </>
  );
}
