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
        className="fixed inset-0 bg-black/70 backdrop-blur-md"
        onClick={onClose}
      />
      <div className="relative w-full max-w-md mx-auto p-6 bg-bg-soft border border-neon/40 rounded-2xl shadow-[0_0_50px_rgba(77,243,255,0.3)]">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-full bg-neon/20 flex items-center justify-center text-neon font-bold text-xl">
            ✦
          </div>
          <h3 className="text-2xl font-extrabold text-text">Confira seu pedido</h3>
        </div>

        <div className="space-y-3 mb-8">
          <div className="flex items-center justify-between">
            <span className="text-muted">Produto</span>
            <span className="text-text font-bold">{productName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">Estampa</span>
            <span className="text-text font-bold">{stampName}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">Cor da Camisa</span>
            <span className="text-text font-bold">{shirtColor}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">Posição</span>
            <span className="text-text font-bold">{position}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-muted">Tamanho</span>
            <span className="text-text font-bold">{size}</span>
          </div>
          <div className="flex items-center justify-between border-t border-neon/20 pt-3">
            <span className="text-muted">Total</span>
            <span className="text-neon font-bold text-xl">{totalPrice}</span>
          </div>
        </div>

        <p className="text-xs text-muted text-center mb-8">
          Confirme que está tudo certo antes de seguir para o pagamento.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onConfirm}
            className="flex-1 neon-btn py-4 text-sm font-bold uppercase tracking-wider"
          >
            Confirmar e seguir pro checkout
          </button>
          <button
            type="button"
            onClick={onArtisan}
            className="flex-1 ghost-btn py-4 text-sm font-bold uppercase tracking-wider"
          >
            Falar com o artesão
          </button>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="mt-6 text-xs text-muted underline underline-offset-4 hover:text-neon"
        >
          Voltar e ajustar
        </button>
      </div>
    </div>
  );
}
