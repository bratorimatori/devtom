import type { TradeService } from "@/lib/previews";

/* Simple line icons, drawn here so the previews need no icon package and no
   images the business has not supplied. 24px grid, stroke follows currentColor. */
const paths: Record<TradeService["icon"], string> = {
  install: "M4 6h16v7H4zM7 10h10M8 17l-1 3M12 17v3M16 17l1 3",
  clean: "M12 3c3 4 5 6.5 5 9a5 5 0 0 1-10 0c0-2.5 2-5 5-9zM9.5 13a2.5 2.5 0 0 0 2.5 2.5",
  gas: "M9 3h6v3H9zM8 6h8l1 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9zM10 13h4",
  repair: "M14.5 5.5a4 4 0 0 0-5 5L4 16l4 4 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z",
  move: "M3 7h11v9H3zM14 10h4l3 3v3h-7M6.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3zM17.5 19a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z",
  advice: "M5 5h14v10H9l-4 4zM9 9h6M9 12h4",
  window: "M5 3h14v18H5zM12 3v18M5 12h14",
  door: "M6 3h12v18H6zM15 12h.01M6 21h12",
  blind: "M4 4h16M5 4v10h14V4M5 7h14M5 10h14M12 14v4",
  screen: "M5 4h14v16H5zM5 8h14M5 12h14M5 16h14M9 4v16M13 4v16M17 4v16",
  replace: "M4 9a8 8 0 0 1 14-4l2 2M20 4v3h-3M20 15a8 8 0 0 1-14 4l-2-2M4 20v-3h3",
  tune: "M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4",
};

export default function TradeIcon({ name, className = "" }: { name: TradeService["icon"]; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={paths[name]} />
    </svg>
  );
}
