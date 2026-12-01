import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function ProductGrid() {
  const available = products.filter((p) => p.available);
  return (
    <section id="disponiveis" className="mx-auto max-w-6xl px-6 py-16">
      <h2 className="glow-text text-3xl font-extrabold sm:text-4xl">Disponíveis</h2>
      <p className="mt-3 max-w-lg text-xl text-muted">Escolha a estampa e o tamanho. Cada camiseta é feita depois do seu pedido.</p>
      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {available.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
