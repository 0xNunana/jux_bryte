import { MapPin, ExternalLink } from "lucide-react";
import { CONTACT } from "@/constants";

const { lat, lng } = CONTACT.coordinates;
const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`;

/**
 * Map placeholder. Swap this block for an embedded Google Map / Mapbox iframe once an
 * API key and the real facility coordinates are available (see CONTACT.coordinates).
 */
export function MapPlaceholder() {
  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden border border-border bg-ink">
      {/* Decorative grid + route lines standing in for a map */}
      <div className="absolute inset-0 grid-backdrop opacity-40" aria-hidden />
      <svg
        className="absolute inset-0 h-full w-full text-accent/40"
        viewBox="0 0 400 250"
        fill="none"
        aria-hidden
      >
        <path d="M0 180 Q 120 120 200 150 T 400 90" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 6" />
        <path d="M40 0 L 160 250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
        <path d="M320 0 L 240 250" stroke="currentColor" strokeWidth="1" strokeOpacity="0.5" />
      </svg>

      {/* Center pin */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
        <span className="relative flex h-14 w-14 items-center justify-center">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent/30" />
          <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-accent text-accent-fg">
            <MapPin className="h-5 w-5" />
          </span>
        </span>
      </div>

      {/* Coordinate readout */}
      <div className="absolute left-4 top-4">
        <span className="readout bg-ink/80 px-3 py-1.5 text-white">
          {Math.abs(lat).toFixed(4)}° N · {Math.abs(lng).toFixed(4)}° W
        </span>
      </div>

      {/* Open in maps */}
      <a
        href={mapsUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-4 right-4 flex items-center gap-2 rounded-sm bg-white/95 px-4 py-2.5 text-sm font-medium text-ink transition-transform duration-300 hover:-translate-y-0.5"
      >
        Open in Google Maps
        <ExternalLink className="h-3.5 w-3.5" />
      </a>
    </div>
  );
}
