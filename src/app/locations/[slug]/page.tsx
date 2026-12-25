import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type {
  BreadcrumbList,
  FAQPage,
  Service,
  WebPage,
  WithContext,
} from "schema-dts";
import { Header } from "@/components/sections/Header";
import { Footer } from "@/components/sections/Footer";
import { LocationProductsStrip } from "@/components/sections/LocationProductsStrip";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { seoConfig } from "@/config/seo";
import { DynamicWhatsAppLink } from "@/components/providers/DynamicContactProvider";
import { COLLECTION_PAGES } from "@/data/catalog";
import {
  ZONE_PROFILES,
  getAllLocationSlugs,
  getLocationBySlug,
  getNearbyLocations,
} from "@/data/locations";

export function generateStaticParams() {
  return getAllLocationSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    return { title: "Location Not Found" };
  }

  const shortEta = location.eta.replace(/\s*Minutes?/i, " Min");
  const title = `Vape Shop in ${location.name}, Chennai | ${shortEta} Delivery`;
  const description = `Order 100% original vapes & pod kits in ${location.name}, Chennai (${location.pincodes[0]}). ✓ QR-Verified ✓ Discreet Box ✓ ${shortEta} Delivery.`;
  const canonicalPath = `/locations/${location.canonicalSlug}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    ...(location.isLocality
      ? {}
      : {
          robots: {
            index: false,
            follow: true,
          },
        }),
    openGraph: {
      type: "website",
      locale: seoConfig.locale,
      siteName: seoConfig.brandName,
      title,
      description,
      url: `${seoConfig.siteUrl}${canonicalPath}`,
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/opengraph-image"],
    },
  };
}

export default async function LocationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);
  if (!location) {
    notFound();
  }

  const nearbyLocations = getNearbyLocations(location.slug, location.zone, 12);
  const zoneProfile = ZONE_PROFILES[location.zone];
  const nearbyNames = nearbyLocations
    .slice(0, 4)
    .map((loc) => loc.name)
    .join(", ");

  const waMessage = `Hi ${seoConfig.brandName}, I want to order for express delivery in ${location.name} (${location.pincodes[0]}), Chennai.`;

  const baseUrl = seoConfig.siteUrl;
  const locationUrl = `${baseUrl}/locations/${location.canonicalSlug}`;

  const localFaqs = [
    {
      question: `Where can I buy authentic vapes in ${location.name}, Chennai?`,
      answer: `Vape Shop Chennai delivers 100% original, factory-sealed disposable vapes, refillable pod kits, coils, and imported nicotine salts directly to ${location.name} (${location.pincodes.join(", ")}) within ${location.eta} via our ${location.corridor}.`,
    },
    {
      question: `Which landmarks and streets in ${location.name} are covered?`,
      answer: `${location.areaContext} Our riders cover apartments, residences, and workplaces around ${location.landmarks} in ${location.name}.`,
    },
    {
      question: `How is privacy protected during vape delivery in ${location.name}?`,
      answer: `${zoneProfile.packagingNote} Orders arrive in plain, unbranded outer boxes sealed with tamper-evident tape for adults aged 21+ only.`,
    },
    {
      question: `How can I verify my Elf Bar, Lost Mary, or Uwell product in ${location.name}?`,
      answer: `Every device delivered to ${location.name} includes an intact manufacturer hologram scratch-off sticker and QR code. Scan the QR label on the official brand verification website before use.`,
    },
    {
      question: `Do you also deliver near ${location.name} in ${location.zone}?`,
      answer: `Yes. Alongside ${location.name} (${location.pincodes.join(", ")}), our ${location.zone} express riders serve nearby localities including ${nearbyNames} with same-day dispatch.`,
    },
  ];

  const breadcrumbJsonLd: WithContext<BreadcrumbList> = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${baseUrl}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Chennai Locations",
        item: `${baseUrl}/locations`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: location.name,
        item: locationUrl,
      },
    ],
  };

  const webPageJsonLd: WithContext<WebPage> = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: `Vape Shop in ${location.name}, Chennai (${location.pincodes.join(", ")})`,
    description: location.description,
    url: locationUrl,
    inLanguage: seoConfig.language,
    about: {
      "@id": `${baseUrl}/#organization`,
    },
  };

  const serviceJsonLd: WithContext<Service> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: `Express Vape Delivery in ${location.name}, Chennai`,
    serviceType: "Same-Day Authentic Vape & Pod Kit Delivery",
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: {
      "@type": "Place",
      name: `${location.name}, Chennai, Tamil Nadu`,
      address: {
        "@type": "PostalAddress",
        addressLocality: location.name,
        addressRegion: seoConfig.region,
        postalCode: location.pincodes.join(", "),
        addressCountry: seoConfig.countryCode,
      },
    },
    url: locationUrl,
  };

  const faqJsonLd: WithContext<FAQPage> = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: localFaqs.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([
            webPageJsonLd,
            serviceJsonLd,
            breadcrumbJsonLd,
            faqJsonLd,
          ]).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1 bg-white py-10 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="text-xs font-medium text-slate-500"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="hover:text-[#0f2433]">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/locations" className="hover:text-[#0f2433]">
                  Chennai Locations
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-semibold text-[#856705]">{location.name}</li>
            </ol>
          </nav>

          {/* Hero Box */}
          <div className="mt-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
            <div className="grid items-start gap-8 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#d3a916]/40 bg-[#d3a916]/10 px-3.5 py-1 text-xs font-bold text-[#7c6106]">
                  📍 {location.zone} • PIN {location.pincodes.join(", ")} •{" "}
                  {location.eta} Delivery
                </span>

                <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0f2433] sm:text-4xl lg:text-5xl">
                  Vape Shop in{" "}
                  <span className="text-[#856705]">{location.name}</span>,
                  Chennai
                </h1>

                <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
                  {location.description} {location.areaContext}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <DynamicWhatsAppLink
                    message={waMessage}
                    className="inline-flex items-center gap-2 rounded-full bg-[#d3a916] px-6 py-3 text-sm font-extrabold text-[#0f2433] shadow-sm transition hover:bg-[#be9712]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>Order for {location.name} on WhatsApp</span>
                  </DynamicWhatsAppLink>
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-6 py-3 text-sm font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                  >
                    <span>Browse All 52 Products</span>
                  </Link>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                  >
                    <span>Quick Stock Inquiry</span>
                  </Link>
                </div>
              </div>

              {/* Right Hub Details Card */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5 lg:col-span-4">
                <h2 className="text-sm font-extrabold text-[#0f2433]">
                  {location.name} Dispatch Hub Summary
                </h2>
                <dl className="mt-4 space-y-3 text-xs">
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Dispatch Corridor
                    </dt>
                    <dd className="mt-0.5 font-bold text-[#0f2433]">
                      {location.corridor}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Estimated Delivery
                    </dt>
                    <dd className="mt-0.5 font-bold text-[#856705]">
                      {location.eta}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Pincodes Covered
                    </dt>
                    <dd className="mt-1 flex flex-wrap gap-1.5">
                      {location.pincodes.map((pin) => (
                        <span
                          key={pin}
                          className="rounded-md border border-slate-200 bg-white px-2 py-0.5 font-bold text-[#0f2433]"
                        >
                          {pin}
                        </span>
                      ))}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Key Landmarks
                    </dt>
                    <dd className="mt-0.5 leading-relaxed text-slate-700">
                      {location.landmarks}
                    </dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-slate-500">
                      Age &amp; Authenticity
                    </dt>
                    <dd className="mt-0.5 font-semibold text-emerald-700">
                      100% QR Verified • Adults 21+ Only
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Local Dispatch & Buyer Guide */}
          <section className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-extrabold text-[#0f2433] sm:text-lg">
                Same-Day Vape Delivery in {location.name} ({location.pincodes.join(", ")})
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {zoneProfile.riderNote} Customers ordering from{" "}
                <strong className="text-[#0f2433]">{location.landmarks}</strong>{" "}
                receive live WhatsApp dispatch confirmation and estimated arrival
                within <strong className="text-[#856705]">{location.eta}</strong>.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {zoneProfile.packagingNote}
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6">
              <h2 className="text-base font-extrabold text-[#0f2433] sm:text-lg">
                Popular Vapes &amp; Pod Kits Ordered in {location.name}
              </h2>
              <p className="mt-2.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {zoneProfile.popularCategories}
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                Every unit from{" "}
                <Link
                  href="/"
                  className="font-semibold text-[#856705] hover:underline"
                >
                  Vape Shop Chennai
                </Link>{" "}
                ships factory-sealed with an unscratched hologram QR sticker
                for instant verification at delivery in {location.name}.
              </p>
            </div>
          </section>

          {/* Category Quick Links for this Location */}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-6">
            <h2 className="text-base font-extrabold text-[#0f2433]">
              Shop by Category in {location.name}, Chennai
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              All categories ship factory-sealed to {location.name} (
              {location.pincodes.join(", ")}) in {location.eta}.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {COLLECTION_PAGES.map((col) => (
                <Link
                  key={col.slug}
                  href={`/collections/${col.slug}`}
                  className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-bold text-[#0f2433] transition hover:border-[#d3a916]"
                >
                  {col.category} in {location.name} →
                </Link>
              ))}
              <Link
                href="/products"
                className="rounded-xl border border-[#d3a916]/50 bg-[#d3a916]/10 px-3.5 py-2 text-xs font-bold text-[#7c6106]"
              >
                View All 52 Products →
              </Link>
            </div>
          </section>

          {/* Local FAQs */}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <h2 className="text-base font-extrabold text-[#0f2433]">
              Vape Delivery FAQ — {location.name}, Chennai
            </h2>
            <div className="mt-4 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {localFaqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <h3 className="text-xs font-extrabold text-[#0f2433]">
                    {faq.question}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Nearby Chennai Locations */}
          <section className="mt-8 rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-base font-extrabold text-[#0f2433]">
                Nearby {location.zone} &amp; Chennai Delivery Hubs
              </h2>
              <Link
                href="/locations"
                className="text-xs font-extrabold text-[#856705] hover:text-[#7c6106]"
              >
                All Chennai Locations →
              </Link>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              {nearbyLocations.map((loc) => (
                <Link
                  key={loc.slug}
                  href={`/locations/${loc.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-[#0f2433] transition hover:border-[#d3a916]"
                >
                  <span>Vape Shop in {loc.name}</span>
                  <span className="text-[11px] text-slate-500">
                    ({loc.eta})
                  </span>
                </Link>
              ))}
            </div>
          </section>

          {/* Bottom Products Showcase */}
          <LocationProductsStrip
            areaName={location.name}
            localitySlug={location.canonicalSlug}
          />
        </div>
      </main>
      <Footer />
    </>
  );
}
