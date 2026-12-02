// TODO: substituir pelas artes reais (public/stamps/) quando houver painel para enviar estampas.
import type { Stamp } from "@/types";

const CIANO = { ink: "#4df3ff", inkLight: "#0891b2" };
const VIOLETA = { ink: "#b98cff", inkLight: "#6d28d9" };
const VERDE = { ink: "#39ff88", inkLight: "#15803d" };
const ROSA = { ink: "#ff4de0", inkLight: "#be185d" };

export const stamps: Stamp[] = [
  { id: "nebulosa", name: "Nebulosa", image: "/stamps/nebulosa.png", ...CIANO },
  { id: "olho-cosmico", name: "Olho Cósmico", image: "/stamps/olho-cosmico.png", ...VIOLETA },
  { id: "onda-fractal", name: "Onda Fractal", image: "/stamps/onda-fractal.png", ...VERDE },
  { id: "girassol-acido", name: "Girassol Ácido", image: "/stamps/girassol-acido.png", ...ROSA },
  { id: "mandala-orbital", name: "Mandala Orbital", image: "/stamps/mandala-orbital.png", ...VIOLETA },
  { id: "espiral-cromatica", name: "Espiral Cromática", image: "/stamps/espiral-cromatica.png", ...CIANO },
  { id: "buraco-negro", name: "Buraco Negro", image: "/stamps/buraco-negro.png", ...ROSA },
  { id: "galaxia-espiral", name: "Galáxia Espiral", image: "/stamps/galaxia-espiral.png", ...VIOLETA },
  { id: "portal-dimensional", name: "Portal Dimensional", image: "/stamps/portal-dimensional.png", ...VERDE },
  { id: "nebulosa-orion", name: "Nebulosa de Órion", image: "/stamps/nebulosa-orion.png", ...CIANO },
  { id: "singularidade", name: "Singularidade", image: "/stamps/singularidade.png", ...ROSA },
  { id: "warp-speed", name: "Warp Speed", image: "/stamps/warp-speed.png", ...VERDE },
];

export function getStampById(id: string): Stamp | undefined {
  return stamps.find((s) => s.id === id);
}
