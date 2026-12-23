/**
 * Turns whatever was typed into the address bar (or the home search) into a
 * navigable URL. Returns `isSearch` so callers can record search history.
 *
 * Accepts: full URLs, nova:// pages, bare domains (example.com/path),
 * localhost / IPv4 addresses with optional ports, and falls back to a search.
 */
const HOST_LIKE =
  /^(localhost|(\d{1,3}\.){3}\d{1,3}|[\w-]+(\.[\w-]+)+)(:\d{2,5})?([/?#].*)?$/i;

export function resolveInput(
  raw: string,
  getSearchUrl: (query: string) => string
): { url: string; isSearch: boolean } | null {
  const input = raw.trim();
  if (!input) return null;

  if (/^nova:\/\//i.test(input)) return { url: input, isSearch: false };
  if (/^https?:\/\//i.test(input)) return { url: input, isSearch: false };

  if (!/\s/.test(input) && HOST_LIKE.test(input)) {
    const local = /^(localhost|(\d{1,3}\.){3}\d{1,3})(:|\/|$)/i.test(input);
    return { url: `${local ? "http" : "https"}://${input}`, isSearch: false };
  }

  return { url: getSearchUrl(input), isSearch: true };
}
