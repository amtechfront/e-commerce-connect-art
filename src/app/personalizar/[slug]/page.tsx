"use client";

import Link from "next/link";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import type { Customization, ShirtColor, Size, StampPosition } from "@/types";
import { useCart } from "@/components/CartProvider";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { ShirtMockup } from "@/components/ShirtMockup";
import { getStampSvg } from "@/components/stamp-svgs";
import { ConfirmModal } from "@/components/ConfirmModal";
import { stamps, getStampById } from "@/data/stamps";
import { getProductBySlug } from "@/data/products";
import { formatBRL } from "@/lib/format";

const SHIRT_COLORS: Record<ShirtColor, { label: string; hex: string }> = {
  preta: { label: "Preta", hex: "#0b0b12" },
  branca: { label: "Branca", hex: "#f4f4f8" },
  cinza: { label: "Cinza", hex: "#6b7280" },
  "off-white": { label: "Off-white", hex: "#e8e0d0" },
};

const POSITION_LABELS: Record<StampPosition, string> = {
  frente: "Frente",
  costas: "Costas",
  "frente-e-costas": "Frente e costas",
};

const SIZES: Size[] = ["P", "M", "G", "GG"];
const POSITIONS: StampPosition[] = ["frente", "costas", "frente-e-costas"];

