import * as React from "react";

type P = React.SVGProps<SVGSVGElement>;
const stroke = {
  fill: "none",
  stroke: "currentColor" as const,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Defs das silhuetas de veículo (carroceria), usadas via <use href="#i-..."> nos placeholders. */
export function SvgDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden>
      <defs>
        <g id="i-car">
          <path d="M8 51 L8 46 Q8 43 12 43 L28 43 L42 29 Q45 24 53 24 L79 24 Q87 24 92 30 L103 42 L126 44 Q133 45 133 49 L133 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 51 L134 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M47 41 L54 30 L77 30 L87 41" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M66 30 L66 41" fill="none" stroke="currentColor" strokeWidth={3.2} />
          <circle cx="44" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="104" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="44" cy="54" r="3.4" fill="currentColor" />
          <circle cx="104" cy="54" r="3.4" fill="currentColor" />
        </g>
        <g id="i-hatch">
          <path d="M8 51 L8 46 Q8 43 12 43 L26 43 L38 28 Q41 23 50 23 L88 23 Q96 23 101 30 L110 43 L124 45 Q131 46 131 50 L131 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 51 L132 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M46 41 L52 30 L92 30 L99 41" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M70 30 L70 41" fill="none" stroke="currentColor" strokeWidth={3.2} />
          <circle cx="44" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="104" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="44" cy="54" r="3.4" fill="currentColor" />
          <circle cx="104" cy="54" r="3.4" fill="currentColor" />
        </g>
        <g id="i-suv">
          <path d="M8 51 L8 46 Q8 42 13 42 L28 42 L38 25 Q41 19 51 19 L92 19 Q102 19 107 27 L117 42 L127 44 Q134 45 134 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 51 L134 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M46 40 L52 28 L69 28 L69 40" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M78 40 L78 28 L95 28 L101 40" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="44" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="104" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="44" cy="54" r="3.4" fill="currentColor" />
          <circle cx="104" cy="54" r="3.4" fill="currentColor" />
        </g>
        <g id="i-pickup">
          <path d="M8 51 L8 44 L22 44 L33 28 Q36 24 43 24 L63 24 Q68 24 70 29 L70 40 L120 40 L120 31 L132 31 L132 48 Q132 51 129 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 51 L134 51" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" />
          <path d="M39 41 L44 30 L62 30 L66 41" fill="none" stroke="currentColor" strokeWidth={3.2} strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="40" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="106" cy="54" r="11" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="40" cy="54" r="3.4" fill="currentColor" />
          <circle cx="106" cy="54" r="3.4" fill="currentColor" />
        </g>
        <g id="i-moto">
          <circle cx="34" cy="52" r="13" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <circle cx="106" cy="52" r="13" fill="none" stroke="currentColor" strokeWidth={3.4} />
          <path d="M34 52 L60 52 L74 34 L98 34" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M60 52 L73 52 L85 38" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M98 34 L114 34 L106 52" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" strokeLinejoin="round" />
          <path d="M70 32 L88 32" fill="none" stroke="currentColor" strokeWidth={3.4} strokeLinecap="round" />
          <circle cx="34" cy="52" r="3.4" fill="currentColor" />
          <circle cx="106" cy="52" r="3.4" fill="currentColor" />
        </g>
      </defs>
    </svg>
  );
}

/** Placeholder de foto do veículo pela carroceria. */
export function BodyIcon({ id, className }: { id: string; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 140 74" aria-hidden>
      <use href={id} />
    </svg>
  );
}

