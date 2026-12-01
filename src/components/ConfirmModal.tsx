"use client";

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  onArtisan: () => void;
  productName: string;
  stampName: string;
  shirtColor: string;
  position: string;
  size: string;
  totalPrice: string;
}

export function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  onArtisan,
  productName,
  stampName,
  shirtColor,
  position,
  size,
  totalPrice,
}: ConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md mx-auto p-6 bg-bg-soft border border-neon/30 rounded-xl shadow-[0_0_40px_rgba(77,243,255,0.4)]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-full bg-neon/20 flex items-center justify-center text-neon font-bold text-xs">
            ✦
          </div>
          <h3 className="text-xl font-extrabold text-text">Confira antes de seguir</h3>
        </div>

        <div className="space-y-3 mb-6 text-sm text-muted">
          <div className="flex justify-between">
            <span>Produto</span>
            <span className="text-text font-bold">{productName}</span>
          </div>
          <div className="flex justify-between">
            <span>Estampa</span>
            <span className="text-text font-bold">{stampName}</span>
          </div>
          <div className="flex justify-between">
            <span>Cor da camiseta</span>
            <span className="text-text font-bold">{shirtColor}</span>
          </div>
          <div className="flex justify-between">
            <span>Posição</span>
            <span className="text-text font-bold">{position}</span>
          </div>
          <div className="flex justify-between">
            <span>Tamanho</span>
            <span className="text-text font-bold">{size}</span>
          </div>
          <div className="flex justify-between border-t border-neon/20 pt-3">
            <span>Total</span>
            <span className="text-neon font-bold text-lg">{totalPrice}</span>
          </div>
        </div>

        <p className="text-xs text-muted text-center mb-6">
          Confirme que está tudo certo antes de seguir para o pagamento.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 neon-btn py-3 text-sm font-bold"
          >
            Confirmar e seguir pro checkout
          </button>
          <button
            type="button"
            onClick={onArtisan}
            className="flex-1 ghost-btn py-3 text-sm font-bold"
          >
            Falar com o artesão
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-4 text-xs text-muted underline underline-offset-4 hover:text-neon"
        >
          Voltar e ajustar
        </button>
      </div>
    </div>
  );
}
