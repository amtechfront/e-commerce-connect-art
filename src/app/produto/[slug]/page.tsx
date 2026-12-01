import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlug, products } from "@/data/products";
import { ProductPageClient } from "@/components/ProductPageClient";
import { Shirt } from "@/components/Shirt";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
      <Link href="/" className="mb-6 inline-block text-lg text-muted transition-colors hover:text-neon">← Voltar</Link>
      <div className="grid gap-12 lg:grid-cols-2">
        {/* TODO: trocar o desenho por next/image quando houver foto real em public/products/ */}
        <div className="hud grid min-h-[380px] place-items-center bg-[radial-gradient(circle_at_50%_40%,rgba(138,77,255,0.4),transparent_70%)] p-8">
          <Shirt art={product.art} base={product.shirt} ink={product.ink} className="w-[70%] max-w-sm" />
        </div>
        <ProductPageClient product={product} />
      </div>
    </div>
  );
}
