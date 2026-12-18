/**
 * OpenStreetMap embed (no tracking cookies) centred on Union Street.
 * The map itself is static so it never hijacks page scrolling; clicking it
 * opens Google Maps for directions.
 */
export const MAP_LAT = 52.66093
export const MAP_LON = -3.14756
export const DIRECTIONS_URL = 'https://www.google.com/maps/search/?api=1&query=Inglenook+cafe+Welshpool+SY21+7PG'

export function MapEmbed({ className = '' }: { className?: string }) {
  const pad = { lat: 0.0026, lon: 0.0062 }
  const bbox = [MAP_LON - pad.lon, MAP_LAT - pad.lat, MAP_LON + pad.lon, MAP_LAT + pad.lat].join(',')
  const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${MAP_LAT},${MAP_LON}`
  return (
    <a
      href={DIRECTIONS_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`card group relative block bg-cream-200 ring-1 ring-ink/10 ${className}`}
      aria-label="Open the Inglenook Café in Google Maps for directions"
    >
      <iframe
        title="Map showing the Inglenook Café on Union Street, Welshpool"
        src={src}
        loading="lazy"
        tabIndex={-1}
        aria-hidden
        className="pointer-events-none absolute inset-0 h-full w-full border-0 grayscale-[35%] sepia-[15%]"
      />
      <span className="absolute bottom-4 left-4 rounded-full bg-forest-800 px-4 py-2 text-sm font-semibold text-cream-50 shadow-lg transition group-hover:bg-forest-700">
        Open in Google Maps ↗
      </span>
    </a>
  )
}
