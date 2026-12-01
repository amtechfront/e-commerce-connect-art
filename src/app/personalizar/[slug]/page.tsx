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

  // Estado de personalização (hooks devem ser chamados antes de qualquer return)
  const [stampId, setStampId] = useState<string>("");
  const [shirtColor, setShirtColor] = useState<ShirtColor>("preta");
  const [position, setPosition] = useState<StampPosition>("frente");
  const initialSize = (sizeFromUrl as Size) || (product?.variants.find((v) => v.stock > 0)?.size as Size) || null;
  const [size, setSize] = useState<Size | null>(initialSize);
  const [notes, setNotes] = useState("");
  const [feedback, setFeedback] = useState<string | null>(null);

  // Modal de confirmação
  const [confirmOpen, setConfirmOpen] = useState(false);

  // Early return após todos os hooks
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
    if (!variant || !customization || !chosenSize || !product) return;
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
    <div className="mx-auto max-w-6xl px-6 py-10 md:py-16">
      <Link href={`/produto/${slug}?size=${sizeFromUrl}`} className="mb-6 inline-block text-lg text-muted transition-colors hover:text-neon">
        ← Voltar para o produto (alterar tamanho)
      </Link>

      {/* Título e preço */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-extrabold mb-2">{product.name}</h1>
        <p className="text-neon font-bold text-xl">{formatBRL(basePrice)}</p>
        {additional > 0 && (
          <p className="text-xs text-[#ff9bec] mt-1">
            Estampa frente e costas +R$ 15,00
          </p>
        )}
      </div>

      <div className="grid gap-8 lg:grid-cols-2">
        {/* COLUNA ESQUERDA — ESTAMPAS */}
        <div className="hud p-8 flex flex-col items-center gap-6 min-h-[600px]">
          <div className="text-center">
            <p className="text-lg font-semibold mb-3">Escolha a estampa</p>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 w-full">
            {stamps.map((s) => {
              const selected = stampId === s.id;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setStampId(s.id)}
                  className={`flex flex-col items-center justify-center gap-2 p-3 rounded-lg border transition-all duration-300 ${
                    selected
                      ? "border-2 border-[#ff4de0] shadow-[0_0_15px_rgba(255,77,224,0.5)]"
                      : "border-neon/20 hover:border-neon/50"
                  } bg-black/30`}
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

        {/* COLUNA DIREITA — CAMISA + OPÇÕES */}
        <div className="hud p-8 flex flex-col items-center gap-6 min-h-[600px]">
          {/* Preview da camisa */}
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
              {Object.entries(SHIRT_COLORS).map(([key, color]) => {
                const selected = shirtColor === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setShirtColor(key as ShirtColor)}
                    className={`w-12 h-12 rounded-full border transition-all duration-300 flex items-center justify-center ${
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

          {/* Tamanho — abaixo da cor */}
          <div className="w-full">
            <p className="text-lg font-semibold mb-3">Tamanho</p>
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
                    className={`w-10 h-10 rounded-lg border transition-all duration-300 flex items-center justify-center text-sm font-bold ${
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

          {/* Posição da estampa — abaixo do tamanho */}
          <div className="w-full">
            <p className="text-lg font-semibold mb-3">Posição da estampa</p>
            <div className="flex gap-3 justify-center">
              {POSITIONS.map((pos) => (
                <button
                  key={pos}
                  type="button"
                  onClick={() => setPosition(pos)}
                  className={`flex-1 py-3 rounded-lg border transition-all duration-300 text-sm font-semibold ${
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
      </div>

      {/* BOTÕES DE AÇÃO — LARGURA TOTAL ABAIXO */}
      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <button
          type="button"
          onClick={handleOpenConfirm}
          disabled={!canAdd}
          className="w-full sm:w-auto neon-btn py-4 flex items-center justify-center gap-2 font-bold"
        >
          {feedback || (canAdd ? "Confirmar personalização" : "Escolha estampa, cor e tamanho")}
        </button>
        <WhatsAppButton
          message={whatsappMessage}
          label="Falar com o artesão pelo WhatsApp"
          className="w-full sm:w-auto ghost-btn py-4"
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
