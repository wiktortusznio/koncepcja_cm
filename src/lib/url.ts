// Wszystkie linki i ścieżki przez ten helper – strona działa pod podkatalogiem
// GitHub Pages (np. /koncepcja-cs/) i pod własną domeną (/).
export function u(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');
  if (/^(https?:|mailto:|tel:)/.test(path)) return path;
  return base + path.replace(/^\//, '');
}
