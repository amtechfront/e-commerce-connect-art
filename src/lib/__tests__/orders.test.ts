import { describe, expect, it } from "vitest";

import { statusFromPayment, orderMessage } from "@/lib/orders";

describe("orders.statusFromPayment", () => {
  it("approved -> pago", () => {
    expect(statusFromPayment("approved")).toBe("pago");
  });
  it("rejected -> recusado", () => {
    expect(statusFromPayment("rejected")).toBe("recusado");
  });
  it("cancelled/refunded/charged_back -> cancelado", () => {
    expect(statusFromPayment("cancelled")).toBe("cancelado");
    expect(statusFromPayment("refunded")).toBe("cancelado");
    expect(statusFromPayment("charged_back")).toBe("cancelado");
  });
  it("pending/in_process/authorized -> null", () => {
    expect(statusFromPayment("pending")).toBeNull();
    expect(statusFromPayment("in_process")).toBeNull();
    expect(statusFromPayment("authorized")).toBeNull();
    expect(statusFromPayment(undefined)).toBeNull();
  });
});

describe("orders.orderMessage", () => {
  it("monta mensagem com itens e total", () => {
    const lines = [
      { key: "custom:camiseta:estampa:preta:frente:M", variantId: "v1", productName: "Camiseta Nebulosa", size: "M" as const, quantity: 2, unitCents: 14990, details: "" },
    ];
    const msg = orderMessage("ABC123", lines, 29980);
    expect(msg).toContain("ABC123");
    expect(msg).toContain("Camiseta Nebulosa");
    expect(msg).toContain("299,80");
  });
});
