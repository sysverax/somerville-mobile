import type { MetadataRoute } from "next";

const SITE_URL = "https://somervillemobile.com.au";
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:8080";

// Rebuild the sitemap at most once a day.
export const revalidate = 86400;

const STATIC_PATHS = [
  "/",
  "/about",
  "/services",
  "/contact",
  "/faq",
  "/booking",
  "/privacy",
  "/terms",
];

// The backend allows at most 100 items per page.
const PAGE_SIZE = 100;

type ListItem = { id: string; isActive?: boolean; updatedAt?: string };

/**
 * Fetch every active item of one list endpoint, page by page.
 * Throws on any failure; the caller decides what to do then.
 */
const fetchAll = async (
  endpoint: "brands" | "series" | "products",
  listKey: string,
  totalKey: string,
): Promise<ListItem[]> => {
  const items: ListItem[] = [];
  for (let page = 1; ; page++) {
    const response = await fetch(
      `${API_BASE_URL}/api/${endpoint}?page=${page}&limit=${PAGE_SIZE}`,
      {
        headers: { "x-user-role": "public" },
        next: { revalidate },
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!response.ok) {
      throw new Error(`GET /api/${endpoint} failed: ${response.status}`);
    }
    const json = await response.json();
    const pageItems: ListItem[] = json.data?.[listKey] ?? [];
    const total: number = json.data?.[totalKey] ?? 0;
    items.push(...pageItems);
    if (pageItems.length < PAGE_SIZE || items.length >= total) break;
  }
  return items.filter((item) => item.id && item.isActive !== false);
};

const toEntries = (
  prefix: string,
  items: ListItem[],
): MetadataRoute.Sitemap =>
  items.map((item) => ({
    url: `${SITE_URL}${prefix}/${item.id}`,
    lastModified: item.updatedAt ? new Date(item.updatedAt) : undefined,
  }));

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries: MetadataRoute.Sitemap = STATIC_PATHS.map((path) => ({
    url: path === "/" ? SITE_URL : `${SITE_URL}${path}`,
  }));

  // Each list is fetched separately, so one failing endpoint does not drop the others.
  const [brands, series, products] = await Promise.all(
    (
      [
        ["/brand", "brands", "brands", "totalBrands"],
        ["/series", "series", "series", "totalSeries"],
        ["/product", "products", "products", "totalProducts"],
      ] as const
    ).map(async ([prefix, endpoint, listKey, totalKey]) => {
      try {
        return toEntries(prefix, await fetchAll(endpoint, listKey, totalKey));
      } catch (error) {
        console.error(`Sitemap: could not load ${endpoint}:`, error);
        return [];
      }
    }),
  );

  return [...staticEntries, ...brands, ...series, ...products];
}