export default function PersonalizarPage() {
  const params = useParams();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();

  const slug = (params as { slug: string }).slug;
  const sizeFromUrl = searchParams.get("size");

  const product = getProductBySlug(slug);

  // Todos os hooks devem ser chamados ANTES de qualquer return condicional
  const [stampId, setStampId] = useState<string>("");
  const [shirtColor, setShirtColor] = useState<ShirtColor>("preta");
  const [position, setPosition] = useState<StampPosition>("frente");
  const initialSize =
    (sizeFromUrl as Size) ||
    (product?.variants.find((v) => v.stock > 0)?.size as Size) ||
    null;
  const [size, setSize] = useState<Size | null>(initialSize);
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Early return depois de todos os hooks
  if (!product) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center px-6 text-center">
        <h1 className="glow-text text-2xl font-extrabold">Produto não encontrado</h1>
        <Link href="/" className="neon-btn mt-8">Voltar para a loja</Link>
      </div>
    );
  }

  const stamp = stampId ? getStampById(stampId) : undefined;
  const additional = position === "frente-e-costas" ? 15 : 0;
  const basePrice = product.price;
  const totalPrice = basePrice + additional;

  const chosenSize = size;
  const variant = chosenSize ? product.variants.find((v) => v.size === chosenSize) : undefined;

  const canAdd = Boolean(stampId && shirtColor && position && chosenSize && variant);

  const customization: Customization | null = stamp && chosenSize
    ? {
        stampId: stamp.id,
        stampName: stamp.name,
        stampImage: stamp.image,
        shirtColor,
        position,
        ...(notes ? { notes } : {}),
      }
    : null;

  const handleOpenConfirm = () => {
    if (!canAdd) return;
    setConfirmOpen(true);
  };

  const handleConfirm = () => {
    if (!variant || !customization || !chosenSize) return;
    addItem(product, variant, customization);
    setConfirmOpen(false);
    setFeedback("✓ Adicionado!");
    setTimeout(() => {
      setFeedback(null);
      router.push("/carrinho");
    }, 1000);
  };

  const handleArtisan = () => {
    setConfirmOpen(false);
    const shirtColorLabel = SHIRT_COLORS[shirtColor].label;
    const positionLabel = POSITION_LABELS[position];
    const stampName = stamp?.name ?? "—";
    const msg = `Olá! Quero personalizar a ${product.name}:\nEstampa: ${stampName}\nCor da camiseta: ${shirtColorLabel}\nPosição: ${positionLabel}\nTamanho: ${chosenSize}\n${notes ? `Obs.: ${notes}\n` : ""}Preço: ${formatBRL(totalPrice)}`;
    const WHATSAPP_PHONE = "5511999999999";
    const url = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  const shirtColorLabel = SHIRT_COLORS[shirtColor].label;
  const positionLabel = POSITION_LABELS[position];
  const stampName = stamp?.name ?? "—";

  const whatsappMessage = `Olá! Quero personalizar a ${product.name}:\nEstampa: ${stampName}\nCor da camiseta: ${shirtColorLabel}\nPosição: ${positionLabel}\nTamanho: ${chosenSize ?? "—"}\n${notes ? `Obs.: ${notes}\n` : ""}Preço: ${formatBRL(totalPrice)}`;

  return (
    <div className="mx-auto max-w-5xl px-6 py-10 md:py-16">
      {/* Voltar */}
      <Link href={`/produto/${slug}?size=${sizeFromUrl}`} className="mb-8 inline-flex items-center gap-2 text-lg text-muted transition-colors hover:text-neon">
        ← Voltar para o produto
      </Link>

      {/* Cabeçalho */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold mb-2 tracking-tight">{product.name}</h1>
        <p className="text-neon font-bold text-3xl">{formatBRL(basePrice)}</p>
        {additional > 0 && (
          <p className="text-xs text-[#ff9bec] mt-2 uppercase tracking-widest">
            estampa frente e costas + r$ 15,00
          </p>
        )}
      </div>

      {/* CAMISA CENTRALIZADA */}
      <div className="hud p-10 rounded-2xl shadow-[0_0_40px_rgba(77,243,255,0.2)] mb-12">
        <ShirtMockup
          shirtColor={shirtColor}
          stampId={stampId}
          stampName={stamp?.name ?? ""}
          position={position}
        />
      </div>

      <div className="text-xs text-muted text-center max-w-2xl mx-auto mb-10 leading-relaxed">
        Prévia ilustrativa. A peça final é feita à mão e pode ter pequenas variações — é isso que
        torna cada camiseta única.
      </div>

      {/* OPÇÕES - 3 COLUNAS */}
      <div className="grid gap-6 lg:grid-cols-3 mb-12">

        {/* ESTAMPAS */}
        <div className="hud p-6 rounded-xl flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-neon"></span>
            <h3 className="text-lg font-bold">Estampa</h3>
          </div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {stamps.map((s) => {
              const selected = stampId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStampId(s.id)}
                  className={`aspect-square rounded-lg border transition-all duration-300 flex flex-col items-center justify-center gap-1 ${
                    selected
                      ? "border-2 border-[#ff4de0] shadow-[0_0_15px_rgba(255,77,224,0.5)]"
                      : "border-neon/20 hover:border-neon/50"
                  } bg-black/30`}
                >
                  <div
                    className={`w-12 h-12 rounded flex items-center justify-center ${s.gradient} shadow-[0_0_10px_rgba(138,77,255,0.4)]`}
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
                  <span className="text-[10px] font-bold leading-none">{s.name}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* COR DA CAMISA */}
        <div className="hud p-6 rounded-xl flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#ff4de0]"></span>
            <h3 className="text-lg font-bold">Cor da Camisa</h3>
          </div>
          <div className="flex gap-3 justify-center">
            {Object.entries(SHIRT_COLORS).map(([key, color]) => {
              const selected = shirtColor === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setShirtColor(key as ShirtColor)}
                  className={`w-10 h-10 rounded-full border transition-all duration-300 flex items-center justify-center ${
                    selected
                      ? "ring-2 ring-[#ff4de0] ring-offset-2 ring-offset-black"
                      : "border-neon/40 hover:border-neon"
                  }`}
                  style={{ backgroundColor: color.hex }}
                  aria-pressed={selected}
                />
              );
            })}
          </div>
        </div>

        {/* TAMANHO */}
        <div className="hud p-6 rounded-xl flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#4df3ff]"></span>
            <h3 className="text-lg font-bold">Tamanho</h3>
          </div>
          <div className="flex gap-3 justify-center">
            {SIZES.map((s) => {
              const selected = chosenSize === s;
              const variantSize = product.variants.find((v) => v.size === s);
              const disabled = !variantSize || variantSize.stock === 0;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={disabled ? undefined : () => setSize(s)}
                  disabled={disabled}
                  className={`w-9 h-9 rounded-lg border transition-all duration-300 flex items-center justify-center text-xs font-bold ${
                    selected
                      ? "bg-[#ff4de0] text-[#021014] shadow-[0_0_15px_rgba(255,77,224,0.5)]"
                      : disabled
                      ? "border-neon/30 text-muted opacity-50 cursor-not-allowed"
                      : "border-neon/40 text-muted hover:border-neon/60 hover:bg-neon/10"
                  }`}
                >
                  {s}
                </button>
              );
            })}
          </div>
        </div>

      </div>

      {/* POSIÇÃO E OBSERVAÇÕES - 2 COLUNAS */}
      <div className="grid gap-6 lg:grid-cols-2 mb-12">

        {/* POSIÇÃO */}
        <div className="hud p-6 rounded-xl flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#8a4dff]"></span>
            <h3 className="text-lg font-bold">Posição da Estampa</h3>
          </div>
          <div className="flex gap-3 justify-center">
            {POSITIONS.map((pos) => (
              <button
                key={pos}
                type="button"
                onClick={() => setPosition(pos)}
                className={`flex-1 py-3 rounded-lg border transition-all duration-300 text-xs font-semibold ${
                  position === pos
                    ? "border-[#ff4de0] text-[#ff4de0] shadow-[0_0_15px_rgba(255,77,224,0.4)]"
                    : "border-neon/30 text-muted hover:border-neon/60"
                }`}
              >
                {POSITION_LABELS[pos]}
              </button>
            ))}
          </div>
          {position === "frente-e-costas" && (
            <p className="mt-3 text-xs text-[#ff9bec] text-center leading-relaxed">
              Peça com estampa dupla — produção artesanal leva +2 dias úteis
            </p>
          )}
        </div>

        {/* OBSERVAÇÕES */}
        <div className="hud p-6 rounded-xl flex flex-col">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-2 h-2 rounded-full bg-[#b98cff]"></span>
            <h3 className="text-lg font-bold">Observações para o Artesão</h3>
          </div>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value.slice(0, 300))}
            placeholder="Ex.: quero o tom de roxo mais escuro, alinhar a estampa 2cm abaixo da gola..."
            className="w-full min-h-[100px] p-3 rounded border border-neon/30 bg-black/40 text-text text-sm resize-none focus:ring-2 focus:ring-neon outline-none"
            maxLength={300}
          />
          <p className="mt-2 text-xs text-muted text-right">{notes.length}/300</p>
        </div>

      </div>

      {/* BOTÕES DE AÇÃO */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
        <button
          type="button"
          onClick={handleOpenConfirm}
          disabled={!canAdd}
          className="w-full sm:w-auto neon-btn py-4 px-8 flex items-center justify-center gap-2 font-bold text-sm uppercase tracking-wider"
        >
          {feedback || (canAdd ? "Confirmar Personalização" : "Escolha estampa, cor e tamanho")}
        </button>
        <WhatsAppButton
          message={whatsappMessage}
          label="Falar com o Artesão"
          className="w-full sm:w-auto ghost-btn py-4 px-8 text-sm uppercase tracking-wider"
        />
      </div>

      {/* MODAL DE CONFIRMAÇÃO */}
      <ConfirmModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
        onArtisan={handleArtisan}
        productName={product.name}
        stampName={stampName}
        shirtColor={shirtColorLabel}
        position={positionLabel}
        size={chosenSize ?? "—"}
        totalPrice={formatBRL(totalPrice)}
      />
    </div>
  );
}
