/**
 * Cesta k souboru z `public/` s ohledem na podadresu, kde appka běží
 * (na GitHub Pages `/konicek/`, lokálně `/`). Data drží cesty jako `/kone/bara.svg`.
 */
export function assetUrl(
  path: string,
  base: string = import.meta.env.BASE_URL,
): string {
  if (/^(?:[a-z]+:)?\/\//i.test(path) || path.startsWith("data:")) return path;
  const prefix = base.endsWith("/") ? base : `${base}/`;
  return prefix + path.replace(/^\/+/, "");
}
