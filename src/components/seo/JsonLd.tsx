import type { Graph } from "schema-dts";
import { seoConfig } from "@/config/seo";
import { CATALOG_ITEMS, COLLECTION_PAGES, FAQ_ITEMS } from "@/data/catalog";
import { CHENNAI_LOCALITIES } from "@/data/locations";

export function SiteJsonLd() {
  const baseUrl = seoConfig.siteUrl;
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": orgId,
        name: seoConfig.brandName,
        alternateName: ["Vape Shop in Chennai", "Vape Shopp Chennai"],
        logo: `${baseUrl}/logo.png`,
        url: `${baseUrl}/`,
        ...(seoConfig.email ? { email: seoConfig.email } : {}),
        ...(seoConfig.phone ? { telephone: seoConfig.phone } : {}),
        ...(seoConfig.phone
          ? {
              contactPoint: {
                "@type": "ContactPoint",
                telephone: seoConfig.phone,
                contactType: "customer service",
                areaServed: "IN",
                availableLanguage: ["English", "Tamil", "Hindi"],
              },
            }
          : {}),
        areaServed: {
          "@type": "City",
          name: seoConfig.city,
          containedInPlace: {
            "@type": "State",
            name: seoConfig.region,
          },
        },
        knowsAbout: [
          "Vape Shop Chennai",
          "Disposable Vapes",
          "Refillable Pod Systems",
          "Nicotine Salt E-Liquids",
          "Same-Day Vape Delivery Chennai",
        ],
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        name: seoConfig.brandName,
        url: `${baseUrl}/`,
        inLanguage: seoConfig.language,
        publisher: {
          "@id": orgId,
        },
      },
    ],
  };

  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}

export function HomeJsonLd() {
  const baseUrl = seoConfig.siteUrl;
  const orgId = `${baseUrl}/#organization`;
  const websiteId = `${baseUrl}/#website`;
  const webpageId = `${baseUrl}/#webpage`;
  const storeId = `${baseUrl}/#store`;

  const graph: Graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Store",
        "@id": storeId,
        name: seoConfig.brandName,
        description: seoConfig.description,
        url: baseUrl,
        image: `${baseUrl}/opengraph-image`,
        logo: `${baseUrl}/logo.png`,
        ...(seoConfig.phone ? { telephone: seoConfig.phone } : {}),
        ...(seoConfig.email ? { email: seoConfig.email } : {}),
        priceRange: "₹₹",
        currenciesAccepted: "INR",
        paymentAccepted: "UPI, Cash on Delivery, Bank Transfer",
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: [
              "Monday",
              "Tuesday",
              "Wednesday",
              "Thursday",
              "Friday",
              "Saturday",
              "Sunday",
            ],
            opens: "09:00",
            closes: "23:00",
          },
        ],
        address: {
          "@type": "PostalAddress",
          addressLocality: seoConfig.city,
          addressRegion: seoConfig.region,
          addressCountry: seoConfig.countryCode,
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: 13.0827,
          longitude: 80.2707,
        },
        areaServed: [
          {
            "@type": "City",
            name: seoConfig.city,
          },
          ...CHENNAI_LOCALITIES.map((loc) => ({
            "@type": "Place" as const,
            name: `${loc.name}, Chennai`,
          })),
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Vape Shop Chennai Product Categories",
          itemListElement: COLLECTION_PAGES.map((col) => ({
            "@type": "OfferCatalog",
            name: col.category,
            url: `${baseUrl}/collections/${col.slug}`,
          })),
        },
        parentOrganization: {
          "@id": orgId,
        },
      },
      {
        "@type": "WebPage",
        "@id": webpageId,
        name: seoConfig.title,
        description: seoConfig.description,
        url: `${baseUrl}/`,
        inLanguage: seoConfig.language,
        isPartOf: {
          "@id": websiteId,
        },
        about: {
          "@id": storeId,
        },
      },
      {
        "@type": "ItemList",
        name: "Featured Products at Vape Shop Chennai",
        numberOfItems: 8,
        itemListElement: CATALOG_ITEMS.slice(0, 8).map((item, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: item.name,
          url: `${baseUrl}/products/${item.slug}`,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((item) => ({
          "@type": "Question",
          name: item.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.answer,
          },
        })),
      },
    ],
  };

  const json = JSON.stringify(graph).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
