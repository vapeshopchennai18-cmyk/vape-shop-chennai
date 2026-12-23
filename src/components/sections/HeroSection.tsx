import { getImageProps } from "next/image";

export function HeroSection() {
  const common = {
    alt: "Vape Shop Chennai — 100% Authentic Vapes, Pods & 30-Min Express Delivery",
    sizes: "100vw",
    priority: true,
  };

  const {
    props: { srcSet: desktopSrcSet },
  } = getImageProps({
    ...common,
    width: 1920,
    height: 680,
    src: "/banner/vape-shop-chennai-banner.avif",
  });

  const {
    props: { srcSet: mobileSrcSet, ...mobileRest },
  } = getImageProps({
    ...common,
    width: 900,
    height: 1000,
    src: "/banner/vape-shop-chennai-mobile-banner.avif",
  });

  return (
    <section
      id="top"
      aria-label="Vape Shop Chennai Featured Banner"
      className="w-full border-b border-slate-200 bg-white"
    >
      <a href="#products" className="block w-full">
        <picture>
          <source media="(min-width: 768px)" srcSet={desktopSrcSet} />
          <source media="(max-width: 767px)" srcSet={mobileSrcSet} />
          <img
            {...mobileRest}
            alt={common.alt}
            fetchPriority="high"
            className="h-auto w-full object-cover"
          />
        </picture>
      </a>
    </section>
  );
}
