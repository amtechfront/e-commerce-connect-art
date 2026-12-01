// TODO: substituir por upload real de estampas quando houver painel admin
import type { Stamp } from "@/types";

export const stamps: Stamp[] = [
  {
    id: "nebulosa",
    name: "Nebulosa",
    image: "/stamps/nebulosa.png",
    gradient: "from-purple-500 via-pink-500 to-indigo-500",
  },
  {
    id: "olho-cosmico",
    name: "Olho Cósmico",
    image: "/stamps/olho-cosmico.png",
    gradient: "from-indigo-500 via-purple-500 to-pink-500",
  },
  {
    id: "onda-fractal",
    name: "Onda Fractal",
    image: "/stamps/onda-fractal.png",
    gradient: "from-green-400 via-emerald-500 to-teal-500",
  },
  {
    id: "girassol-acido",
    name: "Girassol Ácido",
    image: "/stamps/girassol-acido.png",
    gradient: "from-amber-400 via-orange-500 to-red-500",
  },
  {
    id: "mandala-orbital",
    name: "Mandala Orbital",
    image: "/stamps/mandala-orbital.png",
    gradient: "from-violet-500 via-fuchsia-500 to-rose-500",
  },
  {
    id: "espiral-cromatica",
    name: "Espiral Cromática",
    image: "/stamps/espiral-cromatica.png",
    gradient: "from-cyan-400 via-blue-500 to-violet-500",
  },
];

export function getStampById(id: string): Stamp | undefined {
  return stamps.find((s) => s.id === id);
}
