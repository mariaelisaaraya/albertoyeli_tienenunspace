/**
 * Avisos fijos de semanas sin episodio (receso, viaje, encuentro sin Space).
 * No son parte de la colección `episodes`, así que su fecha se usa para
 * intercalarlos a mano, ordenados junto con los episodios reales en
 * ArchiveNotices (home) y EpisodesArchive (archivo completo).
 */
export interface Notice {
  date: string;
  label: string;
  icon: string;
  title: string;
  text: string;
  location?: string;
  /** Ruta interna (sin base) a la página con la historia completa. */
  href?: string;
  /** Miniatura; ruta dentro de public/. */
  photo?: { src: string; width: number; height: number };
}

export const notices: Notice[] = [
  {
    date: "2026-10-30",
    label: "S/E",
    icon: "🗓️",
    title: "¿Juntos cara a cara?",
    location: "Lisboa, Portugal.",
    text: "No hubo Space: hubo encuentro. Eli llegó construyendo Lendara Shield, Alberto estaba como mentor de Trustless Work, y en el medio, Mulheres Builders y Buen Día Builders conectando gente que construye en Stellar.",
    href: "/episodios/encuentro-lisboa/",
    photo: {
      src: "/images/encuentro-lisboa-2026-10-30.jpg",
      width: 960,
      height: 1177,
    },
  },
  { date: "2026-10-23", label: "S/E", icon: "✈️", title: "Alberto estuvo en Lisboa", text: "Sin episodio esta semana." },
  { date: "2026-10-16", label: "S/E", icon: "🍁", title: "Alberto estuvo en Canadá", text: "Sin episodio esta semana." },
];
