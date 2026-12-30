/**
 * Reads the optional ?to= parameter safely as plain text.
 * Strips control characters, caps length, and never injects HTML.
 */
export function getPersonalGuestName(search: string): string | null {
  try {
    const params = new URLSearchParams(search);
    const raw = params.get('to');
    if (!raw) return null;
    const cleaned = raw
      .replace(/[\u0000-\u001F\u007F]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 64);
    return cleaned.length > 0 ? cleaned : null;
  } catch {
    return null;
  }
}
