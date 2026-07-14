/**
 * NavigateButton.jsx
 * Reusable component that renders a link to open Google Maps directions.
 * Only renders if valid lat/lng coordinates are provided.
 */

export default function NavigateButton({ lat, lng, label = '🧭 Get Directions' }) {
  // Only render if both coordinates are valid numbers
  if (typeof lat !== 'number' || typeof lng !== 'number' || isNaN(lat) || isNaN(lng)) {
    return null;
  }

  const mapsUrl = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`;

  return (
    <a
      href={mapsUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="navigate-btn"
      title="Open in Google Maps"
    >
      {label}
    </a>
  );
}
