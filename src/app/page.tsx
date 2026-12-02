import Link from "next/link";
import { Hero } from "@/components/Hero";
import { ProductGrid } from "@/components/ProductGrid";
import { CustomOrder } from "@/components/CustomOrder";
import { Perks } from "@/components/Perks";

export default function Home() {
  return (
    <>
      <Hero />
      <ProductGrid />
      <CustomOrder className="fade-in" />
      <Perks className="fade-in" />
      <section className="mx-auto max-w-6xl px-5 py-14 text-center sm:px-6">
        <h2 className="text-3xl font-extrabold sm:text-4xl">Pronto para fazer contato?</h2>
        <p className="mx-auto mt-3 max-w-md text-xl text-muted">Escolha um modelo e monte a sua camiseta em poucos passos.</p>
        <Link href="#disponiveis" className="neon-btn mt-7">Ver as camisetas</Link>
      </section>
    </>
  );
}
