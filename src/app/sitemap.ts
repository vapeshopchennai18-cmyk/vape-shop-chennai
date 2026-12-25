import type { MetadataRoute } from "next";
import { seoConfig } from "@/config/seo";
import { CATALOG_ITEMS, COLLECTION_PAGES } from "@/data/catalog";
import { CHENNAI_LOCALITIES } from "@/data/locations";

const LAST_CONTENT_UPDATE = "2026-12-25";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = seoConfig.siteUrl;

  const collectionEntries: MetadataRoute.Sitemap = COLLECTION_PAGES.map(
    (col) => {
      const colImages = CATALOG_ITEMS.filter(
        (item) => item.category === col.category
      )
        .slice(0, 3)
        .map((item) => `${siteUrl}${item.image}`);

      return {
        url: `${siteUrl}/collections/${col.slug}`,
        lastModified: LAST_CONTENT_UPDATE,
        changeFrequency: "weekly",
        priority: 0.9,
        ...(colImages.length > 0 ? { images: colImages } : {}),
      };
    }
  );

  const locationEntries: MetadataRoute.Sitemap = CHENNAI_LOCALITIES.map(
    (loc) => ({
      url: `${siteUrl}/locations/${loc.slug}`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.85,
    })
  );

  const productEntries: MetadataRoute.Sitemap = CATALOG_ITEMS.map((item) => ({
    url: `${siteUrl}/products/${item.slug}`,
    lastModified: LAST_CONTENT_UPDATE,
    changeFrequency: "weekly",
    priority: 0.8,
    images: [`${siteUrl}${item.image}`],
  }));

  return [
    {
      url: siteUrl,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "daily",
      priority: 1,
      images: [
        `${siteUrl}/banner/vape-shop-chennai-banner.avif`,
        `${siteUrl}/banner/vape-shop-chennai-mobile-banner.avif`,
        `${siteUrl}/logo.png`,
      ],
    },
    {
      url: `${siteUrl}/products`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${siteUrl}/locations`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    ...collectionEntries,
    {
      url: `${siteUrl}/contact`,
      lastModified: LAST_CONTENT_UPDATE,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    ...locationEntries,
    ...productEntries,
  ];
}
