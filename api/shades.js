/**
 * Shades of a beauty product, as entered in Sanity: a colour name (required, e.g. "Pink") and an
 * optional shade name (e.g. "Nude Glow"). The label below is what customers see and what the cart,
 * checkout and order records use, so the website and the server must build it the same way.
 */
export function shadeLabel(entry) {
  const colour = typeof entry?.colour === "string" ? entry.colour.trim() : "";
  const name = typeof entry?.name === "string" ? entry.name.trim() : "";
  if (name && colour && name.toLowerCase() !== colour.toLowerCase()) return `${name} (${colour})`;
  return name || colour;
}
