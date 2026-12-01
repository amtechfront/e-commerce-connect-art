"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, useMemo } from "react";
import type { Customization, ShirtColor, StampPosition } from "@/types";
import { useCart } from "@/components/CartProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ShirtMockup } from "@/components/ShirtMockup";
import { getStampSvg } from "@/components/stamp-svgs";
import { stamps, getStampById } from "@/data/stamps";
import { getProductBySlug } from "@/data/products";
import { formatBRL } from "@/lib/format";

const SHIRT_COLORS: Record<ShirtColor, { label: string; hex: string }> = {
  preta: { label: "Preta", hex: "#0b0b12" },
  branca: { label: "Branca", hex: "#f4f4f8" },
  cinza: { label: "Cinza", hex: "#6b7280" },
  "off-white": { label: "Off-white", hex: "#e8e0d0" },
};

const POSITIONS: StampPosition[] = ["frente", "costas", "frente-e-costas"];

const POSITION_LABELS: Record<StampPosition, string> = {
  frente: "Frente",
  costas: "Costas",
  "frente-e-costas": "Frente e costas",
};

export default function PersonalizarPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const slug = (params as { slug: string }).slug;
  const sizeFromUrl = searchParams.get("size");

  const product = getProductBySlug(slug);

  // Estado de personalização
  const [stampId, setStampId] = useState<string>("");
  const [shirtColor, setShirtColor] = useState<ShirtColor>("preta");
  const [position, setPosition] = useState<StampPosition>("frente");
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  const stamp = stampId ? getStampById(stampId) : undefined;
  const additional = position === "frente-e-costas" ? 15 : 0;
  const basePrice = product ? product.price : 0;
  const totalPrice = basePrice + additional;

  const size = (sizeFromUrl as "P" | "M" | "G" | "GG") || undefined;
  const variant = product?.variants.find((v) => v.size === size);

  // Se não encontrar produto, volta para home
  useEffect(() => {
    if (!product) {
      router.push("/");
    }
  }, [product, router]);

  // Se não tem tamanho na query, volta pro produto com aviso
  useEffect(() => {
    if (!sizeFromUrl) {
      router.push(`/produto/${slug}?erro=tamanho`);
    }
  }, [sizeFromUrl, slug, router]);

  const canAdd = Boolean(stampId && shirtColor && position && product && variant && size);

  const hasProduct = Boolean(product);

  const customization = useMemo<Customization | null>(() => {
    if (!stamp || !hasProduct) return null;
    return {
      stampId: stamp.id,
      stampName: stamp.name,
      stampImage: stamp.image,
      shirtColor,
      position,
      ...(notes ? { notes } : {}),
    };
  }, [stamp, hasProduct, shirtColor, position, notes]);

  const handleAddToCart = () => {
    if (!canAdd || !variant || !customization || !product || !size) return;
    addItem(product, variant, customization);
    setFeedback("✓ Adicionado!");
    setTimeout(() => {
      setFeedback(null);
      router.push("/carrinho");
    }, 1000);
  };

  const shirtColorLabel = SHIRT_COLORS[shirtColor].label;
  const positionLabel = POSITION_LABELS[position];
  const stampName = stamp?.name ?? "—";

  // Classes condicionais para botões de cor
  const colorBtnClasses = (key: string) => {
    const selected = shirtColor === key;
    return `w-12 h-12 rounded-full border transition-all duration-300 flex items-center justify-center ${
      selected ? "ring-2 ring-[#ff4de0] ring-offset-2 ring-offset-black" : "border-neon/40 hover:border-neon"
    }`;
  };

  // Classes condicionais para botões de posição
  const positionBtnClasses = (pos: StampPosition) => {
    const selected = position === pos;
    return `flex-1 py-3 rounded-lg border transition-all duration-300 text-sm font-semibold ${
      selected ? "border-[#ff4de0] text-[#ff4de0] shadow-[0_0_15px_rgba(255,77,224,0.4)]" : "border-neon/30 text-muted hover:border-neon/60"
    }`;
  };

  // Classes para botões de estampa
  const stampBtnClasses = (selected: boolean) => `flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all duration-300 ${
    selected ? "border-2 border-[#ff4de0] shadow-[0_0_15px_rgba(255,77,224,0.5)]" : "border-neon/20 hover:border-neon/50"
  } bg-black/30`;

  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="glow-text text-2xl font-extrabold">Produto não encontrado</h1>
        <Link href="/" className="neon-btn mt-8">Voltar para a loja</Link>
      </div>
    );
  }

  if (!sizeFromUrl) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="glow-text text-2xl font-extrabold">Escolha um tamanho antes de personalizar.</h1>
        <Link href={`/produto/${slug}`} className="neon-btn mt-8">Escolher tamanho</Link>
      </div>
    );
  }

  const whatsappMessage = `Olá! Quero personalizar a ${product.name}:\nEstampa: ${stampName}\nCor da camiseta: ${shirtColorLabel}\nPosição: ${positionLabel}\nTamanho: ${size?.toUpperCase() ?? "—"}\n${notes ? `Obs.: ${notes}\n` : ""}Preço: ${formatBRL(totalPrice)}`;

  return (
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
      <Link href={`/produto/${slug}?size=${sizeFromUrl}`} className="mb-6 inline-block text-lg text-muted transition-colors hover:text-neon">
        ← Voltar para o produto (alterar tamanho)
      </Link>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* COLUNA ESQUERDA — PREVIEW DA CAMISA + OPÇÕES */}
        <div className="hud p-8 flex flex-col items-center gap-6 min-h-[600px]">
          <ShirtMockup
            shirtColor={shirtColor}
            stampId={stampId}
            stampName={stamp?.name ?? ""}
            position={position}
          />
          <p className="text-xs text-muted text-center max-w-sm leading-relaxed">
            Prévia ilustrativa. A peça final é feita à mão e pode ter pequenas variações — é isso que
            torna única.
          </p>
          <div className="flex items-center gap-1 text-xs text-neon font-bold tracking-widest uppercase">
            <span>✦</span>
            <span>Feito à mão sob encomenda</span>
          </div>

          {/* Cor da camiseta — abaixo da camisa */}
          <div className="w-full">
            <p className="text-lg font-semibold mb-3">Cor da camiseta</p>
            <div className="flex gap-3 justify-center">
              {Object.entries(SHIRT_COLORS).map(([key, color]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setShirtColor(key as ShirtColor)}
                  className={colorBtnClasses(key)}
                  style={{ backgroundColor: color.hex }}
                  aria-pressed={shirtColor === key}
                />
              ))}
            </div>
          </div>

          {/* Posição da estampa — abaixo da cor */}
          <div className="w-full">
            <p className="text-lg font-semibold mb-3">Posição da estampa</p>
            <div className="flex gap-3 justify-center">
              {POSITIONS.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setPosition(pos)}
                  className={positionBtnClasses(pos)}
                >
                  {POSITION_LABELS[pos]}
                </button>
              ))}
            </div>
            {position === "frente-e-costas" && (
              <p className="mt-2 text-xs text-[#ff9bec] text-center">
                Peça com estampa dupla — produção artesanal leva +2 dias úteis
              </p>
            )}
          </div>

          {/* Observações — abaixo da posição */}
          <div className="w-full">
            <label className="block text-lg font-semibold mb-2">Observações para o artesão</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value.slice(0, 300))}
              placeholder="Ex.: quero o tom de roxo mais escuro, alinhar a estampa 2cm abaixo da gola..."
              className="w-full min-h-[80px] p-3 rounded border border-neon/30 bg-black/40 text-text text-sm resize-none focus:ring-2 focus:ring-neon outline-none"
              maxLength={300}
            />
            <p className="mt-1 text-xs text-muted">{notes.length}/300</p>
          </div>
        </div>

        {/* COLUNA DIREITA — SÓ ESTAMPAS */}
        <div className="hud p-8 flex flex-col items-center gap-6 min-h-[600px]">
          <div className="text-center">
            <h2 className="text-2xl font-extrabold">{product.name}</h2>
            <p className="text-neon font-bold">{formatBRL(basePrice)}</p>
            <p className="text-xs text-muted mt-1">
              Tamanho selecionado: <span className="text-neon font-bold">{sizeFromUrl.toUpperCase()}</span>
            </p>
          </div>

          <div className="w-full">
            <p className="text-lg font-semibold mb-3">Escolha a estampa</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {stamps.map((s) => {
                const selected = stampId === s.id;
                return (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setStampId(s.id)}
                    className={stampBtnClasses(selected)}
                  >
                    <div
                      className={`w-16 h-16 rounded-full mb-1 flex items-center justify-center ${s.gradient} shadow-[0_0_10px_rgba(138,77,255,0.4)]`}
                      style={{ color: "#ffffff" }}
                    >
                      <svg
                        width="100%"
                        height="100%"
                        viewBox="0 0 100 100"
                        dangerouslySetInnerHTML={{ __html: getStampSvg(s.id) || "" }}
                        style={{ filter: "drop-shadow(0 0 6px currentColor)" }}
                      />
                    </div>
                    <span className="text-xs font-bold">{s.name}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* RESUMO E AÇÕES — LARGURA TOTAL ABAIXO */}
      <div className="mt-10 hud p-8 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
        <div className="flex-1">
          <div className="border-t border-neon/25 pt-4">
            <div className="flex justify-between mb-1">
              <span className="text-muted">Preço base</span>
              <span>{formatBRL(basePrice)}</span>
            </div>
            {additional > 0 && (
              <div className="flex justify-between mb-1 text-[#ff9bec]">
                <span className="text-sm">Estampa frente e costas (+R$ 15,00)</span>
                <span className="text-sm">+ {formatBRL(additional)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-xl pt-2">
              <span>Total</span>
              <span className="glow-text">{formatBRL(totalPrice)}</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={handleAddToCart}
            disabled={!canAdd}
            className="neon-btn py-4 flex-1 sm:w-auto flex items-center justify-center gap-2"
          >
            {feedback || (canAdd ? "Adicionar ao carrinho personalizado" : "Escolha uma estampa para continuar")}
          </button>
          <WhatsAppButton
            message={whatsappMessage}
            label="Falar com o artesão pelo WhatsApp"
            className="ghost-btn py-4 flex-1 sm:w-auto"
          />
        </div>
      </div>
    </div>
  );
}
