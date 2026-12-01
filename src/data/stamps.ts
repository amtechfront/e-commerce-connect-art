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
  {
    id: "buraco-negro",
    name: "Buraco Negro",
    image: "/stamps/buraco-negro.png",
    gradient: "from-slate-900 via-gray-800 to-black",
  },
  {
    id: "galaxia-espiral",
    name: "Galáxia Espiral",
    image: "/stamps/galaxia-espiral.png",
    gradient: "from-indigo-600 via-purple-500 to-pink-500",
  },
  {
    id: "portal-dimensional",
    name: "Portal Dimensional",
    image: "/stamps/portal-dimensional.png",
    gradient: "from-cyan-400 via-blue-500 to-violet-600",
  },
  {
    id: "nebulosa-orion",
    name: "Nebulosa de Órion",
    image: "/stamps/nebulosa-orion.png",
    gradient: "from-pink-500 via-orange-400 to-red-600",
  },
  {
    id: "singularidade",
    name: "Singularidade",
    image: "/stamps/singularidade.png",
    gradient: "from-gray-900 via-gray-700 to-slate-800",
  },
  {
    id: "warp-speed",
    name: "Warp Speed",
    image: "/stamps/warp-speed.png",
    gradient: "from-yellow-400 via-orange-500 to-red-600",
  },
];

export function getStampById(id: string): Stamp | undefined {
  return stamps.find((s) => s.id === id);
}
