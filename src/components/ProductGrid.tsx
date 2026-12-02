import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

export function ProductGrid() {
  const available = products.filter((p) => p.available);
  return (
    <section id="disponiveis" className="mx-auto max-w-6xl px-5 py-14 sm:px-6">
      <h2 className="text-3xl font-extrabold sm:text-4xl">Escolha a sua camiseta</h2>
      <p className="mt-3 max-w-xl text-xl text-muted">Toque em um modelo para escolher tamanho, cor, estampa e posição.</p>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {available.map((p, i) => (
          <ProductCard
            key={p.id}
            product={p}
            className="fade-up"
            style={{ transitionDelay: `${i * 60}ms` }}
          />
        ))}
      </div>
    </section>
  );
}