/* ---- Ícones de interface (24x24, estilo limpo) ---- */
export const IconCar = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.6} {...stroke} {...p}>
    <path d="M5 17H3v-5l2-4h9l3.5 4H20a1.5 1.5 0 0 1 1.5 1.5V17h-1.5" />
    <path d="M9 17h6" /><path d="M3.5 11h16" /><path d="M12.4 11V8" />
    <circle cx="7.3" cy="17" r="2" /><circle cx="16.7" cy="17" r="2" />
  </svg>
);
export const IconMoto = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.6} {...stroke} {...p}>
    <circle cx="5" cy="16" r="3" /><circle cx="19" cy="16" r="3" />
    <path d="M7.5 14h5l4-4h-5.5l-2-3H4.5" /><path d="M13 7h2.6l1.6 3.2" />
  </svg>
);
export const IconSuv = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.6} {...stroke} {...p}>
    <path d="M4 17H2.5v-5.5l1.5-3.5h11l3 3.5H21a1.3 1.3 0 0 1 1.3 1.3V17H21" />
    <path d="M9 17h6" /><path d="M3 11h18.6" /><path d="M9 7.5v3.5" /><path d="M14 7.5v3.5" />
    <circle cx="7" cy="17" r="2" /><circle cx="16.7" cy="17" r="2" />
  </svg>
);
export const IconGear = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.5} {...stroke} {...p}>
    <circle cx="12" cy="12" r="5.2" /><circle cx="12" cy="12" r="2" />
    <path d="M12 4.3v2.5M12 17.2v2.5M19.7 12h-2.5M6.8 12H4.3M17.4 6.6l-1.8 1.8M8.4 15.6l-1.8 1.8M17.4 17.4l-1.8-1.8M8.4 8.4 6.6 6.6" />
  </svg>
);
export const IconManual = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.6} {...stroke} {...p}>
    <path d="M6 6.5v11" /><path d="M12 6.5v11" /><path d="M18 6.5v11" /><path d="M6 12h12" />
    <circle cx="6" cy="5" r="1.4" /><circle cx="12" cy="5" r="1.4" /><circle cx="18" cy="5" r="1.4" />
    <circle cx="6" cy="19" r="1.4" /><circle cx="18" cy="19" r="1.4" />
  </svg>
);
export const IconTag = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.6} {...stroke} {...p}>
    <path d="M9 3H4.5A1.5 1.5 0 0 0 3 4.5V9a2 2 0 0 0 .6 1.4l9 9a2 2 0 0 0 2.8 0l4.6-4.6a2 2 0 0 0 0-2.8l-9-9A2 2 0 0 0 9 3z" />
    <circle cx="7.5" cy="7.5" r="1.3" />
  </svg>
);
export const IconSearch = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2} {...stroke} {...p}>
    <circle cx="11" cy="11" r="7" /><path d="M21 21l-4-4" />
  </svg>
);
export const IconArrow = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.2} {...stroke} {...p}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);
export const IconCheck = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2.2} {...stroke} {...p}>
    <path d="M20 6 9 17l-5-5" />
  </svg>
);
export const IconClose = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2} {...stroke} {...p}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const IconMenu = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2} {...stroke} {...p}>
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);
export const IconPin = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2} {...stroke} {...p}>
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" />
  </svg>
);
export const IconClock = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2} {...stroke} {...p}>
    <circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" />
  </svg>
);
export const IconInstagram = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2} {...stroke} {...p}>
    <rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
  </svg>
);
export const IconHelp = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={2} {...stroke} {...p}>
    <circle cx="12" cy="12" r="9" />
    <path d="M9.4 9.3a2.7 2.7 0 0 1 5.1 1c0 1.8-2.6 2.2-2.6 2.2" /><path d="M12 17h.01" />
  </svg>
);
export const IconSwap = (p: P) => (
  <svg viewBox="0 0 24 24" strokeWidth={1.7} {...stroke} {...p}>
    <path d="M7 4 3 8l4 4" /><path d="M3 8h13a4 4 0 0 1 4 4" />
    <path d="M17 20l4-4-4-4" /><path d="M21 16H8a4 4 0 0 1-4-4" />
  </svg>
);
export const IconWhats = (p: P) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...p}>
    <path d="M.057 24l1.687-6.163a11.867 11.867 0 01-1.587-5.945C.16 5.335 5.495 0 12.05 0a11.82 11.82 0 018.413 3.488 11.82 11.82 0 013.48 8.414c-.003 6.557-5.338 11.892-11.893 11.892a11.9 11.9 0 01-5.688-1.448L.057 24zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884a9.82 9.82 0 001.599 5.317l-.999 3.648 3.9-.764zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.372-.025-.521-.075-.149-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
  </svg>
);
