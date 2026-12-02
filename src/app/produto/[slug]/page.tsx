import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";
import { Shirt } from "@/components/Shirt";
import { stamps } from "@/data/stamps";
import { SHIRT_COLORS } from "@/data/customize";
import { formatBRL } from "@/lib/format";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-5 py-8 sm:px-6 md:py-12">
      <nav aria-label="Você está em" className="mb-6 text-muted">
        <Link href="/" className="hover:text-neon">Início</Link>
        <span aria-hidden="true"> / </span>
        <Link href="/#disponiveis" className="hover:text-neon">Coleção</Link>
        <span aria-hidden="true"> / </span>
        <span className="text-text">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        {/* TODO: trocar o desenho por next/image quando houver foto real em public/products/ */}
        <div className="hud grid min-h-[340px] place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(138,77,255,0.38),transparent_70%)] p-8">
          <Shirt art={product.art} base={product.shirt} ink={product.ink} className="w-[72%] max-w-sm" />
        </div>

        <div className="flex flex-col justify-center">
          <h1 className="text-3xl font-extrabold sm:text-4xl">{product.name}</h1>
          <p className="mt-3 text-3xl font-bold">{formatBRL(product.price)}</p>
          <p className="mt-4 max-w-md text-xl leading-snug text-muted">{product.description}</p>

          <h2 className="mt-8 text-sm font-bold text-neon">O que você escolhe</h2>
          <ul className="mt-3 space-y-1 text-lg">
            <li>{stamps.length} estampas para colocar na camiseta</li>
            <li>{Object.keys(SHIRT_COLORS).length} cores de camiseta</li>
            <li>Estampa na frente ou nas costas</li>
          </ul>

          <h2 className="mt-6 text-sm font-bold text-neon">Tamanhos</h2>
          <ul className="mt-3 flex flex-wrap gap-2" aria-label="Tamanhos e disponibilidade">
            {product.variants.map((v) => (
              <li key={v.id} className={`rounded-md border px-3 py-1 text-base ${v.stock > 0 ? "border-neon/40" : "border-white/10 text-muted line-through"}`}>
                {v.size}
                {v.stock === 0 && <span className="sr-only"> (esgotado)</span>}
              </li>
            ))}
          </ul>

          <div className="mt-8">
            <Link href={`/personalizar/${product.slug}`} className="neon-btn w-full sm:w-auto">Personalizar e comprar</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
